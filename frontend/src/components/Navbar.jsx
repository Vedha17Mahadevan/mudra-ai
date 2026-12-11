import React, { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { LotusMark } from './Motifs';

const NAV_ITEMS = [
  { label: 'Home', page: 'home' },
  { label: 'Dance Forms', page: 'dance-forms' },
  { label: 'Asamyutha Hastas', page: 'library' },
  { label: 'About', page: 'home', hash: '#about' },
];

export default function Navbar({ isDark, onToggleTheme, activePage, onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false);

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
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]/85 backdrop-blur-md transition-colors duration-300">
      <nav
        className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 lg:px-8"
        aria-label="Primary Navigation"
      >
        <button
          type="button"
          onClick={() => handleSelect({ page: 'home' })}
          className="group flex items-center gap-2.5 text-[var(--text-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-gold)] rounded-md"
        >
          <LotusMark className="h-7 w-7 transition-transform duration-300 group-hover:scale-105" />
          <span className="font-serif text-2xl font-semibold tracking-tight">
            Mudra
          </span>
        </button>

        <div className="hidden items-center gap-9 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive =
              activePage === item.page && !item.hash;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleSelect(item)}
                className={`text-sm font-medium tracking-wide transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-gold)] rounded-sm ${
                  isActive
                    ? 'text-[var(--text-primary)] underline decoration-[var(--accent-gold)] underline-offset-8'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--text-primary)] transition-colors duration-200 hover:bg-[var(--bg-card)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-gold)]"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--text-primary)] md:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-gold)]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] px-6 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleSelect(item)}
                className="text-left text-base font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
