import {
  AlertTriangle,
  CheckCircle2,
  Download,
  HardDriveDownload,
  Loader2,
  RefreshCw,
  Trash2,
} from 'lucide-react';
import {
  useOfflineChapters,
  type UseOfflineChaptersResult,
} from '../../hooks/useOfflineChapters';
import { OFFLINE_CHAPTER_NUMBERS } from '../../lib/offlineChapters';

const FOCUS_RING_CLASS =
  'focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)]';

export interface OfflineChaptersCardProps {
  offlineState?: UseOfflineChaptersResult;
  showManualSyncButton: boolean;
  manualSyncDisabled: boolean;
  manualSyncLabel: string;
  isSyncingCloud: boolean;
  onManualSync?: () => void;
  showProgressRetryButton?: boolean;
  progressRetryDisabled?: boolean;
  onRetryProgress?: () => void;
}

/**
 * Renders verified offline chapter download status (`swCacheVerified` only), error/retry states,
 * and signed-in cloud sync retry actions inside Account settings.
 */
export function OfflineChaptersCard({
  offlineState,
  showManualSyncButton,
  manualSyncDisabled,
  manualSyncLabel,
  isSyncingCloud,
  onManualSync,
  showProgressRetryButton = false,
  progressRetryDisabled = false,
  onRetryProgress,
}: OfflineChaptersCardProps) {
  const liveOffline = useOfflineChapters({ enabled: !offlineState });
  const offline = offlineState ?? liveOffline;

  const isBusyAll =
    offline.batchProgress !== null ||
    offline.downloadingChapter !== null ||
    offline.isClearing;
  const canDownload = !offline.isChecking && offline.cacheSupported !== false && !isBusyAll;
  const canClear = offline.cacheSupported === true || offline.verifiedCount > 0;
  const failedSet = new Set(offline.error?.failedChapters ?? []);

  const subtitle = offline.isChecking
    ? 'Checking offline chapter cache…'
    : offline.cacheSupported === false
      ? `Offline storage unsupported in this browser (${offline.verifiedCount}/12 verified)`
      : `${offline.verifiedCount}/12 chapters verified offline`;

  const retryBtnLabel =
    offline.error?.kind === 'partial_batch' && offline.error.failedChapters.length > 0
      ? `Retry Failed (${offline.error.failedChapters.length})`
      : offline.error?.chapter !== undefined
        ? `Retry Ch. ${offline.error.chapter}`
        : offline.cacheSupported === false
          ? 'Re-check Cache'
          : 'Retry';

  return (
    <div
      data-testid="account-offline-card"
      className="p-4 rounded-xl border border-[var(--island-border)] bg-[var(--bg)]/85 space-y-3 overflow-hidden"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="text-[12px] font-bold text-[var(--ink)]">
            Offline Chapter Downloads &amp; Sync
          </div>
          <div className="text-[11px] text-[var(--muted)] flex items-center gap-1.5">
            {offline.isChecking && <Loader2 size={11} className="animate-spin shrink-0" />}
            <span>{subtitle}</span>
          </div>
        </div>
        {offline.notice && (
          <span
            role="status"
            aria-live="polite"
            className="text-[11px] font-semibold text-[var(--accent)]"
          >
            {offline.notice}
          </span>
        )}
      </div>

      {offline.error && (
        <div
          role="alert"
          data-testid="account-offline-error"
          className="rounded-lg border border-red-500/35 bg-red-500/10 px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-[11.5px] text-red-600 dark:text-red-400"
        >
          <div className="flex items-start gap-2 min-w-0 flex-1">
            <AlertTriangle size={14} className="shrink-0 mt-0.5" />
            <span className="min-w-0 break-words leading-snug">{offline.error.message}</span>
          </div>
          <button
            type="button"
            id="retryOfflineChaptersBtn"
            disabled={isBusyAll || offline.isChecking}
            onClick={() => void offline.retry()}
            className={`tool-btn border border-red-500/40 bg-[var(--bg)] text-red-600 dark:text-red-400 hover:bg-red-500/15 px-2.5 min-h-7 h-auto py-1 text-[11px] font-bold shrink-0 ${FOCUS_RING_CLASS}`}
          >
            <RefreshCw size={12} className="shrink-0" />
            <span>{retryBtnLabel}</span>
          </button>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          id="downloadAllChaptersBtn"
          disabled={!canDownload}
          onClick={() => void offline.downloadChapters(OFFLINE_CHAPTER_NUMBERS)}
          className={`tool-btn active px-3.5 min-h-9 h-auto py-1.5 text-[12px] font-bold ${FOCUS_RING_CLASS}`}
        >
          <HardDriveDownload size={14} className="shrink-0" />
          <span>
            {offline.batchProgress
              ? `Downloading Ch.${offline.batchProgress.currentChapter ?? 12} (${offline.batchProgress.completedChapters}/${offline.batchProgress.totalChapters})…`
              : offline.verifiedCount === 12
                ? 'Re-verify All 12 Chapters'
                : 'Download All 12 Chapters'}
          </span>
        </button>

        {offline.batchProgress && offline.stopBatch && (
          <button type="button" className={`tool-btn px-3 min-h-9 h-auto py-1.5 text-[12px] ${FOCUS_RING_CLASS}`}
            onClick={offline.stopBatch}>
            Stop after this chapter
          </button>
        )}
        {canClear && (
          <button
            type="button"
            id="clearOfflineChaptersBtn"
            disabled={isBusyAll || offline.isChecking}
            onClick={() => void offline.clearDownloads()}
            className={`tool-btn border border-[var(--island-border)] bg-[var(--chip-bg)] px-3 min-h-9 h-auto py-1.5 text-[12px] font-semibold ${FOCUS_RING_CLASS}`}
          >
            <Trash2 size={13} />
            <span>{offline.isClearing ? 'Clearing…' : 'Clear Offline Cache'}</span>
          </button>
        )}

        {showProgressRetryButton && onRetryProgress && (
          <button
            type="button"
            id="retryProgressSyncBtn"
            disabled={progressRetryDisabled}
            onClick={onRetryProgress}
            className={`tool-btn border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)] px-3 min-h-9 h-auto py-1.5 text-[12px] font-bold ${FOCUS_RING_CLASS}`}
          >
            <RefreshCw size={13} className={isSyncingCloud ? 'animate-spin' : ''} />
            <span>Retry Notes &amp; Progress</span>
          </button>
        )}

        {showManualSyncButton && onManualSync && (
          <button
            type="button"
            id="manualSyncNowBtn"
            disabled={manualSyncDisabled}
            onClick={onManualSync}
            className={`tool-btn border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)] px-3 min-h-9 h-auto py-1.5 text-[12px] font-bold ${FOCUS_RING_CLASS}`}
          >
            <RefreshCw size={13} className={isSyncingCloud ? 'animate-spin' : ''} />
            <span>{manualSyncLabel}</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-4 gap-1.5 pt-1">
        {OFFLINE_CHAPTER_NUMBERS.map((ch) => {
          const entry = offline.verifiedChapters[ch];
          const isVerified = Boolean(entry?.swCacheVerified);
          const isFailed = failedSet.has(ch);
          const isBusy =
            offline.downloadingChapter === ch ||
            offline.batchProgress?.currentChapter === ch;

          return (
            <button
              key={ch}
              type="button"
              disabled={!canDownload}
              onClick={() => void offline.downloadChapter(ch)}
              className={`flex items-center justify-between gap-1 px-2.5 py-1.5 rounded-lg border text-[11px] font-bold transition cursor-pointer ${FOCUS_RING_CLASS} ${
                isVerified
                  ? 'bg-[var(--green-soft)]/50 border-[var(--green)]/40 text-[var(--green)]'
                  : isFailed
                    ? 'bg-red-500/10 border-red-500/40 text-red-600 dark:text-red-400'
                    : 'bg-[var(--chip-bg)] border-[var(--island-border)] text-[var(--ink)] hover:border-[var(--accent)]'
              }`}
              title={
                isVerified && entry
                  ? `Chapter ${ch} verified offline (${entry.itemCount} items, ${entry.liveCount} live)`
                  : isFailed
                    ? `Chapter ${ch} failed offline verification (click to retry)`
                    : `Download Chapter ${ch} for offline reading & canvases`
              }
            >
              <span>Ch. {ch}</span>
              {isBusy ? (
                <Loader2 size={12} className="shrink-0 animate-spin" />
              ) : isVerified ? (
                <CheckCircle2 size={12} className="shrink-0" />
              ) : (
                <Download
                  size={12}
                  className={`shrink-0 ${isFailed ? 'text-red-500' : 'text-[var(--muted)]'}`}
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
