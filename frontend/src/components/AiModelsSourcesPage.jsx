import React from 'react';
import { ExternalLink } from 'lucide-react';
import SupportPageLayout from './SupportPageLayout';

const INSTITUTIONAL_SOURCES = [
  {
    name: 'Sangeet Natak Akademi',
    note: 'National academy documentation on India’s eight recognised classical dance traditions.',
    url: 'https://sangeetnatak.gov.in/',
  },
  {
    name: 'Indira Gandhi National Centre for the Arts (IGNCA)',
    note: 'Cultural archives, classical arts research, and traditional performing arts resources.',
    url: 'https://ignca.gov.in/',
  },
  {
    name: 'Centre for Cultural Resources and Training (CCRT)',
    note: 'Educational profiles of Indian classical dance forms, music, and cultural heritage.',
    url: 'https://ccrtindia.gov.in/',
  },
  {
    name: 'Ministry of Culture, Government of India',
    note: 'Official cultural heritage initiatives and performing arts references.',
    url: 'https://www.indiaculture.gov.in/',
  },
];

const TECHNOLOGIES = [
  { name: 'MediaPipe', url: 'https://developers.google.com/mediapipe' },
  { name: 'Python', url: 'https://www.python.org/' },
  { name: 'FastAPI', url: 'https://fastapi.tiangolo.com/' },
  { name: 'scikit-learn', url: 'https://scikit-learn.org/' },
  { name: 'React', url: 'https://react.dev/' },
  { name: 'Vite', url: 'https://vite.dev/' },
  { name: 'AI4Bharat Indic Parler-TTS', url: 'https://huggingface.co/ai4bharat/indic-parler-tts' },
  { name: 'Kokul1984 Bharatanatyam Asamyutha Hasta Dataset', url: 'https://github.com/Kokul1984' },
];

export default function AiModelsSourcesPage({ onNavigate }) {
  return (
    <SupportPageLayout
      title="Technology & Sources"
      subtitle="How traditional Indian classical dance knowledge and modern technology come together in MUDRA AI."
      onNavigate={onNavigate}
    >
      {/* Introduction */}
      <section className="border-t border-[#D4A846]/35 pt-6">
        <h2 className="font-['Cormorant_Garamond',serif] text-2xl font-semibold text-[#5A0D17]">
          Tradition Supported by Technology
        </h2>
        <p className="mt-2.5 max-w-3xl font-['Lato',sans-serif] text-[15.5px] leading-[1.7] text-[#39251F]">
          MUDRA AI brings together the richness of Indian classical dance traditions and the
          possibilities of modern technology. Artificial intelligence supports interactive Hasta
          recognition, while pronunciation tools help learners become familiar with traditional
          gesture names. The cultural and educational content is informed by traditional texts,
          established dance practices and research sources.
        </p>
      </section>

      {/* Gesture Recognition */}
      <section className="border-t border-[#D4A846]/35 pt-6">
        <h2 className="font-['Cormorant_Garamond',serif] text-2xl font-semibold text-[#5A0D17]">
          Gesture Recognition
        </h2>
        <p className="mt-2.5 max-w-3xl font-['Lato',sans-serif] text-[15.5px] leading-[1.7] text-[#39251F]">
          MUDRA AI uses computer vision and artificial intelligence to recognise hand gestures
          through a camera. This allows visitors to explore and practise selected Hasta gestures
          interactively. MediaPipe is used to detect hand positions, and a trained machine-learning
          model helps identify the Hasta.
        </p>
      </section>

      {/* Pronunciation Technology */}
      <section className="border-t border-[#D4A846]/35 pt-6">
        <h2 className="font-['Cormorant_Garamond',serif] text-2xl font-semibold text-[#5A0D17]">
          Hear the Names of Traditional Hastas
        </h2>
        <p className="mt-2.5 max-w-3xl font-['Lato',sans-serif] text-[15.5px] leading-[1.7] text-[#39251F]">
          Pronunciation recordings help learners become familiar with the names of traditional Hasta
          gestures. AI4Bharat&apos;s{' '}
          <a
            href="https://huggingface.co/ai4bharat/indic-parler-tts"
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-[#5A0D17] underline decoration-[#D4A846] underline-offset-4"
          >
            Indic Parler-TTS
          </a>{' '}
          was explored to generate speech recordings with attention to Indian-language
          pronunciation. MUDRA AI uses these prepared audio recordings for playback when visitors
          click the speaker icon while exploring individual gestures.
        </p>
      </section>

      {/* Cultural Sources & References */}
      <section className="border-t border-[#D4A846]/35 pt-6">
        <h2 className="font-['Cormorant_Garamond',serif] text-2xl font-semibold text-[#5A0D17]">
          Cultural Sources &amp; References
        </h2>
        <p className="mt-2 max-w-3xl font-['Lato',sans-serif] text-[15px] leading-[1.7] text-[#39251F]">
          MUDRA AI&apos;s cultural and educational content draws on traditional literature,
          established dance traditions, institutional resources and research.
        </p>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div>
            <h3 className="font-['Cormorant_Garamond',serif] text-xl font-semibold text-[#5A0D17]">
              Traditional Texts
            </h3>
            <ul className="mt-2 space-y-2 font-['Lato',sans-serif] text-sm leading-relaxed text-[#39251F]/90">
              <li>
                <strong>Nāṭyaśāstra</strong> — traditionally attributed to Bharata Muni; foundational
                Sanskrit treatise on drama, dance, music and aesthetics.
              </li>
              <li>
                <strong>Abhinaya Darpana</strong> — traditionally attributed to Nandikeśvara; key
                Sanskrit text on expressive performance and Hasta gestures.
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-['Cormorant_Garamond',serif] text-xl font-semibold text-[#5A0D17]">
              Indian Classical Dance Traditions
            </h3>
            <p className="mt-2 font-['Lato',sans-serif] text-sm leading-relaxed text-[#39251F]/90">
              Bharatanatyam, Kathak, Kathakali, Kuchipudi, Odissi, Manipuri, Mohiniyattam, and
              Sattriya — researched from established classical dance literature and institutional
              documentation.
            </p>
          </div>
        </div>

        <div className="mt-6">
          <h3 className="font-['Cormorant_Garamond',serif] text-xl font-semibold text-[#5A0D17]">
            Institutional and Research Sources
          </h3>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {INSTITUTIONAL_SOURCES.map((src) => (
              <a
                key={src.name}
                href={src.url}
                target="_blank"
                rel="noreferrer"
                className="group rounded-xl border border-[#D4A846]/45 bg-[#EFE2C8]/75 p-4 transition-colors hover:bg-[#EFE2C8]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-['Cormorant_Garamond',serif] text-lg font-semibold text-[#5A0D17]">
                    {src.name}
                  </span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#92621F] group-hover:text-[#5A0D17]" />
                </div>
                <p className="mt-1 font-['Lato',sans-serif] text-xs leading-relaxed text-[#39251F]/85">
                  {src.note}
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Acknowledgements */}
      <section className="border-t border-[#D4A846]/35 pt-6">
        <h2 className="font-['Cormorant_Garamond',serif] text-2xl font-semibold text-[#5A0D17]">
          Technology Acknowledgements
        </h2>
        <div className="mt-3 flex flex-wrap gap-2.5">
          {TECHNOLOGIES.map((tech) => (
            <a
              key={tech.name}
              href={tech.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#D4A846]/55 bg-[#EFE2C8]/80 px-3.5 py-1.5 font-['Lato',sans-serif] text-xs font-semibold text-[#5A0D17] transition-colors hover:bg-[#D4A846]/20"
            >
              <span>{tech.name}</span>
              <ExternalLink className="h-3 w-3 text-[#92621F]" />
            </a>
          ))}
        </div>
      </section>
    </SupportPageLayout>
  );
}
