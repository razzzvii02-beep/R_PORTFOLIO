import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createInitialViewState,
  enterPortfolioFromHero,
  expandTocRoll,
  getTargetSectionId,
  parseAutostartParam,
  returnToHero,
  selectTocCard,
  toggleTocRoll,
} from './navigation';

test('initial state starts on hero unless autostart=1', () => {
  const normal = createInitialViewState(false);
  assert.equal(normal.screen, 'hero');
  assert.equal(normal.tocExpanded, false);
  assert.equal(normal.activeCard, null);

  const auto = createInitialViewState(true);
  assert.equal(auto.screen, 'portfolio');
  assert.equal(auto.tocExpanded, true);
  assert.equal(auto.activeCard, 'about');
});

test('entering portfolio from hero starts collapsed before unrolling', () => {
  const initial = createInitialViewState(false);
  const entered = enterPortfolioFromHero(initial);
  assert.equal(entered.screen, 'portfolio');
  assert.equal(entered.tocExpanded, false);
  assert.equal(entered.activeCard, null);

  const expanded = expandTocRoll(entered);
  assert.equal(expanded.tocExpanded, true);
});

test('selecting a TOC card expands roll and activates the requested card', () => {
  const entered = expandTocRoll(enterPortfolioFromHero(createInitialViewState(false)));
  const about = selectTocCard(entered, 'about');
  assert.equal(about.activeCard, 'about');

  const projects = selectTocCard(about, 'projects');
  assert.equal(projects.activeCard, 'projects');

  const exp = selectTocCard(projects, 'exp');
  assert.equal(exp.activeCard, 'exp');

  const contact = selectTocCard(exp, 'contact');
  assert.equal(contact.activeCard, 'contact');
});

test('toggleTocRoll collapses and expands the roll cleanly', () => {
  const state = expandTocRoll(enterPortfolioFromHero(createInitialViewState(false)));
  assert.equal(toggleTocRoll(state).tocExpanded, false);
  assert.equal(toggleTocRoll(toggleTocRoll(state)).tocExpanded, true);
});

test('returnToHero transitions back to hero and resets TOC state', () => {
  const active = selectTocCard(
    expandTocRoll(enterPortfolioFromHero(createInitialViewState(false))),
    'projects'
  );
  const back = returnToHero(active);
  assert.equal(back.screen, 'hero');
  assert.equal(back.tocExpanded, false);
  assert.equal(back.activeCard, null);
});

test('project link numbers map to the exact scroll target section IDs', () => {
  assert.equal(getTargetSectionId('01'), 'section-branding');
  assert.equal(getTargetSectionId('02'), 'section-social-media');
  assert.equal(getTargetSectionId('03'), 'section-posters');
  assert.equal(getTargetSectionId('99'), null);
});

test('parseAutostartParam detects autostart=1 query flag', () => {
  assert.equal(parseAutostartParam('?autostart=1'), true);
  assert.equal(parseAutostartParam('?autostart=0'), false);
  assert.equal(parseAutostartParam(''), false);
});
