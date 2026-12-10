import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PRELOADER_SESSION_KEY,
  PRELOADER_TIMELINE,
  hasPreloaderReplayFlag,
  shouldShowSplashPreloader,
} from './preloaderLogic';

test('shouldShowSplashPreloader displays only on first public session opening', () => {
  assert.equal(PRELOADER_SESSION_KEY, 'orlando_preloader_seen');

  assert.equal(
    shouldShowSplashPreloader({
      isAdminRoute: false,
      storageValue: null,
    }),
    true
  );

  assert.equal(
    shouldShowSplashPreloader({
      isAdminRoute: false,
      storageValue: '1',
    }),
    false
  );

  assert.equal(
    shouldShowSplashPreloader({
      isAdminRoute: true,
      storageValue: null,
    }),
    false
  );

  assert.equal(
    shouldShowSplashPreloader({
      isAdminRoute: false,
      storageValue: '1',
      forceReplay: true,
    }),
    true
  );
});

test('PRELOADER_TIMELINE matches ~2.3s choreography checkpoints and replay flag parser works', () => {
  assert.equal(PRELOADER_TIMELINE.materializationMs, 600);
  assert.equal(PRELOADER_TIMELINE.typographyStartMs, 400);
  assert.equal(PRELOADER_TIMELINE.typographyEndMs, 1100);
  assert.equal(PRELOADER_TIMELINE.breathingEndMs, 1700);
  assert.equal(PRELOADER_TIMELINE.totalDurationMs, 2300);

  assert.equal(hasPreloaderReplayFlag('?intro=1'), true);
  assert.equal(hasPreloaderReplayFlag('?intro=0'), false);
  assert.equal(hasPreloaderReplayFlag(''), false);
});
