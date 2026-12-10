import { useCallback, useEffect, useRef, useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { MotionConfig } from 'motion/react';
import { ChevronLeft, ChevronRight, Loader2 } from 'lucide-react';
import {
  getDefaultPortfolioState,
  NAV_DESTINATIONS,
  PAGE_ORDER,
  type PageId,
  type PortfolioContentState,
  type ServiceId,
} from './data/portfolioData';
import {
  applyBoundaryResistance,
  evaluateHorizontalSwipe,
  getAdjacentPage,
  resolvePageFromLocation,
} from './utils/portfolioLogic';
import {
  fetchPortfolioFromSupabase,
  isAdminRoute,
  subscribeToSupabaseChanges,
} from './utils/contentStore';
import { isSupabaseConfigured } from './lib/supabaseClient';
import { Navbar, type HomeAnchorId } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesShowcaseSection } from './components/ServicesShowcaseSection';
import { CaseStudiesSection } from './components/CaseStudiesSection';
import { ProcessSection } from './components/ProcessSection';
import { ServicesPlansSection } from './components/ServicesPlansSection';
import { PartnershipsSection } from './components/PartnershipsSection';
import { FaqSection } from './components/FaqSection';
import { HomeContactSection } from './components/HomeContactSection';
import { PrivacyPolicySection } from './components/PrivacyPolicySection';
import { ProfileSection } from './components/ProfileSection';
import { AboutSection } from './components/AboutSection';
import { ProjectsSection } from './components/ProjectsSection';
import { LibrarySection } from './components/LibrarySection';
import { SkillsSection } from './components/SkillsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { AdminPanel } from './components/AdminPanel';
import { WhatsAppFloatingButton } from './components/WhatsAppFloatingButton';
import { SplashPreloader } from './components/SplashPreloader';
import { PageTransition } from './components/PageTransition';
import { buildRouteTransitionKey } from './utils/pageTransitionLogic';
import {
  hasPreloaderReplayFlag,
  readPreloaderSeenFromStorage,
  shouldShowSplashPreloader,
  writePreloaderSeenToStorage,
} from './utils/preloaderLogic';
import { useSmoothScroll } from './utils/useSmoothScroll';

function getInitialPage(): PageId {
  return resolvePageFromLocation(
    window.location.pathname,
    window.location.hash,
    PAGE_ORDER
  );
}

export default function App() {
  const [content, setContent] = useState<PortfolioContentState>(() =>
    getDefaultPortfolioState()
  );
  const [isLoadingContent, setIsLoadingContent] = useState<boolean>(
    isSupabaseConfigured
  );
  const [isAdminView, setIsAdminView] = useState<boolean>(() =>
    isAdminRoute(window.location.pathname, window.location.hash)
  );
  const [showPreloader, setShowPreloader] = useState<boolean>(() =>
    shouldShowSplashPreloader({
      isAdminRoute: isAdminRoute(window.location.pathname, window.location.hash),
      storageValue: readPreloaderSeenFromStorage(),
      forceReplay: hasPreloaderReplayFlag(window.location.search),
    })
  );
  const [activePage, setActivePage] = useState<PageId>(getInitialPage);
  const [selectedServiceId, setSelectedServiceId] =
    useState<ServiceId>('identidade-visual');
  const [dragOffsetX, setDragOffsetX] = useState(0);
  const [isDraggingHorizontal, setIsDraggingHorizontal] = useState(false);

  const handlePreloaderComplete = useCallback(() => {
    writePreloaderSeenToStorage();
    setShowPreloader(false);
  }, []);

  const { scrollToTop, scrollToSection } = useSmoothScroll({
    isAdminView,
    isPreloaderActive: showPreloader,
  });

  const portraitUrl = content.identity.portrait.imageUrl;

  const gestureRef = useRef<{
    active: boolean;
    lockedAxis: 'horizontal' | 'vertical' | null;
    startX: number;
    startY: number;
    startTime: number;
    dx: number;
    dy: number;
  }>({
    active: false,
    lockedAxis: null,
    startX: 0,
    startY: 0,
    startTime: 0,
    dx: 0,
    dy: 0,
  });

  const refreshFromSupabase = useCallback(async () => {
    if (!isSupabaseConfigured) {
      setIsLoadingContent(false);
      return;
    }
    const result = await fetchPortfolioFromSupabase();
    if (result.fromCloud) {
      setContent(result.state);
    }
    setIsLoadingContent(false);
  }, []);

  useEffect(() => {
    if (!isSupabaseConfigured) return;

    void refreshFromSupabase();
    const unsubscribe = subscribeToSupabaseChanges(() => {
      void refreshFromSupabase();
    });

    return () => {
      unsubscribe();
    };
  }, [refreshFromSupabase]);

  const updateContent = useCallback((next: PortfolioContentState) => {
    setContent(next);
  }, []);

  const openAdmin = useCallback(() => {
    setIsAdminView(true);
    if (window.location.pathname !== '/admin') {
      window.history.pushState(null, '', '/admin');
    }
  }, []);

  const exitAdmin = useCallback(() => {
    setIsAdminView(false);
    const targetUrl =
      activePage === 'privacidade'
        ? '/privacidade'
        : activePage === 'casa'
          ? '/'
          : `/#${activePage}`;
    window.history.pushState(null, '', targetUrl);
  }, [activePage]);

  const navigateToPage = useCallback(
    (nextPage: PageId) => {
      if (nextPage === activePage) {
        scrollToTop(false);
        return;
      }

      setActivePage(nextPage);
      if (nextPage === 'privacidade') {
        window.history.pushState(null, '', '/privacidade');
      } else if (nextPage === 'casa') {
        window.history.pushState(null, '', '/');
      } else {
        window.history.pushState(null, '', `/#${nextPage}`);
      }
    },
    [activePage, scrollToTop]
  );

  const handleBeforeRouteReveal = useCallback(() => {
    scrollToTop(true);
    window.scrollTo(0, 0);
  }, [scrollToTop]);

  const scrollToHomeAnchor = useCallback(
    (anchorId: HomeAnchorId) => {
      if (activePage !== 'casa') {
        navigateToPage('casa');
        window.setTimeout(() => scrollToSection(anchorId), 420);
      } else {
        scrollToSection(anchorId);
      }
    },
    [activePage, navigateToPage, scrollToSection]
  );

  const handleSelectServiceAndScrollToPlans = useCallback(
    (serviceId: ServiceId) => {
      setSelectedServiceId(serviceId);
      scrollToHomeAnchor('planos');
    },
    [scrollToHomeAnchor]
  );

  // Sincronização de rota (/admin, /privacidade, hash) + atalhos de teclado no desktop
  useEffect(() => {
    const syncRoute = () => {
      const admin = isAdminRoute(window.location.pathname, window.location.hash);
      setIsAdminView(admin);
      if (!admin) {
        const resolved = resolvePageFromLocation(
          window.location.pathname,
          window.location.hash,
          PAGE_ORDER
        );
        if (resolved !== activePage) {
          setActivePage(resolved);
        }
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (isAdminView || activePage === 'privacidade') return;
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (document.querySelector('[role="dialog"]')) {
        return;
      }
      if (event.key === 'ArrowRight') {
        const next = getAdjacentPage(activePage, 'next', PAGE_ORDER);
        if (next) navigateToPage(next);
      } else if (event.key === 'ArrowLeft') {
        const prev = getAdjacentPage(activePage, 'prev', PAGE_ORDER);
        if (prev) navigateToPage(prev);
      }
    };

    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activePage, isAdminView, navigateToPage]);

  // Gestos de deslize horizontal (Pointer Events — compatível com Touch e Mouse/Trackpad drag)
  const shouldIgnoreGestureTarget = (target: EventTarget | null): boolean => {
    if (!(target instanceof HTMLElement)) return false;
    return Boolean(
      target.closest(
        '[data-no-swipe="true"], input, textarea, select, button, a, label, [role="dialog"]'
      )
    );
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (activePage === 'privacidade') return;
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    if (shouldIgnoreGestureTarget(event.target)) return;

    gestureRef.current = {
      active: true,
      lockedAxis: null,
      startX: event.clientX,
      startY: event.clientY,
      startTime: performance.now(),
      dx: 0,
      dy: 0,
    };
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const state = gestureRef.current;
    if (!state.active) return;

    const dx = event.clientX - state.startX;
    const dy = event.clientY - state.startY;
    state.dx = dx;
    state.dy = dy;

    if (!state.lockedAxis) {
      const absX = Math.abs(dx);
      const absY = Math.abs(dy);
      if (absX < 12 && absY < 12) return;

      if (absX > absY * 1.35) {
        state.lockedAxis = 'horizontal';
        setIsDraggingHorizontal(true);
      } else {
        state.lockedAxis = 'vertical';
        state.active = false;
        setDragOffsetX(0);
        setIsDraggingHorizontal(false);
        return;
      }
    }

    if (state.lockedAxis === 'horizontal') {
      const currentIdx = PAGE_ORDER.indexOf(activePage);
      const damped = applyBoundaryResistance(dx, currentIdx, PAGE_ORDER.length);
      setDragOffsetX(Math.max(-160, Math.min(160, damped * 0.6)));
    }
  };

  const finishGesture = () => {
    const state = gestureRef.current;
    if (!state.active && !isDraggingHorizontal) return;

    const wasHorizontal = state.lockedAxis === 'horizontal';
    const dx = state.dx;
    const dy = state.dy;
    const durationMs = performance.now() - state.startTime;

    gestureRef.current.active = false;
    gestureRef.current.lockedAxis = null;
    setDragOffsetX(0);
    setIsDraggingHorizontal(false);

    if (!wasHorizontal) return;

    const currentIndex = PAGE_ORDER.indexOf(activePage);
    const result = evaluateHorizontalSwipe({
      dx,
      dy,
      durationMs,
      currentIndex,
      totalPages: PAGE_ORDER.length,
    });

    if (result.direction !== 'none') {
      const targetPage = PAGE_ORDER[result.targetIndex];
      navigateToPage(targetPage);
    }
  };

  const prevPage =
    activePage === 'privacidade'
      ? null
      : getAdjacentPage(activePage, 'prev', PAGE_ORDER);
  const nextPage =
    activePage === 'privacidade'
      ? null
      : getAdjacentPage(activePage, 'next', PAGE_ORDER);
  const prevMeta = prevPage
    ? NAV_DESTINATIONS.find((d) => d.id === prevPage)
    : null;
  const nextMeta = nextPage
    ? NAV_DESTINATIONS.find((d) => d.id === nextPage)
    : null;
  const routeKey = buildRouteTransitionKey(isAdminView, activePage);

  return (
    <MotionConfig reducedMotion="user">
      <div
        className="min-h-screen bg-[#050505] text-white"
        onPointerDown={!isAdminView ? handlePointerDown : undefined}
        onPointerMove={!isAdminView ? handlePointerMove : undefined}
        onPointerUp={!isAdminView ? finishGesture : undefined}
        onPointerCancel={!isAdminView ? finishGesture : undefined}
      >
        {!isAdminView && (
          <>
            <a
              href="#conteudo-principal"
              className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#050505]"
            >
              Saltar para o conteúdo principal
            </a>

            <Navbar
              activePage={activePage}
              onNavigate={navigateToPage}
              onScrollToAnchor={scrollToHomeAnchor}
            />

            {/* Estado de carregamento discreto enquanto sincroniza itens e definições do Supabase */}
            {isLoadingContent && (
              <div
                role="status"
                aria-live="polite"
                className="pointer-events-none fixed top-20 right-5 z-40"
              >
                <div className="liquid-glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-medium text-[#F4F4F5]">
                  <Loader2
                    className="h-3.5 w-3.5 animate-spin text-white"
                    aria-hidden="true"
                  />
                  <span>A sincronizar...</span>
                </div>
              </div>
            )}

            {/* Feedback visual discreto durante o gesto horizontal */}
            {isDraggingHorizontal && Math.abs(dragOffsetX) > 12 && (
              <div
                aria-hidden="true"
                className="pointer-events-none fixed top-20 left-1/2 z-50 -translate-x-1/2"
              >
                <div className="liquid-glass rounded-full px-4 py-1.5 text-xs font-medium text-white">
                  {dragOffsetX < 0
                    ? nextMeta
                      ? `Próxima: ${nextMeta.shortLabel} →`
                      : 'Última secção'
                    : prevMeta
                      ? `← Anterior: ${prevMeta.shortLabel}`
                      : 'Primeira secção'}
                </div>
              </div>
            )}
          </>
        )}

        <PageTransition
          routeKey={routeKey}
          onBeforeReveal={handleBeforeRouteReveal}
        >
          {isAdminView ? (
            <div data-admin-panel="true">
              <AdminPanel
                content={content}
                isLoadingContent={isLoadingContent}
                onUpdateContent={updateContent}
                onRefreshContent={refreshFromSupabase}
                onExitAdmin={exitAdmin}
              />
            </div>
          ) : (
            <>
              <main
                id="conteudo-principal"
                style={{
                  transform:
                    dragOffsetX !== 0
                      ? `translate3d(${dragOffsetX}px, 0, 0)`
                      : undefined,
                  transition: isDraggingHorizontal
                    ? 'none'
                    : 'transform 280ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              >
                <div>
                  {activePage === 'casa' && (
                    <>
                      <HeroSection
                        identity={content.identity}
                        contact={content.contact}
                        portraitUrl={portraitUrl}
                        onNavigate={navigateToPage}
                        onScrollToAnchor={scrollToHomeAnchor}
                      />
                      <ServicesShowcaseSection
                        onSelectServiceAndScrollToPlans={
                          handleSelectServiceAndScrollToPlans
                        }
                      />
                      <CaseStudiesSection
                        customItems={content.customItems}
                        whatsappNumber={content.contact.whatsappNumber}
                        sectionId="portfolio"
                      />
                      <ProcessSection />
                      <ServicesPlansSection
                        whatsappNumber={content.contact.whatsappNumber}
                        selectedServiceId={selectedServiceId}
                        onSelectServiceId={setSelectedServiceId}
                      />
                      <PartnershipsSection
                        whatsappNumber={content.contact.whatsappNumber}
                      />
                      <FaqSection />
                      <HomeContactSection
                        contact={content.contact}
                        onNavigate={navigateToPage}
                      />
                    </>
                  )}
                  {activePage === 'privacidade' && (
                    <PrivacyPolicySection
                      onBackHome={() => navigateToPage('casa')}
                    />
                  )}
                  {activePage === 'perfil' && (
                    <ProfileSection
                      identity={content.identity}
                      contact={content.contact}
                      socials={content.socials}
                      portraitUrl={portraitUrl}
                      onNavigate={navigateToPage}
                    />
                  )}
                  {activePage === 'sobre' && (
                    <AboutSection onNavigate={navigateToPage} />
                  )}
                  {activePage === 'projetos' && (
                    <ProjectsSection
                      projects={content.projects}
                      customItems={content.customItems}
                      whatsappNumber={content.contact.whatsappNumber}
                      onNavigate={navigateToPage}
                    />
                  )}
                  {activePage === 'publicacoes' && (
                    <LibrarySection publications={content.publications} />
                  )}
                  {activePage === 'competencias' && (
                    <SkillsSection skills={content.skills} />
                  )}
                  {activePage === 'contactos' && (
                    <ContactSection
                      contact={content.contact}
                      socials={content.socials}
                    />
                  )}
                </div>

                {/* Navegação sequencial discreta entre páginas secundárias do arquivo */}
                {activePage !== 'casa' && activePage !== 'privacidade' && (
                  <section
                    aria-label="Navegação sequencial entre páginas"
                    className="border-t border-white/[0.08] bg-[#050505] py-8"
                  >
                    <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-6 lg:px-8">
                      {prevMeta ? (
                        <button
                          type="button"
                          onClick={() => navigateToPage(prevMeta.id)}
                          className="liquid-glass-button inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 py-2 text-xs font-medium text-[#F4F4F5] transition-all hover:text-white"
                        >
                          <ChevronLeft
                            className="h-4 w-4 text-[#A1A1AA]"
                            aria-hidden="true"
                          />
                          <span>{prevMeta.shortLabel}</span>
                        </button>
                      ) : (
                        <span />
                      )}

                      <div
                        aria-label="Indicador de página"
                        className="hidden items-center gap-1.5 sm:flex"
                      >
                        {PAGE_ORDER.map((pageId) => {
                          const isCurrent = pageId === activePage;
                          const meta = NAV_DESTINATIONS.find(
                            (d) => d.id === pageId
                          );
                          return (
                            <button
                              key={pageId}
                              type="button"
                              onClick={() => navigateToPage(pageId)}
                              aria-label={`Ir para ${meta?.shortLabel ?? pageId}`}
                              aria-current={isCurrent ? 'page' : undefined}
                              className={`h-2 rounded-full transition-all duration-200 ${
                                isCurrent
                                  ? 'w-7 bg-white'
                                  : 'w-2 bg-white/20 hover:bg-white/45'
                              }`}
                            />
                          );
                        })}
                      </div>

                      {nextMeta ? (
                        <button
                          type="button"
                          onClick={() => navigateToPage(nextMeta.id)}
                          className="liquid-glass-button inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 py-2 text-xs font-medium text-[#F4F4F5] transition-all hover:text-white"
                        >
                          <span>{nextMeta.shortLabel}</span>
                          <ChevronRight
                            className="h-4 w-4 text-[#A1A1AA]"
                            aria-hidden="true"
                          />
                        </button>
                      ) : (
                        <span />
                      )}
                    </div>
                  </section>
                )}
              </main>

              <Footer
                identity={content.identity}
                contact={content.contact}
                onNavigate={navigateToPage}
                onScrollToAnchor={scrollToHomeAnchor}
                onOpenAdmin={openAdmin}
              />
            </>
          )}
        </PageTransition>

        {!isAdminView && <WhatsAppFloatingButton contact={content.contact} />}
        <Analytics />
        {showPreloader && !isAdminView && (
          <SplashPreloader onComplete={handlePreloaderComplete} />
        )}
      </div>
    </MotionConfig>
  );
}
