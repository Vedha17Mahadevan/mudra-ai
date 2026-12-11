import React from 'react';
import { KolamDivider } from './Motifs';

export default function OrnamentalSectionHeader({ eyebrow, title, subtitle, centered = true }) {
  return (
    <div className={centered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      {eyebrow && (
        <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[var(--accent-burgundy)]">
          {eyebrow}
        </p>
      )}
      <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-[var(--text-primary)] sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
          {subtitle}
        </p>
      )}
      <KolamDivider className={centered ? 'mt-4' : 'mt-4 justify-start'} />
    </div>
  );
}
