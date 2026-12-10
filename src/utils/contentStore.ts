import {
  getDefaultPortfolioState,
  type CustomContentItem,
  type PortfolioContentState,
  type ProjectItem,
  type PublicationItem,
  type SkillDomain,
  type SocialChannelConfig,
} from '../data/portfolioData';
import {
  isSupabaseConfigured,
  supabase,
  type Json,
  type SiteItemInsert,
  type SiteSettingsInsert,
} from '../lib/supabaseClient';
import {
  sanitizeExternalLinkUrl,
  sanitizeMediaUrl,
} from './portfolioLogic';
import { sanitizeVideoUrl } from './nicheMediaLogic';

export interface SupabaseFetchResult {
  state: PortfolioContentState;
  fromCloud: boolean;
  error: string | null;
}

export interface SupabaseMutationResult<T> {
  data: T | null;
  error: string | null;
}

function asNonEmptyString(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

function normalizeState(
  raw: Partial<PortfolioContentState> | null
): PortfolioContentState {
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
      whatsappNumber:
        raw.contact && 'whatsappNumber' in raw.contact
          ? asNonEmptyString(raw.contact.whatsappNumber)
          : defaults.contact.whatsappNumber,
      whatsappDefaultMessage:
        asNonEmptyString(raw.contact?.whatsappDefaultMessage) ??
        defaults.contact.whatsappDefaultMessage,
      professionalEmail:
        raw.contact && 'professionalEmail' in raw.contact
          ? asNonEmptyString(raw.contact.professionalEmail)
          : defaults.contact.professionalEmail,
      instagramHandle:
        asNonEmptyString(raw.contact?.instagramHandle) ??
        defaults.contact.instagramHandle,
      instagramUrl:
        sanitizeExternalLinkUrl(raw.contact?.instagramUrl) ??
        defaults.contact.instagramUrl,
      locationLabel:
        asNonEmptyString(raw.contact?.locationLabel) ??
        defaults.contact.locationLabel,
    },
    projects: Array.isArray(raw.projects)
      ? raw.projects.map((project, idx) => ({
          ...project,
          index: project.index || String(idx + 1).padStart(2, '0'),
          imageUrl: sanitizeMediaUrl(project.imageUrl),
          videoUrl: sanitizeVideoUrl(project.videoUrl),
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
          videoUrl: sanitizeVideoUrl(item.videoUrl),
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

/* ============================================================================
 * MAPEADORES PUROS SUPABASE <-> ESTADO DA APLICAÇÃO
 * ============================================================================ */

export function mapSiteItemRowToCustomItem(
  row: Record<string, unknown> | null | undefined
): CustomContentItem | null {
  if (!row || typeof row !== 'object') return null;

  const rawId = row.id;
  const id =
    typeof rawId === 'string' || typeof rawId === 'number'
      ? String(rawId).trim()
      : '';
  const title = asNonEmptyString(row.title);
  if (!id || !title) return null;

  const description = asNonEmptyString(row.description) ?? '';
  const sectionLabel =
    asNonEmptyString(row.section_label) ??
    asNonEmptyString(row.category) ??
    'Destaque';
  const priceOrValue =
    asNonEmptyString(row.price_or_value) ??
    asNonEmptyString(row.price) ??
    null;
  const imageUrl = sanitizeMediaUrl(
    asNonEmptyString(row.image_url) ?? asNonEmptyString(row.image)
  );
  const imageAlt = asNonEmptyString(row.image_alt) ?? title;
  const videoUrl = sanitizeVideoUrl(
    asNonEmptyString(row.video_url) ?? asNonEmptyString(row.video)
  );
  const ctaLabel = asNonEmptyString(row.cta_label) ?? 'Saber mais';
  const ctaUrl = sanitizeExternalLinkUrl(asNonEmptyString(row.cta_url));

  return {
    id,
    title,
    sectionLabel,
    description,
    priceOrValue,
    imageUrl,
    imageAlt,
    ...(videoUrl ? { videoUrl } : {}),
    ctaLabel,
    ctaUrl,
  };
}

export function mapCustomItemToSiteItemPayload(
  item: Omit<CustomContentItem, 'id'>
): SiteItemInsert {
  const title = item.title.trim();
  const cleanVideoUrl = sanitizeVideoUrl(item.videoUrl);
  return {
    title,
    section_label: item.sectionLabel.trim() || 'Destaque',
    description: item.description.trim(),
    price_or_value: item.priceOrValue?.trim() || null,
    image_url: sanitizeMediaUrl(item.imageUrl),
    image_alt: item.imageAlt.trim() || title,
    ...(cleanVideoUrl ? { video_url: cleanVideoUrl } : {}),
    cta_label: item.ctaLabel.trim() || 'Saber mais',
    cta_url: sanitizeExternalLinkUrl(item.ctaUrl),
  };
}

export function mapSiteSettingsRowToPartialState(
  row: Record<string, unknown> | null | undefined
): Partial<PortfolioContentState> {
  if (!row || typeof row !== 'object') return {};

  const defaults = getDefaultPortfolioState();
  const hasWhatsappCol =
    'whatsapp_number' in row || 'whatsapp' in row;
  const hasEmailCol =
    'professional_email' in row || 'email' in row;

  const whatsappRaw =
    'whatsapp_number' in row ? row.whatsapp_number : row.whatsapp;
  const emailRaw =
    'professional_email' in row ? row.professional_email : row.email;

  const contact = {
    ...defaults.contact,
    whatsappNumber: hasWhatsappCol
      ? asNonEmptyString(whatsappRaw)
      : defaults.contact.whatsappNumber,
    whatsappDefaultMessage:
      asNonEmptyString(row.whatsapp_default_message) ??
      asNonEmptyString(row.whatsapp_message) ??
      defaults.contact.whatsappDefaultMessage,
    professionalEmail: hasEmailCol
      ? asNonEmptyString(emailRaw)
      : defaults.contact.professionalEmail,
    instagramHandle:
      asNonEmptyString(row.instagram_handle) ?? defaults.contact.instagramHandle,
    instagramUrl:
      sanitizeExternalLinkUrl(asNonEmptyString(row.instagram_url)) ??
      defaults.contact.instagramUrl,
    locationLabel:
      asNonEmptyString(row.location_label) ?? defaults.contact.locationLabel,
  };

  const socials = Array.isArray(row.socials)
    ? (row.socials as SocialChannelConfig[]).map((s) => ({
        id: s.id,
        label: s.label,
        url: sanitizeExternalLinkUrl(s.url),
      }))
    : undefined;

  const identity =
    row.identity && typeof row.identity === 'object'
      ? (row.identity as PortfolioContentState['identity'])
      : undefined;

  const projects = Array.isArray(row.projects)
    ? (row.projects as ProjectItem[])
    : undefined;

  const publications = Array.isArray(row.publications)
    ? (row.publications as PublicationItem[])
    : undefined;

  const skills = Array.isArray(row.skills)
    ? (row.skills as SkillDomain[])
    : undefined;

  return {
    contact,
    ...(socials ? { socials } : {}),
    ...(identity ? { identity } : {}),
    ...(projects ? { projects } : {}),
    ...(publications ? { publications } : {}),
    ...(skills ? { skills } : {}),
  };
}

export function mergeRemotePortfolioData(
  items: CustomContentItem[],
  settingsPartial: Partial<PortfolioContentState>
): PortfolioContentState {
  return normalizeState({
    ...settingsPartial,
    customItems: items,
  });
}

/* ============================================================================
 * REPOSITÓRIO SUPABASE (LEITURA, ESCRITA E REALTIME)
 * ============================================================================ */

function isMissingColumnError(error: { code?: string; message?: string } | null): boolean {
  if (!error) return false;
  return (
    error.code === 'PGRST204' ||
    error.code === '42703' ||
    (typeof error.message === 'string' &&
      (error.message.includes('column') || error.message.includes('schema cache')))
  );
}

export async function fetchPortfolioFromSupabase(): Promise<SupabaseFetchResult> {
  const defaults = getDefaultPortfolioState();
  if (!isSupabaseConfigured || !supabase) {
    return {
      state: defaults,
      fromCloud: false,
      error: null,
    };
  }

  try {
    const [itemsResponse, settingsResponse] = await Promise.all([
      supabase
        .from('site_items')
        .select('*')
        .order('created_at', { ascending: true }),
      supabase
        .from('site_settings')
        .select('*')
        .eq('id', 1)
        .maybeSingle(),
    ]);

    if (itemsResponse.error && settingsResponse.error) {
      return {
        state: defaults,
        fromCloud: false,
        error:
          itemsResponse.error.message ||
          settingsResponse.error.message ||
          'Erro ao carregar dados do Supabase.',
      };
    }

    const customItems = Array.isArray(itemsResponse.data)
      ? itemsResponse.data
          .map((row) => mapSiteItemRowToCustomItem(row as Record<string, unknown>))
          .filter((item): item is CustomContentItem => item !== null)
      : [];

    const settingsPartial = mapSiteSettingsRowToPartialState(
      (settingsResponse.data as Record<string, unknown> | null) ?? null
    );

    const merged = mergeRemotePortfolioData(customItems, settingsPartial);

    return {
      state: merged,
      fromCloud: true,
      error:
        itemsResponse.error?.message ?? settingsResponse.error?.message ?? null,
    };
  } catch (err) {
    return {
      state: defaults,
      fromCloud: false,
      error:
        err instanceof Error
          ? err.message
          : 'Não foi possível ligar ao Supabase.',
    };
  }
}

export async function createSiteItemInSupabase(
  draft: Omit<CustomContentItem, 'id'>
): Promise<SupabaseMutationResult<CustomContentItem>> {
  if (!supabase) {
    return {
      data: null,
      error:
        'Supabase não configurado. Defina VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY.',
    };
  }

  const payload = mapCustomItemToSiteItemPayload(draft);
  let { data, error } = await supabase
    .from('site_items')
    .insert(payload)
    .select('*')
    .single();

  if (isMissingColumnError(error)) {
    const minimalPayload = {
      title: payload.title,
      description: payload.description,
      image_url: payload.image_url,
    };
    const retry = await supabase
      .from('site_items')
      .insert(minimalPayload)
      .select('*')
      .single();
    data = retry.data;
    error = retry.error;
  }

  if (error || !data) {
    return {
      data: null,
      error: error?.message ?? 'Erro ao criar item no Supabase.',
    };
  }

  const mapped = mapSiteItemRowToCustomItem(data as Record<string, unknown>);
  if (!mapped) {
    return {
      data: null,
      error: 'O registo criado devolveu um formato inesperado.',
    };
  }

  return { data: mapped, error: null };
}

export async function updateSiteItemInSupabase(
  item: CustomContentItem
): Promise<SupabaseMutationResult<CustomContentItem>> {
  if (!supabase) {
    return {
      data: null,
      error:
        'Supabase não configurado. Defina VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY.',
    };
  }

  const payload = mapCustomItemToSiteItemPayload(item);
  let { data, error } = await supabase
    .from('site_items')
    .update(payload)
    .eq('id', item.id)
    .select('*')
    .single();

  if (isMissingColumnError(error)) {
    const minimalPayload = {
      title: payload.title,
      description: payload.description,
      image_url: payload.image_url,
    };
    const retry = await supabase
      .from('site_items')
      .update(minimalPayload)
      .eq('id', item.id)
      .select('*')
      .single();
    data = retry.data;
    error = retry.error;
  }

  if (error || !data) {
    return {
      data: null,
      error: error?.message ?? 'Erro ao atualizar item no Supabase.',
    };
  }

  const mapped = mapSiteItemRowToCustomItem(data as Record<string, unknown>);
  return {
    data: mapped ?? item,
    error: null,
  };
}

export async function deleteSiteItemInSupabase(
  id: string
): Promise<SupabaseMutationResult<string>> {
  if (!supabase) {
    return {
      data: null,
      error:
        'Supabase não configurado. Defina VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY.',
    };
  }

  const { error } = await supabase.from('site_items').delete().eq('id', id);
  if (error) {
    return { data: null, error: error.message };
  }
  return { data: id, error: null };
}

export async function saveSiteSettingsInSupabase(
  nextState: PortfolioContentState
): Promise<SupabaseMutationResult<PortfolioContentState>> {
  if (!supabase) {
    return {
      data: null,
      error:
        'Supabase não configurado. Defina VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY.',
    };
  }

  const clean = normalizeState(nextState);
  const fullPayload: SiteSettingsInsert = {
    id: 1,
    updated_at: new Date().toISOString(),
    whatsapp_number: clean.contact.whatsappNumber,
    whatsapp_default_message: clean.contact.whatsappDefaultMessage,
    professional_email: clean.contact.professionalEmail,
    instagram_handle: clean.contact.instagramHandle,
    instagram_url: clean.contact.instagramUrl,
    location_label: clean.contact.locationLabel,
    socials: clean.socials as unknown as Json,
    identity: clean.identity as unknown as Json,
    projects: clean.projects as unknown as Json,
    publications: clean.publications as unknown as Json,
    skills: clean.skills as unknown as Json,
  };

  let { error } = await supabase
    .from('site_settings')
    .upsert(fullPayload, { onConflict: 'id' });

  if (isMissingColumnError(error)) {
    // Fallback compatível caso o utilizador tenha criado apenas os campos base em site_settings
    const minimalPayload: SiteSettingsInsert = {
      id: 1,
      whatsapp_number: clean.contact.whatsappNumber,
      whatsapp_default_message: clean.contact.whatsappDefaultMessage,
      professional_email: clean.contact.professionalEmail,
    };
    const retry = await supabase
      .from('site_settings')
      .upsert(minimalPayload, { onConflict: 'id' });
    error = retry.error;
  }

  if (error) {
    return { data: null, error: error.message };
  }

  return { data: clean, error: null };
}

export function subscribeToSupabaseChanges(onChange: () => void): () => void {
  if (!supabase) {
    return () => {};
  }

  const channel = supabase
    .channel('public-orlando-portfolio-sync')
    .on(
      'postgres_changes',
      { event: '*', schema: 'public', table: 'site_items' },
      () => {
        onChange();
      }
    )
    .on(
      'postgres_changes',
      { event: '*', schema: 'public', table: 'site_settings' },
      () => {
        onChange();
      }
    )
    .subscribe();

  return () => {
    void supabase?.removeChannel(channel);
  };
}

/* ============================================================================
 * OPERAÇÕES CRUD PURAS (TESTÁVEIS UNITARIAMENTE & SINCRONIZAÇÃO DE ESTADO)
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
