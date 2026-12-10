export type NicheLoopVariant = 'design' | 'web' | 'social' | 'automation';

export interface NicheLoopMeta {
  variant: NicheLoopVariant;
  ariaLabel: string;
  title: string;
}

const LOOP_META_MAP: Record<NicheLoopVariant, NicheLoopMeta> = {
  design: {
    variant: 'design',
    ariaLabel:
      'Animação minimalista de Design Digital com grelhas geométricas, formas vítreas e vetores de precisão',
    title: 'Design Digital & Identidade',
  },
  web: {
    variant: 'web',
    ariaLabel:
      'Animação minimalista de Criação de Sites com wireframe e interface Liquid Glass a montar-se em tempo real',
    title: 'Criação de Sites & Interfaces',
  },
  social: {
    variant: 'social',
    ariaLabel:
      'Animação minimalista de Redes Sociais com cartões de feed, stories e métricas em ascensão',
    title: 'Social Media & Conteúdo',
  },
  automation: {
    variant: 'automation',
    ariaLabel:
      'Animação minimalista de Automação Digital com fluxos de ligação e resposta contínua',
    title: 'Automação & Fluxos',
  },
};

export function sanitizeVideoUrl(
  rawUrl: string | null | undefined
): string | null {
  if (!rawUrl) return null;
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith('/')) return trimmed;
  if (trimmed.startsWith('blob:')) return trimmed;
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return null;
}

export function inferNicheLoopVariant(
  labelOrId: string | null | undefined
): NicheLoopVariant {
  const normalized = (labelOrId ?? '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

  if (
    normalized.includes('site') ||
    normalized.includes('web') ||
    normalized.includes('landing') ||
    normalized.includes('didygram') ||
    normalized.includes('produto')
  ) {
    return 'web';
  }

  if (
    normalized.includes('social') ||
    normalized.includes('redes') ||
    normalized.includes('instagram') ||
    normalized.includes('feed') ||
    normalized.includes('comunidade') ||
    normalized.includes('rp')
  ) {
    return 'social';
  }

  if (
    normalized.includes('automa') ||
    normalized.includes('whatsapp') ||
    normalized.includes('fluxo') ||
    normalized.includes('triagem') ||
    normalized.includes('tech')
  ) {
    return 'automation';
  }

  return 'design';
}

export function getNicheLoopMetadata(variant: NicheLoopVariant): NicheLoopMeta {
  return LOOP_META_MAP[variant];
}

export function shouldPlayProceduralCanvas(
  isInView: boolean,
  isDocumentVisible: boolean,
  prefersReducedMotion: boolean
): boolean {
  return isInView && isDocumentVisible && !prefersReducedMotion;
}
