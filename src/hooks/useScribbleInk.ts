import { useCallback, useEffect, useRef, type RefObject } from 'react';
import { getPalette } from '../engine/roughEngine';
import { clearProofInk, loadProofInk, saveProofInk } from '../lib/localStudyStore';
import type { InkColor, ScribbleStroke, ThemeMode, ToolMode } from '../types/proof';

function getInkHex(color: InkColor, theme: ThemeMode): string {
  const pal = getPalette(theme);
  if (color === 'gold') return pal.gold;
  if (color === 'blue') return pal.blue;
  if (color === 'red') return pal.red;
  return pal.green;
}

interface UseScribbleInkOptions {
  scribbleCanvasRef: RefObject<HTMLCanvasElement | null>;
  activeItemId: string;
  activeItemKey?: string;
  persistInk: boolean;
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

/** Manages per-proof scribble strokes, quadratic smoothing, resize rescaling, and LRU local storage. */
export function useScribbleInk({
  scribbleCanvasRef,
  activeItemId,
  activeItemKey,
  persistInk,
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
  const strokesRef = useRef<ScribbleStroke[]>([]);
  const activeStrokeRef = useRef<ScribbleStroke | null>(null);
  const strokesViewportRef = useRef<{ w: number; h: number }>({
    w: typeof window !== 'undefined' ? Math.max(1, window.innerWidth) : 1440,
    h: typeof window !== 'undefined' ? Math.max(1, window.innerHeight) : 900,
  });
  const inkKeyRef = useRef<string>(activeItemKey || activeItemId);
  const persistInkRef = useRef<boolean>(persistInk);
  inkKeyRef.current = activeItemKey || activeItemId;
  persistInkRef.current = persistInk;

  const panStateRef = useRef({ visibleGeometry, pan, theme, penWidthPx });
  panStateRef.current = { visibleGeometry, pan, theme, penWidthPx };

  const redrawScribbles = useCallback(() => {
    const canvas = scribbleCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cur = panStateRef.current;

    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.scale(dpr, dpr);
    if (cur.visibleGeometry) {
      if (Math.abs(cur.pan.x) > 0.5 || Math.abs(cur.pan.y) > 0.5) {
        ctx.translate(cur.pan.x, cur.pan.y);
      }
    }

    const all = activeStrokeRef.current
      ? [...strokesRef.current, activeStrokeRef.current]
      : strokesRef.current;

    for (const st of all) {
      if (st.points.length < 2) continue;
      ctx.save();
      ctx.strokeStyle = getInkHex(st.color, cur.theme);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      if (st.tool === 'highlight') {
        ctx.lineWidth = 20;
        ctx.globalAlpha = cur.theme === 'dark' ? 0.34 : 0.36;
      } else {
        ctx.lineWidth = cur.penWidthPx;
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
    ctx.restore();
  }, [scribbleCanvasRef]);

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
    if (persistInkRef.current) {
      clearProofInk(inkKeyRef.current);
    }
    onScribbleCountChange(0);
    redrawScribbles();
  }, [onScribbleCountChange, redrawScribbles]);

  const undoScribble = useCallback(() => {
    if (strokesRef.current.length === 0) return;
    strokesRef.current = strokesRef.current.slice(0, -1);
    if (persistInkRef.current) {
      const { w, h } = strokesViewportRef.current;
      saveProofInk(inkKeyRef.current, strokesRef.current, w, h);
    }
    onScribbleCountChange(strokesRef.current.length);
    redrawScribbles();
  }, [onScribbleCountChange, redrawScribbles]);

  // Keep scribble layer aligned when pan/theme/width changes
  useEffect(() => {
    redrawScribbles();
  }, [pan.x, pan.y, visibleGeometry, theme, penWidthPx, redrawScribbles]);

  // Hydrate saved per-proof scribbles on active item or Incognito change
  useEffect(() => {
    const w = Math.max(1, window.innerWidth);
    const h = Math.max(1, window.innerHeight);
    strokesViewportRef.current = { w, h };
    activeStrokeRef.current = null;
    const key = activeItemKey || activeItemId;
    const hydrated = persistInk ? loadProofInk(key, w, h) : [];
    strokesRef.current = hydrated;
    onScribbleCountChange(hydrated.length);
    redrawScribbles();
  }, [activeItemId, activeItemKey, persistInk, onScribbleCountChange, redrawScribbles]);

  const handleScribbleDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (e.button === 1) {
      startMiddlePan(e);
      return;
    }
    if (tool === 'drag') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const cur = panStateRef.current;
    const panX = cur.visibleGeometry ? cur.pan.x : 0;
    const panY = cur.visibleGeometry ? cur.pan.y : 0;
    const x = e.clientX - rect.left - panX;
    const y = e.clientY - rect.top - panY;
    e.currentTarget.setPointerCapture(e.pointerId);
    activeStrokeRef.current = {
      tool,
      color: inkColor,
      points: [{ x, y }],
    };
    redrawScribbles();
  };

  const handleScribbleMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (moveMiddlePan(e)) return;
    if (!activeStrokeRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const cur = panStateRef.current;
    const panX = cur.visibleGeometry ? cur.pan.x : 0;
    const panY = cur.visibleGeometry ? cur.pan.y : 0;
    const x = e.clientX - rect.left - panX;
    const y = e.clientY - rect.top - panY;
    activeStrokeRef.current.points.push({ x, y });
    redrawScribbles();
  };

  const handleScribbleUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (endMiddlePan(e)) return;
    if (!activeStrokeRef.current) return;
    if (activeStrokeRef.current.points.length >= 2) {
      strokesRef.current = [...strokesRef.current, activeStrokeRef.current];
      if (persistInkRef.current) {
        const { w, h } = strokesViewportRef.current;
        saveProofInk(inkKeyRef.current, strokesRef.current, w, h);
      }
      onScribbleCountChange(strokesRef.current.length);
    }
    activeStrokeRef.current = null;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
    redrawScribbles();
  };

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
