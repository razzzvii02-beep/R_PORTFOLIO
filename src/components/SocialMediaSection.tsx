import React, { useState } from 'react';
import { Bookmark, Heart, MessageCircle, MoreVertical, Send, X } from 'lucide-react';
import { SOCIAL_POSTS, SocialPost } from '../data/portfolioData';

export const SocialMediaSection: React.FC = () => {
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({
    'post-1': true,
    'post-2': true,
    'post-3': true,
    'post-4': true,
  });
  const [savedIds, setSavedIds] = useState<Record<string, boolean>>({});
  const [activePost, setActivePost] = useState<SocialPost | null>(null);

  const toggleLike = (id: string) => {
    setLikedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleSave = (id: string) => {
    setSavedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="section-social-media"
      aria-label="Social Media — From Scratch"
      className="relative w-full bg-fibrous-paper pb-16"
    >
      {/* Top Pink Crochet Lace Scalloped Divider */}
      <div className="w-full overflow-hidden leading-none select-none">
        <img
          src="/assets/portfolio/lace-divider.webp"
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="w-full h-[54px] sm:h-[78px] md:h-[98px] object-cover object-top"
        />
      </div>

      <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-14 pt-6 md:pt-8">
        {/* Centered Tilted Coral-Red SOCIAL MEDIA Banner */}
        <div className="flex justify-center mb-8 md:mb-10">
          <div className="rotate-[2.5deg] bg-[#C85349] text-white px-12 md:px-20 py-3 md:py-4 shadow-[0_8px_16px_rgba(0,0,0,0.16)]">
            <h2 className="font-display text-[24px] md:text-[32px] font-bold tracking-[0.04em] uppercase whitespace-nowrap">
              SOCIAL MEDIA
            </h2>
          </div>
        </div>

        {/* Studio Heading & Narrative */}
        <div className="mb-10 text-[#1E6A80]">
          <h3 className="font-display text-[28px] md:text-[36px] font-bold text-[#1E6A80] mb-3 tracking-tight">
            From Scratch
          </h3>
          <p className="text-[15px] md:text-[17.5px] leading-[1.6] font-normal">
            <strong className="font-bold">From Scratch</strong> is a{' '}
            <strong className="font-bold">startup design studio</strong> that transforms ideas into meaningful visual experiences. It offers creative solutions across{' '}
            <strong className="font-bold">
              brand identity, packaging, social media, website design, and UI/UX
            </strong>
            . From building brands from the ground up to shaping their digital presence, the studio focuses on thoughtful design, creativity, and strategy to help businesses establish a distinct and memorable identity.
          </p>
          <p className="mt-5 text-[15px] md:text-[17.5px] leading-[1.6] font-normal">
            During my summer internship, I managed the studio&apos;s social media presence and assisted in designing creative collaterals for various branding and communication projects.
          </p>
        </div>

        {/* 4 Instagram Post Mockup Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-7">
          {SOCIAL_POSTS.map((post) => {
            const isLiked = !!likedIds[post.id];
            const isSaved = !!savedIds[post.id];
            return (
              <article
                key={post.id}
                className="bg-white rounded-[10px] shadow-[0_8px_20px_rgba(0,0,0,0.09)] pt-3 pb-4 flex flex-col"
              >
                {/* IG Header */}
                <div className="flex items-center justify-between px-3.5 pb-2.5">
                  <div className="flex items-center gap-2">
                    <img
                      src="/assets/portfolio/ig-avatar.png"
                      alt="fromscratch.in avatar"
                      loading="lazy"
                      decoding="async"
                      className="w-6 h-6 rounded-full object-cover border border-slate-200"
                    />
                    <span className="text-[11px] font-medium text-[#22252A]">
                      {post.handle}
                    </span>
                  </div>
                  <MoreVertical className="w-4 h-4 text-[#22252A]" aria-hidden="true" />
                </div>

                {/* IG Post Artwork slightly overhanging card sides just like the Figma design */}
                <button
                  type="button"
                  onClick={() => setActivePost(post)}
                  aria-label={`Inspect ${post.title}`}
                  className="relative -mx-2.5 aspect-[522/480] overflow-hidden shadow-[0_6px_16px_rgba(0,0,0,0.16)] cursor-pointer group focus-visible:outline-2 focus-visible:outline-[#1E6A80]"
                >
                  <img
                    src={post.image}
                    alt={post.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </button>

                {/* IG Action Footer */}
                <div className="flex items-center justify-between px-3.5 pt-3 text-[#22252A]">
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => toggleLike(post.id)}
                      aria-label={isLiked ? `Unlike ${post.title}` : `Like ${post.title}`}
                      className="cursor-pointer transition-transform active:scale-90 focus-visible:outline-2 focus-visible:outline-[#E11D48]"
                    >
                      <Heart
                        className={`w-[17px] h-[17px] ${
                          isLiked ? 'fill-[#E52E2D] text-[#E52E2D]' : 'text-[#22252A]'
                        }`}
                      />
                    </button>
                    <button
                      type="button"
                      onClick={() => setActivePost(post)}
                      aria-label={`View details for ${post.title}`}
                      className="cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1E6A80]"
                    >
                      <MessageCircle className="w-[17px] h-[17px]" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setActivePost(post)}
                      aria-label={`Share ${post.title}`}
                      className="cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1E6A80]"
                    >
                      <Send className="w-[16px] h-[16px]" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleSave(post.id)}
                    aria-label={isSaved ? `Remove bookmark for ${post.title}` : `Bookmark ${post.title}`}
                    className="cursor-pointer transition-transform active:scale-90 focus-visible:outline-2 focus-visible:outline-[#1E6A80]"
                  >
                    <Bookmark
                      className={`w-[17px] h-[17px] ${
                        isSaved ? 'fill-[#22252A] text-[#22252A]' : 'fill-[#22252A]/85 text-[#22252A]'
                      }`}
                    />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal when inspecting an Instagram post */}
      {activePost && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePost.title}
          onClick={() => setActivePost(null)}
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-[2px] flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl max-w-[540px] w-full overflow-hidden shadow-2xl"
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <img
                  src="/assets/portfolio/ig-avatar.png"
                  alt="fromscratch.in"
                  className="w-7 h-7 rounded-full border border-slate-200"
                />
                <span className="text-sm font-semibold text-slate-900">
                  {activePost.handle}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setActivePost(null)}
                aria-label="Close post preview"
                className="p-1.5 rounded-full hover:bg-slate-100 text-slate-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <img
              src={activePost.image}
              alt={activePost.title}
              className="w-full h-auto max-h-[65vh] object-cover"
            />
            <div className="p-4">
              <h4 className="font-display text-base font-bold text-slate-900">
                {activePost.title}
              </h4>
              <p className="mt-1 text-sm text-slate-600">{activePost.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
