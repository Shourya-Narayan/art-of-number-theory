import assert from 'node:assert/strict';
import test from 'node:test';
import {
  DEFAULT_ZOOM,
  MAX_ZOOM,
  MIN_ZOOM,
  canZoomIn,
  canZoomOut,
  canvasToScreenPoint,
  clampPanOffset,
  clampZoom,
  formatZoomPercent,
  screenToCanvasPoint,
  stepZoomIn,
  stepZoomOut,
} from './zoomControl';

test('zoomControl steps smoothly down and up across presets and clamps bounds', () => {
  assert.equal(stepZoomOut(1.0), 0.9);
  assert.equal(stepZoomOut(0.9), 0.85);
  assert.equal(stepZoomOut(0.85), 0.8);
  assert.equal(stepZoomOut(0.8), 0.75);
  assert.equal(stepZoomOut(0.75), 0.7);
  assert.equal(stepZoomOut(0.7), 0.6);
  assert.equal(stepZoomOut(0.6), MIN_ZOOM);
  assert.equal(canZoomOut(MIN_ZOOM), false);
  assert.equal(canZoomIn(MIN_ZOOM), true);

  assert.equal(stepZoomIn(1.0), 1.1);
  assert.equal(stepZoomIn(1.1), 1.25);
  assert.equal(stepZoomIn(1.25), 1.5);
  assert.equal(stepZoomIn(1.5), MAX_ZOOM);
  assert.equal(canZoomIn(MAX_ZOOM), false);
  assert.equal(canZoomOut(MAX_ZOOM), true);

  assert.equal(clampZoom(Number.NaN), DEFAULT_ZOOM);
  assert.equal(clampZoom(0.2), MIN_ZOOM);
  assert.equal(clampZoom(3.5), MAX_ZOOM);
  assert.equal(formatZoomPercent(0.85), '85%');
  assert.equal(formatZoomPercent(1), '100%');
});

test('screenToCanvasPoint is the exact inverse of canvasToScreenPoint at any zoom and pan', () => {
  const cx = 720;
  const cy = 450;
  const orig = { x: 412, y: 288 };

  for (const z of [0.6, 0.75, 0.85, 1.0, 1.25, 1.5]) {
    for (const [panX, panY] of [[0, 0], [140, -85], [-210, 120]]) {
      const screen = canvasToScreenPoint(orig.x, orig.y, cx, cy, z, panX, panY);
      const back = screenToCanvasPoint(screen.x, screen.y, cx, cy, z, panX, panY);
      assert.ok(Math.abs(back.x - orig.x) < 1e-9, `x mismatch at zoom ${z}, pan (${panX},${panY})`);
      assert.ok(Math.abs(back.y - orig.y) < 1e-9, `y mismatch at zoom ${z}, pan (${panX},${panY})`);
    }
  }

  assert.deepEqual(clampPanOffset(9999, -9999, 1440, 900), { x: 1224, y: -765 });
  assert.deepEqual(clampPanOffset(Number.NaN, 42, 1440, 900), { x: 0, y: 42 });
});
