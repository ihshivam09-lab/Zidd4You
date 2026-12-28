import { NextResponse, type NextRequest } from "next/server";
import { getAdminAuth, getAdminDb } from "@/lib/firebase/admin";
import { calculateStackedPenalty } from "@/lib/penalty-engine";
import { formatLocalDate } from "@/lib/roadmap-generator";
import { redactSecrets } from "@/lib/security";

export async function GET(request: NextRequest) {
  try {
    const authHeader = request.headers.get("authorization");
    const token = authHeader?.startsWith("Bearer ") ? authHeader.slice(7) : null;
    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const decoded = await getAdminAuth().verifyIdToken(token);
    const uid = decoded.uid;
    const db = getAdminDb();

    const userSnap = await db.collection("users").doc(uid).get();
    if (!userSnap.exists) {
      return NextResponse.json({ needsOnboarding: true }, { status: 200 });
    }
    const user = userSnap.data()!;

    const roadmapsSnap = await db
      .collection("roadmaps")
      .where("user_id", "==", uid)
      .where("status", "==", "active")
      .limit(1)
      .get();

    if (roadmapsSnap.empty) {
      return NextResponse.json({ needsOnboarding: true, user }, { status: 200 });
    }

    const roadmap = roadmapsSnap.docs[0]!.data();
    const todayDate = formatLocalDate(new Date(), user.timezone || "UTC");

    // Fetch current lesson
    const lessonSnap = await db
      .collection("roadmap_lessons")
      .where("roadmap_id", "==", roadmap.id)
      .where("day_index", "==", roadmap.current_day_index)
      .limit(1)
      .get();

    const lesson = lessonSnap.empty ? null : lessonSnap.docs[0]!.data();

    // Check today's log or lazily perform midnight Stacked Penalty rollover
    const todayLogId = `${roadmap.id}_${todayDate}`;
    const todayLogRef = db.collection("daily_logs").doc(todayLogId);
    let todayLogSnap = await todayLogRef.get();

    if (!todayLogSnap.exists && lesson) {
      const latestLogsSnap = await db
        .collection("daily_logs")
        .where("roadmap_id", "==", roadmap.id)
        .orderBy("log_date", "desc")
        .limit(1)
        .get();

      let penaltyMinutes = 0;
      const nowIso = new Date().toISOString();

      await db.runTransaction(async (tx) => {
        if (!latestLogsSnap.empty) {
          const prevDoc = latestLogsSnap.docs[0]!;
          const prevData = prevDoc.data();
          if (prevData.log_date < todayDate && prevData.status !== "completed") {
            const rollover = calculateStackedPenalty({
              targetStudyMinutes: prevData.target_study_minutes ?? 60,
              completedStudyMinutes: prevData.completed_study_minutes ?? 0,
            });
            penaltyMinutes = rollover.nextDayPenaltyMinutes;

            tx.update(prevDoc.ref, { status: "missed" });

            if (rollover.deficitMinutes > 0) {
              const penaltyRef = db.collection("penalties").doc();
              tx.set(penaltyRef, {
                id: penaltyRef.id,
                user_id: uid,
                roadmap_id: roadmap.id,
                source_daily_log_id: prevDoc.id,
                target_daily_log_id: todayLogId,
                deficit_minutes: rollover.deficitMinutes,
                status: "active",
                created_at: nowIso,
                cleared_at: null,
              });
            }
          }
        }

        tx.set(todayLogRef, {
          id: todayLogId,
          user_id: uid,
          roadmap_id: roadmap.id,
          lesson_id: lesson.id,
          log_date: todayDate,
          base_study_minutes: 60,
          penalty_minutes: penaltyMinutes,
          target_study_minutes: 60 + penaltyMinutes,
          completed_study_minutes: 0,
          completed_study_seconds: 0,
          last_heartbeat_at: null,
          focus_violations_count: 0,
          homework_gate_status: "locked",
          status: "pending",
          created_at: nowIso,
        });
      });

      todayLogSnap = await todayLogRef.get();
    }

    const todayLog = todayLogSnap.exists ? todayLogSnap.data()! : null;

    return NextResponse.json({
      needsOnboarding: false,
      user,
      roadmap,
      lesson,
      todayLog,
    });
  } catch (err) {
    console.error("Dashboard load error:", redactSecrets({ message: (err as Error).message }));
    return NextResponse.json({ error: "Failed to load dashboard" }, { status: 500 });
  }
}
