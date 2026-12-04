import { TocCardId } from '../data/portfolioData';

export type AppScreen = 'hero' | 'portfolio';

export interface PortfolioViewState {
  screen: AppScreen;
  tocExpanded: boolean;
  activeCard: TocCardId | null;
}

export function createInitialViewState(autostart = false): PortfolioViewState {
  return {
    screen: autostart ? 'portfolio' : 'hero',
    tocExpanded: autostart,
    activeCard: autostart ? 'about' : null,
  };
}

export function enterPortfolioFromHero(state: PortfolioViewState): PortfolioViewState {
  return {
    ...state,
    screen: 'portfolio',
    tocExpanded: false,
    activeCard: null,
  };
}

export function returnToHero(state: PortfolioViewState): PortfolioViewState {
  return {
    ...state,
    screen: 'hero',
    tocExpanded: false,
    activeCard: null,
  };
}

export function expandTocRoll(state: PortfolioViewState): PortfolioViewState {
  return {
    ...state,
    tocExpanded: true,
  };
}

export function toggleTocRoll(state: PortfolioViewState): PortfolioViewState {
  return {
    ...state,
    tocExpanded: !state.tocExpanded,
  };
}

export function selectTocCard(
  state: PortfolioViewState,
  cardId: TocCardId
): PortfolioViewState {
  return {
    ...state,
    tocExpanded: true,
    activeCard: cardId,
  };
}

export function getTargetSectionId(projectNumber: string): string | null {
  switch (projectNumber) {
    case '01':
      return 'section-branding';
    case '02':
      return 'section-social-media';
    case '03':
      return 'section-posters';
    default:
      return null;
  }
}

export function parseAutostartParam(search: string): boolean {
  const params = new URLSearchParams(search);
  return params.get('autostart') === '1';
}
