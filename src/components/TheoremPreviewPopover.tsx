import 'katex/dist/katex.min.css';
import { ArrowRight } from 'lucide-react';
import {
  forwardRef,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type FocusEvent,
} from 'react';
import type { PreviewAnchorRect } from '../context/TheoremLinkContext';
import { getContentId } from '../data/contentIdentity';
import { loadProof } from '../data/loadProof';
import type { ProofItemData, ProofSummary } from '../data/types';
import { MathText } from './MathText';

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

const VIEWPORT_PADDING = 12;
const ANCHOR_GAP = 8;
const MAX_POPOVER_WIDTH = 440;
const MAX_POPOVER_HEIGHT = 360;
const FALLBACK_POPOVER_HEIGHT = 240;
const MAX_PREVIEW_CACHE_SIZE = 200;

const RESOLVED_PREVIEW_CACHE = new Map<string, ProofItemData>();

function readCachedResolvedItem(key: string): ProofItemData | null {
  const existing = RESOLVED_PREVIEW_CACHE.get(key);
  if (!existing) return null;
  RESOLVED_PREVIEW_CACHE.delete(key);
  RESOLVED_PREVIEW_CACHE.set(key, existing);
  return existing;
}

function cacheResolvedItem(key: string, item: ProofItemData): void {
  if (RESOLVED_PREVIEW_CACHE.has(key)) {
    RESOLVED_PREVIEW_CACHE.delete(key);
  } else if (RESOLVED_PREVIEW_CACHE.size >= MAX_PREVIEW_CACHE_SIZE) {
    const oldest = RESOLVED_PREVIEW_CACHE.keys().next().value;
    if (oldest !== undefined) RESOLVED_PREVIEW_CACHE.delete(oldest);
  }
  RESOLVED_PREVIEW_CACHE.set(key, item);
}

interface PopoverCoords {
  left: number;
  top: number;
  placement: 'below' | 'above';
}

function computePopoverCoords(
  anchorRect: PreviewAnchorRect,
  measuredWidth: number,
  measuredHeight: number
): PopoverCoords {
  const vw = typeof window !== 'undefined' ? window.innerWidth : 1280;
  const vh = typeof window !== 'undefined' ? window.innerHeight : 800;

  const maxAllowedWidth = Math.max(200, vw - VIEWPORT_PADDING * 2);
  const targetWidth = Math.min(MAX_POPOVER_WIDTH, maxAllowedWidth);
  const width =
    measuredWidth > 0 ? Math.min(measuredWidth, targetWidth) : targetWidth;

  const maxAllowedHeight = Math.max(
    120,
    Math.min(MAX_POPOVER_HEIGHT, vh * 0.55)
  );
  const height =
    measuredHeight > 0
      ? Math.min(measuredHeight, maxAllowedHeight)
      : Math.min(FALLBACK_POPOVER_HEIGHT, maxAllowedHeight);

  const idealLeft = anchorRect.left + anchorRect.width / 2 - width / 2;
  const maxLeft = Math.max(VIEWPORT_PADDING, vw - width - VIEWPORT_PADDING);
  const left = Math.max(VIEWPORT_PADDING, Math.min(idealLeft, maxLeft));

  const spaceBelow = vh - anchorRect.bottom - ANCHOR_GAP - VIEWPORT_PADDING;
  const spaceAbove = anchorRect.top - ANCHOR_GAP - VIEWPORT_PADDING;

  const placement: 'below' | 'above' =
    spaceBelow < height && spaceAbove > spaceBelow ? 'above' : 'below';

  const preferredTop =
    placement === 'below'
      ? anchorRect.bottom + ANCHOR_GAP
      : anchorRect.top - ANCHOR_GAP - height;

  const maxTop = Math.max(VIEWPORT_PADDING, vh - height - VIEWPORT_PADDING);
  const top = Math.max(VIEWPORT_PADDING, Math.min(preferredTop, maxTop));

  return { left, top, placement };
}

export interface TheoremPreviewPopoverProps {
  target: ProofSummary;
  anchorRect: PreviewAnchorRect;
  mode: 'hover' | 'tap';
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
  onClose: () => void;
  onNavigate: (target: ProofSummary) => void;
}

export const TheoremPreviewPopover = forwardRef<
  HTMLDivElement,
  TheoremPreviewPopoverProps
>(function TheoremPreviewPopover(
  {
    target,
    anchorRect,
    mode,
    onMouseEnter,
    onMouseLeave,
    onClose,
    onNavigate,
  },
  forwardedRef
) {
  const localRef = useRef<HTMLDivElement | null>(null);
  const bodyRef = useRef<HTMLDivElement | null>(null);
  const targetKey = getContentId(target);
  const cachedItem = readCachedResolvedItem(targetKey);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = 0;
    }
  }, [targetKey]);

  const [fetchState, setFetchState] = useState<{
    key: string;
    item: ProofItemData | null;
    failed: boolean;
  }>(() => ({
    key: targetKey,
    item: cachedItem,
    failed: false,
  }));

  useEffect(() => {
    const existing = readCachedResolvedItem(targetKey);
    if (existing) {
      setFetchState({ key: targetKey, item: existing, failed: false });
      return;
    }

    let cancelled = false;
    loadProof(target)
      .then((result) => {
        cacheResolvedItem(targetKey, result.item);
        if (!cancelled) {
          setFetchState({ key: targetKey, item: result.item, failed: false });
        }
      })
      .catch(() => {
        if (!cancelled) {
          setFetchState({ key: targetKey, item: null, failed: true });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [target, targetKey]);

  const loaded =
    cachedItem ?? (fetchState.key === targetKey ? fetchState.item : null);
  const failed = !loaded && fetchState.key === targetKey && fetchState.failed;
  const loading = !loaded && !failed;

  const [coords, setCoords] = useState<PopoverCoords>(() =>
    computePopoverCoords(anchorRect, MAX_POPOVER_WIDTH, FALLBACK_POPOVER_HEIGHT)
  );

  useIsomorphicLayoutEffect(() => {
    const updatePosition = () => {
      const el = localRef.current;
      const rect = el?.getBoundingClientRect();
      const w = rect && rect.width > 0 ? rect.width : MAX_POPOVER_WIDTH;
      const h = rect && rect.height > 0 ? rect.height : FALLBACK_POPOVER_HEIGHT;
      setCoords(computePopoverCoords(anchorRect, w, h));
    };

    updatePosition();
    if (typeof window === 'undefined') return;
    window.addEventListener('resize', updatePosition);
    return () => {
      window.removeEventListener('resize', updatePosition);
    };
  }, [anchorRect, targetKey, loaded, failed]);

  const setContainerRef = (node: HTMLDivElement | null) => {
    localRef.current = node;
    if (typeof forwardedRef === 'function') {
      forwardedRef(node);
    } else if (forwardedRef) {
      forwardedRef.current = node;
    }
  };

  const handleBlurCapture = (event: FocusEvent<HTMLDivElement>) => {
    const nextFocused = event.relatedTarget as Node | null;
    if (!localRef.current?.contains(nextFocused)) {
      onMouseLeave?.();
    }
  };

  const keyIdea = loaded?.keyIdea?.trim();

  return (
    <div
      ref={setContainerRef}
      role="dialog"
      aria-label={`${target.badge}: ${target.title}`}
      data-testid="theorem-preview-popover"
      data-placement={coords.placement}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onFocusCapture={onMouseEnter}
      onBlurCapture={handleBlurCapture}
      onClick={(e) => e.stopPropagation()}
      style={{
        left: `${coords.left}px`,
        top: `${coords.top}px`,
        width: 'min(440px, calc(100vw - 24px))',
        maxHeight: 'min(360px, 55vh)',
        fontFamily: 'var(--font-ui)',
      }}
      className="fixed z-[70] flex flex-col overflow-hidden rounded-2xl border border-[var(--accent-border)] bg-[var(--prose-card-bg,var(--bg))] text-[var(--ink)] shadow-[0_18px_46px_rgba(15,23,42,0.2),0_4px_12px_rgba(15,23,42,0.08)] dark:shadow-[0_22px_54px_rgba(0,0,0,0.68),0_4px_14px_rgba(0,0,0,0.42)] backdrop-blur-xl select-text"
    >
      {/* Header + Title */}
      <div className="shrink-0 px-4 pt-3.5 pb-2.5 border-b border-[var(--island-border)]">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="proof-badge">{target.badge}</span>
            <span className="text-[11.5px] font-medium text-[var(--muted)] truncate">
              Ch.{target.chapter} · {target.kind}
            </span>
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            aria-label="Close preview"
            className="inline-flex items-center justify-center w-7 h-7 rounded-lg text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--btn-hover)] transition-colors cursor-pointer shrink-0 select-none focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)]"
          >
            <span aria-hidden="true" className="text-[16px] leading-none font-medium">
              ×
            </span>
          </button>
        </div>
        <h3 className="mt-1.5 text-[15px] font-bold leading-snug text-[var(--ink)]">
          {target.title}
        </h3>
      </div>

      {/* Scrollable Body */}
      <div
        ref={bodyRef}
        className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-3 text-[14px] leading-[1.65] text-[var(--ink)]"
      >
        {loading ? (
          <div
            className="space-y-2.5 py-1"
            aria-busy="true"
            aria-label="Loading theorem preview"
          >
            <div className="h-3.5 w-11/12 rounded-md bg-[var(--island-border)] animate-pulse" />
            <div className="h-3.5 w-4/5 rounded-md bg-[var(--island-border)] animate-pulse" />
          </div>
        ) : failed || !loaded ? (
          <p className="text-[13px] leading-[1.6] text-[var(--muted)]">
            Preview unavailable right now. Open the full proof to view it.
          </p>
        ) : (
          <>
            <div className="whitespace-pre-line">
              <MathText text={loaded.statement} disableLinks />
            </div>
            {keyIdea ? (
              <div className="mt-3 rounded-xl border border-[var(--island-border)] bg-[var(--chip-bg)] px-3 py-2">
                <div className="text-[10.5px] font-bold uppercase tracking-[0.07em] text-[var(--muted)] mb-1">
                  Core Idea
                </div>
                <div className="text-[13px] leading-[1.6] text-[var(--ink)] whitespace-pre-line">
                  <MathText text={keyIdea} disableLinks />
                </div>
              </div>
            ) : null}
          </>
        )}
      </div>

      {/* Footer */}
      <div className="shrink-0 flex items-center justify-between gap-3 px-4 py-2.5 border-t border-[var(--island-border)] bg-[var(--chip-bg)]/60">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onClose();
            onNavigate(target);
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12.5px] font-semibold bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent-border)] hover:bg-[var(--accent)] hover:text-[var(--bg)] hover:border-[var(--accent)] transition-colors cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)]"
        >
          <span>Open full proof</span>
          <ArrowRight size={13} aria-hidden="true" />
        </button>
        {mode === 'hover' ? (
          <span className="text-[11px] font-medium text-[var(--muted)] select-none truncate">
            Click link to jump
          </span>
        ) : null}
      </div>
    </div>
  );
});
