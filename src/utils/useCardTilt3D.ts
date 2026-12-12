import type { PointerEvent as ReactPointerEvent } from 'react';

function canUseDesktopTilt3D(): boolean {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  return window.matchMedia('(hover: hover) and (pointer: fine)').matches;
}

/**
 * Applies a subtle GPU-only 3D tilt on desktop pointer hover while synchronizing
 * optical Liquid Glass sheen coordinates (--mx, --my). Automatically disabled on
 * touch devices and prefers-reduced-motion.
 */
export function handleCardTiltMove(
  event: ReactPointerEvent<HTMLElement>,
  maxDegrees = 3.5
): void {
  const el = event.currentTarget;
  const rect = el.getBoundingClientRect();
  if (!rect.width || !rect.height) return;

  const relX = (event.clientX - rect.left) / rect.width;
  const relY = (event.clientY - rect.top) / rect.height;

  el.style.setProperty('--mx', `${(relX * 100).toFixed(2)}%`);
  el.style.setProperty('--my', `${(relY * 100).toFixed(2)}%`);

  if (!canUseDesktopTilt3D()) return;

  const rotateY = (relX - 0.5) * maxDegrees * 2;
  const rotateX = -(relY - 0.5) * maxDegrees * 2;

  el.style.transform = `perspective(960px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translate3d(0, -3px, 0)`;
}

export function handleCardTiltLeave(event: ReactPointerEvent<HTMLElement>): void {
  const el = event.currentTarget;
  el.style.removeProperty('--mx');
  el.style.removeProperty('--my');
  el.style.transform = '';
}
