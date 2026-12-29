"use client";

import {
  Award,
  Briefcase,
  LayoutDashboard,
  Lock,
  Map,
  SlidersHorizontal,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { ZiddLogoMark } from "@/components/landing/ZiddLogoMark";

interface AppShellProps {
  children: ReactNode;
  username?: string;
  hasPortfolio?: boolean;
}

export function AppShell({ children, username = "shivam", hasPortfolio = false }: AppShellProps) {
  const pathname = usePathname();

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
      href: `/u/${username}`,
      label: "Portfolio",
      icon: Award,
      locked: !hasPortfolio,
    },
    {
      href: "/business/crm",
      label: "Business",
      icon: Briefcase,
      locked: !hasPortfolio,
    },
  ];

  return (
    <div className="flex min-h-screen bg-[#F8F7FF] text-[#14151F]">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col justify-between border-r border-[#6D5DFB]/12 bg-white p-5 md:flex">
        <div>
          <Link
            href="/"
            className="flex min-h-[44px] items-center gap-2.5 text-lg font-extrabold tracking-tight text-[#14151F]"
          >
            <ZiddLogoMark size={32} />
            <span>Zidd4You</span>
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
                  className={`flex min-h-[44px] items-center justify-between rounded-2xl px-3.5 text-sm font-semibold transition-all duration-200 ${
                    active
                      ? "bg-[#EFEDFF] text-[#6D5DFB]"
                      : "text-[#5A5E72] hover:bg-[#F8F7FF] hover:text-[#14151F]"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    {item.label}
                  </span>
                  {item.locked && (
                    <Lock className="h-3.5 w-3.5 text-[#5A5E72]/70" aria-label="Locked until certified" />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        <Link
          href="/onboarding"
          className="flex min-h-[44px] items-center gap-2.5 rounded-2xl border border-[#6D5DFB]/15 bg-[#F8F7FF] px-3.5 text-sm font-semibold text-[#5A5E72] transition hover:border-[#6D5DFB]/35 hover:text-[#14151F]"
        >
          <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
          Switch Track
        </Link>
      </aside>

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col pb-20 md:pb-0">
        {/* Mobile Top Bar */}
        <header className="flex items-center justify-between border-b border-[#6D5DFB]/12 bg-white/90 px-4 py-3 backdrop-blur-md md:hidden">
          <Link href="/" className="flex items-center gap-2 text-base font-extrabold text-[#14151F]">
            <ZiddLogoMark size={28} />
            <span>Zidd4You</span>
          </Link>
          <Link
            href="/onboarding"
            aria-label="Switch Track"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#6D5DFB]/15 bg-[#F8F7FF] text-[#5A5E72]"
          >
            <SlidersHorizontal className="h-4 w-4" />
          </Link>
        </header>

        <main className="flex-1 overflow-x-hidden">{children}</main>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="Mobile Bottom Navigation"
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t border-[#6D5DFB]/12 bg-white/95 px-2 py-1.5 backdrop-blur-md md:hidden"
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
              className={`flex min-h-[44px] flex-col items-center justify-center gap-0.5 rounded-xl text-[11px] font-semibold transition-colors ${
                active ? "text-[#6D5DFB]" : "text-[#5A5E72]"
              }`}
            >
              <span className="relative">
                <Icon className="h-4 w-4" aria-hidden="true" />
                {item.locked && (
                  <Lock className="absolute -right-2 -top-1 h-2.5 w-2.5 text-[#5A5E72]" />
                )}
              </span>
              <span className="max-w-[72px] truncate">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
