import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of Service for Zidd4You digital SaaS platform.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-black text-white">Terms of Service</h1>
      <p className="mt-4 text-base leading-relaxed text-zinc-300">
        Zidd4You provides digital software-as-a-service (SaaS) access to structured learning
        roadmaps, focus enforcement tools, AI homework evaluation, and client automation workflows.
        No physical goods are shipped.
      </p>
    </section>
  );
}
