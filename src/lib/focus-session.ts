export const MAX_HEARTBEAT_CREDIT_SECONDS = 35;
export const DEFAULT_INITIAL_HEARTBEAT_SECONDS = 30;

export interface HeartbeatCreditInput {
  lastHeartbeatAtIso: string | null;
  nowIso: string;
  isFullscreen: boolean;
  isTabVisible: boolean;
  isActiveInput: boolean;
  isVideoPlaying?: boolean;
  currentCompletedSeconds: number;
  targetStudyMinutes: number;
}

export interface HeartbeatCreditResult {
  creditedSeconds: number;
  newCompletedSeconds: number;
  newCompletedMinutes: number;
  violationIncrement: number;
  paused: boolean;
  completedTarget: boolean;
}

/**
 * Server-authoritative Focus Lock heartbeat calculator.
 * Never trusts client-submitted durations; caps credit to <= 35s per ping.
 */
export function computeHeartbeatCredit(
  input: HeartbeatCreditInput
): HeartbeatCreditResult {
  const safeCurrentSeconds = Math.max(0, Math.floor(input.currentCompletedSeconds));

  if (!input.isFullscreen || !input.isTabVisible) {
    const mins = Math.floor(safeCurrentSeconds / 60);
    return {
      creditedSeconds: 0,
      newCompletedSeconds: safeCurrentSeconds,
      newCompletedMinutes: mins,
      violationIncrement: 1,
      paused: true,
      completedTarget: mins >= input.targetStudyMinutes,
    };
  }

  if (!input.isActiveInput && !input.isVideoPlaying) {
    const mins = Math.floor(safeCurrentSeconds / 60);
    return {
      creditedSeconds: 0,
      newCompletedSeconds: safeCurrentSeconds,
      newCompletedMinutes: mins,
      violationIncrement: 0,
      paused: true,
      completedTarget: mins >= input.targetStudyMinutes,
    };
  }

  let creditedSeconds = DEFAULT_INITIAL_HEARTBEAT_SECONDS;
  if (input.lastHeartbeatAtIso) {
    const prevMs = Date.parse(input.lastHeartbeatAtIso);
    const nowMs = Date.parse(input.nowIso);
    if (!Number.isNaN(prevMs) && !Number.isNaN(nowMs)) {
      const diffSeconds = Math.floor((nowMs - prevMs) / 1000);
      creditedSeconds = Math.max(0, Math.min(MAX_HEARTBEAT_CREDIT_SECONDS, diffSeconds));
    }
  }

  const newCompletedSeconds = safeCurrentSeconds + creditedSeconds;
  const newCompletedMinutes = Math.floor(newCompletedSeconds / 60);
  const completedTarget = newCompletedMinutes >= input.targetStudyMinutes;

  return {
    creditedSeconds,
    newCompletedSeconds,
    newCompletedMinutes,
    violationIncrement: 0,
    paused: false,
    completedTarget,
  };
}

/**
 * Extracts a YouTube video ID from standard watch or youtu.be URLs.
 */
export function parseYouTubeVideoId(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes("youtu.be")) {
      const id = parsed.pathname.replace("/", "").trim();
      return id || null;
    }
    if (parsed.hostname.includes("youtube.com")) {
      const v = parsed.searchParams.get("v");
      return v ? v.trim() : null;
    }
    return null;
  } catch {
    return null;
  }
}
