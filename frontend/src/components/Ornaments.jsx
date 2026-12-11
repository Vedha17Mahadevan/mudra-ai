import React from 'react';

export function CornerFloral({ className = '' }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M8 112V24C8 15.16 15.16 8 24 8H112"
        stroke="#C5A15A"
        strokeWidth="1.5"
      />
      <path
        d="M16 96V28C16 21.37 21.37 16 28 16H96"
        stroke="#D9AE54"
        strokeWidth="0.9"
        strokeOpacity="0.65"
      />
      {/* Stylized floral corner motif */}
      <path
        d="M24 24C34 24 42 18 46 10C40 16 32 18 24 24Z"
        fill="#C5A15A"
        fillOpacity="0.85"
      />
      <path
        d="M24 24C24 34 18 42 10 46C16 40 18 32 24 24Z"
        fill="#C5A15A"
        fillOpacity="0.85"
      />
      <circle cx="24" cy="24" r="4" fill="#D9AE54" />
      <circle cx="48" cy="14" r="2" fill="#C5A15A" />
      <circle cx="14" cy="48" r="2" fill="#C5A15A" />
      <path
        d="M32 32C42 30 50 24 56 16M32 32C30 42 24 50 16 56"
        stroke="#C5A15A"
        strokeWidth="1"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function GoldDivider({ className = '' }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className="h-px w-20 sm:w-32 bg-gradient-to-r from-transparent via-[#C5A15A] to-[#D9AE54]" />
      <svg width="44" height="18" viewBox="0 0 44 18" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M22 2L26 9L22 16L18 9L22 2Z" stroke="#C5A15A" strokeWidth="1.2" fill="#D9AE54" fillOpacity="0.25" />
        <path d="M12 9C15 5 18 5 22 9C18 13 15 13 12 9Z" stroke="#C5A15A" strokeWidth="1" />
        <path d="M32 9C29 5 26 5 22 9C26 13 29 13 32 9Z" stroke="#C5A15A" strokeWidth="1" />
        <circle cx="5" cy="9" r="1.5" fill="#C5A15A" />
        <circle cx="39" cy="9" r="1.5" fill="#C5A15A" />
      </svg>
      <span className="h-px w-20 sm:w-32 bg-gradient-to-l from-transparent via-[#C5A15A] to-[#D9AE54]" />
    </div>
  );
}

export function NatarajaEmblem({ className = 'w-14 h-14' }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="24" stroke="#D9AE54" strokeWidth="1.5" />
      <circle cx="32" cy="32" r="20" stroke="#C5A15A" strokeWidth="0.8" strokeDasharray="2 3" />
      <path d="M32 14C35 18 35 24 32 28C29 24 29 18 32 14Z" stroke="#D9AE54" strokeWidth="1.3" />
      <path d="M20 28C26 26 38 26 44 28" stroke="#D9AE54" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M32 28V44M32 36L24 46M32 36L40 44" stroke="#D9AE54" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function LampEmblem({ className = 'w-14 h-14' }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <path d="M32 12C35 17 35 21 32 24C29 21 29 17 32 12Z" fill="#D9AE54" fillOpacity="0.6" stroke="#C5A15A" strokeWidth="1.2" />
      <path d="M20 28H44L38 35H26L20 28Z" stroke="#C5A15A" strokeWidth="1.3" />
      <path d="M32 35V48M22 48H42" stroke="#C5A15A" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="32" cy="41" r="2" fill="#C5A15A" />
    </svg>
  );
}

export function OrganicWaveTransition({ fill = '#F3EBDD', className = '' }) {
  return (
    <svg
      viewBox="0 0 1440 90"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
      className={`block w-full h-12 sm:h-16 ${className}`}
      aria-hidden="true"
    >
      <path
        d="M0 36C240 84 480 6 720 42C960 78 1200 12 1440 48V90H0V36Z"
        fill={fill}
      />
      <path
        d="M0 36C240 84 480 6 720 42C960 78 1200 12 1440 48"
        stroke="#C5A15A"
        strokeWidth="1.2"
        strokeOpacity="0.45"
      />
    </svg>
  );
}
