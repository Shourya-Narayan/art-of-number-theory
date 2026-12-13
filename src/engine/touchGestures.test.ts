import test from 'node:test';
import assert from 'node:assert/strict';
import {
  classifyHorizontalSwipe,
  computePinchZoom,
  pointerDistance,
} from './touchGestures';
import { MAX_ZOOM, MIN_ZOOM } from './zoomControl';

test('classifyHorizontalSwipe detects deliberate left/right swipes and ignores vertical scrolls', () => {
  assert.equal(classifyHorizontalSwipe(-72, 10, 180), 'left');
  assert.equal(classifyHorizontalSwipe(85, -18, 220), 'right');
  // Too short
  assert.equal(classifyHorizontalSwipe(30, 0, 120), null);
  // Primarily vertical scroll
  assert.equal(classifyHorizontalSwipe(50, 60, 180), null);
  // Too slow (deliberate drag)
  assert.equal(classifyHorizontalSwipe(-90, 5, 800), null);
});

test('computePinchZoom scales smoothly and clamps to zoom bounds', () => {
  assert.equal(computePinchZoom(1.0, 100, 125), 1.25);
  assert.equal(computePinchZoom(1.0, 100, 80), 0.8);
  assert.equal(computePinchZoom(1.0, 100, 260), MAX_ZOOM);
  assert.equal(computePinchZoom(1.0, 100, 30), MIN_ZOOM);
  // Guard against tiny starting distance jitter
  assert.equal(computePinchZoom(0.9, 10, 100), 0.9);
  assert.equal(pointerDistance({ x: 0, y: 0 }, { x: 30, y: 40 }), 50);
});
