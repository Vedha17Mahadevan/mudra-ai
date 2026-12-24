import React, { useState } from 'react';
import { Volume2 } from 'lucide-react';
import { getMudraAudioPath } from '../data/mudraAudio';
import { playMudraAudio } from '../utils/mudraAudioPlayer';

export default function PronounceButton({ name, className = '' }) {
  const [isPlaying, setIsPlaying] = useState(false);

  if (!name || !getMudraAudioPath(name)) return null;

  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        playMudraAudio(name, {
          onPlay: () => setIsPlaying(true),
          onEnded: () => setIsPlaying(false),
        });
      }}
      aria-label={`Play ${name} pronunciation`}
      title={`Play ${name} pronunciation`}
      className={`inline-flex h-7 w-7 items-center justify-center rounded-full border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A15A] ${
        isPlaying
          ? 'border-[#D4A846] bg-[#5A0D17] text-[#D4A846]'
          : 'border-[#C5A15A]/60 bg-[#F3EBDD]/70 text-[#481522] hover:bg-[#C5A15A]/25'
      } ${className}`}
    >
      <Volume2 className={`h-3.5 w-3.5 ${isPlaying ? 'animate-pulse' : ''}`} aria-hidden="true" />
    </button>
  );
}
