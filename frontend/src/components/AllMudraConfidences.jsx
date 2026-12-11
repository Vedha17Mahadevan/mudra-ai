import React from 'react';

export default function AllMudraConfidences({ predictions = [] }) {
  if (!predictions || predictions.length === 0) {
    return null;
  }

  return (
    <div className="mt-4 rounded-xl border border-[#C5A15A]/45 bg-[#FFF5E4] p-4 text-[#39241B]">
      <div className="flex items-center justify-between border-b border-[#C5A15A]/30 pb-2">
        <span className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#481522]">
          All 30 Mudra Confidences
        </span>
        <span className="text-[11px] text-[#39241B]/70">Sorted high → low</span>
      </div>

      <ul className="mt-2.5 max-h-56 space-y-2 overflow-y-auto pr-1">
        {predictions.map((item, idx) => {
          const pct = Math.round((item.confidence || 0) * 100);
          const isTop = idx === 0;
          return (
            <li
              key={item.class_name}
              className={`rounded-lg px-2.5 py-1.5 ${
                isTop ? 'bg-[#481522] text-[#FFF5E4]' : 'bg-[#F3EBDD]/60'
              }`}
            >
              <div className="flex items-center justify-between text-xs">
                <span className={`font-medium ${isTop ? 'text-[#D9AE54]' : 'text-[#39241B]'}`}>
                  {item.class_name}
                </span>
                <span className={`font-semibold ${isTop ? 'text-[#FFF5E4]' : 'text-[#481522]'}`}>
                  {pct}%
                </span>
              </div>
              <div
                className={`mt-1 h-1.5 w-full overflow-hidden rounded-full ${
                  isTop ? 'bg-[#FFF5E4]/20' : 'bg-[#C5A15A]/25'
                }`}
              >
                <div
                  className={`h-full rounded-full transition-all duration-200 ${
                    isTop ? 'bg-[#D9AE54]' : 'bg-[#481522]'
                  }`}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
