import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import "./globals.css";

const SITE_NAME = process.env.NEXT_PUBLIC_SITE_NAME ?? "Zidd4You";
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://zidd4you.com";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#071710",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — Zero-Skip Skill Mastery & Verified Credentials`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "1 hour daily focus lock. Stacked penalties if you skip. AI-graded proof-of-work that turns your discipline into verified client-ready credentials.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    url: SITE_URL,
    title: `${SITE_NAME} — Turn Daily Zidd Into Official Proof-of-Work`,
    description:
      "Master real skills with zero-skip focus lock, stacked penalties, 50% AI Mastery Gates, and verified public portfolios.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} — Zero-Skip Skill Mastery & Verified Credentials`,
    description:
      "1 hour daily focus lock, stacked penalties, and AI-verified proof-of-work.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
    {
      "@type": "WebSite",
      name: SITE_NAME,
      url: SITE_URL,
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
        />
      </head>
      <body className="flex min-h-screen flex-col bg-[#071710] text-[#F8F7F4]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Navbar />
        <main className="flex-1">{children}</main>
        <footer
          className="border-t py-10 text-sm text-[#A3B8AE]"
          style={{
            backgroundColor: "#091E15",
            borderColor: "rgba(212, 175, 55, 0.16)",
          }}
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div>
              <p className="font-bold text-[#F8F7F4]">
                Zidd<span className="text-[#D4AF37]">4</span>You (zidd4you.com)
              </p>
              <p className="mt-1 text-xs text-[#A3B8AE]">
                Strict digital EdTech &amp; SaaS client automation platform.
              </p>
            </div>
            <div className="flex flex-wrap gap-5">
              <Link href="/pricing" className="hover:text-[#F3E5AB]">
                Pricing
              </Link>
              <Link href="/privacy-policy" className="hover:text-[#F3E5AB]">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-[#F3E5AB]">
                Terms
              </Link>
              <Link href="/refund-policy" className="hover:text-[#F3E5AB]">
                Refund Policy
              </Link>
              <Link href="/contact" className="hover:text-[#F3E5AB]">
                Contact
              </Link>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
