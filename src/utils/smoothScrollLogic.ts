export const SMOOTH_SCROLL_CONFIG = {
  lerp: 0.08,
  duration: 1.2,
  navOffsetPx: -90,
} as const;

export interface SmoothScrollEligibilityInput {
  isAdminRoute: boolean;
  isPreloaderActive: boolean;
  prefersReducedMotion: boolean;
}

export function shouldEnableSmoothScroll({
  isAdminRoute,
  isPreloaderActive,
  prefersReducedMotion,
}: SmoothScrollEligibilityInput): boolean {
  if (isAdminRoute) return false;
  if (isPreloaderActive) return false;
  if (prefersReducedMotion) return false;
  return true;
}

export function shouldPreventLenisForElement(
  closestMatch: (selector: string) => unknown
): boolean {
  return Boolean(
    closestMatch('[role="dialog"], [data-lenis-prevent], [data-admin-panel]')
  );
}

export function computeCascadeDelay(
  index: number,
  columnsPerRow = 3,
  stepSeconds = 0.08
): number {
  const safeCols = Math.max(1, columnsPerRow);
  const safeIndex = Math.max(0, index);
  return Number(((safeIndex % safeCols) * stepSeconds).toFixed(2));
}
