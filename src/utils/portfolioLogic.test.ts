import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PAGE_ORDER,
  PROJECTS,
  PUBLICATIONS,
  SKILL_DOMAINS,
  SOCIAL_CHANNELS,
} from '../data/portfolioData';
import {
  applyBoundaryResistance,
  buildMailtoUrl,
  buildWhatsAppUrl,
  evaluateHorizontalSwipe,
  filterProjectsByCategory,
  filterPublicationsByCategory,
  filterSkillsByCategory,
  getAdjacentPage,
  getConfirmedSocialChannels,
  getProjectCategories,
  getPublicationCategories,
  getSkillCategories,
  hasValidationErrors,
  resolvePageFromLocation,
  sanitizeContactInput,
  validateContactForm,
  validatePortraitFile,
} from './portfolioLogic';

test('resolvePageFromLocation resolves hash, pathname, aliases, and safe fallback', () => {
  assert.equal(resolvePageFromLocation('/', '#perfil', PAGE_ORDER), 'perfil');
  assert.equal(resolvePageFromLocation('/projetos', '', PAGE_ORDER), 'projetos');
  assert.equal(resolvePageFromLocation('/sobre-mim/', '', PAGE_ORDER), 'sobre');
  assert.equal(resolvePageFromLocation('/desconhecida', '', PAGE_ORDER), 'casa');
});

test('getAdjacentPage navigates cleanly and respects start/end boundaries', () => {
  assert.equal(getAdjacentPage('casa', 'prev', PAGE_ORDER), null);
  assert.equal(getAdjacentPage('casa', 'next', PAGE_ORDER), 'perfil');
  assert.equal(getAdjacentPage('contactos', 'next', PAGE_ORDER), null);
  assert.equal(getAdjacentPage('contactos', 'prev', PAGE_ORDER), 'competencias');
});

test('evaluateHorizontalSwipe distinguishes horizontal page swipes from vertical scrolling', () => {
  const swipeNext = evaluateHorizontalSwipe({
    dx: -95,
    dy: 12,
    durationMs: 220,
    currentIndex: 0,
    totalPages: PAGE_ORDER.length,
  });
  assert.deepEqual(swipeNext, { direction: 'next', targetIndex: 1 });

  const swipePrev = evaluateHorizontalSwipe({
    dx: 90,
    dy: 10,
    durationMs: 200,
    currentIndex: 2,
    totalPages: PAGE_ORDER.length,
  });
  assert.deepEqual(swipePrev, { direction: 'prev', targetIndex: 1 });

  const verticalScroll = evaluateHorizontalSwipe({
    dx: -30,
    dy: 110,
    durationMs: 200,
    currentIndex: 1,
    totalPages: PAGE_ORDER.length,
  });
  assert.deepEqual(verticalScroll, { direction: 'none', targetIndex: 1 });

  const boundaryBlocked = evaluateHorizontalSwipe({
    dx: 120,
    dy: 5,
    durationMs: 180,
    currentIndex: 0,
    totalPages: PAGE_ORDER.length,
  });
  assert.deepEqual(boundaryBlocked, { direction: 'none', targetIndex: 0 });
});

test('applyBoundaryResistance damps drag past first and last page limits', () => {
  assert.equal(applyBoundaryResistance(100, 0, 7), 25);
  assert.equal(applyBoundaryResistance(-100, 6, 7), -25);
  assert.equal(applyBoundaryResistance(-100, 2, 7), -100);
});

test('projects include all 5 required entries and filter accurately', () => {
  assert.equal(PROJECTS.length, 5);
  const categories = getProjectCategories(PROJECTS);
  assert.ok(categories.includes('Produto Digital'));
  assert.ok(categories.includes('Futuro'));

  const didygramOnly = filterProjectsByCategory(PROJECTS, 'Produto Digital');
  assert.equal(didygramOnly.length, 1);
  assert.equal(didygramOnly[0].id, 'didygram');
});

test('publications and skills filter cleanly by category', () => {
  const pubCats = getPublicationCategories(PUBLICATIONS);
  assert.equal(pubCats[0], 'Todas');
  assert.ok(pubCats.includes('Filosofia'));
  assert.equal(
    filterPublicationsByCategory(PUBLICATIONS, 'Filosofia').length,
    1
  );

  const skillCats = getSkillCategories(SKILL_DOMAINS);
  assert.equal(skillCats[0], 'Todas');
  assert.equal(
    filterSkillsByCategory(SKILL_DOMAINS, 'Engenharia & Tech').length,
    2
  );
});

test('buildWhatsAppUrl and buildMailtoUrl build URLs only when valid', () => {
  assert.equal(buildWhatsAppUrl(null, 'Olá'), null);
  assert.equal(
    buildWhatsAppUrl('+244 900 000 000', 'Olá Orlando'),
    'https://wa.me/244900000000?text=Ol%C3%A1%20Orlando'
  );
  assert.equal(buildMailtoUrl(null), null);
  assert.equal(
    buildMailtoUrl('contacto@orlando.ao', 'Projeto'),
    'mailto:contacto@orlando.ao?subject=Projeto'
  );
});

test('getConfirmedSocialChannels hides unconfirmed networks and includes confirmed ones', () => {
  assert.equal(getConfirmedSocialChannels(SOCIAL_CHANNELS).length, 0);
  const withConfirmed = getConfirmedSocialChannels([
    { id: 'linkedin', label: 'LinkedIn', url: 'https://linkedin.com/in/orlando' },
    { id: 'github', label: 'GitHub', url: null },
    { id: 'tiktok', label: 'TikTok', url: '' },
  ]);
  assert.equal(withConfirmed.length, 1);
});

test('validateContactForm and validatePortraitFile enforce validation rules', () => {
  const badErrors = validateContactForm({
    name: ' ',
    email: 'errado',
    subject: 'A',
    message: 'Curta',
  });
  assert.equal(hasValidationErrors(badErrors), true);

  const goodInput = {
    name: '  Mateus Silva  ',
    email: 'mateus@exemplo.ao',
    subject: 'Colaboração',
    message: 'Olá Orlando, gostaria de falar sobre um projeto.',
  };
  assert.equal(hasValidationErrors(validateContactForm(goodInput)), false);
  assert.equal(sanitizeContactInput(goodInput).name, 'Mateus Silva');

  assert.equal(
    validatePortraitFile({ type: 'image/jpeg', size: 1024 }).valid,
    true
  );
  assert.equal(
    validatePortraitFile({ type: 'application/pdf', size: 1024 }).valid,
    false
  );
});
