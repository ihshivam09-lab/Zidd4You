import type { Metadata, Viewport } from "next";
import { LayoutFooter } from "@/components/LayoutFooter";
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
        <LayoutFooter />
      </body>
    </html>
  );
}
