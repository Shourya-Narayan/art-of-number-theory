import assert from 'node:assert/strict';
import test from 'node:test';
import { hitTestRegion } from './canvasUi.ts';

test('hitTestRegion supports both rect bounds and center-anchored circle/ellipse bounds', () => {
  const rect = { id: 'r1', x: 10, y: 20, w: 30, h: 15 };
  assert.equal(hitTestRegion(rect, 10, 20), true);
  assert.equal(hitTestRegion(rect, 40, 35), true);
  assert.equal(hitTestRegion(rect, 9.9, 25), false);
  assert.equal(hitTestRegion(rect, 25, 35.1), false);

  // Center-anchored circle at (100, 100) with diameter 20 (radius 10)
  const circle = { id: 'c1', x: 100, y: 100, w: 20, h: 20, shape: 'circle' as const };
  assert.equal(hitTestRegion(circle, 100, 100), true);
  assert.equal(hitTestRegion(circle, 92, 100), true); // Left half of circle works!
  assert.equal(hitTestRegion(circle, 100, 91), true); // Top half of circle works!
  assert.equal(hitTestRegion(circle, 108, 108), false); // 8^2 + 8^2 = 128 > 100
});
