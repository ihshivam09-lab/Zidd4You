"use client";

import {
  Award,
  Briefcase,
  LayoutDashboard,
  Lock,
  Map,
  RotateCcw,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { ReactNode } from "react";
import { ZiddLogoMark } from "@/components/landing/ZiddLogoMark";
import { getGuestHeaders } from "@/lib/guest-session";

interface AppShellProps {
  children: ReactNode;
  username?: string;
  hasPortfolio?: boolean;
}

export function AppShell({ children, username, hasPortfolio = false }: AppShellProps) {
  const pathname = usePathname();
  const router = useRouter();

  async function handleResetDemo() {
    await fetch("/api/demo/reset", { method: "POST", headers: getGuestHeaders() });
    router.push("/onboarding");
  }

  const navItems = [
    {
      href: "/dashboard",
      label: "Dashboard",
      icon: LayoutDashboard,
      locked: false,
    },
    {
      href: "/roadmap",
      label: "Roadmap",
      icon: Map,
      locked: false,
    },
    {
      href: hasPortfolio && username ? `/u/${username}` : "/roadmap",
      label: "Portfolio",
      icon: Award,
      locked: !hasPortfolio,
    },
    {
      href: "/business/crm",
      label: "Business Suite",
      icon: Briefcase,
      locked: !hasPortfolio,
    },
  ];

  return (
    <div className="flex min-h-screen bg-[#071710] text-[#F8F7F4]">
      {/* Desktop Sidebar */}
      <aside
        className="hidden w-64 shrink-0 flex-col justify-between border-r p-5 md:flex"
        style={{
          backgroundColor: "#0A2218",
          borderColor: "rgba(212, 175, 55, 0.16)",
        }}
      >
        <div>
          <Link
            href="/dashboard"
            className="flex min-h-[44px] items-center gap-2.5 text-lg font-extrabold tracking-tight text-[#F8F7F4]"
          >
            <ZiddLogoMark size={32} />
            <span>
              Zidd<span className="text-[#D4AF37]">4</span>You
            </span>
          </Link>

          <nav aria-label="App Sidebar" className="mt-8 space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active =
                pathname === item.href ||
                (item.href !== "/dashboard" && pathname.startsWith(item.href));

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`flex min-h-[44px] items-center justify-between rounded-2xl px-3.5 text-sm font-semibold transition ${
                    active
                      ? "bg-[#103827] text-[#F3E5AB] border border-[#D4AF37]/30"
                      : "text-[#A3B8AE] hover:bg-[#102E21] hover:text-[#F8F7F4]"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    {item.label}
                  </span>
                  {item.locked && (
                    <Lock className="h-3.5 w-3.5 text-[#D4AF37]/70" aria-label="Locked until certified" />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        <button
          type="button"
          onClick={handleResetDemo}
          className="flex min-h-[44px] items-center gap-2.5 rounded-2xl border border-[#D4AF37]/20 px-3.5 text-sm font-semibold text-[#A3B8AE] hover:bg-[#102E21] hover:text-[#F8F7F4]"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Reset Demo / Switch Track
        </button>
      </aside>

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col pb-20 md:pb-0">
        {/* Mobile Top Bar */}
        <header
          className="flex items-center justify-between border-b px-4 py-3 md:hidden"
          style={{
            backgroundColor: "#0A2218",
            borderColor: "rgba(212, 175, 55, 0.16)",
          }}
        >
          <Link href="/dashboard" className="flex items-center gap-2 text-base font-extrabold">
            <ZiddLogoMark size={28} />
            <span>
              Zidd<span className="text-[#D4AF37]">4</span>You
            </span>
          </Link>
          <button
            type="button"
            onClick={handleResetDemo}
            aria-label="Reset Demo / Switch Track"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#D4AF37]/20 text-[#A3B8AE]"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </header>

        <div className="flex-1 overflow-x-hidden">{children}</div>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="Mobile Bottom Navigation"
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t px-2 py-1.5 backdrop-blur-md md:hidden"
        style={{
          backgroundColor: "rgba(7, 23, 16, 0.95)",
          borderColor: "rgba(212, 175, 55, 0.2)",
        }}
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          const active =
            pathname === item.href ||
            (item.href !== "/dashboard" && pathname.startsWith(item.href));

          return (
            <Link
              key={item.label}
              href={item.href}
              className={`flex min-h-[44px] flex-col items-center justify-center gap-0.5 rounded-xl text-[11px] font-semibold ${
                active ? "text-[#D4AF37]" : "text-[#A3B8AE]"
              }`}
            >
              <span className="relative">
                <Icon className="h-4 w-4" aria-hidden="true" />
                {item.locked && (
                  <Lock className="absolute -right-2 -top-1 h-2.5 w-2.5 text-[#D4AF37]" />
                )}
              </span>
              <span className="truncate max-w-[72px]">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
