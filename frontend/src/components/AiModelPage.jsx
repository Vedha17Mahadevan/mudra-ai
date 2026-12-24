import React from 'react';
import SupportPageLayout from './SupportPageLayout';

export default function AiModelPage({ onNavigate }) {
  return (
    <SupportPageLayout
      title="AI, Model & Limitations"
      subtitle="Transparent documentation of Mudra's gesture recognition pipeline, evaluation, and boundaries."
      onNavigate={onNavigate}
    >
      <section className="border-t border-[#D4A846]/35 pt-6">
        <h2 className="font-['Cormorant_Garamond',serif] text-2xl font-semibold text-[#5A0D17]">
          A. Recognition Pipeline
        </h2>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 font-['Lato',sans-serif] text-[15.5px] leading-[1.7] text-[#39251F]">
          <li>The browser camera captures a video frame.</li>
          <li>MediaPipe Hand Landmarker detects 21 3D hand landmarks.</li>
          <li>The backend extracts 87 engineered geometric features.</li>
          <li>A trained Support Vector Machine (SVM) classifier predicts the gesture class.</li>
          <li>Temporal stabilisation prevents flickering from individual noisy frames.</li>
          <li>The interface displays the recognised Hasta and its confidence percentage.</li>
        </ol>
      </section>

      <section className="border-t border-[#D4A846]/35 pt-6">
        <h2 className="font-['Cormorant_Garamond',serif] text-2xl font-semibold text-[#5A0D17]">
          B. Model Information
        </h2>
        <ul className="mt-3 grid gap-2 font-['Lato',sans-serif] text-sm text-[#39251F] sm:grid-cols-2">
          <li><strong>Landmark Detection:</strong> MediaPipe Hand Landmarker (21 landmarks)</li>
          <li><strong>Feature Pipeline:</strong> 87 engineered geometric features</li>
          <li><strong>Classifier:</strong> Support Vector Machine (SVM, RBF kernel)</li>
          <li><strong>Preprocessing:</strong> StandardScaler</li>
          <li><strong>Model Classes:</strong> 30 Asamyutha Hasta classes</li>
          <li><strong>Dataset:</strong> Kokul1984 Bharatanatyam Asamyutha Hasta dataset</li>
          <li><strong>Backend:</strong> Python &amp; FastAPI</li>
          <li><strong>Frontend:</strong> React &amp; Vite</li>
        </ul>
      </section>

      <section className="border-t border-[#D4A846]/35 pt-6">
        <h2 className="font-['Cormorant_Garamond',serif] text-2xl font-semibold text-[#5A0D17]">
          C. Model Evaluation
        </h2>
        <p className="mt-2.5 font-['Lato',sans-serif] text-[15.5px] leading-[1.7] text-[#39251F]">
          Mudra&apos;s recognition model achieved <strong>91.07% accuracy</strong> on a held-out
          studio test dataset of <strong>963 extracted samples</strong> across{' '}
          <strong>30 model classes</strong> (with <strong>90.63%</strong> balanced accuracy and{' '}
          <strong>97.72%</strong> top-2 accuracy).
        </p>
        <p className="mt-2 font-['Lato',sans-serif] text-sm text-[#39251F]/85">
          This evaluation was conducted on a controlled studio dataset and does not represent
          real-world webcam accuracy across all users, lighting conditions, camera angles, or
          performance settings.
        </p>
      </section>

      <section className="border-t border-[#D4A846]/35 pt-6">
        <h2 className="font-['Cormorant_Garamond',serif] text-2xl font-semibold text-[#5A0D17]">
          D. Understanding Confidence &amp; Limitations
        </h2>
        <p className="mt-2.5 font-['Lato',sans-serif] text-[15.5px] leading-[1.7] text-[#39251F]">
          The displayed confidence percentage is the model&apos;s estimated probability for a
          predicted class—it is <strong>not</strong> a dance score, a measure of artistic quality, or
          a replacement for a trained dance teacher.
        </p>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 font-['Lato',sans-serif] text-sm leading-relaxed text-[#39251F]/90">
          <li>Only the 30 currently supported Asamyutha Hasta classes are recognised.</li>
          <li>Visually similar gestures may occasionally be confused.</li>
          <li>Lighting, camera angle, occlusion, and hand positioning affect recognition.</li>
          <li>The system does not evaluate full-body posture, rhythm, or Abhinaya.</li>
        </ul>
      </section>
    </SupportPageLayout>
  );
}
