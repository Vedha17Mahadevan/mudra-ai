import React from 'react';
import SupportPageLayout from './SupportPageLayout';

export default function SourcesPage({ onNavigate }) {
  return (
    <SupportPageLayout
      title="Sources & References"
      subtitle="Cultural texts, dataset attribution, and open-source libraries powering Mudra."
      onNavigate={onNavigate}
    >
      <section className="border-t border-[#D4A846]/35 pt-6">
        <h2 className="font-['Cormorant_Garamond',serif] text-2xl font-semibold text-[#5A0D17]">
          A. Traditional Texts &amp; Cultural References
        </h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 font-['Lato',sans-serif] text-[15.5px] leading-[1.7] text-[#39251F]">
          <li><strong>Nāṭyaśāstra</strong> — traditionally attributed to Bharata Muni.</li>
          <li><strong>Abhinaya Darpana</strong> — traditionally attributed to Nandikeśvara.</li>
          <li>Sangeet Natak Akademi — Classical Dance Documentation.</li>
          <li>Indira Gandhi National Centre for the Arts (IGNCA).</li>
        </ul>
      </section>

      <section className="border-t border-[#D4A846]/35 pt-6">
        <h2 className="font-['Cormorant_Garamond',serif] text-2xl font-semibold text-[#5A0D17]">
          B. Dataset
        </h2>
        <p className="mt-2.5 font-['Lato',sans-serif] text-[15.5px] leading-[1.7] text-[#39251F]">
          <strong>Kokul1984 Bharatanatyam Asamyutha Hasta Dataset</strong> — used to train and
          evaluate the 30-class gesture recognition model. Dataset class labels (including
          Katakamukha variants) are machine-learning identifiers and are distinct from traditional
          canonical Hasta counts.
        </p>
      </section>

      <section className="border-t border-[#D4A846]/35 pt-6">
        <h2 className="font-['Cormorant_Garamond',serif] text-2xl font-semibold text-[#5A0D17]">
          C. Technology &amp; Libraries
        </h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 font-['Lato',sans-serif] text-sm leading-relaxed text-[#39251F]">
          <li><strong>MediaPipe:</strong> Hand Landmarker (21 3D landmarks) — developers.google.com/mediapipe</li>
          <li><strong>scikit-learn:</strong> SVM (RBF kernel) &amp; StandardScaler — scikit-learn.org</li>
          <li><strong>FastAPI &amp; Python:</strong> Backend inference API — fastapi.tiangolo.com</li>
          <li><strong>React &amp; Vite:</strong> Frontend interface — react.dev · vite.dev</li>
        </ul>
      </section>
    </SupportPageLayout>
  );
}
