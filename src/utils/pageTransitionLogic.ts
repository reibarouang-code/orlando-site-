export const PAGE_TRANSITION_TIMING = {
  exitDurationSec: 0.35,
  enterDurationSec: 0.55,
  veilEase: [0.76, 0, 0.24, 1] as const,
  pageEnterEase: [0.22, 1, 0.36, 1] as const,
  exitScale: 0.985,
  enterInitialScale: 1.015,
} as const;

export type VeilPhase = 'idle' | 'covering' | 'revealing';

export function buildRouteTransitionKey(
  isAdminView: boolean,
  activePage: string
): string {
  return isAdminView ? 'route:admin' : `route:${activePage}`;
}

export function shouldTriggerVeilTransition(
  previousKey: string,
  nextKey: string,
  prefersReducedMotion: boolean
): boolean {
  if (prefersReducedMotion) return false;
  return previousKey !== nextKey;
}
