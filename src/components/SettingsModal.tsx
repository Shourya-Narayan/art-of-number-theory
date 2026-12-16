import {
  BookOpen,
  EyeOff,
  LayoutGrid,
  Palette,
  RotateCcw,
  UserCheck,
  UserCircle2,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import type {
  FloatingIslandConfig,
  FloatingIslandId,
  PersonalizationSettings,
  SurfaceThemeId,
} from '../engine/personalization';
import type { ThemeMode } from '../types/proof';
import { useOnlineStatus } from './OfflineIndicator';
import {
  AccountTab,
  resolveAccountSyncDisplayState,
  type LearningHistoryStats,
} from './settings/AccountTab';
import { AppearanceTab } from './settings/AppearanceTab';
import { BoardTab } from './settings/BoardTab';
import { ReadingTab } from './settings/ReadingTab';

export type SettingsTabId = 'appearance' | 'board' | 'reading' | 'account';

export interface SettingsModalProps {
  open: boolean;
  initialTab?: SettingsTabId;
  onClose: () => void;
  settings: PersonalizationSettings;
  onUpdateSettings: (patch: Partial<PersonalizationSettings>) => void;
  onUpdateIsland: (id: FloatingIslandId, patch: Partial<FloatingIslandConfig>) => void;
  onResetIslandStyle: (id: FloatingIslandId | 'all') => void;
  onResetAllIslandLayouts: () => void;
  onPreviewIslandChange?: (target: FloatingIslandId | 'all' | null) => void;
  onResetSettings: () => void;
  theme: ThemeMode;
  onSelectSurfaceTheme: (next: SurfaceThemeId) => void;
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
}

const TAB_HEADER_META: Record<SettingsTabId, { title: string; subtitle: string }> = {
  appearance: {
    title: 'Appearance',
    subtitle: 'Choose your studio surface palette, accent color, and per-island opacity & tones.',
  },
  board: {
    title: 'Board',
    subtitle: 'Configure movable floating islands, grid pattern, default ink, and playback speed.',
  },
  reading: {
    title: 'Reading & Typography',
    subtitle: 'Tune proof prose size, KaTeX math scaling, motion comfort, and typeface.',
  },
  account: {
    title: 'Account & Privacy',
    subtitle: 'Check sign-in status, sync your cloud library, or browse in Incognito mode.',
  },
};

const NAV_TABS: Array<{
  id: Exclude<SettingsTabId, 'account'>;
  label: string;
  caption: string;
  Icon: typeof Palette;
}> = [
  { id: 'appearance', label: 'Appearance', caption: 'Theme, accent & islands', Icon: Palette },
  { id: 'board', label: 'Board', caption: 'Islands, grid, ink & speed', Icon: LayoutGrid },
  { id: 'reading', label: 'Reading', caption: 'Fonts, scale & motion', Icon: BookOpen },
];

export function SettingsModal({
  open,
  initialTab = 'appearance',
  onClose,
  settings,
  onUpdateSettings,
  onUpdateIsland,
  onResetIslandStyle,
  onResetAllIslandLayouts,
  onPreviewIslandChange,
  onResetSettings,
  theme,
  onSelectSurfaceTheme,
  learningHistoryStats,
  pendingProgressSyncCount,
  isSyncingCloud,
  syncBlocked,
  progressSyncError,
  progressSyncLoading,
  onSyncNow,
  onRetryProgress,
  onExportLearningHistory,
  onClearLearningHistory,
}: SettingsModalProps) {
  const { user, learnerKey, profile, profileReady, profileError, incognito } = useAuth();
  const isOnline = useOnlineStatus();
  const [activeTab, setActiveTab] = useState<SettingsTabId>(initialTab);
  const [selectedIsland, setSelectedIsland] = useState<'all' | FloatingIslandId>('all');

  useEffect(() => {
    if (open) {
      setActiveTab(initialTab);
    }
  }, [open, initialTab]);

  useEffect(() => {
    if (!onPreviewIslandChange) return;
    if (open && activeTab === 'appearance') {
      onPreviewIslandChange(selectedIsland);
    } else {
      onPreviewIslandChange(null);
    }
    return () => onPreviewIslandChange(null);
  }, [open, activeTab, selectedIsland, onPreviewIslandChange]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const displayName =
    profile?.displayName || user?.displayName || user?.email?.split('@')[0] || null;
  const headerMeta = TAB_HEADER_META[activeTab];
  const isSignedIn = Boolean(user && !incognito);
  const sidebarSyncDisplay = resolveAccountSyncDisplayState({
    isSignedIn,
    incognito,
    isOnline,
    profileReady,
    profileError: Boolean(profileError),
    isSyncingCloud: Boolean(isSignedIn && isSyncingCloud),
    progressSyncLoading: Boolean(isSignedIn && progressSyncLoading),
    progressSyncError: Boolean(isSignedIn && progressSyncError),
    pendingProgressSyncCount: isSignedIn ? (pendingProgressSyncCount ?? 0) : 0,
    pendingHistorySyncCount: isSignedIn ? (learningHistoryStats?.pendingSyncCount ?? 0) : 0,
    lastSyncedAtMs: isSignedIn ? (learningHistoryStats?.lastSyncedAtMs ?? null) : null,
    hasHistoryStats: Boolean(learningHistoryStats),
    cloudEventsBlocked: Boolean(
      isSignedIn && (learningHistoryStats?.cloudEventsBlocked || syncBlocked)
    ),
    historySyncError: Boolean(isSignedIn && learningHistoryStats?.syncError),
    canSyncNow: isSignedIn && Boolean(onSyncNow),
    canRetryProgress: isSignedIn && Boolean(onRetryProgress),
  });

  return (
    <div
      className="fixed inset-0 z-[75] flex items-end sm:items-center justify-center sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-label="Settings"
      id="settingsModal"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-950/45 dark:bg-black/65 backdrop-blur-[3px]"
        aria-hidden="true"
        onClick={onClose}
      />

      {/* Main Split Window */}
      <div className="relative z-10 w-full sm:w-[min(94vw,840px)] h-[89dvh] sm:h-[min(86vh,640px)] rounded-t-2xl sm:rounded-2xl border border-[var(--island-border)] bg-[var(--drawer-bg)] shadow-[0_24px_64px_rgba(15,23,42,0.28)] dark:shadow-[0_28px_72px_rgba(0,0,0,0.68)] flex flex-col sm:flex-row overflow-hidden">
        {/* Mobile grab bar */}
        <div className="sheet-grab-bar sm:hidden" aria-hidden="true" onClick={onClose} />

        {/* LEFT SIDEBAR: Appearance, Board, Reading + Bottom-pinned Account */}
        <aside
          className="shrink-0 sm:w-[228px] border-b sm:border-b-0 sm:border-r border-[var(--island-border)] bg-[var(--chip-bg)]/55 p-3 sm:p-4 flex flex-row sm:flex-col items-center sm:items-stretch justify-between gap-2 overflow-x-auto sm:overflow-x-visible"
          aria-label="Settings sections"
        >
          <div className="hidden sm:block px-1 pb-1">
            <div className="text-[11px] font-semibold text-[var(--muted)]">Personalizations</div>
          </div>

          <nav
            className="flex sm:flex-col gap-1.5 shrink-0 sm:shrink"
            role="tablist"
            aria-label="Settings tabs"
          >
            {NAV_TABS.map(({ id, label, caption, Icon }) => {
              const isSelected = activeTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  id={`settingsTab-${id}`}
                  onClick={() => setActiveTab(id)}
                  className={`flex items-center gap-2.5 px-3 sm:px-3.5 py-2 sm:py-2.5 rounded-xl border text-left transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)] ${
                    isSelected
                      ? 'bg-[var(--accent-soft)] border-[var(--accent-border)] text-[var(--accent)] shadow-sm'
                      : 'bg-transparent border-transparent hover:bg-[var(--btn-hover)] text-[var(--ink)]'
                  }`}
                >
                  <Icon size={15} className="shrink-0" />
                  <div className="min-w-0">
                    <div className="text-[12.5px] font-bold leading-tight">{label}</div>
                    <div className="hidden sm:block text-[10.5px] text-[var(--muted)] truncate mt-0.5 font-normal">
                      {caption}
                    </div>
                  </div>
                </button>
              );
            })}
          </nav>

          {/* Spacer pushes account button cleanly to the bottom on desktop/tablet */}
          <div className="hidden sm:block flex-1" />

          {/* Bottom-pinned Account / Sign-in Status button */}
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'account'}
            id="settingsTabAccount"
            onClick={() => setActiveTab('account')}
            className={`sm:w-full flex items-center gap-2.5 px-3 py-2 sm:py-2.5 rounded-xl border text-left transition-colors cursor-pointer shrink-0 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)] ${
              activeTab === 'account'
                ? 'bg-[var(--accent-soft)] border-[var(--accent-border)] text-[var(--accent)] shadow-sm'
                : 'bg-[var(--bg)]/85 border-[var(--island-border)] hover:bg-[var(--btn-hover)] text-[var(--ink)]'
            }`}
          >
            <div className="relative shrink-0">
              {incognito ? (
                <div className="w-7 h-7 rounded-full bg-violet-500/15 border border-violet-500/35 flex items-center justify-center text-violet-500 dark:text-violet-300">
                  <EyeOff size={14} />
                </div>
              ) : user ? (
                user.photoURL ? (
                  <img
                    src={user.photoURL}
                    alt={displayName || 'Account'}
                    className="w-7 h-7 rounded-full object-cover border border-[var(--island-border)]"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="w-7 h-7 rounded-full bg-emerald-500/15 border border-emerald-500/35 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                    <UserCheck size={14} />
                  </div>
                )
              ) : (
                <div className="w-7 h-7 rounded-full bg-[var(--chip-bg)] border border-[var(--island-border)] flex items-center justify-center text-[var(--muted)]">
                  <UserCircle2 size={15} />
                </div>
              )}
            </div>

            <div className="min-w-0 flex-1">
              <div className="text-[12px] font-bold truncate leading-tight">
                {incognito ? 'Incognito' : user ? displayName || 'Signed in' : 'Not signed in'}
              </div>
              <div className="hidden sm:block text-[10.5px] text-[var(--muted)] truncate leading-tight mt-0.5">
                {sidebarSyncDisplay.sidebarCaption}
              </div>
            </div>
          </button>
        </aside>

        {/* RIGHT CONTENT PANE */}
        <section className="flex-1 min-w-0 min-h-0 flex flex-col">
          {/* Top header bar */}
          <header className="px-5 py-3.5 border-b border-[var(--island-border)] flex items-center justify-between gap-3 shrink-0">
            <div className="min-w-0">
              <h2 className="text-[15px] font-bold text-[var(--ink)] leading-tight">
                {headerMeta.title}
              </h2>
              <p className="text-[11.5px] text-[var(--muted)] mt-0.5 truncate sm:whitespace-normal">
                {headerMeta.subtitle}
              </p>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              {activeTab !== 'account' && (
                <button
                  type="button"
                  id="settingsResetBtn"
                  onClick={onResetSettings}
                  className="tool-btn border border-[var(--island-border)] text-[11.5px] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)]"
                  title="Reset all personalizations to defaults"
                >
                  <RotateCcw size={13} />
                  <span className="hidden sm:inline">Reset</span>
                </button>
              )}
              <button
                type="button"
                id="closeSettingsBtn"
                onClick={onClose}
                className="tool-btn icon-only border border-[var(--island-border)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)]"
                aria-label="Close settings"
              >
                <X size={16} />
              </button>
            </div>
          </header>

          {/* Single Smooth Scrollable Tab Body (no nested inner scrollbars!) */}
          <div id="settingsScrollBody" className="flex-1 min-h-0 overflow-y-auto p-5 space-y-5">
            {activeTab === 'appearance' && (
              <AppearanceTab
                settings={settings}
                theme={theme}
                selectedIsland={selectedIsland}
                onSelectIsland={setSelectedIsland}
                onSelectSurfaceTheme={onSelectSurfaceTheme}
                onUpdateSettings={onUpdateSettings}
                onUpdateIsland={onUpdateIsland}
                onResetIslandStyle={onResetIslandStyle}
              />
            )}
            {activeTab === 'board' && (
              <BoardTab
                settings={settings}
                theme={theme}
                onUpdateSettings={onUpdateSettings}
                onResetAllIslandLayouts={onResetAllIslandLayouts}
              />
            )}
            {activeTab === 'reading' && (
              <ReadingTab settings={settings} onUpdateSettings={onUpdateSettings} />
            )}
            {activeTab === 'account' && (
              <AccountTab
                key={learnerKey}
                learningHistoryStats={learningHistoryStats}
                pendingProgressSyncCount={pendingProgressSyncCount}
                isSyncingCloud={isSyncingCloud}
                syncBlocked={syncBlocked}
                progressSyncError={progressSyncError}
                progressSyncLoading={progressSyncLoading}
                onSyncNow={onSyncNow}
                onRetryProgress={onRetryProgress}
                onExportLearningHistory={onExportLearningHistory}
                onClearLearningHistory={onClearLearningHistory}
              />
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
