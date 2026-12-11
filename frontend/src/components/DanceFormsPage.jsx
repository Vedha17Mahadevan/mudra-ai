import React from 'react';
import { ChevronRight } from 'lucide-react';
import { GoldDivider } from './Ornaments';
import Breadcrumb from './Breadcrumb';

const DANCE_FORMS = [
  {
    name: 'Bharatanatyam',
    status: 'Available',
    description: 'A classical dance of expression, rhythm and spiritual depth.',
    featured: true,
    image: '/images/Bharatanatyam.png',
  },
  {
    name: 'Mohiniyattam',
    status: 'Coming Soon',
    description: 'Graceful classical dance of Kerala known for lyrical swaying movements.',
    featured: false,
    image: '/images/Mohiniyattam.png',
  },
  {
    name: 'Kuchipudi',
    status: 'Coming Soon',
    description: 'Classical dance-drama tradition blending rhythmic footwork and storytelling.',
    featured: false,
    image: '/images/Kuchipudi.png',
  },
  {
    name: 'Odissi',
    status: 'Coming Soon',
    description: 'Sculptural classical dance form characterised by tribhangi posture.',
    featured: false,
    image: '/images/Odissi.png',
  },
];

export default function DanceFormsPage({ onNavigate }) {
  return (
    <section
      className="relative overflow-hidden px-6 pt-4 pb-8 sm:pt-5 sm:pb-10 lg:px-10"
      style={{
        backgroundImage: "url('/images/bg3.png')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <div className="pointer-events-none absolute inset-0 bg-[#F3EBDD]/45" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <Breadcrumb
          items={[{ label: 'Home', page: 'home' }, { label: 'Explore Dance Forms' }]}
          onNavigate={onNavigate}
        />
        <div className="text-center">
          <p className="text-[11px] font-semibold tracking-[0.26em] uppercase text-[#8C6A2E]">
            Indian Classical Heritage
          </p>
          <h1 className="mt-1 font-serif text-3xl font-semibold tracking-tight text-[#39241B] sm:text-4xl">
            Explore Dance Forms
          </h1>
          <GoldDivider className="mt-2.5" />
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {DANCE_FORMS.map(({ name, description, featured, image }) => (
            <article
              key={name}
              className={`flex min-h-[300px] flex-col items-center justify-between rounded-2xl border p-5 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                featured
                  ? 'border-[#D9AE54]/70 bg-gradient-to-b from-[#481522] to-[#5B1728] text-[#FFF5E4] shadow-lg'
                  : 'border-[#C5A15A]/45 bg-[#FFF5E4] text-[#39241B] shadow-[var(--shadow-soft)]'
              }`}
            >
              <div className="flex flex-col items-center">
                <div className="relative">
                  <div
                    className="pointer-events-none absolute -inset-2 rounded-t-full opacity-45 blur-md"
                    style={{
                      background: featured
                        ? 'radial-gradient(circle, rgba(217,174,84,0.4) 0%, transparent 70%)'
                        : 'radial-gradient(circle, rgba(197,161,90,0.25) 0%, transparent 70%)',
                    }}
                    aria-hidden="true"
                  />
                  <div
                    className={`relative h-32 w-26 overflow-hidden rounded-t-full border ${
                      featured
                        ? 'border-[#D9AE54]/75 bg-[#3B101B]/60'
                        : 'border-[#C5A15A]/55 bg-[#F3EBDD]/80'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${name} classical dance`}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                </div>

                <h2 className="mt-5 font-serif text-2xl font-semibold">{name}</h2>

                <p
                  className={`mt-2 text-xs leading-relaxed ${
                    featured ? 'text-[#FFF5E4]/85' : 'text-[#39241B]/80'
                  }`}
                >
                  {description}
                </p>
              </div>

              <div className="mt-6">
                {featured ? (
                  <button
                    type="button"
                    onClick={() => onNavigate('bharatanatyam')}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#D9AE54] px-6 py-2 text-xs font-semibold text-[#39241B] transition-opacity hover:opacity-90"
                  >
                    Explore
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                ) : (
                  <span className="inline-block rounded-full border border-[#C5A15A]/70 bg-[#F3EBDD] px-5 py-1.5 text-xs font-medium text-[#39241B]/75">
                    Coming Soon
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
