import React, { useEffect, useState } from 'react';
import { ChevronRight, Menu, X } from 'lucide-react';
import { LotusMark } from './Motifs';

const NAV_ITEMS = [
  { label: 'Home', page: 'home' },
  { label: 'Explore Dance Forms', page: 'dance-forms' },
  { label: 'Identify a Mudra', page: 'identify' },
];

export default function HeritageNavbar({ activePage, onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleSelect = (item) => {
    setMobileOpen(false);
    onNavigate(item.page);
    if (item.hash) {
      setTimeout(() => {
        const el = document.querySelector(item.hash);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header
      className="sticky top-0 z-50 border-b border-[#C5A15A]/70 bg-[#44010A] text-[#FFF5E4]"
      style={{
        boxShadow: 'inset 0 1px 0 rgba(255, 245, 228, 0.12), inset 0 -1px 0 rgba(0, 0, 0, 0.25)',
      }}
    >
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3.5 lg:px-10"
        aria-label="Primary Navigation"
      >
        <button
          type="button"
          onClick={() => handleSelect({ page: 'home' })}
          className="group flex items-center gap-3 text-[var(--accent-bright-gold)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-gold)] rounded-md"
        >
          <LotusMark className="h-8 w-8 text-[var(--accent-bright-gold)] transition-transform duration-300 group-hover:scale-105" />
          <span className="font-display text-2xl font-semibold tracking-[0.14em] uppercase">
            MUDRA
          </span>
        </button>

        <div className="hidden items-center gap-8 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.page && !item.hash;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleSelect(item)}
                className={`text-sm font-medium tracking-wide transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-gold)] rounded-sm ${
                  isActive
                    ? 'text-[var(--accent-bright-gold)] underline decoration-[var(--accent-bright-gold)] underline-offset-8'
                    : 'text-[var(--text-on-heritage)]/90 hover:text-[var(--accent-bright-gold)]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--accent-gold)]/50 text-[var(--accent-bright-gold)] md:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </nav>

      {mobileOpen && (
        <>
          <div
            className="fixed inset-0 top-[61px] z-30 bg-[#292321]/40 backdrop-blur-[1px] md:hidden"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <div
            role="dialog"
            aria-label="Mobile Navigation"
            className="absolute right-0 left-0 top-full z-40 max-h-[calc(100vh-64px)] overflow-y-auto border-b-2 border-[#C5A15A] bg-[#FFF5E4] px-6 py-4 text-[#481522] shadow-xl md:hidden"
          >
            <div className="mb-2 flex items-center justify-between border-b border-[#C5A15A]/35 pb-2">
              <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#8C6A2E]">
                Menu
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#C5A15A]/50 text-[#481522] hover:bg-[#F3EBDD]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="flex flex-col divide-y divide-[#C5A15A]/25">
              {NAV_ITEMS.map((item) => {
                const isActive = activePage === item.page;
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => handleSelect(item)}
                    className={`flex items-center justify-between py-3.5 text-left font-serif text-xl font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A15A] ${
                      isActive ? 'text-[#481522]' : 'text-[#39241B]/85 hover:text-[#481522]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronRight className="h-4 w-4 text-[#C5A15A]" aria-hidden="true" />
                  </button>
                );
              })}
            </div>
          </div>
        </>
      )}
    </header>
  );
}
