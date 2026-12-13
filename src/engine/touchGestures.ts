import { clampZoom } from './zoomControl';

export type SwipeDirection = 'left' | 'right' | null;

const MIN_SWIPE_DISTANCE_PX = 44;
const HORIZONTAL_DOMINANCE_RATIO = 1.35;
const MAX_SWIPE_DURATION_MS = 650;
const MIN_PINCH_START_DISTANCE_PX = 20;

/**
 * Classifies a touch gesture as a deliberate horizontal swipe while rejecting
 * vertical scrolling or slow drags.
 */
export function classifyHorizontalSwipe(
  dx: number,
  dy: number,
  elapsedMs: number
): SwipeDirection {
  if (elapsedMs < 0 || elapsedMs > MAX_SWIPE_DURATION_MS) return null;
  const absX = Math.abs(dx);
  const absY = Math.abs(dy);
  if (absX < MIN_SWIPE_DISTANCE_PX) return null;
  if (absX <= absY * HORIZONTAL_DOMINANCE_RATIO) return null;
  return dx < 0 ? 'left' : 'right';
}

/**
 * Computes a clamped canvas zoom level from a two-finger pinch gesture.
 * Rounds to 0.01 to avoid noisy sub-percent re-renders while staying silky smooth.
 */
export function computePinchZoom(
  startZoom: number,
  startDistance: number,
  currentDistance: number
): number {
  if (
    !Number.isFinite(startZoom) ||
    !Number.isFinite(startDistance) ||
    !Number.isFinite(currentDistance) ||
    startDistance < MIN_PINCH_START_DISTANCE_PX ||
    currentDistance <= 0
  ) {
    return clampZoom(startZoom);
  }
  const scaled = startZoom * (currentDistance / startDistance);
  const clamped = clampZoom(scaled);
  return Math.round(clamped * 100) / 100;
}

/**
 * Computes Euclidean distance between two touch points.
 */
export function pointerDistance(
  p1: { x: number; y: number },
  p2: { x: number; y: number }
): number {
  return Math.hypot(p2.x - p1.x, p2.y - p1.y);
}
