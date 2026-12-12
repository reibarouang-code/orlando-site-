import {
  DEMO_CASE_STUDIES,
  FALLBACK_WHATSAPP_NUMBER,
  PAYPAY_DETAILS,
  type CaseStudyItem,
  type CustomContentItem,
  type PageId,
  type ProjectCategory,
  type ProjectItem,
  type PublicationCategory,
  type PublicationItem,
  type SkillCategory,
  type SkillDomain,
  type SocialChannelConfig,
} from '../data/portfolioData';
import { sanitizeVideoUrl } from './nicheMediaLogic';

export interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactValidationErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export interface PortraitValidationResult {
  valid: boolean;
  error?: string;
}

export interface SwipeEvaluationInput {
  dx: number;
  dy: number;
  durationMs: number;
  currentIndex: number;
  totalPages: number;
  distanceThreshold?: number;
  velocityThreshold?: number;
}

export interface SwipeEvaluationResult {
  direction: 'next' | 'prev' | 'none';
  targetIndex: number;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const ALLOWED_IMAGE_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/avif',
];
const MAX_PORTRAIT_BYTES = 8 * 1024 * 1024; // 8 MB

const DEMO_PAGE_PATHS: Record<string, PageId> = {
  'demos/estudo-editorial': 'demo-estudo-editorial',
  'demos/landing-minimal': 'demo-landing-minimal',
  'demos/social-grid': 'demo-social-grid',
  'demos/catalogo-luxo': 'demo-catalogo-luxo',
  'estudo-editorial': 'demo-estudo-editorial',
  'landing-minimal': 'demo-landing-minimal',
  'social-grid': 'demo-social-grid',
  'catalogo-luxo': 'demo-catalogo-luxo',
};

export function isDemoPage(page: PageId): boolean {
  return (
    page === 'demo-estudo-editorial' ||
    page === 'demo-landing-minimal' ||
    page === 'demo-social-grid' ||
    page === 'demo-catalogo-luxo'
  );
}

export function getUrlForPage(page: PageId): string {
  switch (page) {
    case 'casa':
      return '/';
    case 'privacidade':
      return '/privacidade';
    case 'demo-estudo-editorial':
      return '/demos/estudo-editorial';
    case 'demo-landing-minimal':
      return '/demos/landing-minimal';
    case 'demo-social-grid':
      return '/demos/social-grid';
    case 'demo-catalogo-luxo':
      return '/demos/catalogo-luxo';
    default:
      return `/#${page}`;
  }
}

export function resolvePageFromLocation(
  pathname: string,
  hash: string,
  order: PageId[]
): PageId {
  const cleanHash = hash.replace(/^#\/?/, '').trim().toLowerCase();
  if (
    cleanHash === 'privacidade' ||
    cleanHash === 'privacy' ||
    cleanHash === 'politica-de-privacidade'
  ) {
    return 'privacidade';
  }
  if (cleanHash in DEMO_PAGE_PATHS) {
    return DEMO_PAGE_PATHS[cleanHash];
  }
  if (order.includes(cleanHash as PageId)) {
    return cleanHash as PageId;
  }

  const cleanPath = pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
  if (cleanPath in DEMO_PAGE_PATHS) {
    return DEMO_PAGE_PATHS[cleanPath];
  }

  const pathAliases: Record<string, PageId> = {
    '': 'casa',
    home: 'casa',
    'sobre-mim': 'sobre',
    biblioteca: 'publicacoes',
    contacto: 'contactos',
    contact: 'contactos',
    privacidade: 'privacidade',
    privacy: 'privacidade',
    'politica-de-privacidade': 'privacidade',
  };

  if (cleanPath in pathAliases) {
    const mapped = pathAliases[cleanPath];
    if (mapped === 'privacidade' || order.includes(mapped)) {
      return mapped;
    }
  }

  if (order.includes(cleanPath as PageId)) {
    return cleanPath as PageId;
  }

  return 'casa';
}

export function getAdjacentPage(
  current: PageId,
  direction: 'next' | 'prev',
  order: PageId[]
): PageId | null {
  const index = order.indexOf(current);
  if (index === -1) return null;

  if (direction === 'next') {
    return index < order.length - 1 ? order[index + 1] : null;
  }
  return index > 0 ? order[index - 1] : null;
}

export function applyBoundaryResistance(
  dx: number,
  currentIndex: number,
  totalPages: number
): number {
  const atStart = currentIndex <= 0 && dx > 0;
  const atEnd = currentIndex >= totalPages - 1 && dx < 0;
  if (atStart || atEnd) {
    return dx * 0.25;
  }
  return dx;
}

export function evaluateHorizontalSwipe({
  dx,
  dy,
  durationMs,
  currentIndex,
  totalPages,
  distanceThreshold = 64,
  velocityThreshold = 0.45,
}: SwipeEvaluationInput): SwipeEvaluationResult {
  const absX = Math.abs(dx);
  const absY = Math.abs(dy);

  if (absX < 18 || absX <= absY * 1.25) {
    return { direction: 'none', targetIndex: currentIndex };
  }

  const safeDuration = Math.max(durationMs, 1);
  const velocity = absX / safeDuration;
  const triggered = absX >= distanceThreshold || velocity >= velocityThreshold;

  if (!triggered) {
    return { direction: 'none', targetIndex: currentIndex };
  }

  if (dx < 0 && currentIndex < totalPages - 1) {
    return { direction: 'next', targetIndex: currentIndex + 1 };
  }

  if (dx > 0 && currentIndex > 0) {
    return { direction: 'prev', targetIndex: currentIndex - 1 };
  }

  return { direction: 'none', targetIndex: currentIndex };
}

export function buildWhatsAppUrl(
  phoneNumber: string | null,
  presetMessage?: string
): string | null {
  if (!phoneNumber) return null;
  const digits = phoneNumber.replace(/\D/g, '');
  if (digits.length < 7) return null;
  const query = presetMessage
    ? `?text=${encodeURIComponent(presetMessage.trim())}`
    : '';
  return `https://wa.me/${digits}${query}`;
}

export function buildMailtoUrl(
  email: string | null,
  subject?: string
): string | null {
  if (!email) return null;
  const trimmed = email.trim();
  if (!EMAIL_REGEX.test(trimmed)) return null;
  const query = subject ? `?subject=${encodeURIComponent(subject.trim())}` : '';
  return `mailto:${trimmed}${query}`;
}

export function getConfirmedSocialChannels(
  channels: SocialChannelConfig[]
): Array<SocialChannelConfig & { url: string }> {
  return channels.filter(
    (channel): channel is SocialChannelConfig & { url: string } =>
      Boolean(channel.url && /^https?:\/\//i.test(channel.url.trim()))
  );
}

export function sanitizeMediaUrl(
  rawUrl: string | null | undefined
): string | null {
  if (!rawUrl) return null;
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith('/')) return trimmed;
  if (trimmed.startsWith('blob:')) return trimmed;
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (/^data:image\/(jpeg|jpg|png|webp|avif);base64,[A-Za-z0-9+/=]+$/i.test(trimmed)) {
    return trimmed;
  }
  return null;
}

export function sanitizeExternalLinkUrl(
  rawUrl: string | null | undefined
): string | null {
  if (!rawUrl) return null;
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith('/')) return trimmed;
  if (/^(https?:\/\/|mailto:|tel:)/i.test(trimmed)) return trimmed;
  return null;
}

export function getProjectCategories(projects: ProjectItem[]): string[] {
  const seen = new Set<string>(['Todos']);
  for (const project of projects) {
    if (project.category.trim()) {
      seen.add(project.category.trim());
    }
  }
  return Array.from(seen);
}

export function filterProjectsByCategory(
  projects: ProjectItem[],
  category: string
): ProjectItem[] {
  if (category === 'Todos') {
    return projects;
  }
  return projects.filter((project) => project.category === category);
}

export function getPublicationCategories(
  publications: PublicationItem[]
): string[] {
  const seen = new Set<string>(['Todas']);
  for (const item of publications) {
    if (item.category.trim()) {
      seen.add(item.category.trim());
    }
  }
  return Array.from(seen);
}

export function filterPublicationsByCategory(
  publications: PublicationItem[],
  category: string
): PublicationItem[] {
  if (category === 'Todas') {
    return publications;
  }
  return publications.filter((item) => item.category === category);
}

export function getSkillCategories(skills: SkillDomain[]): string[] {
  const seen = new Set<string>(['Todas']);
  for (const skill of skills) {
    if (skill.category.trim()) {
      seen.add(skill.category.trim());
    }
  }
  return Array.from(seen);
}

export function filterSkillsByCategory(
  skills: SkillDomain[],
  category: string
): SkillDomain[] {
  if (category === 'Todas') {
    return skills;
  }
  return skills.filter((skill) => skill.category === category);
}

export function sanitizeContactInput(
  values: ContactFormValues
): ContactFormValues {
  return {
    name: values.name.trim(),
    email: values.email.trim(),
    subject: values.subject.trim(),
    message: values.message.trim(),
  };
}

export function validateContactForm(
  rawValues: ContactFormValues
): ContactValidationErrors {
  const values = sanitizeContactInput(rawValues);
  const errors: ContactValidationErrors = {};

  if (values.name.length < 2) {
    errors.name = 'Indique o seu nome (mínimo 2 caracteres).';
  }

  if (!values.email) {
    errors.email = 'Indique um endereço de email.';
  } else if (!EMAIL_REGEX.test(values.email)) {
    errors.email = 'Introduza um endereço de email válido.';
  }

  if (values.subject.length < 3) {
    errors.subject = 'Indique o assunto da mensagem (mínimo 3 caracteres).';
  }

  if (values.message.length < 10) {
    errors.message = 'Escreva uma mensagem com pelo menos 10 caracteres.';
  }

  return errors;
}

export function hasValidationErrors(errors: ContactValidationErrors): boolean {
  return Object.values(errors).some((value) => Boolean(value));
}

export function validatePortraitFile(file: {
  type: string;
  size: number;
}): PortraitValidationResult {
  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    return {
      valid: false,
      error: 'Formato não suportado. Utilize JPG, PNG, WebP ou AVIF.',
    };
  }

  if (file.size <= 0 || file.size > MAX_PORTRAIT_BYTES) {
    return {
      valid: false,
      error: 'A imagem deve ter no máximo 8 MB.',
    };
  }

  return { valid: true };
}

/* ============================================================================
 * HELPERS DE CONVERSÃO, ESTUDOS DE CASO, PAYPAY & PARCERIAS
 * ============================================================================ */

export function resolveEffectiveWhatsAppNumber(
  phoneNumber: string | null | undefined
): string {
  const cleaned = phoneNumber?.trim() ?? '';
  const digits = cleaned.replace(/\D/g, '');
  if (digits.length >= 7) {
    return cleaned;
  }
  return FALLBACK_WHATSAPP_NUMBER;
}

export function buildCaseStudyWhatsAppUrl(
  phoneNumber: string | null | undefined,
  projectTitle: string,
  category?: string
): string {
  const target = resolveEffectiveWhatsAppNumber(phoneNumber);
  const categorySegment = category?.trim() ? ` (${category.trim()})` : '';
  const message = `Olá Orlando! Vi o projeto "${projectTitle.trim()}"${categorySegment} no teu portfólio e quero algo parecido para a minha marca.`;
  return buildWhatsAppUrl(target, message) ?? 'https://wa.me/244933239701';
}

export function buildPayPayProofWhatsAppUrl(
  phoneNumber: string | null | undefined,
  serviceTitle: string,
  planName: string,
  priceLabel: string
): string {
  const target = resolveEffectiveWhatsAppNumber(phoneNumber);
  const message = `Olá Orlando! Efetuei o pagamento via ${PAYPAY_DETAILS.methodName} para aderir ao serviço *${serviceTitle}* (Plano *${planName}* — *${priceLabel}*). Dados: Entidade ${PAYPAY_DETAILS.entity} | Referência ${PAYPAY_DETAILS.reference}. Segue o comprovativo!`;
  return buildWhatsAppUrl(target, message) ?? 'https://wa.me/244933239701';
}

export function buildPayPayQuestionWhatsAppUrl(
  phoneNumber: string | null | undefined,
  serviceTitle: string,
  planName: string,
  priceLabel: string
): string {
  const target = resolveEffectiveWhatsAppNumber(phoneNumber);
  const message = `Olá Orlando! Tenho interesse no serviço *${serviceTitle}* (Plano *${planName}* — *${priceLabel}*) e gostaria de tirar uma dúvida antes de pagar no ${PAYPAY_DETAILS.methodName}.`;
  return buildWhatsAppUrl(target, message) ?? 'https://wa.me/244933239701';
}

export function buildPartnershipWhatsAppUrl(
  phoneNumber: string | null | undefined
): string {
  const target = resolveEffectiveWhatsAppNumber(phoneNumber);
  const message =
    'Olá Orlando! Gostaria de propor uma parceria estratégica, co-produção ou patrocínio com o teu trabalho.';
  return buildWhatsAppUrl(target, message) ?? 'https://wa.me/244933239701';
}

export function parseCaseStudySummary(description: string): {
  whatWasDone: string;
  result: string | null;
} {
  const clean = description.trim();
  if (!clean) {
    return {
      whatWasDone: 'Projeto digital executado com foco em clareza e conversão.',
      result: null,
    };
  }

  const pipeMatch = clean.split(/\s*\|\s*(?=Resultado\s*:)/i);
  if (pipeMatch.length >= 2) {
    const what = pipeMatch[0]
      .replace(/^O que foi feito\s*:\s*/i, '')
      .trim();
    const res = pipeMatch
      .slice(1)
      .join(' | ')
      .replace(/^Resultado\s*:\s*/i, '')
      .trim();
    return {
      whatWasDone: what || clean,
      result: res || null,
    };
  }

  const inlineResultIdx = clean.search(/\bResultado\s*:/i);
  if (inlineResultIdx > 0) {
    const what = clean
      .slice(0, inlineResultIdx)
      .replace(/^O que foi feito\s*:\s*/i, '')
      .replace(/[|.\s]+$/, '')
      .trim();
    const res = clean
      .slice(inlineResultIdx)
      .replace(/^Resultado\s*:\s*/i, '')
      .trim();
    return {
      whatWasDone: what || clean,
      result: res || null,
    };
  }

  return {
    whatWasDone: clean.replace(/^O que foi feito\s*:\s*/i, '').trim(),
    result: null,
  };
}

export function mapSiteItemsToCaseStudies(
  items: CustomContentItem[]
): CaseStudyItem[] {
  if (!items || items.length === 0) {
    return DEMO_CASE_STUDIES;
  }

  return items.map((item) => {
    const parsed = parseCaseStudySummary(item.description);
    return {
      id: item.id,
      category: item.sectionLabel || 'Projeto',
      title: item.title,
      whatWasDone: parsed.whatWasDone,
      result:
        parsed.result ??
        'Estrutura editorial pensada para apresentação clara e contacto direto no WhatsApp.',
      priceOrValue: item.priceOrValue,
      imageUrl: sanitizeMediaUrl(item.imageUrl),
      imageAlt: item.imageAlt || item.title,
      ...(sanitizeVideoUrl(item.videoUrl)
        ? { videoUrl: sanitizeVideoUrl(item.videoUrl) }
        : {}),
      isDemo: false,
    };
  });
}

export function buildVisualPortfolioGallery(
  customItems: CustomContentItem[],
  minimumCount = 8
): CaseStudyItem[] {
  if (!customItems || customItems.length === 0) {
    return DEMO_CASE_STUDIES;
  }

  const cloudCases = mapSiteItemsToCaseStudies(customItems);
  if (cloudCases.length >= minimumCount) {
    return cloudCases;
  }

  const existingTitles = new Set(
    cloudCases.map((item) => item.title.trim().toLowerCase())
  );
  const complementary = DEMO_CASE_STUDIES.filter(
    (demo) => !existingTitles.has(demo.title.trim().toLowerCase())
  ).slice(0, Math.max(0, minimumCount - cloudCases.length));

  return [...cloudCases, ...complementary];
}

export function getCaseStudyCategories(items: CaseStudyItem[]): string[] {
  const seen = new Set<string>(['Todos']);
  for (const item of items) {
    if (item.category.trim()) {
      seen.add(item.category.trim());
    }
  }
  return Array.from(seen);
}

export function filterCaseStudiesByCategory(
  items: CaseStudyItem[],
  category: string
): CaseStudyItem[] {
  if (category === 'Todos') {
    return items;
  }
  return items.filter((item) => item.category === category);
}

