import { BarChart3, BookmarkCheck, LogIn, LogOut, X } from 'lucide-react';
import { Suspense, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { getContentId, type ContentId } from '../data/contentIdentity';
import type { ProofItemData, ProofSummary } from '../data/types';
import type {
  ConfidenceLevel,
  ItemLearningSummary,
  LearningEvent,
} from '../engine/learningHistory';
import type { CreateCustomGuidedSessionParams } from '../engine/sessionLifecycle';
import type { ProofProgressDoc } from '../lib/studyStore';
import type { UseProofProgressResult } from '../hooks/useProofProgress';
import { ChunkBoundary, ChunkFallbackNotice, createRetryableLazy } from './ChunkBoundary';
import { ProgressNotesTab } from './ProgressNotesTab';

const StudyInsightsTab = createRetryableLazy(() =>
  import('./StudyInsightsTab').then((m) => ({ default: m.StudyInsightsTab }))
);

export interface NotesDrawerProps {
  open: boolean;
  activeItem: ProofItemData;
  progressState: 'loading' | 'ready' | 'error';
  onRetryProgress: () => void;
  progressMap: Record<string, ProofProgressDoc>;
  onClose: () => void;
  onProgressUpdated: UseProofProgressResult['handleProgressUpdated'];
  onSelectProofItem: (item: ProofSummary) => void;
  learningSummaries?: Readonly<Record<ContentId, ItemLearningSummary>>;
  learningEvents?: readonly LearningEvent[];
  onRecordConfidence?: (confidence: ConfidenceLevel) => void;
  onStartCustomSession?: (params: CreateCustomGuidedSessionParams) => void;
  onOpenConceptSearch?: (query: string) => void;
}

export function NotesDrawer({
  open,
  activeItem,
  progressMap,
  progressState,
  onRetryProgress,
  onClose,
  onProgressUpdated,
  onSelectProofItem,
  learningSummaries,
  learningEvents,
  onRecordConfidence,
  onStartCustomSession,
  onOpenConceptSearch,
}: NotesDrawerProps) {
  const [drawerTab, setDrawerTab] = useState<'notes' | 'insights'>('notes');
  const {
    user,
    learnerKey,
    profile,
    profileReady,
    signingIn,
    incognito,
    authError,
    signInWithGoogle,
    signOutUser,
  } = useAuth();

  if (!open) return null;

  return (
    <>
      <div
        className="drawer-backdrop xl:hidden"
        aria-hidden="true"
        onClick={onClose}
      />
      <aside
        id="notesDrawer"
        aria-label="Notes"
        className="mobile-bottom-sheet fixed right-[14px] bottom-[14px] w-[min(440px,calc(100vw-24px))] z-[46] rounded-[16px] border border-[var(--island-border)] flex flex-col overflow-hidden"
        style={{
          top: 'var(--toolbar-bottom)',
          background: 'var(--drawer-bg)',
          boxShadow: '0 18px 48px rgba(15, 23, 42, 0.22)',
          backdropFilter: 'blur(18px)',
          WebkitBackdropFilter: 'blur(18px)',
        }}
      >
        <div className="sheet-grab-bar sm:hidden" aria-hidden="true" onClick={onClose} />

        {/* Header + Account Bar */}
        <div className="px-4 py-3 border-b border-[var(--island-border)] flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            <BookmarkCheck size={16} className="text-[var(--accent)] shrink-0" />
            <div className="min-w-0">
              <h2 className="text-sm font-bold text-[var(--ink)] leading-tight truncate">
                Notes
              </h2>
              <p className="text-[11px] text-[var(--muted)] truncate">
                {user
                  ? (profile?.displayName || user.displayName || user.email || 'Signed in')
                  : incognito
                    ? 'Incognito · Not saved'
                    : 'Saved on this device · Sign in to sync'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            {user ? (
              <button
                type="button"
                className="tool-btn h-8 px-2 text-xs focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)]"
                onClick={() => void signOutUser()}
                title="Sign out"
                aria-label="Sign out"
              >
                <LogOut size={14} />
                <span className="hidden sm:inline">Sign out</span>
              </button>
            ) : incognito ? null : (
              <button
                type="button"
                disabled={signingIn}
                className="tool-btn active h-8 px-2.5 text-xs focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)]"
                onClick={() => void signInWithGoogle()}
                aria-label="Sign in with Google"
              >
                <LogIn size={14} />
                <span>{signingIn ? 'Signing in…' : 'Sign in'}</span>
              </button>
            )}
            <button
              type="button"
              className="tool-btn icon-only focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)]"
              onClick={onClose}
              aria-label="Close Notes"
              title="Close Notes (Esc)"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {authError && (
          <div
            role="alert"
            className="px-4 py-2 text-[11px] text-[var(--red)] border-b border-[var(--island-border)] bg-[var(--chip-bg)]"
          >
            {authError}
          </div>
        )}

        {/* Drawer View Switcher: Proof Notes vs Study Insights */}
        <div
          className="px-4 py-2 border-b border-[var(--island-border)] flex items-center gap-1.5 shrink-0"
          role="tablist"
          aria-label="Notes drawer views"
        >
          <button
            type="button"
            role="tab"
            id="notesDrawerProofTabBtn"
            aria-selected={drawerTab === 'notes'}
            onClick={() => setDrawerTab('notes')}
            className={`step-pill flex-1 justify-center ${drawerTab === 'notes' ? 'active' : ''}`}
          >
            <BookmarkCheck size={12} />
            <span>Proof Notes</span>
          </button>
          <button
            type="button"
            role="tab"
            id="notesDrawerInsightsTabBtn"
            aria-selected={drawerTab === 'insights'}
            onClick={() => setDrawerTab('insights')}
            className={`step-pill flex-1 justify-center ${drawerTab === 'insights' ? 'active' : ''}`}
          >
            <BarChart3 size={12} />
            <span>Insights &amp; Mistakes</span>
          </button>
        </div>

        {/* Notes & Insights Body */}
        <div
          key={learnerKey}
          className="flex-1 min-h-0 px-4 py-3 overflow-y-auto"
        >
          {drawerTab === 'notes' ? (
            <>
              {user && progressState === 'loading' && (
                <p role="status" className="text-xs text-[var(--muted)]">
                  Checking for notes from your other devices…
                </p>
              )}
              {user && progressState === 'error' && (
                <div role="alert" className="space-y-2 text-xs text-[var(--muted)]">
                  <p>Cloud sync is unavailable. You can still edit notes on this device.</p>
                  <button
                    type="button"
                    className="tool-btn focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)]"
                    onClick={onRetryProgress}
                  >
                    Retry
                  </button>
                </div>
              )}
              <ProgressNotesTab
                key={getContentId(activeItem)}
                activeItem={activeItem}
                uid={user?.uid ?? null}
                profileReady={profileReady}
                incognito={incognito}
                progressMap={progressMap}
                onProgressUpdated={onProgressUpdated}
                onSelectProofItem={onSelectProofItem}
                onRequestSignIn={() => void signInWithGoogle()}
                learningSummaries={learningSummaries}
                learningEvents={learningEvents}
                onRecordConfidence={onRecordConfidence}
              />
            </>
          ) : (
            <ChunkBoundary
              onReset={StudyInsightsTab.reset}
              fallback={({ error, isChunkError, isOffline, retry }) => (
                <div className="py-2">
                  <ChunkFallbackNotice
                    feature="Study Insights"
                    error={error}
                    isChunkError={isChunkError}
                    isOffline={isOffline}
                    onRetry={retry}
                  />
                </div>
              )}
            >
              <Suspense
                fallback={
                  <p role="status" className="text-xs text-[var(--muted)] py-4 text-center">
                    Loading study insights…
                  </p>
                }
              >
                <StudyInsightsTab
                  learningSummaries={learningSummaries}
                  learningEvents={learningEvents}
                  progressMap={progressMap}
                  onSelectProofItem={onSelectProofItem}
                  onStartCustomSession={onStartCustomSession}
                  onOpenConceptSearch={onOpenConceptSearch}
                />
              </Suspense>
            </ChunkBoundary>
          )}
        </div>
      </aside>
    </>
  );
}
