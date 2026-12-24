import React, { useState } from 'react';
import { ChevronRight, X } from 'lucide-react';
import danceFormsContent from '../data/mudra_dance_forms_content.json';
import Breadcrumb from './Breadcrumb';

const FORM_IMAGES = {
  bharatanatyam: '/images/Bharatanatyam.png',
  kathak: '/images/Kathak.png',
  kathakali: '/images/Kathakali.png',
  kuchipudi: '/images/Kuchipudi.png',
  manipuri: '/images/Manipuri.png',
  mohiniyattam: '/images/Mohiniyattam.png',
  odissi: '/images/Odissi.png',
  sattriya: '/images/Sattriya.png',
};

export default function ExploreMudrasSelectPage({ onNavigate }) {
  const [comingSoonForm, setComingSoonForm] = useState(null);

  const bharatanatyam = danceFormsContent.forms.find((f) => f.id === 'bharatanatyam');
  const otherForms = danceFormsContent.forms.filter((f) => f.id !== 'bharatanatyam');

  return (
    <section
      className="relative overflow-hidden bg-[#F8F1E3] px-6 pt-4 pb-10 lg:px-10"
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
          items={[{ label: 'Home', page: 'home' }, { label: 'Explore Mudras' }]}
          onNavigate={onNavigate}
        />

        <div className="mx-auto mt-3 max-w-3xl text-center">
          <p className="font-['Lato',sans-serif] text-[11px] font-bold uppercase tracking-[3px] text-[#92621F]">
            SELECT A TRADITION
          </p>
          <h1 className="mt-2 font-['Cormorant_Garamond',serif] text-3xl font-semibold tracking-tight text-[#5A0D17] sm:text-4xl lg:text-[2.65rem]">
            Explore Mudras Across Dance Forms
          </h1>
          <div className="mx-auto mt-3 h-px w-24 bg-[#D4A846]/70" aria-hidden="true" />
          <p className="mt-3 font-['Lato',sans-serif] text-[15.5px] leading-[1.7] text-[#39251F]">
            Discover the rich language of hand gestures across India&apos;s classical dance
            traditions. Choose a dance form to explore its gestures, meanings and traditional
            applications.
          </p>
        </div>

        {comingSoonForm && (
          <div
            role="status"
            className="mx-auto mt-6 flex max-w-3xl items-start justify-between gap-4 rounded-2xl border border-[#D4A846]/70 bg-[#5A0D17] px-5 py-4 text-[#F8F1E3] shadow-md"
          >
            <div>
              <p className="font-['Cormorant_Garamond',serif] text-lg font-semibold text-[#D4A846]">
                More traditions are coming to Mudra! ({comingSoonForm.name})
              </p>
              <p className="mt-1 font-['Lato',sans-serif] text-sm leading-relaxed text-[#F8F1E3]/90">
                We are carefully researching and developing learning resources for this dance form
                to ensure that its gestures and traditions are represented accurately and
                respectfully.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setComingSoonForm(null)}
              aria-label="Dismiss message"
              className="rounded-full p-1 text-[#D4A846] hover:bg-[#F8F1E3]/10"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* Two-sided curated layout: 45% Featured Bharatanatyam | 55% Other 7 Traditions */}
        <div className="mt-6 grid items-start gap-7 lg:grid-cols-[45fr_55fr]">
          {/* LEFT SIDE — FEATURED BHARATANATYAM */}
          {bharatanatyam && (
            <article
              onClick={() => onNavigate('bharatanatyam')}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onNavigate('bharatanatyam');
                }
              }}
              className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#D4A846]/75 bg-[#5A0D17] text-[#F8F1E3] shadow-xl transition-all duration-300 hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A846]"
            >
              <div className="p-2.5 pb-0">
                <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#D4A846]/50 bg-[#F8F1E3]">
                  <img
                    src={FORM_IMAGES.bharatanatyam}
                    alt="Bharatanatyam classical dance"
                    className="h-full w-full object-contain p-1.5 transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
              </div>

              <div className="flex flex-1 flex-col p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-['Lato',sans-serif] text-[10px] font-bold uppercase tracking-[2.5px] text-[#D4A846]">
                    {bharatanatyam.region}
                  </p>
                  <span className="rounded-full bg-[#1F5A43] px-2.5 py-0.5 font-['Lato',sans-serif] text-[10px] font-semibold uppercase tracking-wider text-[#F8F1E3]">
                    Available
                  </span>
                </div>

                <h2 className="mt-1.5 font-['Cormorant_Garamond',serif] text-2xl font-semibold text-[#F8F1E3]">
                  {bharatanatyam.name}
                </h2>

                <span className="mt-3.5 inline-flex items-center gap-2 self-start rounded-full bg-[#D4A846] px-4 py-2 font-['Lato',sans-serif] text-xs font-semibold text-[#39121B] shadow-md transition-colors group-hover:bg-[#E2C27D]">
                  Explore Mudras
                  <ChevronRight className="h-4 w-4" />
                </span>
              </div>
            </article>
          )}

          {/* RIGHT SIDE — OTHER CLASSICAL DANCE FORMS (Staggered Collection) */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {otherForms.map((form, idx) => (
              <article
                key={form.id}
                onClick={() => setComingSoonForm(form)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setComingSoonForm(form);
                  }
                }}
                className={`group flex cursor-pointer items-center gap-3.5 rounded-2xl border border-[#D4A846]/50 bg-[#EFE2C8]/95 p-3.5 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A846] ${
                  idx % 2 === 1 ? 'sm:translate-y-2' : ''
                }`}
              >
                <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-[#D4A846]/45 bg-[#F8F1E3]">
                  <img
                    src={FORM_IMAGES[form.id]}
                    alt={`${form.name} classical dance`}
                    className="h-full w-full object-contain p-1 transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="truncate font-['Lato',sans-serif] text-[10px] font-bold uppercase tracking-[1.5px] text-[#92621F]">
                      {form.region}
                    </p>
                    <span className="shrink-0 rounded-full border border-[#D4A846]/55 bg-[#F8F1E3] px-2 py-0.5 font-['Lato',sans-serif] text-[9px] font-semibold uppercase tracking-wider text-[#92621F]">
                      Coming Soon
                    </span>
                  </div>
                  <h3 className="mt-0.5 font-['Cormorant_Garamond',serif] text-xl font-semibold text-[#5A0D17]">
                    {form.name}
                  </h3>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
