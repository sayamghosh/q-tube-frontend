"use client";

import { useEffect, useRef, useState } from "react";

const RECENTS = [
  { title: "Gradient descent oscillation", tag: "CS229", unread: true },
  { title: "Transformer attention math", tag: "Stanford", unread: false },
  { title: "Backprop chain rule", tag: "3Blue1Brown", unread: true },
  { title: "System design caching", tag: "MIT 6.824", unread: false },
  { title: "Memory safety & lifetimes", tag: "RustConf", unread: false },
  { title: "TCP congestion control", tag: "Networking", unread: true },
  { title: "Eigenvalues intuition", tag: "Linear Alg", unread: false },
];

const COURSES = ["CS229 Machine Learning", "Systems Engineering", "Algorithms"];

const VIDEO_URL = "https://youtube.com/watch?v=CS229-L4";
const PROMPT_1 = "Why does gradient descent oscillate when the learning rate is too high?";
const PROMPT_2 = "How does momentum fix that at 48:05?";

type DemoStage =
  | "typing-url"
  | "indexing-video"
  | "typing-q1"
  | "searching-q1"
  | "answered-q1"
  | "typing-q2"
  | "answered-q2";

interface TimelineStep {
  stage: DemoStage;
  durationMs: number;
}

const TIMELINE: TimelineStep[] = [
  { stage: "typing-url", durationMs: 1800 },
  { stage: "indexing-video", durationMs: 1400 },
  { stage: "typing-q1", durationMs: 2200 },
  { stage: "searching-q1", durationMs: 1100 },
  { stage: "answered-q1", durationMs: 3200 },
  { stage: "typing-q2", durationMs: 1800 },
  { stage: "answered-q2", durationMs: 3400 },
];

function useTypedText(fullText: string, active: boolean, durationMs: number) {
  const [charCount, setCharCount] = useState(0);

  useEffect(() => {
    if (!active) {
      return;
    }

    let frame = 0;
    const start = performance.now();
    const typingWindow = Math.max(400, durationMs - 350);

    function step(now: number) {
      const progress = Math.min(1, (now - start) / typingWindow);
      setCharCount(Math.round(progress * fullText.length));
      if (progress < 1) {
        frame = requestAnimationFrame(step);
      }
    }

    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [active, fullText, durationMs]);

  return active ? fullText.slice(0, charCount) : "";
}

export function ProductDemo() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const frameWrapRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);

  const [stepIdx, setStepIdx] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  const currentStep = reducedMotion
    ? { stage: "answered-q2" as DemoStage, durationMs: 0 }
    : TIMELINE[stepIdx];
  const stage = currentStep.stage;

  // Scroll-driven slide-up from bottom + scale-up + subtle depth parallax
  useEffect(() => {
    const section = sectionRef.current;
    const header = headerRef.current;
    const frameWrap = frameWrapRef.current;
    const frame = frameRef.current;
    if (!section || !header || !frameWrap || !frame) return;

    const reducedMotionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let rafId = 0;
    let isNearViewport = true;

    function applyScrollParallax() {
      rafId = 0;
      if (!section || !header || !frameWrap || !frame) return;

      if (reducedMotionMq.matches) {
        header.style.transform = "";
        frame.style.transform = "";
        return;
      }

      const wrapRect = frameWrap.getBoundingClientRect();
      const vh = window.innerHeight || 900;

      // Start once the window is visibly inside the viewport and finish near center-top
      const raw = (vh * 0.92 - wrapRect.top) / (vh * 0.74);
      const enter = Math.max(0, Math.min(1, raw));
      // Smoothstep spreads the slide-up & scale evenly across the visible scroll range
      const eased = enter * enter * (3 - 2 * enter);

      const centerOffset = (wrapRect.top + wrapRect.height * 0.5 - vh * 0.5) / vh;
      const clampedParallax = Math.max(-0.6, Math.min(0.6, centerOffset));

      const headerY = (1 - eased) * 18 + clampedParallax * 10;
      const frameY = (1 - eased) * 110 + clampedParallax * -20;
      const frameScale = 0.78 + eased * 0.22;

      header.style.transform = `translate3d(0, ${headerY.toFixed(2)}px, 0)`;
      frame.style.transform = `translate3d(0, ${frameY.toFixed(2)}px, 0) scale(${frameScale.toFixed(4)})`;
    }

    function scheduleUpdate() {
      if (!isNearViewport || rafId) return;
      rafId = requestAnimationFrame(applyScrollParallax);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        isNearViewport = entries[0]?.isIntersecting ?? true;
        if (isNearViewport) scheduleUpdate();
      },
      { rootMargin: "120px 0px" },
    );
    observer.observe(section);

    function handleReducedMotion() {
      setReducedMotion(reducedMotionMq.matches);
      applyScrollParallax();
    }

    setReducedMotion(reducedMotionMq.matches);
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    reducedMotionMq.addEventListener("change", handleReducedMotion);

    applyScrollParallax();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      reducedMotionMq.removeEventListener("change", handleReducedMotion);
    };
  }, []);

  // Automated workflow timeline (pauses offscreen or when tab is hidden)
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    let timerId: number | null = null;
    let isVisible = true;

    function clearTimer() {
      if (timerId !== null) {
        window.clearTimeout(timerId);
        timerId = null;
      }
    }

    function scheduleNext() {
      clearTimer();
      if (!isVisible || document.hidden) return;
      const step = TIMELINE[stepIdx];
      timerId = window.setTimeout(() => {
        setStepIdx((prev) => (prev + 1) % TIMELINE.length);
      }, step.durationMs);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) scheduleNext();
        else clearTimer();
      },
      { threshold: 0.1 },
    );
    observer.observe(section);

    function handleVisibility() {
      if (document.hidden) clearTimer();
      else scheduleNext();
    }

    document.addEventListener("visibilitychange", handleVisibility);
    scheduleNext();

    return () => {
      clearTimer();
      observer.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [stepIdx, reducedMotion]);

  const typedUrl = useTypedText(VIDEO_URL, stage === "typing-url", 1800);
  const typedQ1 = useTypedText(PROMPT_1, stage === "typing-q1", 2200);
  const typedQ2 = useTypedText(PROMPT_2, stage === "typing-q2", 1800);

  const videoAttached = stage !== "typing-url";
  const videoReady = stage !== "typing-url" && stage !== "indexing-video";

  const showThread =
    stage === "searching-q1" ||
    stage === "answered-q1" ||
    stage === "typing-q2" ||
    stage === "answered-q2";

  const showAnswer1 =
    stage === "answered-q1" || stage === "typing-q2" || stage === "answered-q2";

  const showTurn2 = stage === "answered-q2";

  const composerDisplay =
    stage === "typing-url"
      ? typedUrl
      : stage === "typing-q1"
        ? typedQ1
        : stage === "typing-q2"
          ? typedQ2
          : "";

  const composerPlaceholder =
    stage === "typing-url" || stage === "indexing-video"
      ? "Paste a YouTube video link…"
      : "Ask anything about this video";

  return (
    <section
      ref={sectionRef}
      id="product"
      aria-labelledby="product-demo-heading"
      className="relative z-10 overflow-x-clip bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Section header */}
        <div ref={headerRef} className="max-w-xl will-change-transform">
          <h2
            id="product-demo-heading"
            className="font-display text-3xl font-semibold tracking-[-0.02em] text-[#0b1220] sm:text-4xl"
          >
            From YouTube link to timestamped answers
          </h2>
          <p className="mt-3 text-base leading-[1.6] text-slate-600">
            Drop a lecture URL, ask a question, and get grounded explanations
            with exact moments to jump to.
          </p>
        </div>

        {/* Non-interactive animated product showcase (static wrapper for stable scroll measurement) */}
        <div ref={frameWrapRef} className="mt-10">
          <div
            ref={frameRef}
            role="img"
            aria-label="Animated demonstration of pasting a YouTube lecture link and asking follow-up questions in Q-Tube"
            className="pointer-events-none select-none overflow-hidden rounded-2xl border border-black/15 bg-[#1f1f22] text-white shadow-[0_32px_90px_-24px_rgba(11,18,32,0.42)] will-change-transform"
          >
          {/* Top macOS-style window bar */}
          <div className="flex items-center justify-between border-b border-white/[0.06] bg-[#171719] px-4 py-2.5">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
                <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
                <span className="h-3 w-3 rounded-full bg-[#28c840]" />
              </div>

              <div className="hidden items-center gap-2.5 text-white/45 sm:flex">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <rect x="3" y="4" width="18" height="16" rx="2" />
                  <path d="M9 4v16" />
                </svg>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M15 18l-6-6 6-6" />
                </svg>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </div>
            </div>

            <div className="flex items-center gap-2 text-[0.6875rem] font-medium text-white/45">
              <span className="h-1.5 w-1.5 rounded-full bg-[#2f7cf6]" />
              <span>Live workflow preview</span>
            </div>
          </div>

          {/* App body: slim icon rail + sidebar + dark centered workspace */}
          <div className="grid h-[560px] md:grid-cols-[44px_236px_1fr]">
            {/* Far-left slim icon rail */}
            <div className="hidden flex-col items-center gap-4 border-r border-white/[0.06] bg-[#151517] py-3.5 text-white/45 md:flex">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/10 text-white">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5.5v13l11-6.5-11-6.5z" />
                </svg>
              </span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <circle cx="12" cy="12" r="9" />
                <circle cx="12" cy="12" r="3" />
              </svg>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
              </svg>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
              </svg>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" />
              </svg>
            </div>

            {/* Sidebar */}
            <aside className="hidden flex-col justify-between border-r border-white/[0.06] bg-[#171719] px-3 py-3 md:flex">
              <div>
                <div className="flex items-center justify-between px-2 py-1">
                  <span className="inline-flex items-center gap-1 text-[0.8125rem] font-semibold text-white">
                    Q-Tube
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-white/50">
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </span>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-white/45">
                    <circle cx="11" cy="11" r="7" />
                    <path d="m20 20-3.5-3.5" />
                  </svg>
                </div>

                <div className="mt-2.5 flex items-center gap-2 rounded-lg px-2 py-1.5 text-xs font-medium text-white/85">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="text-white/60">
                    <path d="M12 20h9" />
                    <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
                  </svg>
                  New chat
                </div>

                <div className="mt-5">
                  <p className="px-2 text-[0.6875rem] font-medium text-white/35">
                    Recents
                  </p>
                  <ul className="mt-1.5 space-y-0.5">
                    {RECENTS.map((item, idx) => (
                      <li
                        key={item.title}
                        className={`flex items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-xs transition-colors duration-300 ${
                          idx === 0 && videoAttached
                            ? "bg-white/[0.08] text-white"
                            : "text-white/70"
                        }`}
                      >
                        <span className="truncate">
                          {item.title}{" "}
                          <span className="text-white/35">{item.tag}</span>
                        </span>
                        {item.unread && (
                          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#2f7cf6]" />
                        )}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-1.5 px-2 text-[0.6875rem] text-white/35">
                    Show more
                  </p>
                </div>

                <div className="mt-6">
                  <p className="px-2 text-[0.6875rem] font-medium text-white/35">
                    Courses
                  </p>
                  <ul className="mt-1.5 space-y-0.5">
                    {COURSES.map((course) => (
                      <li
                        key={course}
                        className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-xs text-white/70"
                      >
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="shrink-0 text-white/40">
                          <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" />
                        </svg>
                        <span className="truncate">{course}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </aside>

            {/* Main dark canvas */}
            <div className="flex min-h-0 flex-col items-center justify-between bg-[#202022] px-5 py-7 sm:px-10 sm:py-8">
              {/* Top: Either empty welcome state OR active animated Q&A thread */}
              <div className="flex min-h-0 w-full max-w-[560px] flex-1 flex-col justify-center">
                {!showThread ? (
                  <div className="transition-opacity duration-300 ease-[var(--ease-out)]">
                    <div className="flex flex-col items-center text-center">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-white">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                          <polygon points="8 6 18 12 8 18 8 6" />
                        </svg>
                      </div>
                      <h3 className="mt-4 font-display text-2xl font-medium tracking-[-0.015em] text-white sm:text-[1.75rem]">
                        {stage === "typing-url"
                          ? "What should we learn?"
                          : stage === "indexing-video"
                            ? "Indexing lecture transcript…"
                            : "Video ready. Ask anything."}
                      </h3>
                    </div>

                    <ul className="mt-8 space-y-2.5 pl-1 text-[0.8125rem] text-white/70">
                      <li className="flex items-center gap-3 px-2 py-1">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded bg-[#ea4335]/15 text-[#ff6b5e]">
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M8 5.5v13l11-6.5-11-6.5z" />
                          </svg>
                        </span>
                        <span className="truncate">
                          Step 1 · Paste any YouTube lecture or tutorial URL
                        </span>
                      </li>
                      <li className="flex items-center gap-3 px-2 py-1">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded bg-[#38bdf8]/15 text-[#56b4ff]">
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                            <circle cx="12" cy="12" r="9" />
                            <path d="M12 7v5l3 2" />
                          </svg>
                        </span>
                        <span className="truncate">
                          Step 2 · Ask doubts and jump straight to exact timestamps
                        </span>
                      </li>
                      <li className="flex items-center gap-3 px-2 py-1">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded bg-[#a78bfa]/15 text-[#c4b5fd]">
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                            <path d="M4 6h16M4 12h12M4 18h8" />
                          </svg>
                        </span>
                        <span className="truncate">
                          Step 3 · Review formulas, summaries, and follow-up threads
                        </span>
                      </li>
                    </ul>
                  </div>
                ) : (
                  <div className="space-y-4 overflow-hidden">
                    {/* Turn 1: User question */}
                    <div className="flex justify-end">
                      <div className="max-w-[84%] rounded-2xl bg-[#2c2c30] px-4 py-2.5 text-[0.8125rem] font-medium text-white">
                        {PROMPT_1}
                      </div>
                    </div>

                    {/* Turn 1: Searching / Answer */}
                    <div className="space-y-2.5">
                      <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#171719] px-3 py-1 text-[0.6875rem] text-white/60">
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            stage === "searching-q1"
                              ? "animate-pulse bg-[#56b4ff]"
                              : "bg-[#2f7cf6]"
                          }`}
                        />
                        <span>
                          {stage === "searching-q1"
                            ? "Searching 1:18:42 transcript…"
                            : "Searched 1:18:42 transcript · 3 segments"}
                        </span>
                      </div>

                      {showAnswer1 && (
                        <div className="space-y-2.5 text-[0.8125rem] leading-[1.6] text-white/85">
                          <p>
                            When step size α exceeds 2 / L, updates overshoot the
                            valley floor and climb higher on the opposite wall.
                          </p>
                          <div className="flex flex-wrap gap-2">
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#56b4ff]/25 bg-[#56b4ff]/10 px-2.5 py-0.5 font-mono text-[0.6875rem] text-[#8ad2ff]">
                              24:18 · Overshoot diagram
                            </span>
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#56b4ff]/25 bg-[#56b4ff]/10 px-2.5 py-0.5 font-mono text-[0.6875rem] text-[#8ad2ff]">
                              26:04 · 2/L stability bound
                            </span>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Turn 2: Follow-up */}
                    {showTurn2 && (
                      <div className="space-y-2.5 border-t border-white/[0.06] pt-3">
                        <div className="flex justify-end">
                          <div className="max-w-[84%] rounded-2xl bg-[#2c2c30] px-4 py-2 text-[0.8125rem] font-medium text-white">
                            {PROMPT_2}
                          </div>
                        </div>
                        <div className="space-y-2 text-[0.8125rem] leading-[1.6] text-white/85">
                          <p>
                            Momentum averages past gradients (v_t = β·v_&#123;t-1&#125; + ∇L),
                            canceling cross-valley bounce while accelerating down the valley.
                          </p>
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#56b4ff]/25 bg-[#56b4ff]/10 px-2.5 py-0.5 font-mono text-[0.6875rem] text-[#8ad2ff]">
                            48:05 · Velocity update rule
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Bottom two-tier floating dark composer (automated preview) */}
              <div className="mt-5 w-full max-w-[560px]">
                <div className="flex items-center justify-between rounded-t-2xl border border-b-0 border-white/[0.08] bg-[#171719] px-4 py-2 text-xs text-white/55">
                  <div className="flex items-center gap-4">
                    <span className="inline-flex items-center gap-1.5">
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          videoReady
                            ? "bg-[#28c840]"
                            : stage === "indexing-video"
                              ? "animate-pulse bg-[#febc2e]"
                              : "bg-white/25"
                        }`}
                      />
                      {stage === "typing-url"
                        ? "No video attached"
                        : stage === "indexing-video"
                          ? "Indexing CS229 Lecture 4…"
                          : "CS229 Lecture 4 (1:18:42)"}
                    </span>
                    {videoReady && (
                      <span className="hidden items-center gap-1.5 text-white/45 sm:inline-flex">
                        Timestamps on
                      </span>
                    )}
                  </div>
                  <span className="font-mono text-[0.6875rem] text-white/35">
                    Demo
                  </span>
                </div>

                <div className="rounded-2xl rounded-tl-none rounded-tr-none border border-white/[0.1] bg-[#2a2a2d] p-3.5">
                  <div className="flex min-h-[22px] items-center text-sm">
                    {composerDisplay ? (
                      <span className="truncate text-white">
                        {composerDisplay}
                        <span className="ml-0.5 inline-block h-4 w-0.5 animate-pulse bg-white/80 align-middle" />
                      </span>
                    ) : (
                      <span className="text-white/40">{composerPlaceholder}</span>
                    )}
                  </div>

                  <div className="mt-3.5 flex items-center justify-between">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full text-white/55">
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </span>

                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center gap-1 text-xs text-white/65">
                        Q-Tube Fast
                        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-white/45">
                          <path d="m6 9 6 6 6-6" />
                        </svg>
                      </span>
                      <span
                        className={`flex h-8 w-8 items-center justify-center rounded-full transition-transform duration-200 ${
                          composerDisplay
                            ? "scale-100 bg-white text-[#141416]"
                            : "scale-95 bg-white/25 text-white/60"
                        }`}
                      >
                        <svg
                          width="15"
                          height="15"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M12 19V5" />
                          <path d="m5 12 7-7 7 7" />
                        </svg>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          </div>
        </div>
      </div>
    </section>
  );
}
