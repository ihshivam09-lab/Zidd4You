import { describe, expect, it } from "vitest";
import {
  buildVerifiedPortfolio,
  generateCertificateCode,
  isPortfolioAccessible,
} from "@/lib/portfolio-generator";

describe("portfolio-generator", () => {
  it("generates a valid Z4Y-YYYY-XXXXXX certificate code", () => {
    const code = generateCertificateCode(2026, "8f3a9c");
    expect(code).toBe("Z4Y-2026-8F3A9C");
  });

  it("aggregates verified hours, average AI score, and featured projects", () => {
    const portfolio = buildVerifiedPortfolio({
      userId: "user_1",
      username: "shivam_dev",
      roadmapId: "rm_1",
      totalFocusMinutes: 1890, // 31.5 hours
      longestStreak: 30,
      submissions: [
        {
          lessonTitle: "Day 1: HTTP & TS",
          aiScore: 80,
          submissionType: "code",
          passed: true,
        },
        {
          lessonTitle: "Day 2: Failed Attempt",
          aiScore: 35,
          submissionType: "text",
          passed: false,
        },
        {
          lessonTitle: "Day 2: Passed Retry",
          aiScore: 90,
          submissionType: "link",
          passed: true,
        },
      ],
      issuedAtIso: "2026-12-24T18:00:00.000Z",
    });

    expect(portfolio.total_verified_hours).toBe(31.5);
    expect(portfolio.longest_streak).toBe(30);
    expect(portfolio.avg_ai_score).toBe(85); // mean of passed submissions (80, 90)
    expect(portfolio.featured_projects).toHaveLength(2);
    expect(portfolio.featured_projects[0]?.score).toBe(90);
    expect(portfolio.is_public).toBe(true);
    expect(portfolio.certificate_code).toMatch(/^Z4Y-2026-[A-Z0-9]{6}$/);
  });

  it("enforces is_public privacy for non-owners", () => {
    const privatePortfolio = { user_id: "owner_1", is_public: false };
    expect(isPortfolioAccessible(privatePortfolio, null)).toBe(false);
    expect(isPortfolioAccessible(privatePortfolio, "other_user")).toBe(false);
    expect(isPortfolioAccessible(privatePortfolio, "owner_1")).toBe(true);

    const publicPortfolio = { user_id: "owner_1", is_public: true };
    expect(isPortfolioAccessible(publicPortfolio, null)).toBe(true);
  });
});
