import { describe, expect, it } from "vitest";
import {
  parseAiEvaluationResponse,
  selectProviderChain,
} from "@/lib/ai/router";

describe("ai/router", () => {
  it("routes file/image submissions to sarvam-vision first when configured", () => {
    const chain = selectProviderChain("file", {
      SARVAM_API_KEY: "sarvam-test",
      GEMINI_API_KEY: "gemini-test",
      OMNIROUTE_API_KEY: "omni-test",
    });

    expect(chain[0]).toBe("sarvam-vision");
    expect(chain).toContain("gemini");
  });

  it("routes code/link/text submissions through OmniRoute/freellmapi/Gemini/Ollama", () => {
    const chain = selectProviderChain("code", {
      OMNIROUTE_API_KEY: "omni-test",
      FREELLMAPI_KEY: "free-test",
      GEMINI_API_KEY: "gemini-test",
      OLLAMA_BASE_URL: "http://localhost:11434",
    });

    expect(chain).toEqual(["omniroute", "freellmapi", "gemini", "ollama"]);
  });

  it("falls back to local-rubric when no external AI providers are configured", () => {
    const chain = selectProviderChain("text", {});
    expect(chain).toEqual(["local-rubric"]);
  });

  it("parses valid JSON and fenced JSON evaluation responses", () => {
    const raw = `\`\`\`json
    {
      "score": 84.5,
      "summary": "Solid TypeScript interfaces and status code explanation.",
      "strengths": ["Clear types", "Accurate 201 vs 409 usage"],
      "improvements": ["Add Zod runtime validation example"]
    }
    \`\`\``;

    const parsed = parseAiEvaluationResponse(raw);
    expect(parsed.score).toBe(84.5);
    expect(parsed.feedback.summary).toContain("Solid TypeScript");
    expect(parsed.feedback.strengths).toHaveLength(2);
    expect(parsed.feedback.improvements).toHaveLength(1);
  });

  it("never crashes or bypasses the 50% gate on malformed AI output", () => {
    const parsed = parseAiEvaluationResponse("not valid json at all <<<>>>");
    expect(parsed.score).toBe(0);
    expect(parsed.score).toBeLessThan(50);
    expect(parsed.feedback.summary).toBeTruthy();
  });
});
