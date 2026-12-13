import { HeroNav } from "@/components/hero-nav";
import { HeroForm } from "@/components/hero-form";
import { HeroBackdrop } from "@/components/hero-backdrop";
import { ChatFab } from "@/components/chat-fab";

const PARTNER_NAMES = [
  "LectureLab",
  "StudyFlow",
  "NoteCraft",
  "DeepRead",
  "ScholarAI",
  "CoursePulse",
  "OpenCampus",
  "MindBridge",
  "BrightPath",
  "VeloLearn",
];

function PartnerMark({ index }: { index: number }) {
  const variant = index % 4;
  if (variant === 0) {
    return (
      <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
        <circle cx="10" cy="10" r="7" fill="none" stroke="currentColor" strokeWidth="2.4" />
        <circle cx="10" cy="10" r="2.5" />
      </svg>
    );
  }
  if (variant === 1) {
    return (
      <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
        <rect x="3" y="3" width="6" height="6" rx="1.5" />
        <rect x="11" y="3" width="6" height="6" rx="1.5" opacity="0.5" />
        <rect x="3" y="11" width="6" height="6" rx="1.5" opacity="0.5" />
        <rect x="11" y="11" width="6" height="6" rx="1.5" />
      </svg>
    );
  }
  if (variant === 2) {
    return (
      <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
        <path d="M10 2.5 17.5 16H2.5L10 2.5z" />
      </svg>
    );
  }
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <rect x="3" y="4" width="14" height="3" rx="1.5" />
      <rect x="3" y="9" width="10" height="3" rx="1.5" />
      <rect x="3" y="14" width="12" height="3" rx="1.5" />
    </svg>
  );
}

export default function Home() {
  return (
    <div className="min-h-svh bg-white text-[#0b1220]">
      {/* Hero section (~82-85vh on desktop so marquee sits right at the fold) */}
      <section className="relative flex min-h-[82svh] flex-col overflow-hidden sm:min-h-[84svh]">
        {/* Animated white-to-vivid-blue fluid-gradient backdrop */}
        <HeroBackdrop />

        {/* Floating transparent top nav */}
        <HeroNav />

        {/* Centered headline + subcopy + segmented toggle + URL input */}
        <main className="relative z-10 flex flex-1 flex-col items-center justify-center px-5 pt-28 pb-16 text-center sm:px-8 sm:pt-32 sm:pb-20">
          <h1
            className="hero-enter max-w-2xl text-[2.5rem] font-medium leading-[1.08] tracking-[-0.03em] text-[#0b1220] sm:text-5xl lg:text-[3.5rem]"
            style={
              {
                "--d": "0ms",
                "--dur": "550ms",
                "--rise": "12px",
              } as React.CSSProperties
            }
          >
            Ask Any Question.
            <br />
            Get Answers From Video.
          </h1>

          <p
            className="hero-enter mt-5 max-w-[460px] text-[15px] leading-[1.6] text-[#0b1220]/75 sm:text-base"
            style={
              {
                "--d": "70ms",
                "--dur": "480ms",
                "--rise": "8px",
              } as React.CSSProperties
            }
          >
            Paste any YouTube link and Q-Tube indexes the full transcript.
            Ask follow-ups, verify facts, and jump straight to the exact
            timestamp.
          </p>

          <div
            className="hero-enter mt-9 flex w-full justify-center sm:mt-11"
            style={
              {
                "--d": "130ms",
                "--dur": "480ms",
                "--rise": "8px",
              } as React.CSSProperties
            }
          >
            <HeroForm />
          </div>
        </main>
      </section>

      {/* Social proof + continuous logo marquee at the fold */}
      <section
        aria-label="Trusted teams and learners"
        className="relative z-10 bg-white py-9 sm:py-11"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="text-center text-[13px] text-slate-500 sm:text-sm">
            Trusted by{" "}
            <span className="mx-0.5 inline-block rounded-full border border-slate-200 bg-[#f4f7fb] px-2.5 py-0.5 text-xs font-medium text-[#0b1220] sm:text-[13px]">
              15k+ learners
            </span>{" "}
            to turn YouTube lectures into instant answers
          </p>
        </div>

        <div
          className="relative mt-7 overflow-hidden"
          style={{
            maskImage:
              "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
          }}
        >
          <div className="marquee-track">
            {[0, 1].map((copy) => (
              <div key={copy} className="marquee-half" aria-hidden={copy === 1}>
                {PARTNER_NAMES.map((name, idx) => (
                  <span
                    key={`${copy}-${name}`}
                    className="inline-flex items-center gap-2 whitespace-nowrap text-lg font-semibold tracking-tight text-slate-400 transition-colors hover:text-slate-600"
                  >
                    <PartnerMark index={idx} />
                    {name}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <ChatFab />
    </div>
  );
}
