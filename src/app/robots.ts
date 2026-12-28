import type { MetadataRoute } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://zidd4you.com";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/u/", "/verify/", "/pricing", "/contact", "/privacy-policy", "/terms", "/refund-policy"],
        disallow: ["/api/", "/dashboard/", "/focus/", "/business/", "/onboarding/"],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
