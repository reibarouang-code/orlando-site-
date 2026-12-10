import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SMOOTH_SCROLL_CONFIG,
  computeCascadeDelay,
  shouldEnableSmoothScroll,
  shouldPreventLenisForElement,
} from './smoothScrollLogic';

test('SMOOTH_SCROLL_CONFIG matches requested lerp, duration, and navbar offset', () => {
  assert.equal(SMOOTH_SCROLL_CONFIG.lerp, 0.08);
  assert.equal(SMOOTH_SCROLL_CONFIG.duration, 1.2);
  assert.ok(SMOOTH_SCROLL_CONFIG.navOffsetPx < 0);
});

test('shouldEnableSmoothScroll disables smooth scroll during admin, preloader, or reduced motion', () => {
  assert.equal(
    shouldEnableSmoothScroll({
      isAdminRoute: false,
      isPreloaderActive: false,
      prefersReducedMotion: false,
    }),
    true
  );

  assert.equal(
    shouldEnableSmoothScroll({
      isAdminRoute: true,
      isPreloaderActive: false,
      prefersReducedMotion: false,
    }),
    false
  );

  assert.equal(
    shouldEnableSmoothScroll({
      isAdminRoute: false,
      isPreloaderActive: true,
      prefersReducedMotion: false,
    }),
    false
  );

  assert.equal(
    shouldEnableSmoothScroll({
      isAdminRoute: false,
      isPreloaderActive: false,
      prefersReducedMotion: true,
    }),
    false
  );
});

test('shouldPreventLenisForElement blocks Lenis inside modals and admin containers', () => {
  assert.equal(
    shouldPreventLenisForElement((sel) => sel.includes('[role="dialog"]')),
    true
  );
  assert.equal(shouldPreventLenisForElement(() => null), false);
});

test('computeCascadeDelay calculates 0.08s per-row stagger accurately', () => {
  assert.equal(computeCascadeDelay(0, 4), 0);
  assert.equal(computeCascadeDelay(1, 4), 0.08);
  assert.equal(computeCascadeDelay(2, 4), 0.16);
  assert.equal(computeCascadeDelay(3, 4), 0.24);
  assert.equal(computeCascadeDelay(4, 4), 0);
});
