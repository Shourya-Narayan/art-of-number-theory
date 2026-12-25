import { useCallback, useEffect, useLayoutEffect, useRef, type RefObject } from 'react';
import { getPalette } from '../engine/roughEngine';
import {
  clearProofInk,
  loadProofInk,
  LOCAL_INK_STORAGE_KEY,
  saveProofInk,
  type StorageLike,
} from '../lib/localStudyStore';
import type { InkColor, ScribbleStroke, ThemeMode, ToolMode } from '../types/proof';

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

function getInkHex(color: InkColor, theme: ThemeMode): string {
  const pal = getPalette(theme);
  if (color === 'gold') return pal.gold;
  if (color === 'blue') return pal.blue;
  if (color === 'red') return pal.red;
  return pal.green;
}

function getDefaultBrowserStorage(): StorageLike | null {
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage ?? null;
  } catch {
    return null;
  }
}

function getViewportSize(): { w: number; h: number } {
  if (typeof window === 'undefined') {
    return { w: 1440, h: 900 };
  }
  const rawW = window.innerWidth;
  const rawH = window.innerHeight;
  return {
    w: typeof rawW === 'number' && Number.isFinite(rawW) && rawW > 0 ? Math.max(1, rawW) : 1440,
    h: typeof rawH === 'number' && Number.isFinite(rawH) && rawH > 0 ? Math.max(1, rawH) : 900,
  };
}

function releasePointerCaptureSafe(
  e: React.PointerEvent<HTMLCanvasElement>,
  pointerId: number
): void {
  try {
    const target = e.currentTarget;
    if (!target) return;
    if (
      typeof target.hasPointerCapture === 'function' &&
      !target.hasPointerCapture(pointerId)
    ) {
      return;
    }
    target.releasePointerCapture?.(pointerId);
  } catch {
    // ignore
  }
}

/** Normalizes an optional owner UID, treating blank strings as unowned guest state. */
export function normalizeInkOwnerUid(inkOwnerUid?: string | null): string | undefined {
  if (typeof inkOwnerUid !== 'string') return undefined;
  const trimmed = inkOwnerUid.trim();
  return trimmed.length > 0 ? trimmed : undefined;
}

/**
 * Returns the localStorage key for scribble ink:
 * - Guest (`undefined` / empty): unsuffixed `LOCAL_INK_STORAGE_KEY` for legacy compatibility.
 * - Authenticated user: isolated UID-scoped key.
 */
export function getInkStorageKey(inkOwnerUid?: string | null): string {
  const uid = normalizeInkOwnerUid(inkOwnerUid);
  if (!uid) return LOCAL_INK_STORAGE_KEY;
  return `${LOCAL_INK_STORAGE_KEY}:uid:${encodeURIComponent(uid)}`;
}

/**
 * Creates a StorageLike adapter scoped to `inkOwnerUid` while preserving canonical item keys
 * inside the stored map and keeping guest/UID LRU eviction and clears isolated.
 */
export function createScopedInkStorage(
  inkOwnerUid?: string | null,
  baseStorage?: StorageLike | null
): StorageLike | null {
  if (baseStorage === null) return null;
  const targetStore = baseStorage ?? getDefaultBrowserStorage();
  if (!targetStore) return null;

  const scopedKey = getInkStorageKey(inkOwnerUid);
  if (scopedKey === LOCAL_INK_STORAGE_KEY) {
    return targetStore;
  }

  const resolveKey = (key: string) => (key === LOCAL_INK_STORAGE_KEY ? scopedKey : key);
  return {
    getItem: (key) => targetStore.getItem(resolveKey(key)),
    setItem: (key, value) => targetStore.setItem(resolveKey(key), value),
    removeItem: (key) => targetStore.removeItem(resolveKey(key)),
  };
}

/** Resolves scoped storage when persistence is enabled, returning null in incognito without touching storage. */
export function resolveInkStorage(
  persistInk: boolean,
  inkOwnerUid?: string | null,
  baseStorage?: StorageLike | null
): StorageLike | null {
  if (!persistInk) return null;
  return createScopedInkStorage(inkOwnerUid, baseStorage);
}

interface ScribbleInkScope {
  itemKey: string;
  ownerUid: string | undefined;
  persistInk: boolean;
  storage: StorageLike | null | undefined;
}

export interface UseScribbleInkOptions {
  scribbleCanvasRef: RefObject<HTMLCanvasElement | null>;
  activeItemId: string;
  activeItemKey?: string;
  inkOwnerUid?: string;
  persistInk: boolean;
  storage?: StorageLike | null;
  visibleGeometry: boolean;
  pan: { x: number; y: number };
  theme: ThemeMode;
  tool: ToolMode;
  inkColor: InkColor;
  penWidthPx: number;
  onScribbleCountChange: (count: number) => void;
  moveMiddlePan: (e: React.PointerEvent<HTMLCanvasElement>) => boolean;
  endMiddlePan: (e: React.PointerEvent<HTMLCanvasElement>) => boolean;
  startMiddlePan: (e: React.PointerEvent<HTMLCanvasElement>) => boolean;
}

function drawSmoothStroke(
  ctx: CanvasRenderingContext2D,
  st: ScribbleStroke,
  theme: ThemeMode,
  penWidthPx: number
): void {
  if (st.points.length < 2) return;
  ctx.save();
  ctx.strokeStyle = getInkHex(st.color, theme);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  if (st.tool === 'highlight') {
    ctx.lineWidth = 20;
    ctx.globalAlpha = theme === 'dark' ? 0.34 : 0.36;
  } else {
    ctx.lineWidth = penWidthPx;
    ctx.globalAlpha = 0.92;
  }
  ctx.beginPath();
  ctx.moveTo(st.points[0].x, st.points[0].y);
  for (let i = 1; i < st.points.length - 1; i++) {
    const xc = (st.points[i].x + st.points[i + 1].x) / 2;
    const yc = (st.points[i].y + st.points[i + 1].y) / 2;
    ctx.quadraticCurveTo(st.points[i].x, st.points[i].y, xc, yc);
  }
  const last = st.points[st.points.length - 1];
  ctx.lineTo(last.x, last.y);
  ctx.stroke();
  ctx.restore();
}

function getSafeDpr(): number {
  const rawDpr = typeof window !== 'undefined' ? window.devicePixelRatio : 1;
  return Math.min(
    typeof rawDpr === 'number' && Number.isFinite(rawDpr) && rawDpr > 0 ? rawDpr : 1,
    2
  );
}

/** Manages per-proof scribble strokes, quadratic smoothing, resize rescaling, and owner-isolated LRU local storage. */
export function useScribbleInk({
  scribbleCanvasRef,
  activeItemId,
  activeItemKey,
  inkOwnerUid,
  persistInk,
  storage,
  visibleGeometry,
  pan,
  theme,
  tool,
  inkColor,
  penWidthPx,
  onScribbleCountChange,
  moveMiddlePan,
  endMiddlePan,
  startMiddlePan,
}: UseScribbleInkOptions) {
  const normalizedOwnerUid = normalizeInkOwnerUid(inkOwnerUid);
  const itemKey = activeItemKey || activeItemId;

  const strokesRef = useRef<ScribbleStroke[]>([]);
  const activeStrokeRef = useRef<ScribbleStroke | null>(null);
  const committedCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const committedDirtyRef = useRef<boolean>(true);
  const activePointerIdRef = useRef<number | null>(null);
  const capturedPointerIdRef = useRef<number | null>(null);
  const scopeEpochRef = useRef<number>(0);
  const activeStrokeEpochRef = useRef<number>(-1);
  const committedScopeRef = useRef<ScribbleInkScope | null>(null);
  const strokesViewportRef = useRef<{ w: number; h: number }>(getViewportSize());

  const onScribbleCountChangeRef = useRef(onScribbleCountChange);
  onScribbleCountChangeRef.current = onScribbleCountChange;

  const toolRef = useRef(tool);
  toolRef.current = tool;

  const inkColorRef = useRef(inkColor);
  inkColorRef.current = inkColor;

  const middlePanRef = useRef({ startMiddlePan, moveMiddlePan, endMiddlePan });
  middlePanRef.current = { startMiddlePan, moveMiddlePan, endMiddlePan };

  const panStateRef = useRef({ visibleGeometry, pan, theme, penWidthPx });
  panStateRef.current = { visibleGeometry, pan, theme, penWidthPx };

  const syncCommittedLayer = useCallback(
    (width: number, height: number, dpr: number): HTMLCanvasElement | null => {
      if (typeof document === 'undefined' || width <= 0 || height <= 0) return null;
      let offscreen = committedCanvasRef.current;
      if (!offscreen) {
        offscreen = document.createElement('canvas');
        committedCanvasRef.current = offscreen;
        committedDirtyRef.current = true;
      }
      if (offscreen.width !== width || offscreen.height !== height) {
        offscreen.width = width;
        offscreen.height = height;
        committedDirtyRef.current = true;
      }
      if (!committedDirtyRef.current) return offscreen;

      const offCtx = offscreen.getContext('2d');
      if (!offCtx) return null;
      const cur = panStateRef.current;
      offCtx.save();
      offCtx.setTransform(1, 0, 0, 1, 0, 0);
      offCtx.clearRect(0, 0, offscreen.width, offscreen.height);
      offCtx.scale(dpr, dpr);
      if (cur.visibleGeometry) {
        if (Math.abs(cur.pan.x) > 0.5 || Math.abs(cur.pan.y) > 0.5) {
          offCtx.translate(cur.pan.x, cur.pan.y);
        }
      }
      for (const st of strokesRef.current) {
        drawSmoothStroke(offCtx, st, cur.theme, cur.penWidthPx);
      }
      offCtx.restore();
      committedDirtyRef.current = false;
      return offscreen;
    },
    []
  );

  const renderScribbleFrame = useCallback(
    (committedChanged: boolean) => {
      if (committedChanged) {
        committedDirtyRef.current = true;
      }
      const canvas = scribbleCanvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      const dpr = getSafeDpr();
      const cur = panStateRef.current;

      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const committed =
        typeof ctx.drawImage === 'function'
          ? syncCommittedLayer(canvas.width, canvas.height, dpr)
          : null;

      if (committed) {
        ctx.drawImage(committed, 0, 0);
        if (activeStrokeRef.current) {
          ctx.scale(dpr, dpr);
          if (cur.visibleGeometry) {
            if (Math.abs(cur.pan.x) > 0.5 || Math.abs(cur.pan.y) > 0.5) {
              ctx.translate(cur.pan.x, cur.pan.y);
            }
          }
          drawSmoothStroke(ctx, activeStrokeRef.current, cur.theme, cur.penWidthPx);
        }
      } else {
        ctx.scale(dpr, dpr);
        if (cur.visibleGeometry) {
          if (Math.abs(cur.pan.x) > 0.5 || Math.abs(cur.pan.y) > 0.5) {
            ctx.translate(cur.pan.x, cur.pan.y);
          }
        }
        for (const st of strokesRef.current) {
          drawSmoothStroke(ctx, st, cur.theme, cur.penWidthPx);
        }
        if (activeStrokeRef.current) {
          drawSmoothStroke(ctx, activeStrokeRef.current, cur.theme, cur.penWidthPx);
        }
      }

      ctx.restore();
    },
    [scribbleCanvasRef, syncCommittedLayer]
  );

  const redrawScribbles = useCallback(() => {
    renderScribbleFrame(true);
  }, [renderScribbleFrame]);

  const redrawActiveStroke = useCallback(() => {
    renderScribbleFrame(false);
  }, [renderScribbleFrame]);

  const rescaleStrokesForViewport = useCallback((w: number, h: number) => {
    const prev = strokesViewportRef.current;
    if (
      strokesRef.current.length > 0 &&
      (Math.abs(prev.w - w) > 1 || Math.abs(prev.h - h) > 1)
    ) {
      const sx = w / Math.max(1, prev.w);
      const sy = h / Math.max(1, prev.h);
      strokesRef.current = strokesRef.current.map((st) => ({
        ...st,
        points: st.points.map((pt) => ({ x: pt.x * sx, y: pt.y * sy })),
      }));
    }
    strokesViewportRef.current = { w, h };
  }, []);

  const clearScribbles = useCallback(() => {
    strokesRef.current = [];
    activeStrokeRef.current = null;
    activePointerIdRef.current = null;
    activeStrokeEpochRef.current = -1;
    const scope = committedScopeRef.current;
    if (scope?.persistInk) {
      const scopedStorage = resolveInkStorage(scope.persistInk, scope.ownerUid, scope.storage);
      if (scopedStorage) {
        clearProofInk(scope.itemKey, scopedStorage);
      }
    }
    onScribbleCountChangeRef.current(0);
    redrawScribbles();
  }, [redrawScribbles]);

  const undoScribble = useCallback(() => {
    if (strokesRef.current.length === 0) return;
    strokesRef.current = strokesRef.current.slice(0, -1);
    const scope = committedScopeRef.current;
    if (scope?.persistInk) {
      const { w, h } = strokesViewportRef.current;
      const scopedStorage = resolveInkStorage(scope.persistInk, scope.ownerUid, scope.storage);
      if (scopedStorage) {
        saveProofInk(scope.itemKey, strokesRef.current, w, h, { storage: scopedStorage });
      }
    }
    onScribbleCountChangeRef.current(strokesRef.current.length);
    redrawScribbles();
  }, [redrawScribbles]);

  // Keep scribble layer aligned when pan/theme/width changes
  useEffect(() => {
    redrawScribbles();
  }, [pan.x, pan.y, visibleGeometry, theme, penWidthPx, redrawScribbles]);

  // Hydrate saved per-proof scribbles on active item, owner, storage, or Incognito change
  useIsomorphicLayoutEffect(() => {
    const scope: ScribbleInkScope = {
      itemKey,
      ownerUid: normalizedOwnerUid,
      persistInk,
      storage,
    };
    const { w, h } = getViewportSize();
    strokesViewportRef.current = { w, h };
    activeStrokeRef.current = null;
    activePointerIdRef.current = null;
    activeStrokeEpochRef.current = -1;
    committedScopeRef.current = scope;

    const scopedStorage = resolveInkStorage(scope.persistInk, scope.ownerUid, scope.storage);
    const hydrated =
      scope.persistInk && scopedStorage && scope.itemKey
        ? loadProofInk(scope.itemKey, w, h, scopedStorage)
        : [];
    strokesRef.current = hydrated;
    onScribbleCountChangeRef.current(hydrated.length);
    redrawScribbles();

    return () => {
      activeStrokeRef.current = null;
      activePointerIdRef.current = null;
      activeStrokeEpochRef.current = -1;
      strokesRef.current = [];
      committedScopeRef.current = null;
      scopeEpochRef.current += 1;
    };
  }, [itemKey, normalizedOwnerUid, persistInk, storage, redrawScribbles]);

  const handleScribbleDown = useCallback(
    (e: React.PointerEvent<HTMLCanvasElement>) => {
      if (e.button === 1) {
        middlePanRef.current.startMiddlePan(e);
        return;
      }
      if (toolRef.current === 'drag') return;
      if (!committedScopeRef.current) return;
      const rect = e.currentTarget.getBoundingClientRect();
      const cur = panStateRef.current;
      const panX = cur.visibleGeometry ? cur.pan.x : 0;
      const panY = cur.visibleGeometry ? cur.pan.y : 0;
      const x = e.clientX - rect.left - panX;
      const y = e.clientY - rect.top - panY;
      const pointerId = e.pointerId ?? 0;
      if (typeof e.currentTarget.setPointerCapture === 'function') {
        try {
          e.currentTarget.setPointerCapture(pointerId);
          capturedPointerIdRef.current = pointerId;
        } catch {
          capturedPointerIdRef.current = null;
        }
      } else {
        capturedPointerIdRef.current = null;
      }
      activePointerIdRef.current = pointerId;
      activeStrokeEpochRef.current = scopeEpochRef.current;
      activeStrokeRef.current = {
        tool: toolRef.current,
        color: inkColorRef.current,
        points: [{ x, y }],
      };
      redrawActiveStroke();
    },
    [redrawActiveStroke]
  );

  const handleScribbleMove = useCallback(
    (e: React.PointerEvent<HTMLCanvasElement>) => {
      if (middlePanRef.current.moveMiddlePan(e)) return;
      if (!activeStrokeRef.current) return;
      if (activeStrokeEpochRef.current !== scopeEpochRef.current) return;
      const pointerId = e.pointerId ?? 0;
      if (activePointerIdRef.current !== null && pointerId !== activePointerIdRef.current) return;
      const rect = e.currentTarget.getBoundingClientRect();
      const cur = panStateRef.current;
      const panX = cur.visibleGeometry ? cur.pan.x : 0;
      const panY = cur.visibleGeometry ? cur.pan.y : 0;
      const x = e.clientX - rect.left - panX;
      const y = e.clientY - rect.top - panY;
      activeStrokeRef.current.points.push({ x, y });
      redrawActiveStroke();
    },
    [redrawActiveStroke]
  );

  const handleScribbleUp = useCallback(
    (e: React.PointerEvent<HTMLCanvasElement>) => {
      if (middlePanRef.current.endMiddlePan(e)) return;
      const pointerId = e.pointerId ?? 0;
      const stroke = activeStrokeRef.current;
      const strokeEpoch = activeStrokeEpochRef.current;
      const activePointerId = activePointerIdRef.current;

      if (!stroke || strokeEpoch !== scopeEpochRef.current) {
        if (capturedPointerIdRef.current === pointerId) {
          releasePointerCaptureSafe(e, pointerId);
          capturedPointerIdRef.current = null;
        }
        return;
      }
      if (activePointerId !== null && pointerId !== activePointerId) {
        if (capturedPointerIdRef.current === pointerId) {
          releasePointerCaptureSafe(e, pointerId);
          capturedPointerIdRef.current = null;
        }
        return;
      }

      const scope = committedScopeRef.current;
      if (stroke.points.length >= 2 && scope) {
        strokesRef.current = [...strokesRef.current, stroke];
        if (scope.persistInk) {
          const { w, h } = strokesViewportRef.current;
          const scopedStorage = resolveInkStorage(scope.persistInk, scope.ownerUid, scope.storage);
          if (scopedStorage) {
            saveProofInk(scope.itemKey, strokesRef.current, w, h, { storage: scopedStorage });
          }
        }
        onScribbleCountChangeRef.current(strokesRef.current.length);
      }

      activeStrokeRef.current = null;
      activePointerIdRef.current = null;
      activeStrokeEpochRef.current = -1;
      if (capturedPointerIdRef.current === pointerId) {
        releasePointerCaptureSafe(e, pointerId);
        capturedPointerIdRef.current = null;
      }
      redrawScribbles();
    },
    [redrawScribbles]
  );

  return {
    redrawScribbles,
    rescaleStrokesForViewport,
    clearScribbles,
    undoScribble,
    handleScribbleDown,
    handleScribbleMove,
    handleScribbleUp,
  };
}
