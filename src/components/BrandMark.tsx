export const BRAND_MARK_SRC =
  '/assets/aistudio/Gemini_Generated_Image_9e1cad587c8fef9b_75b93b46.jpeg';

interface BrandMarkProps {
  /** Superfície de fundo para garantir alto contraste no escuro e adaptação limpa no claro */
  surface?: 'dark' | 'light';
  /** Tamanho e enquadramento com margem segura (15–20%) sem cortar extremidades */
  variant?: 'inline' | 'avatar' | 'watermark';
  /** Formato do contentor quando variant === 'avatar' */
  shape?: 'circle' | 'square';
  /** Classes adicionais no contentor */
  className?: string;
  /** Texto alternativo acessível; vazio quando o elemento é puramente decorativo junto ao nome */
  alt?: string;
  decorative?: boolean;
}

/**
 * Símbolo pessoal geométrico oficial de ORLANDO | DIGITAL CREATIVE.
 * Usa diretamente o ficheiro original fornecido sem distorções nem textos sobrepostos.
 */
export function BrandMark({
  surface = 'dark',
  variant = 'inline',
  shape = 'circle',
  className = '',
  alt = 'Símbolo ORLANDO',
  decorative = false,
}: BrandMarkProps) {
  const isLight = surface === 'light';

  const containerBase =
    variant === 'avatar'
      ? `relative flex items-center justify-center overflow-hidden ${
          shape === 'circle' ? 'rounded-full' : 'rounded-2xl'
        } ${
          isLight
            ? 'border border-black/10 bg-white'
            : 'border border-white/15 bg-[#050505]'
        }`
      : 'relative flex items-center justify-center overflow-hidden shrink-0';

  // O ficheiro original (1024x1024) já tem o símbolo centrado ocupando 50% da altura (374x512).
  // Escala 1.28–1.34 preserva ~16–18% de margem segura vertical e ~25–27% lateral sem cortar extremidades.
  const imgScaleClass =
    variant === 'avatar'
      ? 'scale-[1.28]'
      : variant === 'watermark'
        ? 'scale-[1.32]'
        : 'scale-[1.34]';

  const blendClass = isLight
    ? 'invert mix-blend-multiply'
    : 'mix-blend-screen';

  return (
    <span
      aria-hidden={decorative ? 'true' : undefined}
      className={`${containerBase} ${className}`}
    >
      <img
        src={BRAND_MARK_SRC}
        alt={decorative ? '' : alt}
        loading={variant === 'inline' ? 'eager' : 'lazy'}
        decoding="async"
        draggable={false}
        className={`h-full w-full select-none object-contain ${imgScaleClass} ${blendClass}`}
      />
    </span>
  );
}
