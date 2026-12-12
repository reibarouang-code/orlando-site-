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
  getUrlForPage,
  hasValidationErrors,
  isDemoPage,
  resolvePageFromLocation,
  sanitizeContactInput,
  validateContactForm,
  validatePortraitFile,
} from './portfolioLogic';

test('resolvePageFromLocation, isDemoPage, and getUrlForPage resolve routes and demos cleanly', () => {
  assert.equal(resolvePageFromLocation('/', '#perfil', PAGE_ORDER), 'perfil');
  assert.equal(resolvePageFromLocation('/projetos', '', PAGE_ORDER), 'projetos');
  assert.equal(resolvePageFromLocation('/sobre-mim/', '', PAGE_ORDER), 'sobre');
  assert.equal(resolvePageFromLocation('/privacidade', '', PAGE_ORDER), 'privacidade');
  assert.equal(resolvePageFromLocation('/privacy', '', PAGE_ORDER), 'privacidade');
  assert.equal(resolvePageFromLocation('/', '#politica-de-privacidade', PAGE_ORDER), 'privacidade');
  assert.equal(resolvePageFromLocation('/demos/estudo-editorial', '', PAGE_ORDER), 'demo-estudo-editorial');
  assert.equal(resolvePageFromLocation('/demos/landing-minimal', '', PAGE_ORDER), 'demo-landing-minimal');
  assert.equal(resolvePageFromLocation('/demos/social-grid', '', PAGE_ORDER), 'demo-social-grid');
  assert.equal(resolvePageFromLocation('/demos/catalogo-luxo', '', PAGE_ORDER), 'demo-catalogo-luxo');
  assert.equal(resolvePageFromLocation('/desconhecida', '', PAGE_ORDER), 'casa');

  assert.equal(isDemoPage('demo-estudo-editorial'), true);
  assert.equal(isDemoPage('casa'), false);
  assert.equal(getUrlForPage('demo-estudo-editorial'), '/demos/estudo-editorial');
  assert.equal(getUrlForPage('privacidade'), '/privacidade');
  assert.equal(getUrlForPage('casa'), '/');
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

import {
  CONTACT_INFO,
  DEMO_CASE_STUDIES,
  FALLBACK_WHATSAPP_NUMBER,
  FAQ_ITEMS,
  INTERACTIVE_DEMOS,
  MANIFESTO_CONTENT,
  PARTNERSHIPS_CONTENT,
  PAYPAY_DETAILS,
  PRIVACY_POLICY_CONTENT,
  PROJECTS as BASE_PROJECTS,
  PUBLICATIONS as BASE_PUBLICATIONS,
  SERVICE_PLANS,
  SITE_IDENTITY,
  STUDIO_SERVICES_SHOWCASE,
  WORK_PROCESS_STEPS,
} from '../data/portfolioData';
import {
  deleteCustomItemById,
  deleteProjectById,
  deletePublicationById,
  isAdminRoute,
  mapCustomItemToSiteItemPayload,
  mapSiteItemRowToCustomItem,
  mapSiteSettingsRowToPartialState,
  mergeRemotePortfolioData,
  upsertCustomItem,
  upsertProject,
  upsertPublication,
} from './contentStore';
import {
  buildCaseStudyWhatsAppUrl,
  buildPartnershipWhatsAppUrl,
  buildPayPayProofWhatsAppUrl,
  buildPayPayQuestionWhatsAppUrl,
  buildVisualPortfolioGallery,
  filterCaseStudiesByCategory,
  getCaseStudyCategories,
  mapSiteItemsToCaseStudies,
  parseCaseStudySummary,
  resolveEffectiveWhatsAppNumber,
  sanitizeExternalLinkUrl,
  sanitizeMediaUrl,
} from './portfolioLogic';

test('confirmed CONTACT_INFO generates exact WhatsApp and Email action URLs', () => {
  assert.equal(
    buildWhatsAppUrl(
      CONTACT_INFO.whatsappNumber,
      CONTACT_INFO.whatsappDefaultMessage
    ),
    'https://wa.me/244933239701?text=Ol%C3%A1%20Orlando%2C%20vi%20o%20teu%20portf%C3%B3lio%20e%20gostaria%20de%20falar%20contigo!'
  );
  assert.equal(
    buildMailtoUrl(CONTACT_INFO.professionalEmail),
    'mailto:orlandoalfredo46@gmail.com'
  );
});

test('URL sanitization blocks dangerous schemes and permits valid media/links', () => {
  assert.equal(sanitizeMediaUrl('javascript:alert(1)'), null);
  assert.equal(sanitizeMediaUrl('data:text/html,<script>alert(1)</script>'), null);
  assert.equal(
    sanitizeMediaUrl('/assets/aistudio/portrait.jfif'),
    '/assets/aistudio/portrait.jfif'
  );
  assert.equal(
    sanitizeMediaUrl('https://example.com/photo.jpg'),
    'https://example.com/photo.jpg'
  );
  assert.equal(sanitizeExternalLinkUrl('javascript:void(0)'), null);
  assert.equal(
    sanitizeExternalLinkUrl('https://wa.me/244933239701'),
    'https://wa.me/244933239701'
  );
});

test('CRUD helpers add, edit, and delete projects, publications, and custom items cleanly', () => {
  const newProject = {
    ...BASE_PROJECTS[0],
    id: 'novo-projeto-teste',
    index: '',
    title: 'Novo Projeto',
    priceOrValue: '120.000 Kz',
  };
  const added = upsertProject(BASE_PROJECTS, newProject);
  assert.equal(added.length, BASE_PROJECTS.length + 1);
  assert.equal(added[added.length - 1].index, '06');

  const edited = upsertProject(added, { ...newProject, title: 'Projeto Editado' });
  assert.equal(edited.length, BASE_PROJECTS.length + 1);
  assert.equal(edited.find((p) => p.id === 'novo-projeto-teste')?.title, 'Projeto Editado');

  const removed = deleteProjectById(edited, 'novo-projeto-teste');
  assert.equal(removed.length, BASE_PROJECTS.length);

  const newPub = {
    ...BASE_PUBLICATIONS[0],
    id: 'nova-pub-teste',
    index: '',
    title: 'Novo Ensaio',
  };
  const pubAdded = upsertPublication(BASE_PUBLICATIONS, newPub);
  assert.equal(pubAdded.length, BASE_PUBLICATIONS.length + 1);
  assert.equal(deletePublicationById(pubAdded, 'nova-pub-teste').length, BASE_PUBLICATIONS.length);

  const customAdded = upsertCustomItem([], {
    id: 'custom-1',
    title: 'Consultoria Criativa',
    sectionLabel: 'Serviços',
    description: 'Sessão de direção visual e estratégia digital.',
    priceOrValue: '85.000 Kz',
    imageUrl: null,
    imageAlt: 'Consultoria Criativa',
    ctaLabel: 'Solicitar',
    ctaUrl: 'https://wa.me/244933239701',
  });
  assert.equal(customAdded.length, 1);
  assert.equal(deleteCustomItemById(customAdded, 'custom-1').length, 0);
});

test('admin route detection and Supabase row mappers normalize data safely', () => {
  assert.equal(isAdminRoute('/admin', ''), true);
  assert.equal(isAdminRoute('/admin/', ''), true);
  assert.equal(isAdminRoute('/', '#admin'), true);
  assert.equal(isAdminRoute('/projetos', ''), false);

  const mappedItem = mapSiteItemRowToCustomItem({
    id: 'uuid-123',
    title: '  Consultoria Criativa  ',
    section_label: 'Serviços',
    description: 'Sessão estratégica',
    price_or_value: '75.000 Kz',
    image_url: 'https://example.com/cover.jpg',
    video_url: 'https://cdn.example.com/loop.webm',
    cta_label: 'Falar no WhatsApp',
    cta_url: 'javascript:alert(1)',
  });
  assert.ok(mappedItem);
  assert.equal(mappedItem.id, 'uuid-123');
  assert.equal(mappedItem.title, 'Consultoria Criativa');
  assert.equal(mappedItem.imageUrl, 'https://example.com/cover.jpg');
  assert.equal(mappedItem.videoUrl, 'https://cdn.example.com/loop.webm');
  assert.equal(mappedItem.ctaUrl, null);

  const payload = mapCustomItemToSiteItemPayload(mappedItem);
  assert.equal(payload.title, 'Consultoria Criativa');
  assert.equal(payload.price_or_value, '75.000 Kz');
  assert.equal(payload.video_url, 'https://cdn.example.com/loop.webm');

  const partial = mapSiteSettingsRowToPartialState({
    id: 1,
    whatsapp_number: '+244 900 111 222',
    whatsapp_default_message: 'Olá da nuvem!',
    professional_email: 'cloud@orlando.ao',
    instagram_url: 'javascript:bad()',
  });
  const merged = mergeRemotePortfolioData([mappedItem], partial);
  assert.equal(merged.customItems.length, 1);
  assert.equal(merged.contact.whatsappNumber, '+244 900 111 222');
  assert.equal(merged.contact.whatsappDefaultMessage, 'Olá da nuvem!');
  assert.equal(merged.contact.professionalEmail, 'cloud@orlando.ao');
  assert.equal(merged.contact.instagramUrl, CONTACT_INFO.instagramUrl);
});

test('hero editorial copy, manifesto, 4-service showcase, 4 demos, 4-step process, FAQ, privacy policy, and PayPay details are complete', () => {
  assert.equal(
    SITE_IDENTITY.headline,
    'Design digital, web e presença social com estética atemporal.'
  );
  assert.ok(SITE_IDENTITY.subheadline.includes('Kilamba'));
  assert.ok(SITE_IDENTITY.portrait.imageUrl?.includes('Gemini_Generated_Image_mj5yjdmj5yjdmj5y'));

  assert.equal(MANIFESTO_CONTENT.pillars.length, 3);
  assert.ok(MANIFESTO_CONTENT.imageUrl.startsWith('/src/assets/images/'));

  assert.equal(STUDIO_SERVICES_SHOWCASE.length, 4);
  assert.deepEqual(
    STUDIO_SERVICES_SHOWCASE.map((s) => s.romanNumeral),
    ['I', 'II', 'III', 'IV']
  );
  for (const serviceItem of STUDIO_SERVICES_SHOWCASE) {
    assert.ok(serviceItem.imageUrl.startsWith('/src/assets/images/'));
  }

  assert.equal(INTERACTIVE_DEMOS.length, 4);
  for (const demo of INTERACTIVE_DEMOS) {
    assert.ok(demo.routePath.startsWith('/demos/'));
    assert.ok(demo.imageUrl.startsWith('/src/assets/images/'));
  }

  assert.equal(WORK_PROCESS_STEPS.length, 4);
  assert.deepEqual(
    WORK_PROCESS_STEPS.map((s) => s.number),
    ['01', '02', '03', '04']
  );

  assert.equal(FAQ_ITEMS.length, 6);
  assert.equal(PRIVACY_POLICY_CONTENT.sections.length, 6);

  assert.equal(SERVICE_PLANS.length, 4);
  for (const service of SERVICE_PLANS) {
    assert.ok(service.imageUrl.startsWith('/src/assets/images/'));
    assert.ok(service.imageAlt.length > 5);
    assert.equal(service.plans.length, 4);
    assert.deepEqual(
      service.plans.map((p) => p.name),
      ['Básico', 'Médio', 'Premium', 'Plus']
    );
    assert.equal(service.plans[0].priceLabel, '15.000 Kz');
  }

  assert.equal(PAYPAY_DETAILS.methodName, 'PayPay');
  assert.equal(PAYPAY_DETAILS.entity, '10116');
  assert.equal(PAYPAY_DETAILS.reference, '933239701');
  assert.equal(PARTNERSHIPS_CONTENT.title, 'Parcerias & Patrocínios');
  assert.equal(PARTNERSHIPS_CONTENT.ctaLabel, 'Propor Parceria ou Patrocínio');
  assert.equal(PARTNERSHIPS_CONTENT.highlights.length, 3);
  assert.ok(PARTNERSHIPS_CONTENT.bannerImageUrl.startsWith('/src/assets/images/'));
});

test('resolveEffectiveWhatsAppNumber and conversion WhatsApp URL builders use dynamic number or fallback', () => {
  assert.equal(resolveEffectiveWhatsAppNumber(null), FALLBACK_WHATSAPP_NUMBER);
  assert.equal(resolveEffectiveWhatsAppNumber('  '), FALLBACK_WHATSAPP_NUMBER);
  assert.equal(resolveEffectiveWhatsAppNumber('+244 912 345 678'), '+244 912 345 678');

  const caseUrl = buildCaseStudyWhatsAppUrl('+244 912 345 678', 'Marca Aurora', 'Identidade Visual');
  assert.ok(caseUrl.startsWith('https://wa.me/244912345678?text='));
  assert.ok(decodeURIComponent(caseUrl).includes('Marca Aurora'));
  assert.ok(decodeURIComponent(caseUrl).includes('Identidade Visual'));

  const proofUrl = buildPayPayProofWhatsAppUrl(null, 'Criação de Sites', 'Premium', '55.000 Kz');
  assert.ok(proofUrl.startsWith('https://wa.me/244933239701?text='));
  const decodedProof = decodeURIComponent(proofUrl);
  assert.ok(decodedProof.includes('Criação de Sites'));
  assert.ok(decodedProof.includes('Premium'));
  assert.ok(decodedProof.includes('55.000 Kz'));
  assert.ok(decodedProof.includes('10116'));
  assert.ok(decodedProof.includes('933239701'));

  const questionUrl = buildPayPayQuestionWhatsAppUrl(
    null,
    'Identidade Visual & Branding',
    'Básico',
    '15.000 Kz'
  );
  assert.ok(decodeURIComponent(questionUrl).includes('PayPay'));

  const partnerUrl = buildPartnershipWhatsAppUrl('+244 933 239 701');
  assert.ok(decodeURIComponent(partnerUrl).includes('parceria'));
});

test('parseCaseStudySummary, mapSiteItemsToCaseStudies, and buildVisualPortfolioGallery handle 8-project gallery and filters', () => {
  const demoList = mapSiteItemsToCaseStudies([]);
  assert.equal(demoList.length, 8);
  assert.deepEqual(demoList, DEMO_CASE_STUDIES);

  const cats = getCaseStudyCategories(demoList);
  assert.equal(cats[0], 'Todos');
  assert.ok(cats.includes('Identidade Visual'));
  assert.ok(cats.includes('Branding & Gaming'));
  assert.equal(filterCaseStudiesByCategory(demoList, 'Automação').length, 1);

  const piped = parseCaseStudySummary(
    'O que foi feito: Novo sistema visual | Resultado: +40% em pedidos qualificados'
  );
  assert.equal(piped.whatWasDone, 'Novo sistema visual');
  assert.equal(piped.result, '+40% em pedidos qualificados');

  const inline = parseCaseStudySummary(
    'Landing page rápida para telemóvel. Resultado: Mais orçamentos no WhatsApp.'
  );
  assert.equal(inline.whatWasDone, 'Landing page rápida para telemóvel');
  assert.equal(inline.result, 'Mais orçamentos no WhatsApp.');

  const customItem = {
    id: 'item-1',
    title: 'Site Clínica Vida',
    sectionLabel: 'Criação de Sites',
    description: 'O que foi feito: Site institucional responsivo | Resultado: Agendamentos diretos',
    priceOrValue: '55.000 Kz',
    imageUrl: 'javascript:bad()',
    imageAlt: 'Clínica Vida',
    videoUrl: '/videos/clinica-vida.webm',
    ctaLabel: 'Ver',
    ctaUrl: null,
  };
  const mapped = mapSiteItemsToCaseStudies([customItem]);
  assert.equal(mapped.length, 1);
  assert.equal(mapped[0].isDemo, false);
  assert.equal(mapped[0].imageUrl, null);
  assert.equal(mapped[0].videoUrl, '/videos/clinica-vida.webm');
  assert.equal(mapped[0].result, 'Agendamentos diretos');

  const combinedGallery = buildVisualPortfolioGallery([customItem], 8);
  assert.equal(combinedGallery.length, 8);
  assert.equal(combinedGallery[0].id, 'item-1');
  assert.equal(combinedGallery[0].isDemo, false);
  assert.equal(combinedGallery[1].isDemo, true);
});



