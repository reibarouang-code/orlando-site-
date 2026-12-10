export const PRELOADER_SESSION_KEY = 'orlando_preloader_seen';

export const PRELOADER_TIMELINE = {
  materializationMs: 600,
  typographyStartMs: 400,
  typographyEndMs: 1100,
  breathingEndMs: 1700,
  totalDurationMs: 2300,
  reducedMotionDurationMs: 250,
} as const;

export interface PreloaderEligibilityInput {
  isAdminRoute: boolean;
  storageValue: string | null | undefined;
  forceReplay?: boolean;
}

export function shouldShowSplashPreloader({
  isAdminRoute,
  storageValue,
  forceReplay = false,
}: PreloaderEligibilityInput): boolean {
  if (isAdminRoute) {
    return false;
  }
  if (forceReplay) {
    return true;
  }
  return storageValue !== '1';
}

export function readPreloaderSeenFromStorage(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    return window.sessionStorage.getItem(PRELOADER_SESSION_KEY);
  } catch {
    return null;
  }
}

export function writePreloaderSeenToStorage(): void {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(PRELOADER_SESSION_KEY, '1');
  } catch {
    // Ignore storage quota or private-browsing errors gracefully
  }
}

export function hasPreloaderReplayFlag(search: string): boolean {
  if (!search) return false;
  try {
    const params = new URLSearchParams(search);
    return params.get('intro') === '1';
  } catch {
    return false;
  }
}
