"use client";

import {
  ArrowRight,
  Award,
  Bell,
  Briefcase,
  CheckCircle2,
  ChevronLeft,
  Flame,
  Home,
  Layers,
  Lock,
  Map,
  Menu,
  MoreHorizontal,
  Pencil,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  User,
  X,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { ZiddLogoMark } from "@/components/landing/ZiddLogoMark";

const FOUR_PILLARS = [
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
    title: "Earn 1st ₹1 Lakh",
    desc: "Unlock your verified portfolio & AI Client Automation Suite to land real clients",
  },
];

export function TaskStyleLanding() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div id="top" className="min-h-screen overflow-x-hidden bg-white text-[#14151F]">
      {/* Hero Section with Exact Soft Lavender Radial Gradient & Concentric Rings */}
      <div
        className="relative overflow-hidden pb-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, #DFDAFF 0%, #F4F2FF 52%, #FFFFFF 100%)",
        }}
      >
        {/* Subtle Concentric Circular Arcs (matching reference) */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="h-[520px] w-[520px] rounded-full border border-[#6D5DFB]/[0.07]" />
          <div className="absolute h-[780px] w-[780px] rounded-full border border-[#6D5DFB]/[0.06]" />
          <div className="absolute h-[1060px] w-[1060px] rounded-full border border-[#6D5DFB]/[0.05]" />
        </div>

        {/* Floating Pill Navbar */}
        <div className="relative z-30 mx-auto max-w-6xl px-4 pt-5 sm:px-6">
          <header className="flex items-center justify-between rounded-full border border-[#6D5DFB]/10 bg-white/95 px-4 py-2 shadow-sm backdrop-blur-md sm:px-6">
            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center gap-2.5 text-lg font-extrabold tracking-tight text-[#14151F]"
            >
              <ZiddLogoMark size={30} />
              <span>Zidd4You</span>
            </Link>

            <nav aria-label="Primary Navigation" className="hidden items-center gap-7 md:flex">
              <a href="#top" className="text-sm font-semibold text-[#6D5DFB]">
                Home
              </a>
              <a href="#how-it-works" className="text-sm font-semibold text-[#5A5E72] transition hover:text-[#6D5DFB]">
                How It Works
              </a>
              <a href="#focus-lock" className="text-sm font-semibold text-[#5A5E72] transition hover:text-[#6D5DFB]">
                Focus Lock
              </a>
              <a href="#business" className="text-sm font-semibold text-[#5A5E72] transition hover:text-[#6D5DFB]">
                Business
              </a>
            </nav>

            <div className="hidden items-center gap-2.5 md:flex">
              <Link
                href="/login"
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-[#6D5DFB]/15 bg-[#F8F7FF] px-4 text-sm font-semibold text-[#14151F] transition hover:border-[#6D5DFB]/40"
              >
                <User className="h-3.5 w-3.5 text-[#6D5DFB]" aria-hidden="true" />
                Sign In
              </Link>
              <Link
                href="/signup"
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-[#6D5DFB] px-5 text-sm font-bold text-white shadow-md shadow-[#6D5DFB]/25 transition hover:bg-[#5848E5]"
              >
                Free Sign Up
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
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
                <a href="#how-it-works" onClick={() => setMobileOpen(false)} className="flex min-h-[44px] items-center rounded-xl px-3 text-base font-semibold text-[#14151F]">
                  How It Works
                </a>
                <a href="#focus-lock" onClick={() => setMobileOpen(false)} className="flex min-h-[44px] items-center rounded-xl px-3 text-base font-semibold text-[#14151F]">
                  Focus Lock
                </a>
                <a href="#business" onClick={() => setMobileOpen(false)} className="flex min-h-[44px] items-center rounded-xl px-3 text-base font-semibold text-[#14151F]">
                  Business
                </a>
                <Link href="/login" onClick={() => setMobileOpen(false)} className="mt-2 flex min-h-[44px] items-center justify-center rounded-full border border-[#6D5DFB]/15 bg-[#F8F7FF] text-sm font-bold text-[#14151F]">
                  Sign In
                </Link>
                <Link href="/signup" onClick={() => setMobileOpen(false)} className="mt-1 flex min-h-[44px] items-center justify-center rounded-full bg-[#6D5DFB] text-sm font-bold text-white">
                  Free Sign Up →
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* Hero Center Copy */}
        <section className="relative z-20 mx-auto max-w-5xl px-4 pt-12 text-center sm:px-6 sm:pt-16">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#6D5DFB]/15 bg-white px-4 py-1.5 text-xs font-bold tracking-wider text-[#6D5DFB] shadow-sm">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            USE 1 H · SAVE 1 Y · LEARN 1 S · EARN 1 L
          </div>

          <h1 className="mx-auto mt-6 max-w-3xl text-[clamp(2.35rem,5.4vw,4rem)] font-black leading-[1.07] tracking-tight text-[#14151F]">
            Zidd4You makes your mastery effortless
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#5A5E72] sm:text-lg">
            Use 1 hour daily, save 1 year to start earning, learn 1 high-income skill with
            zero-skip Focus Lock, and earn your 1st ₹1 Lakh with verified proof-of-work.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/signup"
              className="inline-flex min-h-[50px] items-center gap-2 rounded-full bg-[#6D5DFB] px-7 text-base font-bold text-white shadow-lg shadow-[#6D5DFB]/25 transition hover:bg-[#5848E5]"
            >
              Start Free Today
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/login"
              className="inline-flex min-h-[50px] items-center rounded-full border border-[#6D5DFB]/15 bg-white px-7 text-base font-bold text-[#14151F] shadow-sm transition hover:border-[#6D5DFB]/40"
            >
              Sign In to Dashboard
            </Link>
          </div>

          {/* 3 Overlapping Full-Height Tilted Phone Mockups + Floating Cards & Pills */}
          <div className="relative mx-auto mt-14 max-w-6xl pt-8">
            {/* Floating Top-Left Pill */}
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#6D5DFB]/12 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#14151F] shadow-md lg:absolute lg:left-6 lg:top-0 lg:z-30">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#6D5DFB] text-white">
                <Lock className="h-3 w-3" aria-hidden="true" />
              </span>
              1h Daily Focus Lock
            </div>

            {/* Floating Top-Right Pill */}
            <div className="mb-3 ml-2 inline-flex items-center gap-2 rounded-full border border-[#6D5DFB]/12 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#14151F] shadow-md lg:absolute lg:right-6 lg:top-0 lg:z-30">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#6D5DFB] text-white">
                <ShieldCheck className="h-3 w-3" aria-hidden="true" />
              </span>
              50% AI Mastery Gate
            </div>

            {/* Floating Left White Side Card */}
            <div className="mb-4 inline-flex flex-col rounded-2xl border border-[#6D5DFB]/12 bg-white p-4 text-left shadow-[0_20px_50px_-15px_rgba(91,75,235,0.18)] lg:absolute lg:left-0 xl:left-2 lg:bottom-24 lg:z-30 lg:mb-0">
              <p className="text-[11px] font-semibold text-[#5A5E72]">Verified Hours</p>
              <p className="mt-0.5 text-2xl font-black text-[#14151F]">50,000+</p>
              <div className="mt-2.5 flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#6D5DFB] text-white">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <div className="flex -space-x-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-[#EFEDFF] text-[9px] font-bold text-[#6D5DFB]">AS</span>
                  <span className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-emerald-100 text-[9px] font-bold text-emerald-700">PN</span>
                  <span className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-amber-100 text-[9px] font-bold text-amber-700">RV</span>
                </div>
              </div>
            </div>

            {/* Floating Right White Side Card */}
            <div className="mb-6 ml-2 inline-flex flex-col gap-2 rounded-2xl border border-[#6D5DFB]/12 bg-white p-4 text-left shadow-[0_20px_50px_-15px_rgba(91,75,235,0.18)] lg:absolute lg:right-0 xl:right-2 lg:bottom-24 lg:z-30 lg:mb-0">
              <div className="flex items-center gap-2 text-xs text-[#5A5E72]">
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                <span>30d · 90d · 180d</span>
              </div>
              <div className="flex items-center gap-2 rounded-xl bg-[#EFEDFF] px-3 py-1.5 text-xs font-bold text-[#6D5DFB]">
                <Flame className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Roadmap Tracks</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-[#5A5E72]">
                <Award className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Verified Portfolio</span>
              </div>
            </div>

            {/* Floating Small Circular Icon Badges */}
            <div
              aria-hidden="true"
              className="hidden h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-[#6D5DFB] text-white shadow-lg lg:absolute lg:left-[26%] lg:top-12 lg:z-30 lg:flex"
            >
              <Pencil className="h-4 w-4" />
            </div>
            <div
              aria-hidden="true"
              className="hidden h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-[#6D5DFB] text-white shadow-lg lg:absolute lg:right-[26%] lg:top-12 lg:z-30 lg:flex"
            >
              <SlidersHorizontal className="h-4 w-4" />
            </div>

            {/* 3 Overlapping Full-Height Phone Mockups with Real Mobile Header & Footer Navigation */}
            <div className="relative mx-auto flex max-w-4xl flex-col items-center justify-center gap-6 pb-8 md:flex-row md:items-end md:gap-0">
              {/* Left Full-Height Tilted Phone (-6deg): Command Dashboard */}
              <div className="relative z-10 flex min-h-[480px] w-full max-w-[272px] flex-col justify-between overflow-hidden rounded-[2.6rem] border-[6px] border-[#14151F] bg-white text-left shadow-xl md:-mr-8 md:translate-y-4 md:-rotate-6">
                <div>
                  {/* Status Bar */}
                  <div className="flex items-center justify-between px-4 pt-3 text-[10px] font-bold text-[#5A5E72]">
                    <span>9:41</span>
                    <span className="h-3.5 w-14 rounded-full bg-[#14151F]" />
                    <span>100%</span>
                  </div>
                  {/* Mobile App Header */}
                  <div className="mt-2.5 flex items-center justify-between border-b border-[#6D5DFB]/10 px-4 pb-2.5">
                    <div className="flex items-center gap-1.5">
                      <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#6D5DFB] text-[10px] font-black text-white">
                        Z
                      </span>
                      <span className="text-xs font-extrabold text-[#14151F]">Zidd4You</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="relative flex h-6 w-6 items-center justify-center rounded-full bg-[#F8F7FF] text-[#5A5E72]">
                        <Bell className="h-3 w-3" aria-hidden="true" />
                        <span className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-[#6D5DFB]" />
                      </span>
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#EFEDFF] text-[9px] font-extrabold text-[#6D5DFB]">
                        SH
                      </span>
                    </div>
                  </div>
                  {/* Body */}
                  <div className="px-4 pt-3">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-[#5A5E72]">Command Dashboard</p>
                    <p className="text-sm font-black text-[#14151F]">Welcome back, Shivam</p>
                    <p className="text-[11px] font-medium text-[#6D5DFB]">Full-Stack Master · Day 18/30</p>

                    <div className="mt-3 rounded-2xl border border-[#6D5DFB]/12 bg-[#F8F7FF] p-3">
                      <p className="text-[11px] font-bold text-[#6D5DFB]">18-Day Zero-Skip Streak</p>
                      <div className="mt-2 grid grid-cols-2 gap-2">
                        <div className="rounded-xl bg-white p-2 text-center shadow-xs">
                          <p className="text-sm font-black text-[#14151F]">60m</p>
                          <p className="text-[10px] text-[#5A5E72]">Today Focus</p>
                        </div>
                        <div className="rounded-xl bg-white p-2 text-center shadow-xs">
                          <p className="text-sm font-black text-[#10B981]">0m</p>
                          <p className="text-[10px] text-[#5A5E72]">Penalty</p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-2.5 rounded-2xl border border-[#6D5DFB]/12 bg-white p-3">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#5A5E72]">
                        Up Next
                      </p>
                      <p className="mt-0.5 text-xs font-bold text-[#14151F]">
                        Day 18: Server Actions &amp; Auth
                      </p>
                      <p className="mt-0.5 text-[10px] text-[#5A5E72]">
                        YouTube + Docs + 10m AI Gate
                      </p>
                    </div>
                  </div>
                </div>
                {/* Mobile Bottom Tab Navigation Footer */}
                <div className="mt-3 border-t border-[#6D5DFB]/10 bg-white px-3 pb-2 pt-2">
                  <div className="grid grid-cols-4 gap-1 text-center text-[9px] font-semibold">
                    <div className="flex flex-col items-center gap-0.5 text-[#6D5DFB]">
                      <Home className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Home</span>
                    </div>
                    <div className="flex flex-col items-center gap-0.5 text-[#5A5E72]">
                      <Map className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Roadmap</span>
                    </div>
                    <div className="flex flex-col items-center gap-0.5 text-[#5A5E72]">
                      <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Focus</span>
                    </div>
                    <div className="flex flex-col items-center gap-0.5 text-[#5A5E72]">
                      <Award className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Portfolio</span>
                    </div>
                  </div>
                  <div className="mx-auto mt-2 h-1 w-20 rounded-full bg-[#14151F]/20" />
                </div>
              </div>

              {/* Center Full-Height Upright Phone (z-20): Active Focus Lock */}
              <div className="relative z-20 flex min-h-[530px] w-full max-w-[295px] flex-col justify-between overflow-hidden rounded-[2.8rem] border-[6px] border-[#14151F] bg-white text-left shadow-[0_28px_70px_-15px_rgba(91,75,235,0.35)]">
                <div>
                  <div
                    className="px-4 pb-5 pt-3 text-white"
                    style={{
                      background: "linear-gradient(160deg, #7C6DFB 0%, #5848E5 100%)",
                    }}
                  >
                    {/* Status Bar */}
                    <div className="flex items-center justify-between text-[10px] font-bold text-white/90">
                      <span>9:41</span>
                      <span className="h-4 w-20 rounded-full bg-[#14151F]" />
                      <span>100%</span>
                    </div>
                    {/* Mobile App Header */}
                    <div className="mt-2.5 flex items-center justify-between border-b border-white/15 pb-2.5">
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 text-white">
                        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="text-xs font-extrabold tracking-tight">Focus Lock</span>
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 text-white">
                        <MoreHorizontal className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>

                    <p className="mt-3.5 inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-white/85">
                      <Lock className="h-3 w-3" aria-hidden="true" />
                      Locked by Zidd4You
                    </p>
                    <h2 className="mt-0.5 text-lg font-black">Active Focus Lock</h2>
                    <div className="mt-3 rounded-2xl bg-white/15 p-3.5 backdrop-blur-sm">
                      <p className="text-[11px] font-semibold text-white/80">Live Session Timer</p>
                      <p className="mt-0.5 text-2xl font-black tracking-tight">42:18 / 60:00</p>
                      <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-white/25">
                        <div className="h-full w-[70%] rounded-full bg-white" />
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2 bg-white p-4">
                    <div className="flex items-center justify-between rounded-xl bg-[#F8F7FF] px-3.5 py-2.5 text-xs">
                      <span className="font-semibold text-[#5A5E72]">Focus Lock</span>
                      <span className="font-extrabold text-[#6D5DFB]">Active</span>
                    </div>
                    <div className="flex items-center justify-between rounded-xl bg-[#F8F7FF] px-3.5 py-2.5 text-xs">
                      <span className="font-semibold text-[#5A5E72]">Mastery Gate</span>
                      <span className="font-extrabold text-[#10B981]">50%+</span>
                    </div>
                    <div className="flex items-center justify-between rounded-xl bg-[#F8F7FF] px-3.5 py-2.5 text-xs">
                      <span className="font-semibold text-[#5A5E72]">Tab Violations</span>
                      <span className="font-extrabold text-[#14151F]">0</span>
                    </div>
                  </div>
                </div>
                {/* Mobile Bottom Tab Navigation Footer */}
                <div className="border-t border-[#6D5DFB]/10 bg-white px-3 pb-2.5 pt-2">
                  <div className="grid grid-cols-4 gap-1 text-center text-[9px] font-semibold">
                    <div className="flex flex-col items-center gap-0.5 text-[#5A5E72]">
                      <Home className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Home</span>
                    </div>
                    <div className="flex flex-col items-center gap-0.5 text-[#5A5E72]">
                      <Map className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Roadmap</span>
                    </div>
                    <div className="flex flex-col items-center gap-0.5 text-[#6D5DFB]">
                      <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Focus</span>
                    </div>
                    <div className="flex flex-col items-center gap-0.5 text-[#5A5E72]">
                      <Award className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Portfolio</span>
                    </div>
                  </div>
                  <div className="mx-auto mt-2 h-1 w-24 rounded-full bg-[#14151F]/20" />
                </div>
              </div>

              {/* Right Full-Height Tilted Phone (+6deg): 50% AI Mastery Gate */}
              <div className="relative z-10 flex min-h-[480px] w-full max-w-[272px] flex-col justify-between overflow-hidden rounded-[2.6rem] border-[6px] border-[#14151F] bg-white text-left shadow-xl md:-ml-8 md:translate-y-4 md:rotate-6">
                <div>
                  {/* Status Bar */}
                  <div className="flex items-center justify-between px-4 pt-3 text-[10px] font-bold text-[#5A5E72]">
                    <span>9:41</span>
                    <span className="h-3.5 w-14 rounded-full bg-[#14151F]" />
                    <span>100%</span>
                  </div>
                  {/* Mobile App Header */}
                  <div className="mt-2.5 flex items-center justify-between border-b border-[#6D5DFB]/10 px-4 pb-2.5">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#F8F7FF] text-[#14151F]">
                      <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-extrabold text-[#14151F]">AI Mastery Gate</span>
                    <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[9px] font-extrabold text-[#10B981]">
                      PASSED
                    </span>
                  </div>

                  {/* Body */}
                  <div className="px-4 pt-3">
                    <p className="text-xl font-black text-[#14151F]">AI Score: 92%</p>
                    <p className="mt-0.5 text-[11px] text-[#5A5E72]">
                      Next topic unlocked automatically
                    </p>

                    <div className="mt-3 space-y-2 rounded-2xl border border-[#6D5DFB]/12 bg-[#F8F7FF] p-3">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-[#5A5E72]">Code Clarity</span>
                        <span className="font-bold text-[#14151F]">94%</span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-[#5A5E72]">Execution</span>
                        <span className="font-bold text-[#10B981]">90%</span>
                      </div>
                    </div>

                    <div className="mt-2.5 rounded-2xl border border-[#6D5DFB]/12 bg-white p-3">
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-[#6D5DFB]">
                        Verified Portfolio
                      </p>
                      <p className="mt-0.5 truncate text-xs font-bold text-[#14151F]">
                        shivam.zidd4you.com
                      </p>
                      <p className="mt-1 font-mono text-[10px] text-[#5A5E72]">
                        Z4Y-2026-8F3A9C
                      </p>
                    </div>
                  </div>
                </div>
                {/* Mobile Bottom Tab Navigation Footer */}
                <div className="mt-3 border-t border-[#6D5DFB]/10 bg-white px-3 pb-2 pt-2">
                  <div className="grid grid-cols-4 gap-1 text-center text-[9px] font-semibold">
                    <div className="flex flex-col items-center gap-0.5 text-[#5A5E72]">
                      <Home className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Home</span>
                    </div>
                    <div className="flex flex-col items-center gap-0.5 text-[#5A5E72]">
                      <Map className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Roadmap</span>
                    </div>
                    <div className="flex flex-col items-center gap-0.5 text-[#5A5E72]">
                      <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Focus</span>
                    </div>
                    <div className="flex flex-col items-center gap-0.5 text-[#6D5DFB]">
                      <Award className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Portfolio</span>
                    </div>
                  </div>
                  <div className="mx-auto mt-2 h-1 w-20 rounded-full bg-[#14151F]/20" />
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Below-the-Fold Section 1: 4-Pillar Formula Grid */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#6D5DFB]">
            The Zidd4You Formula
          </p>
          <h2 className="mt-2 text-3xl font-black tracking-tight text-[#14151F] sm:text-4xl">
            Four steps from zero to verified client income.
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FOUR_PILLARS.map((pillar) => (
            <article
              key={pillar.code}
              className="zidd-card rounded-3xl p-6 transition hover:border-[#6D5DFB]/35"
            >
              <span className="inline-block rounded-full bg-[#EFEDFF] px-3 py-1 text-xs font-extrabold tracking-wider text-[#6D5DFB]">
                {pillar.code}
              </span>
              <h3 className="mt-4 text-lg font-extrabold text-[#14151F]">{pillar.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5A5E72]">{pillar.desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Below-the-Fold Section 2: Core Mechanics */}
      <section id="how-it-works" className="bg-[#F8F7FF] py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#6D5DFB]">
              How Zidd4You Works
            </p>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-[#14151F] sm:text-4xl">
              Discipline enforced by architecture, not willpower.
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <article className="zidd-card rounded-3xl p-7">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#EFEDFF] text-sm font-black text-[#6D5DFB]">
                01
              </span>
              <h3 className="mt-4 text-xl font-bold text-[#14151F]">Adaptive Roadmaps</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5A5E72]">
                Choose Beginner (180 days), Intermediate (90 days), or Master (30 days) with curated
                YouTube, open docs, and GitHub repositories.
              </p>
            </article>

            <article id="focus-lock" className="zidd-card rounded-3xl p-7">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-red-50 text-[#EF4444]">
                <Lock className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-xl font-bold text-[#14151F]">
                Zero-Skip Stacked Penalty
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5A5E72]">
                Study inside &ldquo;Locked by Zidd4You&rdquo; fullscreen mode. Miss 1 hour today and
                tomorrow automatically stacks to 2 hours until cleared.
              </p>
            </article>

            <article className="zidd-card rounded-3xl p-7">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-50 text-[#10B981]">
                <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-xl font-bold text-[#14151F]">50% AI Homework Gate</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5A5E72]">
                Submit daily 10-minute proof-of-work. Score below 50% and Zidd4You re-assigns the
                same lesson and adds +1 day to your roadmap.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Below-the-Fold Section 3: Verified Portfolio & Post-Mastery Business Suite */}
      <section id="business" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="zidd-card grid items-center gap-10 rounded-3xl p-8 sm:p-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#6D5DFB]">
              <Briefcase className="h-4 w-4" aria-hidden="true" />
              Verified Portfolio &amp; Business Suite
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-[#14151F] sm:text-4xl">
              Graduate with proof-of-work and an AI client engine.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#5A5E72]">
              Completing your roadmap publishes your verifiable portfolio at{" "}
              <code className="rounded bg-[#EFEDFF] px-1.5 py-0.5 font-semibold text-[#6D5DFB]">
                username.zidd4you.com
              </code>{" "}
              and unlocks pricing blueprints, AI niche lead discovery, static social creatives, and
              your Client CRM.
            </p>
          </div>

          <div className="flex flex-col gap-3 lg:col-span-5 lg:items-end">
            <Link
              href="/signup"
              className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full bg-[#6D5DFB] px-7 text-base font-bold text-white shadow-lg shadow-[#6D5DFB]/25 transition hover:bg-[#5848E5] sm:w-auto"
            >
              Start Free Today
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/dashboard"
              className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full border border-[#6D5DFB]/20 bg-[#F8F7FF] px-7 text-sm font-bold text-[#14151F] hover:border-[#6D5DFB]/40 sm:w-auto"
            >
              Open Dashboard
            </Link>
          </div>
        </div>
      </section>

      {/* Clean Footer */}
      <footer className="border-t border-[#6D5DFB]/12 bg-[#F8F7FF] py-10 text-sm text-[#5A5E72]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="flex items-center gap-2.5">
            <ZiddLogoMark size={28} />
            <span className="font-bold text-[#14151F]">Zidd4You (zidd4you.com)</span>
          </div>
          <div className="flex flex-wrap gap-5">
            <Link href="/login" className="hover:text-[#6D5DFB]">Sign In</Link>
            <Link href="/signup" className="hover:text-[#6D5DFB]">Free Sign Up</Link>
            <Link href="/pricing" className="hover:text-[#6D5DFB]">Pricing</Link>
            <Link href="/privacy-policy" className="hover:text-[#6D5DFB]">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-[#6D5DFB]">Terms</Link>
            <Link href="/contact" className="hover:text-[#6D5DFB]">Contact</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
