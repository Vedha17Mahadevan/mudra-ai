import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';

const LightboxContext = createContext({
  openLightbox: () => {},
});

export function useLightbox() {
  return useContext(LightboxContext);
}

export function LightboxProvider({ children }) {
  const [item, setItem] = useState(null);
  const closeBtnRef = useRef(null);
  const triggerRef = useRef(null);

  const closeLightbox = useCallback(() => {
    setItem(null);
    if (triggerRef.current && typeof triggerRef.current.focus === 'function') {
      triggerRef.current.focus();
      triggerRef.current = null;
    }
  }, []);

  const openLightbox = useCallback(({ src, alt = '', triggerEl = null }) => {
    if (!src) return;
    triggerRef.current = triggerEl || document.activeElement;
    setItem({ src, alt });
  }, []);

  useEffect(() => {
    if (!item) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 10);

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        closeLightbox();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [item, closeLightbox]);

  return (
    <LightboxContext.Provider value={{ openLightbox }}>
      {children}
      {item && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={item.alt || 'Image preview'}
          onClick={closeLightbox}
          className="fixed inset-0 z-[9998] flex items-center justify-center bg-[#1A0408]/90 p-4 backdrop-blur-xs transition-opacity duration-200 sm:p-8"
        >
          <button
            ref={closeBtnRef}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              closeLightbox();
            }}
            aria-label="Close image viewer"
            className="fixed top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#D4A846]/70 bg-[#5A0D17] text-[#F8F1E3] shadow-lg transition-colors hover:bg-[#76263A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A846] sm:top-6 sm:right-6"
          >
            <X className="h-5 w-5" />
          </button>

          <img
            src={item.src}
            alt={item.alt}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85vh] max-w-[90vw] rounded-xl object-contain shadow-[0_20px_60px_rgba(0,0,0,0.6)]"
          />
        </div>
      )}
    </LightboxContext.Provider>
  );
}
