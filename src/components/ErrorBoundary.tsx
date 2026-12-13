import { Component, type ErrorInfo, type ReactNode } from 'react';
import { isChunkLoadError, recoverFromChunkError } from '../lib/chunkRecovery';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || 'An unexpected error occurred.',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application ErrorBoundary caught:', error, info.componentStack);
    if (isChunkLoadError(error)) {
      void recoverFromChunkError(false);
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          className="flex min-h-screen items-center justify-center p-6"
          style={{ background: 'var(--bg)', color: 'var(--ink)' }}
        >
          <div className="island max-w-md p-6 flex flex-col gap-3">
            <h2 className="text-lg font-bold">Something went wrong</h2>
            <p className="text-xs text-[var(--muted)] break-words leading-relaxed">
              {this.state.message}
            </p>
            <button
              type="button"
              className="tool-btn active self-start"
              onClick={() => void recoverFromChunkError(true)}
            >
              Reload Whiteboard
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
