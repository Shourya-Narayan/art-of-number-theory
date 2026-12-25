import {
  createContext,
  Suspense,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import {
  ChunkBoundary,
  ChunkFallbackNotice,
  createRetryableLazy,
} from '../components/ChunkBoundary';
import { getContentId } from '../data/contentIdentity';
import type { ProofSummary } from '../data/types';

// Keep TheoremPreviewPopover (and its MathText -> katex import chain) outside the
// initial entry chunk so Visual-mode first paint stays KaTeX-free.
const TheoremPreviewPopover = createRetryableLazy(() =>
  import('../components/TheoremPreviewPopover').then((m) => ({
    default: m.TheoremPreviewPopover,
  }))
);

const HOVER_OPEN_DELAY_MS = 180;
const HOVER_CLOSE_DELAY_MS = 220;

export interface PreviewAnchorRect {
  top: number;
  bottom: number;
  left: number;
  width: number;
}

export interface TheoremPreviewState {
  target: ProofSummary;
  rect: PreviewAnchorRect;
  mode: 'hover' | 'tap';
}

export interface TheoremLinkContextValue {
  currentItemKey: string | null;
  currentChapter?: number;
  navigateToItem: ((item: ProofSummary) => void) | null;
  openPreview:
    | ((target: ProofSummary, anchorEl: HTMLElement, mode: 'hover' | 'tap') => void)
    | null;
  scheduleClosePreview: (() => void) | null;
  cancelClosePreview: (() => void) | null;
  closePreview: (() => void) | null;
  isPreviewOpenFor?: ((target: ProofSummary) => boolean) | null;
}

const TheoremLinkContext = createContext<TheoremLinkContextValue>({
  currentItemKey: null,
  currentChapter: undefined,
  navigateToItem: null,
  openPreview: null,
  scheduleClosePreview: null,
  cancelClosePreview: null,
  closePreview: null,
  isPreviewOpenFor: null,
});

function measureAnchorRect(anchorEl: HTMLElement): PreviewAnchorRect {
  const rect = anchorEl.getBoundingClientRect();
  return {
    top: rect.top,
    bottom: rect.bottom,
    left: rect.left,
    width: rect.width,
  };
}

interface TheoremLinkProviderProps {
  currentItem?: Pick<ProofSummary, 'chapter' | 'id'> | null;
  onNavigate: (item: ProofSummary) => void;
  children: ReactNode;
}

export function TheoremLinkProvider({
  currentItem,
  onNavigate,
  children,
}: TheoremLinkProviderProps) {
  const currentItemKey = currentItem ? getContentId(currentItem) : null;
  const currentChapter = currentItem?.chapter;

  const [activePreview, setActivePreview] = useState<TheoremPreviewState | null>(null);
  const activePreviewRef = useRef<TheoremPreviewState | null>(null);
  const activeAnchorElRef = useRef<HTMLElement | null>(null);
  const popoverRef = useRef<HTMLDivElement | null>(null);
  const openTimerRef = useRef<number | null>(null);
  const closeTimerRef = useRef<number | null>(null);

  const clearOpenTimer = useCallback(() => {
    if (openTimerRef.current !== null && typeof window !== 'undefined') {
      window.clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
  }, []);

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current !== null && typeof window !== 'undefined') {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const closePreview = useCallback(() => {
    clearOpenTimer();
    clearCloseTimer();
    activeAnchorElRef.current = null;
    activePreviewRef.current = null;
    setActivePreview(null);
  }, [clearOpenTimer, clearCloseTimer]);

  const cancelClosePreview = useCallback(() => {
    clearCloseTimer();
  }, [clearCloseTimer]);

  const scheduleClosePreview = useCallback(() => {
    clearOpenTimer();
    const current = activePreviewRef.current;
    if (!current || current.mode === 'tap') return;
    clearCloseTimer();
    if (typeof window === 'undefined') return;
    closeTimerRef.current = window.setTimeout(() => {
      closeTimerRef.current = null;
      activeAnchorElRef.current = null;
      activePreviewRef.current = null;
      setActivePreview(null);
    }, HOVER_CLOSE_DELAY_MS);
  }, [clearOpenTimer, clearCloseTimer]);

  const openPreview = useCallback(
    (target: ProofSummary, anchorEl: HTMLElement, mode: 'hover' | 'tap') => {
      if (typeof window === 'undefined') return;
      clearCloseTimer();
      clearOpenTimer();

      const targetKey = getContentId(target);
      const current = activePreviewRef.current;

      if (mode === 'tap') {
        const next: TheoremPreviewState = {
          target,
          rect: measureAnchorRect(anchorEl),
          mode: 'tap',
        };
        activeAnchorElRef.current = anchorEl;
        activePreviewRef.current = next;
        setActivePreview(next);
        return;
      }

      if (
        current &&
        getContentId(current.target) === targetKey &&
        activeAnchorElRef.current === anchorEl
      ) {
        return;
      }

      openTimerRef.current = window.setTimeout(() => {
        openTimerRef.current = null;
        if (!anchorEl.isConnected) return;
        const next: TheoremPreviewState = {
          target,
          rect: measureAnchorRect(anchorEl),
          mode: 'hover',
        };
        activeAnchorElRef.current = anchorEl;
        activePreviewRef.current = next;
        setActivePreview(next);
      }, HOVER_OPEN_DELAY_MS);
    },
    [clearCloseTimer, clearOpenTimer]
  );

  const isPreviewOpenFor = useCallback((target: ProofSummary): boolean => {
    const current = activePreviewRef.current;
    return current !== null && getContentId(current.target) === getContentId(target);
  }, []);

  useEffect(() => {
    closePreview();
  }, [currentItemKey, closePreview]);

  useEffect(() => {
    return () => {
      clearOpenTimer();
      clearCloseTimer();
    };
  }, [clearOpenTimer, clearCloseTimer]);

  useEffect(() => {
    if (!activePreview || typeof window === 'undefined') return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        closePreview();
      }
    };

    const handleScroll = (event: Event) => {
      const popoverEl = popoverRef.current;
      const targetNode = event.target instanceof Node ? event.target : null;
      if (popoverEl && targetNode && popoverEl.contains(targetNode)) {
        return;
      }
      closePreview();
    };

    const handlePointerDown = (event: PointerEvent) => {
      const targetNode = event.target instanceof Node ? event.target : null;
      if (!targetNode) return;
      if (popoverRef.current?.contains(targetNode)) return;
      if (activeAnchorElRef.current?.contains(targetNode)) return;
      closePreview();
    };

    window.addEventListener('keydown', handleKeyDown, true);
    window.addEventListener('scroll', handleScroll, { capture: true, passive: true });
    document.addEventListener('pointerdown', handlePointerDown, true);

    return () => {
      window.removeEventListener('keydown', handleKeyDown, true);
      window.removeEventListener('scroll', handleScroll, true);
      document.removeEventListener('pointerdown', handlePointerDown, true);
    };
  }, [activePreview, closePreview]);

  const handleNavigateFromPreview = useCallback(
    (item: ProofSummary) => {
      closePreview();
      onNavigate(item);
    },
    [closePreview, onNavigate]
  );

  const value = useMemo<TheoremLinkContextValue>(
    () => ({
      currentItemKey,
      currentChapter,
      navigateToItem: onNavigate,
      openPreview,
      scheduleClosePreview,
      cancelClosePreview,
      closePreview,
      isPreviewOpenFor,
    }),
    [
      currentItemKey,
      currentChapter,
      onNavigate,
      openPreview,
      scheduleClosePreview,
      cancelClosePreview,
      closePreview,
      isPreviewOpenFor,
    ]
  );

  return (
    <TheoremLinkContext.Provider value={value}>
      {children}
      {typeof window !== 'undefined' && activePreview ? (
        <ChunkBoundary
          onReset={() => TheoremPreviewPopover.reset()}
          fallback={({ error, isChunkError, isOffline, retry }) => (
            <div
              ref={popoverRef}
              role="dialog"
              aria-label="Theorem preview unavailable"
              onMouseEnter={cancelClosePreview}
              onMouseLeave={scheduleClosePreview}
              onClick={(e) => e.stopPropagation()}
              style={{
                left: `${Math.max(12, Math.min(activePreview.rect.left, window.innerWidth - 332))}px`,
                top: `${Math.max(12, Math.min(activePreview.rect.bottom + 8, window.innerHeight - 180))}px`,
                width: 'min(320px, calc(100vw - 24px))',
                fontFamily: 'var(--font-ui)',
              }}
              className="fixed z-[70] rounded-2xl border border-[var(--island-border)] bg-[var(--prose-card-bg,var(--bg))] p-3.5 shadow-xl backdrop-blur-xl"
            >
              <ChunkFallbackNotice
                feature="Theorem preview"
                error={error}
                isChunkError={isChunkError}
                isOffline={isOffline}
                onRetry={retry}
                onClose={closePreview}
              />
            </div>
          )}
        >
          <Suspense fallback={null}>
            <TheoremPreviewPopover
              ref={popoverRef}
              target={activePreview.target}
              anchorRect={activePreview.rect}
              mode={activePreview.mode}
              onMouseEnter={cancelClosePreview}
              onMouseLeave={scheduleClosePreview}
              onClose={closePreview}
              onNavigate={handleNavigateFromPreview}
            />
          </Suspense>
        </ChunkBoundary>
      ) : null}
    </TheoremLinkContext.Provider>
  );
}

export function useTheoremLink(): TheoremLinkContextValue {
  return useContext(TheoremLinkContext);
}
