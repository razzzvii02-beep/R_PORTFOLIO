import React, { useState } from 'react';
import { BRAND_SWATCHES } from '../data/portfolioData';

export const BrandingSection: React.FC = () => {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const handleCopyHex = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedHex(hex);
      window.setTimeout(() => setCopiedHex(null), 1600);
    } catch {
      setCopiedHex(hex);
      window.setTimeout(() => setCopiedHex(null), 1600);
    }
  };

  return (
    <section
      id="section-branding"
      aria-label="Branding — Blue Mango Cafe"
      className="relative w-full bg-dot-paper py-12 md:py-16 px-6 sm:px-10 lg:px-14"
    >
      <div className="max-w-[1320px] mx-auto">
        {/* Header Row: Circular Logo + Title + Tilted Orange BRANDING Banner */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-10">
          <div className="flex items-center gap-5">
            <img
              src="/assets/portfolio/blue-mango-badge.png"
              alt="Blue Mango Cafe circular logo"
              loading="lazy"
              decoding="async"
              className="w-[86px] h-[86px] md:w-[104px] md:h-[104px] object-contain drop-shadow-[0_6px_14px_rgba(0,0,0,0.14)] shrink-0"
            />
            <h2 className="font-display text-[32px] md:text-[42px] font-bold text-[#1E6A80] leading-[1.06] tracking-tight">
              Blue Mango
              <br />
              Cafe
            </h2>
          </div>

          <div className="self-end sm:self-center -rotate-[3.5deg] bg-[#E89149] text-white px-10 md:px-14 py-3 md:py-3.5 shadow-[0_8px_16px_rgba(0,0,0,0.14)]">
            <span className="font-display text-[22px] md:text-[28px] font-bold tracking-[0.06em] uppercase whitespace-nowrap">
              BRANDING
            </span>
          </div>
        </div>

        {/* Main Showcase Card + Color Swatches */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_205px] gap-6 mb-7">
          {/* Cream Icon Anatomy Card */}
          <div className="relative rounded-[20px] bg-[#F7F4E3] shadow-[0_6px_18px_rgba(0,0,0,0.08)] px-6 sm:px-9 py-8 md:py-9 flex flex-col justify-between min-h-[380px]">
            {/* Top-left callout + Center Icon + Middle-right callout */}
            <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-4 md:gap-4">
              {/* Top-left callout (right-aligned against the bent pointer line, matching Figma) */}
              <div className="md:self-start md:pt-0.5 flex items-start md:justify-end gap-2">
                <p className="text-[13.5px] md:text-[15px] leading-[1.45] text-[#286F83] max-w-[335px] md:text-right">
                  The bean-inspired form represents the café&apos;s core offering - quality coffee and comforting daily rituals. Its soft, rounded shape conveys warmth, familiarity, and approachability.
                </p>
                {/* Thin SVG bent leader line pointing down-right to the icon */}
                <svg
                  width="56"
                  height="58"
                  viewBox="0 0 64 64"
                  fill="none"
                  aria-hidden="true"
                  className="hidden md:block shrink-0 mt-1.5"
                >
                  <path
                    d="M0 4H26L62 60"
                    stroke="#286F83"
                    strokeWidth="0.9"
                    strokeOpacity="0.7"
                  />
                </svg>
              </div>

              {/* Center Teal Mango-Bean Icon */}
              <div className="flex flex-col items-center justify-center pt-5 pb-1">
                <img
                  src="/assets/portfolio/blue-mango-icon.png"
                  alt="Blue Mango Cafe combined mango and coffee bean emblem"
                  loading="lazy"
                  decoding="async"
                  className="w-[104px] md:w-[122px] h-auto object-contain transition-transform duration-300 hover:scale-105"
                />
                <div className="w-14 h-[1px] bg-[#286F83]/60 mt-7" aria-hidden="true" />
              </div>

              {/* Middle-right callout */}
              <div className="flex items-center gap-2.5 md:pt-8">
                <svg
                  width="48"
                  height="2"
                  viewBox="0 0 54 2"
                  fill="none"
                  aria-hidden="true"
                  className="hidden md:block shrink-0"
                >
                  <line
                    x1="0"
                    y1="1"
                    x2="54"
                    y2="1"
                    stroke="#286F83"
                    strokeWidth="0.9"
                    strokeOpacity="0.7"
                  />
                </svg>
                <p className="text-[13.5px] md:text-[15px] leading-[1.45] text-[#286F83] max-w-[335px] text-left">
                  The mango element symbolizes freshness, vibrancy, and a playful tropical spirit. It reflects the café&apos;s bright, uplifting atmosphere and focus on feel-good experiences.
                </p>
              </div>
            </div>

            {/* Bottom-center callout */}
            <p className="mt-6 text-center text-[13.5px] md:text-[15px] leading-[1.45] text-[#286F83] max-w-[600px] mx-auto">
              By merging a mango with a coffee bean, the icon visually expresses the union of freshness and comfort. It captures the brand&apos;s identity as a modern, relaxed space where everyday coffee meets a refreshing twist.
            </p>
          </div>

          {/* Right Column: 3 Brand Color Swatches */}
          <div className="grid grid-cols-3 lg:grid-cols-1 gap-4">
            {BRAND_SWATCHES.map((swatch) => (
              <button
                key={swatch.hex}
                type="button"
                onClick={() => handleCopyHex(swatch.hex)}
                aria-label={`Copy color hex ${swatch.hex}`}
                className="relative h-[108px] lg:h-[118px] rounded-[14px] shadow-[0_6px_14px_rgba(0,0,0,0.1)] p-3.5 flex items-end justify-end cursor-pointer transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E6A80]"
                style={{ backgroundColor: swatch.hex, color: swatch.textColor }}
              >
                <span className="font-display text-[14px] md:text-[15px] font-semibold tracking-wide">
                  {copiedHex === swatch.hex ? 'Copied' : swatch.hex}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Middle Row: Typography Card + Coffee Cup Mockup + Coffee Pouch Mockup */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.65fr_1fr_1fr] gap-5 mb-7">
          {/* Myriad Pro Typography Specimen Card */}
          <div className="rounded-[18px] bg-[#F7F4E3] shadow-[0_6px_18px_rgba(0,0,0,0.08)] p-6 md:p-7 flex flex-col justify-between min-h-[260px]">
            <div className="grid grid-cols-1 sm:grid-cols-[1fr_1.15fr] gap-6">
              <div>
                <span className="block text-[11px] font-medium text-[#286F83] mb-0.5">
                  Brand Font
                </span>
                <h3 className="font-myriad-specimen text-[26px] md:text-[30px] font-semibold text-[#1E6A80] tracking-tight">
                  Myriad Pro
                </h3>
              </div>

              <div className="flex flex-col justify-between gap-2.5 text-[#1E6A80] font-myriad-specimen">
                <div className="flex items-center justify-between text-[15px]">
                  <span className="font-normal">Regular</span>
                  <span className="font-normal">Aa</span>
                </div>
                <div className="flex items-center justify-between text-[15px]">
                  <span className="italic font-normal">Italic</span>
                  <span className="italic font-normal">Aa</span>
                </div>
                <div className="flex items-center justify-between text-[15px]">
                  <span className="font-bold">Bold</span>
                  <span className="font-bold">Aa</span>
                </div>
                <div className="flex items-center justify-between text-[15px]">
                  <span className="italic font-bold">Bold Italic</span>
                  <span className="italic font-bold">Aa</span>
                </div>
              </div>
            </div>

            <div className="mt-8 text-[11px] leading-[1.45] text-[#286F83] tracking-wide font-myriad-specimen">
              <div>ABCDEFGHIJKLMNOPRSTUVWXYZ</div>
              <div>abcdefghijklmnopqrstuvwxyz</div>
              <div className="tabular-nums">0123456789</div>
            </div>
          </div>

          {/* Paper Cup Mockup */}
          <div className="rounded-[18px] overflow-hidden shadow-[0_6px_18px_rgba(0,0,0,0.12)] bg-[#1f1f1f] aspect-[544/504] lg:aspect-auto lg:h-full">
            <img
              src="/assets/portfolio/blue-mango-cup.jpg"
              alt="Blue Mango Cafe branded takeaway coffee cup mockup"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Coffee Pouch Mockup */}
          <div className="rounded-[18px] overflow-hidden shadow-[0_6px_18px_rgba(0,0,0,0.12)] bg-[#e7e5e0] aspect-[544/504] lg:aspect-auto lg:h-full">
            <img
              src="/assets/portfolio/blue-mango-pouch.jpg"
              alt="Blue Mango Cafe foil coffee pouch packaging mockup"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Bottom Description & Software Credits */}
        <p className="text-[15px] md:text-[17px] leading-[1.6] text-[#1E6A80] font-normal">
          Blue Mango Café is a modern, approachable coffee brand that combines the comfort of everyday coffee rituals with the freshness and vibrancy of mangoes. The branding aims to create a cheerful, relaxed, and welcoming identity through a playful logo merging a coffee bean and a mango. A refreshing colour palette of teal, cream, and yellow, paired with rounded typography, establishes a friendly and contemporary visual language. The identity is extended across packaging and café merchandise to create a consistent and recognisable brand experience.
        </p>
        <p className="mt-4 font-display text-[14px] md:text-[16px] font-bold tracking-[0.02em] text-[#1E6A80] uppercase">
          SOFTWARES: ADOBE ILLUSTRATOR, ADOBE PHOTOSHOP, UNSPLASH (MOCKUPS)
        </p>
      </div>
    </section>
  );
};
