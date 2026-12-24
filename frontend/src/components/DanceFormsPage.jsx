import React from 'react';
import { ChevronRight } from 'lucide-react';
import danceFormsContent from '../data/mudra_dance_forms_content.json';
import Breadcrumb from './Breadcrumb';
import { LotusDecoration } from './HeritageDecorations';

const AVAILABLE_IMAGES = {
  bharatanatyam: '/images/Bharatanatyam.png',
  kathak: '/images/Kathak.png',
  kathakali: '/images/Kathakali.png',
  kuchipudi: '/images/Kuchipudi.png',
  manipuri: '/images/Manipuri.png',
  mohiniyattam: '/images/Mohiniyattam.png',
  odissi: '/images/Odissi.png',
  sattriya: '/images/Sattriya.png',
};

export default function DanceFormsPage({ onNavigate, onSelectDanceForm }) {
  const { page, forms } = danceFormsContent;

  return (
    <section
      className="relative overflow-hidden bg-[#F3EBDD] px-6 pt-5 pb-14 lg:px-10"
      style={{
        backgroundImage: "url('/images/bg1.png')",
        backgroundSize: '100% auto',
        backgroundPosition: 'top center',
        backgroundRepeat: 'repeat-y',
      }}
    >
      <div className="pointer-events-none absolute inset-0 bg-[#F3EBDD]/35" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <Breadcrumb
          items={[{ label: 'Home', page: 'home' }, { label: 'Explore Dance Forms' }]}
          onNavigate={onNavigate}
        />

        <div className="mx-auto mt-3 max-w-3xl text-center">
          <p className="font-['Lato',sans-serif] text-[11px] font-bold uppercase tracking-[3px] text-[#92621F]">
            {page.subtitle}
          </p>
          <h1 className="mt-2 font-['Cormorant_Garamond',serif] text-3xl font-semibold tracking-tight text-[#59172A] sm:text-4xl lg:text-[2.65rem]">
            {page.heading}
          </h1>
          <div className="mx-auto mt-3 h-px w-24 bg-[#B98532]/70" aria-hidden="true" />
          <p className="mt-4 font-['Lato',sans-serif] text-[16px] leading-[1.7] text-[#39251F]">
            {page.intro}
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {forms.map((form, idx) => {
            const image = AVAILABLE_IMAGES[form.id] || null;
            const backingClass = idx % 2 === 0 ? 'bg-[#59172A]' : 'bg-[#263D30]';

            return (
              <article
                key={form.id}
                onClick={() => onSelectDanceForm?.(form)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectDanceForm?.(form);
                  }
                }}
                className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#B98532]/50 bg-[#FFF3DD] shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B98532]"
              >
                <div className={`${backingClass} p-2.5`}>
                  <div
                    className="aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#F7EFE0]"
                    style={{
                      border: '1px solid rgba(185, 133, 50, 0.45)',
                      boxShadow: '0 5px 18px rgba(57, 37, 31, 0.12)',
                    }}
                  >
                    {image ? (
                      <img
                        src={image}
                        alt={`${form.name} classical dance`}
                        className="h-full w-full object-contain p-1.5 transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#EFE3CE]/90 via-[#F7EFE0]/95 to-[#E6D5B8]/90 p-4 text-center">
                        <LotusDecoration className="mb-2 h-8 w-8 text-[#B98532]/70" />
                        <p className="font-['Cormorant_Garamond',serif] text-base font-semibold text-[#59172A]">
                          {form.name}
                        </p>
                        <p className="text-[11px] text-[#92621F]">{form.region}</p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <p className="font-['Lato',sans-serif] text-[10px] font-bold uppercase tracking-[2px] text-[#92621F]">
                    {form.region}
                  </p>
                  <h2 className="mt-1 font-['Cormorant_Garamond',serif] text-2xl font-semibold text-[#59172A]">
                    {form.name}
                  </h2>
                  <p className="mt-2 flex-1 font-['Lato',sans-serif] text-sm leading-relaxed text-[#39251F]/90">
                    {form.intro}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 self-start rounded-full bg-[#B98532] px-4 py-1.5 font-['Lato',sans-serif] text-xs font-semibold text-[#FFF3DD] transition-colors group-hover:bg-[#A37328]">
                    Explore
                    <ChevronRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
