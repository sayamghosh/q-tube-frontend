export function HeroBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-[#0a63e4]"
    >
      {/* Exact reference-matched fluid gradient mesh */}
      <svg
        viewBox="0 0 1440 820"
        preserveAspectRatio="none"
        className="h-full w-full"
      >
        <defs>
          <linearGradient id="base-blue" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#1484f6" />
            <stop offset="48%" stopColor="#0856d6" />
            <stop offset="100%" stopColor="#2b9aff" />
          </linearGradient>

          <linearGradient id="cobalt-wave" x1="10%" y1="90%" x2="90%" y2="20%">
            <stop offset="0%" stopColor="#0960de" />
            <stop offset="45%" stopColor="#0447c4" />
            <stop offset="100%" stopColor="#0a5be0" />
          </linearGradient>

          <linearGradient id="sky-glow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#bce2ff" />
            <stop offset="55%" stopColor="#56b4ff" />
            <stop offset="100%" stopColor="#1884f7" />
          </linearGradient>

          <filter id="blur-soft" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="48" />
          </filter>
          <filter id="blur-wide" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="68" />
          </filter>
        </defs>

        {/* Base saturated blue field */}
        <rect width="1440" height="820" fill="url(#base-blue)" />

        {/* Luminous cyan-sky sweep across upper-mid transition */}
        <path
          d="M-80 420 C 220 340, 620 260, 1520 80 L 1520 460 C 980 560, 480 680, -80 780 Z"
          fill="url(#sky-glow)"
          filter="url(#blur-wide)"
          opacity="0.88"
        />

        {/* Deep cobalt fluid wave rising from bottom-left to center-right */}
        <g className="fluid-blob-b" style={{ transformOrigin: "720px 560px" }}>
          <path
            d="M-60 860 L 340 760 C 440 720, 470 590, 620 510 C 810 410, 1140 340, 1520 220 L 1520 860 Z"
            fill="url(#cobalt-wave)"
            filter="url(#blur-soft)"
          />
        </g>

        {/* Subtle brighter azure lift at the very bottom-right & bottom-left */}
        <ellipse
          cx="180"
          cy="790"
          rx="340"
          ry="160"
          fill="#1f8ef9"
          filter="url(#blur-wide)"
          opacity="0.7"
        />
        <ellipse
          cx="1240"
          cy="780"
          rx="420"
          ry="170"
          fill="#1479ef"
          filter="url(#blur-wide)"
          opacity="0.55"
        />

        {/* Upper-left & top white expanse with the signature diagonal fold */}
        <g className="fluid-blob-a" style={{ transformOrigin: "480px 240px" }}>
          <path
            d="M-80 -80 L 1520 -80 L 1520 130 C 1220 210, 880 300, 610 415 C 480 470, 415 535, 375 595 C 320 510, 250 435, 165 405 C 75 375, -10 430, -80 500 Z"
            fill="#ffffff"
            filter="url(#blur-soft)"
          />
        </g>

        {/* Crisp-yet-soft diagonal white-cyan light ridge (left-center) */}
        <g className="fluid-blob-c" style={{ transformOrigin: "260px 420px" }}>
          <path
            d="M 80 180 L 210 210 L 420 590 L 355 620 L 130 340 Z"
            fill="#f4faff"
            filter="url(#blur-soft)"
            opacity="0.88"
          />
        </g>

        {/* Pure white anchor at top-left & top-center for sharp nav/headline contrast */}
        <path
          d="M-80 -60 L 1480 -60 L 1480 75 C 1100 135, 760 210, 520 325 C 340 410, 170 310, -80 360 Z"
          fill="#ffffff"
          filter="url(#blur-soft)"
          opacity="0.96"
        />
      </svg>

      {/* Subtle organic grain to prevent gradient banding */}
      <div className="hero-grain absolute inset-0 opacity-[0.035] mix-blend-overlay" />
    </div>
  );
}
