import { describe, expect, it } from "vitest";
import {
  DEFAULT_GUEST_PROFILE,
  demoCompleteFlowReset,
  demoGetDashboard,
  demoOnboard,
  demoRecordHeartbeat,
} from "@/lib/demo-store";

describe("demo-store & instant guest session", () => {
  it("provides the default instant guest profile", () => {
    expect(DEFAULT_GUEST_PROFILE).toEqual({
      uid: "guest_shivam_01",
      username: "shivam",
      displayName: "Shivam",
      timezone: "Asia/Kolkata",
      is_paid: true,
    });
  });

  it("supports full onboarding -> focus heartbeat -> reset cycle without Firebase env", () => {
    demoCompleteFlowReset("guest_shivam_01");

    const before = demoGetDashboard("guest_shivam_01");
    expect(before.needsOnboarding).toBe(true);

    const onboarded = demoOnboard({
      uid: "guest_shivam_01",
      username: "shivam",
      fullName: "Shivam",
      skillSlug: "fullstack-web",
      level: "master",
      timezone: "Asia/Kolkata",
    });

    expect(onboarded.roadmapId).toBeTruthy();
    expect(onboarded.dailyLogId).toBeTruthy();

    const hb = demoRecordHeartbeat({
      uid: "guest_shivam_01",
      dailyLogId: onboarded.dailyLogId,
      isFullscreen: true,
      isTabVisible: true,
      isActiveInput: true,
      isVideoPlaying: true,
    });

    expect(hb.creditedSeconds).toBe(30);

    const after = demoGetDashboard("guest_shivam_01");
    expect(after.needsOnboarding).toBe(false);
    expect(after.roadmap?.base_days).toBe(30);

    demoCompleteFlowReset("guest_shivam_01");
    expect(demoGetDashboard("guest_shivam_01").needsOnboarding).toBe(true);
  });
});
