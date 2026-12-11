import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function DanceFormCard({ name, region, status, description, onExplore }) {
  const isAvailable = status === 'Available';

  return (
    <article className="heritage-frame flex flex-col justify-between rounded-2xl bg-[var(--bg-elevated)] p-7 shadow-[var(--shadow-soft)] transition-transform duration-300 hover:-translate-y-0.5">
      <div>
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs font-medium tracking-widest uppercase text-[var(--text-muted)]">
            {region}
          </span>
          <span
            className={`rounded-full px-3 py-1 text-xs font-medium ${
              isAvailable
                ? 'bg-[var(--accent-forest)] text-[var(--text-on-heritage)]'
                : 'border border-[var(--border-subtle)] text-[var(--text-muted)]'
            }`}
          >
            {status}
          </span>
        </div>

        <h3 className="mt-3 font-serif text-3xl font-medium text-[var(--text-primary)]">
          {name}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
          {description}
        </p>
      </div>

      {isAvailable && onExplore && (
        <div className="mt-6 border-t border-[var(--border-subtle)] pt-4">
          <button
            type="button"
            onClick={onExplore}
            className="inline-flex items-center gap-2 rounded-full bg-[var(--btn-primary-bg)] px-5 py-2.5 text-xs font-medium tracking-wide text-[var(--btn-primary-text)] transition-opacity hover:opacity-90"
          >
            Explore {name}
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </article>
  );
}
