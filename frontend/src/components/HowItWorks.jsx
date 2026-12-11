import React from 'react';

const STEPS = [
  {
    number: '01',
    title: 'Choose Dance Form',
    description: 'Begin with Bharatanatyam and its foundational Asamyutha Hastas.',
  },
  {
    number: '02',
    title: 'Select Mudra',
    description: 'Study the posture, finger curvature, and classical context.',
  },
  {
    number: '03',
    title: 'Practice with AI',
    description: 'Receive calm, real-time computer vision alignment cues.',
  },
  {
    number: '04',
    title: 'Master the Gesture',
    description: 'Verify your form through mindful challenges and repetition.',
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="mx-auto max-w-6xl px-6 py-20 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-medium tracking-[0.2em] uppercase text-[var(--accent-gold)]">
          The Method
        </p>
        <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-[var(--text-primary)] sm:text-4xl">
          How It Works
        </h2>
      </div>

      <div className="relative mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        {/* Subtle connecting line on desktop */}
        <div
          className="pointer-events-none absolute top-5 left-10 right-10 hidden h-px bg-[var(--border-subtle)] lg:block"
          aria-hidden="true"
        />

        {STEPS.map((step) => (
          <div key={step.number} className="relative flex flex-col items-start">
            <div className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)] font-serif text-sm font-semibold text-[var(--text-primary)]">
              {step.number}
            </div>

            <h3 className="mt-6 font-serif text-xl font-medium text-[var(--text-primary)]">
              {step.title}
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
              {step.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
