import { Component, type ErrorInfo, type ReactNode } from 'react';
import { DEFAULT_INITIAL_ITEM } from '../data/catalogIndex';
import { formatHash } from '../engine/math/routing';
import { isChunkLoadError, recoverFromChunkError } from '../lib/chunkRecovery';
import { isFallbackUnavailableError } from '../lib/initialProofRecovery';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
  isChunkError: boolean;
  fallbackUnavailable: boolean;
}

export class ErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = {
    hasError: false,
    message: '',
    isChunkError: false,
    fallbackUnavailable: false,
  };

  static getDerivedStateFromError(error: unknown): ErrorBoundaryState {
    const normalized =
      error instanceof Error ? error : new Error(String(error ?? 'An unexpected error occurred.'));
    return {
      hasError: true,
      message: normalized.message || 'An unexpected error occurred.',
      isChunkError: isChunkLoadError(error),
      fallbackUnavailable: isFallbackUnavailableError(error),
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application ErrorBoundary caught:', error, info.componentStack);
    if (isChunkLoadError(error) && !isFallbackUnavailableError(error)) {
      void recoverFromChunkError(false);
    }
  }

  private handleRetry = () => {
    this.setState({
      hasError: false,
      message: '',
      isChunkError: false,
      fallbackUnavailable: false,
    });
  };

  private handleOpenDefaultChapter = () => {
    const fallbackHash = formatHash(DEFAULT_INITIAL_ITEM.chapter, DEFAULT_INITIAL_ITEM.id);
    if (typeof window !== 'undefined' && window.history?.replaceState) {
      window.history.replaceState(null, '', fallbackHash);
    }
    this.handleRetry();
  };

  render() {
    if (this.state.hasError) {
      const isOffline = typeof navigator !== 'undefined' && navigator.onLine === false;
      const fallbackHash = formatHash(DEFAULT_INITIAL_ITEM.chapter, DEFAULT_INITIAL_ITEM.id);
      const canOpenDefault =
        this.state.isChunkError &&
        !this.state.fallbackUnavailable &&
        typeof window !== 'undefined' &&
        window.location?.hash !== fallbackHash;

      const heading = this.state.isChunkError
        ? isOffline
          ? 'Proof unavailable offline'
          : 'Unable to load proof module'
        : 'Something went wrong';

      const summary = this.state.isChunkError
        ? isOffline
          ? 'This proof module is not cached for offline reading yet. Connect to the internet to download it, or try again once cached.'
          : 'A required proof or app update module failed to load. Check your connection and try again, or reload the whiteboard.'
        : this.state.message;

      return (
        <div
          className="flex min-h-screen items-center justify-center p-6"
          style={{ background: 'var(--bg)', color: 'var(--ink)' }}
        >
          <div className="island max-w-md p-6 flex flex-col gap-3" role="alert">
            <h2 className="text-lg font-bold">{heading}</h2>
            <p className="text-xs text-[var(--muted)] break-words leading-relaxed">{summary}</p>
            {this.state.isChunkError && this.state.message && (
              <p className="text-[11px] text-[var(--muted)]/80 break-words leading-relaxed">
                {this.state.message}
              </p>
            )}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {canOpenDefault && (
                <button
                  type="button"
                  className="tool-btn active"
                  onClick={this.handleOpenDefaultChapter}
                >
                  Open Chapter 1
                </button>
              )}
              {this.state.isChunkError && (
                <button
                  type="button"
                  className={canOpenDefault ? 'tool-btn' : 'tool-btn active'}
                  onClick={this.handleRetry}
                >
                  Try Again
                </button>
              )}
              <button
                type="button"
                className={this.state.isChunkError ? 'tool-btn' : 'tool-btn active'}
                onClick={() => void recoverFromChunkError(true)}
              >
                Reload Whiteboard
              </button>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
