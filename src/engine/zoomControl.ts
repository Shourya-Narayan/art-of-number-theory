export const MIN_ZOOM = 0.6;
export const MAX_ZOOM = 1.5;
export const DEFAULT_ZOOM = 1.0;

/** Ordered zoom stops with fine-grained zoom-out steps (60% to 150%) */
export const ZOOM_PRESETS: readonly number[] = [
  0.6, 0.7, 0.75, 0.8, 0.85, 0.9, 1.0, 1.1, 1.25, 1.5,
];

const STORAGE_KEY = 'art-of-nt:zoom';
const EPS = 0.005;

export function clampZoom(value: number): number {
  if (!Number.isFinite(value)) return DEFAULT_ZOOM;
  const clamped = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, value));
  return Math.round(clamped * 100) / 100;
}

export function stepZoomOut(current: number): number {
  const z = clampZoom(current);
  for (let i = ZOOM_PRESETS.length - 1; i >= 0; i--) {
    if (ZOOM_PRESETS[i] < z - EPS) {
      return ZOOM_PRESETS[i];
    }
  }
  return MIN_ZOOM;
}

export function stepZoomIn(current: number): number {
  const z = clampZoom(current);
  for (let i = 0; i < ZOOM_PRESETS.length; i++) {
    if (ZOOM_PRESETS[i] > z + EPS) {
      return ZOOM_PRESETS[i];
    }
  }
  return MAX_ZOOM;
}

export function canZoomOut(current: number): boolean {
  return clampZoom(current) > MIN_ZOOM + EPS;
}

export function canZoomIn(current: number): boolean {
  return clampZoom(current) < MAX_ZOOM - EPS;
}

export function formatZoomPercent(zoom: number): string {
  return `${Math.round(clampZoom(zoom) * 100)}%`;
}

/**
 * Converts a viewport CSS pixel coordinate `(sx, sy)` into logical canvas
 * coordinates when the canvas is scaled by `zoom` around `(cx, cy)` and panned by `(panX, panY)`.
 */
export function screenToCanvasPoint(
  sx: number,
  sy: number,
  cx: number,
  cy: number,
  zoom: number,
  panX = 0,
  panY = 0
): { x: number; y: number } {
  const z = clampZoom(zoom);
  return {
    x: (sx - cx - panX) / z + cx,
    y: (sy - cy - panY) / z + cy,
  };
}

/** Forward transform: logical canvas `(x, y)` -> viewport CSS pixel `(sx, sy)`. */
export function canvasToScreenPoint(
  x: number,
  y: number,
  cx: number,
  cy: number,
  zoom: number,
  panX = 0,
  panY = 0
): { x: number; y: number } {
  const z = clampZoom(zoom);
  return {
    x: (x - cx) * z + cx + panX,
    y: (y - cy) * z + cy + panY,
  };
}

/** Clamps visual whiteboard pan offsets so the diagram stays comfortably reachable. */
export function clampPanOffset(
  panX: number,
  panY: number,
  viewportW: number,
  viewportH: number
): { x: number; y: number } {
  const maxX = Math.max(480, Math.round(viewportW * 0.85));
  const maxY = Math.max(360, Math.round(viewportH * 0.85));
  return {
    x: Math.round(Math.min(maxX, Math.max(-maxX, Number.isFinite(panX) ? panX : 0))),
    y: Math.round(Math.min(maxY, Math.max(-maxY, Number.isFinite(panY) ? panY : 0))),
  };
}

export function loadSavedZoom(): number {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_ZOOM;
    const parsed = Number.parseFloat(raw);
    return Number.isFinite(parsed) ? clampZoom(parsed) : DEFAULT_ZOOM;
  } catch {
    return DEFAULT_ZOOM;
  }
}

export function saveZoom(zoom: number): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, String(clampZoom(zoom)));
  } catch {
    // Ignore storage quota or private-mode errors
  }
}
