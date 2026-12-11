import React from 'react';
import { CornerFloral, GoldDivider } from './Ornaments';
import { LotusMark } from './Motifs';

export function FloralCorner({ className = '' }) {
  return <CornerFloral className={className} />;
}

export function LotusDecoration({ className = 'h-7 w-7 text-[#C5A15A]' }) {
  return <LotusMark className={className} />;
}

export function OrnamentalDivider({ className = '' }) {
  return <GoldDivider className={className} />;
}

export function KolamPattern({ className = '' }) {
  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <circle cx="200" cy="200" r="175" stroke="#C5A15A" strokeWidth="1.2" strokeDasharray="4 6" />
      <circle cx="200" cy="200" r="125" stroke="#C5A15A" strokeWidth="1" />
      <path
        d="M200 25L248 152L375 200L248 248L200 375L152 248L25 200L152 152L200 25Z"
        stroke="#C5A15A"
        strokeWidth="1"
      />
      <circle cx="200" cy="200" r="45" stroke="#C5A15A" strokeWidth="0.9" />
    </svg>
  );
}

export function SparkleDecoration({ className = '' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none animate-sparkle ${className}`}
      aria-hidden="true"
    >
      <path
        d="M12 2L13.8 10.2L22 12L13.8 13.8L12 22L10.2 13.8L2 12L10.2 10.2L12 2Z"
        fill="#D9AE54"
        fillOpacity="0.85"
      />
    </svg>
  );
}

export function HeritageBackground({ variant = 'parchment', className = '', children }) {
  const variantClasses = {
    burgundy: 'bg-[#481522] brocade-texture text-[#FFF5E4]',
    parchment: 'parchment-panel bg-[#F3EBDD] text-[#39241B]',
    forest: 'bg-[#263D30] brocade-texture text-[#FFF5E4]',
  };

  return (
    <div className={`relative overflow-hidden ${variantClasses[variant] || variantClasses.parchment} ${className}`}>
      {children}
    </div>
  );
}
