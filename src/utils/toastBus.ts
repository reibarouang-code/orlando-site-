export const LIQUID_TOAST_EVENT = 'orlando:liquid-toast';

export function emitLiquidToast(message: string): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(
    new CustomEvent<string>(LIQUID_TOAST_EVENT, { detail: message })
  );
}
