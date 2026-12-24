import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import mudrasData from '../data/mudras.json';
import MudraCard from './MudraCard';
import { GoldDivider } from './Ornaments';
import Breadcrumb from './Breadcrumb';

const ALPHA_FILTERS = [
  { label: 'All', match: () => true },
  { label: 'A–F', match: (name) => /^[A-F]/i.test(name) },
  { label: 'G–L', match: (name) => /^[G-L]/i.test(name) },
  { label: 'M–R', match: (name) => /^[M-R]/i.test(name) },
  { label: 'S–Z', match: (name) => /^[S-Z]/i.test(name) },
];

export default function MudraLibraryPage({ onSelectMudra, onNavigate }) {
  const [query, setQuery] = useState('');
  const [alphaFilter, setAlphaFilter] = useState('All');

  const filteredMudras = useMemo(() => {
    const activeFilter = ALPHA_FILTERS.find((f) => f.label === alphaFilter) || ALPHA_FILTERS[0];
    return mudrasData.filter((m) => {
      const matchesQuery =
        m.displayName.toLowerCase().includes(query.trim().toLowerCase()) ||
        m.datasetLabel.toLowerCase().includes(query.trim().toLowerCase());
      return matchesQuery && activeFilter.match(m.displayName);
    });
  }, [query, alphaFilter]);

  return (
    <section
      className="relative px-6 pt-3 pb-8 sm:pt-4 sm:pb-10 lg:px-10"
      style={{
        backgroundImage: "url('/images/bg1.png')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <div className="pointer-events-none absolute inset-0 bg-[#F3EBDD]/45" aria-hidden="true" />
      <div className="relative z-10 mx-auto max-w-7xl">
        <Breadcrumb
          items={[
            { label: 'Home', page: 'home' },
            { label: 'Bharatanatyam', page: 'bharatanatyam' },
            { label: 'Asamyutha Hastas' },
          ]}
          onNavigate={onNavigate}
        />

        {/* Two-Part Header & Compact Toolbar */}
        <div className="flex flex-col gap-4 border-b border-[#C5A15A]/35 pb-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h1 className="font-serif text-3xl font-semibold tracking-tight text-[#481522] sm:text-4xl">
              Asamyutha Hastas
            </h1>
            <p className="mt-1 text-xs text-[#39241B]/80 sm:text-sm">
              The thirty single-hand gestures (Asamyutha Hastas) of Bharatanatyam.
            </p>
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <div className="relative w-full sm:w-56">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search mudra..."
                aria-label="Search mudras"
                className="w-full rounded-full border border-[var(--accent-gold)]/70 bg-[var(--bg-elevated)] py-2 pr-4 pl-10 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-burgundy)] focus:outline-none"
              />
            </div>

            <div
              className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0"
              role="group"
              aria-label="Alphabetical filter"
            >
              {ALPHA_FILTERS.map((f) => (
                <button
                  key={f.label}
                  type="button"
                  onClick={() => setAlphaFilter(f.label)}
                  className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    alphaFilter === f.label
                      ? 'border-[var(--accent-burgundy)] bg-[var(--bg-heritage)] text-[var(--color-cream)]'
                      : 'border-[var(--accent-gold)]/70 bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:bg-[var(--bg-card)]'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 5-column Desktop Grid */}
        <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {filteredMudras.map((mudra) => (
            <MudraCard key={mudra.datasetLabel} mudra={mudra} onSelect={onSelectMudra} />
          ))}
        </div>

        {filteredMudras.length === 0 && (
          <p className="mt-12 text-center text-sm text-[var(--text-secondary)]">
            No mudras match your current filter.
          </p>
        )}
      </div>
    </section>
  );
}
