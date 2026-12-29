import { getAdminDb } from "@/lib/firebase/admin";
import { BASE_DAILY_STUDY_MINUTES, calculateStackedPenalty } from "@/lib/penalty-engine";

export interface LatestLogSnapshot {
  id: string;
  log_date: string;
  target_study_minutes: number;
  completed_study_minutes: number;
  status: string;
}

export interface RolloverPlan {
  needsNewLog: boolean;
  markPreviousMissed: boolean;
  deficitMinutes: number;
  penaltyMinutes: number;
  targetStudyMinutes: number;
}

export function computeRolloverPlan(params: {
  todayDate: string;
  latestLog: LatestLogSnapshot | null;
}): RolloverPlan {
  const { todayDate, latestLog } = params;

  if (latestLog && latestLog.log_date === todayDate) {
    return {
      needsNewLog: false,
      markPreviousMissed: false,
      deficitMinutes: 0,
      penaltyMinutes: 0,
      targetStudyMinutes: latestLog.target_study_minutes,
    };
  }

  if (latestLog && latestLog.log_date < todayDate && latestLog.status !== "completed") {
    const rollover = calculateStackedPenalty({
      targetStudyMinutes: latestLog.target_study_minutes ?? BASE_DAILY_STUDY_MINUTES,
      completedStudyMinutes: latestLog.completed_study_minutes ?? 0,
    });
    return {
      needsNewLog: true,
      markPreviousMissed: true,
      deficitMinutes: rollover.deficitMinutes,
      penaltyMinutes: rollover.nextDayPenaltyMinutes,
      targetStudyMinutes: rollover.nextDayTargetMinutes,
    };
  }

  return {
    needsNewLog: true,
    markPreviousMissed: false,
    deficitMinutes: 0,
    penaltyMinutes: 0,
    targetStudyMinutes: BASE_DAILY_STUDY_MINUTES,
  };
}

/**
 * Ensures today's daily_log exists in Firestore, atomically applying Stacked Penalty rollover if needed.
 */
export async function ensureTodayDailyLog(params: {
  uid: string;
  roadmapId: string;
  lessonId: string;
  todayDate: string;
}) {
  const db = getAdminDb();
  const todayLogId = `${params.roadmapId}_${params.todayDate}`;
  const todayLogRef = db.collection("daily_logs").doc(todayLogId);
  const existingSnap = await todayLogRef.get();

  if (existingSnap.exists) {
    return { todayLog: existingSnap.data()!, rolledOver: false };
  }

  const latestLogsSnap = await db
    .collection("daily_logs")
    .where("roadmap_id", "==", params.roadmapId)
    .orderBy("log_date", "desc")
    .limit(1)
    .get();

  const latestDoc = latestLogsSnap.empty ? null : latestLogsSnap.docs[0]!;
  const latestData = latestDoc ? (latestDoc.data() as LatestLogSnapshot) : null;

  const plan = computeRolloverPlan({
    todayDate: params.todayDate,
    latestLog: latestData,
  });

  const nowIso = new Date().toISOString();

  await db.runTransaction(async (tx) => {
    if (latestDoc && plan.markPreviousMissed) {
      tx.update(latestDoc.ref, { status: "missed" });
      if (plan.deficitMinutes > 0) {
        const penaltyRef = db.collection("penalties").doc();
        tx.set(penaltyRef, {
          id: penaltyRef.id,
          user_id: params.uid,
          roadmap_id: params.roadmapId,
          source_daily_log_id: latestDoc.id,
          target_daily_log_id: todayLogId,
          deficit_minutes: plan.deficitMinutes,
          status: "active",
          created_at: nowIso,
          cleared_at: null,
        });
      }
    }

    tx.set(todayLogRef, {
      id: todayLogId,
      user_id: params.uid,
      roadmap_id: params.roadmapId,
      lesson_id: params.lessonId,
      log_date: params.todayDate,
      base_study_minutes: BASE_DAILY_STUDY_MINUTES,
      penalty_minutes: plan.penaltyMinutes,
      target_study_minutes: plan.targetStudyMinutes,
      completed_study_minutes: 0,
      completed_study_seconds: 0,
      last_heartbeat_at: null,
      focus_violations_count: 0,
      homework_gate_status: "locked",
      status: "pending",
      created_at: nowIso,
    });
  });

  const createdSnap = await todayLogRef.get();
  return { todayLog: createdSnap.data()!, rolledOver: true };
}
