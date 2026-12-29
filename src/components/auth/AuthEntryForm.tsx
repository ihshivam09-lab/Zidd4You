"use client";

import { ArrowRight, Lock } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { ZiddLogoMark } from "@/components/landing/ZiddLogoMark";

interface AuthEntryFormProps {
  mode: "login" | "signup";
}

export function AuthEntryForm({ mode }: AuthEntryFormProps) {
  const router = useRouter();
  const [fullName, setFullName] = useState("Shivam");
  const [email, setEmail] = useState("shivam@zidd4you.com");
  const [password, setPassword] = useState("••••••••");
  const [loading, setLoading] = useState(false);

  const isSignup = mode === "signup";

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    router.push(isSignup ? "/onboarding" : "/dashboard");
  }

  return (
    <div className="zidd-card mx-auto w-full max-w-md rounded-3xl p-6 sm:p-8">
      <div className="flex items-center gap-3">
        <ZiddLogoMark size={38} />
        <div>
          <h1 className="text-2xl font-black text-[#14151F]">
            {isSignup ? "Create Your Zidd4You Account" : "Sign In to Zidd4You"}
          </h1>
          <p className="text-xs text-[#5A5E72]">
            Zero-skip daily discipline starts here.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        {isSignup && (
          <div>
            <label htmlFor="fullName" className="block text-sm font-semibold text-[#14151F]">
              Full Name
            </label>
            <input
              id="fullName"
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="mt-1.5 min-h-[44px] w-full rounded-2xl border border-[#6D5DFB]/20 bg-[#F8F7FF] px-4 text-base text-[#14151F] outline-none focus:border-[#6D5DFB]"
            />
          </div>
        )}

        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-[#14151F]">
            Email Address
          </label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1.5 min-h-[44px] w-full rounded-2xl border border-[#6D5DFB]/20 bg-[#F8F7FF] px-4 text-base text-[#14151F] outline-none focus:border-[#6D5DFB]"
          />
        </div>

        <div>
          <label htmlFor="password" className="block text-sm font-semibold text-[#14151F]">
            Password
          </label>
          <input
            id="password"
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1.5 min-h-[44px] w-full rounded-2xl border border-[#6D5DFB]/20 bg-[#F8F7FF] px-4 text-base text-[#14151F] outline-none focus:border-[#6D5DFB]"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#6D5DFB] px-5 text-base font-bold text-white shadow-md shadow-[#6D5DFB]/25 transition hover:bg-[#5848E5] disabled:opacity-50"
        >
          <Lock className="h-4 w-4" aria-hidden="true" />
          {loading ? "Entering..." : isSignup ? "Free Sign Up" : "Sign In"}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-[#5A5E72]">
        {isSignup ? "Already have an account? " : "New to Zidd4You? "}
        <Link
          href={isSignup ? "/login" : "/signup"}
          className="font-bold text-[#6D5DFB] hover:underline"
        >
          {isSignup ? "Sign In" : "Free Sign Up"}
        </Link>
      </p>
    </div>
  );
}
