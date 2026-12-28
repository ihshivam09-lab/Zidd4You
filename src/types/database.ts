export type ProficiencyLevel = "beginner" | "intermediate" | "master";
export type RoadmapStatus = "active" | "completed" | "paused";
export type HomeworkGateStatus = "locked" | "pending" | "passed" | "failed";
export type DailyLogStatus = "pending" | "in_progress" | "completed" | "missed";
export type SubmissionType = "code" | "link" | "text" | "file";
export type PipelineStage =
  | "discovered"
  | "drafted"
  | "contacted"
  | "replied"
  | "negotiating"
  | "won"
  | "lost";
export type PaymentGateway = "razorpay" | "stripe";
export type PaymentStatus =
  | "created"
  | "authorized"
  | "captured"
  | "failed"
  | "refunded";

export interface UserProfile {
  id: string;
  username: string;
  full_name: string;
  email: string;
  avatar_url: string | null;
  timezone: string;
  current_streak: number;
  longest_streak: number;
  total_focus_minutes: number;
  is_paid: boolean;
  plan: string;
  plan_expires_at: string | null;
  payment_id: string | null;
  order_id: string | null;
  payment_gateway: PaymentGateway | null;
  paid_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface Roadmap {
  id: string;
  user_id: string;
  skill_slug: string;
  skill_title: string;
  level: ProficiencyLevel;
  base_days: 180 | 90 | 30;
  extended_days: number;
  total_days: number;
  current_day_index: number;
  status: RoadmapStatus;
  started_at: string;
  completed_at: string | null;
}

export interface DailyLog {
  id: string;
  user_id: string;
  roadmap_id: string;
  lesson_id: string;
  log_date: string;
  base_study_minutes: number;
  penalty_minutes: number;
  target_study_minutes: number;
  completed_study_minutes: number;
  last_heartbeat_at: string | null;
  focus_violations_count: number;
  homework_gate_status: HomeworkGateStatus;
  status: DailyLogStatus;
  created_at: string;
}
