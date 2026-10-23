"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Search, ShieldCheck, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { MAIN_NAV } from "@/lib/constants";
import { cn } from "@/lib/ui";

type Props = {
  collegeLogo: string;
  cellLogo: string;
  collegeName: string;
};

export function SiteHeader({ collegeLogo, cellLogo, collegeName }: Props) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="relative z-50">
      <div className="bg-navy-950 text-navy-100">
        <div className="mx-auto flex h-8 max-w-6xl items-center justify-between gap-3 px-4 text-[11px] sm:px-6 lg:px-8">
          <p className="truncate">
            Placeholder website for institutional review — approved content pending
          </p>
          <div className="flex shrink-0 items-center gap-4">
            <Link
              href="/search"
              className="inline-flex items-center gap-1 rounded px-1 py-0.5 hover:text-white"
            >
              <Search className="h-3 w-3" aria-hidden="true" />
              Search
            </Link>
            <Link
              href="/admin/login"
              className="inline-flex items-center gap-1 rounded px-1 py-0.5 hover:text-white"
            >
              <ShieldCheck className="h-3 w-3" aria-hidden="true" />
              Staff login
            </Link>
          </div>
        </div>
      </div>

      <div className="border-b border-line bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 py-3">
            <Logo
              src={collegeLogo}
              alt="College logo placeholder"
              width={360}
              height={88}
              className="h-10 w-auto sm:h-11"
              priority
            />

            <div className="hidden flex-col items-center text-center lg:flex">
              <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-teal-700">
                {collegeName}
              </span>
              <span className="font-display text-lg font-bold leading-tight text-navy-900">
                Incubation Cell
              </span>
            </div>

            <div className="flex items-center gap-2">
              <Logo
                src={cellLogo}
                alt="Incubation Cell logo placeholder"
                width={300}
                height={88}
                className="h-10 w-auto sm:h-11"
              />
              <button
                type="button"
                className="ml-1 inline-flex h-11 w-11 items-center justify-center rounded-lg border border-navy-200 text-navy-900 hover:bg-navy-50 lg:hidden"
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? "Close navigation menu" : "Open navigation menu"}
                onClick={() => setOpen((value) => !value)}
              >
                {open ? (
                  <X className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <Menu className="h-5 w-5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          <nav aria-label="Main navigation" className="hidden lg:block">
            <ul className="flex items-center gap-1 border-t border-line/70">
              {MAIN_NAV.map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "relative inline-flex items-center px-4 py-3 text-sm font-semibold transition-colors",
                        active
                          ? "text-navy-900"
                          : "text-navy-600 hover:text-navy-900",
                      )}
                    >
                      {item.label}
                      <span
                        aria-hidden="true"
                        className={cn(
                          "absolute inset-x-3 bottom-0 h-0.5 rounded-full",
                          active ? "bg-teal-600" : "bg-transparent",
                        )}
                      />
                    </Link>
                  </li>
                );
              })}
              <li className="ml-auto">
                <Link
                  href="/search"
                  className="inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-semibold text-navy-700 hover:bg-navy-50 hover:text-navy-900"
                >
                  <Search className="h-4 w-4" aria-hidden="true" />
                  Search
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>

      {open && (
        <div
          id="mobile-menu"
          className="absolute inset-x-0 top-full border-b border-line bg-white shadow-lg lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="mx-auto max-w-6xl px-4 py-4 sm:px-6">
            <ul className="space-y-1">
              {MAIN_NAV.map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex items-center justify-between rounded-lg px-3 py-2.5 text-base font-semibold",
                        active
                          ? "bg-navy-50 text-navy-900"
                          : "text-navy-700 hover:bg-navy-50",
                      )}
                    >
                      {item.label}
                      {active && (
                        <span className="h-2 w-2 rounded-full bg-teal-600" aria-hidden="true" />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className="mt-3 grid grid-cols-2 gap-2 border-t border-line pt-3">
              <Link
                href="/search"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-navy-200 px-3 py-2.5 text-sm font-semibold text-navy-900"
              >
                <Search className="h-4 w-4" aria-hidden="true" />
                Search
              </Link>
              <Link
                href="/admin/login"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-navy-200 px-3 py-2.5 text-sm font-semibold text-navy-900"
              >
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                Staff
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
