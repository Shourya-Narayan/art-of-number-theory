import { useCallback, useEffect, useRef, useState } from 'react';
import { findHitRegion } from '../engine/canvasUi';
import type { HoverTagStore } from '../engine/hoverTagStore';
import { computePanelLayout } from '../engine/math/core';
import { computePinchZoom, pointerDistance } from '../engine/touchGestures';
import { clampPanOffset, screenToCanvasPoint } from '../engine/zoomControl';
import type { DragHandleHit, InteractiveHitRegion, PanelLayout, ProofModule, ToolMode } from '../types/proof';

interface GestureStateSnapshot {
  proof: ProofModule | null;
  visibleGeometry: boolean;
  viewportWidthFraction: number;
  zoom: number;
  pan: { x: number; y: number };
  hoverTagStore?: HoverTagStore;
  onSetParam: (v: number) => void;
  onSetExtra: (k: string, v: number) => void;
  onPinchZoom?: (nextZoom: number) => void;
  onPanChange?: (nextPan: { x: number; y: number }) => void;
}

interface UseCanvasViewportGesturesOptions {
  snapshot: GestureStateSnapshot;
  tool: ToolMode;
  cancelTransition: () => void;
  markDirtyAndSchedule: () => void;
}

/** Handles middle-mouse panning, pinch zoom, draggable canvas handles, and click/hover hit regions. */
export function useCanvasViewportGestures({
  snapshot,
  tool,
  cancelTransition,
  markDirtyAndSchedule,
}: UseCanvasViewportGesturesOptions) {
  const handlesRef = useRef<DragHandleHit[]>([]);
  const regionsRef = useRef<InteractiveHitRegion[]>([]);
  const layoutRef = useRef<PanelLayout>(computePanelLayout(1440, 900, Boolean(snapshot.proof?.slider)));
  const draggingHandleRef = useRef<DragHandleHit | null>(null);
  const pointerRef = useRef<{ x: number; y: number } | null>(null);
  const canvasHoverTagRef = useRef<string | null>(null);
  const activeTouchesRef = useRef<Map<number, { x: number; y: number }>>(new Map());
  const pinchRef = useRef<{ startDist: number; startZoom: number } | null>(null);
  const middlePanRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    startPanX: number;
    startPanY: number;
  } | null>(null);

  const [canvasCursor, setCanvasCursor] = useState<string>('default');
  const [isMiddlePanning, setIsMiddlePanning] = useState<boolean>(false);

  const snapRef = useRef(snapshot);
  snapRef.current = snapshot;

  const setCanvasHoverTag = useCallback((nextTag: string | null) => {
    const prev = canvasHoverTagRef.current;
    if (prev === nextTag) return;
    canvasHoverTagRef.current = nextTag;
    const store = snapRef.current.hoverTagStore;
    if (!store) return;
    if (nextTag === null) {
      if (store.get() === prev) store.set(null);
    } else {
      store.set(nextTag);
    }
  }, []);

  useEffect(() => {
    return () => setCanvasHoverTag(null);
  }, [snapshot.proof?.id, tool, setCanvasHoverTag]);

  const toLogicalPointer = useCallback((e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const sx = e.clientX - rect.left;
    const sy = e.clientY - rect.top;
    const w = window.innerWidth;
    const h = window.innerHeight;
    const s = snapRef.current;
    const effW =
      s.viewportWidthFraction < 0.99 && w >= 960
        ? Math.max(420, Math.floor(w * s.viewportWidthFraction))
        : w;
    return screenToCanvasPoint(sx, sy, effW / 2, h / 2, s.zoom, s.pan.x, s.pan.y);
  }, []);

  const startMiddlePan = useCallback(
    (e: React.PointerEvent<HTMLCanvasElement>) => {
      const s = snapRef.current;
      if (!s.visibleGeometry || !s.onPanChange) return false;
      e.preventDefault();
      cancelTransition();
      draggingHandleRef.current = null;
      middlePanRef.current = {
        pointerId: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        startPanX: s.pan.x,
        startPanY: s.pan.y,
      };
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // ignore if pointer capture unavailable
      }
      setIsMiddlePanning(true);
      return true;
    },
    [cancelTransition]
  );

  const moveMiddlePan = useCallback((e: React.PointerEvent<HTMLCanvasElement>): boolean => {
    const mp = middlePanRef.current;
    if (!mp || e.pointerId !== mp.pointerId) return false;
    e.preventDefault();
    const dx = e.clientX - mp.startX;
    const dy = e.clientY - mp.startY;
    const next = clampPanOffset(mp.startPanX + dx, mp.startPanY + dy, window.innerWidth, window.innerHeight);
    snapRef.current.onPanChange?.(next);
    return true;
  }, []);

  const endMiddlePan = useCallback((e: React.PointerEvent<HTMLCanvasElement>): boolean => {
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
  }, []);

  const suppressMiddleMouseAutoScroll = useCallback((e: React.MouseEvent<HTMLCanvasElement>) => {
    if (e.button === 1 && snapRef.current.visibleGeometry) {
      e.preventDefault();
    }
  }, []);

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
          startZoom: snapRef.current.zoom,
        };
        draggingHandleRef.current = null;
        setCanvasCursor('default');
        return;
      }
    }
    if (tool !== 'drag') return;
    const { x, y } = toLogicalPointer(e);
    pointerRef.current = { x, y };

    // 1. Draggable handles take precedence (wider touch pad)
    const hitPad = (e.pointerType === 'touch' ? 18 : 8) / Math.max(0.6, snapRef.current.zoom);
    for (const h of handlesRef.current) {
      if (Math.hypot(x - h.x, y - h.y) <= h.radius + hitPad) {
        cancelTransition();
        draggingHandleRef.current = h;
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch {
          // ignore if pointer capture unavailable
        }
        setCanvasCursor('grabbing');
        return;
      }
    }

    // 2. Clickable rect / circle regions
    const hit = findHitRegion(regionsRef.current, x, y, { clickableOnly: true });
    if (hit) {
      hit.onClick?.();
      return;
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
        snapRef.current.onPinchZoom?.(nextZoom);
        return;
      }
    }

    const { x, y } = toLogicalPointer(e);
    pointerRef.current = { x, y };

    if (draggingHandleRef.current) {
      cancelTransition();
      markDirtyAndSchedule();
      draggingHandleRef.current.onDrag(
        x,
        y,
        layoutRef.current,
        snapRef.current.onSetParam,
        snapRef.current.onSetExtra
      );
      return;
    }

    if (snapRef.current.proof?.usesPointerHover) {
      markDirtyAndSchedule();
    }

    if (tool !== 'drag') {
      setCanvasHoverTag(null);
      return;
    }

    for (const h of handlesRef.current) {
      if (Math.hypot(x - h.x, y - h.y) <= h.radius + 6) {
        setCanvasHoverTag(null);
        setCanvasCursor('grab');
        return;
      }
    }
    const hit = findHitRegion(regionsRef.current, x, y);
    if (hit) {
      setCanvasHoverTag(hit.hoverTag ?? null);
      setCanvasCursor(hit.cursor || 'pointer');
      return;
    }
    setCanvasHoverTag(null);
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
      setCanvasHoverTag(null);
      if (snapRef.current.proof?.usesPointerHover) {
        markDirtyAndSchedule();
      }
      setCanvasCursor('default');
    }
  };

  return {
    handlesRef,
    regionsRef,
    layoutRef,
    pointerRef,
    canvasCursor,
    isMiddlePanning,
    startMiddlePan,
    moveMiddlePan,
    endMiddlePan,
    suppressMiddleMouseAutoScroll,
    handleGeomPointerDown,
    handleGeomPointerMove,
    handleGeomPointerUp,
    handleGeomPointerLeave,
  };
}
