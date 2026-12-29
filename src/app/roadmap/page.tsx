"use client";

import { onAuthStateChanged } from "firebase/auth";
import { CheckCircle2, Lock, PlusCircle } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { AppShell } from "@/components/AppShell";
import { getFirebaseAuth } from "@/lib/firebase/client";

interface RoadmapData {
  skill_title: string;
  level: string;
  base_days: number;
  extended_days: number;
  total_days: number;
  current_day_index: number;
  status: string;
}

export default function RoadmapPage() {
  const router = useRouter();
  const [roadmap, setRoadmap] = useState<RoadmapData | null>(null);

  useEffect(() => {
    const auth = getFirebaseAuth();
    const unsub = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        router.replace("/signup");
        return;
      }
      const token = await user.getIdToken();
      const res = await fetch("/api/roadmap", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) return;
      const json = await res.json();
      if (json.needsOnboarding) {
        router.replace("/onboarding");
        return;
      }
      setRoadmap(json.roadmap);
    });
    return () => unsub();
  }, [router]);

  if (!roadmap) {
    return (
      <AppShell>
        <section className="mx-auto max-w-5xl px-4 py-16 text-center text-[#A3B8AE]">
          Loading your curriculum roadmap...
        </section>
      </AppShell>
    );
  }

  const visibleDays = Array.from({ length: Math.min(30, roadmap.total_days) }, (_, i) => i + 1);

  return (
    <AppShell>
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
            {roadmap.skill_title} • {roadmap.level}
          </p>
          <h1 className="mt-1 text-2xl font-black text-white sm:text-3xl">
            Roadmap Timeline ({roadmap.base_days}d Base + {roadmap.extended_days}d Extensions)
          </h1>
        </div>

        <Link
          href="/dashboard"
          className="inline-flex min-h-[44px] items-center justify-center rounded-2xl border border-zinc-700 px-5 text-sm font-semibold text-white hover:border-zinc-500"
        >
          Back to Command Center
        </Link>
      </div>

      {roadmap.extended_days > 0 && (
        <div className="mt-6 flex items-center gap-3 rounded-2xl border border-red-600/40 bg-red-600/10 p-4 text-sm text-red-300">
          <PlusCircle className="h-5 w-5 shrink-0 text-red-400" aria-hidden="true" />
          <span>
            <strong>+{roadmap.extended_days} Day(s)</strong> added to your course duration from
            sub-50% Mastery Gate evaluations.
          </span>
        </div>
      )}

      <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6">
        {visibleDays.map((day) => {
          const isCompleted =
            roadmap.status === "completed" || day < roadmap.current_day_index;
          const isCurrent =
            roadmap.status !== "completed" && day === roadmap.current_day_index;
          const isExtension = day > roadmap.base_days;

          return (
            <div
              key={day}
              className={`rounded-2xl border p-4 ${
                isCompleted
                  ? "border-emerald-500/40 bg-emerald-500/10"
                  : isCurrent
                    ? "border-red-600 bg-red-600/15"
                    : "border-zinc-800 bg-zinc-950 opacity-70"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-white">Day {day}</span>
                {isCompleted ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                ) : isCurrent ? (
                  <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
                ) : (
                  <Lock className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
                )}
              </div>
              <p className="mt-2 text-[11px] text-zinc-400">
                {isExtension
                  ? "+1d Mastery Extension"
                  : isCompleted
                    ? "Verified"
                    : isCurrent
                      ? "Active Cycle"
                      : "Locked"}
              </p>
            </div>
          );
        })}
      </div>
    </section>
    </AppShell>
  );
}
