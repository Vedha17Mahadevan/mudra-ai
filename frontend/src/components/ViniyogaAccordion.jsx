import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function ViniyogaAccordion({
  hastaName,
  applications = [],
  headingLabel = 'Explore Viniyogas',
  subtitle = 'Discover the traditional applications of this Hasta.',
}) {
  const [open, setOpen] = useState(false);

  const items = Array.isArray(applications)
    ? applications.filter(Boolean)
    : typeof applications === 'string' && applications.trim()
      ? applications.split(',').map((s) => s.trim()).filter(Boolean)
      : [];

  return (
    <div className="mt-4 overflow-hidden rounded-xl border border-[#C5A15A]/55 bg-[#EFE2C8]/70">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-[#EFE2C8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A15A]"
      >
        <div>
          <p className="font-serif text-sm font-semibold text-[#481522]">
            {headingLabel}
          </p>
          <p className="mt-0.5 text-xs text-[#39241B]/75">{subtitle}</p>
        </div>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-[#8C6A2E] transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div className="border-t border-[#C5A15A]/35 bg-[#FFF5E4]/85 px-4 py-3.5">
          <h3 className="font-serif text-sm font-semibold text-[#481522]">
            Traditional Applications of {hastaName} Hasta
          </h3>
          {items.length > 0 ? (
            <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[#39241B]/90">
              {items.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C5A15A]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-1.5 text-xs italic text-[#39241B]/70">
              Traditional Viniyoga applications are pending practitioner verification.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
