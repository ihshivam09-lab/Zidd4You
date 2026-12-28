import { randomUUID } from "node:crypto";
import type { SubmissionType } from "@/types/database";

export interface PortfolioSubmissionInput {
  lessonTitle: string;
  aiScore: number;
  submissionType: SubmissionType;
  passed: boolean;
}

export interface FeaturedProject {
  title: string;
  score: number;
  submission_type: SubmissionType;
}

export interface VerifiedPortfolioPayload {
  id: string;
  user_id: string;
  roadmap_id: string;
  username: string;
  certificate_code: string;
  total_verified_hours: number;
  longest_streak: number;
  avg_ai_score: number;
  featured_projects: FeaturedProject[];
  is_public: boolean;
  issued_at: string;
}

export function generateCertificateCode(
  year: number = new Date().getUTCFullYear(),
  suffix?: string
): string {
  const codePart = (suffix ?? randomUUID().replace(/-/g, "").slice(0, 6)).toUpperCase();
  return `Z4Y-${year}-${codePart}`;
}

export function buildVerifiedPortfolio(params: {
  userId: string;
  username: string;
  roadmapId: string;
  totalFocusMinutes: number;
  longestStreak: number;
  submissions: PortfolioSubmissionInput[];
  issuedAtIso?: string;
}): VerifiedPortfolioPayload {
  const issuedAt = params.issuedAtIso ?? new Date().toISOString();
  const year = new Date(issuedAt).getUTCFullYear();

  const passedSubmissions = params.submissions.filter((s) => s.passed);
  const avgScore =
    passedSubmissions.length > 0
      ? Math.round(
          (passedSubmissions.reduce((acc, s) => acc + s.aiScore, 0) /
            passedSubmissions.length) *
            100
        ) / 100
      : 0;

  const featuredProjects: FeaturedProject[] = [...passedSubmissions]
    .sort((a, b) => b.aiScore - a.aiScore)
    .slice(0, 6)
    .map((s) => ({
      title: s.lessonTitle,
      score: s.aiScore,
      submission_type: s.submissionType,
    }));

  const totalVerifiedHours =
    Math.round((Math.max(0, params.totalFocusMinutes) / 60) * 100) / 100;

  return {
    id: params.userId,
    user_id: params.userId,
    roadmap_id: params.roadmapId,
    username: params.username,
    certificate_code: generateCertificateCode(year),
    total_verified_hours: totalVerifiedHours,
    longest_streak: Math.max(0, params.longestStreak),
    avg_ai_score: avgScore,
    featured_projects: featuredProjects,
    is_public: true,
    issued_at: issuedAt,
  };
}

export function isPortfolioAccessible(
  portfolio: { user_id: string; is_public: boolean },
  viewerUid: string | null
): boolean {
  if (portfolio.is_public) return true;
  return Boolean(viewerUid && viewerUid === portfolio.user_id);
}
