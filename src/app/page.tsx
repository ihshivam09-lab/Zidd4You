import { ArrowRight, Briefcase, CheckCircle2, Lock, ShieldCheck, Sparkles } from "lucide-react";
import Link from "next/link";
import { ZiddHero } from "@/components/landing/ZiddHero";

export default function HomePage() {
  return (
    <div className="bg-[#091E15] text-[#F8F7F4]">
      <ZiddHero />

      {/* How It Works: 3-Step Discipline Loop */}
      <section
        id="how-it-works"
        className="mx-auto max-w-6xl px-4 py-20 sm:px-6"
      >
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#D4AF37]">
            The Discipline Architecture
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#F8F7F4] sm:text-4xl">
            Three non-negotiable rules that make quitting impossible.
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <article
            id="roadmaps"
            className="rounded-3xl p-7"
            style={{
              backgroundColor: "#102E21",
              border: "1px solid rgba(212, 175, 55, 0.16)",
            }}
          >
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#091E15] text-sm font-extrabold text-[#D4AF37] border border-[#D4AF37]/30">
              01
            </span>
            <h3 className="mt-5 text-xl font-bold text-[#F8F7F4]">
              Adaptive 30d / 90d / 180d Roadmap
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#A3B8AE]">
              Pick your target skill and proficiency level—Master (30 days), Intermediate (90 days),
              or Beginner (180 days)—fed with curated YouTube, open docs, and GitHub repositories.
            </p>
          </article>

          <article
            id="focus-lock"
            className="rounded-3xl p-7"
            style={{
              backgroundColor: "#102E21",
              border: "1px solid rgba(212, 175, 55, 0.16)",
            }}
          >
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#091E15] text-[#D4AF37] border border-[#D4AF37]/30">
              <Lock className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="mt-5 text-xl font-bold text-[#F8F7F4]">
              Focus Lock &amp; Stacked Penalty
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#A3B8AE]">
              Study inside a fullscreen &ldquo;Locked by Zidd4You&rdquo; kiosk with 30-second
              server heartbeats. Miss 1 hour today and tomorrow automatically stacks to 2 hours until
              your debt is cleared.
            </p>
          </article>

          <article
            id="mastery-gate"
            className="rounded-3xl p-7"
            style={{
              backgroundColor: "#102E21",
              border: "1px solid rgba(212, 175, 55, 0.16)",
            }}
          >
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#091E15] text-[#D4AF37] border border-[#D4AF37]/30">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="mt-5 text-xl font-bold text-[#F8F7F4]">
              10-Min AI Homework &amp; 50% Gate
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#A3B8AE]">
              Submit daily proof-of-work before unlocking the next class. Score below 50% and Zidd4You
              re-assigns the exact same lesson while adding +1 day to your roadmap.
            </p>
          </article>
        </div>
      </section>

      {/* Post-Mastery Business Suite */}
      <section
        id="business"
        className="border-t py-20"
        style={{ borderColor: "rgba(212, 175, 55, 0.14)" }}
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div
            className="grid items-center gap-10 rounded-3xl p-8 sm:p-12 lg:grid-cols-12"
            style={{
              background:
                "linear-gradient(135deg, #102E21 0%, #0D2B1E 100%)",
              border: "1px solid rgba(212, 175, 55, 0.24)",
            }}
          >
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#D4AF37]">
                <Briefcase className="h-4 w-4" aria-hidden="true" />
                Post-Mastery Business Suite
              </p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#F8F7F4] sm:text-4xl">
                Graduate with a verified portfolio and an AI client engine.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#A3B8AE]">
                Once you pass every Mastery Gate, Zidd4You publishes your cryptographic portfolio at{" "}
                <code className="text-[#F3E5AB]">username.zidd4you.com</code> and unlocks your
                skill-specific client acquisition suite.
              </p>

              <ul className="mt-6 space-y-3 text-sm text-[#F8F7F4]">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                  Step-by-step pricing, positioning &amp; proposal blueprints
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                  AI niche lead discovery &amp; static social post creatives (zero reels)
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                  Approval-gated client pipeline CRM from discovery to closed deal
                </li>
              </ul>
            </div>

            <div className="flex flex-col gap-4 lg:col-span-5 lg:items-end">
              <div
                className="w-full rounded-2xl p-6"
                style={{
                  backgroundColor: "#091E15",
                  border: "1px solid rgba(212, 175, 55, 0.2)",
                }}
              >
                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#F3E5AB]">
                  <Sparkles className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                  Ready to commit?
                </p>
                <p className="mt-2 text-lg font-bold text-[#F8F7F4]">
                  Lock in your 30, 90, or 180-day track today.
                </p>
                <Link
                  href="/signup"
                  className="mt-5 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full px-6 text-base font-bold text-[#091E15]"
                  style={{
                    background: "linear-gradient(135deg, #D4AF37 0%, #F3E5AB 100%)",
                  }}
                >
                  Start Your 30-Day Zidd
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
