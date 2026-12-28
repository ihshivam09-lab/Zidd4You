import { z } from "zod";
import { redactSecrets } from "@/lib/security";

export interface DiscoveredLeadSpec {
  business_name: string;
  contact_info: {
    email?: string;
    website?: string;
    social_handle?: string;
    location?: string;
  };
  notes: string;
}

export interface StaticCreativeSpec {
  format: "static_card";
  mediaType: "image/svg+xml";
  isVideoReel: false;
  width: number;
  height: number;
  headline: string;
  svgMarkup: string;
  dataUrl: string;
}

const leadArraySchema = z.array(
  z.object({
    business_name: z.string().min(1),
    contact_info: z
      .object({
        email: z.string().optional(),
        website: z.string().optional(),
        social_handle: z.string().optional(),
        location: z.string().optional(),
      })
      .default({}),
    notes: z.string().default(""),
  })
);

function escapeXml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * Generates a strictly static 1200x630 social post card (zero video/reels).
 */
export function generateStaticCreativeSpec(params: {
  businessName: string;
  skillTitle: string;
  headline: string;
}): StaticCreativeSpec {
  const safeBiz = escapeXml(params.businessName.slice(0, 48));
  const safeSkill = escapeXml(params.skillTitle.slice(0, 48));
  const safeHeadline = escapeXml(params.headline.slice(0, 72));

  const svgMarkup = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#09090B" />
  <rect x="40" y="40" width="1120" height="550" rx="32" fill="#111115" stroke="#27272A" stroke-width="2" />
  <rect x="80" y="88" width="90" height="44" rx="12" fill="#DC2626" fill-opacity="0.18" stroke="#DC2626" />
  <text x="125" y="117" text-anchor="middle" fill="#EF4444" font-family="sans-serif" font-size="20" font-weight="900">Z4U</text>
  <text x="190" y="117" fill="#10B981" font-family="sans-serif" font-size="18" font-weight="700">VERIFIED ${safeSkill.toUpperCase()}</text>
  <text x="80" y="250" fill="#FAFAFA" font-family="sans-serif" font-size="48" font-weight="900">${safeHeadline}</text>
  <text x="80" y="320" fill="#A1A1AA" font-family="sans-serif" font-size="26">Prepared exclusively for ${safeBiz}</text>
  <rect x="80" y="455" width="380" height="64" rx="16" fill="#10B981" />
  <text x="270" y="496" text-anchor="middle" fill="#09090B" font-family="sans-serif" font-size="22" font-weight="800">Audit &amp; Proposal Ready</text>
</svg>`;

  const dataUrl = `data:image/svg+xml;utf8,${encodeURIComponent(svgMarkup)}`;

  return {
    format: "static_card",
    mediaType: "image/svg+xml",
    isVideoReel: false,
    width: 1200,
    height: 630,
    headline: params.headline,
    svgMarkup,
    dataUrl,
  };
}

export function parseDiscoveredLeads(
  rawText: string,
  skillTitle: string
): DiscoveredLeadSpec[] {
  try {
    const cleaned = rawText
      .replace(/^```json\s*/i, "")
      .replace(/^```\s*/i, "")
      .replace(/```$/i, "")
      .trim();
    const parsed = leadArraySchema.safeParse(JSON.parse(cleaned));
    if (parsed.success && parsed.data.length > 0) {
      return parsed.data.slice(0, 5);
    }
  } catch {
    // Fall back to deterministic starter prospects
  }

  return [
    {
      business_name: "Apex Local Clinics",
      contact_info: { website: "https://apexclinics.example", location: "Remote / India" },
      notes: `High-intent prospect needing ${skillTitle} optimization for patient conversion.`,
    },
    {
      business_name: "Vanguard D2C Studio",
      contact_info: { social_handle: "@vanguardd2c", location: "Bengaluru" },
      notes: `Growing brand looking for verified ${skillTitle} execution.`,
    },
    {
      business_name: "Summit B2B Advisory",
      contact_info: { website: "https://summitadvisory.example", location: "Mumbai" },
      notes: `B2B consultancy needing faster digital delivery and ${skillTitle} overhaul.`,
    },
  ];
}

export async function discoverLeadsWithAI(params: {
  niche: string;
  skillTitle: string;
}): Promise<DiscoveredLeadSpec[]> {
  const prompt = `Generate 3 realistic B2B client prospect profiles in the "${params.niche}" niche that need "${params.skillTitle}" services. Return ONLY a JSON array of { "business_name": string, "contact_info": { "website": string, "location": string }, "notes": string }.`;

  if (process.env.GEMINI_API_KEY) {
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(process.env.GEMINI_API_KEY)}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { responseMimeType: "application/json" },
          }),
        }
      );
      if (res.ok) {
        const data = await res.json();
        const text = data?.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
        return parseDiscoveredLeads(text, params.skillTitle);
      }
    } catch (err) {
      console.warn("Lead discovery AI fallback:", redactSecrets({ message: (err as Error).message }));
    }
  }

  return parseDiscoveredLeads("", params.skillTitle);
}

export async function generateOutreachAndStaticCreative(params: {
  businessName: string;
  skillTitle: string;
  graduateName: string;
  certificateCode: string;
  portfolioUrl: string;
}): Promise<{ pitchDraft: string; staticCreative: StaticCreativeSpec }> {
  const headline = `Upgrade ${params.businessName} with Verified ${params.skillTitle}`;
  const staticCreative = generateStaticCreativeSpec({
    businessName: params.businessName,
    skillTitle: params.skillTitle,
    headline,
  });

  const pitchDraft = [
    `Hi ${params.businessName} team,`,
    ``,
    `I'm ${params.graduateName}, a Zidd4You-certified ${params.skillTitle} specialist (Credential: ${params.certificateCode}).`,
    `I reviewed your current digital presence and spotted a few quick wins that can measurably improve your conversion and speed.`,
    ``,
    `You can inspect my verified proof-of-work portfolio here: ${params.portfolioUrl}`,
    `Open to a 10-minute walkthrough this week?`,
  ].join("\n");

  return { pitchDraft, staticCreative };
}
