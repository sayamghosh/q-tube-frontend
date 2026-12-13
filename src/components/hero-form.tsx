"use client";

import { useRouter } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";

type HeroMode = "qa" | "summary";

const SAMPLE_VIDEO_URL = "https://www.youtube.com/watch?v=dQw4w9WgXcQ";

const MODES: { id: HeroMode; label: string; placeholder: string }[] = [
  {
    id: "qa",
    label: "Video Q&A",
    placeholder: "https://youtube.com/watch?v=…",
  },
  {
    id: "summary",
    label: "Summarize",
    placeholder: "Paste a lecture or podcast URL to summarize…",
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
        className="hero-enter relative inline-grid grid-cols-2 items-center rounded-full bg-[#0b1220]/45 p-1 backdrop-blur-md"
        style={
          {
            "--d": "980ms",
            "--dur": "540ms",
            "--rise": "10px",
          } as React.CSSProperties
        }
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
          className={`text-trim relative z-10 inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-4 py-2 text-xs font-medium transition-colors sm:text-[0.8125rem] ${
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
          className={`text-trim relative z-10 inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-4 py-2 text-xs font-medium transition-colors sm:text-[0.8125rem] ${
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

      {/* Prompt-style white URL input box with perimeter trace + blur reveal */}
      <div className="relative mt-4 w-full">
        {/* Dual-streak perimeter border trace (MindCloud reference) */}
        <div
          aria-hidden="true"
          className="prompt-trace-wrap pointer-events-none absolute inset-0 rounded-[22px] border border-white/20 p-[1.5px]"
          style={{
            WebkitMask:
              "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
            WebkitMaskComposite: "xor",
            maskComposite: "exclude",
          }}
        >
          <div className="prompt-trace-spinner absolute -inset-[140%]" />
        </div>

        <form
          onSubmit={handleSubmit}
          className="prompt-box-reveal relative flex w-full flex-col rounded-[22px] bg-white px-5 pt-4 pb-3 shadow-[0_0_36px_rgba(255,255,255,0.22),0_20px_50px_-14px_rgba(8,36,96,0.32)] transition-shadow focus-within:shadow-[0_0_40px_rgba(255,255,255,0.28),0_24px_56px_-12px_rgba(8,36,96,0.42)]"
        >
        <input
          ref={inputRef}
          type="url"
          required
          value={url}
          onChange={(event) => setUrl(event.target.value)}
          placeholder={activeMode.placeholder}
          aria-label="YouTube video URL"
          className="w-full bg-transparent pb-3 text-base text-[#0b1220] outline-none placeholder:text-slate-400 sm:text-[0.9375rem]"
        />

        <div className="flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={handleTrySample}
            title="Fill sample YouTube URL"
            aria-label="Fill sample YouTube URL"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1652eb]"
          >
            <svg
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
              <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
            </svg>
          </button>

          <Button
            type="submit"
            size="icon-round"
            aria-label={
              mode === "qa" ? "Analyze YouTube video" : "Summarize YouTube video"
            }
          >
            <svg
              width="17"
              height="17"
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
          </Button>
        </div>
        </form>
      </div>

      {/* Helper link with leading icon */}
      <div
        className="hero-enter mt-3"
        style={
          {
            "--d": "1860ms",
            "--dur": "500ms",
            "--rise": "6px",
          } as React.CSSProperties
        }
      >
        <Button
          variant="ghost-light"
          size="sm"
          onClick={handleTrySample}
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
        </Button>
      </div>
    </div>
  );
}
