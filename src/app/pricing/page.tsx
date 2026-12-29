import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Digital SaaS membership plans for Zidd4You discipline and client automation.",
  alternates: { canonical: "/pricing" },
};

export default function PricingPage() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-black text-[#14151F] sm:text-4xl">SaaS Access Plans</h1>
      <p className="mt-3 text-base text-[#5A5E72]">
        100% digital SaaS platform access. Instant activation upon checkout.
      </p>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <article className="zidd-card rounded-3xl p-8">
          <h2 className="text-xl font-bold text-[#14151F]">Discipline Core</h2>
          <p className="mt-2 text-3xl font-black text-[#14151F]">Free</p>
          <p className="mt-2 text-sm text-[#5A5E72]">
            Access structured roadmaps, Focus Lock mode, and daily stacked penalty tracking.
          </p>
          <Link
            href="/onboarding"
            className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center rounded-full border border-[#6D5DFB]/20 bg-[#EFEDFF] font-bold text-[#6D5DFB] hover:bg-[#E4E0FF]"
          >
            Start Free
          </Link>
        </article>

        <article className="zidd-card rounded-3xl border-[#6D5DFB]/35 p-8">
          <h2 className="text-xl font-bold text-[#14151F]">Pro Mastery &amp; Client Suite</h2>
          <p className="mt-2 text-3xl font-black text-[#6D5DFB]">₹999 / month</p>
          <p className="mt-2 text-sm text-[#5A5E72]">
            Priority AI homework grading, custom subdomain portfolio, and post-mastery AI lead
            discovery + CRM automation.
          </p>
          <Link
            href="/onboarding"
            className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center rounded-full bg-[#6D5DFB] font-bold text-white shadow-md shadow-[#6D5DFB]/25 hover:bg-[#5848E5]"
          >
            Choose Pro Mastery
          </Link>
        </article>
      </div>
    </section>
  );
}
