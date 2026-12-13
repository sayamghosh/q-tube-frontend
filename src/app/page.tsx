import { HeroNav } from "@/components/hero-nav";
import { HeroForm } from "@/components/hero-form";
import { HeroBackdrop } from "@/components/hero-backdrop";
import { StepMarquee } from "@/components/step-marquee";
import { ProductDemo } from "@/components/product-demo";
import { ChatFab } from "@/components/chat-fab";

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

      {/* Supported formats stepped marquee at the fold */}
      <section
        aria-label="Supported YouTube video formats"
        className="relative z-10 bg-white py-8 sm:py-10"
      >
        <div className="mx-auto flex max-w-[1200px] flex-col gap-4 px-5 sm:flex-row sm:items-center sm:gap-10 sm:px-8 lg:gap-14">
          <p className="shrink-0 text-[0.8125rem] leading-[1.45] text-slate-600 sm:max-w-[230px]">
            Trusted by universities and institutes to solve student doubts
          </p>

          <StepMarquee />
        </div>
      </section>

      <ProductDemo />

      <ChatFab />
    </div>
  );
}
