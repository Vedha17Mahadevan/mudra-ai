import { useEffect } from 'react';

const TOTAL_SPLASH_MS = 5000;
const FADE_OUT_MS = 500;

export default function SplashScreen({ onFinish }) {
  useEffect(() => {
    const splashEl = document.getElementById('initial-splash');
    if (!splashEl) {
      document.body.classList.remove('splash-active');
      onFinish?.();
      return undefined;
    }

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const startTime = window.__MUDRA_SPLASH_START__ ?? performance.now();
    const elapsed = performance.now() - startTime;

    const targetTotal = prefersReducedMotion ? 900 : TOTAL_SPLASH_MS;
    const targetExitStart = Math.max(0, targetTotal - FADE_OUT_MS);

    const remainingToExit = Math.max(0, targetExitStart - elapsed);
    const remainingToDone = Math.max(FADE_OUT_MS, targetTotal - elapsed);

    const exitTimer = setTimeout(() => {
      splashEl.classList.add('is-exiting');
    }, remainingToExit);

    const doneTimer = setTimeout(() => {
      splashEl.remove();
      document.body.classList.remove('splash-active');
      onFinish?.();
    }, remainingToDone);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
    };
  }, [onFinish]);

  return null;
}
