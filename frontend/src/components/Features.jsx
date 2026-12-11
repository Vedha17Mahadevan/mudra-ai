import React from 'react';
import { BookOpen, ScanEye, Sparkles } from 'lucide-react';
import { KolamDivider } from './Motifs';

const FEATURES = [
  {
    title: 'Learn Mudras',
    description:
      'Explore the 28 Asamyutha Hastas with clear anatomical references, Sanskrit nomenclature, and traditional viniyoga meanings.',
    icon: BookOpen,
  },
  {
    title: 'AI Guided Practice',
    description:
      'Practice in front of your camera with real-time, unobtrusive computer vision feedback that gently guides finger alignment.',
    icon: ScanEye,
  },
  {
    title: 'Interactive Challenges',
    description:
      'Test your recall and precision through calm, timed gesture prompts designed to build lasting muscle memory.',
    icon: Sparkles,
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="mx-auto max-w-6xl px-6 py-20 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-2xl text-center">
        <KolamDivider />
        <h2 className="mt-4 font-serif text-3xl font-medium tracking-tight text-[var(--text-primary)] sm:text-4xl">
          A Quiet Studio for Focused Study
        </h2>
        <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
          Designed with the restraint of an archival exhibition and the clarity
          of modern interactive tools.
        </p>
      </div>

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
        {FEATURES.map(({ title, description, icon: Icon }) => (
          <article
            key={title}
            className="group rounded-2xl bg-[var(--bg-card)] p-8 shadow-[var(--shadow-soft)] backdrop-blur-xs transition-all duration-300 hover:-translate-y-0.5 hover:bg-[var(--bg-card-hover)]"
          >
            <div className="mb-6 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] transition-colors duration-300 group-hover:border-[var(--accent-gold)]/50">
              <Icon className="h-5 w-5 stroke-[1.5]" aria-hidden="true" />
            </div>

            <h3 className="font-serif text-2xl font-medium text-[var(--text-primary)]">
              {title}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              {description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
