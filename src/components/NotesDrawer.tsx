import 'katex/dist/katex.min.css';
import { BookmarkCheck, LogIn, LogOut, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { getContentId } from '../data/contentIdentity';
import type { ProofItemData, ProofSummary } from '../data/types';
import type { ProofProgressDoc } from '../lib/studyStore';
import { ProgressNotesTab } from './ProgressNotesTab';

interface NotesDrawerProps {
  open: boolean;
  activeItem: ProofItemData;
  progressState: 'loading' | 'ready' | 'error';
  onRetryProgress: () => void;
  progressMap: Record<string, ProofProgressDoc>;
  onClose: () => void;
  onProgressUpdated: (doc: ProofProgressDoc) => void;
  onSelectProofItem: (item: ProofSummary) => void;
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
}: NotesDrawerProps) {
  const {
    user,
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
                  ? `${profile?.displayName || user.displayName || user.email} · Cloud synced`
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
                className="tool-btn h-8 px-2 text-xs"
                onClick={() => void signOutUser()}
                title="Sign out"
                aria-label="Sign out"
              >
                <LogOut size={14} />
                <span className="hidden sm:inline">Sign out</span>
              </button>
            ) : (
              <button
                type="button"
                disabled={signingIn}
                className="tool-btn active h-8 px-2.5 text-xs"
                onClick={() => void signInWithGoogle()}
                aria-label="Sign in with Google"
              >
                <LogIn size={14} />
                <span>{signingIn ? 'Signing in…' : 'Sign in'}</span>
              </button>
            )}
            <button
              type="button"
              className="tool-btn icon-only"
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

        {/* Notes & Progress Body */}
        <div key={user?.uid ?? null} className="flex-1 min-h-0 px-4 py-3 overflow-hidden">
          {user && progressState === 'loading' && (
            <p role="status" className="text-xs text-[var(--muted)]">
              Loading saved notes…
            </p>
          )}
          {user && progressState === 'error' && (
            <div role="alert" className="space-y-2 text-xs text-[var(--muted)]">
              <p>Unable to load saved notes.</p>
              <button type="button" className="tool-btn" onClick={onRetryProgress}>
                Retry
              </button>
            </div>
          )}
          {(!user || progressState === 'ready') && (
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
            />
          )}
        </div>
      </aside>
    </>
  );
}
