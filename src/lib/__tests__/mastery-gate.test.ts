import { describe, expect, it } from "vitest";
import { evaluateMasteryGate } from "@/lib/mastery-gate";

describe("evaluateMasteryGate", () => {
  it("blocks progression and adds +1 day when AI score is below 50%", () => {
    const res = evaluateMasteryGate({
      aiScore: 49.5,
      currentDayIndex: 5,
      baseDays: 30,
      extendedDays: 0,
    });

    expect(res).toEqual({
      passed: false,
      canAdvance: false,
      nextDayIndex: 5,
      newExtendedDays: 1,
      newTotalDays: 31,
      addedExtensionDay: true,
      isFinalDayCompleted: false,
    });
  });

  it("advances to next day with no extension when AI score is exactly 50%", () => {
    const res = evaluateMasteryGate({
      aiScore: 50,
      currentDayIndex: 5,
      baseDays: 30,
      extendedDays: 2,
    });

    expect(res).toEqual({
      passed: true,
      canAdvance: true,
      nextDayIndex: 6,
      newExtendedDays: 2,
      newTotalDays: 32,
      addedExtensionDay: false,
      isFinalDayCompleted: false,
    });
  });

  it("does not exceed baseDays on the final day and signals roadmap completion", () => {
    const res = evaluateMasteryGate({
      aiScore: 88,
      currentDayIndex: 180,
      baseDays: 180,
      extendedDays: 4,
    });

    expect(res.nextDayIndex).toBe(180);
    expect(res.newTotalDays).toBe(184);
    expect(res.isFinalDayCompleted).toBe(true);
  });
});
