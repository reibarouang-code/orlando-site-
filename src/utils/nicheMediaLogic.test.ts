import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getNicheLoopMetadata,
  inferNicheLoopVariant,
  sanitizeVideoUrl,
  shouldPlayProceduralCanvas,
} from './nicheMediaLogic';

test('sanitizeVideoUrl validates compressed video paths and rejects unsafe schemes', () => {
  assert.equal(sanitizeVideoUrl(null), null);
  assert.equal(sanitizeVideoUrl('   '), null);
  assert.equal(sanitizeVideoUrl('javascript:alert(1)'), null);
  assert.equal(sanitizeVideoUrl('data:text/html,<script>1</script>'), null);
  assert.equal(
    sanitizeVideoUrl('/videos/web-creation.webm'),
    '/videos/web-creation.webm'
  );
  assert.equal(
    sanitizeVideoUrl('https://cdn.example.com/reel.mp4'),
    'https://cdn.example.com/reel.mp4'
  );
  assert.equal(
    sanitizeVideoUrl('blob:https://example.com/abc-123'),
    'blob:https://example.com/abc-123'
  );
});

test('inferNicheLoopVariant maps services and portfolio categories to exact visual loops', () => {
  assert.equal(inferNicheLoopVariant('criacao-sites'), 'web');
  assert.equal(inferNicheLoopVariant('Criação de Sites'), 'web');
  assert.equal(inferNicheLoopVariant('DIDYGRAM'), 'web');

  assert.equal(inferNicheLoopVariant('redes-sociais'), 'social');
  assert.equal(inferNicheLoopVariant('Gestão de Redes Sociais'), 'social');
  assert.equal(inferNicheLoopVariant('Comunidade'), 'social');

  assert.equal(inferNicheLoopVariant('automacao'), 'automation');
  assert.equal(inferNicheLoopVariant('Automação & Soluções Digitais'), 'automation');

  assert.equal(inferNicheLoopVariant('identidade-visual'), 'design');
  assert.equal(inferNicheLoopVariant('Branding & Gaming'), 'design');
  assert.equal(inferNicheLoopVariant(''), 'design');
});

test('getNicheLoopMetadata returns accessible Portuguese labels for all variants', () => {
  assert.ok(getNicheLoopMetadata('web').ariaLabel.includes('Criação de Sites'));
  assert.ok(getNicheLoopMetadata('design').ariaLabel.includes('Design Digital'));
  assert.ok(getNicheLoopMetadata('social').ariaLabel.includes('Redes Sociais'));
  assert.ok(getNicheLoopMetadata('automation').ariaLabel.includes('Automação'));
});

test('shouldPlayProceduralCanvas pauses offscreen, background tabs, and reduced motion', () => {
  assert.equal(shouldPlayProceduralCanvas(true, true, false), true);
  assert.equal(shouldPlayProceduralCanvas(false, true, false), false);
  assert.equal(shouldPlayProceduralCanvas(true, false, false), false);
  assert.equal(shouldPlayProceduralCanvas(true, true, true), false);
});
