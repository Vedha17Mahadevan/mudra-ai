import React from 'react';
import { ArrowRight } from 'lucide-react';
import { MudraHeroIllustration } from './Motifs';

export default function Hero({ onNavigate }) {
  return (
    <section
      id="home"
      className="relative mx-auto max-w-6xl px-6 pt-16 pb-20 sm:pt-24 sm:pb-28 lg:px-8"
    >
      <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
        {/* Left Column */}
        <div className="lg:col-span-7">
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-1.5 text-xs font-medium tracking-widest uppercase text-[var(--text-secondary)]">
            <span
              className="h-1.5 w-1.5 rounded-full bg-[var(--accent-gold)]"
              aria-hidden="true"
            />
            Bharatanatyam · Asamyutha Hastas
          </div>

          <h1 className="font-serif text-4xl font-medium leading-[1.12] tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[3.5rem]">
            Preserving Classical Dance Through Interactive Learning
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            A calm, scholarly space to study, practice, and refine traditional
            Bharatanatyam hand gestures. Guided by gentle computer vision, Mudra
            connects centuries of living heritage with quiet, focused practice.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate && onNavigate('library')}
              className="inline-flex items-center gap-2.5 rounded-full bg-[var(--btn-primary-bg)] px-7 py-3.5 text-sm font-medium tracking-wide text-[var(--btn-primary-text)] shadow-[var(--shadow-soft)] transition-all duration-200 hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-gold)] focus-visible:ring-offset-2"
            >
              Explore Asamyutha Hastas
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate && onNavigate('dance-forms')}
              className="inline-flex items-center rounded-full border border-[var(--border-subtle)] bg-transparent px-7 py-3.5 text-sm font-medium tracking-wide text-[var(--text-primary)] transition-colors duration-200 hover:bg-[var(--bg-card)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-gold)]"
            >
              Explore Dance Forms
            </button>
          </div>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-5">
          <MudraHeroIllustration />
        </div>
      </div>
    </section>
  );
}
