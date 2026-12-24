import React from 'react';
import Breadcrumb from './Breadcrumb';

export default function SupportPageLayout({
  eyebrow = 'SUPPORT & INFORMATION',
  title,
  subtitle,
  onNavigate,
  children,
}) {
  return (
    <div
      className="relative bg-[#F8F1E3] pb-14 text-[#39251F]"
      style={{
        backgroundImage: "url('/images/bg1.png')",
        backgroundSize: '100% auto',
        backgroundPosition: 'top center',
        backgroundRepeat: 'repeat-y',
      }}
    >
      <div className="pointer-events-none absolute inset-0 bg-[#F8F1E3]/45" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-5xl px-6 pt-5 lg:px-8">
        <Breadcrumb
          items={[{ label: 'Home', page: 'home' }, { label: title }]}
          onNavigate={onNavigate}
        />

        <header className="mt-4 max-w-3xl">
          <p className="font-['Lato',sans-serif] text-[11px] font-bold uppercase tracking-[3px] text-[#1F5A43]">
            {eyebrow}
          </p>
          <h1 className="mt-2 font-['Cormorant_Garamond',serif] text-3xl font-semibold tracking-tight text-[#5A0D17] sm:text-4xl lg:text-[2.65rem]">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-2 font-['Cormorant_Garamond',serif] text-lg italic text-[#A36D27] sm:text-xl">
              {subtitle}
            </p>
          )}
          <div className="mt-3 h-px w-24 bg-[#D4A846]/70" aria-hidden="true" />
        </header>

        <div className="mt-8 space-y-8">{children}</div>
      </div>
    </div>
  );
}
