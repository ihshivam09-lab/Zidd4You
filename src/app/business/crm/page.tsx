"use client";

import gsap from "gsap";
import { Lock, Sparkles } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AppShell } from "@/components/AppShell";
import { ZiddLogoMark } from "@/components/landing/ZiddLogoMark";
import { PIPELINE_STAGES } from "@/lib/business-guard";
import { getGuestHeaders } from "@/lib/guest-session";
import type { PipelineStage } from "@/types/database";

interface CrmLead {
  id: string;
  business_name: string;
  notes: string | null;
  pipeline_stage: PipelineStage;
}

export default function BusinessCrmPage() {
  const [leads, setLeads] = useState<CrmLead[]>([]);
  const [lockedReason, setLockedReason] = useState<string | null>(null);
  const boardRef = useRef<HTMLDivElement>(null);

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
        setLeads(json.leads ?? []);
      }
    }
    void load();
  }, []);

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
    const res = await fetch(`/api/business/leads/${leadId}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        ...getGuestHeaders(),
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
          <div className="zidd-card rounded-3xl p-8">
            <Lock className="mx-auto h-10 w-10 text-[#6D5DFB]" aria-hidden="true" />
            <h1 className="mt-4 text-2xl font-black text-[#14151F]">Client CRM Locked</h1>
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

  return (
    <AppShell hasPortfolio={true}>
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <ZiddLogoMark size={38} />
            <div>
              <h1 className="text-2xl font-black text-[#14151F] sm:text-3xl">Client Pipeline CRM</h1>
              <p className="text-xs text-[#5A5E72]">
                Track every prospect from discovery to won contract.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/business/blueprints"
              className="inline-flex min-h-[44px] items-center rounded-full border border-[#6D5DFB]/15 bg-white px-5 text-sm font-semibold text-[#14151F] hover:border-[#6D5DFB]/40"
            >
              Blueprints
            </Link>
            <Link
              href="/business/assistant"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#6D5DFB] px-5 text-sm font-bold text-white shadow-md shadow-[#6D5DFB]/25 hover:bg-[#5848E5]"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              Find More Leads
            </Link>
          </div>
        </div>

        <div ref={boardRef} className="mt-8 flex gap-4 overflow-x-auto pb-4">
          {PIPELINE_STAGES.map((stage) => {
            const columnLeads = leads.filter((l) => l.pipeline_stage === stage);
            const isWon = stage === "won";
            const isLost = stage === "lost";

            return (
              <div
                key={stage}
                className={`min-w-[260px] flex-1 rounded-3xl border p-4 shadow-sm ${
                  isWon
                    ? "border-[#10B981]/35 bg-emerald-50/70"
                    : isLost
                      ? "border-[#EF4444]/35 bg-red-50/70"
                      : "border-[#6D5DFB]/12 bg-white"
                }`}
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-xs font-bold uppercase tracking-wider text-[#5A5E72]">
                    {stage}
                  </h2>
                  <span className="rounded-lg bg-[#EFEDFF] px-2 py-0.5 text-xs font-bold text-[#6D5DFB]">
                    {columnLeads.length}
                  </span>
                </div>

                <div className="mt-4 space-y-3">
                  {columnLeads.map((lead) => (
                    <div
                      key={lead.id}
                      className="rounded-2xl border border-[#6D5DFB]/12 bg-[#F8F7FF] p-3.5"
                    >
                      <p className="text-sm font-bold text-[#14151F]">{lead.business_name}</p>
                      {lead.notes && (
                        <p className="mt-1 line-clamp-2 text-xs text-[#5A5E72]">{lead.notes}</p>
                      )}
                      <label className="mt-3 block text-[11px] font-semibold text-[#5A5E72]">
                        Move Stage
                        <select
                          value={lead.pipeline_stage}
                          onChange={(e) => moveStage(lead.id, e.target.value as PipelineStage)}
                          className="mt-1 min-h-[44px] w-full rounded-xl border border-[#6D5DFB]/20 bg-white px-2.5 text-base text-[#14151F]"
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
