import React from 'react';
import { EXPERIENCE_ITEMS } from '../data/portfolioData';

export const ExperienceSection: React.FC = () => {
  return (
    <section
      id="section-experience"
      aria-label="Experience"
      className="relative w-full bg-wood-light pt-8 sm:pt-10 pb-10 px-4 sm:px-6 lg:px-10"
    >
      <div className="relative max-w-[1340px] mx-auto">
        {/* Silver Binder Clip pinned to top-left */}
        <img
          src="/assets/portfolio/binder-clip.png"
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="relative z-20 w-[124px] sm:w-[158px] md:w-[186px] h-auto -mb-[58px] sm:-mb-[72px] md:-mb-[86px] ml-[4.5%] select-none pointer-events-none drop-shadow-[0_6px_12px_rgba(0,0,0,0.22)]"
        />

        {/* Tilted Pink EXPERIENCE Banner straddling top-right of the terracotta board */}
        <div className="relative z-20 flex justify-end pr-[3.5%] -mb-[24px] md:-mb-[30px]">
          <div className="-rotate-[6deg] bg-[#DB86A3] text-white px-10 sm:px-16 py-2.5 sm:py-3.5 shadow-[0_8px_16px_rgba(0,0,0,0.2)]">
            <h2 className="font-display text-[24px] sm:text-[32px] md:text-[38px] font-medium tracking-[0.04em] uppercase whitespace-nowrap leading-none">
              EXPERIENCE
            </h2>
          </div>
        </div>

        {/* Terracotta Textured Board */}
        <div
          className="relative z-10 rounded-[2px] px-5 sm:px-9 md:px-12 pt-11 sm:pt-14 pb-7 sm:pb-9 shadow-[0_10px_24px_rgba(0,0,0,0.2)]"
          style={{
            backgroundColor: '#BE4937',
            backgroundImage: 'url(/assets/portfolio/paper-red.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          {/* Top row: 1 and 2 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-7">
            {EXPERIENCE_ITEMS.slice(0, 2).map((item) => (
              <article
                key={item.number}
                className="bg-[#FAF8F2] rounded-[4px] shadow-[0_6px_14px_rgba(0,0,0,0.22)] px-4 sm:px-6 pt-4 pb-0 flex items-end gap-3 sm:gap-5 min-h-[164px] sm:min-h-[182px] overflow-hidden"
              >
                <span className="font-display text-[154px] sm:text-[184px] lg:text-[204px] font-extrabold text-[#BC4736] leading-[0.71] tabular-nums select-none shrink-0 translate-y-[5px]">
                  {item.number}
                </span>
                <div className="min-w-0 self-center pb-4 sm:pb-5">
                  <h3 className="font-display text-[22px] sm:text-[26px] lg:text-[29px] font-bold text-[#424547] tracking-tight uppercase leading-[1.12]">
                    {item.company}
                  </h3>
                  <p className="mt-2.5 text-[15px] sm:text-[17px] lg:text-[19px] text-[#4A4D4F] font-normal leading-snug">
                    ROLE: {item.role}
                  </p>
                  <p className="mt-1 text-[15px] sm:text-[17px] lg:text-[19px] text-[#4A4D4F] font-normal leading-snug">
                    DURATION: {item.duration}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* Bottom centered card: 3 */}
          <div className="mt-5 lg:mt-6 flex justify-center">
            <article className="w-full md:w-[calc(50%-14px)] bg-[#FAF8F2] rounded-[4px] shadow-[0_6px_14px_rgba(0,0,0,0.22)] px-4 sm:px-6 pt-4 pb-0 flex items-end gap-3 sm:gap-5 min-h-[164px] sm:min-h-[182px] overflow-hidden">
              <span className="font-display text-[154px] sm:text-[184px] lg:text-[204px] font-extrabold text-[#BC4736] leading-[0.71] tabular-nums select-none shrink-0 translate-y-[5px]">
                {EXPERIENCE_ITEMS[2].number}
              </span>
              <div className="min-w-0 self-center pb-4 sm:pb-5">
                <h3 className="font-display text-[22px] sm:text-[26px] lg:text-[29px] font-bold text-[#424547] tracking-tight uppercase leading-[1.12]">
                  {EXPERIENCE_ITEMS[2].company}
                </h3>
                <p className="mt-2.5 text-[15px] sm:text-[17px] lg:text-[19px] text-[#4A4D4F] font-normal leading-snug">
                  ROLE: {EXPERIENCE_ITEMS[2].role}
                </p>
                <p className="mt-1 text-[15px] sm:text-[17px] lg:text-[19px] text-[#4A4D4F] font-normal leading-snug">
                  DURATION: {EXPERIENCE_ITEMS[2].duration}
                </p>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
};
