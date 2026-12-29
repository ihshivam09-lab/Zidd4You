"use client";

import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import gsap from "gsap";
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Clock,
  Code2,
  FileUp,
  Link2,
  Send,
  Type,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { AppShell } from "@/components/AppShell";
import { getFirebaseStorage } from "@/lib/firebase/client";
import { getGuestHeaders, getOrCreateGuestUserId } from "@/lib/guest-session";
import type { SubmissionType } from "@/types/database";

interface GateContext {
  dailyLogId: string;
  lessonId: string;
  lessonTitle: string;
  homeworkPrompt: string;
  completedMinutes: number;
  targetMinutes: number;
}

interface EvaluationResponse {
  ok: boolean;
  provider: string;
  score: number;
  feedback: {
    summary: string;
    strengths: string[];
    improvements: string[];
  };
  gate: {
    passed: boolean;
    nextDayIndex: number;
    newExtendedDays: number;
    newTotalDays: number;
    addedExtensionDay: boolean;
    isFinalDayCompleted: boolean;
  };
}

const SUBMISSION_TYPES: { id: SubmissionType; label: string; icon: typeof Code2 }[] = [
  { id: "code", label: "Code Snippet", icon: Code2 },
  { id: "link", label: "GitHub / Live URL", icon: Link2 },
  { id: "text", label: "Written Proof", icon: Type },
  { id: "file", label: "Screenshot / File", icon: FileUp },
];

export default function HomeworkGatePage() {
  const router = useRouter();
  const [ctx, setCtx] = useState<GateContext | null>(null);
  const [submissionType, setSubmissionType] = useState<SubmissionType>("code");
  const [content, setContent] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [secondsLeft, setSecondsLeft] = useState(600);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<EvaluationResponse | null>(null);

  const resultCardRef = useRef<HTMLDivElement>(null);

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
      setCtx({
        dailyLogId: json.todayLog.id,
        lessonId: json.lesson.id,
        lessonTitle: json.lesson.title,
        homeworkPrompt: json.lesson.homework_prompt,
        completedMinutes: json.todayLog.completed_study_minutes ?? 0,
        targetMinutes: json.todayLog.target_study_minutes ?? 60,
      });
    }
    void load();
  }, [router]);

  useEffect(() => {
    if (result) return;
    const timer = setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [result]);

  useEffect(() => {
    if (result && resultCardRef.current) {
      gsap.fromTo(
        resultCardRef.current,
        { opacity: 0, y: 18, scale: 0.98 },
        { opacity: 1, y: 0, scale: 1, duration: 0.45, ease: "power3.out" }
      );
    }
  }, [result]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!ctx) return;

    setError(null);
    setSubmitting(true);

    try {
      const guestUid = getOrCreateGuestUserId();
      let fileUrl: string | undefined;
      if (submissionType === "file" && selectedFile) {
        const storage = getFirebaseStorage();
        const storageRef = ref(
          storage,
          `homework/${guestUid}/${ctx.dailyLogId}/${Date.now()}_${selectedFile.name}`
        );
        await uploadBytes(storageRef, selectedFile);
        fileUrl = await getDownloadURL(storageRef);
      }

      const res = await fetch("/api/homework/evaluate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...getGuestHeaders(),
        },
        body: JSON.stringify({
          dailyLogId: ctx.dailyLogId,
          lessonId: ctx.lessonId,
          submissionType,
          content: content.trim() || undefined,
          fileUrl,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Evaluation failed");
        return;
      }

      setResult(data as EvaluationResponse);
    } catch (err) {
      setError((err as Error).message || "Submission failed");
    } finally {
      setSubmitting(false);
    }
  }

  if (!ctx) {
    return (
      <AppShell>
        <section className="mx-auto max-w-3xl px-4 py-16 text-center text-[#5A5E72]">
          Loading 10-minute Verification Gate...
        </section>
      </AppShell>
    );
  }

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");
  const studyLocked = ctx.completedMinutes < ctx.targetMinutes;

  return (
    <AppShell>
      <section className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <Link
          href="/dashboard"
          className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#5A5E72] hover:text-[#6D5DFB]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Dashboard
        </Link>

        <div className="zidd-card mt-4 rounded-3xl p-6 sm:p-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#6D5DFB]">
                50% Mastery Gate
              </p>
              <h1 className="mt-1 text-2xl font-black text-[#14151F]">{ctx.lessonTitle}</h1>
            </div>
            <div className="inline-flex min-h-[44px] items-center gap-2 rounded-2xl border border-[#6D5DFB]/15 bg-[#EFEDFF] px-4 text-sm font-bold text-[#6D5DFB]">
              <Clock className="h-4 w-4" aria-hidden="true" />
              {mins}:{secs}
            </div>
          </div>

          <p className="mt-4 rounded-2xl border border-[#6D5DFB]/12 bg-[#F8F7FF] p-4 text-sm leading-relaxed text-[#5A5E72]">
            {ctx.homeworkPrompt}
          </p>

          {studyLocked && (
            <div
              role="alert"
              className="mt-5 rounded-2xl border border-[#EF4444]/30 bg-red-50 p-4 text-sm text-[#EF4444]"
            >
              Focus Lock incomplete ({ctx.completedMinutes}/{ctx.targetMinutes} min). Complete your
              daily study session in{" "}
              <Link href={`/focus/${ctx.dailyLogId}`} className="font-bold underline">
                Focus Lock
              </Link>{" "}
              before submitting homework.
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="mt-5 rounded-2xl border border-[#EF4444]/30 bg-red-50 p-4 text-sm text-[#EF4444]"
            >
              {error}
            </div>
          )}

          {result ? (
            <div
              ref={resultCardRef}
              className={`mt-6 rounded-3xl border p-6 ${
                result.gate.passed
                  ? "border-[#10B981]/40 bg-emerald-50"
                  : "border-[#EF4444]/40 bg-red-50"
              }`}
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2.5">
                  {result.gate.passed ? (
                    <CheckCircle2 className="h-6 w-6 text-[#10B981]" aria-hidden="true" />
                  ) : (
                    <AlertTriangle className="h-6 w-6 text-[#EF4444]" aria-hidden="true" />
                  )}
                  <h2 className="text-lg font-black text-[#14151F]">
                    {result.gate.passed
                      ? "Mastery Gate Passed"
                      : "Below 50% — +1 Day Added & Lesson Re-Assigned"}
                  </h2>
                </div>
                <span
                  className={`text-2xl font-black ${
                    result.gate.passed ? "text-[#10B981]" : "text-[#EF4444]"
                  }`}
                >
                  {result.score}%
                </span>
              </div>

              <p className="mt-3 text-sm text-[#5A5E72]">{result.feedback.summary}</p>
              <p className="mt-2 text-xs text-[#5A5E72]">
                Evaluated by: <span className="font-semibold text-[#14151F]">{result.provider}</span> • Total
                Roadmap Duration: <span className="font-semibold text-[#14151F]">{result.gate.newTotalDays} days</span>
              </p>

              {result.feedback.strengths.length > 0 && (
                <div className="mt-4">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#10B981]">
                    Strengths
                  </h3>
                  <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-[#14151F]">
                    {result.feedback.strengths.map((s, i) => (
                      <li key={i}>{s}</li>
                    ))}
                  </ul>
                </div>
              )}

              {result.feedback.improvements.length > 0 && (
                <div className="mt-4">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#EF4444]">
                    Improvements Required
                  </h3>
                  <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-[#14151F]">
                    {result.feedback.improvements.map((imp, i) => (
                      <li key={i}>{imp}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/roadmap"
                  className="inline-flex min-h-[44px] items-center rounded-full bg-[#6D5DFB] px-5 text-sm font-bold text-white hover:bg-[#5848E5]"
                >
                  View Updated Roadmap
                </Link>
                {!result.gate.passed && (
                  <button
                    type="button"
                    onClick={() => setResult(null)}
                    className="inline-flex min-h-[44px] items-center rounded-full border border-[#EF4444] px-5 text-sm font-bold text-[#EF4444] hover:bg-red-100"
                  >
                    Retry Submission
                  </button>
                )}
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {SUBMISSION_TYPES.map((item) => {
                  const Icon = item.icon;
                  const active = submissionType === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSubmissionType(item.id)}
                      className={`flex min-h-[48px] items-center justify-center gap-2 rounded-2xl border px-3 text-xs font-semibold transition ${
                        active
                          ? "border-[#6D5DFB] bg-[#EFEDFF] text-[#6D5DFB]"
                          : "border-[#6D5DFB]/15 bg-[#F8F7FF] text-[#5A5E72] hover:border-[#6D5DFB]/40"
                      }`}
                    >
                      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>

              {submissionType === "file" && (
                <div>
                  <label htmlFor="hwFile" className="block text-sm font-semibold text-[#14151F]">
                    Upload Screenshot / Diagram / File (Inspected via Sarvam Vision)
                  </label>
                  <input
                    id="hwFile"
                    type="file"
                    accept="image/*,.pdf,.txt,.md"
                    onChange={(e) => setSelectedFile(e.target.files?.[0] ?? null)}
                    className="mt-2 block w-full rounded-2xl border border-[#6D5DFB]/20 bg-[#F8F7FF] p-3 text-base text-[#14151F]"
                  />
                </div>
              )}

              <div>
                <label htmlFor="hwContent" className="block text-sm font-semibold text-[#14151F]">
                  {submissionType === "link"
                    ? "GitHub / Live URL"
                    : submissionType === "file"
                      ? "Notes / Context (optional)"
                      : "Your Practical Submission"}
                </label>
                <textarea
                  id="hwContent"
                  rows={6}
                  required={submissionType !== "file"}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder={
                    submissionType === "link"
                      ? "https://github.com/username/project"
                      : "Paste your code, architecture notes, or practical explanation..."
                  }
                  className="mt-2 w-full rounded-2xl border border-[#6D5DFB]/20 bg-[#F8F7FF] p-4 text-base text-[#14151F] outline-none focus:border-[#6D5DFB]"
                />
              </div>

              <button
                type="submit"
                disabled={submitting || studyLocked}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#6D5DFB] px-6 text-base font-bold text-white shadow-lg shadow-[#6D5DFB]/25 transition hover:bg-[#5848E5] disabled:opacity-50"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                {submitting ? "AI Evaluating Submission..." : "Submit for 50% Mastery Gate"}
              </button>
            </form>
          )}
        </div>
      </section>
    </AppShell>
  );
}
