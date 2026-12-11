import React from 'react';
import { Camera, ChevronRight, Heart, ScrollText, Sparkles } from 'lucide-react';
import {
  FloralCorner,
  HeritageBackground,
  KolamPattern,
  LotusDecoration,
  OrnamentalDivider,
  SparkleDecoration,
} from './HeritageDecorations';

const SAGES = [
  { name: 'Bharata Muni', text: 'Natya Shastra' },
  { name: 'Nandikeshvara', text: 'Abhinaya Darpana' },
  { name: 'Abhinavagupta', text: 'Aesthetic Philosophy' },
];

const WHY_MATTER = [
  {
    title: 'Storytelling',
    description: 'Convey stories, characters and events through expressive gestures.',
    icon: ScrollText,
  },
  {
    title: 'Expression',
    description: 'Work with facial expression and body movement to communicate meaning.',
    icon: Heart,
  },
  {
    title: 'Symbolism',
    description: 'Represent objects, nature, deities, relationships and ideas.',
    icon: Sparkles,
  },
  {
    title: 'Cultural Preservation',
    description: 'Help document and carry forward the rich tradition of classical dance.',
    icon: LotusDecoration,
  },
];

export default function HomePage({ onNavigate }) {
  return (
    <div>
      {/* SECTION 1: HERO (Responsive, unified background & identity) */}
      <section
        className="relative overflow-hidden bg-[#481522] bg-cover bg-center text-[#FFF5E4] md:bg-[position:right_top]"
        style={{
          backgroundImage: "url('/images/hero.png')",
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div className="relative z-10 mx-auto grid max-w-5xl items-center gap-8 px-6 pt-10 pb-14 sm:pt-12 sm:pb-16 lg:grid-cols-12 lg:px-8 lg:pt-18 lg:pb-24">
          <div className="md:col-span-7 md:max-w-lg md:translate-x-[24px] md:translate-y-[8px] lg:max-w-none lg:translate-x-[80px] lg:translate-y-[22px]">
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

            <div className="mt-6 flex flex-col items-start gap-2.5 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <button
                type="button"
                onClick={() => onNavigate('dance-forms')}
                className="inline-flex w-64 items-center justify-center gap-2 rounded-full bg-[#C5A15A] px-6 py-2.5 text-sm font-semibold tracking-wide text-[#39241B] shadow-md transition-opacity hover:opacity-90 sm:w-auto"
              >
                Explore Mudras
                <ChevronRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('identify')}
                className="inline-flex w-64 items-center justify-center gap-2 rounded-full border border-[#C5A15A] bg-[#481522]/70 px-6 py-2.5 text-sm font-medium tracking-wide text-[#FFF5E4] transition-colors hover:bg-[#C5A15A]/20 sm:w-auto"
              >
                Identify a Mudra
                <Camera className="h-4 w-4 text-[#C5A15A]" />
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
            className="block h-12 w-full sm:h-16"
          >
            <path
              d="M0 54H360C460 54 510 46 570 36C630 26 675 14 720 8C765 14 810 26 870 36C930 46 980 54 1080 54H1440V72H0V54Z"
              fill="#F3EBDD"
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
            {/* Refined central lotus finial */}
            <path d="M720 15C718 19 718 22.5 720 25C722 22.5 722 19 720 15Z" fill="#C5A15A" />
            <path d="M720 25C715.5 23.5 713 20.5 712 17.5C716 18.5 718.5 21.5 720 25Z" fill="#D9AE54" fillOpacity="0.8" />
            <path d="M720 25C724.5 23.5 727 20.5 728 17.5C724 18.5 721.5 21.5 720 25Z" fill="#D9AE54" fillOpacity="0.8" />
          </svg>
        </div>
      </section>

      {/* SECTION 2: COMPACT HORIZONTAL HERITAGE OF MUDRA */}
      <section
        className="relative bg-[#F3EBDD] py-8 sm:py-10"
        style={{
          backgroundImage: "url('/images/bg2.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div className="pointer-events-none absolute inset-0 bg-[#F3EBDD]/75" aria-hidden="true" />
        <FloralCorner className="pointer-events-none absolute top-2 left-2 h-16 w-16 opacity-30" />
        <FloralCorner className="pointer-events-none absolute top-2 right-2 h-16 w-16 -scale-x-100 opacity-30" />

        <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-8">
          <div className="text-center">
            <p className="text-[11px] font-semibold tracking-[0.26em] uppercase text-[#8C6A2E]">
              Our Cultural Roots
            </p>
            <div className="mt-1.5 flex items-center justify-center gap-2.5">
              <LotusDecoration className="h-5 w-5 text-[#C5A15A]" />
              <h2 className="font-serif text-3xl font-semibold text-[#481522] sm:text-4xl">
                The Heritage of Mudra
              </h2>
              <LotusDecoration className="h-5 w-5 text-[#C5A15A]" />
            </div>
            <p className="mt-1 font-serif text-base font-normal italic text-[#8C6A2E]/90">
              An Ancient Language of Expression
            </p>
            <OrnamentalDivider className="my-3.5" />
          </div>

          {/* 40% Left Intro + 60% Right Scholar Panel */}
          <div className="mt-4 grid items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-left text-sm leading-relaxed text-[#39241B] sm:text-base">
                In classical dance treatises, expressive hand gestures are technically termed{' '}
                <strong><em>hastas</em></strong> (distinct from yogic or ritual mudras). Codified in
                Sanskrit texts, they unite with facial expression (<em>abhinaya</em>) and posture
                to narrate stories and evoke <em>rasa</em>.
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="grid divide-y divide-[#C5A15A]/30 rounded-xl border border-[#C5A15A]/50 bg-[#481522] px-4 py-4 text-center text-[#FFF5E4] shadow-md sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                {SAGES.map((sage) => (
                  <div key={sage.name} className="px-3 py-1.5 sm:py-0">
                    <h3 className="font-serif text-xl font-semibold text-[#FFF5E4]">
                      {sage.name}
                    </h3>
                    <p className="mt-0.5 font-serif text-xs italic text-[#C5A15A]">
                      {sage.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Four Features in One Horizontal Row */}
          <div className="mt-6 grid grid-cols-2 gap-y-4 border-t border-[#C5A15A]/30 pt-5 lg:grid-cols-4 lg:divide-x lg:divide-[#C5A15A]/30">
            {WHY_MATTER.map(({ title, description, icon: Icon }) => (
              <div key={title} className="px-4 text-center">
                <Icon className="mx-auto h-5 w-5 text-[#481522] stroke-[1.5]" />
                <h3 className="mt-1.5 font-serif text-lg font-semibold text-[#481522]">
                  {title}
                </h3>
                <p className="mt-1 text-xs leading-snug text-[#39241B]/85">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: TWO MAIN EXPERIENCES */}
      <section
        className="relative border-t border-[#C5A15A]/35 py-12 sm:py-14"
        style={{
          backgroundImage: "url('/images/bg3.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div className="pointer-events-none absolute inset-0 bg-[#F3EBDD]/35" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-5xl px-6 lg:px-8">
          <div className="grid gap-7 md:grid-cols-2">
            {/* Explore the Mudras */}
            <article className="group heritage-frame flex flex-col overflow-hidden rounded-2xl bg-[#FFF5E4] shadow-lg transition-transform duration-300 hover:-translate-y-1">
              <div className="aspect-[16/9] w-full overflow-hidden bg-[#481522] p-2.5">
                <img
                  src="/images/explore mudras.png"
                  alt="Explore the Mudras"
                  className="h-full w-full rounded-xl object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between bg-[#FFF5E4] p-6">
                <div>
                  <h2 className="font-serif text-3xl font-semibold text-[#481522]">
                    Explore the Mudras
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#39241B]">
                    Discover the traditional vocabulary of Indian classical dance. Explore individual
                    hastas, their meanings and their significance.
                  </p>
                </div>
                <div className="mt-5">
                  <button
                    type="button"
                    onClick={() => onNavigate('dance-forms')}
                    className="inline-flex items-center gap-2 rounded-full bg-[#C5A15A] px-6 py-2.5 text-xs font-semibold tracking-wide text-[#39241B] transition-opacity hover:opacity-90"
                  >
                    Explore Mudras
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </article>

            {/* Identify a Mudra */}
            <article className="group heritage-frame flex flex-col overflow-hidden rounded-2xl bg-[#FFF5E4] shadow-lg transition-transform duration-300 hover:-translate-y-1">
              <div className="aspect-[16/9] w-full overflow-hidden bg-[#263D30] p-2.5">
                <img
                  src="/images/live test mudas.png"
                  alt="Identify a Mudra"
                  className="h-full w-full rounded-xl object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between bg-[#FFF5E4] p-6">
                <div>
                  <h2 className="font-serif text-3xl font-semibold text-[#481522]">
                    Identify a Mudra
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#39241B]">
                    Show your hand gesture to the camera and let Mudra&apos;s recognition system
                    identify it.
                  </p>
                </div>
                <div className="mt-5">
                  <button
                    type="button"
                    onClick={() => onNavigate('identify')}
                    className="inline-flex items-center gap-2 rounded-full bg-[#C5A15A] px-6 py-2.5 text-xs font-semibold tracking-wide text-[#39241B] transition-opacity hover:opacity-90"
                  >
                    Identify a Mudra
                    <Camera className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
