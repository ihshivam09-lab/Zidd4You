"use client";

import { onAuthStateChanged } from "firebase/auth";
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
import { getFirebaseAuth } from "@/lib/firebase/client";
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
    const auth = getFirebaseAuth();
    const unsub = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        router.replace("/signup");
        return;
      }
      try {
        const token = await user.getIdToken();
        // Trigger lazy midnight rollover check before loading dashboard state
        await fetch("/api/roadmap/rollover", {
          method: "POST",
          headers: { Authorization: `Bearer ${token}` },
        });
        const res = await fetch("/api/dashboard", {
          headers: { Authorization: `Bearer ${token}` },
        });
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
    });
    return () => unsub();
  }, [router]);

  if (error) {
    return (
      <AppShell>
        <section className="mx-auto max-w-4xl px-4 py-16 text-center text-red-400">
          {error}
        </section>
      </AppShell>
    );
  }

  if (!data || !data.roadmap || !data.todayLog || !data.lesson) {
    return (
      <AppShell>
        <section className="mx-auto max-w-4xl px-4 py-16 text-center text-[#A3B8AE]">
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
            <p className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">
              {roadmap.skill_title} • {roadmap.level}
            </p>
            <h1 className="mt-1 text-2xl font-black text-[#F8F7F4] sm:text-3xl">
              Day {roadmap.current_day_index} of {roadmap.total_days}
              {roadmap.extended_days > 0 && (
                <span className="ml-2 text-sm font-semibold text-red-400">
                  (+{roadmap.extended_days}d Mastery Gate)
                </span>
              )}
            </h1>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/roadmap"
              className="inline-flex min-h-[48px] items-center justify-center rounded-2xl border border-[#D4AF37]/30 bg-[#102E21] px-5 text-sm font-semibold text-[#F8F7F4] transition hover:border-[#D4AF37]"
            >
              View Roadmap
            </Link>
            <Link
              href={isStudyComplete ? "/dashboard/gate" : `/focus/${todayLog.id}`}
              className={`inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl px-6 text-base font-bold transition ${
                isStudyComplete
                  ? "bg-emerald-600 text-white hover:bg-emerald-500"
                  : "text-[#071710] hover:brightness-105"
              }`}
              style={
                isStudyComplete
                  ? undefined
                  : { background: "linear-gradient(135deg, #F3E5AB 0%, #D4AF37 100%)" }
              }
            >
              <Play className="h-4 w-4" aria-hidden="true" />
              {isStudyComplete ? "Study Complete — Open Gate" : "Enter Focus Lock"}
            </Link>
          </div>
        </div>

        {todayLog.penalty_minutes > 0 && (
          <div
            role="alert"
            className="mt-6 flex items-start gap-3 rounded-3xl border border-red-600/60 bg-red-600/10 p-5"
          >
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red-500" aria-hidden="true" />
            <div>
              <h2 className="text-base font-bold text-red-400">
                Stacked Penalty Active: +{todayLog.penalty_minutes} Minutes
              </h2>
              <p className="mt-1 text-sm text-zinc-200">
                You missed study time on your previous cycle. Today&apos;s total requirement is{" "}
                <strong>{todayLog.target_study_minutes} minutes</strong>. Clear the full backlog to
                reset tomorrow to 60 minutes.
              </p>
            </div>
          </div>
        )}

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-3xl border border-[#D4AF37]/20 bg-[#102E21] p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#A3B8AE]">
              Today&apos;s Target
            </p>
            <p className="mt-2 text-3xl font-black text-[#F8F7F4]">
              {todayLog.target_study_minutes}m
            </p>
            <p className="mt-1 text-xs text-[#A3B8AE]">
              {todayLog.completed_study_minutes}m verified ({remainingMinutes}m left)
            </p>
          </div>

          <div className="rounded-3xl border border-[#D4AF37]/20 bg-[#102E21] p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#A3B8AE]">
              Daily Streak
            </p>
            <p className="mt-2 flex items-center gap-2 text-3xl font-black text-[#F8F7F4]">
              <Flame className="h-6 w-6 text-[#D4AF37]" aria-hidden="true" />
              {user?.current_streak ?? 0}d
            </p>
            <p className="mt-1 text-xs text-[#A3B8AE]">
              {user?.total_focus_minutes ?? 0} total verified minutes
            </p>
          </div>

          <div className="rounded-3xl border border-[#D4AF37]/20 bg-[#102E21] p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#A3B8AE]">
              Focus Violations
            </p>
            <p className="mt-2 flex items-center gap-2 text-3xl font-black text-[#F8F7F4]">
              <Lock className="h-6 w-6 text-red-500" aria-hidden="true" />
              {todayLog.focus_violations_count}
            </p>
            <p className="mt-1 text-xs text-[#A3B8AE]">Tab switches / fullscreen exits</p>
          </div>

          <div className="rounded-3xl border border-[#D4AF37]/20 bg-[#102E21] p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#A3B8AE]">
              50% Mastery Gate
            </p>
            <p className="mt-2 flex items-center gap-2 text-2xl font-black capitalize text-emerald-400">
              {todayLog.homework_gate_status === "passed" ? (
                <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
              ) : (
                <ShieldCheck className="h-6 w-6 text-[#D4AF37]" aria-hidden="true" />
              )}
              {todayLog.homework_gate_status}
            </p>
            <p className="mt-1 text-xs text-[#A3B8AE]">10-min verification task</p>
          </div>
        </div>

        <div className="mt-8 rounded-3xl border border-[#D4AF37]/20 bg-[#102E21] p-6 sm:p-8">
          <h2 className="flex items-center gap-2 text-lg font-bold text-[#F8F7F4]">
            <BookOpen className="h-5 w-5 text-[#D4AF37]" aria-hidden="true" />
            {lesson.title}
          </h2>
          <p className="mt-2 text-sm text-[#A3B8AE]">
            Homework Task (unlocks after {todayLog.target_study_minutes}m Focus Lock):{" "}
            <span className="text-[#F8F7F4]">{lesson.homework_prompt}</span>
          </p>
        </div>
      </section>
    </AppShell>
  );
}
