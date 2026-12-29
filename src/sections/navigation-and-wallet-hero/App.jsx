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
      className="art pointer-events-none opacity-25"
      ref={ref}
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: art.svg }}
    />
  );
}

export default function App() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="navigation-and-wallet-hero-root relative overflow-hidden bg-gradient-to-b from-[#F4F1FF] via-[#FAF9FF] to-white text-[#14141F]">
      {/* Subtle radial lavender glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[620px]"
        style={{
          background:
            "radial-gradient(ellipse 75% 55% at 50% 10%, rgba(124, 92, 255, 0.16), transparent 70%)",
        }}
      />

      <Artwork />

      {/* Floating Rounded Pill Navbar */}
      <div className="relative z-30 mx-auto max-w-6xl px-4 pt-5 sm:px-6">
        <header className="flex items-center justify-between rounded-full border border-[#E5E1FA] bg-white/90 px-4 py-2.5 shadow-[0_8px_30px_rgba(20,20,31,0.06)] backdrop-blur-md sm:px-6">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2.5 text-lg font-extrabold tracking-tight text-[#14141F]"
          >
            <ZiddLogoMark size={32} />
            <span>Zidd4You</span>
          </Link>

          <nav aria-label="Primary Navigation" className="hidden items-center gap-7 md:flex">
            <a href="#roadmaps" className="text-sm font-semibold text-[#52526B] hover:text-[#6D5DF6]">
              Roadmaps
            </a>
            <a href="#focus-lock" className="text-sm font-semibold text-[#52526B] hover:text-[#6D5DF6]">
              Focus Lock
            </a>
            <a href="#mastery-gate" className="text-sm font-semibold text-[#52526B] hover:text-[#6D5DF6]">
              Mastery Gate
            </a>
            <a href="#business" className="text-sm font-semibold text-[#52526B] hover:text-[#6D5DF6]">
              For Business
            </a>
          </nav>

          <div className="hidden items-center gap-2.5 md:flex">
            <Link
              href="/dashboard"
              className="inline-flex min-h-[44px] items-center rounded-full border border-[#E5E1FA] bg-[#F8F7FF] px-4 text-sm font-semibold text-[#14141F] transition hover:border-[#6D5DF6]/40"
            >
              Open Dashboard
            </Link>
            <Link
              href="/onboarding"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-gradient-to-r from-[#6D5DF6] to-[#8B5CF6] px-5 text-sm font-bold text-white shadow-md shadow-[#6D5DF6]/25 transition hover:brightness-105"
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
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E5E1FA] text-[#14141F] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </header>

        {mobileOpen && (
          <div className="mt-2 rounded-3xl border border-[#E5E1FA] bg-white p-4 shadow-xl md:hidden">
            <div className="flex flex-col gap-1">
              <a href="#roadmaps" onClick={() => setMobileOpen(false)} className="flex min-h-[44px] items-center rounded-xl px-3 text-base font-semibold text-[#14141F]">
                Roadmaps
              </a>
              <a href="#focus-lock" onClick={() => setMobileOpen(false)} className="flex min-h-[44px] items-center rounded-xl px-3 text-base font-semibold text-[#14141F]">
                Focus Lock
              </a>
              <a href="#mastery-gate" onClick={() => setMobileOpen(false)} className="flex min-h-[44px] items-center rounded-xl px-3 text-base font-semibold text-[#14141F]">
                Mastery Gate
              </a>
              <a href="#business" onClick={() => setMobileOpen(false)} className="flex min-h-[44px] items-center rounded-xl px-3 text-base font-semibold text-[#14141F]">
                For Business
              </a>
              <Link href="/dashboard" onClick={() => setMobileOpen(false)} className="mt-2 flex min-h-[44px] items-center justify-center rounded-full border border-[#E5E1FA] bg-[#F8F7FF] text-sm font-bold text-[#14141F]">
                Open Dashboard
              </Link>
              <Link href="/onboarding" onClick={() => setMobileOpen(false)} className="mt-1 flex min-h-[44px] items-center justify-center rounded-full bg-gradient-to-r from-[#6D5DF6] to-[#8B5CF6] text-sm font-bold text-white">
                Start Free
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* Hero Headline & Interactive Phone Showcase */}
      <section className="relative z-20 mx-auto max-w-6xl px-4 pb-16 pt-12 text-center sm:px-6 sm:pt-16">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#E5E1FA] bg-white px-4 py-1.5 text-xs font-bold text-[#5A4AE3] shadow-sm">
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
          Zero-Skip Discipline Engine
        </div>

        <h1 className="mx-auto mt-6 max-w-3xl text-[clamp(2.4rem,5.5vw,4.15rem)] font-black leading-[1.06] tracking-tight text-[#14141F]">
          Zidd4You makes your mastery official.
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#52526B] sm:text-lg">
          1 hour daily Focus Lock. Stacked penalties if you skip. AI-graded proof-of-work that
          turns your discipline into verified client-ready credentials.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <Link
            href="/onboarding"
            className="inline-flex min-h-[50px] items-center gap-2 rounded-full bg-gradient-to-r from-[#6D5DF6] to-[#8B5CF6] px-7 text-base font-bold text-white shadow-lg shadow-[#6D5DF6]/25 transition hover:brightness-105"
          >
            Start Free
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/dashboard"
            className="inline-flex min-h-[50px] items-center rounded-full border border-[#DFDAFA] bg-white px-7 text-base font-bold text-[#14141F] shadow-sm transition hover:border-[#6D5DF6]/40"
          >
            Open Dashboard
          </Link>
        </div>

        {/* Interactive Phone Showcase + Floating Status Cards */}
        <div className="relative mx-auto mt-14 max-w-4xl">
          {/* Floating Left Card */}
          <div className="mb-4 inline-flex items-center gap-3 rounded-2xl border border-[#E5E1FA] bg-white px-4 py-3 text-left shadow-xl sm:mb-0 lg:absolute lg:-left-6 lg:top-14 lg:z-30">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F3F0FF] text-[#6D5DF6]">
              <Sparkles className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-lg font-black text-[#14141F]">50,000+</p>
              <p className="text-xs font-semibold text-[#52526B]">Verified Hours</p>
            </div>
          </div>

          {/* Floating Right Top Card */}
          <div className="mb-4 ml-3 inline-flex items-center gap-2 rounded-full border border-[#E5E1FA] bg-white px-4 py-2 text-xs font-bold text-[#14141F] shadow-lg sm:mb-0 lg:absolute lg:-right-2 lg:top-8 lg:z-30">
            <Flame className="h-4 w-4 text-[#DC2626]" aria-hidden="true" />
            Zero-Skip Streak
          </div>

          {/* Floating Right Bottom Card */}
          <div className="hidden items-center gap-2.5 rounded-2xl border border-[#E5E1FA] bg-white px-4 py-3 text-left shadow-xl lg:absolute lg:-right-4 lg:bottom-12 lg:z-30 lg:flex">
            <CheckCircle2 className="h-5 w-5 text-[#10B981]" aria-hidden="true" />
            <div>
              <p className="text-xs font-extrabold text-[#14141F]">AI Graded · 92%</p>
              <p className="text-[11px] text-[#52526B]">50% Mastery Gate Passed</p>
            </div>
          </div>

          {/* Three Interactive Phone Screens */}
          <div className="grid items-end gap-5 sm:grid-cols-3">
            {/* Left Phone: Stacked Penalty Timer */}
            <div className="mx-auto w-full max-w-[260px] rounded-[2.2rem] border-4 border-[#1F1F2E] bg-white p-4 text-left shadow-xl sm:translate-y-4">
              <div className="flex items-center justify-between text-[11px] font-bold text-[#52526B]">
                <span>Stacked Penalty</span>
                <span className="rounded-full bg-red-50 px-2 py-0.5 text-[#DC2626]">+60m</span>
              </div>
              <p className="mt-3 text-2xl font-black text-[#14141F]">120 min</p>
              <p className="mt-1 text-xs text-[#52526B]">
                Day 1 missed (60m) + Today (60m)
              </p>
              <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-[#F1EEFF]">
                <div className="h-full w-2/3 rounded-full bg-[#DC2626]" />
              </div>
            </div>

            {/* Center Phone: 1-Hour Focus Lock */}
            <div className="mx-auto w-full max-w-[285px] rounded-[2.4rem] border-[5px] border-[#14141F] bg-gradient-to-b from-[#6D5DF6] to-[#4E3EE0] p-5 text-left text-white shadow-2xl">
              <div className="mx-auto mb-4 h-1.5 w-16 rounded-full bg-white/30" />
              <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-white/85">
                <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                Locked by Zidd4You
              </p>
              <p className="mt-2 text-xl font-black">1-Hour Focus Lock</p>
              <p className="mt-1 text-xs text-white/80">
                Fullscreen enforced · 30s server heartbeat
              </p>
              <div className="mt-5 rounded-2xl bg-white/15 p-3.5 backdrop-blur-sm">
                <p className="text-xs font-semibold text-white/80">Active Session</p>
                <p className="mt-1 text-2xl font-black">42:18 / 60:00</p>
              </div>
            </div>

            {/* Right Phone: 50% AI Mastery Gate */}
            <div className="mx-auto w-full max-w-[260px] rounded-[2.2rem] border-4 border-[#1F1F2E] bg-white p-4 text-left shadow-xl sm:translate-y-4">
              <div className="flex items-center justify-between text-[11px] font-bold text-[#52526B]">
                <span>50% Mastery Gate</span>
                <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[#10B981]">PASS</span>
              </div>
              <p className="mt-3 text-2xl font-black text-[#10B981]">92% Score</p>
              <p className="mt-1 text-xs text-[#52526B]">
                Day 12 unlocked · Portfolio synced
              </p>
              <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-[#14141F]">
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
