import { useCallback, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import {
  SMOOTH_SCROLL_CONFIG,
  shouldEnableSmoothScroll,
  shouldPreventLenisForElement,
} from './smoothScrollLogic';

interface UseSmoothScrollOptions {
  isAdminView: boolean;
  isPreloaderActive: boolean;
}

export function useSmoothScroll({
  isAdminView,
  isPreloaderActive,
}: UseSmoothScrollOptions) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const enabled = shouldEnableSmoothScroll({
      isAdminRoute: isAdminView,
      isPreloaderActive,
      prefersReducedMotion,
    });

    if (!enabled) {
      if (lenisRef.current) {
        lenisRef.current.destroy();
        lenisRef.current = null;
      }
      return;
    }

    const lenis = new Lenis({
      lerp: SMOOTH_SCROLL_CONFIG.lerp,
      duration: SMOOTH_SCROLL_CONFIG.duration,
      smoothWheel: true,
      autoRaf: true,
      allowNestedScroll: true,
      prevent: (node) =>
        shouldPreventLenisForElement((selector) => node.closest(selector)),
    });

    lenisRef.current = lenis;

    return () => {
      lenis.destroy();
      if (lenisRef.current === lenis) {
        lenisRef.current = null;
      }
    };
  }, [isAdminView, isPreloaderActive]);

  const scrollToTop = useCallback((immediate = false) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, {
        immediate,
        duration: immediate ? 0 : SMOOTH_SCROLL_CONFIG.duration,
      });
      return;
    }
    window.scrollTo({
      top: 0,
      behavior: immediate ? 'auto' : 'smooth',
    });
  }, []);

  const scrollToSection = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, {
        offset: SMOOTH_SCROLL_CONFIG.navOffsetPx,
        duration: SMOOTH_SCROLL_CONFIG.duration,
      });
      return;
    }

    const top =
      target.getBoundingClientRect().top +
      window.scrollY +
      SMOOTH_SCROLL_CONFIG.navOffsetPx;
    window.scrollTo({
      top: Math.max(0, top),
      behavior: 'smooth',
    });
  }, []);

  return {
    scrollToTop,
    scrollToSection,
  };
}
