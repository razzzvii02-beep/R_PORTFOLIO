import React from 'react';
import { CONTACT_STRIPS } from '../data/portfolioData';

export const ContactSection: React.FC = () => {
  return (
    <footer
      id="section-contact"
      aria-label="Contact Me"
      className="relative w-full bg-polka-blush p-5 sm:p-8 md:p-11"
    >
      {/* Cream Inner Box with Hand-Drawn Dark Brown Wavy Border */}
      <div className="relative max-w-[1340px] mx-auto bg-[#FCFBF5] border-[6px] border-[#64261B] rounded-[4px] px-6 sm:px-10 md:px-12 py-8 md:py-11 shadow-[0_6px_18px_rgba(99,37,26,0.14)] overflow-hidden">
        {/* Organic scalloped outline overlay matching the hand-drawn ink border */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-[5px] border-[3px] border-dashed border-[#64261B]/60 rounded-[6px]"
        />

        <div className="relative z-10 grid grid-cols-1 md:grid-cols-[175px_86px_1fr] lg:grid-cols-[195px_96px_1fr] items-center gap-6 md:gap-4 md:min-h-[380px] lg:min-h-[410px]">
          {/* Left: Vintage Coiled Handset + Social Icons */}
          <div className="relative mx-auto md:mx-0 w-[160px] sm:w-[180px] flex justify-center">
            <img
              src="/assets/portfolio/rotary-phone.webp"
              alt="Vintage burgundy telephone handset with Instagram, WhatsApp, Pinterest, and Gmail icons"
              loading="lazy"
              decoding="async"
              className="w-full h-auto object-contain select-none"
            />
            {/* Clickable social badge overlays positioned over the phone icons */}
            <a
              href="https://instagram.com/rajvi.hiremath"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram @rajvi.hiremath"
              className="absolute rounded-full hover:ring-2 hover:ring-[#64261B]/40 transition-all"
              style={{ left: '54%', top: '36%', width: '35%', height: '14%' }}
            />
            <a
              href="https://wa.me/917338677972"
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp +91 7338677972"
              className="absolute rounded-full hover:ring-2 hover:ring-[#64261B]/40 transition-all"
              style={{ left: '43%', top: '48%', width: '28%', height: '11%' }}
            />
            <a
              href="https://in.it/60sV6uWdj"
              target="_blank"
              rel="noreferrer"
              aria-label="Pinterest profile"
              className="absolute rounded-full hover:ring-2 hover:ring-[#64261B]/40 transition-all"
              style={{ left: '16%', top: '81%', width: '25%', height: '10%' }}
            />
            <a
              href="mailto:raajvihiremath@gmail.com"
              aria-label="Email raajvihiremath@gmail.com"
              className="absolute rounded-full hover:ring-2 hover:ring-[#64261B]/40 transition-all"
              style={{ left: '38%', top: '83%', width: '38%', height: '15%' }}
            />
          </div>

          {/* Center-left: Vertical CONTACT ME! */}
          <div className="flex items-center justify-center md:h-full">
            <h2 className="font-display text-[40px] sm:text-[48px] lg:text-[56px] font-bold text-[#5E2419] tracking-[0.04em] uppercase md:-rotate-90 whitespace-nowrap leading-none">
              CONTACT ME!
            </h2>
          </div>

          {/* Right: 4 Tilted Cream Contact Strips strictly contained inside the cream frame */}
          <div className="flex flex-col gap-5 sm:gap-6 items-center md:items-start w-full min-w-0 max-w-[740px] mx-auto px-1 sm:px-2">
            {CONTACT_STRIPS.map((strip, idx) => {
              const isExternal = strip.href.startsWith('http');
              const offsets = [
                'md:ml-[12%] md:w-[82%]',
                'md:ml-0 md:w-[98%]',
                'md:ml-0 md:w-[82%]',
                'md:ml-[5%] md:w-[94%]',
              ];
              return (
                <a
                  key={strip.id}
                  href={strip.href}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noreferrer' : undefined}
                  className={`${strip.tiltClass} ${offsets[idx]} w-full max-w-full bg-[#F6E2BA] hover:bg-[#F3D9A4] text-[#5E2419] px-5 sm:px-7 py-3.5 sm:py-4 shadow-[0_6px_14px_rgba(0,0,0,0.14)] font-display text-[clamp(14px,1.9vw,27px)] font-bold tracking-[0.01em] transition-all duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5E2419] block truncate`}
                >
                  {strip.displayText}
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
};
