import { describe, expect, it } from "vitest";
import {
  generateStaticCreativeSpec,
  parseDiscoveredLeads,
} from "@/lib/ai/business-assistant";

describe("ai/business-assistant", () => {
  it("generates strictly static social post creatives (zero reels/video)", () => {
    const creative = generateStaticCreativeSpec({
      businessName: "Apex Dental Studio",
      skillTitle: "Full-Stack Web Engineering",
      headline: "Convert 2x More Patient Bookings",
    });

    expect(creative.format).toBe("static_card");
    expect(creative.mediaType).toBe("image/svg+xml");
    expect(creative.isVideoReel).toBe(false);
    expect(creative.svgMarkup).toContain("<svg");
    expect(creative.svgMarkup).toContain("Apex Dental Studio");
  });

  it("parses valid discovered leads JSON and falls back cleanly on malformed output", () => {
    const valid = parseDiscoveredLeads(
      JSON.stringify([
        {
          business_name: "Nova Fitness",
          contact_info: { website: "https://novafitness.example", location: "Bengaluru" },
          notes: "Outdated landing page, no online booking.",
        },
      ]),
      "Full-Stack Web Engineering"
    );

    expect(valid).toHaveLength(1);
    expect(valid[0]?.business_name).toBe("Nova Fitness");

    const fallback = parseDiscoveredLeads("invalid json", "Full-Stack Web Engineering");
    expect(fallback.length).toBeGreaterThanOrEqual(1);
    expect(fallback[0]?.business_name).toBeTruthy();
  });
});
