"use client";

import "./source-colors.css";
import "./platform.css";
import { ArrowRight, CheckCircle2, Flame, Lock, Menu, ShieldCheck, Sparkles, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ZiddLogoMark } from "@/components/landing/ZiddLogoMark";
import art from "./source-art.json";

function Artwork() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const animations = [...el.querySelectorAll("g[class*=GroupContainer]")].map((g, i) => {
      g.style.transformBox = "fill-box";
      g.style.transformOrigin = "center";
      return g.animate(
        [
          { transform: "translateY(-1.5px) rotate(-.8deg)" },
          { transform: "translateY(2px) rotate(1deg)" },
          { transform: "translateY(-1.5px) rotate(-.8deg)" },
        ],
        {
          duration: 3200 + (i % 7) * 230,
          delay: -i * 137,
          iterations: Infinity,
          easing: "ease-in-out",
        }
      );
    });
    return () => animations.forEach((a) => a.cancel());
  }, []);

  return (
    <div
      className="art pointer-events-none opacity-20"
      ref={ref}
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: art.svg }}
    />
  );
}

export default function App() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div
      className="navigation-and-wallet-hero-root relative overflow-hidden text-[#14151F]"
      style={{
        background: "radial-gradient(ellipse at 50% 0%, #E4E0FF 0%, #F4F2FF 48%, #FFFFFF 100%)",
      }}
    >
      <Artwork />

      {/* Floating White Pill Navbar */}
      <div className="relative z-30 mx-auto max-w-6xl px-4 pt-5 sm:px-6">
        <header className="flex items-center justify-between rounded-full border border-[#6D5DFB]/10 bg-white/90 px-4 py-2.5 shadow-sm backdrop-blur-md sm:px-6">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2.5 text-lg font-extrabold tracking-tight text-[#14151F]"
          >
            <ZiddLogoMark size={32} />
            <span>Zidd4You</span>
          </Link>

          <nav aria-label="Primary Navigation" className="hidden items-center gap-7 md:flex">
            <a href="#top" className="text-sm font-semibold text-[#6D5DFB]">
              Home
            </a>
            <a href="#roadmaps" className="text-sm font-semibold text-[#5A5E72] hover:text-[#6D5DFB]">
              Roadmaps
            </a>
            <a href="#focus-lock" className="text-sm font-semibold text-[#5A5E72] hover:text-[#6D5DFB]">
              Focus Lock
            </a>
            <a href="#business" className="text-sm font-semibold text-[#5A5E72] hover:text-[#6D5DFB]">
              Business
            </a>
          </nav>

          <div className="hidden items-center gap-2.5 md:flex">
            <Link
              href="/dashboard"
              className="inline-flex min-h-[44px] items-center rounded-full border border-[#6D5DFB]/15 bg-[#EFEDFF]/60 px-4 text-sm font-semibold text-[#14151F] transition hover:border-[#6D5DFB]/40"
            >
              Open Dashboard
            </Link>
            <Link
              href="/onboarding"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[#6D5DFB] px-5 text-sm font-bold text-white shadow-md shadow-[#6D5DFB]/25 transition hover:bg-[#5848E5]"
            >
              Start Free
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#6D5DFB]/15 text-[#14151F] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </header>

        {mobileOpen && (
          <div className="mt-2 rounded-3xl border border-[#6D5DFB]/15 bg-white p-4 shadow-xl md:hidden">
            <div className="flex flex-col gap-1">
              <a href="#top" onClick={() => setMobileOpen(false)} className="flex min-h-[44px] items-center rounded-xl px-3 text-base font-semibold text-[#6D5DFB]">
                Home
              </a>
              <a href="#roadmaps" onClick={() => setMobileOpen(false)} className="flex min-h-[44px] items-center rounded-xl px-3 text-base font-semibold text-[#14151F]">
                Roadmaps
              </a>
              <a href="#focus-lock" onClick={() => setMobileOpen(false)} className="flex min-h-[44px] items-center rounded-xl px-3 text-base font-semibold text-[#14151F]">
                Focus Lock
              </a>
              <a href="#business" onClick={() => setMobileOpen(false)} className="flex min-h-[44px] items-center rounded-xl px-3 text-base font-semibold text-[#14151F]">
                Business
              </a>
              <Link href="/dashboard" onClick={() => setMobileOpen(false)} className="mt-2 flex min-h-[44px] items-center justify-center rounded-full border border-[#6D5DFB]/15 bg-[#EFEDFF] text-sm font-bold text-[#14151F]">
                Open Dashboard
              </Link>
              <Link href="/onboarding" onClick={() => setMobileOpen(false)} className="mt-1 flex min-h-[44px] items-center justify-center rounded-full bg-[#6D5DFB] text-sm font-bold text-white">
                Start Free
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* Hero Headline & Interactive Phone Showcase */}
      <section id="top" className="relative z-20 mx-auto max-w-6xl px-4 pb-16 pt-12 text-center sm:px-6 sm:pt-16">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#6D5DFB]/15 bg-white px-4 py-1.5 text-xs font-bold tracking-wider text-[#6D5DFB] shadow-sm">
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
          USE 1 H · SAVE 1 Y · LEARN 1 S · EARN 1 L
        </div>

        <h1 className="mx-auto mt-6 max-w-3xl text-[clamp(2.4rem,5.5vw,4.15rem)] font-black leading-[1.06] tracking-tight text-[#14151F]">
          Zidd4You makes your mastery official.
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#5A5E72] sm:text-lg">
          1 hour daily Focus Lock. Stacked penalties if you skip. AI-graded proof-of-work that
          turns your discipline into verified client-ready credentials.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <Link
            href="/onboarding"
            className="inline-flex min-h-[50px] items-center gap-2 rounded-full bg-[#6D5DFB] px-7 text-base font-bold text-white shadow-lg shadow-[#6D5DFB]/25 transition hover:bg-[#5848E5]"
          >
            Start Free
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/dashboard"
            className="inline-flex min-h-[50px] items-center rounded-full border border-[#6D5DFB]/15 bg-white px-7 text-base font-bold text-[#14151F] shadow-sm transition hover:border-[#6D5DFB]/40"
          >
            Open Dashboard
          </Link>
        </div>

        {/* 4-Pillar Breakdown Cards */}
        <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-4 text-left sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              code: "USE 1 H",
              title: "Use 1 Hour Daily",
              desc: "Strict zero-skip Focus Lock with stacked accountability",
            },
            {
              code: "SAVE 1 Y",
              title: "Save 1 Year to Start Earning",
              desc: "Skip years of random tutorials—go from zero to client-ready within 1 year",
            },
            {
              code: "LEARN 1 S",
              title: "Learn 1 Skill",
              desc: "30-day, 3-month, or 6-month roadmap verified by the 50% AI Mastery Gate",
            },
            {
              code: "EARN 1 L",
              title: "Earn Your 1st ₹1 Lakh",
              desc: "Unlock your verified portfolio & AI Client Automation Suite to land real clients",
            },
          ].map((pillar) => (
            <article
              key={pillar.code}
              className="rounded-2xl border border-[#6D5DFB]/12 bg-white p-5 shadow-[0_20px_50px_-15px_rgba(91,75,235,0.12)] transition hover:border-[#6D5DFB]/30"
            >
              <span className="inline-block rounded-full bg-[#EFEDFF] px-2.5 py-1 text-[11px] font-extrabold tracking-wider text-[#6D5DFB]">
                {pillar.code}
              </span>
              <h2 className="mt-3 text-base font-extrabold text-[#14151F]">{pillar.title}</h2>
              <p className="mt-1.5 text-xs leading-relaxed text-[#5A5E72]">{pillar.desc}</p>
            </article>
          ))}
        </div>

        {/* Interactive Phone Showcase + Floating Status Cards */}
        <div className="relative mx-auto mt-14 max-w-4xl">
          <div className="mb-4 inline-flex items-center gap-3 rounded-2xl border border-[#6D5DFB]/12 bg-white px-4 py-3 text-left shadow-[0_20px_50px_-15px_rgba(91,75,235,0.12)] sm:mb-0 lg:absolute lg:-left-6 lg:top-14 lg:z-30">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFEDFF] text-[#6D5DFB]">
              <Sparkles className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-lg font-black text-[#14151F]">50,000+</p>
              <p className="text-xs font-semibold text-[#5A5E72]">Verified Hours</p>
            </div>
          </div>

          <div className="mb-4 ml-3 inline-flex items-center gap-2 rounded-full border border-[#6D5DFB]/12 bg-white px-4 py-2 text-xs font-bold text-[#14151F] shadow-[0_20px_50px_-15px_rgba(91,75,235,0.12)] sm:mb-0 lg:absolute lg:-right-2 lg:top-8 lg:z-30">
            <Flame className="h-4 w-4 text-[#EF4444]" aria-hidden="true" />
            Zero-Skip Streak
          </div>

          <div className="hidden items-center gap-2.5 rounded-2xl border border-[#6D5DFB]/12 bg-white px-4 py-3 text-left shadow-[0_20px_50px_-15px_rgba(91,75,235,0.12)] lg:absolute lg:-right-4 lg:bottom-12 lg:z-30 lg:flex">
            <CheckCircle2 className="h-5 w-5 text-[#10B981]" aria-hidden="true" />
            <div>
              <p className="text-xs font-extrabold text-[#14151F]">AI Gate 50%+</p>
              <p className="text-[11px] text-[#5A5E72]">Mastery Verified</p>
            </div>
          </div>

          <div className="grid items-end gap-5 sm:grid-cols-3">
            <div className="mx-auto w-full max-w-[260px] rounded-[2.2rem] border-4 border-[#14151F] bg-white p-4 text-left shadow-[0_20px_50px_-15px_rgba(91,75,235,0.18)] sm:translate-y-4">
              <div className="flex items-center justify-between text-[11px] font-bold text-[#5A5E72]">
                <span>Stacked Penalty</span>
                <span className="rounded-full bg-red-50 px-2 py-0.5 text-[#EF4444]">+60m</span>
              </div>
              <p className="mt-3 text-2xl font-black text-[#14151F]">120 min</p>
              <p className="mt-1 text-xs text-[#5A5E72]">
                Day 1 missed (60m) + Today (60m)
              </p>
              <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-[#EFEDFF]">
                <div className="h-full w-2/3 rounded-full bg-[#EF4444]" />
              </div>
            </div>

            <div className="mx-auto w-full max-w-[285px] rounded-[2.4rem] border-[5px] border-[#14151F] bg-gradient-to-b from-[#6D5DFB] to-[#5848E5] p-5 text-left text-white shadow-[0_25px_60px_-15px_rgba(109,93,251,0.35)]">
              <div className="mx-auto mb-4 h-1.5 w-16 rounded-full bg-white/30" />
              <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-white/90">
                <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                Locked by Zidd4You
              </p>
              <p className="mt-2 text-xl font-black">1-Hour Focus Lock</p>
              <p className="mt-1 text-xs text-white/80">
                Fullscreen enforced · 30s server heartbeat
              </p>
              <div className="mt-5 rounded-2xl bg-white/15 p-3.5 backdrop-blur-sm">
                <p className="text-xs font-semibold text-white/85">Active Session</p>
                <p className="mt-1 text-2xl font-black">42:18 / 60:00</p>
              </div>
            </div>

            <div className="mx-auto w-full max-w-[260px] rounded-[2.2rem] border-4 border-[#14151F] bg-white p-4 text-left shadow-[0_20px_50px_-15px_rgba(91,75,235,0.18)] sm:translate-y-4">
              <div className="flex items-center justify-between text-[11px] font-bold text-[#5A5E72]">
                <span>50% Mastery Gate</span>
                <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[#10B981]">PASS</span>
              </div>
              <p className="mt-3 text-2xl font-black text-[#10B981]">92% Score</p>
              <p className="mt-1 text-xs text-[#5A5E72]">
                Day 12 unlocked · Portfolio synced
              </p>
              <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-[#14151F]">
                <CheckCircle2 className="h-4 w-4 text-[#10B981]" aria-hidden="true" />
                <span>Verified Proof-of-Work</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
