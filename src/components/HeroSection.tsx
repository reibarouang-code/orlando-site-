import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Compass,
  FolderKanban,
  ImagePlus,
  Mail,
  MessageCircle,
  RotateCcw,
} from 'lucide-react';
import type {
  ContactInfoConfig,
  CustomContentItem,
  PageId,
  SiteIdentityConfig,
} from '../data/portfolioData';
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  sanitizeExternalLinkUrl,
  sanitizeMediaUrl,
  validatePortraitFile,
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
  customItems: CustomContentItem[];
  portraitUrl: string | null;
  onPortraitChange: (nextUrl: string | null) => void;
  onNavigate: (page: PageId) => void;
}

export function HeroSection({
  identity,
  contact,
  projectsCount,
  publicationsCount,
  customItems,
  portraitUrl,
  onPortraitChange,
  onNavigate,
}: HeroSectionProps) {
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [parallaxOffset, setParallaxOffset] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const whatsappUrl = buildWhatsAppUrl(contact.whatsappNumber);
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

  const handlePortraitSelection = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const validation = validatePortraitFile(file);
    if (!validation.valid) {
      setUploadError(validation.error ?? 'Ficheiro inválido.');
      event.target.value = '';
      return;
    }

    setUploadError(null);
    if (portraitUrl && portraitUrl.startsWith('blob:')) {
      URL.revokeObjectURL(portraitUrl);
    }
    const nextUrl = URL.createObjectURL(file);
    onPortraitChange(nextUrl);
  };

  const handleResetPortrait = () => {
    if (portraitUrl && portraitUrl.startsWith('blob:')) {
      URL.revokeObjectURL(portraitUrl);
    }
    onPortraitChange(identity.portrait.imageUrl);
    setUploadError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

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
              <p className="text-xs font-medium tracking-[0.24em] text-[#C8A45D]">
                <span>{identity.descriptor}</span>
                <span className="mx-2.5 text-white/25" aria-hidden="true">
                  ·
                </span>
                <span className="text-[#A1A1AA]">{identity.location}</span>
              </p>

              <h1
                id="hero-nome"
                className="mt-5 font-serif text-5xl font-semibold leading-none tracking-tight text-[#F5F5F5] sm:text-6xl lg:text-[5rem]"
              >
                {identity.name}
              </h1>

              <p className="mt-5 font-serif text-2xl font-medium leading-snug text-[#F5F5F5]/95 sm:text-3xl lg:text-[2.25rem]">
                “{identity.headline}”
              </p>

              <p className="mt-6 max-w-[58ch] text-base leading-relaxed text-[#A1A1AA] sm:text-[17px]">
                {identity.subheadline}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('projetos')}
                  className="liquid-glass-button inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full px-7 py-3 text-sm font-medium text-[#F5F5F5] transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] whitespace-nowrap shrink-0"
                >
                  <span>Explorar projetos</span>
                  <ArrowRight className="h-4 w-4 text-[#C8A45D]" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('perfil')}
                  className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-white/14 bg-white/[0.04] px-7 py-3 text-sm font-medium text-[#D4D4D8] transition-all duration-200 hover:border-[#C8A45D]/60 hover:text-[#F5F5F5] active:scale-[0.98] whitespace-nowrap shrink-0"
                >
                  Conhecer-me
                </button>

                {whatsappUrl && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Falar pelo WhatsApp"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-5 py-3 text-xs font-medium text-[#D4D4D8] transition-all duration-200 hover:border-[#C8A45D]/60 hover:text-[#F5F5F5] whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="h-4 w-4 text-[#C8A45D]" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                )}

                {mailtoUrl && (
                  <a
                    href={mailtoUrl}
                    aria-label={`Enviar e-mail para ${contact.professionalEmail}`}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-5 py-3 text-xs font-medium text-[#D4D4D8] transition-all duration-200 hover:border-[#C8A45D]/60 hover:text-[#F5F5F5] whitespace-nowrap shrink-0"
                  >
                    <Mail className="h-4 w-4 text-[#C8A45D]" aria-hidden="true" />
                    <span>E-mail</span>
                  </a>
                )}
              </div>
            </div>

            {/* Indicação de gesto e acesso rápido editorial */}
            <div className="mt-12 border-t border-white/10 pt-6">
              <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#8A8A93]">
                <span>{identity.brand}</span>
                <span className="text-[#C8A45D]/90">
                  Deslize horizontalmente ou navegue pelas abas para explorar
                </span>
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

                <div className="flex items-center gap-2">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/avif"
                    onChange={handlePortraitSelection}
                    className="sr-only"
                    id="portrait-upload-input"
                    aria-label="Selecionar fotografia original para pré-visualização"
                  />

                  <label
                    htmlFor="portrait-upload-input"
                    className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 text-[11px] font-medium text-[#D4D4D8] transition-all duration-200 hover:border-[#C8A45D]/60 hover:text-[#C8A45D] whitespace-nowrap"
                  >
                    <ImagePlus className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {portraitUrl ? 'Trocar foto' : 'Adicionar fotografia original'}
                    </span>
                  </label>

                  {portraitUrl && portraitUrl !== identity.portrait.imageUrl && (
                    <button
                      type="button"
                      onClick={handleResetPortrait}
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-white/12 px-3 py-1.5 text-[11px] font-medium text-[#A1A1AA] transition-colors duration-200 hover:text-[#F5F5F5] whitespace-nowrap"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Repor</span>
                    </button>
                  )}
                </div>
              </div>

              {uploadError && (
                <p role="alert" className="mt-2 text-xs text-red-400">
                  {uploadError}
                </p>
              )}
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

        {/* Secção dinâmica gerida pelo Painel Admin (exibida quando existem itens personalizados) */}
        {customItems.length > 0 && (
          <div className="mt-16 border-t border-white/10 pt-12">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-medium tracking-[0.22em] text-[#C8A45D]">
                  Destaques &amp; Novidades
                </p>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-[#F5F5F5]">
                  Secções e itens personalizados
                </h2>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {customItems.map((item) => {
                const safeImg = sanitizeMediaUrl(item.imageUrl);
                const safeCta = sanitizeExternalLinkUrl(item.ctaUrl);
                return (
                  <article
                    key={item.id}
                    onPointerMove={handleGlassPointerMove}
                    onPointerLeave={handleGlassPointerLeave}
                    className="liquid-glass-card flex flex-col justify-between overflow-hidden rounded-3xl"
                  >
                    {safeImg && (
                      <div className="aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-[#0C0C0C]">
                        <img
                          src={safeImg}
                          alt={item.imageAlt || item.title}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover"
                        />
                      </div>
                    )}
                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <div className="flex items-center justify-between gap-3">
                          <span className="text-[11px] font-medium tracking-[0.14em] text-[#C8A45D]">
                            {item.sectionLabel || 'Destaque'}
                          </span>
                          {item.priceOrValue && (
                            <span className="rounded-full border border-[#C8A45D]/40 bg-[#C8A45D]/10 px-3 py-0.5 text-xs font-medium text-[#E5C67D]">
                              {item.priceOrValue}
                            </span>
                          )}
                        </div>
                        <h3 className="mt-3 font-serif text-2xl font-semibold text-[#F5F5F5]">
                          {item.title}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                          {item.description}
                        </p>
                      </div>

                      {safeCta && (
                        <div className="mt-5 border-t border-white/10 pt-4">
                          <a
                            href={safeCta}
                            target={safeCta.startsWith('http') ? '_blank' : undefined}
                            rel={
                              safeCta.startsWith('http')
                                ? 'noopener noreferrer'
                                : undefined
                            }
                            className="liquid-glass-button inline-flex min-h-[40px] items-center gap-2 rounded-full px-5 py-2 text-xs font-medium text-[#F5F5F5]"
                          >
                            <span>{item.ctaLabel || 'Saber mais'}</span>
                            <ArrowUpRight className="h-3.5 w-3.5 text-[#C8A45D]" aria-hidden="true" />
                          </a>
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
