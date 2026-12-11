import React from 'react';

export default function MudraReferencePanel({ mudra }) {
  return (
    <div className="space-y-5">
      <div className="heritage-frame overflow-hidden rounded-2xl bg-[var(--bg-elevated)] shadow-[var(--shadow-soft)]">
        <img
          src={mudra.image}
          alt={`${mudra.displayName} reference`}
          className="aspect-[4/3] w-full object-cover"
        />
      </div>

      <div className="heritage-frame rounded-2xl bg-[var(--bg-elevated)] p-6 shadow-[var(--shadow-soft)]">
        <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[var(--accent-burgundy)]">
          Asamyutha Hasta · {mudra.datasetLabel}
        </p>
        <h1 className="mt-1 font-serif text-3xl font-medium text-[var(--text-primary)]">
          {mudra.displayName}
        </h1>
        <p className="mt-1 text-sm italic text-[var(--text-secondary)]">
          Pronunciation: {mudra.pronunciation}
        </p>

        <dl className="mt-4 space-y-2.5 border-t border-[var(--border-subtle)] pt-4 text-sm">
          <div>
            <dt className="font-semibold text-[var(--text-primary)]">Meaning</dt>
            <dd className="text-[var(--text-secondary)]">{mudra.meaning}</dd>
          </div>
          <div>
            <dt className="font-semibold text-[var(--text-primary)]">Traditional Uses</dt>
            <dd className="text-[var(--text-secondary)]">{mudra.traditionalUses}</dd>
          </div>
          <div>
            <dt className="font-semibold text-[var(--text-primary)]">Finger Positioning Guidance</dt>
            <dd className="text-[var(--text-secondary)]">{mudra.handGuidance}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
