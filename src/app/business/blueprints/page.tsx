"use client";

import { Briefcase, DollarSign, Lock, Send, Sparkles } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AppShell } from "@/components/AppShell";
import { getGuestHeaders } from "@/lib/guest-session";

export default function BusinessBlueprintsPage() {
  const [skillTitle, setSkillTitle] = useState<string | null>(null);
  const [lockedReason, setLockedReason] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      const res = await fetch("/api/business/leads", {
        headers: getGuestHeaders(),
      });
      const json = await res.json();
      if (res.status === 403) {
        setLockedReason(json.error);
        return;
      }
      if (res.ok) {
        setSkillTitle(json.skillTitle);
      }
    }
    void load();
  }, []);

  if (lockedReason) {
    return (
      <AppShell>
        <section className="mx-auto max-w-2xl px-4 py-16 text-center">
          <div className="zidd-card rounded-3xl p-8">
            <Lock className="mx-auto h-10 w-10 text-[#6D5DFB]" aria-hidden="true" />
            <h1 className="mt-4 text-2xl font-black text-[#14151F]">Business Suite Locked</h1>
            <p className="mt-2 text-sm text-[#5A5E72]">{lockedReason}</p>
            <Link
              href="/dashboard"
              className="mt-6 inline-flex min-h-[44px] items-center rounded-full bg-[#6D5DFB] px-6 text-sm font-bold text-white shadow-md shadow-[#6D5DFB]/25 hover:bg-[#5848E5]"
            >
              Return to Training
            </Link>
          </div>
        </section>
      </AppShell>
    );
  }

  if (!skillTitle) {
    return (
      <AppShell>
        <section className="mx-auto max-w-4xl px-4 py-16 text-center text-[#5A5E72]">
          Verifying graduation status...
        </section>
      </AppShell>
    );
  }

  return (
    <AppShell hasPortfolio={true}>
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#10B981]">
              Post-Mastery Monetization • {skillTitle}
            </p>
            <h1 className="mt-1 text-2xl font-black text-[#14151F] sm:text-3xl">
              Client Acquisition &amp; Pricing Blueprints
            </h1>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/business/assistant"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#6D5DFB] px-5 text-sm font-bold text-white shadow-md shadow-[#6D5DFB]/25 hover:bg-[#5848E5]"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              AI Business Assistant
            </Link>
            <Link
              href="/business/crm"
              className="inline-flex min-h-[44px] items-center rounded-full border border-[#6D5DFB]/15 bg-white px-5 text-sm font-semibold text-[#14151F] hover:border-[#6D5DFB]/40"
            >
              Open Client CRM
            </Link>
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <article className="zidd-card rounded-3xl p-6">
            <Briefcase className="h-6 w-6 text-[#6D5DFB]" aria-hidden="true" />
            <h2 className="mt-4 text-lg font-bold text-[#14151F]">1. Outcome Positioning</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#5A5E72]">
              Never pitch hours or tools. Anchor your {skillTitle} offer around measurable business
              outcomes (lead conversion, checkout speed, or booked calls) backed by your Zidd4You
              verified certificate.
            </p>
          </article>

          <article className="zidd-card rounded-3xl p-6">
            <DollarSign className="h-6 w-6 text-[#10B981]" aria-hidden="true" />
            <h2 className="mt-4 text-lg font-bold text-[#14151F]">2. Tiered Anchor Pricing</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#5A5E72]">
              Present 3 fixed-scope tiers: Audit Sprint (₹15k / \$300), Core Implementation (₹45k /
              \$900), and Monthly Retainer (₹25k/mo / \$500/mo). Always require 50% upfront.
            </p>
          </article>

          <article className="zidd-card rounded-3xl p-6">
            <Send className="h-6 w-6 text-[#6D5DFB]" aria-hidden="true" />
            <h2 className="mt-4 text-lg font-bold text-[#14151F]">3. Proof-First Outreach</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#5A5E72]">
              Attach your verified portfolio URL and a custom static audit card (generated in the AI
              Assistant) instead of generic resumes. Follow up on Day 3 and Day 7 in your CRM.
            </p>
          </article>
        </div>
      </section>
    </AppShell>
  );
}
