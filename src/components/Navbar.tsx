"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ZiddLogoMark } from "@/components/landing/ZiddLogoMark";

const NAV_LINKS = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/roadmap", label: "Roadmap" },
  { href: "/business/crm", label: "Business" },
  { href: "/pricing", label: "Pricing" },
  { href: "/contact", label: "Contact" },
  { href: "/login", label: "Sign In" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // The landing page renders its own Quiet-Luxury ZiddHero navigation bar.
  if (pathname === "/") {
    return null;
  }

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800/80 bg-[#09090B]/90 backdrop-blur-md">
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6"
      >
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center gap-2.5 text-lg font-bold tracking-tight text-white"
        >
          <ZiddLogoMark size={32} />
          <span>Zidd4You</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="inline-flex min-h-[44px] items-center text-sm font-medium text-zinc-300 transition-colors hover:text-white"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/onboarding"
            className="inline-flex min-h-[44px] items-center rounded-2xl bg-red-600 px-5 text-sm font-semibold text-white transition hover:bg-red-500"
          >
            Start Commitment
          </Link>
        </div>

        {/* Mobile Hamburger (>= 44x44px touch target) */}
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-800 text-zinc-200 md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      {open && (
        <div className="border-t border-zinc-800 bg-[#09090B] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex min-h-[44px] items-center rounded-xl px-3 text-base font-medium text-zinc-200 hover:bg-zinc-900"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/onboarding"
              onClick={() => setOpen(false)}
              className="mt-2 flex min-h-[44px] items-center justify-center rounded-2xl bg-red-600 px-4 text-base font-semibold text-white"
            >
              Start Commitment
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
