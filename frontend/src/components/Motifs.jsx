import React from 'react';

export function LotusMark({ className = 'w-6 h-6' }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M16 5C13.5 9.5 12.5 14 16 20C19.5 14 18.5 9.5 16 5Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16 20C11.5 17 8.5 13.5 7.5 9.5C11.5 10.5 14 13.5 16 20Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16 20C20.5 17 23.5 13.5 24.5 9.5C20.5 10.5 18 13.5 16 20Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16 20C10.5 20 6.5 18.5 4.5 15.5C8 15 12 16.5 16 20Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16 20C21.5 20 25.5 18.5 27.5 15.5C24 15 20 16.5 16 20Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9 24.5H23"
        stroke="var(--accent-gold)"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function KolamDivider({ className = '' }) {
  return (
    <div
      className={`flex items-center justify-center gap-4 py-2 ${className}`}
      aria-hidden="true"
    >
      <span className="h-px w-16 sm:w-24 bg-[var(--border-subtle)]" />
      <svg
        width="28"
        height="16"
        viewBox="0 0 28 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-[var(--accent-gold)] opacity-80"
      >
        <path
          d="M14 2L18 8L14 14L10 8L14 2Z"
          stroke="currentColor"
          strokeWidth="1.1"
        />
        <circle cx="4" cy="8" r="1.25" fill="currentColor" />
        <circle cx="24" cy="8" r="1.25" fill="currentColor" />
      </svg>
      <span className="h-px w-16 sm:w-24 bg-[var(--border-subtle)]" />
    </div>
  );
}

export function MudraHeroIllustration() {
  return (
    <div className="relative mx-auto w-full max-w-[420px] aspect-[4/5] flex items-center justify-center">
      {/* Soft organic backdrop */}
      <div
        className="absolute inset-6 rounded-[44%_56%_48%_52%/52%_44%_56%_48%] bg-[var(--bg-card)] backdrop-blur-xs transition-colors duration-500"
        aria-hidden="true"
      />

      {/* Subtle manuscript frame */}
      <svg
        viewBox="0 0 400 480"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 w-full h-full animate-float-slow"
        role="img"
        aria-label="Fine-line illustration of a Bharatanatyam Alapadma mudra hand gesture"
      >
        {/* Outer subtle arch */}
        <path
          d="M68 420V190C68 117.1 127.1 58 200 58C272.9 58 332 117.1 332 190V420"
          stroke="var(--border-subtle)"
          strokeWidth="1"
        />
        <circle
          cx="200"
          cy="58"
          r="3"
          fill="var(--accent-gold)"
          opacity="0.85"
        />

        {/* Delicate lotus halo behind hand */}
        <circle
          cx="200"
          cy="225"
          r="96"
          stroke="var(--accent-gold)"
          strokeWidth="0.9"
          strokeDasharray="3 5"
          opacity="0.55"
        />

        {/* Classical Bharatanatyam Hasta (Alapadma-inspired fine line art) */}
        <g
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Wrist & forearm */}
          <path d="M174 378C176 348 178 324 176 298" />
          <path d="M226 378C224 348 222 324 224 298" />
          {/* Subtle bangle / kankana line */}
          <path
            d="M175 332C191 337 209 337 225 332"
            stroke="var(--accent-gold)"
            strokeWidth="1.25"
          />

          {/* Palm */}
          <path d="M176 298C166 284 162 264 166 244" />
          <path d="M224 298C236 282 242 260 236 238" />

          {/* Thumb */}
          <path d="M166 254C152 246 138 234 134 218C132 210 138 204 145 208C154 214 162 228 168 238" />

          {/* Index finger */}
          <path d="M168 238C164 206 160 176 162 148C163 140 172 138 175 146C179 172 182 204 184 232" />

          {/* Middle finger */}
          <path d="M185 232C187 196 189 160 194 128C196 120 205 120 207 128C209 160 207 196 205 232" />

          {/* Ring finger */}
          <path d="M206 232C212 200 218 170 226 144C229 136 238 139 237 148C234 176 226 206 220 236" />

          {/* Little finger (gracefully curved) */}
          <path d="M222 238C233 216 246 196 260 182C266 176 273 182 269 190C258 210 246 228 236 244" />

          {/* Subtle palm crease */}
          <path
            d="M182 272C194 266 208 267 218 274"
            strokeWidth="1"
            opacity="0.5"
          />
        </g>

        {/* Minimalist CV landmark nodes (subtle nod to AI computer vision) */}
        <g fill="var(--accent-terracotta)" opacity="0.85">
          <circle cx="139" cy="211" r="2.5" />
          <circle cx="168" cy="144" r="2.5" />
          <circle cx="200" cy="124" r="2.5" />
          <circle cx="232" cy="143" r="2.5" />
          <circle cx="265" cy="185" r="2.5" />
        </g>

        {/* Caption in manuscript style */}
        <text
          x="200"
          y="412"
          textAnchor="middle"
          fill="var(--text-muted)"
          fontSize="11"
          letterSpacing="0.18em"
          fontFamily="var(--font-sans)"
        >
          ALAPADMA · ASAMYUTHA HASTA
        </text>
      </svg>
    </div>
  );
}
