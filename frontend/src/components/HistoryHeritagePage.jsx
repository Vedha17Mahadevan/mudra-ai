import React, { useEffect, useState } from 'react';
import { BookOpen, Flame, Footprints, Heart, Music, Sparkles } from 'lucide-react';
import Breadcrumb from './Breadcrumb';
import { LotusDecoration } from './HeritageDecorations';
import { useLightbox } from './ImageLightbox';
import EvolutionTimeline from './EvolutionTimeline';

function HistoryImage({ src, alt, aspectClass = 'aspect-[4/3]' }) {
  const [failed, setFailed] = useState(false);
  const { openLightbox } = useLightbox();

  useEffect(() => {
    setFailed(false);
  }, [src]);

  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl border border-[#D4A846]/55 bg-[#EFE2C8] shadow-[0_5px_18px_rgba(57,37,31,0.12)] ${aspectClass}`}
    >
      {!failed ? (
        <button
          type="button"
          onClick={(e) => openLightbox({ src, alt, triggerEl: e.currentTarget })}
          className="block h-full w-full cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A846]"
          aria-label={`View ${alt} larger`}
        >
          <img
            src={src}
            alt={alt}
            className="h-full w-full object-cover"
            onError={() => setFailed(true)}
          />
        </button>
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
          <LotusDecoration className="mb-2 h-8 w-8 text-[#D4A846]/70" />
          <p className="font-['Cormorant_Garamond',serif] text-base font-semibold text-[#5A0D17]">
            {alt}
          </p>
          <p className="mt-1 font-['Lato',sans-serif] text-[11px] text-[#39251F]/65">
            {src}
          </p>
        </div>
      )}
    </div>
  );
}

const ORIGINS_CONCEPTS = [
  {
    title: 'Nritta',
    description: 'Pure rhythmic movement.',
    image: '/images/nritta.png',
  },
  {
    title: 'Nritya',
    description: 'Expression through gestures and emotions.',
    image: '/images/nritya.png',
  },
  {
    title: 'Natya',
    description: 'Dramatic storytelling through performance.',
    image: '/images/natya.png',
  },
];

export default function HistoryHeritagePage({ onNavigate }) {
  return (
    <div
      className="relative bg-[#F8F1E3] pb-14 text-[#39251F]"
      style={{
        backgroundImage: "url('/images/bg1.png')",
        backgroundSize: '100% auto',
        backgroundPosition: 'top center',
        backgroundRepeat: 'repeat-y',
      }}
    >
      <div className="pointer-events-none absolute inset-0 bg-[#F8F1E3]/40" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-6xl px-6 pt-5 lg:px-8">
        <Breadcrumb
          items={[
            { label: 'Home', page: 'home' },
            { label: 'History & Heritage' },
          ]}
          onNavigate={onNavigate}
        />

        <header className="mt-4 max-w-3xl">
          <p className="font-['Lato',sans-serif] text-[11px] font-bold uppercase tracking-[3px] text-[#1F5A43]">
            DISCOVER · HISTORY &amp; HERITAGE
          </p>
          <h1 className="mt-2 font-['Cormorant_Garamond',serif] text-4xl font-semibold tracking-tight text-[#5A0D17] sm:text-5xl">
            History &amp; Heritage
          </h1>
          <p className="mt-2 font-['Cormorant_Garamond',serif] text-xl italic text-[#A36D27]">
            Understanding the roots, texts and traditions behind Indian classical dance.
          </p>
          <div className="mt-3 h-px w-24 bg-[#D4A846]/70" aria-hidden="true" />
        </header>

        {/* THE DIVINE ORIGINS OF NĀṬYA (Traditional Account) */}
        <section className="mt-8 border-t border-[#D4A846]/40 pt-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-['Lato',sans-serif] text-[11px] font-bold uppercase tracking-[3px] text-[#92621F]">
                TRADITIONAL ACCOUNT
              </p>
              <h2 className="mt-1.5 font-['Cormorant_Garamond',serif] text-3xl font-semibold text-[#5A0D17]">
                The Divine Origins of Nāṭya
              </h2>
            </div>
            <span className="rounded-full bg-[#1F5A43]/12 px-3.5 py-1 font-['Lato',sans-serif] text-xs font-semibold text-[#1F5A43]">
              Sacred Tradition
            </span>
          </div>

          {/* Three connected illustrations */}
          <div className="relative mt-6">
            <div
              className="pointer-events-none absolute top-1/3 right-[15%] left-[15%] hidden h-[1.5px] bg-[#D4A846]/65 md:block"
              aria-hidden="true"
            />
            <div className="relative grid gap-6 md:grid-cols-3">
              {[
                {
                  src: '/images/brahma-natyaveda.png',
                  title: '1. Lord Brahma',
                  caption: 'Traditional creation of the Nāṭyaveda',
                },
                {
                  src: '/images/bharata-muni-natyashastra.png',
                  title: '2. Bharata Muni',
                  caption: 'Receiving & systematising the knowledge of Nāṭya',
                },
                {
                  src: '/images/shiva-nataraja-tandava.png',
                  title: '3. Lord Shiva as Naṭarāja',
                  caption: "Cosmic Tāṇḍava & Goddess Parvati's Lāsya",
                },
              ].map((item) => (
                <figure key={item.src} className="flex flex-col items-center text-center">
                  <div
                    className="w-full"
                    style={{
                      maskImage: 'radial-gradient(ellipse at center, black 64%, transparent 98%)',
                      WebkitMaskImage: 'radial-gradient(ellipse at center, black 64%, transparent 98%)',
                    }}
                  >
                    <HistoryImage src={item.src} alt={item.title} aspectClass="aspect-[4/3]" />
                  </div>
                  <figcaption className="mt-3">
                    <p className="font-['Cormorant_Garamond',serif] text-lg font-semibold text-[#5A0D17]">
                      {item.title}
                    </p>
                    <p className="font-['Lato',sans-serif] text-xs text-[#39251F]/80">
                      {item.caption}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>

          <div className="mt-8 grid items-start gap-8 lg:grid-cols-[48fr_52fr]">
            {/* Left column — Traditional account */}
            <div>
              <h3 className="font-['Cormorant_Garamond',serif] text-2xl font-semibold text-[#5A0D17]">
                The Divine Origins of Dance
              </h3>
              <div className="mt-3 space-y-3 font-['Lato',sans-serif] text-[15px] leading-[1.7] text-[#39251F]">
                <p>
                  According to traditional Hindu accounts, the origins of Nāṭya (dramatic art) are
                  associated with Lord Brahma, who created the Nāṭyaveda as a form of knowledge that
                  could communicate wisdom and human experience through performance.
                </p>
                <p>
                  Brahma entrusted this knowledge to Bharata Muni, who systematised and presented the art
                  through the tradition associated with the Nāṭyaśāstra.
                </p>
              </div>

              <div className="my-5 h-px w-20 bg-[#D4A846]/65" aria-hidden="true" />

              <h3 className="font-['Cormorant_Garamond',serif] text-2xl font-semibold text-[#5A0D17]">
                Tāṇḍava and Lāsya
              </h3>
              <div className="mt-3 space-y-3 font-['Lato',sans-serif] text-[15px] leading-[1.7] text-[#39251F]">
                <p>
                  Lord Shiva is revered as <strong className="text-[#5A0D17]">Naṭarāja</strong>, the
                  cosmic dancer. His{' '}
                  <span className="font-semibold text-[#5A0D17] underline decoration-[#D4A846]/70 underline-offset-4">
                    Tāṇḍava
                  </span>{' '}
                  represents powerful, dynamic movement and cosmic energy.
                </p>
                <p>
                  Goddess Parvati is traditionally associated with{' '}
                  <span className="font-semibold text-[#5A0D17] underline decoration-[#D4A846]/70 underline-offset-4">
                    Lāsya
                  </span>
                  , expressing grace, delicacy and beauty. Together, these divine traditions represent the
                  expressive range of Indian dance, from powerful movement to graceful expression.
                </p>
              </div>
            </div>

            {/* Right column — Elements Drawn from the Four Vedas */}
            <div className="rounded-2xl border border-[#D4A846]/45 bg-[#EFE2C8]/75 p-5">
              <p className="font-['Lato',sans-serif] text-[11px] font-bold uppercase tracking-[2.5px] text-[#92621F]">
                Elements Drawn from the Four Vedas
              </p>

              <div className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {[
                  { term: 'Pathya', meaning: 'Spoken word', veda: 'Rigveda', icon: BookOpen },
                  { term: 'Gīta', meaning: 'Music and song', veda: 'Samaveda', icon: Music },
                  { term: 'Abhinaya', meaning: 'Expression & representation', veda: 'Yajurveda', icon: Sparkles },
                  { term: 'Rasa', meaning: 'Aesthetic experience', veda: 'Atharvaveda', icon: Heart },
                ].map((v) => {
                  const Icon = v.icon;
                  return (
                    <div
                      key={v.term}
                      className="rounded-xl border border-[#D4A846]/35 bg-[#F8F1E3]/80 p-3.5"
                    >
                      <div className="flex items-center gap-2">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#1F5A43]/12 text-[#1F5A43]">
                          <Icon className="h-3.5 w-3.5" />
                        </span>
                        <span className="font-['Cormorant_Garamond',serif] text-lg font-bold text-[#5A0D17]">
                          {v.term}
                        </span>
                      </div>
                      <p className="mt-1.5 font-['Lato',sans-serif] text-xs text-[#39251F]/90">
                        {v.meaning}
                      </p>
                      <p className="mt-0.5 font-['Lato',sans-serif] text-[11px] font-semibold text-[#92621F]">
                        {v.veda}
                      </p>
                    </div>
                  );
                })}
              </div>

              <figure className="mt-4">
                <HistoryImage
                  src="/images/four-vedas-natyaveda.png"
                  alt="Elements of Nāṭyaveda drawn from the four Vedas"
                  aspectClass="aspect-[21/9]"
                />
                <figcaption className="mt-1.5 text-center font-['Lato',sans-serif] text-[11px] text-[#39251F]/75">
                  Pathya, Gīta, Abhinaya and Rasa drawn from the four Vedas
                </figcaption>
              </figure>

              <p className="mt-3 border-t border-[#D4A846]/35 pt-2.5 font-['Cormorant_Garamond',serif] text-sm italic text-[#5A0D17]/80">
                This is a traditional sacred account of dance&apos;s origins.
              </p>
            </div>
          </div>
        </section>

        {/* A. ORIGINS OF INDIAN CLASSICAL DANCE */}
        <section className="mt-8 grid items-center gap-8 border-t border-[#D4A846]/40 pt-8 lg:grid-cols-[54fr_46fr]">
          <div>
            <p className="font-['Lato',sans-serif] text-[11px] font-bold uppercase tracking-[3px] text-[#92621F]">
              A. ORIGINS OF INDIAN CLASSICAL DANCE
            </p>
            <h2 className="mt-2 font-['Cormorant_Garamond',serif] text-3xl font-semibold text-[#5A0D17]">
              A Living Tradition Through the Ages
            </h2>
            <div className="mt-4 space-y-4 font-['Lato',sans-serif] text-[16px] leading-[1.7] text-[#39251F]">
              <p>
                Indian classical dance has evolved through centuries of artistic, cultural and regional
                traditions. Its history is reflected in ancient literature, temple sculptures, performance
                practices and the communities that preserved these art forms.
              </p>
              <p>
                Dance developed as more than movement. It became a way to express devotion, communicate
                stories, portray human emotions and celebrate cultural identity. Through rhythm, gestures,
                facial expressions and expressive movement, generations of dancers have carried these
                traditions forward.
              </p>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {ORIGINS_CONCEPTS.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-[#D4A846]/45 bg-[#EFE2C8]/75 p-3.5"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="h-8 w-8 shrink-0 overflow-hidden rounded-full border border-[#D4A846]/60 bg-[#F8F1E3]">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-cover"
                      />
                    </span>
                    <h3 className="font-['Cormorant_Garamond',serif] text-lg font-semibold text-[#5A0D17]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-1.5 font-['Lato',sans-serif] text-xs leading-relaxed text-[#39251F]/90">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <HistoryImage
            src="/images/origins-indian-classical-dance.png"
            alt="Historical Indian classical dance scene with dancers, musicians and traditional architecture"
          />
        </section>

        {/* B. HISTORICAL TEXTS & TRADITIONS */}
        <section className="mt-10 border-t border-[#D4A846]/40 pt-8">
          <div className="max-w-3xl">
            <p className="font-['Lato',sans-serif] text-[11px] font-bold uppercase tracking-[3px] text-[#92621F]">
              B. HISTORICAL TEXTS &amp; TRADITIONS
            </p>
            <h2 className="mt-2 font-['Cormorant_Garamond',serif] text-3xl font-semibold text-[#5A0D17]">
              The Texts That Shaped the Art
            </h2>
            <p className="mt-3 font-['Lato',sans-serif] text-[16px] leading-[1.7] text-[#39251F]">
              Indian classical dance traditions are supported by important Sanskrit treatises that document
              performance, expression, movement and gesture.
            </p>
          </div>

          <div className="mt-7 grid gap-8 md:grid-cols-2">
            {/* Nāṭyaśāstra */}
            <article className="flex flex-col">
              <HistoryImage
                src="/images/natya-shastra.png"
                alt="Illustrated manuscript or historical depiction of Bharata Muni teaching performing arts"
                aspectClass="aspect-[16/10]"
              />
              <h3 className="mt-4 font-['Cormorant_Garamond',serif] text-2xl font-semibold text-[#5A0D17]">
                Nāṭyaśāstra — Bharata Muni
              </h3>
              <div className="mt-2.5 space-y-3 font-['Lato',sans-serif] text-[15px] leading-[1.7] text-[#39251F]">
                <p>
                  The Nāṭyaśāstra is a foundational Sanskrit treatise on drama, dance, music and
                  performance. Traditionally attributed to Bharata, it discusses movement, expression,
                  aesthetics and the relationship between performer and audience.
                </p>
                <p>
                  Its ideas include the concepts of <strong className="text-[#5A0D17]">Rasa</strong>{' '}
                  (aesthetic experience) and <strong className="text-[#5A0D17]">Bhāva</strong> (expressed
                  emotion), which remain important to understanding Indian classical performance.
                </p>
              </div>
            </article>

            {/* Abhinaya Darpana */}
            <article className="flex flex-col">
              <HistoryImage
                src="/images/abhinaya-darpana.png"
                alt="Illustrated manuscript or dancer demonstrating traditional Hasta gestures"
                aspectClass="aspect-[16/10]"
              />
              <h3 className="mt-4 font-['Cormorant_Garamond',serif] text-2xl font-semibold text-[#5A0D17]">
                Abhinaya Darpana — Nandikeśvara
              </h3>
              <div className="mt-2.5 space-y-3 font-['Lato',sans-serif] text-[15px] leading-[1.7] text-[#39251F]">
                <p>
                  The Abhinaya Darpana is an important Sanskrit text on expressive performance. It describes
                  aspects of Abhinaya, including bodily expression, gestures, facial movements and the use
                  of the hands.
                </p>
                <p>
                  It is particularly relevant to the study of{' '}
                  <strong className="text-[#5A0D17]">Hasta gestures</strong>, providing descriptions of hand
                  positions and their expressive applications in dance.
                </p>
              </div>
            </article>
          </div>

          {/* Preserving Traditional Knowledge */}
          <div className="mt-8 border-t border-[#D4A846]/30 pt-6">
            <h3 className="font-['Cormorant_Garamond',serif] text-2xl font-semibold text-[#5A0D17]">
              Preserving Traditional Knowledge
            </h3>
            <p className="mt-2 max-w-4xl font-['Lato',sans-serif] text-[15.5px] leading-[1.7] text-[#39251F]">
              These texts, together with regional teaching traditions and the knowledge passed from gurus to
              students, have helped preserve and interpret India&apos;s classical performing arts across
              generations.
            </p>
          </div>

          {/* Closing thought */}
          <div className="mt-6 flex items-center justify-between gap-4 rounded-xl border border-[#D4A846]/65 bg-[#5A0D17] px-6 py-4 shadow-sm">
            <LotusDecoration className="hidden h-5 w-5 shrink-0 text-[#D4A846] sm:block" />
            <p className="mx-auto text-center font-['Cormorant_Garamond',serif] text-xl italic text-[#F8F1E3]">
              Every gesture carries a story. Every movement preserves a tradition.
            </p>
            <LotusDecoration className="hidden h-5 w-5 shrink-0 text-[#D4A846] sm:block" />
          </div>
        </section>

        <EvolutionTimeline />
      </div>
    </div>
  );
}
