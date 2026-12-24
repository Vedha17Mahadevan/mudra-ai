import React, { useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, Info, X } from 'lucide-react';
import { getViniyogaForHasta } from '../data/viniyogaVerses';
import { LotusDecoration } from './HeritageDecorations';

function normalizeWord(w) {
  return w
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z]/g, '')
    .toLowerCase();
}

export default function ViniyogaModalButton({
  hastaId,
  hastaName,
  buttonLabel = 'Explore Viniyoga',
}) {
  const [open, setOpen] = useState(false);
  const [activeWordIdx, setActiveWordIdx] = useState(null);
  const closeBtnRef = useRef(null);
  const triggerRef = useRef(null);

  const entry = useMemo(() => getViniyogaForHasta(hastaId || hastaName), [hastaId, hastaName]);

  const meaningMap = useMemo(() => {
    const map = new Map();
    if (!entry?.viniyoga?.wordMeanings) return map;
    for (const wm of entry.viniyoga.wordMeanings) {
      map.set(normalizeWord(wm.term), wm.meaning);
    }
    return map;
  }, [entry]);

  const words = useMemo(() => {
    if (!entry?.viniyoga?.verse) return [];
    return entry.viniyoga.verse.split(/\s+/).filter(Boolean);
  }, [entry]);

  useEffect(() => {
    if (!open) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 10);

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (activeWordIdx !== null) {
          setActiveWordIdx(null);
        } else {
          setOpen(false);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      triggerRef.current?.focus();
    };
  }, [open, activeWordIdx]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => {
          setActiveWordIdx(null);
          setOpen(true);
        }}
        className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-[#D4A846]/70 bg-[#EFE2C8] px-3.5 py-1.5 font-['Lato',sans-serif] text-xs font-semibold text-[#5A0D17] shadow-xs transition-colors hover:bg-[#D4A846]/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A846]"
      >
        <BookOpen className="h-3.5 w-3.5 text-[#92621F]" aria-hidden="true" />
        <span>{buttonLabel}</span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${entry?.name || hastaName} — Viniyoga`}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[9998] flex items-center justify-center bg-[#1A0408]/70 p-4 backdrop-blur-xs"
        >
          <style>{`
            .viniyoga-scroll::-webkit-scrollbar { width: 5px; }
            .viniyoga-scroll::-webkit-scrollbar-track { background: transparent; }
            .viniyoga-scroll::-webkit-scrollbar-thumb { background: rgba(212, 168, 70, 0.45); border-radius: 9999px; }
            .viniyoga-scroll::-webkit-scrollbar-thumb:hover { background: rgba(212, 168, 70, 0.75); }
          `}</style>

          <div
            onClick={(e) => {
              e.stopPropagation();
              setActiveWordIdx(null);
            }}
            className="relative flex max-h-[78vh] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-[#D4A846]/70 bg-[#F8F1E3] text-[#39251F] shadow-[0_24px_60px_rgba(26,4,8,0.45)]"
          >
            {/* Faint lotus watermark */}
            <LotusDecoration
              className="pointer-events-none absolute top-1/2 left-1/2 h-52 w-52 -translate-x-1/2 -translate-y-1/2 text-[#D4A846] opacity-[0.045]"
              aria-hidden="true"
            />

            {/* Fixed Header */}
            <div className="relative z-10 flex items-center justify-between gap-3 border-b border-[#D4A846]/45 bg-[#EFE2C8]/65 px-6 py-3.5">
              <div className="flex items-center gap-2">
                <LotusDecoration className="h-4 w-4 shrink-0 text-[#D4A846]" />
                <h2 className="font-['Cormorant_Garamond',serif] text-xl font-semibold text-[#5A0D17] sm:text-2xl">
                  {entry?.name || hastaName} — Viniyoga
                </h2>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close modal"
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#D4A846]/65 bg-[#F8F1E3] text-[#5A0D17] transition-colors hover:bg-[#5A0D17] hover:text-[#F8F1E3] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A846]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Independently Scrolling Verse Area */}
            <div className="viniyoga-scroll relative z-10 overflow-y-auto px-6 py-5 sm:px-8 sm:py-6">
              {entry?.viniyoga?.verse ? (
                <>
                  <p className="mb-4 flex items-center justify-center gap-1.5 text-center font-['Lato',sans-serif] text-[11px] text-[#92621F]/80">
                    <Info className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span>Hover or tap any highlighted word to view its meaning</span>
                  </p>

                  <p className="text-center font-['Cormorant_Garamond',serif] text-[1.15rem] italic leading-[1.95] text-[#5A0D17] sm:text-[1.22rem]">
                    {words.map((word, idx) => {
                      const meaning = meaningMap.get(normalizeWord(word));
                      const isWordActive = activeWordIdx === idx;

                      if (!meaning) {
                        return (
                          <span key={idx} className="mx-1 inline-block">
                            {word}
                          </span>
                        );
                      }

                      return (
                        <span
                          key={idx}
                          className="relative mx-1 inline-block"
                          onMouseEnter={() => setActiveWordIdx(idx)}
                          onMouseLeave={() =>
                            setActiveWordIdx((prev) => (prev === idx ? null : prev))
                          }
                        >
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setActiveWordIdx(isWordActive ? null : idx);
                            }}
                            onFocus={() => setActiveWordIdx(idx)}
                            onBlur={() =>
                              setActiveWordIdx((prev) => (prev === idx ? null : prev))
                            }
                            aria-label={`${word}: ${meaning}`}
                            className={`cursor-pointer rounded px-0.5 underline decoration-[#D4A846]/55 decoration-dotted underline-offset-4 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A846] ${
                              isWordActive ? 'bg-[#D4A846]/20 text-[#5A0D17]' : 'hover:bg-[#D4A846]/12'
                            }`}
                          >
                            {word}
                          </button>

                          {isWordActive && (
                            <span
                              role="tooltip"
                              onClick={(e) => e.stopPropagation()}
                              className="absolute bottom-full left-1/2 z-20 mb-2 w-max max-w-[190px] -translate-x-1/2 rounded-lg border border-[#D4A846] bg-[#EFE2C8] px-2.5 py-1 text-center font-['Lato',sans-serif] text-[11px] font-semibold not-italic leading-snug text-[#5A0D17] shadow-md"
                            >
                              {meaning}
                              <span
                                className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-[#D4A846]"
                                aria-hidden="true"
                              />
                            </span>
                          )}
                        </span>
                      );
                    })}
                  </p>
                </>
              ) : (
                <p className="text-center font-['Lato',sans-serif] text-sm italic text-[#39251F]/75">
                  Viniyoga verse for {hastaName} is currently under review.
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
