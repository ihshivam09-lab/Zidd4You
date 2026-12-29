"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ZiddLogoMark } from "@/components/landing/ZiddLogoMark";

const NAV_LINKS = [
  { href: "/pricing", label: "Pricing" },
  { href: "/contact", label: "Contact" },
  { href: "/login", label: "Sign In" },
];

const APP_SHELL_PREFIXES = ["/dashboard", "/roadmap", "/business", "/focus"];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  if (APP_SHELL_PREFIXES.some((prefix) => pathname.startsWith(prefix))) {
    return null;
  }

  return (
    <header
      className="sticky top-0 z-50 border-b backdrop-blur-md"
      style={{
        backgroundColor: "rgba(7, 23, 16, 0.9)",
        borderColor: "rgba(212, 175, 55, 0.16)",
      }}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6"
      >
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center gap-2.5 text-lg font-extrabold tracking-tight text-[#F8F7F4]"
        >
          <ZiddLogoMark size={32} />
          <span>
            Zidd<span className="text-[#D4AF37]">4</span>You
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#A3B8AE] transition-colors hover:text-[#F8F7F4]"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/signup"
            className="inline-flex min-h-[44px] items-center rounded-xl px-5 text-sm font-bold text-[#071710] transition hover:brightness-105"
            style={{
              background: "linear-gradient(135deg, #F3E5AB 0%, #D4AF37 100%)",
            }}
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
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#D4AF37]/25 text-[#F8F7F4] md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      {open && (
        <div
          className="border-t px-4 py-4 md:hidden"
          style={{
            backgroundColor: "#0A2218",
            borderColor: "rgba(212, 175, 55, 0.2)",
          }}
        >
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex min-h-[44px] items-center rounded-xl px-3 text-base font-medium text-[#F8F7F4] hover:bg-[#103827]"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/signup"
              onClick={() => setOpen(false)}
              className="mt-2 flex min-h-[44px] items-center justify-center rounded-xl px-4 text-base font-bold text-[#071710]"
              style={{
                background: "linear-gradient(135deg, #F3E5AB 0%, #D4AF37 100%)",
              }}
            >
              Start Commitment
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
