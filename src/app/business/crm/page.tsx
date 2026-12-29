"use client";

import { onAuthStateChanged } from "firebase/auth";
import gsap from "gsap";
import { Lock, Sparkles } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AppShell } from "@/components/AppShell";
import { PIPELINE_STAGES } from "@/lib/business-guard";
import { getFirebaseAuth } from "@/lib/firebase/client";
import type { PipelineStage } from "@/types/database";

interface CrmLead {
  id: string;
  business_name: string;
  notes: string | null;
  pipeline_stage: PipelineStage;
}

export default function BusinessCrmPage() {
  const router = useRouter();
  const [leads, setLeads] = useState<CrmLead[]>([]);
  const [lockedReason, setLockedReason] = useState<string | null>(null);
  const boardRef = useRef<HTMLDivElement>(null);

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
        setLeads(json.leads ?? []);
      }
    });
    return () => unsub();
  }, [router]);

  useEffect(() => {
    if (boardRef.current && leads.length > 0) {
      gsap.fromTo(
        boardRef.current.children,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.4, stagger: 0.05, ease: "power2.out" }
      );
    }
  }, [leads.length]);

  async function moveStage(leadId: string, nextStage: PipelineStage) {
    const token = await getFirebaseAuth().currentUser?.getIdToken();
    if (!token) return;
    const res = await fetch(`/api/business/leads/${leadId}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ pipeline_stage: nextStage }),
    });
    if (res.ok) {
      setLeads((prev) =>
        prev.map((l) => (l.id === leadId ? { ...l, pipeline_stage: nextStage } : l))
      );
    }
  }

  if (lockedReason) {
    return (
      <AppShell>
        <section className="mx-auto max-w-2xl px-4 py-16 text-center">
          <div className="rounded-3xl border border-red-600/50 bg-[#102E21] p-8">
            <Lock className="mx-auto h-10 w-10 text-red-500" aria-hidden="true" />
            <h1 className="mt-4 text-2xl font-black text-white">Client CRM Locked</h1>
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

  return (
    <AppShell hasPortfolio={true}>
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-red-600/60 bg-red-600/15 text-xs font-black tracking-widest text-red-500">
            Z4U
          </span>
          <div>
            <h1 className="text-2xl font-black text-white sm:text-3xl">Client Pipeline CRM</h1>
            <p className="text-xs text-zinc-400">
              Track every prospect from discovery to won contract.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/business/blueprints"
            className="inline-flex min-h-[44px] items-center rounded-2xl border border-zinc-700 px-5 text-sm font-semibold text-white hover:border-zinc-500"
          >
            Blueprints
          </Link>
          <Link
            href="/business/assistant"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-2xl bg-emerald-600 px-5 text-sm font-bold text-white hover:bg-emerald-500"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            Find More Leads
          </Link>
        </div>
      </div>

      <div
        ref={boardRef}
        className="mt-8 flex gap-4 overflow-x-auto pb-4"
      >
        {PIPELINE_STAGES.map((stage) => {
          const columnLeads = leads.filter((l) => l.pipeline_stage === stage);
          const isWon = stage === "won";
          const isLost = stage === "lost";

          return (
            <div
              key={stage}
              className={`min-w-[260px] flex-1 rounded-3xl border p-4 ${
                isWon
                  ? "border-emerald-500/40 bg-emerald-500/5"
                  : isLost
                    ? "border-red-600/40 bg-red-600/5"
                    : "border-zinc-800 bg-zinc-950"
              }`}
            >
              <div className="flex items-center justify-between">
                <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-300">
                  {stage}
                </h2>
                <span className="rounded-lg bg-zinc-900 px-2 py-0.5 text-xs font-bold text-zinc-400">
                  {columnLeads.length}
                </span>
              </div>

              <div className="mt-4 space-y-3">
                {columnLeads.map((lead) => (
                  <div
                    key={lead.id}
                    className="rounded-2xl border border-zinc-800 bg-[#09090B] p-3.5"
                  >
                    <p className="text-sm font-bold text-white">{lead.business_name}</p>
                    {lead.notes && (
                      <p className="mt-1 text-xs text-zinc-400 line-clamp-2">{lead.notes}</p>
                    )}
                    <label className="mt-3 block text-[11px] text-zinc-500">
                      Move Stage
                      <select
                        value={lead.pipeline_stage}
                        onChange={(e) => moveStage(lead.id, e.target.value as PipelineStage)}
                        className="mt-1 min-h-[44px] w-full rounded-xl border border-zinc-800 bg-zinc-950 px-2.5 text-base text-zinc-200"
                      >
                        {PIPELINE_STAGES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
    </AppShell>
  );
}
