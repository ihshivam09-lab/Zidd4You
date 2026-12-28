import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for Zidd4You digital EdTech & SaaS platform.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-black text-white">Privacy Policy</h1>
      <p className="mt-4 text-base leading-relaxed text-zinc-300">
        Zidd4You collects only the account, focus-session, and homework submission data required to
        operate your learning roadmap, verify your public portfolio, and process digital SaaS
        subscriptions. We do not sell personal data.
      </p>
    </section>
  );
}
