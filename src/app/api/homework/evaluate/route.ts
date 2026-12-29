import { NextResponse, type NextRequest } from "next/server";
import { evaluateHomeworkWithRouter } from "@/lib/ai/router";
import { demoEvaluateHomework, demoGetDashboard } from "@/lib/demo-store";
import { getAdminDb, isFirebaseAdminConfigured } from "@/lib/firebase/admin";
import { evaluateMasteryGate } from "@/lib/mastery-gate";
import { buildVerifiedPortfolio } from "@/lib/portfolio-generator";
import { resolveRequestUser } from "@/lib/request-user";
import { redactSecrets } from "@/lib/security";
import { homeworkSubmissionSchema } from "@/lib/validators";

export async function POST(request: NextRequest) {
  try {
    const { uid } = await resolveRequestUser(request);

    const rawBody = await request.json();
    const parsed = homeworkSubmissionSchema.safeParse(rawBody);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid homework payload", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { dailyLogId, lessonId, submissionType, content, fileUrl } = parsed.data;

    if (!isFirebaseAdminConfigured()) {
      const dash = demoGetDashboard(uid);
      if (dash.needsOnboarding || !dash.todayLog || !dash.lesson) {
        return NextResponse.json({ error: "Daily log not found" }, { status: 404 });
      }
      if (dash.todayLog.completed_study_minutes < dash.todayLog.target_study_minutes) {
        return NextResponse.json(
          { error: "Complete your required Focus Lock minutes before submitting homework." },
          { status: 403 }
        );
      }
      const aiResult = await evaluateHomeworkWithRouter({
        lessonTitle: dash.lesson.title,
        homeworkPrompt: dash.lesson.homework_prompt,
        submissionType,
        content,
        fileUrl,
      });
      const evaluated = demoEvaluateHomework({
        uid,
        dailyLogId,
        lessonId,
        submissionType,
        content,
        fileUrl,
        provider: aiResult.provider,
        score: aiResult.score,
        feedback: aiResult.feedback,
      });
      return NextResponse.json({
        ok: true,
        submissionId: evaluated.submissionId,
        provider: aiResult.provider,
        score: aiResult.score,
        feedback: aiResult.feedback,
        gate: evaluated.gate,
      });
    }

    const db = getAdminDb();

    const logSnap = await db.collection("daily_logs").doc(dailyLogId).get();
    if (!logSnap.exists) {
      return NextResponse.json({ error: "Daily log not found" }, { status: 404 });
    }
    const logData = logSnap.data()!;
    if (logData.user_id !== uid) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    // Must complete Focus Lock study minutes before unlocking Mastery Gate
    if ((logData.completed_study_minutes ?? 0) < (logData.target_study_minutes ?? 60)) {
      return NextResponse.json(
        { error: "Complete your required Focus Lock minutes before submitting homework." },
        { status: 403 }
      );
    }

    const lessonSnap = await db.collection("roadmap_lessons").doc(lessonId).get();
    if (!lessonSnap.exists || lessonSnap.data()!.user_id !== uid) {
      return NextResponse.json({ error: "Lesson not found" }, { status: 404 });
    }
    const lessonData = lessonSnap.data()!;

    // Run AI Evaluation outside transaction
    const aiResult = await evaluateHomeworkWithRouter({
      lessonTitle: lessonData.title,
      homeworkPrompt: lessonData.homework_prompt,
      submissionType,
      content,
      fileUrl,
    });

    const nowIso = new Date().toISOString();
    const submissionRef = db.collection("homework_submissions").doc();
    const roadmapRef = db.collection("roadmaps").doc(logData.roadmap_id);
    const userRef = db.collection("users").doc(uid);

    const txResult = await db.runTransaction(async (tx) => {
      const roadmapSnap = await tx.get(roadmapRef);
      const userSnap = await tx.get(userRef);
      if (!roadmapSnap.exists || !userSnap.exists) {
        throw new Error("Roadmap or user missing");
      }

      const roadmapData = roadmapSnap.data()!;
      const userData = userSnap.data()!;

      const gate = evaluateMasteryGate({
        aiScore: aiResult.score,
        currentDayIndex: roadmapData.current_day_index,
        baseDays: roadmapData.base_days,
        extendedDays: roadmapData.extended_days ?? 0,
      });

      const prevAttemptsSnap = await tx.get(
        db
          .collection("homework_submissions")
          .where("daily_log_id", "==", dailyLogId)
      );

      tx.set(submissionRef, {
        id: submissionRef.id,
        daily_log_id: dailyLogId,
        user_id: uid,
        lesson_id: lessonId,
        submission_type: submissionType,
        content: content ?? null,
        file_url: fileUrl ?? null,
        ai_provider: aiResult.provider,
        ai_score: aiResult.score,
        ai_feedback: aiResult.feedback,
        passed: gate.passed,
        triggered_extension: gate.addedExtensionDay,
        attempt_number: prevAttemptsSnap.size + 1,
        submitted_at: nowIso,
      });

      tx.update(logSnap.ref, {
        homework_gate_status: gate.passed ? "passed" : "failed",
      });

      if (gate.passed) {
        const nextStreak = (userData.current_streak ?? 0) + 1;
        const longestStreak = Math.max(userData.longest_streak ?? 0, nextStreak);
        tx.update(userRef, {
          current_streak: nextStreak,
          longest_streak: longestStreak,
          updated_at: nowIso,
        });

        tx.update(roadmapRef, {
          current_day_index: gate.nextDayIndex,
          status: gate.isFinalDayCompleted ? "completed" : "active",
          completed_at: gate.isFinalDayCompleted ? nowIso : null,
        });

        // Auto-unlock next day's lesson if not final day
        if (!gate.isFinalDayCompleted) {
          const nextLessonRef = db.collection("roadmap_lessons").doc();
          tx.set(nextLessonRef, {
            id: nextLessonRef.id,
            roadmap_id: roadmapData.id,
            user_id: uid,
            day_index: gate.nextDayIndex,
            title: `Day ${gate.nextDayIndex}: Applied ${roadmapData.skill_title} Practice`,
            resources: lessonData.resources ?? [],
            homework_prompt: `Build and document Day ${gate.nextDayIndex} practical deliverable for ${roadmapData.skill_title}.`,
            grading_rubric: lessonData.grading_rubric ?? { pass_threshold: 50 },
          });
        } else {
          // Auto-generate verified public portfolio & certificate on mastery completion
          const allSubsSnap = await tx.get(
            db.collection("homework_submissions").where("user_id", "==", uid)
          );
          const historicalSubs = allSubsSnap.docs.map((d) => {
            const sub = d.data();
            return {
              lessonTitle: sub.lesson_id ?? "Verified Deliverable",
              aiScore: sub.ai_score ?? 0,
              submissionType: sub.submission_type ?? "code",
              passed: Boolean(sub.passed),
            };
          });
          historicalSubs.push({
            lessonTitle: lessonData.title,
            aiScore: aiResult.score,
            submissionType,
            passed: true,
          });

          const portfolioPayload = buildVerifiedPortfolio({
            userId: uid,
            username: userData.username,
            roadmapId: roadmapData.id,
            totalFocusMinutes: userData.total_focus_minutes ?? 60,
            longestStreak,
            submissions: historicalSubs,
            issuedAtIso: nowIso,
          });

          const portfolioRef = db.collection("portfolios").doc(uid);
          tx.set(portfolioRef, portfolioPayload);
        }
      } else {
        // < 50%: Block progression & add +1 day to total duration
        tx.update(roadmapRef, {
          extended_days: gate.newExtendedDays,
          total_days: gate.newTotalDays,
        });
      }

      return gate;
    });

    return NextResponse.json({
      ok: true,
      submissionId: submissionRef.id,
      provider: aiResult.provider,
      score: aiResult.score,
      feedback: aiResult.feedback,
      gate: txResult,
    });
  } catch (err) {
    console.error("Homework evaluation error:", redactSecrets({ message: (err as Error).message }));
    return NextResponse.json({ error: "Evaluation failed" }, { status: 500 });
  }
}
