import { describe, expect, it } from "vitest";
import { computeHeartbeatCredit, parseYouTubeVideoId } from "@/lib/focus-session";

describe("focus-session", () => {
  it("credits 30 seconds on initial valid fullscreen heartbeat", () => {
    const res = computeHeartbeatCredit({
      lastHeartbeatAtIso: null,
      nowIso: "2026-12-24T18:00:30.000Z",
      isFullscreen: true,
      isTabVisible: true,
      isActiveInput: true,
      isVideoPlaying: false,
      currentCompletedSeconds: 0,
      targetStudyMinutes: 60,
    });

    expect(res.violationIncrement).toBe(0);
    expect(res.creditedSeconds).toBe(30);
    expect(res.newCompletedSeconds).toBe(30);
    expect(res.newCompletedMinutes).toBe(0);
    expect(res.paused).toBe(false);
    expect(res.completedTarget).toBe(false);
  });

  it("caps heartbeat credit to 35 seconds max to prevent client clock tampering", () => {
    const res = computeHeartbeatCredit({
      lastHeartbeatAtIso: "2026-12-24T17:00:00.000Z",
      nowIso: "2026-12-24T18:00:00.000Z",
      isFullscreen: true,
      isTabVisible: true,
      isActiveInput: true,
      isVideoPlaying: true,
      currentCompletedSeconds: 60,
      targetStudyMinutes: 60,
    });

    expect(res.creditedSeconds).toBe(35);
    expect(res.newCompletedSeconds).toBe(95);
    expect(res.newCompletedMinutes).toBe(1);
  });

  it("records a violation and credits 0 seconds when fullscreen is exited or tab is hidden", () => {
    const res = computeHeartbeatCredit({
      lastHeartbeatAtIso: "2026-12-24T18:00:00.000Z",
      nowIso: "2026-12-24T18:00:30.000Z",
      isFullscreen: false,
      isTabVisible: true,
      isActiveInput: true,
      isVideoPlaying: true,
      currentCompletedSeconds: 120,
      targetStudyMinutes: 60,
    });

    expect(res.violationIncrement).toBe(1);
    expect(res.creditedSeconds).toBe(0);
    expect(res.newCompletedSeconds).toBe(120);
    expect(res.paused).toBe(true);
  });

  it("pauses without violation when user is idle and video is not playing", () => {
    const res = computeHeartbeatCredit({
      lastHeartbeatAtIso: "2026-12-24T18:00:00.000Z",
      nowIso: "2026-12-24T18:00:30.000Z",
      isFullscreen: true,
      isTabVisible: true,
      isActiveInput: false,
      isVideoPlaying: false,
      currentCompletedSeconds: 120,
      targetStudyMinutes: 60,
    });

    expect(res.violationIncrement).toBe(0);
    expect(res.creditedSeconds).toBe(0);
    expect(res.paused).toBe(true);
  });

  it("marks completedTarget true when target minutes are reached", () => {
    const res = computeHeartbeatCredit({
      lastHeartbeatAtIso: "2026-12-24T18:00:00.000Z",
      nowIso: "2026-12-24T18:00:30.000Z",
      isFullscreen: true,
      isTabVisible: true,
      isActiveInput: true,
      isVideoPlaying: true,
      currentCompletedSeconds: 3570,
      targetStudyMinutes: 60,
    });

    expect(res.newCompletedSeconds).toBe(3600);
    expect(res.newCompletedMinutes).toBe(60);
    expect(res.completedTarget).toBe(true);
  });

  it("extracts YouTube video ID from standard and short URLs", () => {
    expect(parseYouTubeVideoId("https://www.youtube.com/watch?v=30LWjhZzg50")).toBe(
      "30LWjhZzg50"
    );
    expect(parseYouTubeVideoId("https://youtu.be/30LWjhZzg50")).toBe("30LWjhZzg50");
    expect(parseYouTubeVideoId("https://example.com")).toBeNull();
  });
});
