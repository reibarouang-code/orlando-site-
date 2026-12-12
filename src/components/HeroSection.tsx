import { useEffect, useState } from 'react';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import type {
  ContactInfoConfig,
  PageId,
  SiteIdentityConfig,
} from '../data/portfolioData';
import {
  buildWhatsAppUrl,
  resolveEffectiveWhatsAppNumber,
} from '../utils/portfolioLogic';
import type { HomeAnchorId } from './Navbar';
import { HeroLiquidCanvas } from './visuals/HeroLiquidCanvas';
import { StudioGlassSculpture3D } from './visuals/StudioGlassSculpture3D';
import { WhatsAppIcon } from './WhatsAppIcon';

interface HeroSectionProps {
  identity: SiteIdentityConfig;
  contact: ContactInfoConfig;
  portraitUrl: string | null;
  onNavigate: (page: PageId) => void;
  onScrollToAnchor: (anchor: HomeAnchorId) => void;
}

function renderEditorialHeadline(headline: string) {
  const targetWord = 'atemporal.';
  if (!headline.endsWith(targetWord)) {
    return headline;
  }
  const prefix = headline.slice(0, -targetWord.length);
  return (
    <>
      {prefix}
      <em className="font-serif italic font-normal text-[#F4F4F5]">
        atemporal.
      </em>
    </>
  );
}

export function HeroSection({
  identity,
  contact,
  portraitUrl,
  onNavigate,
  onScrollToAnchor,
}: HeroSectionProps) {
  const [parallaxOffset, setParallaxOffset] = useState(0);

  const effectiveWhatsApp = resolveEffectiveWhatsAppNumber(
    contact.whatsappNumber
  );
  const whatsappUrl = buildWhatsAppUrl(
    effectiveWhatsApp,
    contact.whatsappDefaultMessage
  );

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    let rafId = 0;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, 420);
        setParallaxOffset(y * 0.04);
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <section
      aria-labelledby="hero-nome"
      className="relative overflow-hidden bg-[#050505] pt-28 pb-20 lg:pt-36 lg:pb-28"
    >
      {/* Textura sutil de vidro líquido em movimento e luz prata no fundo preto */}
      <HeroLiquidCanvas />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_50%_0%,rgba(255,255,255,0.045),transparent_70%)]"
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Coluna 60% (7 cols): Autoridade editorial, clareza imediata e 2 CTAs */}
          <div className="animate-page-fade lg:col-span-7">
            <div className="liquid-glass inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-xs text-[#F4F4F5]">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-white"
              />
              <span className="tracking-[0.02em]">
                {identity.location}
              </span>
            </div>

            <h1
              id="hero-nome"
              className="font-display-hero mt-8 font-serif font-medium tracking-[-0.02em] text-white"
            >
              {renderEditorialHeadline(identity.headline)}
            </h1>

            <p className="mt-6 max-w-[54ch] text-base leading-[1.65] text-[#A1A1AA] sm:text-[18px]">
              {identity.subheadline}
            </p>

            {/* Dois CTAs claros e equilibrados + atalho para demos */}
            <div className="mt-10 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onScrollToAnchor('planos')}
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full bg-white px-7 py-3 text-sm font-semibold text-[#050505] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F4F4F5] active:scale-[0.98] whitespace-nowrap"
              >
                <span>Ver Planos &amp; Serviços</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </button>

              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="liquid-glass liquid-glass-hover inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full px-6 py-3 text-sm font-medium text-white hover:-translate-y-0.5 active:scale-[0.98] whitespace-nowrap"
                >
                  <WhatsAppIcon className="h-4 w-4 text-white" />
                  <span>Falar no WhatsApp</span>
                </a>
              )}

              <button
                type="button"
                onClick={() => onScrollToAnchor('demos')}
                className="inline-flex min-h-[48px] items-center gap-1.5 px-3 py-2 text-xs font-medium tracking-[0.04em] text-[#A1A1AA] transition-colors hover:text-white whitespace-nowrap"
              >
                <span>Explorar demos ao vivo</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            {/* Navegação editorial discreta para as páginas de arquivo do portfólio */}
            <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/[0.08] pt-6 text-xs text-[#A1A1AA]">
              <span className="font-mono uppercase tracking-[0.16em] text-white/60">
                Arquivo
              </span>
              <button
                type="button"
                onClick={() => onNavigate('perfil')}
                className="inline-flex items-center gap-1 transition-colors hover:text-white"
              >
                <span>Perfil</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('sobre')}
                className="inline-flex items-center gap-1 transition-colors hover:text-white"
              >
                <span>Sobre mim</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('projetos')}
                className="inline-flex items-center gap-1 transition-colors hover:text-white"
              >
                <span>Projetos</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('publicacoes')}
                className="inline-flex items-center gap-1 transition-colors hover:text-white"
              >
                <span>Biblioteca</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('competencias')}
                className="inline-flex items-center gap-1 transition-colors hover:text-white"
              >
                <span>Competências</span>
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Coluna 40% (5 cols): Retrato oficial preservado + Escultura 3D em vidro escuro e platina sem sobreposição de blur */}
          <div
            style={{ transform: `translate3d(0, ${-parallaxOffset * 0.45}px, 0)` }}
            className="animate-page-fade relative lg:col-span-5"
          >
            {/* Escultura 3D desobstruída (sem backdrop-filter sobre o canvas WebGL) */}
            <div className="pointer-events-none mx-auto mb-4 flex items-center justify-between gap-4 overflow-hidden rounded-[22px] border border-white/12 bg-[#08080A] px-4 py-2 sm:px-5">
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A1A1AA]">
                  Objeto 3D · Vidro &amp; Platina
                </p>
                <p className="mt-1 truncate text-xs font-medium text-[#F4F4F5]">
                  Direção Criativa · Tempo Real
                </p>
              </div>
              <StudioGlassSculpture3D className="h-28 w-28 shrink-0 sm:h-32 sm:w-32" />
            </div>

            <figure className="liquid-glass overflow-hidden rounded-[28px] p-3.5 sm:p-4">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[20px] bg-[#0B0B0D]">
                {portraitUrl ? (
                  <img
                    src={portraitUrl}
                    alt={identity.portrait.imageAlt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center">
                    <p className="font-serif text-2xl font-medium text-white">
                      {identity.portrait.placeholderTitle}
                    </p>
                    <p className="mt-2 max-w-[28ch] text-xs text-[#A1A1AA]">
                      {identity.portrait.placeholderSubtitle}
                    </p>
                  </div>
                )}
              </div>

              <figcaption className="mt-3.5 flex items-center justify-between gap-3 px-1.5 text-xs">
                <span className="font-medium text-[#F4F4F5]">
                  Orlando Alfredo — Digital Creative
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A1A1AA]">
                  Kilamba, Angola
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
