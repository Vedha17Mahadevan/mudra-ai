import React from 'react';
import { Volume2 } from 'lucide-react';
import { isSpeechSupported, speakMudraName } from '../utils/pronunciation';

export default function PronounceButton({ name, className = '' }) {
  if (!name || !isSpeechSupported()) return null;

  return (
    <button
      type="button"
      onClick={() => speakMudraName(name)}
      aria-label={`Pronounce ${name}`}
      title={`Listen to ${name}`}
      className={`inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#C5A15A]/60 bg-[#F3EBDD]/70 text-[#481522] transition-colors hover:bg-[#C5A15A]/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A15A] ${className}`}
    >
      <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
    </button>
  );
}
