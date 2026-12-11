import React from 'react';
import { ChevronRight } from 'lucide-react';

export default function Breadcrumb({ items = [], onNavigate }) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-[#39241B]/70"
    >
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <React.Fragment key={item.label}>
            {idx > 0 && (
              <ChevronRight className="h-3 w-3 shrink-0 opacity-55" aria-hidden="true" />
            )}
            {isLast || !item.page ? (
              <span className="font-semibold text-[#481522]">{item.label}</span>
            ) : (
              <button
                type="button"
                onClick={() => onNavigate && onNavigate(item.page)}
                className="transition-colors hover:text-[#481522]"
              >
                {item.label}
              </button>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
