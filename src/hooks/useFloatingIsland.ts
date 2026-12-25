import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import {
  clampIslandPosition,
  clampToolbarOpacity,
  getFloatingIslandMeta,
  resolveIslandSideOrientation,
  type FloatingIslandConfig,
  type FloatingIslandId,
  type IslandOrientation,
  type IslandToneId,
} from '../engine/personalization';

export interface FloatingIslandController {
  movableToolbar: boolean;
  globalOpacity: number;
  islands: Partial<Record<FloatingIslandId, FloatingIslandConfig>>;
  previewIslandId: FloatingIslandId | 'all' | null;
  onAutoActivateMovable: () => void;
  onCommitPosition: (
    id: FloatingIslandId,
    pos: { x: number; y: number; orientation: IslandOrientation }
  ) => void;
  onOpenContextMenu: (id: FloatingIslandId, clientX: number, clientY: number) => void;
  onSnapSideChange: (side: 'left' | 'right' | null) => void;
}

const HOLD_ACTIVATE_MS = 260;
const DRAG_THRESHOLD_PX = 4;
const HOLD_CANCEL_MOVE_PX = 8;

const INTERACTIVE_SELECTOR = [
  'button',
  'input',
  'a',
  'select',
  'textarea',
  'label',
  '[role="button"]',
  '[role="slider"]',
  '[role="radio"]',
  '[role="tab"]',
  '[role="switch"]',
  '.f-chip',
  '#historyTrailMenu',
  '#mobileToolsMenu',
].join(', ');

export function isInteractiveIslandTarget(target: EventTarget | null): boolean {
  if (!target || !(target instanceof Element)) return false;
  return Boolean(target.closest(INTERACTIVE_SELECTOR));
}

export function useFloatingIsland<T extends HTMLElement = HTMLDivElement>(
  id: FloatingIslandId,
  controller: FloatingIslandController
) {
  const ref = useRef<T | null>(null);
  const meta = getFloatingIslandMeta(id);
  const cfg = controller.islands[id];
  const [dragPos, setDragPos] = useState<{ x: number; y: number } | null>(null);
  const [isHoldArming, setIsHoldArming] = useState(false);
  const [viewport, setViewport] = useState(() => ({
    w: typeof window !== 'undefined' ? window.innerWidth : 1280,
    h: typeof window !== 'undefined' ? window.innerHeight : 800,
  }));
  const [measuredSize, setMeasuredSize] = useState<{ w: number; h: number }>({ w: 0, h: 0 });

  // Keep latest controller in ref so active pointer listeners always read fresh values
  const ctrlRef = useRef(controller);
  ctrlRef.current = controller;
  const activeDragCleanupRef = useRef<(() => void) | null>(null);

  const hasSavedPosition = typeof cfg?.x === 'number' && typeof cfg?.y === 'number';
  const orientation: IslandOrientation =
    meta.canRotateVertical && cfg?.orientation === 'vertical' ? 'vertical' : 'horizontal';
  const isCustomPositioned = dragPos !== null || hasSavedPosition;

  useEffect(() => {
    if (!isCustomPositioned) return;
    const onResize = () => {
      setViewport({ w: window.innerWidth, h: window.innerHeight });
    };
    onResize();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [isCustomPositioned]);

  useEffect(() => {
    return () => {
      activeDragCleanupRef.current?.();
      activeDragCleanupRef.current = null;
    };
  }, []);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || !isCustomPositioned) return;
    const w = el.offsetWidth;
    const h = el.offsetHeight;
    setMeasuredSize((prev) => (prev.w === w && prev.h === h ? prev : { w, h }));
  }, [isCustomPositioned, orientation, viewport.w, viewport.h]);

  const onPointerDown = useCallback(
    (e: ReactPointerEvent<T>) => {
      // Only primary mouse button (0) or touch/pen
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      if (isInteractiveIslandTarget(e.target)) return;

      const el = ref.current;
      if (!el) return;

      const startClientX = e.clientX;
      const startClientY = e.clientY;
      const rect = el.getBoundingClientRect();
      const offsetX = startClientX - rect.left;
      const offsetY = startClientY - rect.top;
      const pointerId = e.pointerId;

      let dragging = false;
      let lastPos = { x: Math.round(rect.left), y: Math.round(rect.top) };
      let holdTimer: number | null = null;

      const beginDrag = () => {
        dragging = true;
        setIsHoldArming(false);
        setDragPos(lastPos);
        const sideRes = resolveIslandSideOrientation(
          lastPos.x,
          lastPos.y,
          rect.width,
          window.innerWidth,
          meta.canRotateVertical
        );
        ctrlRef.current.onSnapSideChange(sideRes.side);
      };

      const cleanup = () => {
        if (holdTimer !== null) {
          window.clearTimeout(holdTimer);
          holdTimer = null;
        }
        setIsHoldArming(false);
        window.removeEventListener('pointermove', handleMove);
        window.removeEventListener('pointerup', handleEnd);
        window.removeEventListener('pointercancel', handleCancel);
      };

      const handleMove = (ev: PointerEvent) => {
        if (ev.pointerId !== pointerId) return;
        const dx = ev.clientX - startClientX;
        const dy = ev.clientY - startClientY;

        if (!dragging) {
          if (ctrlRef.current.movableToolbar) {
            if (Math.hypot(dx, dy) >= DRAG_THRESHOLD_PX) {
              beginDrag();
            } else {
              return;
            }
          } else {
            // Still waiting for press-and-hold timer; cancel if pointer moved away
            if (Math.hypot(dx, dy) > HOLD_CANCEL_MOVE_PX) {
              cleanup();
            }
            return;
          }
        }

        ev.preventDefault();
        const next = clampIslandPosition(
          ev.clientX - offsetX,
          ev.clientY - offsetY,
          rect.width,
          rect.height,
          window.innerWidth,
          window.innerHeight
        );
        lastPos = next;
        setDragPos(next);

        const sideRes = resolveIslandSideOrientation(
          next.x,
          next.y,
          rect.width,
          window.innerWidth,
          meta.canRotateVertical
        );
        ctrlRef.current.onSnapSideChange(sideRes.side);
      };

      const handleEnd = (ev: PointerEvent) => {
        if (ev.pointerId !== pointerId) return;
        cleanup();
        activeDragCleanupRef.current = null;
        if (!dragging) return;

        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const sideRes = resolveIslandSideOrientation(
          lastPos.x,
          lastPos.y,
          rect.width,
          vw,
          meta.canRotateVertical
        );
        let finalX = lastPos.x;
        let finalY = lastPos.y;
        const finalOrientation = sideRes.orientation;

        if (finalOrientation === 'vertical') {
          const verticalWidth = 54;
          finalX = sideRes.side === 'left' ? 12 : Math.max(8, vw - verticalWidth - 12);
          const clamped = clampIslandPosition(
            finalX,
            lastPos.y,
            verticalWidth,
            Math.min(Math.max(rect.width, rect.height), vh - 24),
            vw,
            vh
          );
          finalX = clamped.x;
          finalY = clamped.y;
        } else {
          const clamped = clampIslandPosition(
            lastPos.x,
            lastPos.y,
            rect.width,
            rect.height,
            vw,
            vh
          );
          finalX = clamped.x;
          finalY = clamped.y;
        }

        setDragPos(null);
        ctrlRef.current.onSnapSideChange(null);
        ctrlRef.current.onCommitPosition(id, {
          x: finalX,
          y: finalY,
          orientation: finalOrientation,
        });
      };

      const handleCancel = (ev: PointerEvent) => {
        if (ev.pointerId !== pointerId) return;
        cleanup();
        activeDragCleanupRef.current = null;
        if (dragging) {
          setDragPos(null);
          ctrlRef.current.onSnapSideChange(null);
        }
      };

      activeDragCleanupRef.current?.();
      activeDragCleanupRef.current = () => {
        cleanup();
        ctrlRef.current.onSnapSideChange(null);
      };

      window.addEventListener('pointermove', handleMove, { passive: false });
      window.addEventListener('pointerup', handleEnd);
      window.addEventListener('pointercancel', handleCancel);

      if (!ctrlRef.current.movableToolbar) {
        setIsHoldArming(true);
        holdTimer = window.setTimeout(() => {
          holdTimer = null;
          ctrlRef.current.onAutoActivateMovable();
          beginDrag();
        }, HOLD_ACTIVATE_MS);
      }
    },
    [id, meta.canRotateVertical]
  );

  const onContextMenu = useCallback(
    (e: ReactMouseEvent<T>) => {
      e.preventDefault();
      e.stopPropagation();
      ctrlRef.current.onOpenContextMenu(id, e.clientX, e.clientY);
    },
    [id]
  );

  const effectiveOpacity =
    typeof cfg?.opacity === 'number'
      ? clampToolbarOpacity(cfg.opacity)
      : clampToolbarOpacity(controller.globalOpacity);
  const tone: IslandToneId = cfg?.tone ?? 'default';
  const isPreviewing =
    controller.previewIslandId === 'all' || controller.previewIslandId === id;

  const style: CSSProperties = {
    ['--island-opacity' as string]: String(effectiveOpacity),
  };

  if (dragPos) {
    style.position = 'fixed';
    style.left = `${dragPos.x}px`;
    style.top = `${dragPos.y}px`;
    style.right = 'auto';
    style.bottom = 'auto';
    style.transform = 'none';
    style.margin = 0;
    style.zIndex = 66;
  } else if (hasSavedPosition && typeof cfg?.x === 'number' && typeof cfg?.y === 'number') {
    const clamped = clampIslandPosition(
      cfg.x,
      cfg.y,
      measuredSize.w,
      measuredSize.h,
      viewport.w,
      viewport.h
    );
    style.position = 'fixed';
    style.left = `${clamped.x}px`;
    style.top = `${clamped.y}px`;
    style.right = 'auto';
    style.bottom = 'auto';
    style.transform = 'none';
    style.margin = 0;
  }

  const classNames = [
    'floating-island',
    isCustomPositioned ? 'is-custom-positioned' : '',
    orientation === 'vertical' ? 'island-vertical' : '',
    dragPos !== null ? 'island-dragging' : '',
    isHoldArming ? 'island-hold-arming' : '',
    isPreviewing ? 'island-style-preview' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return {
    ref,
    style,
    className: classNames,
    orientation,
    isCustomPositioned,
    isDragging: dragPos !== null,
    props: {
      ref,
      style,
      onPointerDown,
      onContextMenu,
      'data-island-id': id,
      'data-island-tone': tone,
      'data-orientation': orientation,
    },
  };
}
