import {
  forwardRef,
  memo,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';
import { clamp, computePanelLayout, easeOutCubic } from '../engine/mathUtils';
import { getPalette } from '../engine/roughEngine';
import { computePinchZoom, pointerDistance } from '../engine/touchGestures';
import { clampPanOffset, screenToCanvasPoint } from '../engine/zoomControl';
import { clearProofInk, loadProofInk, saveProofInk } from '../lib/localStudyStore';
import type {
  DragHandleHit,
  InkColor,
  InteractiveHitRegion,
  PanelLayout,
  ProofModule,
  ScribbleStroke,
  ThemeMode,
  ToolMode,
} from '../types/proof';

export interface WhiteboardCanvasHandle {
  snapshotForTransition: (durationMs: number) => void;
  cancelTransition: () => void;
  undoScribble: () => void;
  clearScribbles: () => void;
}

interface WhiteboardCanvasProps {
  proof: ProofModule | null;
  activeItemId: string;
  activeItemKey?: string;
  persistInk?: boolean;
  visibleGeometry?: boolean;
  viewportWidthFraction?: number;
  zoom?: number;
  pan?: { x: number; y: number };
  stepIdx: number;
  isPlaying: boolean;
  speed: number;
  param: number;
  extra: Record<string, number>;
  theme: ThemeMode;
  tool: ToolMode;
  inkColor: InkColor;
  penWidthPx?: number;
  reducedMotion?: boolean;
  hoverTag: string | null;
  fontKey?: string;
  replayNonce: number;
  onStepAutoAdvance: () => void;
  onPlaybackDone: () => void;
  onPlayProgress: (p: number) => void;
  onSetParam: (v: number) => void;
  onSetExtra: (k: string, v: number) => void;
  onScribbleCountChange: (count: number) => void;
  onNavigateProof: (chapter: number, id: string, step?: number) => void;
  onPinchZoom?: (nextZoom: number) => void;
  onPanChange?: (nextPan: { x: number; y: number }) => void;
}

function getInkHex(color: InkColor, theme: ThemeMode): string {
  const pal = getPalette(theme);
  if (color === 'gold') return pal.gold;
  if (color === 'blue') return pal.blue;
  if (color === 'red') return pal.red;
  return pal.green;
}

// Only these visual modules change canvas output on passive pointer hover.
const POINTER_HOVER_PROOFS = new Set([
  'carrom-billiard',
  'frobenius-lanes',
  'lucas-sierpinski',
  'nt-roadmap-dag',
]);

export const WhiteboardCanvas = memo(forwardRef<WhiteboardCanvasHandle, WhiteboardCanvasProps>(
  function WhiteboardCanvas(
    {
      proof,
      activeItemId,
      activeItemKey,
      persistInk = true,
      visibleGeometry = true,
      viewportWidthFraction = 1,
      zoom = 1,
      pan = { x: 0, y: 0 },
      stepIdx,
      isPlaying,
      speed,
      param,
      extra,
      theme,
      tool,
      inkColor,
      penWidthPx = 3.2,
      reducedMotion = false,
      hoverTag,
      fontKey,
      replayNonce,
      onStepAutoAdvance,
      onPlaybackDone,
      onPlayProgress,
      onSetParam,
      onSetExtra,
      onScribbleCountChange,
      onNavigateProof,
      onPinchZoom,
      onPanChange,
    },
    ref
  ) {
    const geomCanvasRef = useRef<HTMLCanvasElement | null>(null);
    const scribbleCanvasRef = useRef<HTMLCanvasElement | null>(null);

    // Offscreen canvases for flicker-free cross-fades
    const transOutRef = useRef<HTMLCanvasElement | null>(null);
    const transCompRef = useRef<HTMLCanvasElement | null>(null);
    const transStateRef = useRef<{ active: boolean; startTime: number; duration: number }>({
      active: false,
      startTime: 0,
      duration: 280,
    });

    // Animation & interaction refs
    const animT = useRef<number>(0);
    const dirtyRef = useRef<boolean>(true);
    const lastFrameTs = useRef<number>(0);
    const rafIdRef = useRef<number>(0);
    const scheduleFrameRef = useRef<() => void>(() => {});
    const handlesRef = useRef<DragHandleHit[]>([]);
    const regionsRef = useRef<InteractiveHitRegion[]>([]);
    const layoutRef = useRef<PanelLayout>(computePanelLayout(1440, 900, Boolean(proof?.slider)));
    const draggingHandleRef = useRef<DragHandleHit | null>(null);
    const pointerRef = useRef<{ x: number; y: number } | null>(null);
    const activeTouchesRef = useRef<Map<number, { x: number; y: number }>>(new Map());
    const pinchRef = useRef<{ startDist: number; startZoom: number } | null>(null);
    const middlePanRef = useRef<{
      pointerId: number;
      startX: number;
      startY: number;
      startPanX: number;
      startPanY: number;
    } | null>(null);
    const [isMiddlePanning, setIsMiddlePanning] = useState<boolean>(false);
    const [canvasCursor, setCanvasCursor] = useState<string>('default');

    // Scribble layer state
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

    // Keep latest props in refs for RAF loop
    const latestRef = useRef({
      proof,
      visibleGeometry,
      viewportWidthFraction,
      zoom,
      pan,
      stepIdx,
      isPlaying,
      speed,
      param,
      extra,
      theme,
      penWidthPx,
      reducedMotion,
      hoverTag,
      onStepAutoAdvance,
      onPlaybackDone,
      onPlayProgress,
      onSetParam,
      onSetExtra,
      onNavigateProof,
      onPinchZoom,
      onPanChange,
    });
    latestRef.current = {
      proof,
      visibleGeometry,
      viewportWidthFraction,
      zoom,
      pan,
      stepIdx,
      isPlaying,
      speed,
      param,
      extra,
      theme,
      penWidthPx,
      reducedMotion,
      hoverTag,
      onStepAutoAdvance,
      onPlaybackDone,
      onPlayProgress,
      onSetParam,
      onSetExtra,
      onNavigateProof,
      onPinchZoom,
      onPanChange,
    };

    const redrawScribbles = useCallback(() => {
      const canvas = scribbleCanvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.scale(dpr, dpr);
      if (latestRef.current.visibleGeometry) {
        const { x: panX, y: panY } = latestRef.current.pan;
        if (Math.abs(panX) > 0.5 || Math.abs(panY) > 0.5) {
          ctx.translate(panX, panY);
        }
      }

      const all = activeStrokeRef.current
        ? [...strokesRef.current, activeStrokeRef.current]
        : strokesRef.current;

      for (const st of all) {
        if (st.points.length < 2) continue;
        ctx.save();
        ctx.strokeStyle = getInkHex(st.color, latestRef.current.theme);
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        if (st.tool === 'highlight') {
          ctx.lineWidth = 20;
          ctx.globalAlpha = latestRef.current.theme === 'dark' ? 0.34 : 0.36;
        } else {
          ctx.lineWidth = latestRef.current.penWidthPx;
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
    }, []);

    const cancelTransition = useCallback(() => {
      transStateRef.current.active = false;
    }, []);

    const snapshotForTransition = useCallback((durationMs: number) => {
      if (latestRef.current.reducedMotion) return;
      const geom = geomCanvasRef.current;
      if (!geom || geom.width === 0 || geom.height === 0) return;

      if (!transOutRef.current) {
        transOutRef.current = document.createElement('canvas');
      }
      if (!transCompRef.current) {
        transCompRef.current = document.createElement('canvas');
      }
      const out = transOutRef.current;
      out.width = geom.width;
      out.height = geom.height;
      const outCtx = out.getContext('2d');
      if (!outCtx) return;
      outCtx.clearRect(0, 0, out.width, out.height);
      outCtx.drawImage(geom, 0, 0);

      transStateRef.current = {
        active: true,
        startTime: performance.now(),
        duration: durationMs,
      };
      scheduleFrameRef.current();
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

    useImperativeHandle(
      ref,
      () => ({
        snapshotForTransition,
        cancelTransition,
        undoScribble,
        clearScribbles,
      }),
      [snapshotForTransition, cancelTransition, undoScribble, clearScribbles]
    );

    // Reset step animation t on step/proof/replay change
    useEffect(() => {
      animT.current = 0;
      dirtyRef.current = true;
      scheduleFrameRef.current();
    }, [proof?.id, stepIdx, replayNonce]);

    // Mark canvas dirty when visual props change
    useEffect(() => {
      dirtyRef.current = true;
      scheduleFrameRef.current();
    }, [proof, visibleGeometry, viewportWidthFraction, zoom, pan.x, pan.y, stepIdx, param, extra, theme, hoverTag, fontKey, isPlaying]);

    // Keep scribble layer aligned when visual pan changes
    useEffect(() => {
      redrawScribbles();
    }, [pan.x, pan.y, visibleGeometry, redrawScribbles]);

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

    // Cancel cross-fade immediately on theme toggle & re-tint/re-stroke scribbles
    useEffect(() => {
      cancelTransition();
      dirtyRef.current = true;
      scheduleFrameRef.current();
      redrawScribbles();
    }, [theme, penWidthPx, cancelTransition, redrawScribbles]);

    // Sync canvas DPR sizing, proportionally rescale strokes, and cancel transition on resize
    useEffect(() => {
      const syncSize = () => {
        const w = Math.max(1, window.innerWidth);
        const h = Math.max(1, window.innerHeight);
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

        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        cancelTransition();
        dirtyRef.current = true;

        for (const c of [geomCanvasRef.current, scribbleCanvasRef.current]) {
          if (!c) continue;
          c.width = Math.max(1, Math.floor(w * dpr));
          c.height = Math.max(1, Math.floor(h * dpr));
          c.style.width = `${w}px`;
          c.style.height = `${h}px`;
        }
        redrawScribbles();
        scheduleFrameRef.current();
      };

      syncSize();
      window.addEventListener('resize', syncSize);
      return () => window.removeEventListener('resize', syncSize);
    }, [cancelTransition, redrawScribbles]);

    // On-demand RAF render & animation loop (0 CPU when idle or in Algebraic mode)
    useEffect(() => {
      let unmounted = false;
      lastFrameTs.current = performance.now();

      const drawIncomingInto = (
        targetCanvas: HTMLCanvasElement,
        w: number,
        h: number,
        dpr: number
      ) => {
        const ctx = targetCanvas.getContext('2d');
        if (!ctx) return;
        const cur = latestRef.current;
        if (!cur.proof) return;
        const pal = getPalette(cur.theme);
        const effW =
          cur.viewportWidthFraction < 0.99 && w >= 960
            ? Math.max(420, Math.floor(w * cur.viewportWidthFraction))
            : w;
        const layout = computePanelLayout(effW, h, Boolean(cur.proof.slider));
        layoutRef.current = layout;

        handlesRef.current = [];
        regionsRef.current = [];

        ctx.save();
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, targetCanvas.width, targetCanvas.height);
        ctx.scale(dpr, dpr);
        const panX = cur.pan.x;
        const panY = cur.pan.y;
        if (Math.abs(cur.zoom - 1) > 0.001 || Math.abs(panX) > 0.5 || Math.abs(panY) > 0.5) {
          const cx = effW / 2;
          const cy = h / 2;
          ctx.translate(cx + panX, cy + panY);
          ctx.scale(cur.zoom, cur.zoom);
          ctx.translate(-cx, -cy);
        }

        cur.proof.render({
          ctx,
          pal,
          layout,
          stepIdx: cur.stepIdx,
          t: clamp(animT.current, 0, 1),
          param: cur.param,
          extra: cur.extra,
          hoverTag: cur.hoverTag,
          pointer: pointerRef.current,
          registerHandle: (hdl) => handlesRef.current.push(hdl),
          registerRegion: (reg) => regionsRef.current.push(reg),
          setParam: cur.onSetParam,
          setExtra: cur.onSetExtra,
          navigateToProof: cur.onNavigateProof,
        });

        ctx.restore();
      };

      const scheduleFrame = () => {
        if (unmounted || rafIdRef.current !== 0) return;
        const cur = latestRef.current;
        if (!cur.visibleGeometry || !cur.proof) return;
        lastFrameTs.current = performance.now();
        rafIdRef.current = requestAnimationFrame(frame);
      };

      const frame = (now: number) => {
        rafIdRef.current = 0;
        if (unmounted) return;
        const dt = Math.min(64, Math.max(0, now - lastFrameTs.current));
        lastFrameTs.current = now;

        const cur = latestRef.current;
        if (!cur.visibleGeometry || !cur.proof) {
          return;
        }
        const stepObj = cur.proof.steps[cur.stepIdx] || cur.proof.steps[0];
        const baseDur = stepObj?.duration ?? 2400;
        const effectiveDur = Math.max(400, baseDur / Math.max(0.25, cur.speed));

        // Advance step animation smoothly
        let shouldRedraw = dirtyRef.current || transStateRef.current.active;
        if (animT.current < 1) {
          // Non-playing steps still draw-in briskly so stepping feels alive
          const animDur = cur.isPlaying ? effectiveDur : Math.min(900, effectiveDur * 0.45);
          animT.current = Math.min(1, animT.current + dt / animDur);
          shouldRedraw = true;
        } else if (cur.isPlaying) {
          if (cur.stepIdx < cur.proof.steps.length - 1) {
            cur.onStepAutoAdvance();
            animT.current = 0;
            shouldRedraw = true;
          } else {
            cur.onPlaybackDone();
          }
        }

        if (cur.isPlaying) {
          const totalSteps = Math.max(1, cur.proof.steps.length);
          const overall = (cur.stepIdx + animT.current) / totalSteps;
          cur.onPlayProgress(clamp(overall, 0, 1));
        }

        const geom = geomCanvasRef.current;
        if (shouldRedraw && geom && geom.width > 0 && geom.height > 0) {
          dirtyRef.current = false;
          const w = window.innerWidth;
          const h = window.innerHeight;
          const dpr = Math.min(window.devicePixelRatio || 1, 2);

          const tr = transStateRef.current;
          if (tr.active && transOutRef.current && transCompRef.current) {
            const pRaw = (now - tr.startTime) / Math.max(1, tr.duration);
            if (pRaw >= 1) {
              tr.active = false;
              drawIncomingInto(geom, w, h, dpr);
            } else {
              const comp = transCompRef.current;
              if (comp.width !== geom.width || comp.height !== geom.height) {
                comp.width = geom.width;
                comp.height = geom.height;
              }
              drawIncomingInto(comp, w, h, dpr);

              const eased = easeOutCubic(pRaw);
              const gCtx = geom.getContext('2d');
              if (gCtx) {
                gCtx.save();
                gCtx.setTransform(1, 0, 0, 1, 0, 0);
                gCtx.clearRect(0, 0, geom.width, geom.height);
                gCtx.globalAlpha = 1 - eased;
                gCtx.drawImage(transOutRef.current, 0, 0);
                gCtx.globalAlpha = eased;
                gCtx.drawImage(comp, 0, 0);
                gCtx.restore();
              }
            }
          } else {
            drawIncomingInto(geom, w, h, dpr);
          }
        }

        // Only continue scheduling frames while animating, playing, transitioning, or still dirty
        if (
          animT.current < 1 ||
          cur.isPlaying ||
          transStateRef.current.active ||
          dirtyRef.current
        ) {
          rafIdRef.current = requestAnimationFrame(frame);
        }
      };

      scheduleFrameRef.current = scheduleFrame;
      scheduleFrame();
      return () => {
        unmounted = true;
        scheduleFrameRef.current = () => {};
        if (rafIdRef.current !== 0) {
          cancelAnimationFrame(rafIdRef.current);
          rafIdRef.current = 0;
        }
      };
    }, []);

    const toLogicalPointer = (e: React.PointerEvent<HTMLCanvasElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const sx = e.clientX - rect.left;
      const sy = e.clientY - rect.top;
      const w = window.innerWidth;
      const h = window.innerHeight;
      const effW =
        latestRef.current.viewportWidthFraction < 0.99 && w >= 960
          ? Math.max(420, Math.floor(w * latestRef.current.viewportWidthFraction))
          : w;
      return screenToCanvasPoint(
        sx,
        sy,
        effW / 2,
        h / 2,
        latestRef.current.zoom,
        latestRef.current.pan.x,
        latestRef.current.pan.y
      );
    };

    const startMiddlePan = (e: React.PointerEvent<HTMLCanvasElement>) => {
      if (!latestRef.current.visibleGeometry || !latestRef.current.onPanChange) return false;
      e.preventDefault();
      cancelTransition();
      draggingHandleRef.current = null;
      middlePanRef.current = {
        pointerId: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        startPanX: latestRef.current.pan.x,
        startPanY: latestRef.current.pan.y,
      };
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // ignore if pointer capture unavailable
      }
      setIsMiddlePanning(true);
      return true;
    };

    const moveMiddlePan = (e: React.PointerEvent<HTMLCanvasElement>): boolean => {
      const mp = middlePanRef.current;
      if (!mp || e.pointerId !== mp.pointerId) return false;
      e.preventDefault();
      const dx = e.clientX - mp.startX;
      const dy = e.clientY - mp.startY;
      const next = clampPanOffset(
        mp.startPanX + dx,
        mp.startPanY + dy,
        window.innerWidth,
        window.innerHeight
      );
      latestRef.current.onPanChange?.(next);
      return true;
    };

    const endMiddlePan = (e: React.PointerEvent<HTMLCanvasElement>): boolean => {
      const mp = middlePanRef.current;
      if (!mp || e.pointerId !== mp.pointerId) return false;
      middlePanRef.current = null;
      setIsMiddlePanning(false);
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // ignore
      }
      return true;
    };

    const suppressMiddleMouseAutoScroll = (e: React.MouseEvent<HTMLCanvasElement>) => {
      if (e.button === 1 && latestRef.current.visibleGeometry) {
        e.preventDefault();
      }
    };

    // Pointer handlers for #geometryCanvas (middle-mouse pan + two-finger pinch zoom + drag handles + clickable regions)
    const handleGeomPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
      if (e.button === 1) {
        startMiddlePan(e);
        return;
      }
      if (e.pointerType === 'touch') {
        activeTouchesRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (activeTouchesRef.current.size === 2) {
          const pts = Array.from(activeTouchesRef.current.values());
          pinchRef.current = {
            startDist: pointerDistance(pts[0], pts[1]),
            startZoom: latestRef.current.zoom,
          };
          draggingHandleRef.current = null;
          setCanvasCursor('default');
          return;
        }
      }
      if (tool !== 'drag') return;
      const { x, y } = toLogicalPointer(e);
      pointerRef.current = { x, y };

      // 1. Check draggable handles first (wider hit zone on touchscreens)
      const hitPad = (e.pointerType === 'touch' ? 18 : 8) / Math.max(0.6, latestRef.current.zoom);
      for (const h of handlesRef.current) {
        if (Math.hypot(x - h.x, y - h.y) <= h.radius + hitPad) {
          cancelTransition();
          draggingHandleRef.current = h;
          e.currentTarget.setPointerCapture(e.pointerId);
          setCanvasCursor('grabbing');
          return;
        }
      }

      // 2. Check clickable regions (CRT cells, DAG chapter nodes)
      for (let i = regionsRef.current.length - 1; i >= 0; i--) {
        const r = regionsRef.current[i];
        if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) {
          r.onClick?.();
          return;
        }
      }
    };

    const handleGeomPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
      if (moveMiddlePan(e)) return;

      if (e.pointerType === 'touch' && activeTouchesRef.current.has(e.pointerId)) {
        activeTouchesRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (pinchRef.current && activeTouchesRef.current.size >= 2) {
          const pts = Array.from(activeTouchesRef.current.values());
          const curDist = pointerDistance(pts[0], pts[1]);
          const nextZoom = computePinchZoom(
            pinchRef.current.startZoom,
            pinchRef.current.startDist,
            curDist
          );
          latestRef.current.onPinchZoom?.(nextZoom);
          return;
        }
      }

      const { x, y } = toLogicalPointer(e);
      pointerRef.current = { x, y };

      if (draggingHandleRef.current) {
        cancelTransition();
        dirtyRef.current = true;
        scheduleFrameRef.current();
        draggingHandleRef.current.onDrag(
          x,
          y,
          layoutRef.current,
          latestRef.current.onSetParam,
          latestRef.current.onSetExtra
        );
        return;
      }

      const proofId = latestRef.current.proof?.id;
      if (proofId && POINTER_HOVER_PROOFS.has(proofId)) {
        dirtyRef.current = true;
        scheduleFrameRef.current();
      }

      if (tool !== 'drag') return;

      for (const h of handlesRef.current) {
        if (Math.hypot(x - h.x, y - h.y) <= h.radius + 6) {
          setCanvasCursor('grab');
          return;
        }
      }
      for (const r of regionsRef.current) {
        if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) {
          setCanvasCursor(r.cursor || 'pointer');
          return;
        }
      }
      setCanvasCursor('default');
    };

    const handleGeomPointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
      if (endMiddlePan(e)) return;
      if (e.pointerType === 'touch') {
        activeTouchesRef.current.delete(e.pointerId);
        if (activeTouchesRef.current.size < 2) {
          pinchRef.current = null;
        }
      }
      if (draggingHandleRef.current) {
        draggingHandleRef.current = null;
        try {
          e.currentTarget.releasePointerCapture(e.pointerId);
        } catch {
          // ignore if not captured
        }
        setCanvasCursor('default');
      }
    };

    const handleGeomPointerLeave = () => {
      if (!draggingHandleRef.current && !middlePanRef.current) {
        pointerRef.current = null;
        const proofId = latestRef.current.proof?.id;
        if (proofId && POINTER_HOVER_PROOFS.has(proofId)) {
          dirtyRef.current = true;
          scheduleFrameRef.current();
        }
        setCanvasCursor('default');
      }
    };

    // Pointer handlers for #scribbleCanvas (middle-mouse pan + highlighter/pen overlay)
    const handleScribbleDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
      if (e.button === 1) {
        startMiddlePan(e);
        return;
      }
      if (tool === 'drag') return;
      const rect = e.currentTarget.getBoundingClientRect();
      const panX = latestRef.current.visibleGeometry ? latestRef.current.pan.x : 0;
      const panY = latestRef.current.visibleGeometry ? latestRef.current.pan.y : 0;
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
      const panX = latestRef.current.visibleGeometry ? latestRef.current.pan.x : 0;
      const panY = latestRef.current.visibleGeometry ? latestRef.current.pan.y : 0;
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

    return (
      <>
        <canvas
          id="geometryCanvas"
          ref={geomCanvasRef}
          style={{
            display: visibleGeometry ? 'block' : 'none',
            cursor: isMiddlePanning ? 'grabbing' : tool === 'drag' ? canvasCursor : 'crosshair',
            touchAction: 'none',
          }}
          onMouseDown={suppressMiddleMouseAutoScroll}
          onAuxClick={(e) => {
            if (e.button === 1) e.preventDefault();
          }}
          onPointerDown={handleGeomPointerDown}
          onPointerMove={handleGeomPointerMove}
          onPointerUp={handleGeomPointerUp}
          onPointerCancel={handleGeomPointerUp}
          onPointerLeave={handleGeomPointerLeave}
        />
        <canvas
          id="scribbleCanvas"
          ref={scribbleCanvasRef}
          className={!visibleGeometry || viewportWidthFraction < 0.99 ? 'scribble-over-ui' : ''}
          style={{
            pointerEvents: tool === 'drag' ? 'none' : 'auto',
            cursor: isMiddlePanning ? 'grabbing' : tool === 'drag' ? 'default' : 'crosshair',
            touchAction: 'none',
          }}
          onMouseDown={suppressMiddleMouseAutoScroll}
          onAuxClick={(e) => {
            if (e.button === 1) e.preventDefault();
          }}
          onPointerDown={handleScribbleDown}
          onPointerMove={handleScribbleMove}
          onPointerUp={handleScribbleUp}
          onPointerCancel={handleScribbleUp}
        />
      </>
    );
  }
));
