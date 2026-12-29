"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function LayoutFooter() {
  const pathname = usePathname();
  if (pathname === "/") {
    return null;
  }

  return (
    <footer
      className="border-t py-10 text-sm text-[#A3B8AE]"
      style={{
        backgroundColor: "#091E15",
        borderColor: "rgba(212, 175, 55, 0.16)",
      }}
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="font-bold text-[#F8F7F4]">
            Zidd<span className="text-[#D4AF37]">4</span>You (zidd4you.com)
          </p>
          <p className="mt-1 text-xs text-[#A3B8AE]">
            Strict digital EdTech &amp; SaaS client automation platform.
          </p>
        </div>
        <div className="flex flex-wrap gap-5">
          <Link href="/pricing" className="hover:text-[#F3E5AB]">
            Pricing
          </Link>
          <Link href="/privacy-policy" className="hover:text-[#F3E5AB]">
            Privacy Policy
          </Link>
          <Link href="/terms" className="hover:text-[#F3E5AB]">
            Terms
          </Link>
          <Link href="/refund-policy" className="hover:text-[#F3E5AB]">
            Refund Policy
          </Link>
          <Link href="/contact" className="hover:text-[#F3E5AB]">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}
