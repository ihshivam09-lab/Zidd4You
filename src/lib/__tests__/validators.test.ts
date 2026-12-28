import { describe, expect, it } from "vitest";
import { onboardingSchema, homeworkSubmissionSchema } from "@/lib/validators";
import { redactSecrets } from "@/lib/security";

describe("validators and security helpers", () => {
  it("validates valid onboarding input", () => {
    const parsed = onboardingSchema.safeParse({
      username: "shivam_dev",
      fullName: "Shivam Kumar",
      skillSlug: "fullstack-web",
      level: "master",
      timezone: "Asia/Kolkata",
    });
    expect(parsed.success).toBe(true);
  });

  it("rejects homework submission with neither content nor fileUrl", () => {
    const parsed = homeworkSubmissionSchema.safeParse({
      dailyLogId: "11111111-1111-4111-8111-111111111111",
      lessonId: "22222222-2222-4222-8222-222222222222",
      submissionType: "code",
      content: "   ",
    });
    expect(parsed.success).toBe(false);
  });

  it("redacts sensitive keys recursively", () => {
    const sanitized = redactSecrets({
      user: "shivam",
      supabase_service_role_key: "super-secret",
      nested: { token: "abc123", ok: true },
    });
    expect(sanitized).toEqual({
      user: "shivam",
      supabase_service_role_key: "[REDACTED]",
      nested: { token: "[REDACTED]", ok: true },
    });
  });
});
