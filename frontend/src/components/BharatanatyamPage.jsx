import React from 'react';
import { ArrowRight } from 'lucide-react';
import danceFormsData from '../data/danceForms.json';
import { GoldDivider } from './Ornaments';
import Breadcrumb from './Breadcrumb';

export default function BharatanatyamPage({ onNavigate, danceFormId = 'bharatanatyam' }) {
  const form = danceFormsData.find((d) => d.id === danceFormId) || danceFormsData[0];

  return (
    <section
      className="relative px-6 pt-4 pb-8 sm:pt-5 sm:pb-10 lg:px-10"
      style={{
        backgroundImage: "url('/images/bg3.png')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <div className="pointer-events-none absolute inset-0 bg-[#F3EBDD]/45" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-6xl">
        <Breadcrumb
          items={[
            { label: 'Home', page: 'home' },
            { label: 'Dance Forms', page: 'dance-forms' },
            { label: form.name },
          ]}
          onNavigate={onNavigate}
        />

        {/* Editorial Split Intro */}
        <div className="grid items-center gap-8 lg:grid-cols-12">
          {/* Left Column (58%) */}
          <div className="lg:col-span-7">
            <p className="text-[11px] font-semibold tracking-[0.24em] uppercase text-[#8C6A2E]">
              {form.region}
            </p>
            <h1 className="mt-1 font-serif text-4xl font-semibold tracking-tight text-[#481522] sm:text-5xl">
              {form.name}
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#39241B]/85 sm:text-base">
              {form.introduction}
            </p>

            <GoldDivider className="my-4 justify-start" />

            <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#481522]/80">
              Explore the Hastas
            </p>
          </div>

          {/* Right Column (42%) */}
          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <div className="h-60 w-48 overflow-hidden rounded-t-full border border-[#C5A15A]/60 bg-[#FFF5E4]/70 p-1.5 shadow-[var(--shadow-soft)] sm:h-68 sm:w-56">
              <img
                src={form.image}
                alt={`${form.name} classical dancer`}
                className="h-full w-full rounded-t-full object-cover object-top"
              />
            </div>
          </div>
        </div>

        {/* Compact Equal-Height Category Cards */}
        <div className="mt-5 grid items-stretch gap-5 md:grid-cols-2">
          <article className="heritage-frame flex flex-col justify-between rounded-2xl bg-[#481522] p-5 text-[#FFF5E4] shadow-[var(--shadow-soft)]">
            <div>
              <span className="inline-block rounded-full bg-[#263D30] px-3 py-0.5 text-[11px] font-medium text-[#FFF5E4]">
                Available
              </span>
              <h2 className="mt-2 font-serif text-2xl font-semibold text-[#FFF5E4]">
                Asamyutha Hastas
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-[#FFF5E4]/85">
                Single-hand gestures used in {form.name}. Browse all 30 supported mudras and practise with live camera recognition.
              </p>
            </div>
            <div className="mt-4 border-t border-[#C5A15A]/30 pt-3">
              {form.available ? (
                <button
                  type="button"
                  onClick={() => onNavigate('library')}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#C5A15A] px-5 py-2 text-xs font-semibold tracking-wide text-[#39241B] transition-opacity hover:opacity-90"
                >
                  Browse Asamyutha Hastas
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              ) : (
                <span className="text-xs text-[#C5A15A]">Coming Soon</span>
              )}
            </div>
          </article>

          <article className="heritage-frame flex flex-col justify-between rounded-2xl bg-[#FFF5E4] p-5 text-[#39241B] shadow-[var(--shadow-soft)]">
            <div>
              <span className="inline-block rounded-full border border-[#C5A15A]/60 bg-[#F3EBDD] px-3 py-0.5 text-[11px] font-medium text-[#39241B]/75">
                Coming Soon
              </span>
              <h2 className="mt-2 font-serif text-2xl font-semibold text-[#481522]">
                Samyutha Hastas
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-[#39241B]/80">
                Double-hand gestures formed by combining both hands. Currently in preparation for a future release.
              </p>
            </div>
            <div className="mt-4 border-t border-[#C5A15A]/25 pt-3">
              <span className="text-xs font-medium text-[#39241B]/60">In preparation</span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
