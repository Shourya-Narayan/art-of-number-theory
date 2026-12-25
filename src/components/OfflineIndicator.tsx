import { AlertTriangle, RefreshCw, ShieldAlert, WifiOff } from 'lucide-react';
import { memo, useEffect, useState } from 'react';

export interface OfflineIndicatorProps {
  pendingSyncCount?: number;
  pendingProgressSyncCount?: number;
  isSyncing?: boolean;
  syncBlocked?: boolean;
  progressSyncLoading?: boolean;
  progressSyncError?: boolean;
  historySyncError?: boolean;
  hasInitialSync?: boolean;
  isGuest?: boolean;
  incognito?: boolean;
  onSyncNow?: () => void;
  onRetryProgress?: () => void;
}

export type OfflineIndicatorMode =
  | 'hidden'
  | 'offline'
  | 'syncing'
  | 'pending_online'
  | 'error'
  | 'blocked';

export type OfflineIndicatorActionKind =
  | 'none'
  | 'sync_all'
  | 'retry_progress'
  | 'retry_blocked';

export interface OfflineIndicatorDisplayState {
  visible: boolean;
  mode: OfflineIndicatorMode;
  label: string;
  showSyncButton: boolean;
  buttonLabel: string;
  actionKind: OfflineIndicatorActionKind;
}

export interface OfflineIndicatorStateInput {
  isOnline: boolean;
  pendingSyncCount?: number;
  pendingProgressSyncCount?: number;
  isSyncing?: boolean;
  syncBlocked?: boolean;
  progressSyncLoading?: boolean;
  progressSyncError?: boolean;
  historySyncError?: boolean;
  hasInitialSync?: boolean;
  isGuest?: boolean;
  incognito?: boolean;
}

function normalizeCount(value: number | undefined): number {
  return typeof value === 'number' && Number.isFinite(value) && value > 0
    ? Math.trunc(value)
    : 0;
}

/**
 * Computes the connectivity and cloud sync banner state without showing cloud queues or
 * manual sync prompts to Guest or Incognito learners.
 */
export function getOfflineIndicatorState({
  isOnline,
  pendingSyncCount = 0,
  pendingProgressSyncCount = 0,
  isSyncing = false,
  syncBlocked = false,
  progressSyncLoading = false,
  progressSyncError = false,
  historySyncError = false,
  hasInitialSync = true,
  isGuest = false,
  incognito = false,
}: OfflineIndicatorStateInput): OfflineIndicatorDisplayState {
  const safeGuestOrPrivate = Boolean(isGuest || incognito);
  const safePending = safeGuestOrPrivate ? 0 : normalizeCount(pendingSyncCount);
  const safeProgressPending = safeGuestOrPrivate ? 0 : normalizeCount(pendingProgressSyncCount);
  const effectivePending = Math.max(safePending, safeProgressPending);

  if (!isOnline) {
    return {
      visible: true,
      mode: 'offline',
      label:
        effectivePending > 0
          ? `Offline Mode: studying cached proofs · ${effectivePending} queued to sync`
          : 'Offline Mode: studying cached proofs',
      showSyncButton: false,
      buttonLabel: '',
      actionKind: 'none',
    };
  }

  if (safeGuestOrPrivate) {
    return {
      visible: false,
      mode: 'hidden',
      label: '',
      showSyncButton: false,
      buttonLabel: '',
      actionKind: 'none',
    };
  }

  if (isSyncing) {
    return {
      visible: true,
      mode: 'syncing',
      label:
        effectivePending > 0
          ? `Syncing ${effectivePending} queued ${effectivePending === 1 ? 'change' : 'changes'}…`
          : 'Syncing cloud progress…',
      showSyncButton: false,
      buttonLabel: '',
      actionKind: 'none',
    };
  }

  if (progressSyncLoading) {
    return {
      visible: true,
      mode: 'syncing',
      label: 'Loading cloud progress…',
      showSyncButton: false,
      buttonLabel: '',
      actionKind: 'none',
    };
  }

  if (syncBlocked) {
    if (progressSyncError) {
      return {
        visible: true,
        mode: 'error',
        label:
          safeProgressPending > 0
            ? `Notes sync failed (${safeProgressPending} pending) · History sync blocked`
            : 'Notes sync failed · History sync blocked',
        showSyncButton: true,
        buttonLabel: 'Retry notes',
        actionKind: 'retry_progress',
      };
    }

    if (safeProgressPending > 0) {
      return {
        visible: true,
        mode: 'pending_online',
        label: `${safeProgressPending} ${safeProgressPending === 1 ? 'note change' : 'note changes'} pending sync (history blocked)`,
        showSyncButton: true,
        buttonLabel: 'Sync notes',
        actionKind: 'retry_progress',
      };
    }

    return {
      visible: true,
      mode: 'blocked',
      label:
        effectivePending > 0
          ? `History sync blocked (permission denied) · ${effectivePending} queued`
          : 'History sync blocked (permission denied)',
      showSyncButton: true,
      buttonLabel: 'Retry sync',
      actionKind: 'retry_blocked',
    };
  }

  if (progressSyncError && historySyncError) {
    return {
      visible: true,
      mode: 'error',
      label:
        effectivePending > 0
          ? `Cloud sync failed · ${effectivePending} pending`
          : 'Cloud sync failed',
      showSyncButton: true,
      buttonLabel: 'Retry sync',
      actionKind: 'sync_all',
    };
  }

  if (progressSyncError) {
    return {
      visible: true,
      mode: 'error',
      label:
        safeProgressPending > 0
          ? `Notes sync failed · ${safeProgressPending} pending`
          : 'Cloud notes sync failed',
      showSyncButton: true,
      buttonLabel: 'Retry notes',
      actionKind: 'retry_progress',
    };
  }

  if (historySyncError) {
    return {
      visible: true,
      mode: 'error',
      label:
        effectivePending > 0
          ? `History sync failed · ${effectivePending} pending`
          : 'Learning history sync failed',
      showSyncButton: true,
      buttonLabel: 'Retry sync',
      actionKind: 'sync_all',
    };
  }

  if (effectivePending > 0) {
    return {
      visible: true,
      mode: 'pending_online',
      label: `${effectivePending} local ${effectivePending === 1 ? 'change' : 'changes'} pending sync`,
      showSyncButton: true,
      buttonLabel: 'Sync now',
      actionKind: 'sync_all',
    };
  }

  if (!hasInitialSync) {
    return {
      visible: true,
      mode: 'pending_online',
      label: 'Cloud history not synced yet',
      showSyncButton: true,
      buttonLabel: 'Sync now',
      actionKind: 'sync_all',
    };
  }

  return {
    visible: false,
    mode: 'hidden',
    label: '',
    showSyncButton: false,
    buttonLabel: '',
    actionKind: 'none',
  };
}

export function useOnlineStatus() {
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine !== false : true
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const syncStatus = () => {
      setIsOnline(typeof navigator !== 'undefined' ? navigator.onLine !== false : true);
    };
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    syncStatus();
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return isOnline;
}

export const OfflineIndicator = memo(function OfflineIndicator({
  pendingSyncCount = 0,
  pendingProgressSyncCount = 0,
  isSyncing = false,
  syncBlocked = false,
  progressSyncLoading = false,
  progressSyncError = false,
  historySyncError = false,
  hasInitialSync = true,
  isGuest = false,
  incognito = false,
  onSyncNow,
  onRetryProgress,
}: OfflineIndicatorProps) {
  const isOnline = useOnlineStatus();
  const hasAnyActionHandler = Boolean(onSyncNow || onRetryProgress);
  const safeIsGuest =
    isGuest ||
    incognito ||
    (!hasAnyActionHandler &&
      !isSyncing &&
      !progressSyncLoading &&
      !progressSyncError &&
      !historySyncError &&
      !syncBlocked);

  const state = getOfflineIndicatorState({
    isOnline,
    pendingSyncCount,
    pendingProgressSyncCount,
    isSyncing,
    syncBlocked,
    progressSyncLoading,
    progressSyncError,
    historySyncError,
    hasInitialSync,
    isGuest: safeIsGuest,
    incognito,
  });

  if (!state.visible) return null;

  const safeProgressPending = normalizeCount(pendingProgressSyncCount);
  const actionHandler =
    state.actionKind === 'retry_progress'
      ? (onRetryProgress ?? onSyncNow)
      : state.actionKind === 'retry_blocked'
        ? onSyncNow
        : state.actionKind === 'sync_all'
          ? (onSyncNow ?? (safeProgressPending > 0 || progressSyncError ? onRetryProgress : undefined))
          : undefined;

  const pillBg =
    state.mode === 'offline'
      ? 'bg-[var(--gold)] text-white'
      : state.mode === 'blocked'
        ? 'bg-amber-600 text-white'
        : state.mode === 'error'
          ? 'bg-red-600 text-white'
          : 'bg-[var(--accent)] text-white';

  return (
    <div
      id="offlineIndicator"
      data-mode={state.mode}
      role={state.mode === 'error' ? 'alert' : 'status'}
      aria-live="polite"
      className={`fixed left-1/2 -translate-x-1/2 z-[65] flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11.5px] font-bold shadow-lg ${pillBg}`}
      style={{ top: 'calc(var(--toolbar-bottom) + 4px)' }}
    >
      {state.mode === 'offline' ? (
        <WifiOff size={13} />
      ) : state.mode === 'blocked' ? (
        <ShieldAlert size={13} />
      ) : state.mode === 'error' ? (
        <AlertTriangle size={13} />
      ) : (
        <RefreshCw size={13} className={state.mode === 'syncing' ? 'animate-spin' : ''} />
      )}
      <span>{state.label}</span>
      {state.showSyncButton && actionHandler && (
        <button
          type="button"
          id="retryOfflineSyncBtn"
          onClick={actionHandler}
          className="ml-1 rounded-full bg-white/20 hover:bg-white/30 px-2 py-0.5 text-[10.5px] font-bold text-white cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
        >
          {state.buttonLabel || 'Sync now'}
        </button>
      )}
    </div>
  );
});
