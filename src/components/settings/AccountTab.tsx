import { EyeOff, LogIn, LogOut, ShieldCheck, UserCheck, UserCircle2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export function AccountTab() {
  const {
    user,
    profile,
    signingIn,
    incognito,
    authError,
    signInWithGoogle,
    signOutUser,
    enterIncognito,
    exitIncognito,
  } = useAuth();

  const displayName =
    profile?.displayName || user?.displayName || user?.email?.split('@')[0] || null;
  const email = profile?.email || user?.email || null;

  return (
    <div className="space-y-4">
      {authError && (
        <div className="px-3.5 py-2.5 rounded-xl bg-red-500/10 border border-red-500/30 text-[12px] text-red-600 dark:text-red-400">
          {authError}
        </div>
      )}

      {/* Primary Account Status Card */}
      <div className="p-5 rounded-2xl border border-[var(--island-border)] bg-[var(--bg)]/90 space-y-4">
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
              {incognito
                ? 'Signed out · Cloud sync & local preference saving paused for this session.'
                : user
                  ? email || 'Signed in with Google · Cloud notes & progress synced.'
                  : 'Sign in with Google to sync notes, study progress, and preferences across devices.'}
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
                className="tool-btn border border-[var(--island-border)] bg-[var(--chip-bg)] hover:border-red-400/50 hover:text-red-500 px-3.5 h-9 text-[12.5px] font-bold"
              >
                <LogOut size={14} />
                <span>Sign out</span>
              </button>
              <button
                type="button"
                id="settingsGoIncognitoBtn"
                onClick={() => void enterIncognito()}
                className="tool-btn border border-violet-500/35 bg-violet-500/12 text-violet-600 dark:text-violet-300 px-3.5 h-9 text-[12.5px] font-bold"
              >
                <EyeOff size={14} />
                <span>Sign out &amp; Go Incognito</span>
              </button>
            </>
          ) : incognito ? (
            <>
              <button
                type="button"
                id="settingsExitIncognitoBtn"
                onClick={exitIncognito}
                className="tool-btn active px-3.5 h-9 text-[12.5px] font-bold"
              >
                <ShieldCheck size={14} />
                <span>Exit Incognito</span>
              </button>
              <button
                type="button"
                id="settingsSignInBtn"
                disabled={signingIn}
                onClick={() => void signInWithGoogle()}
                className="tool-btn border border-[var(--island-border)] bg-[var(--chip-bg)] px-3.5 h-9 text-[12.5px] font-bold"
              >
                <LogIn size={14} />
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
                className="tool-btn active px-3.5 h-9 text-[12.5px] font-bold"
              >
                <LogIn size={14} />
                <span>{signingIn ? 'Signing in…' : 'Sign in with Google'}</span>
              </button>
              <button
                type="button"
                id="settingsGoIncognitoBtn"
                onClick={() => void enterIncognito()}
                className="tool-btn border border-violet-500/35 bg-violet-500/12 text-violet-600 dark:text-violet-300 px-3.5 h-9 text-[12.5px] font-bold"
              >
                <EyeOff size={14} />
                <span>Go Incognito</span>
              </button>
            </>
          )}
        </div>
      </div>

      {/* Clear Account & Sync Status Breakdown */}
      <div className="p-4 rounded-xl border border-[var(--island-border)] bg-[var(--bg)]/85 space-y-2.5">
        <div className="text-[12px] font-bold text-[var(--ink)]">Session Status</div>
        <div className="divide-y divide-[var(--island-border)] text-[12.5px]">
          <div className="py-2 flex items-center justify-between gap-2">
            <span className="text-[var(--muted)]">Google Account</span>
            <span className="font-bold text-[var(--ink)] truncate max-w-[60%]">
              {user && !incognito ? email || displayName || 'Signed in' : 'Not signed in'}
            </span>
          </div>
          <div className="py-2 flex items-center justify-between gap-2">
            <span className="text-[var(--muted)]">Cloud Notes &amp; Progress</span>
            <span
              className={`font-bold ${
                user && !incognito
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : 'text-[var(--muted)]'
              }`}
            >
              {user && !incognito ? 'Synced' : 'Saved locally'}
            </span>
          </div>
          <div className="py-2 flex items-center justify-between gap-2">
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
      </div>
    </div>
  );
}
