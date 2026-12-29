import { NextResponse, type NextRequest } from "next/server";
import { demoRecordHeartbeat } from "@/lib/demo-store";
import { getAdminDb, isFirebaseAdminConfigured } from "@/lib/firebase/admin";
import { computeHeartbeatCredit } from "@/lib/focus-session";
import { resolveRequestUser } from "@/lib/request-user";
import { redactSecrets } from "@/lib/security";
import { focusHeartbeatSchema } from "@/lib/validators";

export async function POST(request: NextRequest) {
  try {
    const { uid } = await resolveRequestUser(request);

    const rawBody = await request.json();
    const parsed = focusHeartbeatSchema.safeParse(rawBody);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid heartbeat payload", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { dailyLogId, isFullscreen, isTabVisible, isActiveInput, isVideoPlaying } =
      parsed.data;

    if (!isFirebaseAdminConfigured()) {
      const demo = demoRecordHeartbeat({
        uid,
        dailyLogId,
        isFullscreen,
        isTabVisible,
        isActiveInput,
        isVideoPlaying,
      });
      return NextResponse.json({ ok: true, ...demo });
    }

    const db = getAdminDb();
    const logRef = db.collection("daily_logs").doc(dailyLogId);
    const userRef = db.collection("users").doc(uid);
    const nowIso = new Date().toISOString();

    const result = await db.runTransaction(async (tx) => {
      const logSnap = await tx.get(logRef);
      if (!logSnap.exists) {
        return { error: "Daily log not found", status: 404 as const };
      }

      const logData = logSnap.data()!;
      if (logData.user_id !== uid) {
        return { error: "Forbidden", status: 403 as const };
      }

      const currentSeconds =
        typeof logData.completed_study_seconds === "number"
          ? logData.completed_study_seconds
          : (logData.completed_study_minutes ?? 0) * 60;

      const credit = computeHeartbeatCredit({
        lastHeartbeatAtIso: logData.last_heartbeat_at ?? null,
        nowIso,
        isFullscreen,
        isTabVisible,
        isActiveInput,
        isVideoPlaying,
        currentCompletedSeconds: currentSeconds,
        targetStudyMinutes: logData.target_study_minutes ?? 60,
      });

      const prevMinutes = logData.completed_study_minutes ?? 0;
      const earnedWholeMinutes = Math.max(0, credit.newCompletedMinutes - prevMinutes);

      const nextStatus = credit.completedTarget ? "completed" : "in_progress";
      const nextGateStatus = credit.completedTarget
        ? logData.homework_gate_status === "passed"
          ? "passed"
          : "pending"
        : logData.homework_gate_status ?? "locked";

      tx.update(logRef, {
        completed_study_seconds: credit.newCompletedSeconds,
        completed_study_minutes: credit.newCompletedMinutes,
        last_heartbeat_at: nowIso,
        focus_violations_count:
          (logData.focus_violations_count ?? 0) + credit.violationIncrement,
        status: nextStatus,
        homework_gate_status: nextGateStatus,
      });

      if (earnedWholeMinutes > 0) {
        const userSnap = await tx.get(userRef);
        if (userSnap.exists) {
          const userData = userSnap.data()!;
          tx.update(userRef, {
            total_focus_minutes: (userData.total_focus_minutes ?? 0) + earnedWholeMinutes,
            updated_at: nowIso,
          });
        }
      }

      return {
        status: 200 as const,
        credit,
        dailyLog: {
          ...logData,
          completed_study_seconds: credit.newCompletedSeconds,
          completed_study_minutes: credit.newCompletedMinutes,
          focus_violations_count:
            (logData.focus_violations_count ?? 0) + credit.violationIncrement,
          status: nextStatus,
          homework_gate_status: nextGateStatus,
        },
      };
    });

    if ("error" in result) {
      return NextResponse.json({ error: result.error }, { status: result.status });
    }

    return NextResponse.json({
      ok: true,
      ...result.credit,
      dailyLog: result.dailyLog,
    });
  } catch (err) {
    console.error("Focus heartbeat error:", redactSecrets({ message: (err as Error).message }));
    return NextResponse.json({ error: "Heartbeat failed" }, { status: 500 });
  }
}
