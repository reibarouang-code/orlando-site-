import { useEffect, useRef, useState } from 'react';
import {
  getNicheLoopMetadata,
  sanitizeVideoUrl,
  type NicheLoopVariant,
} from '../../utils/nicheMediaLogic';
import { NicheCodeLoop } from './NicheCodeLoops';

export interface MediaShowcaseProps {
  videoUrl?: string | null;
  posterUrl?: string | null;
  variant: NicheLoopVariant;
  alt: string;
  aspectClassName?: string;
  widthClassName?: string;
  className?: string;
}

/**
 * Componente inteligente de duas camadas:
 * 1) Loop procedural 60fps em código (< 30KB) pausado automaticamente fora da tela.
 * 2) Vídeo real ultra-leve (preload="none", lazy mount via IntersectionObserver) quando cadastrado no Supabase.
 */
export function MediaShowcase({
  videoUrl,
  posterUrl,
  variant,
  alt,
  aspectClassName = 'aspect-[16/10]',
  widthClassName,
  className = '',
}: MediaShowcaseProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [videoErrored, setVideoErrored] = useState(false);
  const [isVisible, setIsVisible] = useState(
    typeof IntersectionObserver === 'undefined'
  );

  const cleanVideoUrl = sanitizeVideoUrl(videoUrl);
  const showRealVideo = Boolean(cleanVideoUrl && !videoErrored);
  const loopMeta = getNicheLoopMetadata(variant);

  const hasCustomWidth = /(?:^|\s)(?:[a-z0-9-]+:)?w-/.test(className);
  const resolvedWidth = widthClassName ?? (hasCustomWidth ? '' : 'w-full');

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsVisible(entry.isIntersecting);
        }
      },
      { rootMargin: '220px 0px', threshold: 0.01 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label={alt || loopMeta.ariaLabel}
      data-testid="media-showcase"
      data-media-mode={showRealVideo ? 'video' : 'procedural-loop'}
      data-loop-variant={variant}
      data-in-viewport={isVisible ? 'true' : 'false'}
      className={`relative ${resolvedWidth} overflow-hidden bg-[#050505] ${aspectClassName} ${className}`}
    >
      {showRealVideo && isVisible ? (
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="none"
          poster={posterUrl ?? undefined}
          onError={() => setVideoErrored(true)}
          className="h-full w-full object-cover opacity-85 transition-transform duration-700 ease-out group-hover:scale-105"
        >
          <source src={cleanVideoUrl!} />
        </video>
      ) : (
        <div
          className={`h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.02] ${
            isVisible ? 'opacity-95' : 'opacity-65'
          }`}
        >
          <NicheCodeLoop variant={variant} />
        </div>
      )}

      {/* Borda especular assimétrica e refração sutil topo-esquerda */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] border border-white/15 border-t-white/25 border-l-white/20 shadow-[inset_0_1px_1px_rgba(255,255,255,0.2)]"
        style={{
          background:
            'linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.01) 36%, transparent 68%, rgba(5,5,5,0.42) 100%)',
        }}
      />
    </div>
  );
}
