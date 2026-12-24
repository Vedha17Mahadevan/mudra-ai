import React, { useEffect, useState } from 'react';
import {
  Award,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Compass,
  Globe,
  Landmark,
  Sparkles,
  Users,
} from 'lucide-react';
import { LotusDecoration } from './HeritageDecorations';
import { useLightbox } from './ImageLightbox';

const DANCE_FORM_FILTERS = [
  'All Traditions',
  'Bharatanatyam',
  'Kathak',
  'Kathakali',
  'Kuchipudi',
  'Odissi',
  'Manipuri',
  'Mohiniyattam',
  'Sattriya',
];

const TIMELINE_PERIODS = [
  {
    id: 1,
    title: 'Ancient Foundations',
    era: 'Before & Early Centuries CE',
    icon: BookOpen,
    image: '/images/timeline/01-ancient-foundations.gif',
    overview:
      'Early performance traditions across the Indian subcontinent wove together ritual, music, poetry, and dramatic storytelling, alongside foundational theoretical literature.',
    developments:
      'Theoretical treatises such as the Nāṭyaśāstra (attributed to Bharata Muni) documented principles of movement, gesture, music, and aesthetic experience (Rasa and Bhāva).',
    challenges:
      'Regional performance practices existed in diverse oral and local forms rather than a single uniform system.',
    examples: 'Early Sanskrit drama, regional ritual performances, and foundational Hasta traditions.',
    figures: 'Bharata Muni (traditional attribution of Nāṭyaśāstra).',
    forms: ['Bharatanatyam', 'Kathakali', 'Kuchipudi', 'Odissi'],
  },
  {
    id: 2,
    title: 'Regional Traditions Flourish',
    era: 'Early Medieval Period',
    icon: Compass,
    image: '/images/timeline/02-regional-traditions.png',
    overview:
      'Distinct regional dance idioms emerged across India, shaped by local languages, devotional movements, temple architecture, and community patronage.',
    developments:
      'Sculptural traditions, Bhakti poetry, and regional musical systems enriched movement vocabularies and expressive storytelling.',
    challenges:
      'Traditions evolved along separate regional trajectories rather than sharing one identical lineage.',
    examples: 'Early temple and devotional dance practices in Tamil Nadu, Odisha, Assam, and Kerala.',
    figures: 'Regional poet-saints, temple guilds, and hereditary teacher lineages.',
    forms: ['Bharatanatyam', 'Odissi', 'Manipuri', 'Sattriya', 'Mohiniyattam'],
  },
  {
    id: 3,
    title: 'Courts, Temples and Communities',
    era: 'Medieval to Early Modern',
    icon: Landmark,
    image: '/images/timeline/03-temples-courts-communities.gif',
    overview:
      'Regional patronage across temples, royal courts, monasteries (sattras), and hereditary artist communities shaped distinct classical repertoires.',
    developments:
      'Codification of distinct forms: Sadir/Dasi Attam in Tamil Nadu, Kathak in North Indian courts and temples, Kuchipudi dance-drama, Kathakali in Kerala, and Sattriya in Assam.',
    challenges:
      'Shifting political patronage meant performers adapted between sacred, courtly, and community settings.',
    examples: 'Sadir traditions, Kathak gharanas (Lucknow, Jaipur, Banaras), Kuchipudi Yakshagana, Kathakali, Sattriya.',
    figures: 'Hereditary nattuvanars, kathakars, bhagavathars, and sattra monastic lineages.',
    forms: ['Bharatanatyam', 'Kathak', 'Kathakali', 'Kuchipudi', 'Odissi', 'Manipuri', 'Mohiniyattam', 'Sattriya'],
  },
  {
    id: 4,
    title: 'Social and Colonial Transformations',
    era: '18th–19th Centuries',
    icon: Users,
    image: '/images/timeline/04-social-transformations.png',
    overview:
      'Changing political structures, colonial attitudes, and 19th-century social reform movements deeply affected traditional performance communities.',
    developments:
      'While some courtly and temple-linked traditions faced marginalisation or stigma, many communities continued to preserve their art privately or regionally.',
    challenges:
      'Loss of traditional patronage and anti-nautch campaigns disrupted hereditary performers, though experiences differed significantly across regions and forms.',
    examples: 'Decline of public Sadir patronage in Madras Presidency; continued practice in Manipuri, Kathakali, and Assam sattras.',
    figures: 'Hereditary artist families and regional custodians who preserved repertoire through difficult decades.',
    forms: ['Bharatanatyam', 'Kathak', 'Mohiniyattam', 'Odissi'],
  },
  {
    id: 5,
    title: 'Revival and Reconstruction',
    era: 'Late 19th–Mid 20th Centuries',
    icon: Sparkles,
    image: '/images/timeline/05-revival-reconstruction.png',
    overview:
      'Artists, scholars, and cultural organisations worked to preserve, reconstruct, and re-present classical dance for modern concert stages.',
    developments:
      'It is important to distinguish between revival, reconstruction, institutionalisation, and ongoing continuity within hereditary communities.',
    challenges:
      'Reconstructing repertoire for proscenium stages while balancing traditional lineages and new institutional pedagogy.',
    examples: 'Renaming and staging of Bharatanatyam; revival of Kathakali at Kerala Kalamandalam; Odissi and Mohiniyattam reconstructions.',
    figures: 'Rukmini Devi Arundale, E. Krishna Iyer, Vallathol Narayana Menon, and regional gurus.',
    forms: ['Bharatanatyam', 'Kathakali', 'Mohiniyattam', 'Odissi', 'Kathak', 'Kuchipudi', 'Manipuri'],
  },
  {
    id: 6,
    title: 'Institutional Recognition',
    era: 'Post-Independence Period',
    icon: Award,
    image: '/images/timeline/06-institutional-recognition.png',
    overview:
      'Independent India saw the establishment of national academies, universities, festivals, and formal recognition of classical dance traditions.',
    developments:
      'The Sangeet Natak Akademi, Kalakshetra, Kathak Kendra, and university departments supported research, scholarships, and national festivals. Sattriya received Sangeet Natak Akademi recognition in 2000.',
    challenges:
      'Standardising institutional curricula while respecting diverse regional banis, gharanas, and guru-shishya lineages.',
    examples: 'Sangeet Natak Akademi awards and recognition (including Sattriya in 2000).',
    figures: 'Sangeet Natak Akademi, Kerala Kalamandalam, Kalakshetra, and national cultural institutions.',
    forms: ['Bharatanatyam', 'Kathak', 'Kathakali', 'Kuchipudi', 'Odissi', 'Manipuri', 'Mohiniyattam', 'Sattriya'],
  },
  {
    id: 7,
    title: 'Living Traditions Today',
    era: '21st Century',
    icon: Globe,
    image: '/images/timeline/07-living-traditions.png',
    overview:
      'Indian classical dance thrives globally through contemporary choreography, digital archives, international festivals, and dedicated guru-shishya teaching.',
    developments:
      'Digital learning tools, archival documentation, and cross-disciplinary collaborations coexist with traditional solo and ensemble performances.',
    challenges:
      'Maintaining depth of training and cultural context in an era of rapid digital consumption.',
    examples: 'Global concert stages, digital mudra archives, and living guru-student lineages.',
    figures: 'Contemporary performers, teachers, scholars, and traditional communities worldwide.',
    forms: ['Bharatanatyam', 'Kathak', 'Kathakali', 'Kuchipudi', 'Odissi', 'Manipuri', 'Mohiniyattam', 'Sattriya'],
  },
];

function TimelineImage({ src, alt }) {
  const [failed, setFailed] = useState(false);
  const { openLightbox } = useLightbox();

  useEffect(() => {
    setFailed(false);
  }, [src]);

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#D4A846]/55 bg-[#EFE2C8] shadow-sm">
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
        <div className="flex h-full w-full flex-col items-center justify-center p-5 text-center">
          <LotusDecoration className="mb-2 h-7 w-7 text-[#D4A846]/70" />
          <p className="font-['Cormorant_Garamond',serif] text-base font-semibold text-[#5A0D17]">
            {alt}
          </p>
          <p className="mt-1 font-['Lato',sans-serif] text-[10px] text-[#39251F]/65">{src}</p>
        </div>
      )}
    </div>
  );
}

export default function EvolutionTimeline() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedForm, setSelectedForm] = useState('All Traditions');

  const current = TIMELINE_PERIODS[activeIndex];
  const isHighlighted =
    selectedForm === 'All Traditions' || current.forms.includes(selectedForm);

  return (
    <section className="mt-12 border-t border-[#D4A846]/40 pt-10">
      <div className="max-w-3xl">
        <p className="font-['Lato',sans-serif] text-[11px] font-bold uppercase tracking-[3px] text-[#92621F]">
          HISTORICAL EVOLUTION
        </p>
        <h2 className="mt-2 font-['Cormorant_Garamond',serif] text-3xl font-semibold text-[#5A0D17] sm:text-4xl">
          A Journey Through Time — The Evolution of Indian Classical Dance
        </h2>
        <p className="mt-3 font-['Lato',sans-serif] text-[15.5px] leading-[1.7] text-[#39251F]">
          Explore how Indian classical dance traditions developed across centuries, navigated social and
          colonial transformations, underwent revival and institutional recognition, and continue today.
        </p>
      </div>

      {/* Desktop Horizontal Timeline */}
      <div className="relative mt-8 hidden md:block">
        <div
          className="absolute top-5 right-[6%] left-[6%] h-[1.5px] bg-[#D4A846]/45"
          aria-hidden="true"
        />
        <div
          className="absolute top-5 left-[6%] h-[2px] bg-[#1F5A43] transition-all duration-300"
          style={{ width: `${(activeIndex / (TIMELINE_PERIODS.length - 1)) * 88}%` }}
          aria-hidden="true"
        />
        <div className="relative grid grid-cols-7 gap-2">
          {TIMELINE_PERIODS.map((period, idx) => {
            const Icon = period.icon;
            const isActive = idx === activeIndex;
            const isPast = idx < activeIndex;
            const matchesForm =
              selectedForm === 'All Traditions' || period.forms.includes(selectedForm);

            return (
              <button
                key={period.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-current={isActive ? 'step' : undefined}
                className={`group flex flex-col items-center text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1F5A43] rounded-lg p-1 ${matchesForm ? 'opacity-100' : 'opacity-45'
                  }`}
              >
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-full border-2 transition-all duration-200 ${isActive
                      ? 'scale-110 border-[#D4A846] bg-[#5A0D17] text-[#F8F1E3] shadow-md'
                      : isPast
                        ? 'border-[#D4A846] bg-[#1F5A43] text-[#F8F1E3]'
                        : 'border-[#D4A846]/70 bg-[#F8F1E3] text-[#5A0D17] group-hover:bg-[#EFE2C8]'
                    }`}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <span
                  className={`mt-2 font-['Lato',sans-serif] text-[11px] leading-tight ${isActive ? 'font-bold text-[#5A0D17]' : 'font-medium text-[#39251F]/80'
                    }`}
                >
                  {period.title}
                </span>
                <span className="mt-0.5 font-['Lato',sans-serif] text-[10px] text-[#92621F]">
                  {period.era}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile Vertical Timeline */}
      <div className="mt-6 flex flex-col space-y-2 md:hidden">
        {TIMELINE_PERIODS.map((period, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={period.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`flex items-center justify-between rounded-xl border px-4 py-2.5 text-left transition-colors ${isActive
                  ? 'border-[#D4A846] bg-[#5A0D17] text-[#F8F1E3]'
                  : 'border-[#D4A846]/40 bg-[#EFE2C8]/70 text-[#5A0D17]'
                }`}
            >
              <span className="font-['Lato',sans-serif] text-xs font-semibold">
                {idx + 1}. {period.title}
              </span>
              <span className="font-['Lato',sans-serif] text-[10px] opacity-80">
                {period.era}
              </span>
            </button>
          );
        })}
      </div>

      {/* Detailed Content Panel */}
      <div
        className={`mt-6 rounded-2xl border border-[#D4A846]/55 bg-[#EFE2C8]/85 p-6 shadow-sm transition-opacity duration-200 ${isHighlighted ? 'opacity-100' : 'opacity-75'
          }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D4A846]/35 pb-4">
          <div>
            <span className="font-['Lato',sans-serif] text-[11px] font-bold uppercase tracking-[2.5px] text-[#1F5A43]">
              Period {activeIndex + 1} of {TIMELINE_PERIODS.length} · {current.era}
            </span>
            <h3 className="mt-1 font-['Cormorant_Garamond',serif] text-2xl font-semibold text-[#5A0D17] sm:text-3xl">
              {current.title}
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={activeIndex === 0}
              onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
              className="inline-flex items-center gap-1 rounded-full border border-[#D4A846]/60 bg-[#F8F1E3] px-3 py-1.5 font-['Lato',sans-serif] text-xs font-semibold text-[#5A0D17] disabled:opacity-40"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              Previous
            </button>
            <button
              type="button"
              disabled={activeIndex === TIMELINE_PERIODS.length - 1}
              onClick={() => setActiveIndex((i) => Math.min(TIMELINE_PERIODS.length - 1, i + 1))}
              className="inline-flex items-center gap-1 rounded-full bg-[#5A0D17] px-3.5 py-1.5 font-['Lato',sans-serif] text-xs font-semibold text-[#F8F1E3] disabled:opacity-40"
            >
              Next
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="mt-5 grid items-start gap-6 lg:grid-cols-[58fr_42fr]">
          <div className="space-y-3.5 font-['Lato',sans-serif] text-[14.5px] leading-[1.65] text-[#39251F]">
            <p>{current.overview}</p>
            <p>
              <strong className="text-[#5A0D17]">Key Developments:</strong> {current.developments}
            </p>
            <p>
              <strong className="text-[#5A0D17]">Transformations &amp; Challenges:</strong>{' '}
              {current.challenges}
            </p>
            <p>
              <strong className="text-[#5A0D17]">Regional Examples:</strong> {current.examples}
            </p>
            <p>
              <strong className="text-[#5A0D17]">Key Personalities &amp; Institutions:</strong>{' '}
              {current.figures}
            </p>
          </div>

          <TimelineImage src={current.image} alt={`${current.title} (${current.era})`} />
        </div>
      </div>

    </section>
  );
}
