import { useEffect, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Compass,
  CreditCard,
  FolderKanban,
  Instagram,
  Mail,
} from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import type {
  ContactInfoConfig,
  PageId,
  SiteIdentityConfig,
} from '../data/portfolioData';
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  resolveEffectiveWhatsAppNumber,
  sanitizeExternalLinkUrl,
} from '../utils/portfolioLogic';
import {
  handleGlassPointerLeave,
  handleGlassPointerMove,
} from '../utils/useGlassSheen';

interface HeroSectionProps {
  identity: SiteIdentityConfig;
  contact: ContactInfoConfig;
  projectsCount: number;
  publicationsCount: number;
  portraitUrl: string | null;
  onNavigate: (page: PageId) => void;
  onScrollToPlans: () => void;
  onScrollToSection?: (
    sectionId:
      | 'servicos-planos'
      | 'estudos-de-caso'
      | 'parcerias-patrocinios'
  ) => void;
}

export function HeroSection({
  identity,
  contact,
  projectsCount,
  publicationsCount,
  portraitUrl,
  onNavigate,
  onScrollToPlans,
  onScrollToSection,
}: HeroSectionProps) {
  const [parallaxOffset, setParallaxOffset] = useState(0);

  const effectiveWhatsApp = resolveEffectiveWhatsAppNumber(
    contact.whatsappNumber
  );
  const whatsappUrl = buildWhatsAppUrl(
    effectiveWhatsApp,
    contact.whatsappDefaultMessage
  );
  const instagramUrl = sanitizeExternalLinkUrl(contact.instagramUrl);
  const mailtoUrl = buildMailtoUrl(contact.professionalEmail);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    let rafId = 0;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, 450);
        setParallaxOffset(y * 0.045);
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
      className="relative overflow-hidden bg-[#050505] pt-24 pb-16 lg:pt-28 lg:pb-24"
    >
      {/* Elementos luminosos e vidro flutuante em profundidade */}
      <div
        aria-hidden="true"
        style={{ transform: `translate3d(0, ${parallaxOffset}px, 0)` }}
        className="pointer-events-none absolute top-0 left-1/2 h-[480px] w-[860px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(200,164,93,0.1)_0%,rgba(255,255,255,0.03)_42%,transparent_72%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="animate-float-subtle pointer-events-none absolute top-28 right-[8%] hidden h-48 w-48 rounded-full border border-white/10 bg-white/[0.02] backdrop-blur-md lg:block"
      />

      <div className="relative mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Coluna esquerda: Tipografia monumental + Liquid Glass CTAs */}
          <div className="animate-page-fade flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-xs font-medium tracking-[0.22em] text-[#C8A45D]">
                <span>{identity.name}</span>
                <span className="mx-2 text-white/25" aria-hidden="true">
                  ·
                </span>
                <span>{identity.descriptor}</span>
                <span className="mx-2 text-white/25" aria-hidden="true">
                  ·
                </span>
                <span className="text-[#A1A1AA]">{identity.location}</span>
              </p>

              <h1
                id="hero-nome"
                className="mt-5 font-serif text-4xl font-semibold leading-[1.12] tracking-tight text-[#F5F5F5] sm:text-5xl lg:text-[3.35rem]"
              >
                {identity.headline}
              </h1>

              <p className="mt-6 max-w-[56ch] text-base leading-relaxed text-[#A1A1AA] sm:text-[17px]">
                {identity.subheadline}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onScrollToPlans}
                  className="liquid-glass-button inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border-[#C8A45D]/60 px-6 py-2.5 text-sm font-medium text-[#F5F5F5] transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] whitespace-nowrap shrink-0"
                >
                  <CreditCard className="h-4 w-4 text-[#C8A45D]" aria-hidden="true" />
                  <span>Ver planos a partir de 15.000 Kz</span>
                </button>

                {whatsappUrl && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="liquid-glass-button inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border-[#25D366]/35 px-5 py-2.5 text-sm font-medium text-[#F5F5F5] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#25D366]/70 active:scale-[0.98] whitespace-nowrap shrink-0"
                  >
                    <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                    <span>Solicitar orçamento</span>
                  </a>
                )}

                <button
                  type="button"
                  onClick={() => onNavigate('projetos')}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-white/14 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-[#D4D4D8] transition-all duration-200 hover:border-[#C8A45D]/60 hover:text-[#F5F5F5] active:scale-[0.98] whitespace-nowrap shrink-0"
                >
                  <span>Explorar projetos</span>
                  <ArrowRight className="h-4 w-4 text-[#C8A45D]" aria-hidden="true" />
                </button>

                {instagramUrl && (
                  <a
                    href={instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visitar Instagram ${contact.instagramHandle}`}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-4 py-2.5 text-xs font-medium text-[#D4D4D8] transition-all duration-200 hover:border-[#E1306C]/55 hover:text-[#F5F5F5] whitespace-nowrap shrink-0"
                  >
                    <Instagram className="h-4 w-4 text-[#F472B6]" aria-hidden="true" />
                    <span>Instagram</span>
                  </a>
                )}

                {mailtoUrl && (
                  <a
                    href={mailtoUrl}
                    aria-label={`Enviar e-mail para ${contact.professionalEmail}`}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-4 py-2.5 text-xs font-medium text-[#D4D4D8] transition-all duration-200 hover:border-[#C8A45D]/60 hover:text-[#F5F5F5] whitespace-nowrap shrink-0"
                  >
                    <Mail className="h-4 w-4 text-[#C8A45D]" aria-hidden="true" />
                    <span>E-mail</span>
                  </a>
                )}
              </div>
            </div>

            {/* Atalhos rápidos internos para Serviços, Projetos, Parcerias e Contacto */}
            <div className="mt-12 border-t border-white/10 pt-5">
              <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#8A8A93]">
                <span>{identity.brand}</span>
                <nav
                  aria-label="Atalhos rápidos da página"
                  className="flex flex-wrap items-center gap-x-4 gap-y-2"
                >
                  <button
                    type="button"
                    onClick={onScrollToPlans}
                    className="text-[#C8A45D] transition-colors hover:text-[#F5F5F5] whitespace-nowrap"
                  >
                    Serviços
                  </button>
                  <span className="text-white/20" aria-hidden="true">
                    ·
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onScrollToSection
                        ? onScrollToSection('estudos-de-caso')
                        : onNavigate('projetos')
                    }
                    className="text-[#D4D4D8] transition-colors hover:text-[#C8A45D] whitespace-nowrap"
                  >
                    Projetos
                  </button>
                  <span className="text-white/20" aria-hidden="true">
                    ·
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onScrollToSection
                        ? onScrollToSection('parcerias-patrocinios')
                        : onNavigate('contactos')
                    }
                    className="text-[#D4D4D8] transition-colors hover:text-[#C8A45D] whitespace-nowrap"
                  >
                    Parcerias
                  </button>
                  <span className="text-white/20" aria-hidden="true">
                    ·
                  </span>
                  <button
                    type="button"
                    onClick={() => onNavigate('contactos')}
                    className="text-[#D4D4D8] transition-colors hover:text-[#C8A45D] whitespace-nowrap"
                  >
                    Contacto
                  </button>
                </nav>
              </div>
            </div>
          </div>

          {/* Coluna direita: Retrato original com moldura Liquid Glass */}
          <div
            style={{ transform: `translate3d(0, ${-parallaxOffset * 0.4}px, 0)` }}
            className="animate-page-fade lg:col-span-5"
          >
            <div
              onPointerMove={handleGlassPointerMove}
              onPointerLeave={handleGlassPointerLeave}
              className="liquid-glass-card flex h-full flex-col justify-between rounded-3xl p-4 sm:p-5"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-[#0A0A0A] lg:min-h-[430px]">
                {portraitUrl ? (
                  <img
                    src={portraitUrl}
                    alt={identity.portrait.imageAlt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="relative flex h-full w-full flex-col items-center justify-between p-6 text-center sm:p-8">
                    <div className="flex w-full items-center justify-between text-[11px] font-medium tracking-[0.18em] text-[#8A8A93]">
                      <span>RETRATO PESSOAL</span>
                      <span className="text-[#C8A45D]">ORIGINAL</span>
                    </div>

                    <div className="my-auto flex flex-col items-center">
                      <svg
                        viewBox="0 0 140 160"
                        className="h-32 w-28 text-[#C8A45D]/75"
                        fill="none"
                        aria-hidden="true"
                      >
                        <rect
                          x="14"
                          y="10"
                          width="112"
                          height="140"
                          rx="12"
                          stroke="currentColor"
                          strokeOpacity="0.34"
                          strokeWidth="1"
                        />
                        <circle
                          cx="70"
                          cy="58"
                          r="20"
                          stroke="currentColor"
                          strokeWidth="1.2"
                        />
                        <path
                          d="M36 126C36 104 51 92 70 92C89 92 104 104 104 126"
                          stroke="currentColor"
                          strokeWidth="1.2"
                        />
                      </svg>

                      <p className="mt-5 font-serif text-xl font-medium text-[#F5F5F5]">
                        {identity.portrait.placeholderTitle}
                      </p>
                      <p className="mt-2 max-w-[30ch] text-xs leading-relaxed text-[#8A8A93]">
                        {identity.portrait.placeholderSubtitle}
                      </p>
                    </div>

                    <div className="flex w-full items-center justify-between border-t border-white/8 pt-3 text-[11px] text-[#71717A]">
                      <span>{identity.name}</span>
                      <span>{identity.location}</span>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <div className="text-[11px] tracking-[0.14em] text-[#8A8A93]">
                  <span className="text-[#F5F5F5]">{identity.name}</span>
                  <span className="mx-2 text-white/25" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-[#C8A45D]">{identity.location}</span>
                </div>

                <span className="text-[11px] tracking-[0.16em] text-[#71717A]">
                  {identity.descriptor}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Grelha de acesso editorial direto às restantes dimensões do portfólio */}
        <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <button
            type="button"
            onClick={() => onNavigate('projetos')}
            onPointerMove={handleGlassPointerMove}
            onPointerLeave={handleGlassPointerLeave}
            className="liquid-glass-card group flex flex-col justify-between rounded-2xl p-6 text-left hover:-translate-y-1"
          >
            <div className="flex items-center justify-between">
              <FolderKanban className="h-5 w-5 text-[#C8A45D]" aria-hidden="true" />
              <ArrowRight
                className="h-4 w-4 text-[#71717A] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#F5F5F5]"
                aria-hidden="true"
              />
            </div>
            <div className="mt-6">
              <p className="font-serif text-xl font-semibold text-[#F5F5F5]">
                Projetos
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">
                {projectsCount} iniciativas digitais: LUXORA GAMING, ORLANDO FILOSOFANDO, ORLANDO RP, DIDYGRAM e futuros lançamentos.
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('publicacoes')}
            onPointerMove={handleGlassPointerMove}
            onPointerLeave={handleGlassPointerLeave}
            className="liquid-glass-card group flex flex-col justify-between rounded-2xl p-6 text-left hover:-translate-y-1"
          >
            <div className="flex items-center justify-between">
              <BookOpen className="h-5 w-5 text-[#C8A45D]" aria-hidden="true" />
              <ArrowRight
                className="h-4 w-4 text-[#71717A] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#F5F5F5]"
                aria-hidden="true"
              />
            </div>
            <div className="mt-6">
              <p className="font-serif text-xl font-semibold text-[#F5F5F5]">
                Biblioteca &amp; Publicações
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">
                {publicationsCount} ensaios, reflexões filosóficas, investigações tecnológicas e notas científicas.
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('competencias')}
            onPointerMove={handleGlassPointerMove}
            onPointerLeave={handleGlassPointerLeave}
            className="liquid-glass-card group flex flex-col justify-between rounded-2xl p-6 text-left hover:-translate-y-1"
          >
            <div className="flex items-center justify-between">
              <Compass className="h-5 w-5 text-[#C8A45D]" aria-hidden="true" />
              <ArrowRight
                className="h-4 w-4 text-[#71717A] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#F5F5F5]"
                aria-hidden="true"
              />
            </div>
            <div className="mt-6">
              <p className="font-serif text-xl font-semibold text-[#F5F5F5]">
                Competências
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">
                Design gráfico, desenvolvimento web, tecnologia, criatividade digital, investigação e comunicação.
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('contactos')}
            onPointerMove={handleGlassPointerMove}
            onPointerLeave={handleGlassPointerLeave}
            className="liquid-glass-card group flex flex-col justify-between rounded-2xl p-6 text-left hover:-translate-y-1"
          >
            <div className="flex items-center justify-between">
              <Mail className="h-5 w-5 text-[#C8A45D]" aria-hidden="true" />
              <ArrowRight
                className="h-4 w-4 text-[#71717A] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#F5F5F5]"
                aria-hidden="true"
              />
            </div>
            <div className="mt-6">
              <p className="font-serif text-xl font-semibold text-[#F5F5F5]">
                Contactos Oficiais
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">
                Instagram {contact.instagramHandle}, WhatsApp direto, e-mail e formulário de contacto.
              </p>
            </div>
          </button>
        </div>

      </div>
    </section>
  );
}
