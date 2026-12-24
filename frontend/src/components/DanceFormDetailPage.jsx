import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Crown,
  Feather,
  Flame,
  Footprints,
  Gem,
  Hand,
  Landmark,
  MapPin,
  Music,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import Breadcrumb from './Breadcrumb';
import { LotusDecoration } from './HeritageDecorations';
import { useLightbox } from './ImageLightbox';

const HERO_IMAGES = {
  bharatanatyam: '/images/bharatanatyam/bharatanatyam-header.png',
  kathak: '/images/kathak/kathak header.png',
  kathakali: '/images/kathakali/kathakali header.png',
  kuchipudi: '/images/kuchipudi/kuchipudi header.png',
  manipuri: '/images/manipuri/manipuri header.png',
  mohiniyattam: '/images/mohiniyattam/mohiniyattam header.png',
  odissi: '/images/odissi/odissi header.png',
  sattriya: '/images/sattriya/sattriya header.png',
};

const MINI_ICONS_BY_FORM = {
  bharatanatyam: {
    araimandi: '/images/bharatanatyam/araimandi.png',
    adavus: '/images/bharatanatyam/adavu.png',
    nritta: '/images/bharatanatyam/nritta.png',
    nritya: '/images/bharatanatyam/nritya.png',
    natya: '/images/bharatanatyam/natya.png',
    'pleated sari-style costume': '/images/bharatanatyam/pleated saree.png',
    'temple jewellery': '/images/bharatanatyam/temple jewellery.png',
    'waist belt': '/images/bharatanatyam/waistbelt.png',
    'head ornaments': '/images/bharatanatyam/headset.png',
  },
  kathak: {
    'tatkar footwork': '/images/kathak/Tatkar footwork.png',
    chakkars: '/images/kathak/chakkars.png',
    tukras: '/images/kathak/tukras.png',
    todas: '/images/kathak/todas.png',
    parans: '/images/kathak/parans.png',
    tihai: '/images/kathak/Kathak Tihai_ Threefold Finale.png',
  },
  kathakali: {
    'codified hand gestures': '/images/kathakali/Codified hand gestures.png',
    'controlled eye movement': '/images/kathakali/controlled eye movement.png',
    'facial expression': '/images/kathakali/facial expression.png',
    'body positions': '/images/kathakali/body positions.png',
    'layered skirts': '/images/kathakali/Layered skirts.png',
    'structured jackets': '/images/kathakali/structured jacket.png',
  },
  kuchipudi: {
    abhinaya: '/images/kuchipudi/abhinaya.png',
    'fluid movement': '/images/kuchipudi/fluid movement.png',
    'rhythmic passages': '/images/kuchipudi/rhythmic passages.png',
    'pleated fan': '/images/kuchipudi/pleated fan.png',
  },
  odissi: {
    tribhanga: '/images/odissi/Tribhanga.png',
    chowka: '/images/odissi/chowka.png',
    'torso articulation': '/images/odissi/torso articulation.png',
    'fluid transitions': '/images/odissi/fluid transition.png',
    'rhythmic footwork': '/images/odissi/rhythmic footwork.png',
    'odisha silk': '/images/odissi/odisha silk.png',
    'silver jewellery': '/images/odissi/silver jewellery.png',
    silver: '/images/odissi/silver jewellery.png',
  },
  manipuri: {
    rounded: '/images/manipuri/Rounded.png',
    soft: '/images/manipuri/soft.png',
    'continuous movements': '/images/manipuri/continuous movement.png',
    'delicate footwork': '/images/manipuri/footwork.png',
    footwork: '/images/manipuri/footwork.png',
  },
  mohiniyattam: {
    'gentle swaying': '/images/mohiniyattam/gentle swaying.png',
    'circular movements': '/images/mohiniyattam/circular movement.png',
    'soft footwork': '/images/mohiniyattam/foot work.png',
    'lasya expression': '/images/mohiniyattam/lasya.png',
    'gold-toned jewellery': '/images/mohiniyattam/gold-toned jewellery.png',
    'side bun': '/images/mohiniyattam/side bun.png',
  },
  sattriya: {
    nritta: '/images/sattriya/Nritta.png',
    'nritya and natya': '/images/sattriya/nritya and natya.png',
    gestures: '/images/sattriya/gestures.png',
    'codified movement': '/images/sattriya/codified movement.png',
    'pat or muga silk': '/images/sattriya/Pat or Muga silk.png',
  },
};

function slotImagePath(formId, slotKey) {
  return `/images/${formId}/${formId}-${slotKey}.png`;
}

function findMiniIcon(formId, tag) {
  const dict = MINI_ICONS_BY_FORM[formId];
  if (!dict || !tag) return null;
  const lower = tag.toLowerCase();
  if (dict[lower]) return dict[lower];
  const matchedKey = Object.keys(dict).find((k) => lower.includes(k) || k.includes(lower));
  return matchedKey ? dict[matchedKey] : null;
}

function extractTags(text, max = 6) {
  if (!text) return [];
  const main = text.split(';')[0] || text;
  return main
    .split(',')
    .map((s) => s.trim().replace(/\.$/, ''))
    .filter((s) => s.length > 1 && s.length < 28)
    .slice(0, max);
}

function AssetSlot({ src, alt, aspectClass = 'aspect-[4/3]', label }) {
  const [failed, setFailed] = useState(false);
  const { openLightbox } = useLightbox();

  useEffect(() => {
    setFailed(false);
  }, [src]);

  return (
    <div
      className={`relative mt-2 w-full overflow-hidden rounded-xl border border-[#D4A846]/55 bg-[#EFE2C8] shadow-sm ${aspectClass}`}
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
        <div className="flex h-full w-full flex-col items-center justify-center p-3 text-center">
          <span className="font-['Lato',sans-serif] text-[11px] font-semibold uppercase tracking-wider text-[#5A0D17]/70">
            {label}
          </span>
          <span className="mt-1 font-['Lato',sans-serif] text-[10px] text-[#39251F]/55">
            {src}
          </span>
        </div>
      )}
    </div>
  );
}

export default function DanceFormDetailPage({ form, onBack, onNavigate }) {
  const [selectedStep, setSelectedStep] = useState(0);
  const [hoveredStep, setHoveredStep] = useState(null);
  const { openLightbox } = useLightbox();

  if (!form) return null;

  const heroImage = HERO_IMAGES[form.id] || `/images/dance-forms/${form.id}-hero.png`;
  const musicalTradition = (form.music_instruments.split(';')[0] || form.music_instruments).trim();
  const movementTags = extractTags(form.movement_technique, 6);
  const costumeTags = extractTags(form.costume_ornaments, 4);
  const instrumentTags = extractTags(
    form.music_instruments.split(';')[1] || form.music_instruments,
    5
  );

  const journeySteps = [
    { label: 'Early Roots', text: form.history },
    { label: 'Regional Tradition', text: form.performance_context },
    { label: '20th Century Revival', text: form.history },
    { label: 'Modern Stage', text: form.modern_evolution },
  ];
  const activeStep = hoveredStep !== null ? hoveredStep : selectedStep;

  return (
    <div
      className="relative bg-[#F8F1E3] pb-12 text-[#39251F]"
      style={{
        backgroundImage: "url('/images/bg1.png')",
        backgroundSize: '100% auto',
        backgroundPosition: 'top center',
        backgroundRepeat: 'repeat-y',
      }}
    >
      <div className="pointer-events-none absolute inset-0 bg-[#F8F1E3]/45" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-6xl px-5 pt-4 lg:px-8">
        {/* Breadcrumb + Return */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Breadcrumb
            items={[
              { label: 'Home', page: 'home' },
              { label: 'Explore Dance Forms', page: 'dance-forms' },
              { label: form.name },
            ]}
            onNavigate={onNavigate}
          />
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#D4A846]/70 bg-[#EFE2C8] px-3.5 py-1 font-['Lato',sans-serif] text-xs font-semibold text-[#5A0D17] transition-colors hover:bg-[#D4A846]/20"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Dance Forms
          </button>
        </div>

        {/* 1. HERO / INTRODUCTION */}
        <section className="mt-4 grid items-center gap-6 pb-6 lg:grid-cols-[54fr_46fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <p className="font-['Lato',sans-serif] text-[11px] font-bold uppercase tracking-[3px] text-[#1F5A43]">
                {form.region}
              </p>
              <span className="h-px w-10 bg-[#D4A846]" aria-hidden="true" />
            </div>

            <h1 className="mt-1.5 font-['Cormorant_Garamond',serif] text-4xl font-semibold tracking-tight text-[#5A0D17] sm:text-5xl">
              {form.name}
            </h1>

            <p className="mt-3 max-w-xl font-['Lato',sans-serif] text-[15px] leading-[1.65] text-[#39251F]">
              {form.intro}
            </p>

            {/* Three compact info groups */}
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1F5A43]/12 text-[#1F5A43]">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-['Lato',sans-serif] text-[10px] font-bold uppercase tracking-wider text-[#1F5A43]">
                    Origin
                  </p>
                  <p className="font-['Lato',sans-serif] text-xs font-semibold text-[#5A0D17]">
                    {form.region}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1F5A43]/12 text-[#1F5A43]">
                  <Music className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-['Lato',sans-serif] text-[10px] font-bold uppercase tracking-wider text-[#1F5A43]">
                    Music
                  </p>
                  <p className="font-['Lato',sans-serif] text-xs font-semibold text-[#5A0D17]">
                    {musicalTradition}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1F5A43]/12 text-[#1F5A43]">
                  <Landmark className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-['Lato',sans-serif] text-[10px] font-bold uppercase tracking-wider text-[#1F5A43]">
                    Tradition
                  </p>
                  <p className="font-['Lato',sans-serif] text-xs font-semibold text-[#5A0D17]">
                    Classical Heritage
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Free-form hero dancer illustration with softly faded edges */}
          <div className="flex items-center justify-center">
            {heroImage && (
              <button
                type="button"
                onClick={(e) =>
                  openLightbox({
                    src: heroImage,
                    alt: `${form.name} classical dancer`,
                    triggerEl: e.currentTarget,
                  })
                }
                className="cursor-zoom-in rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A846]"
                aria-label={`View ${form.name} dancer illustration larger`}
              >
                <img
                  src={heroImage}
                  alt={`${form.name} classical dancer`}
                  className="max-h-[320px] w-auto object-contain sm:max-h-[360px]"
                  style={{
                    maskImage: 'radial-gradient(ellipse at center, black 62%, transparent 98%)',
                    WebkitMaskImage: 'radial-gradient(ellipse at center, black 62%, transparent 98%)',
                  }}
                />
              </button>
            )}
          </div>
        </section>

        {/* 2. ORIGINS AND HISTORICAL JOURNEY */}
        <section className="border-t border-[#D4A846]/50 py-6">
          <div className="grid items-center gap-6 lg:grid-cols-[200px_1fr_290px]">
            <AssetSlot
              src={slotImagePath(form.id, 'history')}
              alt={`${form.name} historical heritage`}
              aspectClass="aspect-[4/3]"
              label="Historical Heritage"
            />

            <div>
              <div className="flex items-center gap-2">
                <LotusDecoration className="h-5 w-5 text-[#D4A846]" />
                <h2 className="font-['Cormorant_Garamond',serif] text-2xl font-semibold text-[#5A0D17]">
                  Origins and Historical Journey
                </h2>
              </div>
              <p
                key={activeStep}
                className="mt-2 font-['Lato',sans-serif] text-[14.5px] leading-[1.65] text-[#39251F] transition-opacity duration-300"
              >
                {journeySteps[activeStep]?.text || form.history}
              </p>
            </div>

            <div className="flex flex-col items-center">
              <span className="rounded-full bg-[#1F5A43] px-4 py-1 font-['Lato',sans-serif] text-[11px] font-semibold tracking-wide text-[#F8F1E3]">
                A Brief Journey
              </span>
              <div
                className="relative mt-5 w-full"
                onMouseLeave={() => setHoveredStep(null)}
              >
                <div
                  className="absolute top-[6px] right-[12%] left-[12%] h-[1.5px] bg-[#D4A846]/45"
                  aria-hidden="true"
                />
                <div
                  className="absolute top-[6px] left-[12%] h-[2px] bg-[#1F5A43] transition-all duration-300"
                  style={{ width: `${(activeStep / 3) * 76}%` }}
                  aria-hidden="true"
                />
                <div className="relative grid grid-cols-4 gap-2 text-center">
                  {journeySteps.map((step, idx) => {
                    const isCompleted = idx <= activeStep;
                    const isCurrent = idx === activeStep;
                    return (
                      <button
                        key={step.label}
                        type="button"
                        onClick={() => setSelectedStep(idx)}
                        onMouseEnter={() => setHoveredStep(idx)}
                        aria-pressed={selectedStep === idx}
                        className="group flex flex-col items-center rounded-md py-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1F5A43]"
                      >
                        <span
                          className={`h-3.5 w-3.5 rounded-full border-2 transition-all duration-200 ${
                            isCompleted
                              ? 'border-[#D4A846] bg-[#1F5A43] scale-110'
                              : 'border-[#D4A846] bg-[#F8F1E3] group-hover:bg-[#EFE2C8]'
                          }`}
                        />
                        <span
                          className={`mt-2 font-['Lato',sans-serif] text-[11px] leading-snug transition-colors duration-200 ${
                            isCurrent
                              ? 'font-bold text-[#5A0D17]'
                              : isCompleted
                                ? 'font-semibold text-[#1F5A43]'
                                : 'font-medium text-[#39251F]/65'
                          }`}
                        >
                          {step.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3 & 4. MOVEMENT, TECHNIQUE + COSTUME & ORNAMENTS (Two-column horizontal band) */}
        <section className="border-t border-[#D4A846]/50 py-6">
          <div className="grid gap-8 lg:grid-cols-2">
            {/* Movement & Technique */}
            <div className="grid items-start gap-4 sm:grid-cols-[180px_1fr]">
              <AssetSlot
                src={slotImagePath(form.id, 'movement-technique')}
                alt={`${form.name} movement and technique`}
                aspectClass="aspect-[4/4]"
                label="Movement & Technique"
              />
              <div>
                <h2 className="font-['Cormorant_Garamond',serif] text-2xl font-semibold text-[#5A0D17]">
                  Movement, Technique and Core Concepts
                </h2>
                <p className="mt-2 font-['Lato',sans-serif] text-[14px] leading-[1.6] text-[#39251F]">
                  {form.movement_technique}
                </p>
                <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-3 md:grid-cols-6">
                  {movementTags.map((tag, i) => {
                    const Icons = [UserCheck, Footprints, Sparkles, Flame, Crown, Hand];
                    const Icon = Icons[i % Icons.length];
                    const miniSrc = findMiniIcon(form.id, tag);
                    return (
                      <div key={tag} className="flex flex-col items-center text-center">
                        {miniSrc ? (
                          <button
                            type="button"
                            onClick={(e) => openLightbox({ src: miniSrc, alt: tag, triggerEl: e.currentTarget })}
                            aria-label={`View ${tag} larger`}
                            className="flex h-11 w-11 cursor-zoom-in items-center justify-center overflow-hidden rounded-full border border-[#D4A846]/65 bg-[#EFE2C8] shadow-xs transition-transform duration-200 hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A846]"
                          >
                            <img src={miniSrc} alt={tag} className="h-full w-full object-cover" />
                          </button>
                        ) : (
                          <span className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-full border border-[#D4A846]/65 bg-[#EFE2C8] text-[#5A0D17] shadow-xs">
                            <Icon className="h-5 w-5" />
                          </span>
                        )}
                        <span className="mt-1.5 font-['Lato',sans-serif] text-[11px] leading-tight font-semibold text-[#5A0D17]">
                          {tag}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Costume & Ornaments */}
            <div className="grid items-start gap-4 sm:grid-cols-[180px_1fr]">
              <AssetSlot
                src={slotImagePath(form.id, 'costume-ornaments')}
                alt={`${form.name} costume and ornaments`}
                aspectClass="aspect-[4/4]"
                label="Costume & Ornaments"
              />
              <div>
                <h2 className="font-['Cormorant_Garamond',serif] text-2xl font-semibold text-[#5A0D17]">
                  Costume and Ornaments
                </h2>
                <p className="mt-2 font-['Lato',sans-serif] text-[14px] leading-[1.6] text-[#39251F]">
                  {form.costume_ornaments}
                </p>
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {costumeTags.map((tag, i) => {
                    const Icons = [Crown, Gem, Feather, Sparkles];
                    const Icon = Icons[i % Icons.length];
                    const miniSrc = findMiniIcon(form.id, tag);
                    return (
                      <div key={tag} className="flex flex-col items-center text-center">
                        {miniSrc ? (
                          <button
                            type="button"
                            onClick={(e) => openLightbox({ src: miniSrc, alt: tag, triggerEl: e.currentTarget })}
                            aria-label={`View ${tag} larger`}
                            className="flex h-11 w-11 cursor-zoom-in items-center justify-center overflow-hidden rounded-full border border-[#D4A846] bg-[#5A0D17] shadow-xs transition-transform duration-200 hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A846]"
                          >
                            <img src={miniSrc} alt={tag} className="h-full w-full object-cover" />
                          </button>
                        ) : (
                          <span className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-full border border-[#D4A846] bg-[#5A0D17] text-[#F8F1E3] shadow-xs">
                            <Icon className="h-5 w-5 text-[#D4A846]" />
                          </span>
                        )}
                        <span className="mt-1.5 font-['Lato',sans-serif] text-[11px] leading-tight font-semibold text-[#5A0D17]">
                          {tag}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5 & 6. MUSIC & INSTRUMENTS + THEMES & STORYTELLING */}
        <section className="border-t border-[#D4A846]/50 py-6">
          <div className="grid gap-8 lg:grid-cols-2">
            {/* Music & Instruments */}
            <div className="grid items-start gap-4 sm:grid-cols-[180px_1fr]">
              <AssetSlot
                src={slotImagePath(form.id, 'music-instruments')}
                alt={`${form.name} music and instruments`}
                aspectClass="aspect-[4/3]"
                label="Music & Instruments"
              />
              <div>
                <h2 className="font-['Cormorant_Garamond',serif] text-2xl font-semibold text-[#5A0D17]">
                  Music and Instruments
                </h2>
                <p className="mt-2 font-['Lato',sans-serif] text-[14px] leading-[1.6] text-[#39251F]">
                  {form.music_instruments}
                </p>
                <ul className="mt-2.5 space-y-1">
                  {instrumentTags.map((inst) => (
                    <li
                      key={inst}
                      className="flex items-center gap-2 font-['Lato',sans-serif] text-xs font-medium text-[#5A0D17]"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#D4A846]" />
                      {inst}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Themes & Storytelling */}
            <div className="grid items-start gap-4 sm:grid-cols-[180px_1fr]">
              <AssetSlot
                src={slotImagePath(form.id, 'themes-storytelling')}
                alt={`${form.name} themes and storytelling`}
                aspectClass="aspect-[4/3]"
                label="Themes & Storytelling"
              />
              <div>
                <h2 className="font-['Cormorant_Garamond',serif] text-2xl font-semibold text-[#5A0D17]">
                  Themes and Storytelling
                </h2>
                <p className="mt-2 font-['Lato',sans-serif] text-[14px] leading-[1.6] text-[#39251F]">
                  {form.themes_storytelling}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 8. DISTINCTIVE IDENTITY BANNER */}
        <section className="mt-6 flex items-center justify-between gap-5 rounded-2xl border border-[#D4A846] bg-[#5A0D17] px-6 py-5 shadow-[0_6px_20px_rgba(90,13,23,0.22)] sm:px-8">
          <LotusDecoration className="hidden h-6 w-6 shrink-0 text-[#D4A846] sm:block" />
          <div className="text-center">
            <p className="font-['Lato',sans-serif] text-[10px] font-bold uppercase tracking-[3px] text-[#D4A846]">
              What Makes {form.name} Distinctive
            </p>
            <p className="mt-1.5 font-['Cormorant_Garamond',serif] text-xl italic leading-relaxed text-[#F8F1E3]">
              {form.distinctive_identity}
            </p>
          </div>
          <LotusDecoration className="hidden h-6 w-6 shrink-0 text-[#D4A846] sm:block" />
        </section>
      </div>
    </div>
  );
}
