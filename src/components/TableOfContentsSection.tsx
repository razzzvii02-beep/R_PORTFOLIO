import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import {
  CONTACT_STRIPS,
  PROJECT_LINKS,
  TOC_ITEMS,
  TocCardId,
} from '../data/portfolioData';

interface TableOfContentsSectionProps {
  tocExpanded: boolean;
  activeCard: TocCardId | null;
  onBackToHero: () => void;
  onToggleRoll: () => void;
  onSelectCard: (id: TocCardId) => void;
  onJumpToSection: (sectionId: string) => void;
}

export const TableOfContentsSection: React.FC<TableOfContentsSectionProps> = ({
  tocExpanded,
  activeCard,
  onBackToHero,
  onToggleRoll,
  onSelectCard,
  onJumpToSection,
}) => {
  const [loadedCards, setLoadedCards] = useState<Partial<Record<TocCardId, boolean>>>({});

  const markCardLoaded = (id: TocCardId) => {
    setLoadedCards((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  };

  return (
    <section
      id="section-toc"
      aria-label="Table of Contents"
      className="relative w-full min-h-[760px] lg:min-h-[880px] px-4 sm:px-8 lg:px-10 pt-6 sm:pt-9 pb-14 overflow-hidden"
      style={{
        background:
          'linear-gradient(180deg, #FFFFFF 0%, #F2F8FC 32%, #E2EFF8 78%, #D9EAF6 100%)',
      }}
    >
      <div className="relative max-w-[1440px] mx-auto">
        {/* Top-right Back button leading back to the Hero landing cover */}
        <div className="flex justify-end mb-3 lg:mb-0 lg:absolute lg:top-1 lg:right-0 lg:z-30">
          <button
            type="button"
            onClick={onBackToHero}
            aria-label="Back to cover page"
            className="inline-flex items-center gap-1.5 rounded-full bg-white/90 border border-[#454849]/20 px-4 py-1.5 text-[#454849] font-display text-[12px] sm:text-[13px] font-bold tracking-[0.06em] uppercase shadow-[0_4px_10px_rgba(0,0,0,0.08)] hover:bg-[#454849] hover:text-white active:scale-[0.98] transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E6A80]"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            BACK
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[248px_1fr] gap-6 lg:gap-8 items-start">
        {/* Left Column: Tilted TABLE OF CONTENTS + Metallic Slot + Pull-Down Roll */}
        <div className="flex flex-col items-center lg:items-start pt-1 w-full">
          {/* Tilted Dark Charcoal Banner */}
          <div className="relative z-20 -rotate-[2.5deg] bg-[#454849] text-white px-5 py-2.5 shadow-[0_6px_14px_rgba(0,0,0,0.18)] mb-3">
            <h1 className="font-display text-[21px] sm:text-[24px] font-bold tracking-[0.03em] uppercase whitespace-nowrap leading-none">
              TABLE OF CONTENTS
            </h1>
          </div>

          {/* Mobile/Phone Horizontal Metallic Slot + Sideways Pull-Out Blue Strip */}
          <nav
            aria-label="Mobile portfolio navigation"
            className="flex lg:hidden items-center w-full mt-1"
          >
            {/* Vertical Metallic Slot Bar on the left */}
            <div className="relative z-20 shrink-0 w-[18px] h-[94px] rounded-full bg-gradient-to-r from-[#ECEEEF] via-[#E1E3E5] to-[#CFD3D6] shadow-[0_4px_10px_rgba(0,0,0,0.16)] flex items-center justify-center">
              <button
                type="button"
                onClick={onToggleRoll}
                aria-expanded={tocExpanded}
                aria-label={tocExpanded ? 'Collapse table of contents bar' : 'Expand table of contents bar'}
                className="w-[5px] h-[68px] rounded-full bg-[#9AA0A4] shadow-inner cursor-pointer hover:bg-[#7E8589] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E6A80]"
              />
            </div>

            {/* Horizontal Blue Strip sliding sideways out of the slot */}
            <div className="relative z-10 flex-1 min-w-0 -ml-[9px] overflow-hidden rounded-r-[6px]">
              <div
                className="w-full h-[80px] bg-[#C6DFEE] rounded-r-[6px] shadow-[0_10px_20px_rgba(68,108,136,0.14)] pl-3.5 pr-1.5 py-1.5 flex items-stretch gap-1.5 will-change-transform"
                style={{
                  transform: tocExpanded ? 'translateX(0px)' : 'translateX(calc(-100% + 96px))',
                  transition: 'transform 900ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              >
                {TOC_ITEMS.map((item) => {
                  const isActive = activeCard === item.id;
                  return (
                    <button
                      key={`mobile-${item.id}`}
                      type="button"
                      onClick={() => onSelectCard(item.id)}
                      aria-pressed={isActive}
                      className={`flex-1 min-w-0 rounded-[6px] bg-ticket-dots px-1.5 py-1 flex flex-col justify-between cursor-pointer transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#1E6A80] ${
                        isActive
                          ? 'ring-2 ring-[#454849] shadow-sm'
                          : 'hover:shadow-sm'
                      }`}
                    >
                      <span className="font-display text-[8.5px] sm:text-[10px] font-bold tracking-[0.01em] text-[#4B4E4F] uppercase leading-none text-left truncate w-full">
                        {item.label}
                      </span>
                      <span className="font-display text-[22px] sm:text-[26px] font-extrabold text-[#4B4E4F] leading-[0.85] tabular-nums tracking-tight self-end">
                        {item.number}
                      </span>
                    </button>
                  );
                })}

                {/* Sideways CLICK TO VIEW tab */}
                <button
                  type="button"
                  onClick={onToggleRoll}
                  className="shrink-0 w-[18px] flex items-center justify-center font-display text-[7px] font-bold tracking-[0.06em] text-[#35393B] uppercase cursor-pointer hover:text-black transition-colors [writing-mode:vertical-rl] rotate-180 focus-visible:outline-2 focus-visible:outline-[#1E6A80]"
                >
                  CLICK TO VIEW
                </button>
              </div>
            </div>
          </nav>

          {/* Desktop Vertical Metallic Slot Bar + Pull-Down Blue Roll */}
          <div className="hidden lg:block">
            <div className="relative z-20 w-[232px] h-[22px] rounded-full bg-gradient-to-b from-[#ECEEEF] via-[#E1E3E5] to-[#CFD3D6] shadow-[0_4px_10px_rgba(0,0,0,0.15)] flex items-center justify-center ml-1">
              <button
                type="button"
                onClick={onToggleRoll}
                aria-expanded={tocExpanded}
                aria-label={tocExpanded ? 'Collapse table of contents roll' : 'Expand table of contents roll'}
                className="w-[184px] h-[6px] rounded-full bg-[#9AA0A4] shadow-inner cursor-pointer hover:bg-[#7E8589] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E6A80]"
              />
            </div>

            <div
              className="relative z-10 w-[184px] ml-[25px] -mt-[11px] h-[646px] pointer-events-none"
              style={{
                clipPath: tocExpanded
                  ? 'inset(0px -28px -32px -28px)'
                  : 'inset(0px -28px 470px -28px)',
                transition: 'clip-path 900ms cubic-bezier(0.22, 1, 0.36, 1)',
                willChange: 'clip-path',
              }}
            >
              <div
                className="bg-[#C6DFEE] rounded-b-[4px] shadow-[0_12px_24px_rgba(68,108,136,0.14)] px-3 pt-4 pb-3 flex flex-col gap-2.5 pointer-events-auto will-change-transform"
                style={{
                  transform: tocExpanded ? 'translateY(0px)' : 'translateY(-498px)',
                  transition: 'transform 900ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              >
                {TOC_ITEMS.map((item) => {
                  const isActive = activeCard === item.id;
                  const isRightAligned = item.number === '01' || item.number === '03';
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onSelectCard(item.id)}
                      aria-pressed={isActive}
                      className={`group w-full h-[138px] rounded-[8px] bg-ticket-dots px-3.5 py-2.5 flex flex-col justify-between cursor-pointer transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E6A80] ${
                        isActive
                          ? 'ring-2 ring-[#454849] shadow-md'
                          : 'hover:shadow-md hover:-translate-y-0.5'
                      }`}
                    >
                      <span
                        className={`font-display text-[17px] font-bold tracking-[0.02em] text-[#4B4E4F] uppercase leading-tight ${
                          isRightAligned ? 'self-end text-right' : 'self-start text-left'
                        }`}
                      >
                        {item.label}
                      </span>
                      <span
                        className={`font-display text-[54px] font-extrabold text-[#4B4E4F] leading-[0.82] tabular-nums tracking-tight ${
                          isRightAligned ? 'self-end text-right' : 'self-start text-left'
                        }`}
                      >
                        {item.number}
                      </span>
                    </button>
                  );
                })}

                {/* Bottom CLICK TO VIEW strip */}
                <button
                  type="button"
                  onClick={onToggleRoll}
                  className="w-full h-[26px] flex items-center justify-center text-center font-display text-[12px] font-bold tracking-[0.06em] text-[#35393B] uppercase cursor-pointer hover:text-black transition-colors focus-visible:outline-2 focus-visible:outline-[#1E6A80]"
                >
                  CLICK TO VIEW
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Larger Scrapbook Cards dissolving in as one unified element */}
        <div className="relative w-full max-w-[1030px] mx-auto lg:mx-0 pt-1 lg:pt-2 min-h-[400px] lg:min-h-[720px] flex items-center justify-center">
          {activeCard === 'about' && (
            <div
              key="about"
              className={`relative w-full aspect-[1720/1315] transition-opacity duration-200 ease-out ${
                loadedCards.about ? 'opacity-100 animate-card-in' : 'opacity-0'
              }`}
              style={{ containerType: 'inline-size' }}
              data-testid="toc-card-about"
            >
              <img
                src="/assets/portfolio/card-about.webp"
                alt="About Rajvi Hiremath scrapbook card"
                decoding="async"
                loading="eager"
                ref={(el) => {
                  if (el?.complete) markCardLoaded('about');
                }}
                onLoad={() => markCardLoaded('about')}
                className="w-full h-full object-contain select-none pointer-events-none"
              />
              {/* Bio text scaled strictly in cqw to card width so it matches Figma layout and never overflows */}
              <div
                className="absolute flex flex-col justify-start text-[#1E6A80] bg-[#FBFAFB] overflow-hidden"
                style={{
                  left: '49.6%',
                  top: '39.4%',
                  width: '36.2%',
                  height: '26.5%',
                }}
              >
                <p className="text-[1.58cqw] leading-[1.40] font-normal">
                  I&apos;m <strong className="font-bold">Rajvi Hiremath</strong>, a{' '}
                  <strong className="font-bold">communication designer</strong> who enjoys{' '}
                  <strong className="font-bold">exploring ideas through visuals</strong>,{' '}
                  <strong className="font-bold">experimenting with creativity</strong>, and{' '}
                  <strong className="font-bold">turning thoughts into meaningful design experiences</strong>.
                </p>
                <p className="mt-[1.35cqw] text-[1.58cqw] leading-[1.35] font-normal">
                  Always curious, always creating!
                </p>
              </div>
            </div>
          )}

          {activeCard === 'projects' && (
            <div
              key="projects"
              className="animate-card-in relative w-full aspect-[1720/1315]"
              data-testid="toc-card-projects"
            >
              <img
                src="/assets/portfolio/card-projects.webp"
                alt="Projects table of contents yellow paper card"
                decoding="async"
                loading="eager"
                className="w-full h-full object-contain select-none pointer-events-none"
              />
              {/* Accessible clickable buttons mapped directly over 01 BRANDING, 02 SOCIAL MEDIA, 03 POSTERS */}
              <button
                type="button"
                onClick={() => onJumpToSection(PROJECT_LINKS[0].targetSectionId)}
                aria-label="01 Branding — Jump to Blue Mango Cafe Branding section"
                className="absolute cursor-pointer rounded-[10px] hover:bg-amber-900/5 active:scale-[0.99] transition-all focus-visible:outline-2 focus-visible:outline-[#1E6A80]"
                style={{ left: '13.5%', top: '34.5%', width: '75.5%', height: '12%' }}
              />
              <button
                type="button"
                onClick={() => onJumpToSection(PROJECT_LINKS[1].targetSectionId)}
                aria-label="02 Social Media — Jump to From Scratch Social Media section"
                className="absolute cursor-pointer rounded-[10px] hover:bg-amber-900/5 active:scale-[0.99] transition-all focus-visible:outline-2 focus-visible:outline-[#1E6A80]"
                style={{ left: '13.2%', top: '51.5%', width: '75.5%', height: '12.5%' }}
              />
              <button
                type="button"
                onClick={() => onJumpToSection(PROJECT_LINKS[2].targetSectionId)}
                aria-label="03 Posters — Jump to Posters section"
                className="absolute cursor-pointer rounded-[10px] hover:bg-amber-900/5 active:scale-[0.99] transition-all focus-visible:outline-2 focus-visible:outline-[#1E6A80]"
                style={{ left: '13.5%', top: '72%', width: '75.8%', height: '12.5%', transform: 'rotate(-2deg)' }}
              />
            </div>
          )}

          {activeCard === 'exp' && (
            <div
              key="exp"
              className="animate-card-in relative w-full aspect-[1720/1315]"
              data-testid="toc-card-exp"
            >
              <img
                src="/assets/portfolio/card-exp.webp"
                alt="Experience lavender paper card showing Marketing Mojito, Insyble Tech, and From Scratch"
                decoding="async"
                loading="eager"
                className="w-full h-full object-contain select-none"
              />
              <button
                type="button"
                onClick={() => onJumpToSection('section-experience')}
                aria-label="View full Experience section below"
                className="sr-only focus:not-sr-only focus:absolute focus:bottom-4 focus:right-4 bg-[#454849] text-white px-3 py-1.5 rounded text-xs"
              >
                Jump to Experience Section
              </button>
            </div>
          )}

          {activeCard === 'contact' && (
            <div
              key="contact"
              className="animate-card-in relative w-full aspect-[1720/1315]"
              data-testid="toc-card-contact"
            >
              <img
                src="/assets/portfolio/card-contact.webp"
                alt="Contact details blue paper card"
                decoding="async"
                loading="eager"
                className="w-full h-full object-contain select-none pointer-events-none"
              />
              {/* Interactive link hotspots aligned directly on the 4 cream contact strips */}
              <a
                href={CONTACT_STRIPS[0].href}
                aria-label="Call +91 7338677972"
                className="absolute rounded hover:bg-amber-950/5 transition-colors focus-visible:outline-2 focus-visible:outline-[#1E6A80]"
                style={{ left: '32%', top: '24%', width: '51%', height: '10.5%', transform: 'rotate(-2deg)' }}
              />
              <a
                href={CONTACT_STRIPS[1].href}
                aria-label="Email raajvihiremath@gmail.com"
                className="absolute rounded hover:bg-amber-950/5 transition-colors focus-visible:outline-2 focus-visible:outline-[#1E6A80]"
                style={{ left: '19.5%', top: '39%', width: '62%', height: '10.5%', transform: 'rotate(0.5deg)' }}
              />
              <a
                href={CONTACT_STRIPS[2].href}
                target="_blank"
                rel="noreferrer"
                aria-label="Open Instagram @rajvi.hiremath"
                className="absolute rounded hover:bg-amber-950/5 transition-colors focus-visible:outline-2 focus-visible:outline-[#1E6A80]"
                style={{ left: '18%', top: '53.5%', width: '54%', height: '10.5%', transform: 'rotate(-1deg)' }}
              />
              <a
                href={CONTACT_STRIPS[3].href}
                target="_blank"
                rel="noreferrer"
                aria-label="Open Pinterest https://in.it/60sV6uWdj"
                className="absolute rounded hover:bg-amber-950/5 transition-colors focus-visible:outline-2 focus-visible:outline-[#1E6A80]"
                style={{ left: '22%', top: '69%', width: '61%', height: '10.5%', transform: 'rotate(-0.6deg)' }}
              />
            </div>
          )}
        </div>
        </div>
      </div>
    </section>
  );
};
