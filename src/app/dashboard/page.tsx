"use client";

import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  Flame,
  Lock,
  Play,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { AppShell } from "@/components/AppShell";
import { getGuestHeaders } from "@/lib/guest-session";
import type { CuratedResource } from "@/lib/roadmap-generator";

interface DashboardPayload {
  needsOnboarding?: boolean;
  hasPortfolio?: boolean;
  user?: {
    username: string;
    full_name: string;
    current_streak: number;
    total_focus_minutes: number;
  };
  roadmap?: {
    id: string;
    skill_title: string;
    level: string;
    base_days: number;
    extended_days: number;
    total_days: number;
    current_day_index: number;
  };
  lesson?: {
    id: string;
    title: string;
    resources: CuratedResource[];
    homework_prompt: string;
  };
  todayLog?: {
    id: string;
    log_date: string;
    base_study_minutes: number;
    penalty_minutes: number;
    target_study_minutes: number;
    completed_study_minutes: number;
    focus_violations_count: number;
    homework_gate_status: string;
    status: string;
  };
}

export default function DashboardPage() {
  const router = useRouter();
  const [data, setData] = useState<DashboardPayload | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      try {
        const headers = getGuestHeaders();
        await fetch("/api/roadmap/rollover", {
          method: "POST",
          headers,
        });
        const res = await fetch("/api/dashboard", { headers });
        const json = (await res.json()) as DashboardPayload;
        if (!res.ok) {
          setError("Failed to load dashboard");
          return;
        }
        if (json.needsOnboarding) {
          router.replace("/onboarding");
          return;
        }
        setData(json);
      } catch (err) {
        setError((err as Error).message || "Failed to load dashboard");
      }
    }
    void load();
  }, [router]);

  if (error) {
    return (
      <AppShell>
        <section className="mx-auto max-w-4xl px-4 py-16 text-center text-[#EF4444]">
          {error}
        </section>
      </AppShell>
    );
  }

  if (!data || !data.roadmap || !data.todayLog || !data.lesson) {
    return (
      <AppShell>
        <section className="mx-auto max-w-4xl px-4 py-16 text-center text-[#5A5E72]">
          Loading your discipline command center...
        </section>
      </AppShell>
    );
  }

  const { user, roadmap, lesson, todayLog, hasPortfolio } = data;
  const remainingMinutes = Math.max(
    0,
    todayLog.target_study_minutes - todayLog.completed_study_minutes
  );
  const isStudyComplete = remainingMinutes === 0;

  return (
    <AppShell username={user?.username} hasPortfolio={Boolean(hasPortfolio)}>
      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#6D5DFB]">
              {roadmap.skill_title} • {roadmap.level}
            </p>
            <h1 className="mt-1 text-2xl font-black text-[#14151F] sm:text-3xl">
              Day {roadmap.current_day_index} of {roadmap.total_days}
              {roadmap.extended_days > 0 && (
                <span className="ml-2 text-sm font-semibold text-[#EF4444]">
                  (+{roadmap.extended_days}d Mastery Gate)
                </span>
              )}
            </h1>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/roadmap"
              className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-[#6D5DFB]/15 bg-white px-5 text-sm font-semibold text-[#14151F] shadow-sm transition hover:border-[#6D5DFB]/40"
            >
              View Roadmap
            </Link>
            <Link
              href={isStudyComplete ? "/dashboard/gate" : `/focus/${todayLog.id}`}
              className={`inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-6 text-base font-bold text-white shadow-md transition ${
                isStudyComplete
                  ? "bg-[#10B981] hover:bg-emerald-600"
                  : "bg-[#6D5DFB] shadow-[#6D5DFB]/25 hover:bg-[#5848E5]"
              }`}
            >
              <Play className="h-4 w-4" aria-hidden="true" />
              {isStudyComplete ? "Study Complete — Open Gate" : "Enter Focus Lock"}
            </Link>
          </div>
        </div>

        {todayLog.penalty_minutes > 0 && (
          <div
            role="alert"
            className="mt-6 flex items-start gap-3 rounded-3xl border border-[#EF4444]/30 bg-red-50 p-5"
          >
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#EF4444]" aria-hidden="true" />
            <div>
              <h2 className="text-base font-bold text-[#EF4444]">
                Stacked Penalty Active: +{todayLog.penalty_minutes} Minutes
              </h2>
              <p className="mt-1 text-sm text-[#5A5E72]">
                You missed study time on your previous cycle. Today&apos;s total requirement is{" "}
                <strong className="text-[#14151F]">{todayLog.target_study_minutes} minutes</strong>.
                Clear the full backlog to reset tomorrow to 60 minutes.
              </p>
            </div>
          </div>
        )}

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="zidd-card rounded-3xl p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#5A5E72]">
              Today&apos;s Target
            </p>
            <p className="mt-2 text-3xl font-black text-[#14151F]">
              {todayLog.target_study_minutes}m
            </p>
            <p className="mt-1 text-xs text-[#5A5E72]">
              {todayLog.completed_study_minutes}m verified ({remainingMinutes}m left)
            </p>
          </div>

          <div className="zidd-card rounded-3xl p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#5A5E72]">
              Daily Streak
            </p>
            <p className="mt-2 flex items-center gap-2 text-3xl font-black text-[#14151F]">
              <Flame className="h-6 w-6 text-[#6D5DFB]" aria-hidden="true" />
              {user?.current_streak ?? 0}d
            </p>
            <p className="mt-1 text-xs text-[#5A5E72]">
              {user?.total_focus_minutes ?? 0} total verified minutes
            </p>
          </div>

          <div className="zidd-card rounded-3xl p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#5A5E72]">
              Focus Violations
            </p>
            <p className="mt-2 flex items-center gap-2 text-3xl font-black text-[#14151F]">
              <Lock className="h-6 w-6 text-[#EF4444]" aria-hidden="true" />
              {todayLog.focus_violations_count}
            </p>
            <p className="mt-1 text-xs text-[#5A5E72]">Tab switches / fullscreen exits</p>
          </div>

          <div className="zidd-card rounded-3xl p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#5A5E72]">
              50% Mastery Gate
            </p>
            <p className="mt-2 flex items-center gap-2 text-2xl font-black capitalize text-[#10B981]">
              {todayLog.homework_gate_status === "passed" ? (
                <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
              ) : (
                <ShieldCheck className="h-6 w-6 text-[#6D5DFB]" aria-hidden="true" />
              )}
              {todayLog.homework_gate_status}
            </p>
            <p className="mt-1 text-xs text-[#5A5E72]">10-min verification task</p>
          </div>
        </div>

        <div className="zidd-card mt-8 rounded-3xl p-6 sm:p-8">
          <h2 className="flex items-center gap-2 text-lg font-bold text-[#14151F]">
            <BookOpen className="h-5 w-5 text-[#6D5DFB]" aria-hidden="true" />
            {lesson.title}
          </h2>
          <p className="mt-2 text-sm text-[#5A5E72]">
            Homework Task (unlocks after {todayLog.target_study_minutes}m Focus Lock):{" "}
            <span className="font-medium text-[#14151F]">{lesson.homework_prompt}</span>
          </p>
        </div>
      </section>
    </AppShell>
  );
}
