import type { ProficiencyLevel } from "@/types/database";

export interface CuratedResource {
  type: "youtube" | "docs" | "github" | "paid";
  title: string;
  url: string;
  duration_min: number;
}

export interface SkillDefinition {
  slug: string;
  title: string;
  tagline: string;
  dayOneTitle: string;
  dayOneResources: CuratedResource[];
  dayOneHomeworkPrompt: string;
}

export const SKILL_CATALOG: SkillDefinition[] = [
  {
    slug: "fullstack-web",
    title: "Full-Stack Web Engineering",
    tagline: "Next.js, TypeScript, APIs, Auth & Production Deployment",
    dayOneTitle: "Day 1: Semantic HTML, HTTP Lifecycle & TypeScript Foundations",
    dayOneResources: [
      {
        type: "youtube",
        title: "How the Web Works & Modern TypeScript Crash Course",
        url: "https://www.youtube.com/watch?v=30LWjhZzg50",
        duration_min: 35,
      },
      {
        type: "docs",
        title: "MDN HTTP Overview & TypeScript Handbook",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview",
        duration_min: 15,
      },
      {
        type: "github",
        title: "TypeScript Exercises Starter Repository",
        url: "https://github.com/typescript-exercises/typescript-exercises",
        duration_min: 10,
      },
    ],
    dayOneHomeworkPrompt:
      "Build a typed TypeScript interface & validator for a user profile and explain the HTTP status codes used in a REST signup flow.",
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX & Product Design",
    tagline: "Design Systems, Figma Workflows, Typography & Conversion UX",
    dayOneTitle: "Day 1: Visual Hierarchy, Grid Systems & High-Contrast Typography",
    dayOneResources: [
      {
        type: "youtube",
        title: "Visual Hierarchy & Layout Grids Deep Dive",
        url: "https://www.youtube.com/watch?v=qZWDQI45v4s",
        duration_min: 30,
      },
      {
        type: "docs",
        title: "Material Design 3 — Typography & Spacing Guidelines",
        url: "https://m3.material.io/styles/typography/overview",
        duration_min: 20,
      },
      {
        type: "github",
        title: "Open Design Systems Reference List",
        url: "https://github.com/alexpate/awesome-design-systems",
        duration_min: 10,
      },
    ],
    dayOneHomeworkPrompt:
      "Submit a wireframe breakdown or screenshot of a 3-tier pricing card redesign with contrast ratios and spacing tokens.",
  },
  {
    slug: "ai-automation",
    title: "AI Agents & Workflow Automation",
    tagline: "LLM Routing, Prompt Engineering, Tool Calling & Business Workflows",
    dayOneTitle: "Day 1: Structured Outputs, Tool Calling & Deterministic Guardrails",
    dayOneResources: [
      {
        type: "youtube",
        title: "Building Reliable AI Agents & Structured JSON Outputs",
        url: "https://www.youtube.com/watch?v=sal78ACtGTc",
        duration_min: 35,
      },
      {
        type: "docs",
        title: "Prompt Engineering & JSON Schema Guide",
        url: "https://platform.openai.com/docs/guides/prompt-engineering",
        duration_min: 15,
      },
      {
        type: "github",
        title: "Awesome AI Agents & Orchestration Patterns",
        url: "https://github.com/e2b-dev/awesome-ai-agents",
        duration_min: 10,
      },
    ],
    dayOneHomeworkPrompt:
      "Write a JSON schema and system prompt for an automated lead-qualification agent that rejects incomplete inputs.",
  },
  {
    slug: "copywriting",
    title: "High-Conversion Copywriting",
    tagline: "Landing Pages, Cold Outreach, Positioning & Retention Sequences",
    dayOneTitle: "Day 1: Value Proposition Architecture & Pain-Point Framing",
    dayOneResources: [
      {
        type: "youtube",
        title: "How to Write Clear, High-Converting Hero Copy",
        url: "https://www.youtube.com/watch?v=1X2yZ3a4b5c",
        duration_min: 30,
      },
      {
        type: "docs",
        title: "Julian Shapiro — Landing Page Copywriting Guide",
        url: "https://www.julian.com/guide/growth/landing-pages",
        duration_min: 20,
      },
      {
        type: "github",
        title: "Open-Source Marketing & Copywriting Playbooks",
        url: "https://github.com/EbookFoundation/free-programming-books",
        duration_min: 10,
      },
    ],
    dayOneHomeworkPrompt:
      "Rewrite a SaaS hero headline, subheadline, and primary CTA for a B2B founder persona in under 60 words.",
  },
];

export function getBaseDaysForLevel(level: ProficiencyLevel): 180 | 90 | 30 {
  switch (level) {
    case "beginner":
      return 180;
    case "intermediate":
      return 90;
    case "master":
      return 30;
  }
}

export function formatLocalDate(date: Date, timezone: string): string {
  try {
    const formatter = new Intl.DateTimeFormat("en-CA", {
      timeZone: timezone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    });
    return formatter.format(date);
  } catch {
    return date.toISOString().slice(0, 10);
  }
}

export function buildInitialRoadmapPayload(params: {
  userId: string;
  skillSlug: string;
  level: ProficiencyLevel;
  timezone: string;
  now?: Date;
}) {
  const skill = SKILL_CATALOG.find((s) => s.slug === params.skillSlug);
  if (!skill) {
    throw new Error(`Unsupported skill: ${params.skillSlug}`);
  }

  const now = params.now ?? new Date();
  const baseDays = getBaseDaysForLevel(params.level);
  const logDate = formatLocalDate(now, params.timezone);
  const nowIso = now.toISOString();

  return {
    roadmap: {
      user_id: params.userId,
      skill_slug: skill.slug,
      skill_title: skill.title,
      level: params.level,
      base_days: baseDays,
      extended_days: 0,
      total_days: baseDays,
      current_day_index: 1,
      status: "active" as const,
      started_at: nowIso,
      completed_at: null,
    },
    dayOneLesson: {
      user_id: params.userId,
      day_index: 1,
      title: skill.dayOneTitle,
      resources: skill.dayOneResources,
      homework_prompt: skill.dayOneHomeworkPrompt,
      grading_rubric: {
        pass_threshold: 50,
        criteria: ["clarity", "practical_execution", "completeness"],
      },
    },
    dayOneLog: {
      user_id: params.userId,
      log_date: logDate,
      base_study_minutes: 60,
      penalty_minutes: 0,
      target_study_minutes: 60,
      completed_study_minutes: 0,
      last_heartbeat_at: null,
      focus_violations_count: 0,
      homework_gate_status: "locked" as const,
      status: "pending" as const,
      created_at: nowIso,
    },
  };
}
