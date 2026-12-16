import {
  AlertTriangle,
  Download,
  EyeOff,
  LogIn,
  LogOut,
  ShieldCheck,
  Trash2,
  UserCheck,
  UserCircle2,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import type { UseOfflineChaptersResult } from '../../hooks/useOfflineChapters';
import { useOnlineStatus } from '../OfflineIndicator';
import { OfflineChaptersCard } from './OfflineChaptersCard';

export interface LearningHistoryStats {
  eventCount: number;
  trackedConcepts: number;
  archivedCount: number;
  pendingSyncCount: number;
  lastSyncedAtMs: number | null;
  cloudEventsBlocked?: boolean;
  syncError?: boolean;
}

export interface AccountTabProps {
  learningHistoryStats?: LearningHistoryStats;
  pendingProgressSyncCount?: number;
  isSyncingCloud?: boolean;
  syncBlocked?: boolean;
  progressSyncError?: boolean;
  progressSyncLoading?: boolean;
  onSyncNow?: () => void;
  onRetryProgress?: () => void;
  onExportLearningHistory?: () => void;
  onClearLearningHistory?: () => void;
  offlineStateOverride?: UseOfflineChaptersResult;
}

export interface AccountSyncDisplayInput {
  isSignedIn: boolean;
  incognito: boolean;
  isOnline: boolean;
  profileReady: boolean;
  profileError: boolean;
  isSyncingCloud: boolean;
  progressSyncLoading: boolean;
  progressSyncError: boolean;
  pendingProgressSyncCount: number;
  pendingHistorySyncCount: number;
  lastSyncedAtMs: number | null;
  hasHistoryStats: boolean;
  cloudEventsBlocked: boolean;
  historySyncError: boolean;
  canSyncNow: boolean;
  canRetryProgress: boolean;
}

export interface AccountSyncDisplayState {
  accountSummarySubtitle: string;
  sidebarCaption: string;
  notesStatusLabel: string;
  notesToneClass: string;
  historyStatusLabel: string;
  historyToneClass: string;
  banner: {
    tone: 'info' | 'warning' | 'error';
    message: string;
  } | null;
  showManualSyncButton: boolean;
  manualSyncDisabled: boolean;
  manualSyncLabel: string;
  manualSyncActionKind: 'none' | 'sync_all' | 'retry_progress';
  showProgressRetryButton: boolean;
  progressRetryDisabled: boolean;
}

function normalizePositiveInt(value: number | undefined): number {
  return typeof value === 'number' && Number.isFinite(value) && value > 0
    ? Math.trunc(value)
    : 0;
}

/**
 * Resolves honest cloud sync statuses and actionable retry controls for Settings without exposing
 * cloud prompts or manual sync to Guest or Incognito sessions.
 */
export function resolveAccountSyncDisplayState(
  input: AccountSyncDisplayInput
): AccountSyncDisplayState {
  if (input.incognito) {
    return {
      accountSummarySubtitle:
        'Signed out · Cloud sync & local preference saving paused for this session.',
      sidebarCaption: 'Private session',
      notesStatusLabel: 'Incognito (in-memory only)',
      notesToneClass: 'text-violet-600 dark:text-violet-300',
      historyStatusLabel: 'Incognito (in-memory only)',
      historyToneClass: 'text-violet-600 dark:text-violet-300',
      banner: null,
      showManualSyncButton: false,
      manualSyncDisabled: true,
      manualSyncLabel: '',
      manualSyncActionKind: 'none',
      showProgressRetryButton: false,
      progressRetryDisabled: true,
    };
  }

  if (!input.isSignedIn) {
    return {
      accountSummarySubtitle:
        'Sign in with Google to sync notes, study progress, and preferences across devices.',
      sidebarCaption: 'Sign in or private',
      notesStatusLabel: 'Saved on this device',
      notesToneClass: 'text-[var(--muted)]',
      historyStatusLabel: 'Saved on this device',
      historyToneClass: 'text-[var(--ink)]',
      banner: null,
      showManualSyncButton: false,
      manualSyncDisabled: true,
      manualSyncLabel: '',
      manualSyncActionKind: 'none',
      showProgressRetryButton: false,
      progressRetryDisabled: true,
    };
  }

  const pendingProgress = normalizePositiveInt(input.pendingProgressSyncCount);
  const pendingHistory = normalizePositiveInt(input.pendingHistorySyncCount);
  const totalPending = pendingProgress + pendingHistory;
  const effectiveProgressError = Boolean(input.progressSyncError || input.profileError);
  const effectiveProgressLoading = Boolean(
    input.progressSyncLoading || (!input.profileReady && !effectiveProgressError)
  );
  const noInitialHistorySync = input.hasHistoryStats && input.lastSyncedAtMs === null;

  let notesStatusLabel: string;
  let notesToneClass: string;
  if (!input.isOnline) {
    notesStatusLabel =
      pendingProgress > 0
        ? `Offline (${pendingProgress} pending upload)`
        : 'Offline (saved on this device)';
    notesToneClass = 'text-amber-600 dark:text-amber-400';
  } else if (effectiveProgressError) {
    notesStatusLabel =
      pendingProgress > 0
        ? `Sync failed (${pendingProgress} pending)`
        : 'Sync failed (retry needed)';
    notesToneClass = 'text-red-600 dark:text-red-400';
  } else if (effectiveProgressLoading || (input.isSyncingCloud && pendingProgress > 0)) {
    notesStatusLabel =
      pendingProgress > 0 ? `Syncing (${pendingProgress} pending)…` : 'Loading cloud notes…';
    notesToneClass = 'text-[var(--accent)]';
  } else if (pendingProgress > 0) {
    notesStatusLabel = `${pendingProgress} pending upload`;
    notesToneClass = 'text-amber-600 dark:text-amber-400';
  } else {
    notesStatusLabel = 'Synced';
    notesToneClass = 'text-emerald-600 dark:text-emerald-400';
  }

  let historyStatusLabel: string;
  let historyToneClass: string;
  if (!input.isOnline) {
    historyStatusLabel =
      pendingHistory > 0
        ? `Offline (${pendingHistory} queued locally)`
        : noInitialHistorySync
          ? 'Offline (not yet synced to cloud)'
          : 'Offline (saved on this device)';
    historyToneClass = 'text-amber-600 dark:text-amber-400';
  } else if (input.cloudEventsBlocked) {
    historyStatusLabel =
      pendingHistory > 0
        ? `Permission denied (${pendingHistory} queued)`
        : 'Permission denied (Firestore rules)';
    historyToneClass = 'text-amber-600 dark:text-amber-400';
  } else if (input.historySyncError) {
    historyStatusLabel =
      pendingHistory > 0
        ? `Sync failed (${pendingHistory} pending)`
        : 'Sync failed (retry needed)';
    historyToneClass = 'text-red-600 dark:text-red-400';
  } else if (input.isSyncingCloud) {
    historyStatusLabel =
      pendingHistory > 0 ? `Syncing (${pendingHistory} pending)…` : 'Syncing…';
    historyToneClass = 'text-[var(--accent)]';
  } else if (effectiveProgressLoading) {
    historyStatusLabel = 'Waiting for profile…';
    historyToneClass = 'text-[var(--muted)]';
  } else if (pendingHistory > 0) {
    historyStatusLabel = `Local + cloud (${pendingHistory} pending)`;
    historyToneClass = 'text-amber-600 dark:text-amber-400';
  } else if (noInitialHistorySync) {
    historyStatusLabel = 'Not yet synced to cloud';
    historyToneClass = 'text-amber-600 dark:text-amber-400';
  } else {
    historyStatusLabel = 'Local + synced to cloud';
    historyToneClass = 'text-emerald-600 dark:text-emerald-400';
  }

  let sidebarCaption = 'Signed in · Cloud';
  let accountSummarySubtitle = 'Signed in with Google · Cloud notes & history synced.';
  if (!input.isOnline) {
    sidebarCaption = 'Signed in · Offline';
    accountSummarySubtitle = 'Signed in with Google · Offline, changes saved on this device.';
  } else if (effectiveProgressError || input.historySyncError) {
    sidebarCaption = 'Signed in · Sync failed';
    accountSummarySubtitle = 'Signed in with Google · Cloud sync needs attention.';
  } else if (input.cloudEventsBlocked) {
    sidebarCaption = 'Signed in · Sync paused';
    accountSummarySubtitle =
      'Signed in with Google · History sync paused by Firestore permissions.';
  } else if (input.isSyncingCloud || effectiveProgressLoading) {
    sidebarCaption = 'Signed in · Syncing…';
    accountSummarySubtitle = 'Signed in with Google · Checking cloud progress…';
  } else if (totalPending > 0 || noInitialHistorySync) {
    sidebarCaption = 'Signed in · Sync pending';
    accountSummarySubtitle =
      totalPending > 0
        ? `Signed in with Google · ${totalPending} ${totalPending === 1 ? 'change' : 'changes'} waiting to sync.`
        : 'Signed in with Google · Initial cloud sync not completed yet.';
  }

  let banner: AccountSyncDisplayState['banner'] = null;
  if (!input.isOnline && (totalPending > 0 || noInitialHistorySync || effectiveProgressError || input.historySyncError)) {
    banner = {
      tone: 'warning',
      message:
        'You are offline. Notes and study activity stay safely on this device until your connection returns.',
    };
  } else if (effectiveProgressError && input.cloudEventsBlocked) {
    banner = {
      tone: 'error',
      message:
        'Notes sync failed and learning history upload was denied by Firestore permissions. Retry notes sync or retry all cloud sync.',
    };
  } else if (effectiveProgressError || input.historySyncError) {
    banner = {
      tone: 'error',
      message:
        'Cloud sync encountered an unresolved error. Local changes remain on this device; retry when ready.',
    };
  } else if (input.cloudEventsBlocked) {
    banner = {
      tone: 'warning',
      message:
        'Learning history sync is blocked by Firestore permissions. Notes sync remains available, and you can retry cloud sync anytime.',
    };
  } else if (noInitialHistorySync && !input.isSyncingCloud && !effectiveProgressLoading) {
    banner = {
      tone: 'info',
      message: 'Initial cloud history sync has not completed yet for this session.',
    };
  }

  const progressNeedsAction = effectiveProgressError || pendingProgress > 0;
  const needsSyncAction =
    totalPending > 0 ||
    input.cloudEventsBlocked ||
    input.historySyncError ||
    effectiveProgressError ||
    noInitialHistorySync;

  let manualSyncActionKind: AccountSyncDisplayState['manualSyncActionKind'] = 'none';
  if (needsSyncAction) {
    if (input.canSyncNow) {
      manualSyncActionKind = 'sync_all';
    } else if (progressNeedsAction && input.canRetryProgress) {
      manualSyncActionKind = 'retry_progress';
    }
  }

  const showManualSyncButton = manualSyncActionKind !== 'none';
  const busy = input.isSyncingCloud || effectiveProgressLoading;
  const manualSyncDisabled = !input.isOnline || busy;

  let manualSyncLabel = 'Sync Now';
  if (busy) {
    manualSyncLabel = 'Syncing…';
  } else if (!input.isOnline) {
    manualSyncLabel =
      totalPending > 0 ? `Offline (${totalPending} pending)` : 'Offline (retry when online)';
  } else if (manualSyncActionKind === 'retry_progress') {
    manualSyncLabel = effectiveProgressError ? 'Retry Notes Sync' : `Sync ${pendingProgress} Pending`;
  } else if (input.cloudEventsBlocked) {
    manualSyncLabel =
      totalPending > 0 ? `Retry Cloud Sync (${totalPending} pending)` : 'Retry Cloud Sync';
  } else if (effectiveProgressError || input.historySyncError) {
    manualSyncLabel = 'Retry Cloud Sync';
  } else if (totalPending > 0) {
    manualSyncLabel = `Sync ${totalPending} Pending`;
  } else if (noInitialHistorySync) {
    manualSyncLabel = 'Sync Cloud History';
  }

  const showProgressRetryButton = Boolean(
    input.canRetryProgress &&
      input.canSyncNow &&
      input.cloudEventsBlocked &&
      progressNeedsAction
  );

  return {
    accountSummarySubtitle,
    sidebarCaption,
    notesStatusLabel,
    notesToneClass,
    historyStatusLabel,
    historyToneClass,
    banner,
    showManualSyncButton,
    manualSyncDisabled,
    manualSyncLabel,
    manualSyncActionKind,
    showProgressRetryButton,
    progressRetryDisabled: !input.isOnline || busy,
  };
}

const FOCUS_RING_CLASS =
  'focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)]';

export function AccountTab({
  learningHistoryStats,
  pendingProgressSyncCount = 0,
  isSyncingCloud = false,
  syncBlocked = false,
  progressSyncError = false,
  progressSyncLoading = false,
  onSyncNow,
  onRetryProgress,
  onExportLearningHistory,
  onClearLearningHistory,
  offlineStateOverride,
}: AccountTabProps) {
  const {
    user,
    profile,
    profileReady,
    profileError,
    signingIn,
    incognito,
    authError,
    signInWithGoogle,
    signOutUser,
    retryProfile,
    enterIncognito,
    exitIncognito,
  } = useAuth();

  const isOnline = useOnlineStatus();
  const [confirmingClear, setConfirmingClear] = useState(false);
  const [historyNotice, setHistoryNotice] = useState<string | null>(null);

  useEffect(() => {
    if (!historyNotice) return;
    const timer = globalThis.setTimeout(() => setHistoryNotice(null), 4000);
    return () => globalThis.clearTimeout(timer);
  }, [historyNotice]);

  useEffect(() => {
    if (!onClearLearningHistory) {
      setConfirmingClear(false);
    }
  }, [onClearLearningHistory]);

  const isSignedIn = Boolean(user && !incognito);
  const displayName =
    profile?.displayName || user?.displayName || user?.email?.split('@')[0] || null;
  const email = profile?.email || user?.email || null;

  const eventCount = learningHistoryStats?.eventCount ?? 0;
  const trackedConcepts = learningHistoryStats?.trackedConcepts ?? 0;
  const archivedCount = learningHistoryStats?.archivedCount ?? 0;
  const rawPendingHistory = learningHistoryStats?.pendingSyncCount ?? 0;
  const lastSyncedAtMs = learningHistoryStats?.lastSyncedAtMs ?? null;
  const effectiveRetryProgress =
    isSignedIn ? (onRetryProgress ?? (profileError ? retryProfile : undefined)) : undefined;

  const syncDisplay = resolveAccountSyncDisplayState({
    isSignedIn,
    incognito,
    isOnline,
    profileReady,
    profileError: Boolean(profileError),
    isSyncingCloud: isSignedIn ? isSyncingCloud : false,
    progressSyncLoading: isSignedIn ? progressSyncLoading : false,
    progressSyncError: isSignedIn ? progressSyncError : false,
    pendingProgressSyncCount: isSignedIn ? pendingProgressSyncCount : 0,
    pendingHistorySyncCount: isSignedIn ? rawPendingHistory : 0,
    lastSyncedAtMs: isSignedIn ? lastSyncedAtMs : null,
    hasHistoryStats: Boolean(learningHistoryStats),
    cloudEventsBlocked: isSignedIn
      ? Boolean(learningHistoryStats?.cloudEventsBlocked || syncBlocked)
      : false,
    historySyncError: isSignedIn ? Boolean(learningHistoryStats?.syncError) : false,
    canSyncNow: isSignedIn && Boolean(onSyncNow),
    canRetryProgress: isSignedIn && Boolean(effectiveRetryProgress),
  });

  const handleExportClick = () => {
    if (!onExportLearningHistory) return;
    onExportLearningHistory();
    const hasHistory =
      !learningHistoryStats || eventCount > 0 || archivedCount > 0;
    setHistoryNotice(hasHistory ? 'Downloaded' : 'Nothing to export yet');
  };

  const handleConfirmClear = () => {
    setConfirmingClear(false);
    if (!onClearLearningHistory) return;
    onClearLearningHistory();
    setHistoryNotice('On-device history cleared');
  };

  const handleManualSync =
    syncDisplay.manualSyncActionKind === 'retry_progress'
      ? effectiveRetryProgress
      : onSyncNow;

  return (
    <div className="space-y-4">
      {authError && (
        <div className="px-3.5 py-2.5 rounded-xl bg-red-500/10 border border-red-500/30 text-[12px] text-red-600 dark:text-red-400">
          {authError}
        </div>
      )}

      {/* Primary Account Status Card */}
      <div className="p-5 rounded-2xl border border-[var(--island-border)] bg-[var(--bg)]/90 space-y-4 overflow-hidden">
        <div className="flex items-center gap-3.5">
          {incognito ? (
            <div className="w-12 h-12 rounded-2xl bg-violet-500/15 border border-violet-500/35 text-violet-500 dark:text-violet-300 flex items-center justify-center shrink-0">
              <EyeOff size={22} />
            </div>
          ) : user ? (
            user.photoURL ? (
              <img
                src={user.photoURL}
                alt={displayName || 'Google account'}
                className="w-12 h-12 rounded-2xl object-cover border border-[var(--island-border)] shrink-0"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 border border-emerald-500/35 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                <UserCheck size={22} />
              </div>
            )
          ) : (
            <div className="w-12 h-12 rounded-2xl bg-[var(--chip-bg)] border border-[var(--island-border)] text-[var(--muted)] flex items-center justify-center shrink-0">
              <UserCircle2 size={24} />
            </div>
          )}

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[15px] font-bold text-[var(--ink)] truncate">
                {incognito
                  ? 'Incognito Mode Active'
                  : user
                    ? displayName || 'Google Learner'
                    : 'Not Signed In'}
              </span>
              <span className="text-[11px] font-semibold text-[var(--muted)]">
                · {incognito ? 'Private' : user ? 'Signed In' : 'Guest'}
              </span>
            </div>
            <p className="text-[12px] text-[var(--muted)] truncate mt-0.5">
              {isSignedIn
                ? email || syncDisplay.accountSummarySubtitle
                : syncDisplay.accountSummarySubtitle}
            </p>
          </div>
        </div>

        {/* Primary Action Buttons */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[var(--island-border)]">
          {user && !incognito ? (
            <>
              <button
                type="button"
                id="settingsSignOutBtn"
                onClick={() => void signOutUser()}
                className={`tool-btn border border-[var(--island-border)] bg-[var(--chip-bg)] hover:border-red-400/50 hover:text-red-500 px-3.5 min-h-9 h-auto py-1.5 text-[12.5px] font-bold max-w-full whitespace-normal text-left ${FOCUS_RING_CLASS}`}
              >
                <LogOut size={14} className="shrink-0" />
                <span>Sign out</span>
              </button>
              <button
                type="button"
                id="settingsGoIncognitoBtn"
                disabled={signingIn}
                onClick={() => void enterIncognito()}
                className={`tool-btn border border-violet-500/35 bg-violet-500/12 text-violet-600 dark:text-violet-300 px-3.5 min-h-9 h-auto py-1.5 text-[12.5px] font-bold max-w-full whitespace-normal text-left ${FOCUS_RING_CLASS}`}
              >
                <EyeOff size={14} className="shrink-0" />
                <span>Sign out &amp; Go Incognito</span>
              </button>
            </>
          ) : incognito ? (
            <>
              <button
                type="button"
                id="settingsExitIncognitoBtn"
                onClick={exitIncognito}
                className={`tool-btn active px-3.5 min-h-9 h-auto py-1.5 text-[12.5px] font-bold max-w-full whitespace-normal text-left ${FOCUS_RING_CLASS}`}
              >
                <ShieldCheck size={14} className="shrink-0" />
                <span>Exit Incognito</span>
              </button>
              <button
                type="button"
                id="settingsSignInBtn"
                disabled={signingIn}
                onClick={() => void signInWithGoogle()}
                className={`tool-btn border border-[var(--island-border)] bg-[var(--chip-bg)] px-3.5 min-h-9 h-auto py-1.5 text-[12.5px] font-bold max-w-full whitespace-normal text-left ${FOCUS_RING_CLASS}`}
              >
                <LogIn size={14} className="shrink-0" />
                <span>{signingIn ? 'Signing in…' : 'Sign in with Google'}</span>
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                id="settingsSignInBtn"
                disabled={signingIn}
                onClick={() => void signInWithGoogle()}
                className={`tool-btn active px-3.5 min-h-9 h-auto py-1.5 text-[12.5px] font-bold max-w-full whitespace-normal text-left ${FOCUS_RING_CLASS}`}
              >
                <LogIn size={14} className="shrink-0" />
                <span>{signingIn ? 'Signing in…' : 'Sign in with Google'}</span>
              </button>
              <button
                type="button"
                id="settingsGoIncognitoBtn"
                disabled={signingIn}
                onClick={() => void enterIncognito()}
                className={`tool-btn border border-violet-500/35 bg-violet-500/12 text-violet-600 dark:text-violet-300 px-3.5 min-h-9 h-auto py-1.5 text-[12.5px] font-bold max-w-full whitespace-normal text-left ${FOCUS_RING_CLASS}`}
              >
                <EyeOff size={14} className="shrink-0" />
                <span>Go Incognito</span>
              </button>
            </>
          )}
        </div>
      </div>

      {/* Clear Account & Sync Status Breakdown */}
      <div className="p-4 rounded-xl border border-[var(--island-border)] bg-[var(--bg)]/85 space-y-2.5 overflow-hidden">
        <div className="text-[12px] font-bold text-[var(--ink)]">Session Status</div>
        <div className="divide-y divide-[var(--island-border)] text-[12.5px]">
          <div className="py-2 flex flex-wrap items-center justify-between gap-2">
            <span className="text-[var(--muted)]">Google Account</span>
            <span className="font-bold text-[var(--ink)] truncate max-w-full sm:max-w-[60%]">
              {isSignedIn ? email || displayName || 'Signed in' : 'Not signed in'}
            </span>
          </div>
          <div className="py-2 flex flex-wrap items-center justify-between gap-2">
            <span className="text-[var(--muted)]">Cloud Notes &amp; Progress</span>
            <span className={`font-bold ${syncDisplay.notesToneClass}`}>
              {syncDisplay.notesStatusLabel}
            </span>
          </div>
          <div className="py-2 flex flex-wrap items-center justify-between gap-2">
            <span className="text-[var(--muted)]">Local Preferences Storage</span>
            <span
              className={`font-bold ${
                incognito ? 'text-violet-600 dark:text-violet-300' : 'text-[var(--ink)]'
              }`}
            >
              {incognito ? 'Paused (Incognito)' : 'Saved on this device'}
            </span>
          </div>
        </div>

        {syncDisplay.banner && (
          <div
            data-testid="account-sync-banner"
            role={syncDisplay.banner.tone === 'error' ? 'alert' : 'status'}
            className={`rounded-lg border px-3 py-2 flex items-start gap-2 text-[11.5px] leading-snug ${
              syncDisplay.banner.tone === 'error'
                ? 'border-red-500/35 bg-red-500/10 text-red-600 dark:text-red-400'
                : syncDisplay.banner.tone === 'warning'
                  ? 'border-amber-500/35 bg-amber-500/10 text-amber-700 dark:text-amber-300'
                  : 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--ink)]'
            }`}
          >
            <AlertTriangle size={14} className="shrink-0 mt-0.5" />
            <span className="min-w-0 break-words">{syncDisplay.banner.message}</span>
          </div>
        )}
      </div>

      {/* Learning History & Privacy Card */}
      <div className="p-4 rounded-xl border border-[var(--island-border)] bg-[var(--bg)]/85 space-y-3 overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="text-[12px] font-bold text-[var(--ink)]">
            Learning History &amp; Privacy
          </div>
          {historyNotice && (
            <span
              role="status"
              aria-live="polite"
              className="text-[11px] font-semibold text-[var(--green)]"
            >
              {historyNotice}
            </span>
          )}
        </div>

        <div className="divide-y divide-[var(--island-border)] text-[12.5px]">
          <div className="py-2 flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5">
            <span className="text-[var(--muted)]">Tracked Concepts</span>
            <span className="font-bold text-[var(--ink)] tabular-nums">{trackedConcepts}</span>
          </div>
          <div className="py-2 flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5">
            <span className="text-[var(--muted)]">Recorded Events</span>
            <span className="font-bold text-[var(--ink)] tabular-nums">
              {archivedCount > 0 ? `${eventCount} (${archivedCount} archived)` : eventCount}
            </span>
          </div>
          <div className="py-2 flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5">
            <span className="text-[var(--muted)]">History Sync</span>
            <span
              className={`font-bold text-right break-words max-w-full ${syncDisplay.historyToneClass}`}
              title={
                isSignedIn && lastSyncedAtMs !== null
                  ? `Last synced: ${new Date(lastSyncedAtMs).toLocaleString()}`
                  : undefined
              }
            >
              {syncDisplay.historyStatusLabel}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[var(--island-border)]">
          <button
            type="button"
            id="exportHistoryBtn"
            disabled={!onExportLearningHistory}
            onClick={handleExportClick}
            className={`tool-btn border border-[var(--island-border)] bg-[var(--chip-bg)] px-3.5 min-h-9 h-auto py-1.5 text-[12.5px] font-bold max-w-full whitespace-normal text-left ${FOCUS_RING_CLASS}`}
          >
            <Download size={14} className="shrink-0" />
            <span>Export Learning History (JSON)</span>
          </button>

          <button
            type="button"
            id="clearHistoryBtn"
            disabled={!onClearLearningHistory || confirmingClear}
            aria-expanded={confirmingClear}
            onClick={() => {
              setHistoryNotice(null);
              setConfirmingClear(true);
            }}
            className={`tool-btn border border-[var(--island-border)] bg-[var(--chip-bg)] hover:border-red-400/50 hover:text-red-500 px-3.5 min-h-9 h-auto py-1.5 text-[12.5px] font-bold max-w-full whitespace-normal text-left ${FOCUS_RING_CLASS}`}
          >
            <Trash2 size={14} className="shrink-0" />
            <span>Clear On-Device History</span>
          </button>
        </div>

        {confirmingClear && (
          <div
            role="alertdialog"
            aria-label="Confirm clear on-device history"
            className="rounded-xl border border-red-500/35 bg-red-500/10 p-3 flex flex-wrap items-center justify-between gap-2 overflow-hidden"
          >
            <span className="text-[12px] font-semibold text-[var(--ink)]">
              Confirm clear on-device history?
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleConfirmClear}
                className={`tool-btn border border-red-500/45 bg-red-500/15 text-red-600 dark:text-red-400 hover:bg-red-500/25 px-3 min-h-8 h-auto py-1 text-[12px] font-bold ${FOCUS_RING_CLASS}`}
              >
                Clear History
              </button>
              <button
                type="button"
                onClick={() => setConfirmingClear(false)}
                className={`tool-btn border border-[var(--island-border)] bg-[var(--chip-bg)] px-3 min-h-8 h-auto py-1 text-[12px] font-semibold ${FOCUS_RING_CLASS}`}
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        <p className="text-[11.5px] text-[var(--muted)] leading-relaxed">
          Clearing on-device history removes activity logs and study timers stored on this device.
          Your Notes &amp; Bookmarks are preserved.
        </p>
      </div>

      {/* Offline Chapter Downloads & Reliable Cloud Sync Card */}
      <OfflineChaptersCard
        offlineState={offlineStateOverride}
        showManualSyncButton={syncDisplay.showManualSyncButton}
        manualSyncDisabled={syncDisplay.manualSyncDisabled}
        manualSyncLabel={syncDisplay.manualSyncLabel}
        isSyncingCloud={isSignedIn && isSyncingCloud}
        onManualSync={handleManualSync}
        showProgressRetryButton={syncDisplay.showProgressRetryButton}
        progressRetryDisabled={syncDisplay.progressRetryDisabled}
        onRetryProgress={effectiveRetryProgress}
      />
    </div>
  );
}
