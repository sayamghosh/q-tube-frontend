"use client";

import { useEffect, useRef, useState } from "react";

const VIDEO_FORMATS = [
  "University Lectures",
  "Technical Talks",
  "Podcasts",
  "Code Walkthroughs",
  "Product Demos",
  "Research Briefings",
  "Course Modules",
  "Documentaries",
];

const STEP_DURATION_MS = 720;
const STEP_INTERVAL_MS = 2400;

function FormatMark({ index }: { index: number }) {
  const variant = index % 4;
  if (variant === 0) {
    return (
      <svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
        <circle cx="10" cy="10" r="7" fill="none" stroke="currentColor" strokeWidth="2.4" />
        <circle cx="10" cy="10" r="2.5" />
      </svg>
    );
  }
  if (variant === 1) {
    return (
      <svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
        <rect x="3" y="3" width="6" height="6" rx="1.5" />
        <rect x="11" y="3" width="6" height="6" rx="1.5" opacity="0.5" />
        <rect x="3" y="11" width="6" height="6" rx="1.5" opacity="0.5" />
        <rect x="11" y="11" width="6" height="6" rx="1.5" />
      </svg>
    );
  }
  if (variant === 2) {
    return (
      <svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
        <path d="M10 2.5 17.5 16H2.5L10 2.5z" />
      </svg>
    );
  }
  return (
    <svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <rect x="3" y="4" width="14" height="3" rx="1.5" />
      <rect x="3" y="9" width="10" height="3" rx="1.5" />
      <rect x="3" y="14" width="12" height="3" rx="1.5" />
    </svg>
  );
}

export function StepMarquee() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const [stepIndex, setStepIndex] = useState(0);
  const [animateTransition, setAnimateTransition] = useState(true);
  const [paused, setPaused] = useState(false);

  const count = VIDEO_FORMATS.length;

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const reducedMotionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let isVisible = true;
    let timerId: number | null = null;

    function clearTimer() {
      if (timerId !== null) {
        window.clearInterval(timerId);
        timerId = null;
      }
    }

    function schedule() {
      clearTimer();
      if (reducedMotionMq.matches || paused || document.hidden || !isVisible) {
        return;
      }
      timerId = window.setInterval(() => {
        setAnimateTransition(true);
        setStepIndex((prev) => (prev >= count ? count : prev + 1));
      }, STEP_INTERVAL_MS);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) {
          schedule();
        } else {
          clearTimer();
        }
      },
      { threshold: 0.05 },
    );
    observer.observe(viewport);

    function handleVisibility() {
      if (document.hidden) {
        clearTimer();
      } else {
        schedule();
      }
    }

    function handleReducedMotion() {
      if (reducedMotionMq.matches) {
        clearTimer();
        setAnimateTransition(false);
        setStepIndex(0);
      } else {
        schedule();
      }
    }

    document.addEventListener("visibilitychange", handleVisibility);
    reducedMotionMq.addEventListener("change", handleReducedMotion);
    schedule();

    return () => {
      clearTimer();
      observer.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
      reducedMotionMq.removeEventListener("change", handleReducedMotion);
    };
  }, [count, paused]);

  // Apply exact pixel offset for the current item, and silently wrap at the duplicate seam
  useEffect(() => {
    const track = trackRef.current;
    const firstItem = itemRefs.current[0];
    const targetItem = itemRefs.current[stepIndex];
    if (!track || !firstItem || !targetItem) return;

    const offset = targetItem.offsetLeft - firstItem.offsetLeft;
    track.style.transform = `translate3d(-${offset}px, 0, 0)`;

    if (stepIndex !== count) return;

    const snapTimer = window.setTimeout(() => {
      setAnimateTransition(false);
      setStepIndex(0);
    }, STEP_DURATION_MS + 30);

    return () => window.clearTimeout(snapTimer);
  }, [stepIndex, count]);

  return (
    <div
      ref={viewportRef}
      className="relative min-w-0 flex-1 overflow-hidden py-1"
      style={{
        maskImage:
          "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
      }}
      onPointerEnter={(e) => {
        if (e.pointerType !== "touch") setPaused(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== "touch") setPaused(false);
      }}
    >
      <div
        ref={trackRef}
        className="flex w-max items-center gap-10 sm:gap-12"
        style={{
          transition: animateTransition
            ? `transform ${STEP_DURATION_MS}ms var(--ease-in-out)`
            : "none",
          willChange: "transform",
        }}
      >
        {[0, 1].map((copy) =>
          VIDEO_FORMATS.map((name, idx) => {
            const globalIdx = copy * count + idx;
            return (
              <span
                key={`${copy}-${name}`}
                ref={(el) => {
                  itemRefs.current[globalIdx] = el;
                }}
                aria-hidden={copy === 1}
                className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-[0.9375rem] font-semibold tracking-[-0.01em] text-slate-500 transition-colors duration-200 hover:text-slate-700 sm:text-base"
              >
                <FormatMark index={idx} />
                {name}
              </span>
            );
          }),
        )}
      </div>
    </div>
  );
}
