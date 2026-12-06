import { useState } from 'react';
import { Layers } from 'lucide-react';
import { sanitizeMediaUrl } from '../utils/portfolioLogic';

interface ResilientImageProps {
  src: string | null | undefined;
  alt: string;
  fallbackTitle: string;
  fallbackCategory?: string;
  className?: string;
  imgClassName?: string;
  aspectClassName?: string;
}

export function ResilientImage({
  src,
  alt,
  fallbackTitle,
  fallbackCategory,
  className = '',
  imgClassName = '',
  aspectClassName = 'aspect-[16/10]',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);
  const safeSrc = sanitizeMediaUrl(src);
  const hasCustomWidth = /(?:^|\s)(?:[a-z0-9-]+:)?w-/.test(className);
  const widthClass = hasCustomWidth ? '' : 'w-full';

  if (!safeSrc || failed) {
    return (
      <div
        className={`relative flex ${widthClass} flex-col items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_top,rgba(200,164,93,0.18)_0%,rgba(17,17,20,0.96)_72%)] p-5 text-center ${aspectClassName} ${className}`}
      >
        <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-[#C8A45D]/35 bg-[#C8A45D]/10 text-[#C8A45D]">
          <Layers className="h-4 w-4" aria-hidden="true" />
        </span>
        {fallbackCategory && (
          <p className="mt-2.5 text-[10px] font-medium tracking-[0.16em] text-[#C8A45D]">
            {fallbackCategory}
          </p>
        )}
        <p className="mt-1 line-clamp-2 max-w-[26ch] font-serif text-base font-medium text-[#F5F5F5]">
          {fallbackTitle}
        </p>
      </div>
    );
  }

  return (
    <div
      className={`relative ${widthClass} overflow-hidden bg-[#0C0C0E] ${aspectClassName} ${className}`}
    >
      <img
        src={safeSrc}
        alt={alt}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/50 via-transparent to-transparent"
      />
    </div>
  );
}
