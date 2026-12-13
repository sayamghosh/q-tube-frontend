import { HeroNav } from "@/components/hero-nav";
import { HeroForm } from "@/components/hero-form";
import { HeroBackdrop } from "@/components/hero-backdrop";
import { ChatFab } from "@/components/chat-fab";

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

function FormatMark({ index }: { index: number }) {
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
        <main
          id="main-content"
          className="relative z-10 flex flex-1 flex-col items-center justify-center px-5 pt-24 pb-12 text-center sm:px-8 sm:pt-28 sm:pb-16"
        >
          <h1
            className="hero-enter-blur font-display max-w-3xl text-balance text-[2.25rem] font-semibold leading-[1.1] tracking-[-0.02em] text-[#0b1220] sm:text-5xl lg:text-[3.5rem]"
            style={
              {
                "--d": "240ms",
                "--dur": "760ms",
              } as React.CSSProperties
            }
          >
            YouTube Video Q&amp;A
            <br />
            For Faster Learning
          </h1>

          <p
            className="hero-enter mt-4 max-w-[46ch] text-pretty text-base font-normal leading-[1.55] tracking-normal text-[#0b1220]/80"
            style={
              {
                "--d": "680ms",
                "--dur": "620ms",
                "--rise": "12px",
              } as React.CSSProperties
            }
          >
            Drop any YouTube link and ask questions about what’s inside. Get
            clear answers with exact timestamps, without scrubbing the timeline.
          </p>

          <div className="mt-8 flex w-full justify-center sm:mt-9">
            <HeroForm />
          </div>
        </main>
      </section>

      {/* Supported formats marquee at the fold (no invented logos or figures) */}
      <section
        aria-label="Supported YouTube video formats"
        className="relative z-10 bg-white py-9 sm:py-11"
      >
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <p className="text-center text-sm leading-normal text-slate-500">
            Built for long-form YouTube{" "}
            <span className="text-trim mx-0.5 inline-block whitespace-nowrap rounded-full border border-slate-200 bg-[#f4f7fb] px-2.5 py-1 text-xs font-medium text-[#0b1220]">
              RAG Q&amp;A
            </span>{" "}
            across lectures, podcasts, and technical talks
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
                {VIDEO_FORMATS.map((name, idx) => (
                  <span
                    key={`${copy}-${name}`}
                    className="inline-flex items-center gap-2 whitespace-nowrap text-lg font-semibold tracking-[-0.01em] text-slate-400 transition-colors hover:text-slate-600"
                  >
                    <FormatMark index={idx} />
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
