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
      <h1 className="text-3xl font-black text-white sm:text-4xl">SaaS Access Plans</h1>
      <p className="mt-3 text-base text-zinc-400">
        100% digital SaaS platform access. Instant activation upon checkout.
      </p>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <article className="rounded-3xl border border-zinc-800 bg-zinc-950 p-8">
          <h2 className="text-xl font-bold text-white">Discipline Core</h2>
          <p className="mt-2 text-3xl font-black text-white">Free</p>
          <p className="mt-2 text-sm text-zinc-400">
            Access structured roadmaps, Focus Lock mode, and daily stacked penalty tracking.
          </p>
          <Link
            href="/onboarding"
            className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center rounded-2xl border border-zinc-700 font-semibold text-white hover:border-zinc-500"
          >
            Start Free
          </Link>
        </article>

        <article className="rounded-3xl border border-emerald-600/50 bg-zinc-950 p-8">
          <h2 className="text-xl font-bold text-white">Pro Mastery &amp; Client Suite</h2>
          <p className="mt-2 text-3xl font-black text-emerald-400">₹999 / month</p>
          <p className="mt-2 text-sm text-zinc-400">
            Priority AI homework grading, custom subdomain portfolio, and post-mastery AI lead
            discovery + CRM automation.
          </p>
          <Link
            href="/onboarding"
            className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center rounded-2xl bg-emerald-600 font-semibold text-white hover:bg-emerald-500"
          >
            Choose Pro Mastery
          </Link>
        </article>
      </div>
    </section>
  );
}
