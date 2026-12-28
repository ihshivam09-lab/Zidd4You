"use client";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  updateProfile,
} from "firebase/auth";
import { ArrowRight, Lock } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { getFirebaseAuth, googleAuthProvider } from "@/lib/firebase/client";

interface AuthFormProps {
  mode: "login" | "signup";
}

export function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const isSignup = mode === "signup";

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const auth = getFirebaseAuth();
      if (isSignup) {
        const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
        if (fullName.trim()) {
          await updateProfile(cred.user, { displayName: fullName.trim() });
        }
        router.push("/onboarding");
      } else {
        await signInWithEmailAndPassword(auth, email.trim(), password);
        router.push("/onboarding");
      }
    } catch (err) {
      setError((err as Error).message || "Authentication failed");
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogleAuth() {
    setError(null);
    setLoading(true);
    try {
      const auth = getFirebaseAuth();
      await signInWithPopup(auth, googleAuthProvider);
      router.push("/onboarding");
    } catch (err) {
      setError((err as Error).message || "Google sign-in failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto w-full max-w-md rounded-3xl border border-zinc-800 bg-zinc-950 p-6 sm:p-8">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-red-600/60 bg-red-600/15 text-xs font-black tracking-widest text-red-500">
          Z4U
        </span>
        <div>
          <h1 className="text-2xl font-black text-white">
            {isSignup ? "Create Your Commitment" : "Sign In to Zidd4You"}
          </h1>
          <p className="text-xs text-zinc-400">
            Zero-skip daily discipline starts here.
          </p>
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="mt-5 rounded-2xl border border-red-600/50 bg-red-600/10 px-4 py-3 text-sm text-red-300"
        >
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        {isSignup && (
          <div>
            <label htmlFor="fullName" className="block text-sm font-medium text-zinc-300">
              Full Name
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
        )}

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-zinc-300">
            Email Address
          </label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@zidd4you.com"
            className="mt-1.5 min-h-[44px] w-full rounded-2xl border border-zinc-800 bg-[#09090B] px-4 text-base text-white outline-none focus:border-red-600"
          />
        </div>

        <div>
          <label htmlFor="password" className="block text-sm font-medium text-zinc-300">
            Password
          </label>
          <input
            id="password"
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="mt-1.5 min-h-[44px] w-full rounded-2xl border border-zinc-800 bg-[#09090B] px-4 text-base text-white outline-none focus:border-red-600"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl bg-red-600 px-5 text-base font-semibold text-white transition hover:bg-red-500 disabled:opacity-50"
        >
          <Lock className="h-4 w-4" aria-hidden="true" />
          {loading ? "Authenticating..." : isSignup ? "Create Account" : "Sign In"}
        </button>
      </form>

      <div className="my-5 flex items-center gap-3 text-xs text-zinc-500">
        <span className="h-px flex-1 bg-zinc-800" />
        <span>OR</span>
        <span className="h-px flex-1 bg-zinc-800" />
      </div>

      <button
        type="button"
        disabled={loading}
        onClick={handleGoogleAuth}
        className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl border border-zinc-700 bg-zinc-900/60 px-5 text-base font-semibold text-zinc-100 transition hover:border-zinc-500 disabled:opacity-50"
      >
        Continue with Google
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </button>

      <p className="mt-6 text-center text-sm text-zinc-400">
        {isSignup ? "Already committed? " : "New to Zidd4You? "}
        <Link
          href={isSignup ? "/login" : "/signup"}
          className="font-semibold text-red-400 hover:underline"
        >
          {isSignup ? "Sign In" : "Create Account"}
        </Link>
      </p>
    </div>
  );
}
