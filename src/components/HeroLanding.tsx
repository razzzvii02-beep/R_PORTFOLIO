import React from 'react';

interface HeroLandingProps {
  onViewWork: () => void;
}

export const HeroLanding: React.FC<HeroLandingProps> = ({ onViewWork }) => {
  return (
    <section
      aria-label="Portfolio Cover"
      className="relative min-h-screen w-full bg-white flex flex-col justify-between px-6 py-7 md:px-12 md:py-9 overflow-hidden"
    >
      {/* Top corner editorial labels */}
      <header className="w-full max-w-[1440px] mx-auto flex items-center justify-between">
        <span className="font-display text-[13px] md:text-[15px] font-semibold tracking-[0.06em] text-[#C86967] uppercase whitespace-nowrap">
          RAJVI HIREMATH
        </span>
        <span className="font-display text-[13px] md:text-[15px] font-semibold tracking-[0.06em] text-[#C86967] tabular-nums whitespace-nowrap">
          2026
        </span>
      </header>

      {/* Center hand-drawn PORTFOLIO illustration */}
      <div className="animate-hero-in w-full max-w-[1060px] mx-auto my-auto flex flex-col items-center justify-center py-4">
        <img
          src="/assets/portfolio/hero-illustration.webp"
          alt="Illustrated PORTFOLIO lettering featuring Rajvi Hiremath resting on grass with two sleeping cats"
          decoding="async"
          fetchPriority="high"
          className="w-full h-auto max-h-[64vh] object-contain select-none"
        />
      </div>

      {/* Bottom VIEW WORK CTA */}
      <div className="w-full flex justify-center pb-4 md:pb-6">
        <button
          type="button"
          onClick={onViewWork}
          className="font-display cursor-pointer rounded-full bg-[#DF8C8A] hover:bg-[#D57B79] active:bg-[#C86C6A] hover:-translate-y-0.5 hover:scale-[1.03] active:scale-[0.97] text-white font-semibold text-[15px] md:text-[17px] tracking-[0.05em] uppercase px-12 md:px-16 py-3 md:py-3.5 shadow-[0_6px_18px_rgba(200,105,103,0.22)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C86967] transition-all duration-150 whitespace-nowrap"
        >
          VIEW WORK
        </button>
      </div>
    </section>
  );
};
