import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PAGE_TRANSITION_TIMING,
  buildRouteTransitionKey,
  shouldTriggerVeilTransition,
} from './pageTransitionLogic';

test('PAGE_TRANSITION_TIMING defines exact 0.35s exit and 0.55s enter curves', () => {
  assert.equal(PAGE_TRANSITION_TIMING.exitDurationSec, 0.35);
  assert.equal(PAGE_TRANSITION_TIMING.enterDurationSec, 0.55);
  assert.deepEqual(PAGE_TRANSITION_TIMING.veilEase, [0.76, 0, 0.24, 1]);
  assert.equal(PAGE_TRANSITION_TIMING.exitScale, 0.985);
  assert.equal(PAGE_TRANSITION_TIMING.enterInitialScale, 1.015);
});

test('buildRouteTransitionKey and shouldTriggerVeilTransition guard transitions accurately', () => {
  assert.equal(buildRouteTransitionKey(true, 'casa'), 'route:admin');
  assert.equal(buildRouteTransitionKey(false, 'projetos'), 'route:projetos');

  assert.equal(
    shouldTriggerVeilTransition('route:casa', 'route:projetos', false),
    true
  );
  assert.equal(
    shouldTriggerVeilTransition('route:casa', 'route:casa', false),
    false
  );
  assert.equal(
    shouldTriggerVeilTransition('route:casa', 'route:projetos', true),
    false
  );
});
