import { describe, expect, it } from "vitest";
import { computeRolloverPlan } from "@/lib/rollover-service";

describe("rollover-service", () => {
  it("returns no rollover needed when todayLog already exists", () => {
    const plan = computeRolloverPlan({
      todayDate: "2026-12-29",
      latestLog: {
        id: "rm1_2026-12-29",
        log_date: "2026-12-29",
        target_study_minutes: 60,
        completed_study_minutes: 20,
        status: "in_progress",
      },
    });

    expect(plan.needsNewLog).toBe(false);
    expect(plan.penaltyMinutes).toBe(0);
  });

  it("stacks uncompleted minutes from previous day onto today", () => {
    const plan = computeRolloverPlan({
      todayDate: "2026-12-29",
      latestLog: {
        id: "rm1_2026-12-28",
        log_date: "2026-12-28",
        target_study_minutes: 120,
        completed_study_minutes: 45,
        status: "in_progress",
      },
    });

    expect(plan.needsNewLog).toBe(true);
    expect(plan.markPreviousMissed).toBe(true);
    expect(plan.deficitMinutes).toBe(75);
    expect(plan.penaltyMinutes).toBe(75);
    expect(plan.targetStudyMinutes).toBe(135);
  });

  it("resets today to 60m when previous day was completed", () => {
    const plan = computeRolloverPlan({
      todayDate: "2026-12-29",
      latestLog: {
        id: "rm1_2026-12-28",
        log_date: "2026-12-28",
        target_study_minutes: 180,
        completed_study_minutes: 180,
        status: "completed",
      },
    });

    expect(plan.needsNewLog).toBe(true);
    expect(plan.markPreviousMissed).toBe(false);
    expect(plan.deficitMinutes).toBe(0);
    expect(plan.penaltyMinutes).toBe(0);
    expect(plan.targetStudyMinutes).toBe(60);
  });
});
