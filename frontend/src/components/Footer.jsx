import React from 'react';
import { KolamDivider, LotusMark } from './Motifs';

export default function Footer() {
  return (
    <footer
      id="about"
      className="mx-auto max-w-6xl px-6 pt-12 pb-16 lg:px-8"
    >
      <KolamDivider className="mb-10" />

      <div className="flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
        <div className="flex items-center gap-2.5 text-[var(--text-primary)]">
          <LotusMark className="h-5 w-5" />
          <span className="font-serif text-lg font-medium">Mudra</span>
          <span className="text-xs text-[var(--text-muted)]">
            · Bharatanatyam Asamyutha Hastas
          </span>
        </div>

        <p className="font-serif text-sm italic text-[var(--text-secondary)]">
          “Yato hasta tato drishti” — Where the hand goes, the eye follows.
        </p>

        <p className="text-xs text-[var(--text-muted)]">
          © {new Date().getFullYear()} Mudra
        </p>
      </div>
    </footer>
  );
}
