import React from 'react';
import SupportPageLayout from './SupportPageLayout';

export default function AboutProjectPage({ onNavigate }) {
  return (
    <SupportPageLayout
      title="About MUDRA AI"
      subtitle="Where Indian Classical Dance Heritage Meets Artificial Intelligence."
      onNavigate={onNavigate}
    >
      <section className="border-t border-[#D4A846]/35 pt-6">
        <h2 className="font-['Cormorant_Garamond',serif] text-2xl font-semibold text-[#5A0D17]">
          A. What is MUDRA AI?
        </h2>
        <p className="mt-2.5 font-['Lato',sans-serif] text-[15.5px] leading-[1.7] text-[#39251F]">
          MUDRA AI is an interactive digital learning platform that brings together Indian classical
          dance knowledge and computer vision. It aims to make traditional Hasta gestures easier to
          discover, understand, study, and practise.
        </p>
      </section>

      <section className="border-t border-[#D4A846]/35 pt-6">
        <h2 className="font-['Cormorant_Garamond',serif] text-2xl font-semibold text-[#5A0D17]">
          B. The Learning Challenge &amp; Why MUDRA AI Was Created
        </h2>
        <div className="mt-2.5 space-y-3 font-['Lato',sans-serif] text-[15.5px] leading-[1.7] text-[#39251F]">
          <p>
            Learning Indian classical dance involves understanding and remembering many hand
            gestures, their names, formations, meanings, and traditional applications. For learners
            studying more than one classical dance form, similar-looking gestures, variations in
            terminology, and differences in traditional interpretations can create confusion.
            Students may also find it difficult to practise independently and check whether they are
            forming a recognised gesture correctly.
          </p>
          <p>
            MUDRA AI was created to make the exploration and practice of Hasta Mudras more
            accessible by bringing together:
          </p>
          <ul className="list-disc space-y-1 pl-5 text-[15px]">
            <li>Cultural and educational information about traditional gestures.</li>
            <li>Visual references for learning Hasta formations.</li>
            <li>Pronunciation support for traditional Hasta names.</li>
            <li>Traditional Viniyoga information where available.</li>
            <li>Camera-based gesture recognition for interactive practice.</li>
          </ul>
        </div>
      </section>

      <section className="border-t border-[#D4A846]/35 pt-6">
        <h2 className="font-['Cormorant_Garamond',serif] text-2xl font-semibold text-[#5A0D17]">
          C. The Cultural Foundation
        </h2>
        <p className="mt-2.5 font-['Lato',sans-serif] text-[15.5px] leading-[1.7] text-[#39251F]">
          Grounded in classical performing arts traditions and treatises such as the{' '}
          <em>Nāṭyaśāstra</em> and <em>Abhinaya Darpana</em>, MUDRA AI highlights the role of{' '}
          <em>Hasta Mudras</em> and <em>Abhinaya</em> in expressive storytelling while respecting
          that each classical dance form has its own history, vocabulary, technique, and
          interpretations.
        </p>
      </section>

      <section className="border-t border-[#D4A846]/35 pt-6">
        <h2 className="font-['Cormorant_Garamond',serif] text-2xl font-semibold text-[#5A0D17]">
          D. A Bridge Between Tradition and Technology
        </h2>
        <p className="mt-2.5 font-['Lato',sans-serif] text-[15.5px] leading-[1.7] text-[#39251F]">
          MUDRA AI is intended to complement traditional learning, not replace dance teachers,
          gurus, or established teaching traditions. By pairing interactive technology with
          respectful cultural references, it supports learners as they discover, understand,
          distinguish, and practise Hasta Mudras.
        </p>
      </section>
    </SupportPageLayout>
  );
}
