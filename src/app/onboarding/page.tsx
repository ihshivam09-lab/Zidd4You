"use client";

import { onAuthStateChanged } from "firebase/auth";
import { CheckCircle2, Flame, ShieldAlert } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { getFirebaseAuth } from "@/lib/firebase/client";
import { SKILL_CATALOG } from "@/lib/roadmap-generator";
import type { ProficiencyLevel } from "@/types/database";

const LEVELS: { id: ProficiencyLevel; label: string; days: number; desc: string }[] = [
  { id: "beginner", label: "Beginner", days: 180, desc: "6-Month Structured Foundation" },
  { id: "intermediate", label: "Intermediate", days: 90, desc: "3-Month Applied Mastery" },
  { id: "master", label: "Master", days: 30, desc: "30-Day Deep-Mastery Sprint" },
];

export default function OnboardingPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [fullName, setFullName] = useState("");
  const [skillSlug, setSkillSlug] = useState(SKILL_CATALOG[0]!.slug);
  const [level, setLevel] = useState<ProficiencyLevel>("beginner");
  const [timezone, setTimezone] = useState("UTC");
  const [pledged, setPledged] = useState(false);
  const [authReady, setAuthReady] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      setTimezone(Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC");
    } catch {
      setTimezone("UTC");
    }

    try {
      const auth = getFirebaseAuth();
      const unsub = onAuthStateChanged(auth, (user) => {
        if (!user) {
          router.replace("/signup");
          return;
        }
        if (user.displayName && !fullName) {
          setFullName(user.displayName);
        }
        setAuthReady(true);
      });
      return () => unsub();
    } catch {
      setAuthReady(true);
    }
  }, [router, fullName]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!pledged) {
      setError("You must accept the Zero-Skip & Stacked Penalty commitment.");
      return;
    }

    setError(null);
    setSubmitting(true);
    try {
      const auth = getFirebaseAuth();
      const user = auth.currentUser;
      if (!user) {
        router.replace("/signup");
        return;
      }

      const idToken = await user.getIdToken();
      const res = await fetch("/api/onboarding", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${idToken}`,
        },
        body: JSON.stringify({
          username: username.trim().toLowerCase(),
          fullName: fullName.trim(),
          skillSlug,
          level,
          timezone,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Onboarding failed");
        return;
      }

      router.push(`/focus/${data.dailyLogId}`);
    } catch (err) {
      setError((err as Error).message || "Failed to create roadmap");
    } finally {
      setSubmitting(false);
    }
  }

  if (!authReady) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-16 text-center text-zinc-400">
        Verifying session...
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <div className="rounded-3xl border border-zinc-800 bg-zinc-950 p-6 sm:p-10">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-red-600/60 bg-red-600/15 text-xs font-black tracking-widest text-red-500">
            Z4U
          </span>
          <div>
            <h1 className="text-2xl font-black text-white sm:text-3xl">
              Lock In Your Skill Roadmap
            </h1>
            <p className="text-sm text-zinc-400">
              Minimum 1 hour/day Focus Lock + 10-minute AI Mastery Gate.
            </p>
          </div>
        </div>

        {error && (
          <div
            role="alert"
            className="mt-6 rounded-2xl border border-red-600/50 bg-red-600/10 px-4 py-3 text-sm text-red-300"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-8 space-y-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="fullName" className="block text-sm font-medium text-zinc-300">
                Full Name (Certificate Name)
              </label>
              <input
                id="fullName"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Shivam Kumar"
                className="mt-1.5 min-h-[44px] w-full rounded-2xl border border-zinc-800 bg-[#09090B] px-4 text-base text-white outline-none focus:border-red-600"
              />
            </div>

            <div>
              <label htmlFor="username" className="block text-sm font-medium text-zinc-300">
                Public Portfolio Handle
              </label>
              <input
                id="username"
                type="text"
                required
                pattern="^[a-z0-9_-]{3,30}$"
                value={username}
                onChange={(e) => setUsername(e.target.value.toLowerCase())}
                placeholder="shivam_dev"
                className="mt-1.5 min-h-[44px] w-full rounded-2xl border border-zinc-800 bg-[#09090B] px-4 text-base text-white outline-none focus:border-red-600"
              />
            </div>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-400">
              1. Select Target Skill
            </h2>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {SKILL_CATALOG.map((skill) => {
                const selected = skill.slug === skillSlug;
                return (
                  <button
                    key={skill.slug}
                    type="button"
                    onClick={() => setSkillSlug(skill.slug)}
                    className={`min-h-[72px] rounded-2xl border p-4 text-left transition ${
                      selected
                        ? "border-red-600 bg-red-600/10"
                        : "border-zinc-800 bg-[#09090B] hover:border-zinc-700"
                    }`}
                  >
                    <p className="font-bold text-white">{skill.title}</p>
                    <p className="mt-1 text-xs text-zinc-400">{skill.tagline}</p>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-400">
              2. Select Proficiency Track
            </h2>
            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              {LEVELS.map((item) => {
                const selected = item.id === level;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setLevel(item.id)}
                    className={`min-h-[84px] rounded-2xl border p-4 text-left transition ${
                      selected
                        ? "border-emerald-500 bg-emerald-500/10"
                        : "border-zinc-800 bg-[#09090B] hover:border-zinc-700"
                    }`}
                  >
                    <p className="text-base font-bold text-white">{item.label}</p>
                    <p className="mt-0.5 text-sm font-semibold text-emerald-400">
                      {item.days} Days
                    </p>
                    <p className="mt-1 text-xs text-zinc-400">{item.desc}</p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border border-red-600/30 bg-red-600/5 p-4">
            <label className="flex cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                checked={pledged}
                onChange={(e) => setPledged(e.target.checked)}
                className="mt-1 h-5 w-5 accent-red-600"
              />
              <span className="text-sm leading-relaxed text-zinc-300">
                <strong className="inline-flex items-center gap-1.5 text-red-400">
                  <ShieldAlert className="h-4 w-4" aria-hidden="true" />
                  Zero-Skip &amp; Penalty Pledge:
                </strong>{" "}
                I commit to at least 1 hour/day in Focus Lock. Missed hours stack 1:1 onto tomorrow,
                and scoring below 50% on homework adds +1 day to my roadmap. (Timezone:{" "}
                <code className="text-zinc-200">{timezone}</code>)
              </span>
            </label>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-red-600 px-6 text-base font-bold text-white transition hover:bg-red-500 disabled:opacity-50"
          >
            {submitting ? (
              "Generating Roadmap..."
            ) : (
              <>
                <Flame className="h-5 w-5" aria-hidden="true" />
                Lock In Roadmap &amp; Start Day 1
                <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
              </>
            )}
          </button>
        </form>
      </div>
    </section>
  );
}
