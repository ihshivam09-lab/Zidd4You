"use client";

import { onAuthStateChanged } from "firebase/auth";
import { Briefcase, DollarSign, Lock, Send, Sparkles } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { AppShell } from "@/components/AppShell";
import { getFirebaseAuth } from "@/lib/firebase/client";

export default function BusinessBlueprintsPage() {
  const router = useRouter();
  const [skillTitle, setSkillTitle] = useState<string | null>(null);
  const [lockedReason, setLockedReason] = useState<string | null>(null);

  useEffect(() => {
    const auth = getFirebaseAuth();
    const unsub = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        router.replace("/signup");
        return;
      }
      const token = await user.getIdToken();
      const res = await fetch("/api/business/leads", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const json = await res.json();
      if (res.status === 403) {
        setLockedReason(json.error);
        return;
      }
      if (res.ok) {
        setSkillTitle(json.skillTitle);
      }
    });
    return () => unsub();
  }, [router]);

  if (lockedReason) {
    return (
      <AppShell>
        <section className="mx-auto max-w-2xl px-4 py-16 text-center">
          <div className="rounded-3xl border border-red-600/50 bg-[#102E21] p-8">
            <Lock className="mx-auto h-10 w-10 text-red-500" aria-hidden="true" />
            <h1 className="mt-4 text-2xl font-black text-white">Business Suite Locked</h1>
            <p className="mt-2 text-sm text-zinc-300">{lockedReason}</p>
            <Link
              href="/dashboard"
              className="mt-6 inline-flex min-h-[44px] items-center rounded-2xl bg-red-600 px-6 text-sm font-bold text-white"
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
        <section className="mx-auto max-w-4xl px-4 py-16 text-center text-[#A3B8AE]">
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
          <p className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
            Post-Mastery Monetization • {skillTitle}
          </p>
          <h1 className="mt-1 text-2xl font-black text-white sm:text-3xl">
            Client Acquisition &amp; Pricing Blueprints
          </h1>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/business/assistant"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-2xl bg-emerald-600 px-5 text-sm font-bold text-white hover:bg-emerald-500"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            AI Business Assistant
          </Link>
          <Link
            href="/business/crm"
            className="inline-flex min-h-[44px] items-center rounded-2xl border border-zinc-700 px-5 text-sm font-semibold text-white hover:border-zinc-500"
          >
            Open Client CRM
          </Link>
        </div>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-3">
        <article className="rounded-3xl border border-zinc-800 bg-zinc-950 p-6">
          <Briefcase className="h-6 w-6 text-emerald-400" aria-hidden="true" />
          <h2 className="mt-4 text-lg font-bold text-white">1. Outcome Positioning</h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-400">
            Never pitch hours or tools. Anchor your {skillTitle} offer around measurable business
            outcomes (lead conversion, checkout speed, or booked calls) backed by your Zidd4You
            verified certificate.
          </p>
        </article>

        <article className="rounded-3xl border border-zinc-800 bg-zinc-950 p-6">
          <DollarSign className="h-6 w-6 text-emerald-400" aria-hidden="true" />
          <h2 className="mt-4 text-lg font-bold text-white">2. Tiered Anchor Pricing</h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-400">
            Present 3 fixed-scope tiers: Audit Sprint (₹15k / \$300), Core Implementation (₹45k /
            \$900), and Monthly Retainer (₹25k/mo / \$500/mo). Always require 50% upfront.
          </p>
        </article>

        <article className="rounded-3xl border border-zinc-800 bg-zinc-950 p-6">
          <Send className="h-6 w-6 text-red-500" aria-hidden="true" />
          <h2 className="mt-4 text-lg font-bold text-white">3. Proof-First Outreach</h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-400">
            Attach your verified portfolio URL and a custom static audit card (generated in the AI
            Assistant) instead of generic resumes. Follow up on Day 3 and Day 7 in your CRM.
          </p>
        </article>
      </div>
    </section>
    </AppShell>
  );
}
