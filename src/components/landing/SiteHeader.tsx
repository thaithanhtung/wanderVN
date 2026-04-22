"use client";

import Link from "next/link";
import { useState } from "react";

const navLinks = [
  { href: "#diem-den", label: "Điểm đến" },
  { href: "#trai-nghiem", label: "Trải nghiệm" },
  { href: "#dat-lich", label: "Liên hệ" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="font-display text-lg font-semibold tracking-tight text-white sm:text-xl"
        >
          Wander<span className="text-teal-400">VN</span>
        </Link>

        <nav
          className="hidden items-center gap-8 text-sm font-medium text-slate-200 md:flex"
          aria-label="Chính"
        >
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition-colors hover:text-teal-300"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="#dat-lich"
            className="hidden rounded-full bg-teal-500 px-4 py-2 text-sm font-semibold text-slate-950 shadow-sm transition hover:bg-teal-400 sm:inline-flex"
          >
            Tư vấn miễn phí
          </Link>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-white md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">Mở menu</span>
            {open ? (
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-nav"
          className="border-t border-white/10 bg-slate-950 px-4 py-4 md:hidden"
        >
          <nav className="flex flex-col gap-3 text-base font-medium text-slate-100">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg px-2 py-2 hover:bg-white/5"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="#dat-lich"
              className="mt-2 rounded-full bg-teal-500 px-4 py-3 text-center text-sm font-semibold text-slate-950"
              onClick={() => setOpen(false)}
            >
              Tư vấn miễn phí
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
