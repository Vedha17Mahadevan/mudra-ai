import React from 'react';
import { getEmojiForMudra, getHastaForMudra } from '../utils/hastaData';
import PronounceButton from './PronounceButton';

export default function MudraCard({ mudra, onSelect }) {
  const hastaInfo = getHastaForMudra(mudra);
  const emoji = getEmojiForMudra(mudra);
  const displayTitle = hastaInfo?.displayName || mudra.displayName;
  const meaning = hastaInfo?.meaning || null;

  return (
    <div className="group heritage-frame relative flex flex-col overflow-hidden rounded-xl bg-[var(--bg-elevated)] text-center shadow-[var(--shadow-soft)] transition-transform duration-300 hover:-translate-y-1">
      <div className="relative aspect-square w-full overflow-hidden bg-[var(--bg-heritage)] p-2">
        <div
          className="absolute top-3 right-3 z-10"
          onClick={(e) => e.stopPropagation()}
        >
          <PronounceButton
            name={displayTitle}
            className="border-[#C5A15A]/70 bg-[#481522]/80 text-[#FFF5E4] backdrop-blur-xs hover:bg-[#481522]"
          />
        </div>

        <button
          type="button"
          onClick={() => onSelect(mudra)}
          className="block h-full w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-bright-gold)]"
          aria-label={`View ${displayTitle}`}
        >
          <img
            src={mudra.image}
            alt={`${displayTitle} mudra reference`}
            loading="lazy"
            className="h-full w-full rounded-lg object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </button>
      </div>

      <button
        type="button"
        onClick={() => onSelect(mudra)}
        className="w-full border-t border-[var(--accent-gold)]/40 bg-[var(--bg-elevated)] px-3 py-2.5 text-center focus:outline-none"
      >
        <h3 className="flex items-center justify-center gap-1.5 font-serif text-lg font-semibold text-[var(--text-primary)]">
          <span>{displayTitle}</span>
          {emoji && (
            <span className="text-sm" aria-hidden="true">
              {emoji}
            </span>
          )}
        </h3>
        {meaning && (
          <p className="mt-0.5 text-[11px] text-[#39241B]/75">{meaning}</p>
        )}
      </button>
    </div>
  );
}
