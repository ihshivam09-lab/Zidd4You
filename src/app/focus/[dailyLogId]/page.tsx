"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { FocusLockKiosk } from "@/components/focus-lock/FocusLockKiosk";
import { getGuestHeaders } from "@/lib/guest-session";
import type { CuratedResource } from "@/lib/roadmap-generator";

interface FocusPageState {
  dailyLogId: string;
  lessonTitle: string;
  resources: CuratedResource[];
  homeworkPrompt: string;
  completedMinutes: number;
  targetMinutes: number;
  violations: number;
}

export default function FocusSessionPage() {
  const params = useParams<{ dailyLogId: string }>();
  const router = useRouter();
  const [state, setState] = useState<FocusPageState | null>(null);

  useEffect(() => {
    async function load() {
      const res = await fetch("/api/dashboard", {
        headers: getGuestHeaders(),
      });
      if (!res.ok) {
        router.replace("/dashboard");
        return;
      }
      const json = await res.json();
      if (!json.todayLog || !json.lesson) {
        router.replace("/onboarding");
        return;
      }

      setState({
        dailyLogId: params.dailyLogId || json.todayLog.id,
        lessonTitle: json.lesson.title,
        resources: json.lesson.resources ?? [],
        homeworkPrompt: json.lesson.homework_prompt,
        completedMinutes: json.todayLog.completed_study_minutes ?? 0,
        targetMinutes: json.todayLog.target_study_minutes ?? 60,
        violations: json.todayLog.focus_violations_count ?? 0,
      });
    }
    void load();
  }, [params.dailyLogId, router]);

  if (!state) {
    return (
      <section className="mx-auto max-w-4xl px-4 py-16 text-center text-zinc-400">
        Initializing Focus Lock environment...
      </section>
    );
  }

  return (
    <FocusLockKiosk
      dailyLogId={state.dailyLogId}
      lessonTitle={state.lessonTitle}
      resources={state.resources}
      homeworkPrompt={state.homeworkPrompt}
      initialCompletedMinutes={state.completedMinutes}
      targetStudyMinutes={state.targetMinutes}
      initialViolations={state.violations}
    />
  );
}
