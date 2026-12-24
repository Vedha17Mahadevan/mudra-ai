import React from 'react';
import {
  Camera,
  ChevronRight,
  Crown,
  Heart,
  Music,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { LotusDecoration, OrnamentalDivider } from './HeritageDecorations';

const ABHINAYA_FORMS = [
  {
    title: 'Āṅgika Abhinaya',
    description:
      'Expression through the body, including hand gestures, facial expressions and movements.',
    accent: 'burgundy',
    image: '/images/abhinaya-angika.png',
    imageLabel: 'Āṅgika Abhinaya',
  },
  {
    title: 'Vācika Abhinaya',
    description:
      'Expression through speech, dialogue, music and vocal elements.',
    accent: 'green',
    image: '/images/abhinaya-vachika.png',
    imageLabel: 'Vācika Abhinaya',
  },
  {
    title: 'Āhārya Abhinaya',
    description:
      'Expression through costume, makeup, ornaments and stage appearance.',
    accent: 'burgundy',
    image: '/images/abhinaya-aharya.png',
    imageLabel: 'Āhārya Abhinaya',
  },
  {
    title: 'Sāttvika Abhinaya',
    description:
      'Expression through inner emotions and their outward manifestations.',
    accent: 'green',
    image: '/images/abhinaya-sattvika.png',
    imageLabel: 'Sāttvika Abhinaya',
  },
];

const PATHWAYS = [
  {
    title: 'Explore Dance Forms',
    description:
      "Discover India's classical dance traditions, their origins, distinctive styles and cultural identities.",
    buttonLabel: 'Explore Dance Forms',
    route: 'dance-forms',
    accent: 'burgundy',
    image: '/images/pathway-dance-forms.png',
    imageLabel: 'Classical Dance Traditions',
  },
  {
    title: 'Explore Mudras',
    description:
      'Learn about the expressive hand gestures, their formations, meanings and applications across classical dance.',
    buttonLabel: 'Explore Mudras',
    route: 'explore-mudras',
    accent: 'green',
    image: '/images/explore mudras.png',
    imageLabel: 'Classical Hasta Gestures',
  },
  {
    title: 'Identify a Mudra',
    description:
      'Use your camera to perform a hand gesture and discover which Mudra the recognition system identifies.',
    buttonLabel: 'Identify a Mudra',
    route: 'identify',
    accent: 'burgundy',
    image: '/images/live test mudas.png',
    imageLabel: 'Live Camera Recognition',
  },
];

function HeritageFeatureCard({
  title,
  description,
  image,
  imageLabel,
  imageHint,
  accent = 'burgundy',
  buttonLabel,
  onAction,
}) {
  const backingClass = accent === 'green' ? 'bg-[#263D30]' : 'bg-[#59172A]';

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#B98532]/50 bg-[#FFF3DD] shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className={`${backingClass} p-2.5`}>
        <div
          className="aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#EFE3CE]/15"
          style={{
            border: '1px solid rgba(185, 133, 50, 0.45)',
            boxShadow: '0 5px 18px rgba(57, 37, 31, 0.12)',
          }}
        >
          {image ? (
            <img
              src={image}
              alt={imageLabel || title}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          ) : (
            <div
              className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#EFE3CE]/90 via-[#F7EFE0]/95 to-[#E6D5B8]/90 p-4 text-center"
              data-image-placeholder={imageHint}
            >
              <LotusDecoration className="mb-2 h-8 w-8 text-[#B98532]/65" />
              <p className="font-['Cormorant_Garamond',serif] text-sm font-semibold text-[#59172A]/80">
                {imageLabel || title}
              </p>
              {imageHint && (
                <p className="mt-0.5 text-[10px] tracking-wide text-[#39251F]/55">
                  {imageHint}
                </p>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-['Cormorant_Garamond',serif] text-[1.35rem] font-semibold leading-snug text-[#59172A]">
          {title}
        </h3>
        <p className="mt-2 flex-1 font-['Lato',sans-serif] text-sm leading-relaxed text-[#39251F]/90">
          {description}
        </p>
        {buttonLabel && onAction && (
          <button
            type="button"
            onClick={onAction}
            className="mt-5 inline-flex items-center gap-1.5 self-start rounded-full bg-[#B98532] px-5 py-2 text-sm font-semibold text-[#FFF3DD] shadow-sm transition-colors hover:bg-[#A37328]"
          >
            {buttonLabel}
            <ChevronRight className="h-4 w-4" />
          </button>
        )}
      </div>
    </article>
  );
}

function ImagePlaceholder({ label, hint, className = 'aspect-[4/3]' }) {
  return (
    <div
      className={`relative flex w-full flex-col items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-[#EFE3CE] via-[#F7EFE0] to-[#E6D5B8] p-6 text-center shadow-sm ${className}`}
      data-image-placeholder={hint}
    >
      <LotusDecoration className="mb-3 h-10 w-10 text-[#8C6A2E]/45" />
      <p className="font-serif text-sm font-medium tracking-wide text-[#481522]/75">
        {label}
      </p>
      <p className="mt-1 text-[11px] tracking-wide text-[#5C3D2E]/55">
        {hint}
      </p>
    </div>
  );
}

export default function HomePage({ onNavigate }) {
  return (
    <div>
      {/* SECTION 1: HERO (Preserved) */}
      <section
        className="relative overflow-hidden bg-[#481522] bg-cover bg-center text-[#FFF5E4] md:bg-[position:right_top]"
        style={{
          backgroundImage: "url('/images/hero.png')",
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div className="relative z-10 mx-auto grid max-w-5xl items-center gap-8 px-6 pt-10 pb-14 sm:pt-12 sm:pb-16 lg:grid-cols-12 lg:px-8 lg:pt-18 lg:pb-24">
          <div className="md:col-span-7 md:max-w-lg md:translate-x-[24px] lg:max-w-none lg:translate-x-[80px] lg:-translate-y-1">
            <h1 className="font-serif text-[2rem] font-semibold leading-[1.1] tracking-tight text-[#FFF5E4] sm:text-4xl lg:text-[3rem]">
              The Language of Hands.
              <br />
              The Heritage of Dance.
            </h1>

            <OrnamentalDivider className="my-4 justify-start" />

            <p className="max-w-md text-[15px] leading-relaxed text-[#F3EBDD]/95 sm:text-base">
              Discover the beauty, meaning and expression of Indian classical dance mudras
              through an interactive digital learning experience.
            </p>

            <div className="mt-4 grid max-w-md grid-cols-1 gap-2 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => onNavigate('dance-forms')}
                className="group inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-[10px] border border-[#C5A15A]/75 bg-[#481522]/85 px-3.5 py-2 font-['Lato',sans-serif] text-[12.5px] font-semibold tracking-wide text-[#FFF5E4] shadow-[0_4px_14px_rgba(24,4,8,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E2C27D] hover:bg-[#C5A15A] hover:text-[#39121B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E2C27D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#481522]"
              >
                <svg className="h-3.5 w-3.5 shrink-0 text-[#C5A15A] transition-colors group-hover:text-[#39121B]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <circle cx="12" cy="4.2" r="2" />
                  <path d="M9.5 8.5c1.6-.6 3.4-.6 5 0l2.8 2.2-1.2 1.5-2.1-1.6v3.6l2.4 5.8-1.9.8-2.1-4.8-1.9 4.8-1.9-.8 2.4-5.8V10.6L8.9 12.2 7.7 10.7l1.8-2.2z" />
                </svg>
                <span>Discover Dance Forms</span>
                <ChevronRight className="h-3.5 w-3.5 shrink-0 text-[#C5A15A] transition-colors group-hover:text-[#39121B]" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('history-heritage')}
                className="group inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-[10px] border border-[#C5A15A]/75 bg-[#481522]/85 px-3.5 py-2 font-['Lato',sans-serif] text-[12.5px] font-semibold tracking-wide text-[#FFF5E4] shadow-[0_4px_14px_rgba(24,4,8,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E2C27D] hover:bg-[#C5A15A] hover:text-[#39121B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E2C27D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#481522]"
              >
                <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#C5A15A] transition-colors group-hover:text-[#39121B]" />
                <span>Discover Heritage</span>
                <ChevronRight className="h-3.5 w-3.5 shrink-0 text-[#C5A15A] transition-colors group-hover:text-[#39121B]" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('explore-mudras')}
                className="group inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-[10px] border border-[#C5A15A]/75 bg-[#481522]/85 px-3.5 py-2 font-['Lato',sans-serif] text-[12.5px] font-semibold tracking-wide text-[#FFF5E4] shadow-[0_4px_14px_rgba(24,4,8,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E2C27D] hover:bg-[#C5A15A] hover:text-[#39121B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E2C27D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#481522]"
              >
                <LotusDecoration className="h-3.5 w-3.5 shrink-0 text-[#C5A15A] transition-colors group-hover:text-[#39121B]" />
                <span>Learn Mudras</span>
                <ChevronRight className="h-3.5 w-3.5 shrink-0 text-[#C5A15A] transition-colors group-hover:text-[#39121B]" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('identify')}
                className="group inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-[10px] border border-[#C5A15A]/75 bg-[#481522]/85 px-3.5 py-2 font-['Lato',sans-serif] text-[12.5px] font-semibold tracking-wide text-[#FFF5E4] shadow-[0_4px_14px_rgba(24,4,8,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E2C27D] hover:bg-[#C5A15A] hover:text-[#39121B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E2C27D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#481522]"
              >
                <Camera className="h-3.5 w-3.5 shrink-0 text-[#C5A15A] transition-colors group-hover:text-[#39121B]" />
                <span>Practice Mudras</span>
                <ChevronRight className="h-3.5 w-3.5 shrink-0 text-[#C5A15A] transition-colors group-hover:text-[#39121B]" />
              </button>
            </div>
          </div>

          <div className="mt-4 flex justify-center md:col-span-5 md:mt-16 md:translate-x-7 md:justify-end lg:translate-x-0">
            <img
              src="/images/anim.gif"
              alt="Classical dance mudra illustration"
              className="max-h-[240px] w-auto object-contain md:max-h-none md:w-full md:max-w-none md:scale-150"
            />
          </div>
        </div>

        {/* Scalloped / Temple-Arch Curved Transition into Warm Parchment */}
        <div className="relative z-10 -mb-px w-full overflow-hidden leading-none" aria-hidden="true">
          <svg
            viewBox="0 0 1440 72"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
            className="block h-12 w-full translate-x-[2px] sm:h-16"
          >
            <defs>
              <pattern id="arch-bg1" patternUnits="userSpaceOnUse" width="1440" height="900">
                <image href="/images/bg1.png" x="20" y="0" width="1440" height="900" preserveAspectRatio="xMidYMin slice" />
              </pattern>
            </defs>
            <path
              d="M0 54H360C460 54 510 46 570 36C630 26 675 14 720 8C765 14 810 26 870 36C930 46 980 54 1080 54H1440V72H0V54Z"
              fill="url(#arch-bg1)"
            />
            <path
              d="M0 54H360C460 54 510 46 570 36C630 26 675 14 720 8C765 14 810 26 870 36C930 46 980 54 1080 54H1440V72H0V54Z"
              fill="#F3EBDD"
              fillOpacity="0.35"
            />
            <path
              d="M0 54H360C460 54 510 46 570 36C630 26 675 14 720 8C765 14 810 26 870 36C930 46 980 54 1080 54H1440"
              stroke="#C5A15A"
              strokeWidth="1.5"
            />
            <path
              d="M0 59H360C460 59 510 51 570 41C630 31 675 19 720 13C765 19 810 31 870 41C930 51 980 59 1080 59H1440"
              stroke="#C5A15A"
              strokeWidth="0.75"
              strokeOpacity="0.55"
            />
            <path d="M720 15C718 19 718 22.5 720 25C722 22.5 722 19 720 15Z" fill="#C5A15A" />
            <path d="M720 25C715.5 23.5 713 20.5 712 17.5C716 18.5 718.5 21.5 720 25Z" fill="#D9AE54" fillOpacity="0.8" />
            <path d="M720 25C724.5 23.5 727 20.5 728 17.5C724 18.5 721.5 21.5 720 25Z" fill="#D9AE54" fillOpacity="0.8" />
          </svg>
        </div>
      </section>

      {/* CONTINUOUS HERITAGE & EDITORIAL BACKGROUND */}
      <div
        className="relative -mt-4 bg-[#F3EBDD] pt-4"
        style={{
          backgroundImage: "url('/images/bg1.png')",
          backgroundSize: '100% auto',
          backgroundPosition: 'top center',
          backgroundRepeat: 'repeat-y',
        }}
      >
        <div className="pointer-events-none absolute inset-0 bg-[#F3EBDD]/35" aria-hidden="true" />

        {/* EDITORIAL SECTION 1 — THE LANGUAGE OF MUDRAS */}
        <section className="relative z-10 pt-6 pb-8 sm:pt-8 sm:pb-11">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 lg:grid-cols-[54fr_46fr] lg:gap-12 lg:px-8">
            <div>
              <div className="flex items-center gap-2.5">
                <p className="font-['Lato',sans-serif] text-[11px] font-bold uppercase tracking-[3px] text-[#92621F]">
                  INTRODUCTION
                </p>
                <span className="h-px w-8 bg-[#B98532]/75" aria-hidden="true" />
                <LotusDecoration className="h-4 w-4 text-[#B98532]" />
              </div>

              <h2 className="mt-3 font-['Cormorant_Garamond',serif] text-3xl font-semibold tracking-tight text-[#59172A] sm:text-4xl lg:whitespace-nowrap lg:text-[2.65rem]">
                The Language of Mudras
              </h2>

              <p className="mt-2 font-['Cormorant_Garamond',serif] text-xl font-medium italic text-[#A36D27]">
                Where Every Gesture Tells a Story
              </p>
              <div className="mt-2.5 h-px w-24 bg-[#B98532]/70" aria-hidden="true" />

              <div className="mt-6 max-w-xl space-y-5 font-['Lato',sans-serif] text-[17px] font-normal leading-[1.7] text-[#39251F]">
                <p>
                  In Indian classical dance, the hands are powerful instruments of expression. Known as{' '}
                  <em className="font-medium text-[#76263A]">Hastas</em> or{' '}
                  <em className="font-medium text-[#76263A]">Mudras</em>, these gestures communicate ideas,
                  objects, actions and emotions through carefully shaped movements.
                </p>
                <p>
                  Across India&apos;s classical dance traditions,{' '}
                  <em className="font-medium text-[#76263A]">Mudras</em> form an expressive visual language,
                  bringing together movement, expression and storytelling. They allow dancers to communicate
                  meaning beyond spoken words, making every gesture an integral part of the performance.
                </p>
              </div>
            </div>

            <div>
              {/* Intended image: Expressive Indian classical dance hand gestures (/images/intro-language-of-mudras.jpg) */}
              <div
                className="aspect-[4/3] w-full overflow-hidden rounded-2xl bg-gradient-to-br from-[#EFE3CE] via-[#F7EFE0] to-[#E6D5B8]"
                style={{
                  border: '1px solid rgba(185, 133, 50, 0.45)',
                  boxShadow: '0 5px 18px rgba(57, 37, 31, 0.12)',
                }}
              >
                <img
                  src="/images/intro-language-of-mudras.png"
                  alt="Expressive Indian classical dance hand gestures"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* EDITORIAL SECTION 2 — UNDERSTANDING MUDRAS */}
        <section className="relative z-10 py-8 sm:py-11">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 lg:grid-cols-12 lg:px-8">
            <div className="order-2 lg:order-1 lg:col-span-5">
              <div
                className="aspect-[4/3] w-full overflow-hidden rounded-2xl"
                style={{
                  border: '1px solid rgba(185, 133, 50, 0.45)',
                  boxShadow: '0 5px 18px rgba(57, 37, 31, 0.12)',
                }}
              >
                <img
                  src="/images/understanding-mudras.png"
                  alt="Understanding Hasta Formations"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="order-1 lg:order-2 lg:col-span-7">
              <p className="text-[11px] font-semibold tracking-[0.26em] uppercase text-[#8C6A2E]">
                WHAT ARE MUDRAS?
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#481522] sm:text-4xl">
                More Than Hand Gestures
              </h2>
              <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-[#39241B]/90">
                <p>
                  A Mudra is a meaningful gesture formed through the hands and fingers. In Indian classical
                  dance, these gestures are used individually or in combinations to represent the world around
                  us — from nature and everyday objects to characters, actions and emotions.
                </p>
                <p>
                  Their meaning is shaped not only by the hand position but also by movement, facial
                  expression, eye movements and the context of the performance.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* EDITORIAL SECTION 3 — WHY MUDRAS MATTER */}
        <section className="relative z-10 py-8 sm:py-11">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-7">
              <p className="text-[11px] font-semibold tracking-[0.26em] uppercase text-[#8C6A2E]">
                SIGNIFICANCE
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#481522] sm:text-4xl">
                A Language Beyond Words
              </h2>
              <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-[#39241B]/90">
                <p>
                  Mudras help transform dance movements into meaningful communication. They enable performers
                  to narrate stories, portray characters and convey ideas to an audience without relying
                  entirely on spoken language.
                </p>
                <p>
                  Through the coordination of gestures, expressions and movement, they enrich the
                  storytelling experience and give Indian classical dance its distinctive expressive
                  vocabulary.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div
                className="aspect-[4/3] w-full overflow-hidden rounded-2xl"
                style={{
                  border: '1px solid rgba(185, 133, 50, 0.45)',
                  boxShadow: '0 5px 18px rgba(57, 37, 31, 0.12)',
                }}
              >
                <img
                  src="/images/why-mudras-matter.png"
                  alt="Storytelling Through Gesture"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* EDITORIAL SECTION 4 — MUDRAS AND ABHINAYA */}
        <section className="relative z-10 py-8 sm:py-11">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-[11px] font-semibold tracking-[0.26em] uppercase text-[#8C6A2E]">
                EXPRESSION IN CLASSICAL DANCE
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#481522] sm:text-4xl">
                Bringing Expression to Life
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#39241B]/90">
                Abhinaya is the art of communicating meaning and emotion to an audience. In Indian classical
                dance, it brings together four interconnected forms of expression.
              </p>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {ABHINAYA_FORMS.map((item) => (
                <HeritageFeatureCard
                  key={item.title}
                  title={item.title}
                  description={item.description}
                  image={item.image}
                  accent={item.accent}
                  imageLabel={item.imageLabel}
                />
              ))}
            </div>

            <div
              className="mx-auto mt-8 flex max-w-4xl items-center justify-between gap-5 rounded-2xl border border-[#B98532]/65 bg-[#59172A] px-6 py-5 shadow-[0_6px_20px_rgba(57,37,31,0.16)] sm:px-8 sm:py-5"
            >
              <LotusDecoration className="hidden h-5 w-5 shrink-0 text-[#C5A15A]/85 sm:block" />
              <p className="text-center font-['Cormorant_Garamond',serif] text-lg italic leading-relaxed text-[#FFF3DD] sm:text-[1.2rem]">
                Mudras are an important part of{' '}
                <span className="font-semibold text-[#C5A15A]">Āṅgika Abhinaya</span>. Together with
                facial expressions, eye movements and body language, they help bring the meaning and
                emotion of a performance to life.
              </p>
              <LotusDecoration className="hidden h-5 w-5 shrink-0 text-[#C5A15A]/85 sm:block" />
            </div>
          </div>
        </section>

        {/* EDITORIAL SECTION 5 — A LIVING CULTURAL HERITAGE */}
        <section className="relative z-10 py-8 sm:py-11">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 lg:grid-cols-12 lg:px-8">
            <div className="order-2 lg:order-1 lg:col-span-5">
              <div
                className="aspect-[4/3] w-full overflow-hidden rounded-2xl"
                style={{
                  border: '1px solid rgba(185, 133, 50, 0.45)',
                  boxShadow: '0 5px 18px rgba(57, 37, 31, 0.12)',
                }}
              >
                <img
                  src="/images/cultural-heritage.png"
                  alt="Classical Treatises and Living Tradition"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="order-1 lg:order-2 lg:col-span-7">
              <p className="text-[11px] font-semibold tracking-[0.26em] uppercase text-[#8C6A2E]">
                HISTORY AND TRADITION
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#481522] sm:text-4xl">
                An Art Preserved Through Generations
              </h2>
              <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-[#39241B]/90">
                <p>
                  Indian classical dance is shaped by centuries of artistic traditions, knowledge and
                  performance practices. Texts such as the <em>Nāṭyaśāstra</em>, traditionally attributed to
                  Bharata, and the <em>Abhinaya Darpana</em>, attributed to Nandikeśvara, preserve important
                  principles of dance, movement, gesture and expression.
                </p>
                <p>
                  Passed down through generations of teachers and performers, these traditions continue to
                  inspire dancers while preserving the rich cultural heritage of Indian performing arts.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* THREE NAVIGATION PATHWAYS */}
        <section className="relative z-10 pt-8 pb-12 sm:pt-11 sm:pb-14">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-[11px] font-semibold tracking-[0.26em] uppercase text-[#8C6A2E]">
                YOUR JOURNEY BEGINS HERE
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#481522] sm:text-4xl">
                Discover. Understand. Experience.
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#39241B]/90">
                Explore the world of Indian classical dance through its forms, gestures and expressive
                traditions. Discover the cultural knowledge behind each movement, learn the language of
                Mudras and experience how technology can help you recognise them.
              </p>
            </div>

            <div className="mt-10 grid gap-7 md:grid-cols-3">
              {PATHWAYS.map((card) => (
                <HeritageFeatureCard
                  key={card.title}
                  title={card.title}
                  description={card.description}
                  image={card.image}
                  imageLabel={card.imageLabel}
                  imageHint={card.imageHint}
                  accent={card.accent}
                  buttonLabel={card.buttonLabel}
                  onAction={() => onNavigate(card.route)}
                />
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
