import { useEffect, useRef, useState } from 'react';
import { HeroLanding } from './components/HeroLanding';
import { TableOfContentsSection } from './components/TableOfContentsSection';
import { BrandingSection } from './components/BrandingSection';
import { SocialMediaSection } from './components/SocialMediaSection';
import { PostersSection } from './components/PostersSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ContactSection } from './components/ContactSection';
import { TocCardId } from './data/portfolioData';
import {
  createInitialViewState,
  enterPortfolioFromHero,
  expandTocRoll,
  parseAutostartParam,
  PortfolioViewState,
  returnToHero,
  selectTocCard,
  toggleTocRoll,
} from './utils/navigation';

const TOC_CARD_IMAGES = [
  '/assets/portfolio/card-about.webp',
  '/assets/portfolio/card-projects.webp',
  '/assets/portfolio/card-exp.webp',
  '/assets/portfolio/card-contact.webp',
];

export default function App() {
  const [viewState, setViewState] = useState<PortfolioViewState>(() => {
    const autostart =
      typeof window !== 'undefined' && parseAutostartParam(window.location.search);
    return createInitialViewState(autostart);
  });
  const pendingAutoExpandRef = useRef(false);

  // Preload TOC card WebPs gently after initial mount or upon entering portfolio
  useEffect(() => {
    let cancelled = false;
    const preloadCards = () => {
      if (cancelled) return;
      TOC_CARD_IMAGES.forEach((src, index) => {
        window.setTimeout(() => {
          if (cancelled) return;
          const img = new Image();
          img.decoding = 'async';
          img.src = src;
        }, index * 60);
      });
    };

    if (viewState.screen === 'portfolio') {
      preloadCards();
      return () => {
        cancelled = true;
      };
    }

    const timer = window.setTimeout(preloadCards, 450);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [viewState.screen]);

  // Smoothly unroll the Table of Contents right after entering from Hero
  useEffect(() => {
    if (viewState.screen !== 'portfolio' || !pendingAutoExpandRef.current) {
      return;
    }
    const timer = window.setTimeout(() => {
      pendingAutoExpandRef.current = false;
      setViewState((prev) => expandTocRoll(prev));
    }, 220);
    return () => window.clearTimeout(timer);
  }, [viewState.screen]);

  const handleViewWork = () => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    pendingAutoExpandRef.current = true;
    setViewState((prev) => enterPortfolioFromHero(prev));
  };

  const handleBackToHero = () => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    pendingAutoExpandRef.current = false;
    setViewState((prev) => returnToHero(prev));
  };

  const handleToggleRoll = () => {
    pendingAutoExpandRef.current = false;
    setViewState((prev) => toggleTocRoll(prev));
  };

  const handleSelectCard = (cardId: TocCardId) => {
    setViewState((prev) => selectTocCard(prev, cardId));
  };

  const handleJumpToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <main
      data-screen={viewState.screen}
      data-toc-expanded={String(viewState.tocExpanded)}
      data-active-card={viewState.activeCard ?? 'none'}
      className="min-h-screen w-full bg-white"
    >
      {viewState.screen === 'hero' ? (
        <HeroLanding onViewWork={handleViewWork} />
      ) : (
        <div className="w-full animate-card-in">
          <TableOfContentsSection
            tocExpanded={viewState.tocExpanded}
            activeCard={viewState.activeCard}
            onBackToHero={handleBackToHero}
            onToggleRoll={handleToggleRoll}
            onSelectCard={handleSelectCard}
            onJumpToSection={handleJumpToSection}
          />
          <BrandingSection />
          <SocialMediaSection />
          <PostersSection />
          <ExperienceSection />
          <ContactSection />
        </div>
      )}
    </main>
  );
}
