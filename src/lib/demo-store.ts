import { randomUUID } from "node:crypto";
import { computeHeartbeatCredit } from "@/lib/focus-session";
import { evaluateMasteryGate } from "@/lib/mastery-gate";
import {
  buildVerifiedPortfolio,
  type VerifiedPortfolioPayload,
} from "@/lib/portfolio-generator";
import {
  buildInitialRoadmapPayload,
  formatLocalDate,
  type CuratedResource,
} from "@/lib/roadmap-generator";
import { computeRolloverPlan } from "@/lib/rollover-service";
import type { PipelineStage, ProficiencyLevel, SubmissionType } from "@/types/database";

export const DEFAULT_GUEST_PROFILE = {
  uid: "guest_shivam_01",
  username: "shivam",
  displayName: "Shivam",
  timezone: "Asia/Kolkata",
  is_paid: true,
};

interface DemoLesson {
  id: string;
  roadmap_id: string;
  user_id: string;
  day_index: number;
  title: string;
  resources: CuratedResource[];
  homework_prompt: string;
  grading_rubric: Record<string, unknown>;
}

interface DemoDailyLog {
  id: string;
  user_id: string;
  roadmap_id: string;
  lesson_id: string;
  log_date: string;
  base_study_minutes: number;
  penalty_minutes: number;
  target_study_minutes: number;
  completed_study_minutes: number;
  completed_study_seconds: number;
  last_heartbeat_at: string | null;
  focus_violations_count: number;
  homework_gate_status: string;
  status: string;
  created_at: string;
}

interface DemoStoreState {
  users: Record<string, Record<string, unknown>>;
  roadmaps: Record<string, Record<string, unknown>>;
  lessons: Record<string, DemoLesson>;
  dailyLogs: Record<string, DemoDailyLog>;
  submissions: Record<string, Record<string, unknown>>;
  portfolios: Record<string, VerifiedPortfolioPayload>;
  leads: Record<string, Record<string, unknown>>;
}

const globalForDemo = globalThis as unknown as { __ziddDemoStore?: DemoStoreState };

function getStore(): DemoStoreState {
  if (!globalForDemo.__ziddDemoStore) {
    globalForDemo.__ziddDemoStore = {
      users: {},
      roadmaps: {},
      lessons: {},
      dailyLogs: {},
      submissions: {},
      portfolios: {},
      leads: {},
    };
  }
  return globalForDemo.__ziddDemoStore;
}

export function demoCompleteFlowReset(uid: string) {
  const store = getStore();
  delete store.users[uid];
  for (const [k, v] of Object.entries(store.roadmaps)) {
    if (v.user_id === uid) delete store.roadmaps[k];
  }
  for (const [k, v] of Object.entries(store.lessons)) {
    if (v.user_id === uid) delete store.lessons[k];
  }
  for (const [k, v] of Object.entries(store.dailyLogs)) {
    if (v.user_id === uid) delete store.dailyLogs[k];
  }
  for (const [k, v] of Object.entries(store.submissions)) {
    if (v.user_id === uid) delete store.submissions[k];
  }
  delete store.portfolios[uid];
  for (const [k, v] of Object.entries(store.leads)) {
    if (v.user_id === uid) delete store.leads[k];
  }
}

export function demoOnboard(params: {
  uid: string;
  username: string;
  fullName: string;
  skillSlug: string;
  level: ProficiencyLevel;
  timezone: string;
}) {
  demoCompleteFlowReset(params.uid);
  const store = getStore();
  const payload = buildInitialRoadmapPayload({
    userId: params.uid,
    skillSlug: params.skillSlug,
    level: params.level,
    timezone: params.timezone,
  });

  const nowIso = new Date().toISOString();
  const roadmapId = `rm_${randomUUID().slice(0, 8)}`;
  const lessonId = `lsn_${randomUUID().slice(0, 8)}`;
  const dailyLogId = `${roadmapId}_${payload.dayOneLog.log_date}`;

  store.users[params.uid] = {
    id: params.uid,
    username: params.username,
    full_name: params.fullName,
    email: `${params.username}@zidd4you.local`,
    timezone: params.timezone,
    current_streak: 0,
    longest_streak: 0,
    total_focus_minutes: 0,
    is_paid: true,
    plan: "pro_mastery",
    created_at: nowIso,
    updated_at: nowIso,
  };

  store.roadmaps[roadmapId] = { id: roadmapId, ...payload.roadmap };
  store.lessons[lessonId] = { id: lessonId, roadmap_id: roadmapId, ...payload.dayOneLesson };
  store.dailyLogs[dailyLogId] = {
    id: dailyLogId,
    roadmap_id: roadmapId,
    lesson_id: lessonId,
    completed_study_seconds: 0,
    ...payload.dayOneLog,
  };

  return { roadmapId, dailyLogId };
}

export function demoGetDashboard(uid: string) {
  const store = getStore();
  const user = store.users[uid];
  const roadmap = Object.values(store.roadmaps).find((r) => r.user_id === uid);
  if (!user || !roadmap) {
    return { needsOnboarding: true as const };
  }

  const lesson = Object.values(store.lessons).find(
    (l) => l.roadmap_id === roadmap.id && l.day_index === roadmap.current_day_index
  );
  const todayDate = formatLocalDate(new Date(), String(user.timezone || "Asia/Kolkata"));
  const todayLogId = `${roadmap.id}_${todayDate}`;
  let todayLog = store.dailyLogs[todayLogId];

  if (!todayLog && lesson) {
    const logs = Object.values(store.dailyLogs)
      .filter((l) => l.roadmap_id === roadmap.id)
      .sort((a, b) => b.log_date.localeCompare(a.log_date));
    const latest = logs[0] ?? null;
    const plan = computeRolloverPlan({ todayDate, latestLog: latest });
    if (latest && plan.markPreviousMissed) {
      latest.status = "missed";
    }
    todayLog = {
      id: todayLogId,
      user_id: uid,
      roadmap_id: String(roadmap.id),
      lesson_id: lesson.id,
      log_date: todayDate,
      base_study_minutes: 60,
      penalty_minutes: plan.penaltyMinutes,
      target_study_minutes: plan.targetStudyMinutes,
      completed_study_minutes: 0,
      completed_study_seconds: 0,
      last_heartbeat_at: null,
      focus_violations_count: 0,
      homework_gate_status: "locked",
      status: "pending",
      created_at: new Date().toISOString(),
    };
    store.dailyLogs[todayLogId] = todayLog;
  }

  return {
    needsOnboarding: false as const,
    hasPortfolio: Boolean(store.portfolios[uid]),
    user,
    roadmap: roadmap as Record<string, unknown> & {
      base_days: number;
      extended_days: number;
      total_days: number;
      current_day_index: number;
      skill_title: string;
    },
    lesson: lesson ?? null,
    todayLog: todayLog ?? null,
  };
}

export function demoRecordHeartbeat(params: {
  uid: string;
  dailyLogId: string;
  isFullscreen: boolean;
  isTabVisible: boolean;
  isActiveInput: boolean;
  isVideoPlaying?: boolean;
}) {
  const store = getStore();
  const log = store.dailyLogs[params.dailyLogId];
  if (!log || log.user_id !== params.uid) {
    throw new Error("Daily log not found");
  }

  const nowIso = new Date().toISOString();
  const credit = computeHeartbeatCredit({
    lastHeartbeatAtIso: log.last_heartbeat_at,
    nowIso,
    isFullscreen: params.isFullscreen,
    isTabVisible: params.isTabVisible,
    isActiveInput: params.isActiveInput,
    isVideoPlaying: params.isVideoPlaying,
    currentCompletedSeconds: log.completed_study_seconds,
    targetStudyMinutes: log.target_study_minutes,
  });

  const earnedWhole = Math.max(0, credit.newCompletedMinutes - log.completed_study_minutes);
  log.completed_study_seconds = credit.newCompletedSeconds;
  log.completed_study_minutes = credit.newCompletedMinutes;
  log.last_heartbeat_at = nowIso;
  log.focus_violations_count += credit.violationIncrement;
  log.status = credit.completedTarget ? "completed" : "in_progress";
  log.homework_gate_status = credit.completedTarget
    ? log.homework_gate_status === "passed"
      ? "passed"
      : "pending"
    : log.homework_gate_status;

  const user = store.users[params.uid];
  if (user && earnedWhole > 0) {
    user.total_focus_minutes = Number(user.total_focus_minutes || 0) + earnedWhole;
  }

  return { ...credit, dailyLog: log };
}

export function demoEvaluateHomework(params: {
  uid: string;
  dailyLogId: string;
  lessonId: string;
  submissionType: SubmissionType;
  content?: string;
  fileUrl?: string;
  provider: string;
  score: number;
  feedback: { summary: string; strengths: string[]; improvements: string[] };
}) {
  const store = getStore();
  const log = store.dailyLogs[params.dailyLogId];
  const lesson = store.lessons[params.lessonId];
  const user = store.users[params.uid];
  if (!log || !lesson || !user) throw new Error("Record not found");

  const roadmap = store.roadmaps[log.roadmap_id];
  if (!roadmap) throw new Error("Roadmap not found");

  const gate = evaluateMasteryGate({
    aiScore: params.score,
    currentDayIndex: Number(roadmap.current_day_index),
    baseDays: Number(roadmap.base_days),
    extendedDays: Number(roadmap.extended_days || 0),
  });

  const subId = `sub_${randomUUID().slice(0, 8)}`;
  const nowIso = new Date().toISOString();
  store.submissions[subId] = {
    id: subId,
    daily_log_id: params.dailyLogId,
    user_id: params.uid,
    lesson_id: params.lessonId,
    submission_type: params.submissionType,
    content: params.content ?? null,
    file_url: params.fileUrl ?? null,
    ai_provider: params.provider,
    ai_score: params.score,
    ai_feedback: params.feedback,
    passed: gate.passed,
    triggered_extension: gate.addedExtensionDay,
    submitted_at: nowIso,
  };

  log.homework_gate_status = gate.passed ? "passed" : "failed";

  if (gate.passed) {
    const nextStreak = Number(user.current_streak || 0) + 1;
    user.current_streak = nextStreak;
    user.longest_streak = Math.max(Number(user.longest_streak || 0), nextStreak);
    roadmap.current_day_index = gate.nextDayIndex;
    if (gate.isFinalDayCompleted) {
      roadmap.status = "completed";
      roadmap.completed_at = nowIso;
      store.portfolios[params.uid] = buildVerifiedPortfolio({
        userId: params.uid,
        username: String(user.username),
        roadmapId: String(roadmap.id),
        totalFocusMinutes: Number(user.total_focus_minutes || 60),
        longestStreak: Number(user.longest_streak),
        submissions: [
          {
            lessonTitle: lesson.title,
            aiScore: params.score,
            submissionType: params.submissionType,
            passed: true,
          },
        ],
        issuedAtIso: nowIso,
      });
    } else {
      const nextLessonId = `lsn_${randomUUID().slice(0, 8)}`;
      store.lessons[nextLessonId] = {
        id: nextLessonId,
        roadmap_id: String(roadmap.id),
        user_id: params.uid,
        day_index: gate.nextDayIndex,
        title: `Day ${gate.nextDayIndex}: Applied ${roadmap.skill_title} Practice`,
        resources: lesson.resources,
        homework_prompt: `Build and document Day ${gate.nextDayIndex} deliverable for ${roadmap.skill_title}.`,
        grading_rubric: lesson.grading_rubric,
      };
    }
  } else {
    roadmap.extended_days = gate.newExtendedDays;
    roadmap.total_days = gate.newTotalDays;
  }

  return { submissionId: subId, gate };
}

export function demoGetRoadmap(uid: string) {
  const store = getStore();
  const roadmap = Object.values(store.roadmaps).find((r) => r.user_id === uid);
  if (!roadmap) return { needsOnboarding: true as const };
  const logs = Object.values(store.dailyLogs).filter((l) => l.roadmap_id === roadmap.id);
  return { needsOnboarding: false as const, roadmap, logs };
}

export function demoGetPublicPortfolio(username: string) {
  const store = getStore();
  const portfolio = Object.values(store.portfolios).find(
    (p) => String(p.username).toLowerCase() === username.toLowerCase() && p.is_public === true
  );
  if (!portfolio) return null;
  const user = store.users[String(portfolio.user_id)];
  const roadmap = store.roadmaps[String(portfolio.roadmap_id)];
  return {
    portfolio,
    graduateName: String(user?.full_name ?? portfolio.username),
    skillTitle: String(roadmap?.skill_title ?? "Verified Skill"),
    level: String(roadmap?.level ?? "master"),
  };
}

export function demoGetCertificate(code: string) {
  const store = getStore();
  const portfolio = Object.values(store.portfolios).find(
    (p) =>
      String(p.certificate_code).toUpperCase() === code.toUpperCase() &&
      p.is_public === true
  );
  if (!portfolio) return null;
  const user = store.users[String(portfolio.user_id)];
  const roadmap = store.roadmaps[String(portfolio.roadmap_id)];
  return {
    portfolio,
    graduateName: String(user?.full_name ?? portfolio.username),
    skillTitle: String(roadmap?.skill_title ?? "Verified Skill"),
    level: String(roadmap?.level ?? "master"),
  };
}

export function demoGetBusinessContext(uid: string) {
  const store = getStore();
  const portfolio = store.portfolios[uid];
  const roadmap = Object.values(store.roadmaps).find(
    (r) => r.user_id === uid && r.status === "completed"
  );
  if (!portfolio || !roadmap) return null;
  const leads = Object.values(store.leads).filter((l) => l.user_id === uid);
  return { portfolio, roadmap, leads };
}

export function demoSaveLeads(uid: string, roadmapId: string, docs: Record<string, unknown>[]) {
  const store = getStore();
  for (const doc of docs) {
    const id = `lead_${randomUUID().slice(0, 8)}`;
    store.leads[id] = { ...doc, id, user_id: uid, roadmap_id: roadmapId };
  }
  return Object.values(store.leads).filter((l) => l.user_id === uid);
}

export function demoUpdateLead(
  uid: string,
  leadId: string,
  patch: { pipeline_stage?: PipelineStage; notes?: string; next_follow_up_at?: string | null }
) {
  const store = getStore();
  const lead = store.leads[leadId];
  if (!lead || lead.user_id !== uid) return null;
  Object.assign(lead, patch, { updated_at: new Date().toISOString() });
  return lead;
}
