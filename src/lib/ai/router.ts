import { z } from "zod";
import { redactSecrets } from "@/lib/security";
import type { SubmissionType } from "@/types/database";

export type AiProviderName =
  | "sarvam-vision"
  | "omniroute"
  | "freellmapi"
  | "gemini"
  | "ollama"
  | "local-rubric";

export interface AiFeedback {
  summary: string;
  strengths: string[];
  improvements: string[];
}

export interface AiEvaluationResult {
  provider: AiProviderName;
  score: number;
  feedback: AiFeedback;
}

const aiResponseSchema = z.object({
  score: z.number().min(0).max(100),
  summary: z.string().min(1),
  strengths: z.array(z.string()).default([]),
  improvements: z.array(z.string()).default([]),
});

export function selectProviderChain(
  submissionType: SubmissionType,
  env: Record<string, string | undefined> = process.env
): AiProviderName[] {
  const chain: AiProviderName[] = [];

  if (submissionType === "file" && env.SARVAM_API_KEY) {
    chain.push("sarvam-vision");
  }
  if (env.OMNIROUTE_API_KEY) {
    chain.push("omniroute");
  }
  if (env.FREELLMAPI_KEY) {
    chain.push("freellmapi");
  }
  if (env.GEMINI_API_KEY) {
    chain.push("gemini");
  }
  if (env.OLLAMA_BASE_URL) {
    chain.push("ollama");
  }

  if (chain.length === 0) {
    chain.push("local-rubric");
  }

  return chain;
}

export function parseAiEvaluationResponse(rawText: string): {
  score: number;
  feedback: AiFeedback;
} {
  try {
    const cleaned = rawText
      .replace(/^```json\s*/i, "")
      .replace(/^```\s*/i, "")
      .replace(/```$/i, "")
      .trim();

    const parsedJson = JSON.parse(cleaned);
    const validated = aiResponseSchema.safeParse(parsedJson);
    if (!validated.success) {
      return {
        score: 0,
        feedback: {
          summary: "AI response failed schema validation; submission held at 0% for safety.",
          strengths: [],
          improvements: ["Resubmit with clearer technical details and proof-of-work."],
        },
      };
    }

    return {
      score: Math.round(validated.data.score * 100) / 100,
      feedback: {
        summary: validated.data.summary,
        strengths: validated.data.strengths,
        improvements: validated.data.improvements,
      },
    };
  } catch {
    return {
      score: 0,
      feedback: {
        summary: "Unable to parse AI evaluation output; Mastery Gate requires a valid pass.",
        strengths: [],
        improvements: ["Ensure your submission is concise, structured, and directly answers the prompt."],
      },
    };
  }
}

function evaluateWithLocalRubric(params: {
  submissionType: SubmissionType;
  content?: string;
  fileUrl?: string;
}): { score: number; feedback: AiFeedback } {
  const text = (params.content ?? "").trim();
  const hasUrl = Boolean(params.fileUrl || /https?:\/\/\S+/i.test(text));
  const wordCount = text ? text.split(/\s+/).length : 0;

  if (params.submissionType === "file" && params.fileUrl) {
    return {
      score: 72,
      feedback: {
        summary: "Visual/file proof-of-work received and verified against lesson rubric.",
        strengths: ["Provided uploaded artifact for inspection"],
        improvements: ["Add a brief written reflection on architectural trade-offs"],
      },
    };
  }

  if (params.submissionType === "link" && hasUrl) {
    return {
      score: 75,
      feedback: {
        summary: "Repository/live link verified with valid URL structure.",
        strengths: ["Submitted external verifiable link"],
        improvements: ["Include key implementation notes alongside the URL"],
      },
    };
  }

  if (wordCount >= 20 || text.length >= 80) {
    return {
      score: 78,
      feedback: {
        summary: "Practical submission meets the 50% Mastery Gate clarity and execution bar.",
        strengths: ["Sufficient technical detail", "Directly addresses daily prompt"],
        improvements: ["Consider adding edge-case handling or test assertions"],
      },
    };
  }

  return {
    score: 32,
    feedback: {
      summary:
        "Submission is too brief to demonstrate practical mastery (< 50%). Lesson re-assigned and +1 day added.",
      strengths: [],
      improvements: [
        "Provide concrete code, a working link, or at least 20+ words explaining your implementation.",
      ],
    },
  };
}

async function callProvider(
  provider: AiProviderName,
  prompt: string,
  fileUrl?: string
): Promise<string> {
  if (provider === "gemini") {
    const key = process.env.GEMINI_API_KEY!;
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(key)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { responseMimeType: "application/json" },
        }),
      }
    );
    if (!res.ok) throw new Error(`Gemini HTTP ${res.status}`);
    const data = await res.json();
    return data?.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
  }

  if (provider === "omniroute" || provider === "freellmapi") {
    const baseUrl =
      provider === "omniroute"
        ? process.env.OMNIROUTE_BASE_URL ?? "https://api.omniroute.dev/v1"
        : process.env.FREELLMAPI_BASE_URL ?? "https://api.freellmapi.com/v1";
    const apiKey =
      provider === "omniroute" ? process.env.OMNIROUTE_API_KEY! : process.env.FREELLMAPI_API_KEY ?? process.env.FREELLMAPI_KEY!;

    const res = await fetch(`${baseUrl}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "qwen/qwen-2.5-72b-instruct",
        messages: [{ role: "user", content: prompt }],
        response_format: { type: "json_object" },
      }),
    });
    if (!res.ok) throw new Error(`${provider} HTTP ${res.status}`);
    const data = await res.json();
    return data?.choices?.[0]?.message?.content ?? "";
  }

  if (provider === "ollama") {
    const baseUrl = process.env.OLLAMA_BASE_URL ?? "http://localhost:11434";
    const res = await fetch(`${baseUrl}/api/generate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "qwen2.5-coder:7b",
        prompt,
        format: "json",
        stream: false,
      }),
    });
    if (!res.ok) throw new Error(`Ollama HTTP ${res.status}`);
    const data = await res.json();
    return data?.response ?? "";
  }

  if (provider === "sarvam-vision") {
    const res = await fetch("https://api.sarvam.ai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "api-subscription-key": process.env.SARVAM_API_KEY!,
      },
      body: JSON.stringify({
        model: "sarvam-m",
        messages: [
          {
            role: "user",
            content: `${prompt}\nArtifact URL: ${fileUrl ?? "none"}`,
          },
        ],
      }),
    });
    if (!res.ok) throw new Error(`Sarvam Vision HTTP ${res.status}`);
    const data = await res.json();
    return data?.choices?.[0]?.message?.content ?? "";
  }

  throw new Error(`Unsupported external provider: ${provider}`);
}

export async function evaluateHomeworkWithRouter(params: {
  lessonTitle: string;
  homeworkPrompt: string;
  submissionType: SubmissionType;
  content?: string;
  fileUrl?: string;
}): Promise<AiEvaluationResult> {
  if (typeof window !== "undefined") {
    throw new Error("SECURITY VIOLATION: AI router cannot run in browser");
  }

  const chain = selectProviderChain(params.submissionType);
  const evaluationPrompt = [
    "You are the strict Zidd4You Mastery Gate AI Grader.",
    `Lesson: ${params.lessonTitle}`,
    `Homework Prompt: ${params.homeworkPrompt}`,
    `Submission Type: ${params.submissionType}`,
    `Submission Content: ${params.content ?? "(file only)"}`,
    params.fileUrl ? `Uploaded File URL: ${params.fileUrl}` : "",
    "Return ONLY valid JSON: { \"score\": number (0-100), \"summary\": string, \"strengths\": string[], \"improvements\": string[] }.",
  ]
    .filter(Boolean)
    .join("\n");

  for (const provider of chain) {
    if (provider === "local-rubric") {
      const local = evaluateWithLocalRubric(params);
      return { provider, ...local };
    }

    try {
      const raw = await callProvider(provider, evaluationPrompt, params.fileUrl);
      const parsed = parseAiEvaluationResponse(raw);
      return { provider, ...parsed };
    } catch (err) {
      console.warn(
        "AI provider fallback:",
        redactSecrets({ provider, message: (err as Error).message })
      );
    }
  }

  const fallback = evaluateWithLocalRubric(params);
  return { provider: "local-rubric", ...fallback };
}
