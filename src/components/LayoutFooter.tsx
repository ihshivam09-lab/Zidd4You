"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function LayoutFooter() {
  const pathname = usePathname();
  if (pathname === "/") {
    return null;
  }

  return (
    <footer className="border-t border-[#6D5DFB]/10 bg-white/80 py-10 text-sm text-[#5A5E72]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="font-bold text-[#14151F]">Zidd4You (zidd4you.com)</p>
          <p className="mt-1 text-xs text-[#5A5E72]">
            Strict digital EdTech &amp; SaaS client automation platform.
          </p>
        </div>
        <div className="flex flex-wrap gap-5">
          <Link href="/pricing" className="hover:text-[#6D5DFB]">
            Pricing
          </Link>
          <Link href="/privacy-policy" className="hover:text-[#6D5DFB]">
            Privacy Policy
          </Link>
          <Link href="/terms" className="hover:text-[#6D5DFB]">
            Terms
          </Link>
          <Link href="/refund-policy" className="hover:text-[#6D5DFB]">
            Refund Policy
          </Link>
          <Link href="/contact" className="hover:text-[#6D5DFB]">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}
