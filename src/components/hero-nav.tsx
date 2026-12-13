"use client";

import Link from "next/link";
import { useState } from "react";

const NAV_LINKS = [
  { label: "Product", href: "#product" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Use cases", href: "#use-cases" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

function LogoMark() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" fill="#0b1220" />
      <path d="M10 8.5v7l6-3.5-6-3.5z" fill="#ffffff" />
    </svg>
  );
}

export function HeroNav() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      className="hero-enter absolute inset-x-0 top-0 z-20"
      style={
        {
          "--d": "0ms",
          "--dur": "400ms",
          "--rise": "0px",
        } as React.CSSProperties
      }
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-[1200px] items-center justify-between px-5 py-5 sm:px-8"
      >
        {/* Left: Brand + center-left nav links */}
        <div className="flex items-center gap-10">
          <Link
            href="/"
            className="flex items-center gap-2 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1652eb]"
          >
            <LogoMark />
            <span className="text-[15px] font-bold tracking-[0.04em] text-[#0b1220]">
              Q-TUBE
            </span>
          </Link>

          <ul className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="text-[13px] font-medium text-[#0b1220]/75 transition-colors hover:text-[#0b1220] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1652eb]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Right: Ghost white pill + Primary blue pill */}
        <div className="hidden items-center gap-2.5 sm:flex">
          <Link
            href="/chat"
            className="rounded-full bg-white/95 px-4 py-2 text-[13px] font-medium text-[#0b1220] shadow-[0_2px_10px_rgba(11,18,32,0.06)] transition-all hover:-translate-y-0.5 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1652eb]"
          >
            Watch demo
          </Link>
          <Link
            href="/chat"
            className="rounded-full bg-[#1652eb] px-4 py-2 text-[13px] font-semibold text-white shadow-[0_6px_18px_-4px_rgba(22,82,235,0.45)] transition-all hover:-translate-y-0.5 hover:bg-[#1144c9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1652eb]"
          >
            Start for free
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-white/85 text-[#0b1220] shadow-sm backdrop-blur-sm transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1652eb] lg:hidden"
        >
          {mobileOpen ? (
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          ) : (
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M4 7h16" />
              <path d="M4 12h16" />
              <path d="M4 17h16" />
            </svg>
          )}
        </button>
      </nav>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="mx-5 rounded-2xl border border-slate-200/80 bg-white/95 p-4 shadow-xl backdrop-blur-md sm:mx-8 lg:hidden">
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-xl px-3 py-2 text-sm font-medium text-[#0b1220]/80 transition-colors hover:bg-slate-100 hover:text-[#0b1220]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex flex-col gap-2 border-t border-slate-100 pt-3 sm:hidden">
            <Link
              href="/chat"
              onClick={() => setMobileOpen(false)}
              className="rounded-full border border-slate-200 bg-white px-4 py-2 text-center text-sm font-medium text-[#0b1220]"
            >
              Watch demo
            </Link>
            <Link
              href="/chat"
              onClick={() => setMobileOpen(false)}
              className="rounded-full bg-[#1652eb] px-4 py-2 text-center text-sm font-semibold text-white"
            >
              Start for free
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
