import React, { useEffect, useState } from 'react';

export default function SplashScreen({ onFinish }) {
  const [phase, setPhase] = useState('enter'); // 'enter' -> 'visible' -> 'exit'
  const [logoVisible, setLogoVisible] = useState(false);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setPhase('visible');
      setLogoVisible(true);
      const exitTimer = setTimeout(() => setPhase('exit'), 600);
      const doneTimer = setTimeout(() => onFinish?.(), 900);
      return () => {
        document.body.style.overflow = previousOverflow;
        clearTimeout(exitTimer);
        clearTimeout(doneTimer);
      };
    }

    const enterFrame = requestAnimationFrame(() => {
      setPhase('visible');
    });

    const logoTimer = setTimeout(() => {
      setLogoVisible(true);
    }, 500);

    const exitTimer = setTimeout(() => {
      setPhase('exit');
    }, 4500);

    const doneTimer = setTimeout(() => {
      onFinish?.();
    }, 5000);

    return () => {
      document.body.style.overflow = previousOverflow;
      cancelAnimationFrame(enterFrame);
      clearTimeout(logoTimer);
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
    };
  }, [onFinish]);

  const isVisible = phase === 'visible';

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[9999] flex h-[100dvh] w-screen items-center justify-center overflow-hidden bg-[#2A080C] transition-opacity duration-500 ease-in-out ${
        isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}
    >
      {/* Background pattern */}
      <img
        src="/images/splashscreen.png"
        alt=""
        className="absolute inset-0 h-full w-full object-cover object-center select-none"
        draggable={false}
      />

      {/* Deep-burgundy translucent vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at center, rgba(42, 8, 12, 0.12) 0%, rgba(28, 4, 8, 0.58) 68%, rgba(16, 2, 4, 0.82) 100%)',
        }}
      />

      {/* Soft antique-gold radial glow behind the logo */}
      <div
        className="absolute pointer-events-none rounded-full"
        style={{
          width: 'min(72vw, 440px)',
          height: 'min(72vw, 440px)',
          background:
            'radial-gradient(circle, rgba(212, 175, 95, 0.36) 0%, rgba(197, 161, 90, 0.16) 42%, rgba(197, 161, 90, 0) 72%)',
          opacity: logoVisible ? 1 : 0,
          transform: logoVisible ? 'scale(1)' : 'scale(0.35)',
          transition:
            'transform 3000ms cubic-bezier(0.22, 1, 0.36, 1), opacity 2600ms ease-out',
        }}
      />

      {/* 3D Mudra logo PNG */}
      <img
        src="/images/logo 3d.png"
        alt="Mudra"
        className="relative z-10 h-auto w-44 sm:w-56 md:w-64 lg:w-72 max-h-[55dvh] object-contain select-none"
        style={{
          transform: logoVisible ? 'scale(1)' : 'scale(0.12)',
          opacity: logoVisible ? 1 : 0,
          filter: 'drop-shadow(0 0 22px rgba(212, 175, 95, 0.35))',
          transition:
            'transform 3000ms cubic-bezier(0.22, 1, 0.36, 1), opacity 1200ms ease-out',
        }}
        draggable={false}
      />
    </div>
  );
}
