import { z } from "zod";

export const usernameSchema = z
  .string()
  .min(3)
  .max(30)
  .regex(/^[a-z0-9_-]{3,30}$/, "Username must be 3-30 lowercase alphanumeric, _ or - characters");

export const onboardingSchema = z.object({
  username: usernameSchema,
  fullName: z.string().min(2).max(80).trim(),
  skillSlug: z.string().min(2).max(64).trim(),
  level: z.enum(["beginner", "intermediate", "master"]),
  timezone: z.string().min(1).max(64),
});

export const focusHeartbeatSchema = z.object({
  dailyLogId: z.string().uuid(),
  isFullscreen: z.boolean(),
  isTabVisible: z.boolean(),
  isActiveInput: z.boolean(),
  isVideoPlaying: z.boolean().optional(),
});

export const homeworkSubmissionSchema = z
  .object({
    dailyLogId: z.string().uuid(),
    lessonId: z.string().uuid(),
    submissionType: z.enum(["code", "link", "text", "file"]),
    content: z.string().max(20000).optional(),
    fileUrl: z.string().url().optional(),
  })
  .refine((val) => Boolean(val.content?.trim() || val.fileUrl), {
    message: "Either content or fileUrl must be provided",
  });

export const paymentWebhookSchema = z.object({
  eventId: z.string().min(1),
  gateway: z.enum(["razorpay", "stripe"]),
  paymentId: z.string().min(1),
  orderId: z.string().optional(),
  userId: z.string().uuid(),
  plan: z.string().min(1),
  amountMinor: z.number().int().nonnegative(),
  currency: z.string().length(3).default("INR"),
  status: z.enum(["created", "authorized", "captured", "failed", "refunded"]),
});
