import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import SupportPageLayout from './SupportPageLayout';

const FAQS = [
  {
    q: 'Why does Mudra need camera access?',
    a: 'Camera access is used only during live practice to capture your hand gesture so the recognition model can identify which Asamyuta Hasta you are forming.',
  },
  {
    q: 'Why might a Hasta be recognised incorrectly?',
    a: 'Lighting, camera angle, background clutter, or partially hidden fingers can affect landmark detection. Visually similar gestures may also be confused.',
  },
  {
    q: 'What does the confidence percentage mean?',
    a: 'It indicates the model’s estimated confidence for the predicted class—not a dance score, technique grade, or measure of artistic quality.',
  },
  {
    q: 'Does Mudra grade my dance performance?',
    a: 'No. Mudra does not evaluate posture, rhythm, facial expression, or overall dance technique.',
  },
  {
    q: 'Can I use Mudra on a mobile phone?',
    a: 'Yes. The website and camera practice interface work on modern mobile and desktop browsers that support WebRTC camera access.',
  },
  {
    q: 'Are all dance forms and gestures currently supported?',
    a: 'Currently, Bharatanatyam Asamyuta Hastas (30 model classes) are available for interactive learning and recognition. Other classical dance forms and Samyuta Hastas are in development.',
  },
  {
    q: 'Who can I contact about an incorrect cultural description?',
    a: 'Please use the Contact / Feedback page to share corrections or practitioner notes.',
  },
];

export default function HowToUsePage({ onNavigate }) {
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <SupportPageLayout
      title="How to Use MUDRA AI"
      subtitle="A beginner-friendly guide to discovering, learning, and practising Indian classical dance gestures."
      onNavigate={onNavigate}
    >
      <section id="faqs" className="scroll-mt-24 border-t border-[#D4A846]/35 pt-6">
        <h2 className="font-['Cormorant_Garamond',serif] text-2xl font-semibold text-[#5A0D17]">
          A. Discover Indian Classical Dance
        </h2>
        <p className="mt-2.5 font-['Lato',sans-serif] text-[15.5px] leading-[1.7] text-[#39251F]">
          Open <strong>Discover → Explore Dance Forms</strong> to browse all eight classical dance
          traditions—Bharatanatyam, Kathak, Kathakali, Kuchipudi, Odissi, Manipuri, Mohiniyattam, and
          Sattriya. Visit <strong>Discover → History &amp; Heritage</strong> to explore the origins of
          Indian classical dance, foundational Sanskrit texts (<em>Nāṭyaśāstra</em> and{' '}
          <em>Abhinaya Darpana</em>), and the historical evolution timeline.
        </p>
      </section>

      <section id="faqs" className="scroll-mt-24 border-t border-[#D4A846]/35 pt-6">
        <h2 className="font-['Cormorant_Garamond',serif] text-2xl font-semibold text-[#5A0D17]">
          B. Learn About Mudras
        </h2>
        <p className="mt-2.5 font-['Lato',sans-serif] text-[15.5px] leading-[1.7] text-[#39251F]">
          Open <strong>Learn → Explore Mudras</strong> and select <strong>Bharatanatyam</strong>.
          From there, enter <strong>Asamyuta Hastas</strong> (single-hand gestures) to browse
          individual Hasta cards, listen to their pronunciation audio, and open any Hasta detail page
          to study its meaning, hand positioning, and interactive <strong>Viniyoga</strong> verse.
          Combined two-hand gestures (<em>Samyuta Hastas</em>) and Mudra libraries for other dance
          forms are currently being developed.
        </p>
      </section>

      <section id="faqs" className="scroll-mt-24 border-t border-[#D4A846]/35 pt-6">
        <h2 className="font-['Cormorant_Garamond',serif] text-2xl font-semibold text-[#5A0D17]">
          C. Practise and Identify a Mudra
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 font-['Lato',sans-serif] text-[15.5px] leading-[1.7] text-[#39251F]">
          <li>Open <strong>Practice</strong> (Identify a Mudra) from the top navigation bar.</li>
          <li>Allow camera access when prompted by your browser.</li>
          <li>Position one hand clearly within the camera frame against an uncluttered background.</li>
          <li>Form an Asamyuta Hasta and hold it steadily for a moment.</li>
          <li>Wait for the temporal stabilisation indicator to confirm the gesture in green.</li>
          <li>View the identified Hasta name and its model confidence percentage.</li>
        </ol>
        <p className="mt-3 rounded-xl border border-[#D4A846]/45 bg-[#EFE2C8]/75 px-4 py-3 font-['Lato',sans-serif] text-sm text-[#39251F]">
          <strong>Note:</strong> The displayed percentage reflects model confidence, not a dance
          score or an assessment of artistic quality.
        </p>
      </section>

      <section id="faqs" className="scroll-mt-24 border-t border-[#D4A846]/35 pt-6">
        <h2 className="font-['Cormorant_Garamond',serif] text-2xl font-semibold text-[#5A0D17]">
          D. Individual Hasta Practice
        </h2>
        <p className="mt-2.5 font-['Lato',sans-serif] text-[15.5px] leading-[1.7] text-[#39251F]">
          On any individual Hasta detail page, you can study the reference photograph, click the
          speaker icon to hear the pronunciation, open <strong>Explore Viniyoga</strong> to read the
          traditional verse with interactive word meanings, and use the built-in camera practice
          panel to test that specific gesture.
        </p>
      </section>

      <section id="faqs" className="scroll-mt-24 border-t border-[#D4A846]/35 pt-6">
        <h2 className="font-['Cormorant_Garamond',serif] text-2xl font-semibold text-[#5A0D17]">
          Frequently Asked Questions
        </h2>
        <div className="mt-4 space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className="overflow-hidden rounded-xl border border-[#D4A846]/45 bg-[#EFE2C8]/65"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors hover:bg-[#EFE2C8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A846]"
                >
                  <span className="font-['Cormorant_Garamond',serif] text-lg font-semibold text-[#5A0D17]">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#92621F] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-[#D4A846]/30 bg-[#F8F1E3]/70 px-4 py-3 font-['Lato',sans-serif] text-sm leading-relaxed text-[#39251F]/90">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </SupportPageLayout>
  );
}
