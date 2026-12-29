"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { ZiddLogoMark } from "@/components/landing/ZiddLogoMark";
import { getGuestHeaders } from "@/lib/guest-session";

export default function EntryPortalPage() {
  const router = useRouter();

  useEffect(() => {
    let active = true;
    async function boot() {
      try {
        const res = await fetch("/api/dashboard", {
          headers: getGuestHeaders(),
        });
        const data = await res.json();
        if (!active) return;
        if (res.ok && !data.needsOnboarding) {
          router.replace("/dashboard");
        } else {
          router.replace("/onboarding");
        }
      } catch {
        if (active) router.replace("/onboarding");
      }
    }
    void boot();
    return () => {
      active = false;
    };
  }, [router]);

  return (
    <section className="flex min-h-[80vh] flex-col items-center justify-center bg-[#071710] px-4 text-center text-[#F8F7F4]">
      <ZiddLogoMark size={48} />
      <h1 className="mt-5 text-2xl font-extrabold tracking-tight">
        Zidd<span className="text-[#D4AF37]">4</span>You
      </h1>
      <p className="mt-2 text-sm text-[#A3B8AE]">
        Opening your discipline workspace...
      </p>
    </section>
  );
}
