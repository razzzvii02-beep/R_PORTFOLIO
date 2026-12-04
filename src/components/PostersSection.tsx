import React, { useState } from 'react';
import { X } from 'lucide-react';
import { POSTER_ITEMS, PosterItem } from '../data/portfolioData';

export const PostersSection: React.FC = () => {
  const [selectedPoster, setSelectedPoster] = useState<PosterItem | null>(null);

  return (
    <section
      id="section-posters"
      aria-label="Posters"
      className="relative w-full bg-graph-paper pb-12"
    >
      {/* Top Metallic Spiral Notebook Rings */}
      <div className="w-full overflow-hidden leading-none select-none">
        <img
          src="/assets/portfolio/spiral-rings.webp"
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="w-full h-[54px] sm:h-[72px] md:h-[86px] object-cover object-top"
        />
      </div>

      <div className="max-w-[1340px] mx-auto px-4 sm:px-8 pt-6 md:pt-8">
        {/* Centered Tilted Periwinkle-Blue POSTERS Banner */}
        <div className="flex justify-center mb-6 md:mb-8">
          <div className="-rotate-[2.5deg] bg-[#7691E2] text-white px-14 md:px-24 py-3 md:py-3.5 shadow-[0_8px_16px_rgba(0,0,0,0.14)]">
            <h2 className="font-display text-[24px] md:text-[32px] font-bold tracking-[0.05em] uppercase whitespace-nowrap">
              POSTERS
            </h2>
          </div>
        </div>

        {/* Semi-Circular Fanned Posters Arc */}
        <div className="relative w-full max-w-[1220px] mx-auto">
          <img
            src="/assets/portfolio/posters-arc.webp"
            alt="Fanned semi-circular gallery of six graphic design posters"
            loading="lazy"
            decoding="async"
            className="w-full h-auto object-contain select-none"
          />

          {/* Interactive Poster Hotspots */}
          {POSTER_ITEMS.map((poster) => (
            <button
              key={poster.id}
              type="button"
              onClick={() => setSelectedPoster(poster)}
              aria-label={`Inspect ${poster.title}`}
              className="absolute cursor-pointer rounded-md hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-[#1E6A80] transition-colors"
              style={{
                left: `${poster.leftPercent}%`,
                top: `${poster.topPercent}%`,
                width: `${poster.widthPercent}%`,
                height: `${poster.heightPercent}%`,
                transform: `rotate(${poster.rotateDeg}deg)`,
              }}
            />
          ))}
        </div>

        {/* Bottom Caption */}
        <div className="text-center mt-4 md:mt-6">
          <p className="font-display text-[16px] md:text-[21px] font-semibold text-[#1E6A80] leading-snug">
            These posters are designed using softwares like
          </p>
          <p className="font-display text-[17px] md:text-[22px] font-bold text-[#1E6A80] tracking-[0.02em] uppercase mt-0.5">
            ADOBE PHOTOSHOP &amp; ADOBE ILLUSTRATOR
          </p>
        </div>
      </div>

      {/* Lightbox Detail Modal for Selected Poster */}
      {selectedPoster && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedPoster.title}
          onClick={() => setSelectedPoster(null)}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-[2px] flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#FCFBF6] rounded-2xl max-w-[680px] w-full p-5 sm:p-6 shadow-2xl border border-stone-200"
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <h3 className="font-display text-lg font-bold text-[#1E6A80]">
                  {selectedPoster.title}
                </h3>
                <p className="text-sm text-stone-600">{selectedPoster.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPoster(null)}
                aria-label="Close poster details"
                className="p-1.5 rounded-full hover:bg-stone-200 text-stone-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <img
              src="/assets/portfolio/posters-arc.webp"
              alt={selectedPoster.title}
              decoding="async"
              className="w-full h-auto rounded-lg"
            />
          </div>
        </div>
      )}
    </section>
  );
};
