import React from 'react';
import { ArrowRight } from 'lucide-react';
import Breadcrumb from './Breadcrumb';

export default function BharatanatyamPage({ onNavigate }) {
  return (
    <section
      className="relative overflow-hidden bg-[#F8F1E3] px-6 pt-5 pb-12 lg:px-10"
      style={{
        backgroundImage: "url('/images/bg1.png')",
        backgroundSize: '100% auto',
        backgroundPosition: 'top center',
        backgroundRepeat: 'repeat-y',
      }}
    >
      <div className="pointer-events-none absolute inset-0 bg-[#F8F1E3]/40" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-6xl">
        <Breadcrumb
          items={[
            { label: 'Home', page: 'home' },
            { label: 'Explore Mudras', page: 'explore-mudras' },
            { label: 'Bharatanatyam' },
          ]}
          onNavigate={onNavigate}
        />

        {/* SECTION 1 — THE LANGUAGE OF MUDRAS IN BHARATANATYAM */}
        <div className="mt-2 grid items-end gap-6 lg:grid-cols-[1fr_210px]">
          <div>
            <p className="font-['Lato',sans-serif] text-[11px] font-bold uppercase tracking-[3px] text-[#92621F]">
              BHARATANATYAM · HASTA MUDRAS
            </p>
            <h1 className="mt-1 font-['Cormorant_Garamond',serif] text-3xl font-semibold tracking-tight text-[#5A0D17] sm:text-4xl lg:text-[2.5rem]">
              The Language of Mudras in Bharatanatyam
            </h1>
            <div className="mt-2 h-px w-24 bg-[#D4A846]/70" aria-hidden="true" />

            <div className="mt-3 space-y-2 font-['Lato',sans-serif] text-[15px] leading-[1.62] text-[#39251F]">
              <p>
                Bharatanatyam uses Hasta Mudras as an expressive language. Through carefully formed hand
                gestures, dancers communicate stories, characters, objects, emotions and ideas.
                Combined with facial expressions, eye movements and body language, these gestures bring
                musical compositions and dramatic narratives to life.
              </p>
              <p>
                Mudras are particularly important in Abhinaya, where the dancer interprets the meaning
                and emotion of a performance. Their use is guided by traditional gesture vocabulary and{' '}
                <span className="font-semibold text-[#92621F]">Viniyogas</span> — contextual traditional
                applications rather than a single fixed translation per gesture.
              </p>
            </div>

            {/* Two compact visual explanation blocks: Abhinaya & Nritta */}
            <div className="mt-4 grid gap-3.5 sm:grid-cols-2">
              <div className="flex items-center gap-3 rounded-2xl border border-[#D4A846]/50 bg-[#EFE2C8]/85 p-3 shadow-sm">
                <div className="h-14 w-16 shrink-0 overflow-hidden rounded-xl border border-[#D4A846]/45 bg-[#F8F1E3]">
                  <img
                    src="/images/bharatanatyam/bharatanatyam-themes-storytelling.png"
                    alt="Abhinaya — Expressive Storytelling in Bharatanatyam"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <h2 className="font-['Cormorant_Garamond',serif] text-lg font-semibold leading-tight text-[#5A0D17]">
                    Abhinaya — Expressive Storytelling
                  </h2>
                  <p className="mt-0.5 font-['Lato',sans-serif] text-xs leading-snug text-[#39251F]/90">
                    Hand gestures work together with facial expressions and eye movements to
                    communicate meaning, emotions and stories.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-[#D4A846]/50 bg-[#EFE2C8]/85 p-3 shadow-sm">
                <div className="h-14 w-16 shrink-0 overflow-hidden rounded-xl border border-[#D4A846]/45 bg-[#F8F1E3]">
                  <img
                    src="/images/bharatanatyam/nritta.png"
                    alt="Nritta — Pure Dance in Bharatanatyam"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <h2 className="font-['Cormorant_Garamond',serif] text-lg font-semibold leading-tight text-[#5A0D17]">
                    Nritta — Pure Dance
                  </h2>
                  <p className="mt-0.5 font-['Lato',sans-serif] text-xs leading-snug text-[#39251F]/90">
                    Hand positions complement rhythmic patterns and movements, often serving a
                    decorative rather than narrative purpose.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mx-auto w-full max-w-[190px] overflow-hidden rounded-t-full rounded-b-2xl border border-[#D4A846]/75 bg-[#EFE2C8] p-1.5 shadow-[0_8px_24px_rgba(57,37,31,0.16)] sm:max-w-[210px]">
            <video
              src="/video/bharatanatyam.mp4"
              autoPlay
              loop
              controls
              playsInline
              preload="metadata"
              onLoadedMetadata={(e) => {
                e.currentTarget.volume = 0.5;
              }}
              className="aspect-[9/16] w-full rounded-t-full rounded-b-xl bg-[#EFE2C8] object-contain"
              aria-label="Bharatanatyam solo dance performance"
            />
          </div>
        </div>

        {/* SECTION 2 & 3 — ASAMYUTA HASTAS (Available) & SAMYUTA HASTAS (Coming Soon) */}
        <div className="mt-8 grid items-stretch gap-6 lg:grid-cols-[56fr_44fr]">
          {/* SECTION 2 — ASAMYUTA HASTAS */}
          <article className="flex flex-col justify-between rounded-2xl border border-[#D4A846]/75 bg-[#5A0D17] p-6 text-[#F8F1E3] shadow-xl">
            <div>
              <div className="flex items-center justify-between gap-2">
                <p className="font-['Lato',sans-serif] text-[10px] font-bold uppercase tracking-[2.5px] text-[#D4A846]">
                  SINGLE-HAND GESTURES
                </p>
                <span className="rounded-full bg-[#1F5A43] px-3 py-0.5 font-['Lato',sans-serif] text-[10px] font-semibold uppercase tracking-wider text-[#F8F1E3]">
                  Available
                </span>
              </div>

              <div className="mt-4 grid items-center gap-5 sm:grid-cols-[160px_1fr]">
                <div className="aspect-[4/3] overflow-hidden rounded-xl border border-[#D4A846]/50 bg-[#F8F1E3]">
                  <img
                    src="/images/bharatanatyam/bharatanatyam-movement-technique.png"
                    alt="Bharatanatyam single-hand Asamyuta Hasta"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <h2 className="font-['Cormorant_Garamond',serif] text-3xl font-semibold text-[#F8F1E3]">
                    Asamyuta Hastas
                  </h2>
                  <p className="mt-0.5 font-['Cormorant_Garamond',serif] text-base italic text-[#D4A846]">
                    The Language of Single-Hand Gestures
                  </p>
                  <p className="mt-2 font-['Lato',sans-serif] text-sm leading-relaxed text-[#F8F1E3]/90">
                    Explore each single-hand Hasta, its formation, meanings and traditional{' '}
                    <span className="font-semibold text-[#D4A846]">Viniyogas</span>, with
                    explanations of how the gesture is applied in Bharatanatyam performance.
                  </p>
                  <p className="mt-2 font-['Lato',sans-serif] text-xs text-[#D4A846]/90">
                    Mudra currently supports 30 model classes in its recognition library.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-5">
              <button
                type="button"
                onClick={() => onNavigate('library')}
                className="inline-flex items-center gap-2 rounded-full bg-[#D4A846] px-5 py-2.5 font-['Lato',sans-serif] text-sm font-semibold text-[#39121B] shadow-md transition-colors hover:bg-[#E2C27D]"
              >
                Explore Asamyuta Hastas
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </article>

          {/* SECTION 3 — SAMYUTA HASTAS */}
          <article className="flex flex-col justify-between rounded-2xl border border-[#D4A846]/55 bg-[#EFE2C8]/95 p-6 text-[#39251F] shadow-md">
            <div>
              <div className="flex items-center justify-between gap-2">
                <p className="font-['Lato',sans-serif] text-[10px] font-bold uppercase tracking-[2.5px] text-[#92621F]">
                  COMBINED-HAND GESTURES
                </p>
                <span className="rounded-full border border-[#D4A846]/60 bg-[#F8F1E3] px-3 py-0.5 font-['Lato',sans-serif] text-[10px] font-semibold uppercase tracking-wider text-[#92621F]">
                  Coming Soon
                </span>
              </div>

              <div className="mt-4 grid items-center gap-4 sm:grid-cols-[130px_1fr]">
                <div className="aspect-[4/3] overflow-hidden rounded-xl border border-[#D4A846]/45 bg-[#F8F1E3]">
                  <img
                    src="/images/bharatanatyam/bharatanatyam-header.png"
                    alt="Bharatanatyam combined two-hand gesture"
                    className="h-full w-full object-contain p-1"
                  />
                </div>
                <div>
                  <h2 className="font-['Cormorant_Garamond',serif] text-2xl font-semibold text-[#5A0D17]">
                    Samyuta Hastas
                  </h2>
                  <p className="mt-0.5 font-['Cormorant_Garamond',serif] text-base italic text-[#A36D27]">
                    The Language of Combined-Hand Gestures
                  </p>
                  <p className="mt-2 font-['Lato',sans-serif] text-sm leading-relaxed text-[#39251F]/90">
                    Learn how combined-hand Hastas are formed, what they represent and how they are
                    applied in traditional Bharatanatyam performance through their{' '}
                    <span className="font-semibold text-[#92621F]">Viniyogas</span>.
                  </p>
                </div>
              </div>
            </div>

            <p className="mt-5 rounded-xl border border-[#D4A846]/35 bg-[#F8F1E3]/80 px-4 py-2.5 font-['Lato',sans-serif] text-xs font-medium text-[#92621F]">
              This learning collection is currently being researched and developed.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
