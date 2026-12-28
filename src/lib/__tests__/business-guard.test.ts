import { describe, expect, it } from "vitest";
import {
  assertGraduateEligibility,
  isValidPipelineStage,
  PIPELINE_STAGES,
} from "@/lib/business-guard";

describe("business-guard", () => {
  it("blocks uncertified users with 403 when roadmap is active or portfolio is missing", () => {
    expect(
      assertGraduateEligibility({ roadmapStatus: "active", hasPortfolio: false })
    ).toEqual({
      eligible: false,
      status: 403,
      reason: "Complete your roadmap and earn your Mastery Certificate to unlock Business Suite.",
    });

    expect(
      assertGraduateEligibility({ roadmapStatus: "completed", hasPortfolio: false })
    ).toEqual({
      eligible: false,
      status: 403,
      reason: "Complete your roadmap and earn your Mastery Certificate to unlock Business Suite.",
    });
  });

  it("allows access only when roadmap is completed and portfolio exists", () => {
    expect(
      assertGraduateEligibility({ roadmapStatus: "completed", hasPortfolio: true })
    ).toEqual({
      eligible: true,
    });
  });

  it("validates CRM pipeline stages", () => {
    expect(PIPELINE_STAGES).toEqual([
      "discovered",
      "drafted",
      "contacted",
      "replied",
      "negotiating",
      "won",
      "lost",
    ]);
    expect(isValidPipelineStage("negotiating")).toBe(true);
    expect(isValidPipelineStage("invalid_stage")).toBe(false);
  });
});
