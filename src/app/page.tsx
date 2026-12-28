import {
  Award,
  Briefcase,
  CheckCircle2,
  Flame,
  Lock,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { ZiddNavbar } from "@/components/landing/ZiddNavbar";
import { CinematicHero, DitherButton } from "@/components/ui/cinematic-hero";

export default function HomePage() {
  return (
    <div className="bg-[#071710] text-[#F8F7F4]">
      <ZiddNavbar />

      <CinematicHero
        brandName="Zidd4You"
        tagline1="Zero-skip discipline,"
        tagline2="verified mastery."
        cardHeading="Locked in. No excuses."
        cardDescription="Zidd4You enforces a strict 1-hour daily Focus Lock, stacks missed hours automatically, and grades your daily proof-of-work with AI before unlocking the next lesson."
        phoneEyebrow="LOCKED BY ZIDD4YOU"
        phoneTitle="Day 30 · Mastery"
        phoneAvatar="Z4U"
        metricValue={100}
        metricLabel="Mastery Gate"
        metricSublabel="1h Focus + 10m AI Proof"
        phoneFeatures={[
          {
            icon: <Lock className="h-4 w-4" aria-hidden="true" />,
            title: "Focus Lock Active",
            subtitle: "Zero tab-switch · 60m/day",
            tag: "LOCKED",
            accent: "emerald",
          },
          {
            icon: <ShieldCheck className="h-4 w-4" aria-hidden="true" />,
            title: "AI Gate Passed (92%)",
            subtitle: "Portfolio & cert synced",
            tag: "50%+",
            accent: "blue",
          },
        ]}
        badges={[
          {
            icon: <Flame className="h-5 w-5" aria-hidden="true" />,
            title: "Zero-Skip Streak",
            subtitle: "Stacked penalty engine",
          },
          {
            icon: <Award className="h-5 w-5" aria-hidden="true" />,
            title: "Verified Portfolio",
            subtitle: "username.zidd4you.com",
          },
        ]}
        ctaHeading="Turn daily zidd into official proof."
        ctaDescription="Choose your 30-day, 3-month, or 6-month roadmap. Master your skill through unbreakable daily execution and unlock AI client automation."
        showDitherWave={true}
        ctaButtonsVariant="dither"
        primaryCta={{
          sublabel: "Begin Today",
          label: "Start Your 30-Day Zidd",
          href: "/signup",
        }}
        secondaryCta={{
          sublabel: "Explore Tracks",
          label: "View Roadmaps & Pricing",
          href: "/pricing",
        }}
      />

      {/* Section 1: The 3-Step Zidd4You Loop */}
      <section id="how-it-works" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4AF37]">
            The 3-Step Zidd4You Loop
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#F8F7F4] sm:text-4xl">
            Unbreakable daily discipline engineered into code.
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <article
            id="roadmaps"
            className="rounded-3xl p-7"
            style={{
              background: "linear-gradient(145deg, #103827 0%, #071710 100%)",
              border: "1px solid rgba(212, 175, 55, 0.2)",
            }}
          >
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[#D4AF37]/35 bg-[#071710] text-sm font-extrabold text-[#D4AF37]">
              01
            </span>
            <h3 className="mt-5 text-xl font-bold text-[#F8F7F4]">
              Adaptive Roadmaps (180d / 90d / 30d)
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#A3B8AE]">
              Beginner (180 days), Intermediate (90 days), or Master (30 days)—each day pairs
              curated YouTube lessons, open docs, and GitHub repositories.
            </p>
          </article>

          <article
            id="focus-lock"
            className="rounded-3xl p-7"
            style={{
              background: "linear-gradient(145deg, #103827 0%, #071710 100%)",
              border: "1px solid rgba(212, 175, 55, 0.2)",
            }}
          >
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[#D4AF37]/35 bg-[#071710] text-[#D4AF37]">
              <Lock className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="mt-5 text-xl font-bold text-[#F8F7F4]">
              Focus Lock &amp; Stacked Penalties
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#A3B8AE]">
              Fullscreen &ldquo;Locked by Zidd4You&rdquo; mode with 30s server heartbeats. Miss 1
              hour today and tomorrow stacks to 2 hours until your backlog is cleared.
            </p>
          </article>

          <article
            id="mastery-gate"
            className="rounded-3xl p-7"
            style={{
              background: "linear-gradient(145deg, #103827 0%, #071710 100%)",
              border: "1px solid rgba(212, 175, 55, 0.2)",
            }}
          >
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[#D4AF37]/35 bg-[#071710] text-[#D4AF37]">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="mt-5 text-xl font-bold text-[#F8F7F4]">
              50% AI Mastery Gate (+1 Day Rule)
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#A3B8AE]">
              Spend 10 minutes submitting daily proof-of-work. Score below 50% and Zidd4You blocks
              advancement, re-assigns the lesson, and adds +1 day to your roadmap.
            </p>
          </article>
        </div>
      </section>

      {/* Section 2: Post-Mastery Business Suite */}
      <section
        id="business"
        className="border-t py-20"
        style={{ borderColor: "rgba(212, 175, 55, 0.16)" }}
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div
            className="grid items-center gap-10 rounded-3xl p-8 sm:p-12 lg:grid-cols-12"
            style={{
              background: "linear-gradient(145deg, #103827 0%, #071710 100%)",
              border: "1px solid rgba(212, 175, 55, 0.24)",
            }}
          >
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#D4AF37]">
                <Briefcase className="h-4 w-4" aria-hidden="true" />
                Post-Mastery Business Suite
              </p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#F8F7F4] sm:text-4xl">
                Graduate with a verified portfolio and an AI client engine.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#A3B8AE]">
                Completing your roadmap publishes{" "}
                <code className="text-[#F3E5AB]">username.zidd4you.com</code> with verified hours
                and unlocks AI Lead Discovery, Static Social Creatives, and your Client CRM.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-[#F8F7F4]">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                  Cryptographic Zidd4You Mastery Certificate &amp; public verification URL
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                  AI-powered niche lead discovery &amp; static post creatives (no reels)
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                  Approval-gated client pipeline CRM from discovery to closed deal
                </li>
              </ul>
            </div>

            <div className="lg:col-span-5">
              <div
                className="rounded-2xl p-6"
                style={{
                  backgroundColor: "#071710",
                  border: "1px solid rgba(212, 175, 55, 0.22)",
                }}
              >
                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#F3E5AB]">
                  <Sparkles className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                  Lock In Today
                </p>
                <p className="mt-2 text-lg font-bold text-[#F8F7F4]">
                  Ready to build unbreakable proof-of-work?
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <DitherButton href="/signup">Start Your 30-Day Zidd</DitherButton>
                  <Link
                    href="/login"
                    className="inline-flex min-h-[44px] items-center rounded-xl border border-[#D4AF37]/30 px-4 text-sm font-semibold text-[#F8F7F4] hover:border-[#D4AF37]"
                  >
                    Sign In
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
