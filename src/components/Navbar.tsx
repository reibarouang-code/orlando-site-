import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { ArrowUpRight, Instagram, Menu, X } from 'lucide-react';
import { CONTACT_INFO, type PageId } from '../data/portfolioData';
import { buildWhatsAppUrl, resolveEffectiveWhatsAppNumber } from '../utils/portfolioLogic';
import { BrandMark } from './BrandMark';
import { WhatsAppIcon } from './WhatsAppIcon';

export type HomeAnchorId =
  | 'manifesto'
  | 'servicos'
  | 'demos'
  | 'processo'
  | 'planos'
  | 'faq'
  | 'contactos';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  onScrollToAnchor: (anchor: HomeAnchorId) => void;
}

const HOME_ANCHOR_LINKS: { id: HomeAnchorId; label: string }[] = [
  { id: 'manifesto', label: 'Manifesto' },
  { id: 'servicos', label: 'Serviços' },
  { id: 'demos', label: 'Demos' },
  { id: 'processo', label: 'Processo' },
  { id: 'planos', label: 'Planos' },
  { id: 'faq', label: 'FAQ' },
];

const SECONDARY_LINKS: { id: PageId; label: string }[] = [
  { id: 'demo-estudo-editorial', label: 'Demo · Estudo Editorial' },
  { id: 'demo-landing-minimal', label: 'Demo · Landing Minimalista' },
  { id: 'perfil', label: 'Perfil' },
  { id: 'sobre', label: 'Sobre mim' },
  { id: 'projetos', label: 'Projetos completos' },
  { id: 'publicacoes', label: 'Biblioteca' },
  { id: 'competencias', label: 'Competências' },
  { id: 'privacidade', label: 'Política de Privacidade' },
];

export function Navbar({
  activePage,
  onNavigate,
  onScrollToAnchor,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 32,
    restDelta: 0.001,
  });

  const effectiveWhatsApp = resolveEffectiveWhatsAppNumber(CONTACT_INFO.whatsappNumber);
  const whatsappUrl = buildWhatsAppUrl(
    effectiveWhatsApp,
    CONTACT_INFO.whatsappDefaultMessage
  );

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const handleAnchorClick = (anchor: HomeAnchorId) => {
    setMobileMenuOpen(false);
    onScrollToAnchor(anchor);
  };

  const handlePageClick = (page: PageId) => {
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  return (
    <>
      {/* Indicador minimalista de progresso de leitura no topo */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 right-0 z-50 h-[2px] bg-white/[0.06]"
      >
        <motion.div
          className="h-full origin-left bg-white/80"
          style={{ scaleX }}
        />
      </div>

      {/* DESKTOP: Cápsula Liquid Glass flutuante centrada no topo (linha única) */}
      <header className="fixed top-4 left-1/2 z-50 hidden w-auto max-w-[calc(100vw-32px)] -translate-x-1/2 lg:block">
        <nav
          aria-label="Navegação principal"
          className="liquid-glass relative flex items-center gap-1.5 rounded-full px-2.5 py-1.5"
        >
          <button
            type="button"
            onClick={() => handlePageClick('casa')}
            aria-label="ORLANDO — Voltar ao início"
            className="flex min-h-[44px] items-center gap-2 rounded-full px-3 font-serif text-base font-semibold tracking-[0.2em] text-white transition-opacity hover:opacity-80 whitespace-nowrap shrink-0"
          >
            <BrandMark variant="inline" decorative className="h-5 w-5" />
            <span>ORLANDO</span>
          </button>

          <span
            aria-hidden="true"
            className="h-4 w-px bg-white/15 shrink-0"
          />

          <div className="flex items-center gap-0.5">
            {HOME_ANCHOR_LINKS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleAnchorClick(item.id)}
                className="min-h-[44px] rounded-full px-3 py-2 text-xs font-medium tracking-[0.03em] text-[#A1A1AA] transition-colors duration-200 hover:bg-white/[0.06] hover:text-white whitespace-nowrap shrink-0"
              >
                {item.label}
              </button>
            ))}
          </div>

          <span
            aria-hidden="true"
            className="h-4 w-px bg-white/15 shrink-0"
          />

          <button
            type="button"
            onClick={() => handleAnchorClick('contactos')}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-white px-4.5 py-2 text-xs font-semibold tracking-[0.03em] text-[#050505] transition-transform duration-200 hover:bg-[#F4F4F5] active:scale-[0.98] whitespace-nowrap shrink-0"
          >
            <span>Iniciar Projeto</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </nav>
      </header>

      {/* MOBILE / TABLET: Barra única compacta no topo (<= 10% da viewport) */}
      <header className="fixed top-3 left-1/2 z-50 w-[calc(100vw-24px)] max-w-[540px] -translate-x-1/2 lg:hidden">
        <div className="liquid-glass flex items-center justify-between rounded-full px-3 py-1.5">
          <button
            type="button"
            onClick={() => handlePageClick('casa')}
            aria-label="ORLANDO — Voltar ao início"
            className="flex min-h-[44px] items-center gap-2 rounded-full px-2.5 font-serif text-sm font-semibold tracking-[0.2em] text-white"
          >
            <BrandMark variant="inline" decorative className="h-[18px] w-[18px]" />
            <span>ORLANDO</span>
          </button>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => handleAnchorClick('contactos')}
              className="inline-flex min-h-[44px] items-center gap-1 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#050505] transition-transform active:scale-[0.98] whitespace-nowrap"
            >
              <span>Iniciar Projeto</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
              className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white transition-colors hover:bg-white/10"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE DRAWER: Menu fullscreen Liquid Glass */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Menu de navegação"
            data-lenis-prevent="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-40 overflow-y-auto bg-[#050505]/95 backdrop-blur-2xl pt-22 pb-10 px-6 lg:hidden"
          >
            <div className="mx-auto flex max-w-md flex-col gap-5">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#A1A1AA]">
                  Estúdio &amp; Serviços
                </p>
                <div className="mt-2.5 flex flex-col divide-y divide-white/[0.08] border-y border-white/[0.08]">
                  {HOME_ANCHOR_LINKS.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleAnchorClick(item.id)}
                      className="flex min-h-[48px] items-center justify-between py-2.5 text-left font-serif text-xl font-medium text-white transition-colors hover:text-[#A1A1AA]"
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-xs text-[#A1A1AA]">
                        0{idx + 1}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#A1A1AA]">
                  Demos &amp; Arquivo
                </p>
                <div className="mt-2.5 grid grid-cols-1 gap-2">
                  {SECONDARY_LINKS.map((link) => {
                    const isCurrent = activePage === link.id;
                    return (
                      <button
                        key={link.id}
                        type="button"
                        onClick={() => handlePageClick(link.id)}
                        className={`flex min-h-[46px] items-center justify-between rounded-2xl border px-4 text-sm font-medium transition-colors ${
                          isCurrent
                            ? 'border-white/35 bg-white/10 text-white'
                            : 'border-white/10 bg-white/[0.02] text-[#F4F4F5] hover:border-white/25'
                        }`}
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight
                          className="h-4 w-4 text-[#A1A1AA]"
                          aria-hidden="true"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Ações rápidas oficiais no mobile drawer (>= 44px) */}
              <div className="grid grid-cols-1 gap-2.5 pt-1">
                {whatsappUrl && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#050505]"
                  >
                    <WhatsAppIcon className="h-4 w-4 text-[#050505]" />
                    <span>WhatsApp ({effectiveWhatsApp})</span>
                  </a>
                )}

                <a
                  href={CONTACT_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="liquid-glass-button flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-medium text-white"
                >
                  <Instagram className="h-4 w-4" aria-hidden="true" />
                  <span>Instagram ({CONTACT_INFO.instagramHandle})</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
