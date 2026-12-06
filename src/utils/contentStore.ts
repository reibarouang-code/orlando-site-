import {
  getDefaultPortfolioState,
  type CustomContentItem,
  type PortfolioContentState,
  type ProjectItem,
  type PublicationItem,
  type SkillDomain,
} from '../data/portfolioData';
import {
  sanitizeExternalLinkUrl,
  sanitizeMediaUrl,
} from './portfolioLogic';

export const PORTFOLIO_STORAGE_KEY = 'orlando_portfolio_content_v1';
export const ADMIN_SESSION_STORAGE_KEY = 'orlando_admin_session_v1';
const ADMIN_SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7; // 7 dias

export interface AdminSession {
  username: string;
  authenticatedAt: number;
  expiresAt: number;
}

/**
 * Contrato de persistência desacoplado para permitir futura troca
 * transparente por Supabase ou Firebase sem alterar componentes de UI.
 */
export interface PortfolioStorageAdapter {
  loadSync(): PortfolioContentState;
  saveSync(state: PortfolioContentState): void;
  resetSync(): PortfolioContentState;
}

function normalizeState(raw: Partial<PortfolioContentState> | null): PortfolioContentState {
  const defaults = getDefaultPortfolioState();
  if (!raw || typeof raw !== 'object') {
    return defaults;
  }

  return {
    identity: {
      ...defaults.identity,
      ...(raw.identity ?? {}),
      portrait: {
        ...defaults.identity.portrait,
        ...(raw.identity?.portrait ?? {}),
        imageUrl:
          raw.identity?.portrait && 'imageUrl' in raw.identity.portrait
            ? sanitizeMediaUrl(raw.identity.portrait.imageUrl)
            : defaults.identity.portrait.imageUrl,
      },
    },
    contact: {
      ...defaults.contact,
      ...(raw.contact ?? {}),
      whatsappDefaultMessage:
        !raw.contact?.whatsappDefaultMessage ||
        raw.contact.whatsappDefaultMessage ===
          'Olá Orlando, entro em contacto através do seu portfólio digital.'
          ? defaults.contact.whatsappDefaultMessage
          : raw.contact.whatsappDefaultMessage,
      instagramUrl:
        sanitizeExternalLinkUrl(raw.contact?.instagramUrl) ??
        defaults.contact.instagramUrl,
    },
    projects: Array.isArray(raw.projects)
      ? raw.projects.map((project, idx) => ({
          ...project,
          index: project.index || String(idx + 1).padStart(2, '0'),
          imageUrl: sanitizeMediaUrl(project.imageUrl),
          externalUrl: sanitizeExternalLinkUrl(project.externalUrl),
          gallery: Array.isArray(project.gallery)
            ? project.gallery.map((g) => ({
                ...g,
                url: sanitizeMediaUrl(g.url),
              }))
            : [],
          focusAreas: Array.isArray(project.focusAreas) ? project.focusAreas : [],
        }))
      : defaults.projects,
    publications: Array.isArray(raw.publications)
      ? raw.publications.map((pub, idx) => ({
          ...pub,
          index: pub.index || String(idx + 1).padStart(2, '0'),
          coverImageUrl: sanitizeMediaUrl(pub.coverImageUrl),
          bodyParagraphs: Array.isArray(pub.bodyParagraphs)
            ? pub.bodyParagraphs
            : [],
          keyQuestions: Array.isArray(pub.keyQuestions) ? pub.keyQuestions : [],
        }))
      : defaults.publications,
    skills: Array.isArray(raw.skills)
      ? raw.skills.map((skill, idx) => ({
          ...skill,
          index: skill.index || String(idx + 1).padStart(2, '0'),
          focusMarkers: Array.isArray(skill.focusMarkers)
            ? skill.focusMarkers
            : [],
        }))
      : defaults.skills,
    customItems: Array.isArray(raw.customItems)
      ? raw.customItems.map((item) => ({
          ...item,
          imageUrl: sanitizeMediaUrl(item.imageUrl),
          ctaUrl: sanitizeExternalLinkUrl(item.ctaUrl),
        }))
      : defaults.customItems,
    socials: Array.isArray(raw.socials)
      ? raw.socials.map((social) => ({
          ...social,
          url: sanitizeExternalLinkUrl(social.url),
        }))
      : defaults.socials,
  };
}

export class LocalStoragePortfolioAdapter implements PortfolioStorageAdapter {
  private readonly storageKey: string;

  constructor(storageKey = PORTFOLIO_STORAGE_KEY) {
    this.storageKey = storageKey;
  }

  loadSync(): PortfolioContentState {
    if (typeof window === 'undefined' || !window.localStorage) {
      return getDefaultPortfolioState();
    }
    try {
      const serialized = window.localStorage.getItem(this.storageKey);
      if (!serialized) {
        return getDefaultPortfolioState();
      }
      const parsed = JSON.parse(serialized) as Partial<PortfolioContentState>;
      return normalizeState(parsed);
    } catch {
      return getDefaultPortfolioState();
    }
  }

  saveSync(state: PortfolioContentState): void {
    if (typeof window === 'undefined' || !window.localStorage) {
      return;
    }
    const clean = normalizeState(state);
    window.localStorage.setItem(this.storageKey, JSON.stringify(clean));
  }

  resetSync(): PortfolioContentState {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.removeItem(this.storageKey);
    }
    return getDefaultPortfolioState();
  }
}

export const portfolioStore: PortfolioStorageAdapter =
  new LocalStoragePortfolioAdapter();

/* ============================================================================
 * OPERAÇÕES CRUD PURAS (TESTÁVEIS UNITARIAMENTE)
 * ============================================================================ */

export function upsertProject(
  projects: ProjectItem[],
  item: ProjectItem
): ProjectItem[] {
  const exists = projects.some((p) => p.id === item.id);
  if (exists) {
    return projects.map((p) => (p.id === item.id ? item : p));
  }
  const nextIndex = String(projects.length + 1).padStart(2, '0');
  return [...projects, { ...item, index: item.index || nextIndex }];
}

export function deleteProjectById(
  projects: ProjectItem[],
  id: string
): ProjectItem[] {
  return projects
    .filter((p) => p.id !== id)
    .map((p, idx) => ({ ...p, index: String(idx + 1).padStart(2, '0') }));
}

export function upsertPublication(
  publications: PublicationItem[],
  item: PublicationItem
): PublicationItem[] {
  const exists = publications.some((p) => p.id === item.id);
  if (exists) {
    return publications.map((p) => (p.id === item.id ? item : p));
  }
  const nextIndex = String(publications.length + 1).padStart(2, '0');
  return [...publications, { ...item, index: item.index || nextIndex }];
}

export function deletePublicationById(
  publications: PublicationItem[],
  id: string
): PublicationItem[] {
  return publications
    .filter((p) => p.id !== id)
    .map((p, idx) => ({ ...p, index: String(idx + 1).padStart(2, '0') }));
}

export function upsertCustomItem(
  items: CustomContentItem[],
  item: CustomContentItem
): CustomContentItem[] {
  const exists = items.some((i) => i.id === item.id);
  if (exists) {
    return items.map((i) => (i.id === item.id ? item : i));
  }
  return [...items, item];
}

export function deleteCustomItemById(
  items: CustomContentItem[],
  id: string
): CustomContentItem[] {
  return items.filter((i) => i.id !== id);
}

export function upsertSkill(
  skills: SkillDomain[],
  item: SkillDomain,
  previousTitle?: string
): SkillDomain[] {
  const matchKey = previousTitle ?? item.title;
  const exists = skills.some((s) => s.title === matchKey);
  if (exists) {
    return skills.map((s) => (s.title === matchKey ? item : s));
  }
  const nextIndex = String(skills.length + 1).padStart(2, '0');
  return [...skills, { ...item, index: item.index || nextIndex }];
}

export function deleteSkillByTitle(
  skills: SkillDomain[],
  title: string
): SkillDomain[] {
  return skills
    .filter((s) => s.title !== title)
    .map((s, idx) => ({ ...s, index: String(idx + 1).padStart(2, '0') }));
}

/* ============================================================================
 * AUTENTICAÇÃO & SESSÃO LOCAL DO PAINEL /admin
 * Nota: Ao integrar Supabase Auth ou Firebase Auth, substitua estas funções.
 * ============================================================================ */

function computeSimpleDigest(value: string): string {
  let hash = 2166136261;
  for (let i = 0; i < value.length; i += 1) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(16);
}

const EXPECTED_USER_DIGEST = computeSimpleDigest('umbelina');
const EXPECTED_PASS_DIGEST = computeSimpleDigest('umbelina');

export function verifyAdminCredentials(
  username: string,
  password: string
): boolean {
  const normalizedUser = username.trim().toLowerCase();
  return (
    computeSimpleDigest(normalizedUser) === EXPECTED_USER_DIGEST &&
    computeSimpleDigest(password) === EXPECTED_PASS_DIGEST
  );
}

export function saveAdminSession(username: string, now = Date.now()): AdminSession {
  const session: AdminSession = {
    username: username.trim().toLowerCase(),
    authenticatedAt: now,
    expiresAt: now + ADMIN_SESSION_TTL_MS,
  };
  if (typeof window !== 'undefined' && window.localStorage) {
    window.localStorage.setItem(
      ADMIN_SESSION_STORAGE_KEY,
      JSON.stringify(session)
    );
  }
  return session;
}

export function loadAdminSession(now = Date.now()): AdminSession | null {
  if (typeof window === 'undefined' || !window.localStorage) {
    return null;
  }
  try {
    const raw = window.localStorage.getItem(ADMIN_SESSION_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<AdminSession>;
    if (
      typeof parsed.username !== 'string' ||
      typeof parsed.expiresAt !== 'number' ||
      parsed.expiresAt <= now
    ) {
      window.localStorage.removeItem(ADMIN_SESSION_STORAGE_KEY);
      return null;
    }
    return {
      username: parsed.username,
      authenticatedAt: parsed.authenticatedAt ?? now,
      expiresAt: parsed.expiresAt,
    };
  } catch {
    return null;
  }
}

export function clearAdminSession(): void {
  if (typeof window !== 'undefined' && window.localStorage) {
    window.localStorage.removeItem(ADMIN_SESSION_STORAGE_KEY);
  }
}

export function isAdminRoute(pathname: string, hash: string): boolean {
  const cleanPath = pathname.replace(/\/+$/, '').toLowerCase();
  const cleanHash = hash.replace(/^#/, '').trim().toLowerCase();
  return cleanPath === '/admin' || cleanHash === 'admin';
}

export function createSlugId(prefix: string, title: string): string {
  const slug = title
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 36);
  const suffix = Math.random().toString(36).slice(2, 6);
  return `${prefix}-${slug || 'item'}-${suffix}`;
}
