import type React from 'react';

export function handleGlassPointerMove(
  event: React.PointerEvent<HTMLElement>
) {
  if (event.pointerType !== 'mouse') return;
  const target = event.currentTarget;
  const rect = target.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;
  target.style.setProperty('--mx', `${x}px`);
  target.style.setProperty('--my', `${y}px`);
}

export function handleGlassPointerLeave(
  event: React.PointerEvent<HTMLElement>
) {
  const target = event.currentTarget;
  target.style.removeProperty('--mx');
  target.style.removeProperty('--my');
}
