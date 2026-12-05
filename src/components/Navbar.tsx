import { useEffect, useState } from 'react';
import {
  BookOpen,
  Compass,
  FolderKanban,
  Home,
  Info,
  Mail,
  User,
} from 'lucide-react';
import { NAV_DESTINATIONS, type PageId } from '../data/portfolioData';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

function DestinationIcon({
  id,
  active,
  compact = false,
}: {
  id: PageId;
  active: boolean;
  compact?: boolean;
}) {
  const sizeCls = compact ? 'h-3 w-3 sm:h-4 sm:w-4' : 'h-4 w-4';
  const cls = `${sizeCls} transition-transform duration-200 group-hover:scale-110 shrink-0 ${
    active ? 'text-[#C8A45D]' : 'text-[#A1A1AA] group-hover:text-[#F5F5F5]'
  }`;

  switch (id) {
    case 'casa':
      return <Home className={cls} strokeWidth={1.75} aria-hidden="true" />;
    case 'perfil':
      return <User className={cls} strokeWidth={1.75} aria-hidden="true" />;
    case 'sobre':
      return <Info className={cls} strokeWidth={1.75} aria-hidden="true" />;
    case 'projetos':
      return <FolderKanban className={cls} strokeWidth={1.75} aria-hidden="true" />;
    case 'publicacoes':
      return <BookOpen className={cls} strokeWidth={1.75} aria-hidden="true" />;
    case 'competencias':
      return <Compass className={cls} strokeWidth={1.75} aria-hidden="true" />;
    case 'contactos':
      return <Mail className={cls} strokeWidth={1.75} aria-hidden="true" />;
  }
}

export function Navbar({ activePage, onNavigate }: NavbarProps) {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;
    const updateProgress = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(doc.scrollHeight - window.innerHeight, 1);
      const ratio = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
      setScrollProgress(ratio);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [activePage]);

  const essentialItems = NAV_DESTINATIONS.filter((d) => d.tier === 'essential');
  const secondaryItems = NAV_DESTINATIONS.filter((d) => d.tier === 'secondary');

  return (
    <>
      {/* Indicador discreto de progresso de leitura */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 right-0 z-50 h-[2px] bg-white/5"
      >
        <div
          className="h-full origin-left bg-gradient-to-r from-[#C8A45D]/70 via-[#C8A45D] to-white/80 transition-transform duration-75"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {/* DESKTOP: Barra flutuante Liquid Glass superior unificada (3 essenciais + 4 diretos) */}
      <nav
        aria-label="Navegação Liquid Glass"
        className="fixed top-4 left-1/2 z-50 hidden max-w-[calc(100vw-32px)] -translate-x-1/2 lg:block"
      >
        <div className="liquid-glass relative flex items-center gap-1 rounded-full p-1.5">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent"
          />

          <div className="flex items-center gap-1">
            {essentialItems.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`group relative flex min-h-[40px] items-center gap-2 rounded-full px-4 py-2 text-[11px] font-semibold tracking-[0.12em] transition-all duration-200 active:scale-[0.97] whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'liquid-glass-active text-[#F5F5F5]'
                      : 'border border-transparent text-[#D4D4D8] hover:bg-white/[0.07] hover:text-[#F5F5F5]'
                  }`}
                >
                  <DestinationIcon id={item.id} active={isActive} />
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-1 left-1/2 h-[2px] w-5 -translate-x-1/2 rounded-full bg-[#C8A45D]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <span
            aria-hidden="true"
            className="mx-1.5 h-5 w-px bg-white/14 shrink-0"
          />

          <div className="flex items-center gap-1">
            {secondaryItems.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`group relative flex min-h-[40px] items-center gap-1.5 rounded-full px-3.5 py-2 text-[11px] font-medium tracking-[0.06em] transition-all duration-200 active:scale-[0.97] whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'liquid-glass-active text-[#F5F5F5]'
                      : 'border border-transparent text-[#A1A1AA] hover:bg-white/[0.06] hover:text-[#F5F5F5]'
                  }`}
                >
                  <DestinationIcon id={item.id} active={isActive} />
                  <span>{item.shortLabel}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-1 left-1/2 h-[2px] w-4 -translate-x-1/2 rounded-full bg-[#C8A45D]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* MOBILE / TABLET: Faixa superior rápida para Projetos, Publicações, Competências e Contactos */}
      <nav
        aria-label="Secções complementares"
        data-no-swipe="true"
        className="fixed top-2.5 left-1/2 z-40 flex w-[calc(100vw-16px)] max-w-[460px] -translate-x-1/2 items-center justify-center lg:hidden"
      >
        <div className="liquid-glass no-scrollbar flex w-full items-center justify-between gap-0.5 overflow-x-auto rounded-full px-1.5 py-1">
          {secondaryItems.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex min-h-[34px] items-center justify-center gap-1 rounded-full px-1.5 py-1 text-[10px] font-medium transition-all duration-200 whitespace-nowrap shrink-0 sm:gap-1.5 sm:px-3 sm:text-[11px] ${
                  isActive
                    ? 'liquid-glass-active text-[#F5F5F5]'
                    : 'text-[#A1A1AA] hover:text-[#F5F5F5]'
                }`}
              >
                <DestinationIcon id={item.id} active={isActive} compact />
                <span>{item.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* MOBILE / TABLET: Barra inferior iPhone Liquid Glass com os 3 botões essenciais */}
      <nav
        aria-label="Navegação Liquid Glass"
        className="fixed bottom-4 left-1/2 z-50 max-w-[calc(100vw-24px)] -translate-x-1/2 lg:hidden"
      >
        <div className="liquid-glass relative flex items-center gap-0.5 rounded-full p-1 sm:gap-1.5 sm:p-1.5">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent"
          />

          {essentialItems.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`group relative flex min-h-[44px] items-center justify-center gap-1.5 rounded-full px-3 py-2 text-[10px] font-semibold tracking-[0.08em] transition-all duration-200 active:scale-[0.97] whitespace-nowrap shrink-0 sm:gap-2 sm:px-5 sm:text-[11px] sm:tracking-[0.12em] ${
                  isActive
                    ? 'liquid-glass-active text-[#F5F5F5]'
                    : 'border border-transparent text-[#A1A1AA] hover:bg-white/[0.06] hover:text-[#F5F5F5]'
                }`}
              >
                <DestinationIcon id={item.id} active={isActive} />
                <span>{item.label}</span>
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-1 left-1/2 h-[2px] w-5 -translate-x-1/2 rounded-full bg-[#C8A45D]"
                  />
                )}
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
