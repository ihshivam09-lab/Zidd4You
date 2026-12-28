import { describe, expect, it } from "vitest";
import { calculateStackedPenalty } from "@/lib/penalty-engine";

describe("calculateStackedPenalty", () => {
  it("stacks 60 minutes onto Day 2 when Day 1 is completely missed", () => {
    const res = calculateStackedPenalty({
      targetStudyMinutes: 60,
      completedStudyMinutes: 0,
    });
    expect(res).toEqual({
      deficitMinutes: 60,
      nextDayPenaltyMinutes: 60,
      nextDayTargetMinutes: 120,
      backlogCleared: false,
    });
  });

  it("stacks 120 minutes onto Day 3 when Day 2 (120m) is completely missed", () => {
    const res = calculateStackedPenalty({
      targetStudyMinutes: 120,
      completedStudyMinutes: 0,
    });
    expect(res).toEqual({
      deficitMinutes: 120,
      nextDayPenaltyMinutes: 120,
      nextDayTargetMinutes: 180,
      backlogCleared: false,
    });
  });

  it("carries only remaining deficit on partial completion", () => {
    const res = calculateStackedPenalty({
      targetStudyMinutes: 120,
      completedStudyMinutes: 90,
    });
    expect(res).toEqual({
      deficitMinutes: 30,
      nextDayPenaltyMinutes: 30,
      nextDayTargetMinutes: 90,
      backlogCleared: false,
    });
  });

  it("resets penalty to 0 and target to 60m when full stacked requirement is cleared", () => {
    const res = calculateStackedPenalty({
      targetStudyMinutes: 180,
      completedStudyMinutes: 180,
    });
    expect(res).toEqual({
      deficitMinutes: 0,
      nextDayPenaltyMinutes: 0,
      nextDayTargetMinutes: 60,
      backlogCleared: true,
    });
  });
});
