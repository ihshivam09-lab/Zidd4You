"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { ZiddLogoMark } from "./ZiddLogoMark";

const LINKS = [
  { href: "#how-it-works", label: "How It Works" },
  { href: "#focus-lock", label: "Focus Lock" },
  { href: "#mastery-gate", label: "Mastery Gate" },
  { href: "#business", label: "For Business" },
];

export function ZiddNavbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-3 sm:px-6">
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 py-2.5 backdrop-blur-md"
        style={{
          backgroundColor: "rgba(7, 23, 16, 0.72)",
          border: "1px solid rgba(212, 175, 55, 0.2)",
        }}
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

        <div className="hidden items-center gap-6 md:flex">
          {LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#A3B8AE] transition-colors hover:text-[#F8F7F4]"
            >
              {item.label}
            </a>
          ))}
          <Link
            href="/signup"
            className="inline-flex min-h-[44px] items-center rounded-xl px-5 text-sm font-bold text-[#071710] transition hover:brightness-105"
            style={{
              background: "linear-gradient(135deg, #F3E5AB 0%, #D4AF37 100%)",
            }}
          >
            Start Free
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((p) => !p)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#D4AF37]/25 text-[#F8F7F4] md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div
          className="mx-auto mt-2 max-w-6xl rounded-2xl p-4 md:hidden"
          style={{
            backgroundColor: "#0A2218",
            border: "1px solid rgba(212, 175, 55, 0.25)",
          }}
        >
          <div className="flex flex-col gap-1">
            {LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex min-h-[44px] items-center rounded-xl px-3 text-base font-medium text-[#F8F7F4] hover:bg-[#103827]"
              >
                {item.label}
              </a>
            ))}
            <Link
              href="/signup"
              onClick={() => setOpen(false)}
              className="mt-2 flex min-h-[44px] items-center justify-center rounded-xl text-base font-bold text-[#071710]"
              style={{
                background: "linear-gradient(135deg, #F3E5AB 0%, #D4AF37 100%)",
              }}
            >
              Start Free
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
