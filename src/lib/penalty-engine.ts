export const BASE_DAILY_STUDY_MINUTES = 60;

export interface PenaltyRolloverInput {
  targetStudyMinutes: number;
  completedStudyMinutes: number;
  baseStudyMinutes?: number;
}

export interface PenaltyRolloverResult {
  deficitMinutes: number;
  nextDayPenaltyMinutes: number;
  nextDayTargetMinutes: number;
  backlogCleared: boolean;
}

/**
 * Computes the next day's stacked penalty and total required study minutes.
 * - Minimum base requirement is always >= 60 minutes.
 * - Any uncompleted deficit stacks 1:1 onto the next day.
 * - Clearing the full target resets next day's penalty to 0.
 */
export function calculateStackedPenalty({
  targetStudyMinutes,
  completedStudyMinutes,
  baseStudyMinutes = BASE_DAILY_STUDY_MINUTES,
}: PenaltyRolloverInput): PenaltyRolloverResult {
  const safeBase = Math.max(BASE_DAILY_STUDY_MINUTES, Math.floor(baseStudyMinutes));
  const safeTarget = Math.max(safeBase, Math.floor(targetStudyMinutes));
  const safeCompleted = Math.max(0, Math.floor(completedStudyMinutes));

  const deficitMinutes = Math.max(0, safeTarget - safeCompleted);
  const backlogCleared = deficitMinutes === 0;
  const nextDayPenaltyMinutes = deficitMinutes;
  const nextDayTargetMinutes = safeBase + nextDayPenaltyMinutes;

  return {
    deficitMinutes,
    nextDayPenaltyMinutes,
    nextDayTargetMinutes,
    backlogCleared,
  };
}
