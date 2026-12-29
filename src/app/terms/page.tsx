import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of Service for Zidd4You digital SaaS platform.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <div className="zidd-card rounded-3xl p-8">
        <h1 className="text-3xl font-black text-[#14151F]">Terms of Service</h1>
        <p className="mt-4 text-base leading-relaxed text-[#5A5E72]">
          Zidd4You provides digital software-as-a-service (SaaS) access to structured learning
          roadmaps, focus enforcement tools, AI homework evaluation, and client automation workflows.
          No physical goods are shipped.
        </p>
      </div>
    </section>
  );
}
