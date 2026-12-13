"use client";

import { useState } from "react";

export function ChatFab() {
  const [open, setOpen] = useState(false);

  return (
    <div className="hero-enter fixed bottom-6 right-6 z-50" style={{ "--d": "800ms" } as React.CSSProperties}>
      {open && (
        <div className="mb-3 w-64 rounded-2xl border border-slate-200 bg-white p-4 shadow-xl">
          <p className="text-sm font-semibold text-[#0b1220]">Need a hand?</p>
          <p className="mt-1 text-sm leading-5 text-slate-500">
            Our support chat is coming soon. For now, reach us at{" "}
            <a href="mailto:support@q-tube.app" className="font-medium text-[#2f7cf6] hover:underline">
              support@q-tube.app
            </a>
            .
          </p>
        </div>
      )}
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? "Close support chat" : "Open support chat"}
        aria-expanded={open}
        className="flex h-13 w-13 items-center justify-center rounded-full bg-[#1652eb] text-white shadow-[0_10px_25px_-5px_rgba(22,82,235,0.45)] transition-transform hover:scale-105 hover:bg-[#1144c9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1652eb]"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      </button>
    </div>
  );
}
