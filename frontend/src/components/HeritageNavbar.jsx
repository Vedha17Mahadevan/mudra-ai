import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronRight, Menu, X } from 'lucide-react';

const NAV_CONFIG = [
  { label: 'Home', page: 'home' },
  {
    label: 'Discover',
    items: [
      { label: 'Explore Dance Forms', page: 'dance-forms' },
      { label: 'History & Heritage', page: 'history-heritage' },
    ],
  },
  {
    label: 'Learn',
    items: [
      { label: 'Explore Mudras', page: 'explore-mudras' },
      { label: 'Learning Resources', comingSoon: true },
    ],
  },
  { label: 'Practice', page: 'identify' },
  {
    label: 'Support & Information',
    items: [
      { label: 'How to Use MUDRA AI', page: 'how-to-use' },
      { label: 'About MUDRA AI', page: 'about' },
    ],
  },
];

export default function HeritageNavbar({ activePage, onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileAccordion, setMobileAccordion] = useState(null);
  const navRef = useRef(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setOpenDropdown(null);
      }
    };
    const onClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const handleSelect = (item) => {
    if (item.comingSoon) return;
    setMobileOpen(false);
    setOpenDropdown(null);
    onNavigate(item.page);
    if (item.hash) {
      setTimeout(() => {
        const el = document.querySelector(item.hash);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 80);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const isGroupActive = (group) =>
    group.items?.some((sub) => !sub.comingSoon && sub.page === activePage && !sub.hash);

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-50 border-b border-[#C5A15A]/70 bg-[#44010A] text-[#FFF5E4]"
      style={{
        boxShadow: 'inset 0 1px 0 rgba(255, 245, 228, 0.12), inset 0 -1px 0 rgba(0, 0, 0, 0.25)',
      }}
    >
      <nav
        className="flex w-full items-center justify-between px-[4vw] py-2"
        aria-label="Primary Navigation"
      >
        <button
          type="button"
          onClick={() => handleSelect({ page: 'home' })}
          className="group flex items-center rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A15A]"
        >
          <img
            src="/images/logo side.png"
            alt="Mudra"
            className="h-13 w-auto origin-left scale-x-[1.08] object-contain transition-transform duration-300 group-hover:scale-x-[1.11] group-hover:scale-y-[1.03] sm:h-14"
          />
        </button>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-7 lg:flex">
          {NAV_CONFIG.map((entry) => {
            if (!entry.items) {
              const isActive = activePage === entry.page;
              return (
                <button
                  key={entry.label}
                  type="button"
                  onClick={() => handleSelect(entry)}
                  className={`relative py-1.5 font-['Cormorant_Garamond',serif] text-[15px] font-semibold tracking-[0.08em] uppercase transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A15A] rounded ${
                    isActive
                      ? 'text-[#C5A15A]'
                      : 'text-[#FFF5E4]/90 hover:text-[#C5A15A]'
                  }`}
                >
                  {entry.label}
                  {isActive && (
                    <span className="absolute right-0 -bottom-0.5 left-0 h-[1.5px] bg-[#C5A15A]" />
                  )}
                </button>
              );
            }

            const isOpen = openDropdown === entry.label;
            const groupActive = isGroupActive(entry);

            return (
              <div
                key={entry.label}
                className="relative"
                onMouseEnter={() => setOpenDropdown(entry.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-haspopup="true"
                  onClick={() => setOpenDropdown(isOpen ? null : entry.label)}
                  className={`inline-flex items-center gap-1 py-1.5 font-['Cormorant_Garamond',serif] text-[15px] font-semibold tracking-[0.08em] uppercase transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A15A] rounded ${
                    groupActive || isOpen
                      ? 'text-[#C5A15A]'
                      : 'text-[#FFF5E4]/90 hover:text-[#C5A15A]'
                  }`}
                >
                  {entry.label}
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="absolute top-full left-0 z-50 pt-2">
                    <div className="min-w-[230px] rounded-xl border border-[#B98532]/45 bg-[#FFF3DD] py-2 text-[#59172A] shadow-[0_12px_32px_rgba(34,6,10,0.28)]">
                      {entry.items.map((sub) => {
                        const subActive = !sub.comingSoon && activePage === sub.page && !sub.hash;
                        return (
                          <button
                            key={sub.label}
                            type="button"
                            disabled={sub.comingSoon}
                            onClick={() => handleSelect(sub)}
                            className={`flex w-full items-center justify-between px-4 py-2.5 text-left font-['Cormorant_Garamond',serif] text-[15px] font-semibold transition-colors ${
                              sub.comingSoon
                                ? 'cursor-default text-[#39251F]/45'
                                : subActive
                                  ? 'bg-[#59172A]/10 font-semibold text-[#59172A]'
                                  : 'text-[#59172A] hover:bg-[#B98532]/15'
                            }`}
                          >
                            <span>{sub.label}</span>
                            {sub.comingSoon && (
                              <span className="ml-2 rounded-full bg-[#B98532]/15 px-2 py-0.5 text-[10px] font-semibold tracking-wider uppercase text-[#92621F]">
                                Soon
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#C5A15A]/45 text-[#FFF5E4] lg:hidden"
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Full-Width Sheet */}
      {mobileOpen && (
        <div className="border-t border-[#B98532]/40 bg-[#FFF3DD] px-6 py-4 text-[#59172A] shadow-lg lg:hidden">
          <div className="flex flex-col space-y-1">
            {NAV_CONFIG.map((entry) => {
              if (!entry.items) {
                const isActive = activePage === entry.page;
                return (
                  <button
                    key={entry.label}
                    type="button"
                    onClick={() => handleSelect(entry)}
                    className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-left font-['Cormorant_Garamond',serif] text-base font-semibold tracking-[0.06em] uppercase ${
                      isActive ? 'bg-[#59172A]/10 text-[#59172A]' : 'text-[#59172A] hover:bg-[#B98532]/15'
                    }`}
                  >
                    <span>{entry.label}</span>
                    <ChevronRight className="h-4 w-4 text-[#B98532]" />
                  </button>
                );
              }

              const expanded = mobileAccordion === entry.label;
              return (
                <div key={entry.label} className="rounded-lg">
                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() => setMobileAccordion(expanded ? null : entry.label)}
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left font-['Cormorant_Garamond',serif] text-base font-semibold tracking-[0.06em] uppercase text-[#59172A] hover:bg-[#B98532]/15"
                  >
                    <span>{entry.label}</span>
                    <ChevronDown
                      className={`h-4 w-4 text-[#B98532] transition-transform duration-200 ${
                        expanded ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {expanded && (
                    <div className="mt-1 ml-3 flex flex-col space-y-1 border-l border-[#B98532]/40 pl-3">
                      {entry.items.map((sub) => (
                        <button
                          key={sub.label}
                          type="button"
                          disabled={sub.comingSoon}
                          onClick={() => handleSelect(sub)}
                          className={`flex items-center justify-between rounded-md px-3 py-2 text-left font-['Cormorant_Garamond',serif] text-[15px] font-medium ${
                            sub.comingSoon
                              ? 'cursor-default text-[#39251F]/45'
                              : 'text-[#59172A] hover:bg-[#B98532]/15'
                          }`}
                        >
                          <span>{sub.label}</span>
                          {sub.comingSoon && (
                            <span className="rounded-full bg-[#B98532]/15 px-2 py-0.5 text-[10px] font-semibold uppercase text-[#92621F]">
                              Soon
                            </span>
                          )}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
