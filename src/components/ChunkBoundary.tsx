import { AlertTriangle, X } from 'lucide-react';
import {
  Component,
  createElement,
  lazy,
  type ComponentProps,
  type ComponentType,
  type ErrorInfo,
  type LazyExoticComponent,
  type ReactNode,
} from 'react';
import { isChunkLoadError } from '../lib/chunkRecovery';

// Matches @types/react's own `React.lazy<T extends ComponentType<any>>` constraint.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export interface RetryableLazyComponent<T extends ComponentType<any>> {
  (props: ComponentProps<T>): ReactNode;
  reset: () => void;
}

/**
 * Wraps React.lazy so a local ChunkBoundary can clear a rejected lazy payload on retry
 * or reopen instead of staying permanently rejected.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function createRetryableLazy<T extends ComponentType<any>>(
  loader: () => Promise<{ default: T }>
): RetryableLazyComponent<T> {
  let LazyImpl: LazyExoticComponent<T> = lazy(loader);

  function RetryableLazy(props: ComponentProps<T>) {
    return createElement(LazyImpl as ComponentType<ComponentProps<T>>, props);
  }

  RetryableLazy.reset = () => {
    LazyImpl = lazy(loader);
  };

  return RetryableLazy;
}

export interface ChunkBoundaryFallbackProps {
  error: Error;
  isChunkError: boolean;
  isOffline: boolean;
  retry: () => void;
}

export interface ChunkBoundaryProps {
  children: ReactNode;
  fallback: ReactNode | ((props: ChunkBoundaryFallbackProps) => ReactNode);
  onReset?: () => void;
  onError?: (error: Error, info: ErrorInfo) => void;
}

interface ChunkBoundaryState {
  error: Error | null;
}

/**
 * Lightweight local error boundary protecting optional lazy overlays and accessories so
 * an unavailable chunk never brings down the main proof reader.
 */
export class ChunkBoundary extends Component<ChunkBoundaryProps, ChunkBoundaryState> {
  state: ChunkBoundaryState = { error: null };

  static getDerivedStateFromError(error: unknown): ChunkBoundaryState {
    const normalized =
      error instanceof Error ? error : new Error(String(error ?? 'Failed to load module.'));
    return { error: normalized };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    this.props.onError?.(error, info);
  }

  componentWillUnmount() {
    if (this.state.error) {
      this.props.onReset?.();
    }
  }

  private handleRetry = () => {
    this.props.onReset?.();
    this.setState({ error: null });
  };

  render() {
    if (this.state.error) {
      const { fallback } = this.props;
      if (typeof fallback === 'function') {
        const isOffline = typeof navigator !== 'undefined' && navigator.onLine === false;
        return fallback({
          error: this.state.error,
          isChunkError: isChunkLoadError(this.state.error),
          isOffline,
          retry: this.handleRetry,
        });
      }
      return fallback;
    }
    return this.props.children;
  }
}

export interface ChunkFallbackNoticeProps {
  feature: string;
  error: Error;
  isChunkError: boolean;
  isOffline: boolean;
  onRetry: () => void;
  onClose?: () => void;
}

/** Shared compact fallback notice rendered inside failed lazy overlays and popovers. */
export function ChunkFallbackNotice({
  feature,
  error,
  isChunkError,
  isOffline,
  onRetry,
  onClose,
}: ChunkFallbackNoticeProps) {
  const title = isChunkError
    ? isOffline
      ? `${feature} unavailable offline`
      : `Could not load ${feature}`
    : `${feature} could not open`;
  const description = isChunkError
    ? isOffline
      ? 'This panel is not cached offline yet. Your active proof remains open; reconnect and try again.'
      : 'This module failed to load. Your active proof remains open; try again or check your connection.'
    : error.message || 'An unexpected error occurred in this panel.';

  return (
    <div className="flex flex-col gap-2.5 text-[var(--ink)]" role="alert">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <AlertTriangle size={15} className="shrink-0 text-[var(--gold)]" aria-hidden="true" />
          <h3 className="text-sm font-bold leading-tight">{title}</h3>
        </div>
        {onClose && (
          <button
            type="button"
            className="tool-btn icon-only h-7 w-7 shrink-0"
            onClick={onClose}
            aria-label={`Close ${feature}`}
            title="Close"
          >
            <X size={14} />
          </button>
        )}
      </div>
      <p className="text-xs text-[var(--muted)] break-words leading-relaxed">{description}</p>
      <div className="flex items-center gap-2 pt-0.5">
        <button type="button" className="tool-btn active" onClick={onRetry}>
          Try again
        </button>
        {onClose && (
          <button type="button" className="tool-btn" onClick={onClose}>
            Close
          </button>
        )}
      </div>
    </div>
  );
}
