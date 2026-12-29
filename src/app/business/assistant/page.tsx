"use client";

import { CheckCircle2, Lock, Search, Sparkles } from "lucide-react";
import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { AppShell } from "@/components/AppShell";
import { getGuestHeaders } from "@/lib/guest-session";

interface LeadRow {
  id: string;
  business_name: string;
  notes: string;
  pipeline_stage: string;
}

interface GeneratedOutreach {
  leadId: string;
  pitchDraft: string;
  staticCreative: {
    dataUrl: string;
    headline: string;
    isVideoReel: boolean;
  };
}

export default function BusinessAssistantPage() {
  const [niche, setNiche] = useState("Local Dental Clinics");
  const [leads, setLeads] = useState<LeadRow[]>([]);
  const [lockedReason, setLockedReason] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState<GeneratedOutreach | null>(null);
  const [savedBanner, setSavedBanner] = useState<string | null>(null);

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

  async function handleDiscover(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setSavedBanner(null);
    try {
      const res = await fetch("/api/business/leads/discover", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...getGuestHeaders(),
        },
        body: JSON.stringify({ niche }),
      });
      const json = await res.json();
      if (res.ok && Array.isArray(json.leads)) {
        setLeads((prev) => [...json.leads, ...prev]);
      }
    } finally {
      setLoading(false);
    }
  }

  async function handleGenerateOutreach(leadId: string, approveAndSave: boolean) {
    setLoading(true);
    setSavedBanner(null);
    try {
      const res = await fetch("/api/business/leads/outreach", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...getGuestHeaders(),
        },
        body: JSON.stringify({ leadId, approveAndSave }),
      });
      const json = await res.json();
      if (res.ok) {
        setPreview({
          leadId,
          pitchDraft: json.pitchDraft,
          staticCreative: json.staticCreative,
        });
        if (approveAndSave) {
          setSavedBanner("Approved & saved to CRM as Drafted.");
          setLeads((prev) =>
            prev.map((l) => (l.id === leadId ? { ...l, pipeline_stage: "drafted" } : l))
          );
        }
      }
    } finally {
      setLoading(false);
    }
  }

  if (lockedReason) {
    return (
      <AppShell>
        <section className="mx-auto max-w-2xl px-4 py-16 text-center">
          <div className="zidd-card rounded-3xl p-8">
            <Lock className="mx-auto h-10 w-10 text-[#6D5DFB]" aria-hidden="true" />
            <h1 className="mt-4 text-2xl font-black text-[#14151F]">AI Business Assistant Locked</h1>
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
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#6D5DFB]">
              Approval-Gated Agent • Static Creatives Only (No Reels)
            </p>
            <h1 className="mt-1 text-2xl font-black text-[#14151F] sm:text-3xl">
              AI Business Assistant
            </h1>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/business/blueprints"
              className="inline-flex min-h-[44px] items-center rounded-full border border-[#6D5DFB]/15 bg-white px-5 text-sm font-semibold text-[#14151F] hover:border-[#6D5DFB]/40"
            >
              Blueprints
            </Link>
            <Link
              href="/business/crm"
              className="inline-flex min-h-[44px] items-center rounded-full bg-[#6D5DFB] px-5 text-sm font-bold text-white shadow-md shadow-[#6D5DFB]/25 hover:bg-[#5848E5]"
            >
              Client CRM
            </Link>
          </div>
        </div>

        <form
          onSubmit={handleDiscover}
          className="zidd-card mt-8 flex flex-col gap-3 rounded-3xl p-5 sm:flex-row"
        >
          <input
            type="text"
            value={niche}
            onChange={(e) => setNiche(e.target.value)}
            placeholder="Target niche (e.g., SaaS Startups, Dental Clinics)"
            className="min-h-[48px] flex-1 rounded-2xl border border-[#6D5DFB]/20 bg-[#F8F7FF] px-4 text-base text-[#14151F] outline-none focus:border-[#6D5DFB]"
          />
          <button
            type="submit"
            disabled={loading}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#6D5DFB] px-6 text-base font-bold text-white shadow-md shadow-[#6D5DFB]/25 hover:bg-[#5848E5] disabled:opacity-50"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
            Discover Leads
          </button>
        </form>

        {savedBanner && (
          <div className="mt-4 flex items-center gap-2 rounded-2xl border border-[#10B981]/30 bg-emerald-50 px-4 py-3 text-sm text-[#10B981]">
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            {savedBanner}
          </div>
        )}

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="space-y-3">
            <h2 className="text-lg font-bold text-[#14151F]">Discovered Prospects ({leads.length})</h2>
            {leads.map((lead) => (
              <div
                key={lead.id}
                className="zidd-card rounded-2xl p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="font-bold text-[#14151F]">{lead.business_name}</p>
                  <span className="rounded-lg bg-[#EFEDFF] px-2.5 py-1 text-[11px] font-bold uppercase text-[#6D5DFB]">
                    {lead.pipeline_stage}
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-[#5A5E72]">{lead.notes}</p>
                <button
                  type="button"
                  disabled={loading}
                  onClick={() => handleGenerateOutreach(lead.id, false)}
                  className="mt-3 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#6D5DFB]/25 bg-[#EFEDFF] px-4 text-xs font-bold text-[#6D5DFB] hover:bg-[#E4E0FF]"
                >
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  Draft Pitch &amp; Static Post Card
                </button>
              </div>
            ))}
          </div>

          <div className="zidd-card rounded-3xl p-6">
            <h2 className="text-lg font-bold text-[#14151F]">
              Static Social Creative &amp; Pitch Approval Gate
            </h2>
            {preview ? (
              <div className="mt-4 space-y-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={preview.staticCreative.dataUrl}
                  alt={`Static promotional card: ${preview.staticCreative.headline}`}
                  className="w-full rounded-2xl border border-[#6D5DFB]/15"
                />
                <pre className="whitespace-pre-wrap rounded-2xl border border-[#6D5DFB]/12 bg-[#F8F7FF] p-4 text-xs leading-relaxed text-[#14151F]">
                  {preview.pitchDraft}
                </pre>
                <button
                  type="button"
                  disabled={loading}
                  onClick={() => handleGenerateOutreach(preview.leadId, true)}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#10B981] px-5 text-sm font-bold text-white hover:bg-emerald-600"
                >
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  Approve &amp; Save to CRM
                </button>
              </div>
            ) : (
              <p className="mt-4 text-sm text-[#5A5E72]">
                Select a prospect on the left to generate a personalized pitch and static social post
                card for your approval.
              </p>
            )}
          </div>
        </div>
      </section>
    </AppShell>
  );
}
