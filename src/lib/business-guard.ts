import type { PipelineStage, RoadmapStatus } from "@/types/database";

export const PIPELINE_STAGES: PipelineStage[] = [
  "discovered",
  "drafted",
  "contacted",
  "replied",
  "negotiating",
  "won",
  "lost",
];

export function isValidPipelineStage(stage: string): stage is PipelineStage {
  return (PIPELINE_STAGES as string[]).includes(stage);
}

export function assertGraduateEligibility(params: {
  roadmapStatus: RoadmapStatus | string | null;
  hasPortfolio: boolean;
}): { eligible: true } | { eligible: false; status: 403; reason: string } {
  if (params.roadmapStatus === "completed" && params.hasPortfolio) {
    return { eligible: true };
  }

  return {
    eligible: false,
    status: 403,
    reason: "Complete your roadmap and earn your Mastery Certificate to unlock Business Suite.",
  };
}
