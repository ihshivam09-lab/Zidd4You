"use client";

import { onAuthStateChanged } from "firebase/auth";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { ZiddLogoMark } from "@/components/landing/ZiddLogoMark";
import { getFirebaseAuth } from "@/lib/firebase/client";

export default function EntryPortalPage() {
  const router = useRouter();

  useEffect(() => {
    try {
      const auth = getFirebaseAuth();
      const unsub = onAuthStateChanged(auth, async (user) => {
        if (!user) {
          router.replace("/signup");
          return;
        }
        try {
          const token = await user.getIdToken();
          const res = await fetch("/api/dashboard", {
            headers: { Authorization: `Bearer ${token}` },
          });
          const data = await res.json();
          if (data.needsOnboarding) {
            router.replace("/onboarding");
          } else {
            router.replace("/dashboard");
          }
        } catch {
          router.replace("/dashboard");
        }
      });
      return () => unsub();
    } catch {
      router.replace("/signup");
    }
  }, [router]);

  return (
    <section className="flex min-h-[80vh] flex-col items-center justify-center bg-[#071710] px-4 text-center text-[#F8F7F4]">
      <ZiddLogoMark size={48} />
      <h1 className="mt-5 text-2xl font-extrabold tracking-tight">
        Zidd<span className="text-[#D4AF37]">4</span>You
      </h1>
      <p className="mt-2 text-sm text-[#A3B8AE]">
        Verifying your discipline session...
      </p>
    </section>
  );
}
