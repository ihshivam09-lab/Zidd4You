import { describe, expect, it } from "vitest";
import {
  buildInitialRoadmapPayload,
  getBaseDaysForLevel,
  SKILL_CATALOG,
} from "@/lib/roadmap-generator";

describe("roadmap-generator", () => {
  it("maps proficiency levels to exact roadmap durations", () => {
    expect(getBaseDaysForLevel("beginner")).toBe(180);
    expect(getBaseDaysForLevel("intermediate")).toBe(90);
    expect(getBaseDaysForLevel("master")).toBe(30);
  });

  it("builds roadmap, Day 1 curated lesson, and Day 1 daily_log with 60m target", () => {
    const fixedDate = new Date("2026-12-24T17:00:00.000Z");
    const payload = buildInitialRoadmapPayload({
      userId: "user_123",
      skillSlug: "fullstack-web",
      level: "master",
      timezone: "Asia/Kolkata",
      now: fixedDate,
    });

    expect(payload.roadmap.base_days).toBe(30);
    expect(payload.roadmap.total_days).toBe(30);
    expect(payload.roadmap.extended_days).toBe(0);
    expect(payload.roadmap.current_day_index).toBe(1);
    expect(payload.roadmap.status).toBe("active");

    expect(payload.dayOneLesson.day_index).toBe(1);
    expect(payload.dayOneLesson.resources.some((r) => r.type === "youtube")).toBe(true);
    expect(payload.dayOneLesson.resources.some((r) => r.type === "docs")).toBe(true);
    expect(payload.dayOneLesson.resources.some((r) => r.type === "github")).toBe(true);

    expect(payload.dayOneLog.base_study_minutes).toBe(60);
    expect(payload.dayOneLog.penalty_minutes).toBe(0);
    expect(payload.dayOneLog.target_study_minutes).toBe(60);
    expect(payload.dayOneLog.completed_study_minutes).toBe(0);
    expect(payload.dayOneLog.homework_gate_status).toBe("locked");
    expect(payload.dayOneLog.status).toBe("pending");
    expect(payload.dayOneLog.log_date).toBe("2026-12-24");
  });

  it("throws on unsupported skill slug", () => {
    expect(() =>
      buildInitialRoadmapPayload({
        userId: "user_123",
        skillSlug: "non-existent-skill",
        level: "beginner",
        timezone: "UTC",
      })
    ).toThrow(/Unsupported skill/i);
  });

  it("exposes curated skills in SKILL_CATALOG", () => {
    expect(SKILL_CATALOG.length).toBeGreaterThanOrEqual(4);
  });
});
