"use client";

import gsap from "gsap";
import {
  AlertOctagon,
  CheckCircle2,
  ExternalLink,
  Lock,
  Maximize2,
  PauseCircle,
  PlayCircle,
} from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { getFirebaseAuth } from "@/lib/firebase/client";
import { parseYouTubeVideoId } from "@/lib/focus-session";
import type { CuratedResource } from "@/lib/roadmap-generator";

interface FocusLockKioskProps {
  dailyLogId: string;
  lessonTitle: string;
  resources: CuratedResource[];
  homeworkPrompt: string;
  initialCompletedMinutes: number;
  targetStudyMinutes: number;
  initialViolations: number;
}

export function FocusLockKiosk({
  dailyLogId,
  lessonTitle,
  resources,
  homeworkPrompt,
  initialCompletedMinutes,
  targetStudyMinutes,
  initialViolations,
}: FocusLockKioskProps) {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isTabVisible, setIsTabVisible] = useState(true);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [completedMinutes, setCompletedMinutes] = useState(initialCompletedMinutes);
  const [violations, setViolations] = useState(initialViolations);
  const [sessionActive, setSessionActive] = useState(false);
  const [statusMessage, setStatusMessage] = useState("Click Enter Fullscreen Lock to begin");

  const lastInputRef = useRef<number>(Date.now());
  const progressBarRef = useRef<HTMLDivElement>(null);

  const youtubeResource = resources.find((r) => r.type === "youtube");
  const youtubeId = youtubeResource ? parseYouTubeVideoId(youtubeResource.url) : null;
  const pct = Math.min(100, Math.round((completedMinutes / Math.max(1, targetStudyMinutes)) * 100));
  const isCompleted = completedMinutes >= targetStudyMinutes;

  // GSAP smooth progress animation
  useEffect(() => {
    if (progressBarRef.current) {
      gsap.to(progressBarRef.current, {
        width: `${pct}%`,
        duration: 0.6,
        ease: "power2.out",
      });
    }
  }, [pct]);

  // Track user input for idle detection
  useEffect(() => {
    const bump = () => {
      lastInputRef.current = Date.now();
    };
    window.addEventListener("mousemove", bump);
    window.addEventListener("keydown", bump);
    window.addEventListener("scroll", bump);
    window.addEventListener("touchstart", bump);
    return () => {
      window.removeEventListener("mousemove", bump);
      window.removeEventListener("keydown", bump);
      window.removeEventListener("scroll", bump);
      window.removeEventListener("touchstart", bump);
    };
  }, []);

  // Fullscreen + Visibility listeners
  useEffect(() => {
    const onFsChange = () => {
      const fs = Boolean(document.fullscreenElement);
      setIsFullscreen(fs);
      if (!fs && sessionActive) {
        setStatusMessage("LOCKED BY ZIDD4YOU — Fullscreen exited. Timer paused.");
      }
    };
    const onVisChange = () => {
      const visible = document.visibilityState === "visible";
      setIsTabVisible(visible);
      if (!visible && sessionActive) {
        setStatusMessage("LOCKED BY ZIDD4YOU — Tab switch detected. Timer paused.");
      }
    };

    document.addEventListener("fullscreenchange", onFsChange);
    document.addEventListener("visibilitychange", onVisChange);
    return () => {
      document.removeEventListener("fullscreenchange", onFsChange);
      document.removeEventListener("visibilitychange", onVisChange);
    };
  }, [sessionActive]);

  const sendHeartbeat = useCallback(async () => {
    if (!sessionActive || isCompleted) return;
    try {
      const user = getFirebaseAuth().currentUser;
      if (!user) return;
      const token = await user.getIdToken();
      const isActiveInput = Date.now() - lastInputRef.current < 120_000;

      const res = await fetch("/api/focus/heartbeat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          dailyLogId,
          isFullscreen: Boolean(document.fullscreenElement),
          isTabVisible: document.visibilityState === "visible",
          isActiveInput,
          isVideoPlaying,
        }),
      });

      if (!res.ok) return;
      const data = await res.json();
      if (typeof data.newCompletedMinutes === "number") {
        setCompletedMinutes(data.newCompletedMinutes);
      }
      if (data.dailyLog?.focus_violations_count !== undefined) {
        setViolations(data.dailyLog.focus_violations_count);
      }
      if (data.completedTarget) {
        setStatusMessage("Target Complete! 10-minute Homework Gate unlocked.");
      } else if (!data.paused) {
        setStatusMessage("Focus Lock Active — Server verifying every 30s");
      }
    } catch {
      // Network hiccup; next 30s heartbeat will recover
    }
  }, [dailyLogId, isCompleted, isVideoPlaying, sessionActive]);

  // 30-second server-authoritative heartbeat loop
  useEffect(() => {
    if (!sessionActive || isCompleted) return;
    const interval = setInterval(() => {
      void sendHeartbeat();
    }, 30_000);
    return () => clearInterval(interval);
  }, [sessionActive, isCompleted, sendHeartbeat]);

  async function enterFullscreenLock() {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      }
      setIsFullscreen(true);
      setSessionActive(true);
      setStatusMessage("Focus Lock Active — Stay in fullscreen");
    } catch {
      setStatusMessage("Fullscreen permission is required to start Focus Lock.");
    }
  }

  return (
    <div className="min-h-screen bg-[#09090B] px-4 py-6 text-zinc-50 sm:px-8">
      {/* Blocking overlay if session started but fullscreen exited or tab hidden */}
      {sessionActive && (!isFullscreen || !isTabVisible) && !isCompleted && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#09090B]/95 p-6 text-center backdrop-blur-md"
        >
          <AlertOctagon className="h-14 w-14 text-red-500" aria-hidden="true" />
          <h2 className="mt-4 text-2xl font-black text-white sm:text-3xl">
            Locked by Zidd4You
          </h2>
          <p className="mt-2 max-w-md text-sm text-zinc-300">
            Distraction detected. Your timer is paused and a focus violation has been logged.
            Return to fullscreen to resume your session.
          </p>
          <button
            type="button"
            onClick={enterFullscreenLock}
            className="mt-6 inline-flex min-h-[48px] items-center gap-2 rounded-2xl bg-red-600 px-6 text-base font-bold text-white hover:bg-red-500"
          >
            <Maximize2 className="h-4 w-4" aria-hidden="true" />
            Return to Fullscreen Lock
          </button>
        </div>
      )}

      <div className="mx-auto max-w-6xl">
        {/* Top Focus Bar */}
        <div className="flex flex-col gap-4 rounded-3xl border border-zinc-800 bg-zinc-950 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-red-600/60 bg-red-600/15 text-xs font-black tracking-widest text-red-500">
              Z4U
            </span>
            <div>
              <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-red-400">
                <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                Locked by Zidd4You
              </p>
              <h1 className="text-lg font-bold text-white sm:text-xl">{lessonTitle}</h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-xl border border-zinc-800 bg-[#09090B] px-3 py-2 text-xs font-semibold text-zinc-300">
              Violations: <strong className="text-red-400">{violations}</strong>
            </span>
            <span className="rounded-xl border border-zinc-800 bg-[#09090B] px-3 py-2 text-xs font-semibold text-zinc-300">
              Verified:{" "}
              <strong className="text-emerald-400">
                {completedMinutes} / {targetStudyMinutes} min
              </strong>
            </span>
            {!sessionActive && !isCompleted && (
              <button
                type="button"
                onClick={enterFullscreenLock}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-2xl bg-red-600 px-5 text-sm font-bold text-white hover:bg-red-500"
              >
                <Maximize2 className="h-4 w-4" aria-hidden="true" />
                Enter Fullscreen Lock
              </button>
            )}
          </div>
        </div>

        {/* GSAP Progress Bar */}
        <div className="mt-4 rounded-2xl border border-zinc-800 bg-zinc-950 p-4">
          <div className="flex items-center justify-between text-xs text-zinc-400">
            <span>{statusMessage}</span>
            <span>{pct}%</span>
          </div>
          <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-zinc-900">
            <div
              ref={progressBarRef}
              className={`h-full rounded-full ${isCompleted ? "bg-emerald-500" : "bg-red-600"}`}
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>

        {/* Main Learning Workspace */}
        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <div className="rounded-3xl border border-zinc-800 bg-zinc-950 p-4 lg:col-span-2">
            {youtubeId ? (
              <div className="aspect-video w-full overflow-hidden rounded-2xl bg-black">
                <iframe
                  title={youtubeResource?.title ?? "Lesson Video"}
                  src={`https://www.youtube-nocookie.com/embed/${youtubeId}?rel=0`}
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ) : (
              <div className="flex aspect-video items-center justify-center rounded-2xl border border-zinc-800 bg-[#09090B] p-6 text-center text-sm text-zinc-400">
                Use the curated documentation and repository resources on the right for this
                session.
              </div>
            )}

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setIsVideoPlaying((p) => !p)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-2xl border border-zinc-700 px-4 text-sm font-semibold text-zinc-200 hover:border-zinc-500"
              >
                {isVideoPlaying ? (
                  <>
                    <PauseCircle className="h-4 w-4 text-red-400" aria-hidden="true" />
                    Pause Playback Tracking
                  </>
                ) : (
                  <>
                    <PlayCircle className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                    Mark Video Actively Playing
                  </>
                )}
              </button>

              {isCompleted && (
                <Link
                  href="/dashboard/gate"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-2xl bg-emerald-600 px-5 text-sm font-bold text-white hover:bg-emerald-500"
                >
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  Proceed to 10-Min Homework Gate
                </Link>
              )}
            </div>
          </div>

          <aside className="space-y-4 rounded-3xl border border-zinc-800 bg-zinc-950 p-5">
            <h2 className="text-base font-bold text-white">Curated Learning Feed</h2>
            <ul className="space-y-3">
              {resources.map((res, idx) => (
                <li
                  key={`${res.url}-${idx}`}
                  className="rounded-2xl border border-zinc-800 bg-[#09090B] p-3.5"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-red-400">
                    {res.type} • {res.duration_min}m
                  </p>
                  <a
                    href={res.url}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-zinc-200 hover:text-white hover:underline"
                  >
                    {res.title}
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>

            <div className="rounded-2xl border border-emerald-600/30 bg-emerald-600/5 p-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                Daily 10-Min Homework Prompt
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-300">{homeworkPrompt}</p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
