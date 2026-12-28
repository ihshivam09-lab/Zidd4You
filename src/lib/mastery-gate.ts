export const MASTERY_PASS_THRESHOLD = 50;

export interface MasteryGateInput {
  aiScore: number;
  currentDayIndex: number;
  baseDays: number;
  extendedDays: number;
}

export interface MasteryGateResult {
  passed: boolean;
  canAdvance: boolean;
  nextDayIndex: number;
  newExtendedDays: number;
  newTotalDays: number;
  addedExtensionDay: boolean;
  isFinalDayCompleted: boolean;
}

/**
 * Enforces the strict 50% Mastery Gate:
 * - Score >= 50%: advances to next day (clamped to baseDays) with no extension.
 * - Score < 50%: blocks progression, re-assigns same day, and adds +1 day to total duration.
 */
export function evaluateMasteryGate({
  aiScore,
  currentDayIndex,
  baseDays,
  extendedDays,
}: MasteryGateInput): MasteryGateResult {
  const clampedScore = Math.max(0, Math.min(100, aiScore));
  const passed = clampedScore >= MASTERY_PASS_THRESHOLD;

  if (passed) {
    const isFinalDayCompleted = currentDayIndex >= baseDays;
    return {
      passed: true,
      canAdvance: true,
      nextDayIndex: Math.min(baseDays, currentDayIndex + 1),
      newExtendedDays: extendedDays,
      newTotalDays: baseDays + extendedDays,
      addedExtensionDay: false,
      isFinalDayCompleted,
    };
  }

  const newExtendedDays = extendedDays + 1;
  return {
    passed: false,
    canAdvance: false,
    nextDayIndex: currentDayIndex,
    newExtendedDays,
    newTotalDays: baseDays + newExtendedDays,
    addedExtensionDay: true,
    isFinalDayCompleted: false,
  };
}
