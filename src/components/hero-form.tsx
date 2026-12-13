"use client";

import { useRouter } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";

type HeroMode = "qa" | "summary";

const SAMPLE_VIDEO_URL = "https://www.youtube.com/watch?v=dQw4w9WgXcQ";

const MODES: { id: HeroMode; label: string; placeholder: string }[] = [
  {
    id: "qa",
    label: "Video Q&A",
    placeholder: "https://youtube.com/watch?v=...",
  },
  {
    id: "summary",
    label: "Summarize",
    placeholder: "Paste a lecture or podcast URL to summarize...",
  },
];

export function HeroForm() {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [mode, setMode] = useState<HeroMode>("qa");
  const [url, setUrl] = useState("");

  const activeMode = MODES.find((m) => m.id === mode) ?? MODES[0];

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = url.trim();
    if (!trimmed) return;
    router.push(`/chat?url=${encodeURIComponent(trimmed)}&mode=${mode}`);
  }

  function handleTrySample() {
    setUrl(SAMPLE_VIDEO_URL);
    inputRef.current?.focus();
  }

  return (
    <div className="flex w-full max-w-[540px] flex-col items-center">
      {/* Segmented toggle pill */}
      <div
        role="radiogroup"
        aria-label="Analysis mode"
        className="relative inline-grid grid-cols-2 items-center rounded-full bg-[#0b1220]/45 p-1 backdrop-blur-md"
      >
        {/* Sliding white active segment */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-full bg-white shadow-sm transition-transform duration-200 ease-out motion-reduce:transition-none ${
            mode === "summary" ? "translate-x-full" : "translate-x-0"
          }`}
        />

        <button
          type="button"
          role="radio"
          aria-checked={mode === "qa"}
          onClick={() => setMode("qa")}
          className={`relative z-10 inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium transition-colors sm:text-[13px] ${
            mode === "qa"
              ? "text-[#0b1220]"
              : "text-white/90 hover:text-white"
          }`}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="2" y="4" width="20" height="16" rx="3" />
            <path d="m10 9 5 3-5 3V9z" />
          </svg>
          Video Q&amp;A
        </button>

        <button
          type="button"
          role="radio"
          aria-checked={mode === "summary"}
          onClick={() => setMode("summary")}
          className={`relative z-10 inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium transition-colors sm:text-[13px] ${
            mode === "summary"
              ? "text-[#0b1220]"
              : "text-white/90 hover:text-white"
          }`}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M4 6h16" />
            <path d="M4 12h12" />
            <path d="M4 18h8" />
          </svg>
          Summarize
        </button>
      </div>

      {/* Pill URL input with embedded circular submit button */}
      <form
        onSubmit={handleSubmit}
        className="mt-4 flex h-14 w-full items-center gap-2 rounded-full bg-white p-2 pl-6 shadow-[0_18px_46px_-14px_rgba(8,36,96,0.32)] transition-shadow focus-within:shadow-[0_20px_50px_-12px_rgba(8,36,96,0.42)] sm:h-[60px]"
      >
        <input
          ref={inputRef}
          type="url"
          required
          value={url}
          onChange={(event) => setUrl(event.target.value)}
          placeholder={activeMode.placeholder}
          aria-label="YouTube video URL"
          className="min-w-0 flex-1 bg-transparent text-sm text-[#0b1220] outline-none placeholder:text-slate-400 sm:text-[15px]"
        />
        <button
          type="submit"
          aria-label={
            mode === "qa" ? "Analyze YouTube video" : "Summarize YouTube video"
          }
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#1652eb] text-white transition-all hover:-translate-y-0.5 hover:bg-[#1144c9] active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1652eb] sm:h-11 sm:w-11"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 19V5" />
            <path d="m5 12 7-7 7 7" />
          </svg>
        </button>
      </form>

      {/* Helper link with leading icon */}
      <button
        type="button"
        onClick={handleTrySample}
        className="mt-4 inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-xs font-medium text-white/95 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-[13px]"
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M9 14 4 9l5-5" />
          <path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11" />
        </svg>
        Try with a sample YouTube video!
      </button>
    </div>
  );
}
