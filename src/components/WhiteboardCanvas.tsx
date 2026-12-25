import {
  forwardRef,
  memo,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
} from 'react';
import { clamp, computePanelLayout, easeOutCubic } from '../engine/math/core';
import type { HoverTagStore } from '../engine/hoverTagStore';
import { getPalette } from '../engine/roughEngine';
import { useCanvasViewportGestures } from '../hooks/useCanvasViewportGestures';
import { useScribbleInk } from '../hooks/useScribbleInk';
import type { InkColor, ProofModule, ThemeMode, ToolMode } from '../types/proof';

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
  inkOwnerUid?: string;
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
  hoverTag?: string | null;
  hoverTagStore?: HoverTagStore;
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

export const WhiteboardCanvas = memo(forwardRef<WhiteboardCanvasHandle, WhiteboardCanvasProps>(
  function WhiteboardCanvas(
    {
      proof,
      activeItemId,
      activeItemKey,
      inkOwnerUid,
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
      hoverTag = null,
      hoverTagStore,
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

    // Animation timing refs
    const animT = useRef<number>(0);
    const dirtyRef = useRef<boolean>(true);
    const lastFrameTs = useRef<number>(0);
    const rafIdRef = useRef<number>(0);
    const scheduleFrameRef = useRef<() => void>(() => {});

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
      reducedMotion,
      hoverTag: hoverTagStore ? hoverTagStore.get() : hoverTag,
      onStepAutoAdvance,
      onPlaybackDone,
      onPlayProgress,
      onSetParam,
      onSetExtra,
      onNavigateProof,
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
      reducedMotion,
      hoverTag: hoverTagStore ? hoverTagStore.get() : hoverTag,
      onStepAutoAdvance,
      onPlaybackDone,
      onPlayProgress,
      onSetParam,
      onSetExtra,
      onNavigateProof,
    };

    const cancelTransition = useCallback(() => {
      transStateRef.current.active = false;
    }, []);

    const markDirtyAndSchedule = useCallback(() => {
      dirtyRef.current = true;
      scheduleFrameRef.current();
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
      if (out.width !== geom.width || out.height !== geom.height) {
        out.width = geom.width;
        out.height = geom.height;
      }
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

    const gestures = useCanvasViewportGestures({
      snapshot: {
        proof,
        visibleGeometry,
        viewportWidthFraction,
        zoom,
        pan,
        hoverTagStore,
        onSetParam,
        onSetExtra,
        onPinchZoom,
        onPanChange,
      },
      tool,
      cancelTransition,
      markDirtyAndSchedule,
    });

    const ink = useScribbleInk({
      scribbleCanvasRef,
      activeItemId,
      activeItemKey,
      inkOwnerUid,
      persistInk,
      visibleGeometry,
      pan,
      theme,
      tool,
      inkColor,
      penWidthPx,
      onScribbleCountChange,
      moveMiddlePan: gestures.moveMiddlePan,
      endMiddlePan: gestures.endMiddlePan,
      startMiddlePan: gestures.startMiddlePan,
    });

    useImperativeHandle(
      ref,
      () => ({
        snapshotForTransition,
        cancelTransition,
        undoScribble: ink.undoScribble,
        clearScribbles: ink.clearScribbles,
      }),
      [snapshotForTransition, cancelTransition, ink.undoScribble, ink.clearScribbles]
    );

    // Reset step animation t on step/proof/replay change
    useEffect(() => {
      animT.current = 0;
      markDirtyAndSchedule();
    }, [proof?.id, stepIdx, replayNonce, markDirtyAndSchedule]);

    // Mark canvas dirty when visual props change
    useEffect(() => {
      markDirtyAndSchedule();
    }, [proof, visibleGeometry, viewportWidthFraction, zoom, pan.x, pan.y, stepIdx, param, extra, theme, hoverTag, fontKey, isPlaying, markDirtyAndSchedule]);

    // Subscribe directly to hoverTagStore so pointer hovers repaint canvas without React re-renders
    useEffect(() => {
      if (!hoverTagStore) return;
      latestRef.current.hoverTag = hoverTagStore.get();
      return hoverTagStore.subscribe((nextTag) => {
        latestRef.current.hoverTag = nextTag;
        markDirtyAndSchedule();
      });
    }, [hoverTagStore, markDirtyAndSchedule]);

    // Cancel cross-fade immediately on theme toggle & redraw geometry
    useEffect(() => {
      cancelTransition();
      markDirtyAndSchedule();
    }, [theme, cancelTransition, markDirtyAndSchedule]);

    // Sync canvas DPR sizing, proportionally rescale strokes, and cancel transition on resize
    const { rescaleStrokesForViewport, redrawScribbles } = ink;
    useEffect(() => {
      const syncSize = () => {
        const w = Math.max(1, window.innerWidth);
        const h = Math.max(1, window.innerHeight);
        rescaleStrokesForViewport(w, h);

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
    }, [cancelTransition, rescaleStrokesForViewport, redrawScribbles]);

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
        gestures.layoutRef.current = layout;

        gestures.handlesRef.current = [];
        gestures.regionsRef.current = [];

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
          pointer: gestures.pointerRef.current,
          registerHandle: (hdl) => gestures.handlesRef.current.push(hdl),
          registerRegion: (reg) => gestures.regionsRef.current.push(reg),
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

        let shouldRedraw = dirtyRef.current || transStateRef.current.active;
        if (animT.current < 1) {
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
      dirtyRef.current = true;
      scheduleFrame();

      return () => {
        unmounted = true;
        scheduleFrameRef.current = () => {};
        if (rafIdRef.current !== 0) {
          cancelAnimationFrame(rafIdRef.current);
          rafIdRef.current = 0;
        }
      };
    }, [gestures.layoutRef, gestures.handlesRef, gestures.regionsRef, gestures.pointerRef]);

    const activeStepLabel = proof?.steps[stepIdx]?.label ?? '';
    const canvasAriaLabel = proof
      ? `Interactive visual proof ${proof.badge}: ${proof.title}, step ${Math.min(stepIdx + 1, Math.max(1, proof.steps.length))} of ${Math.max(1, proof.steps.length)}${activeStepLabel ? `, ${activeStepLabel}` : ''}`
      : 'Interactive visual proof canvas';

    return (
      <>
        <canvas
          id="geometryCanvas"
          ref={geomCanvasRef}
          role="img"
          aria-label={canvasAriaLabel}
          style={{
            display: visibleGeometry ? 'block' : 'none',
            cursor: gestures.isMiddlePanning
              ? 'grabbing'
              : tool === 'drag'
                ? gestures.canvasCursor
                : 'crosshair',
            touchAction: 'none',
          }}
          onMouseDown={gestures.suppressMiddleMouseAutoScroll}
          onAuxClick={(e) => {
            if (e.button === 1) e.preventDefault();
          }}
          onPointerDown={gestures.handleGeomPointerDown}
          onPointerMove={gestures.handleGeomPointerMove}
          onPointerUp={gestures.handleGeomPointerUp}
          onPointerCancel={gestures.handleGeomPointerUp}
          onPointerLeave={gestures.handleGeomPointerLeave}
        />
        <canvas
          id="scribbleCanvas"
          ref={scribbleCanvasRef}
          aria-hidden="true"
          className={!visibleGeometry || viewportWidthFraction < 0.99 ? 'scribble-over-ui' : ''}
          style={{
            pointerEvents: tool === 'drag' ? 'none' : 'auto',
            cursor: gestures.isMiddlePanning ? 'grabbing' : tool === 'drag' ? 'default' : 'crosshair',
            touchAction: 'none',
          }}
          onMouseDown={gestures.suppressMiddleMouseAutoScroll}
          onAuxClick={(e) => {
            if (e.button === 1) e.preventDefault();
          }}
          onPointerDown={ink.handleScribbleDown}
          onPointerMove={ink.handleScribbleMove}
          onPointerUp={ink.handleScribbleUp}
          onPointerCancel={ink.handleScribbleUp}
        />
      </>
    );
  }
));
