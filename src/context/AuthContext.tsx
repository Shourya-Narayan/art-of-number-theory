import type { User } from 'firebase/auth';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import type { ChatModelId, TutorRoleId, UserProfileDoc } from '../lib/studyStore';

const AUTH_SESSION_HINT_KEY = 'nt_has_auth_session_v1';

interface FirebaseAuthRuntime {
  auth: typeof import('../lib/firebaseAuth').auth;
  googleProvider: typeof import('../lib/firebaseAuth').googleProvider;
  onAuthStateChanged: typeof import('firebase/auth').onAuthStateChanged;
  signInWithPopup: typeof import('firebase/auth').signInWithPopup;
  signOut: typeof import('firebase/auth').signOut;
}

interface StudyStoreRuntime {
  ensureUserProfile: typeof import('../lib/studyStore').ensureUserProfile;
  updateUserPreferences: typeof import('../lib/studyStore').updateUserPreferences;
}

let authRuntimePromise: Promise<FirebaseAuthRuntime> | null = null;
let storeRuntimePromise: Promise<StudyStoreRuntime> | null = null;

function loadAuthRuntime(): Promise<FirebaseAuthRuntime> {
  if (!authRuntimePromise) {
    authRuntimePromise = Promise.all([
      import('../lib/firebaseAuth'),
      import('firebase/auth'),
    ]).then(([fb, authMod]) => ({
      auth: fb.auth,
      googleProvider: fb.googleProvider,
      onAuthStateChanged: authMod.onAuthStateChanged,
      signInWithPopup: authMod.signInWithPopup,
      signOut: authMod.signOut,
    }));
  }
  return authRuntimePromise;
}

function loadStoreRuntime(): Promise<StudyStoreRuntime> {
  if (!storeRuntimePromise) {
    storeRuntimePromise = import('../lib/studyStore').then((storeMod) => ({
      ensureUserProfile: storeMod.ensureUserProfile,
      updateUserPreferences: storeMod.updateUserPreferences,
    }));
  }
  return storeRuntimePromise;
}

function setAuthSessionHint(hasSession: boolean): void {
  try {
    if (hasSession) {
      localStorage.setItem(AUTH_SESSION_HINT_KEY, '1');
    } else {
      localStorage.removeItem(AUTH_SESSION_HINT_KEY);
    }
  } catch {
    // Ignore storage errors in private browsing modes
  }
}

async function mayHavePersistedFirebaseSession(): Promise<boolean> {
  try {
    if (localStorage.getItem(AUTH_SESSION_HINT_KEY) === '1') return true;
  } catch {
    // Ignore storage read errors
  }
  if (typeof indexedDB !== 'undefined' && typeof indexedDB.databases === 'function') {
    try {
      const dbs = await indexedDB.databases();
      return dbs.some((d) => d.name === 'firebaseLocalStorageDb');
    } catch {
      return true;
    }
  }
  return true;
}

interface AuthContextValue {
  user: User | null;
  authReady: boolean;
  profileReady: boolean;
  profileError: string | null;
  profile: UserProfileDoc | null;
  signingIn: boolean;
  incognito: boolean;
  authError: string | null;
  signInWithGoogle: () => Promise<void>;
  signOutUser: () => Promise<void>;
  retryProfile: () => void;
  enterIncognito: () => Promise<void>;
  exitIncognito: () => void;
  savePreferences: (
    patch: Partial<Pick<UserProfileDoc, 'preferredModel' | 'preferredRole' | 'theme'>>
  ) => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({
  children,
  currentTheme,
}: {
  children: ReactNode;
  currentTheme: 'light' | 'dark';
}) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [profileReady, setProfileReady] = useState(false);
  const [profileError, setProfileError] = useState<string | null>(null);
  const [profileAttempt, setProfileAttempt] = useState(0);
  const [profile, setProfile] = useState<UserProfileDoc | null>(null);
  const [signingIn, setSigningIn] = useState(false);
  const [incognito, setIncognito] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const authUnsubRef = useRef<(() => void) | null>(null);
  const mountedRef = useRef(true);

  const ensureAuthListener = useCallback(async (): Promise<FirebaseAuthRuntime> => {
    const rt = await loadAuthRuntime();
    if (mountedRef.current && !authUnsubRef.current) {
      authUnsubRef.current = rt.onAuthStateChanged(rt.auth, (nextUser) => {
        setAuthSessionHint(Boolean(nextUser));
        setUser(nextUser);
        setAuthReady(true);
        setProfile(null);
        setProfileReady(false);
        setProfileError(null);
      });
    }
    return rt;
  }, []);

  // Only load Firebase Auth on startup if a persisted session may exist.
  // Fresh guests download 0 KB of Firebase Auth and 0 KB of Firestore.
  useEffect(() => {
    mountedRef.current = true;
    let idleId: number | null = null;
    let timerId: ReturnType<typeof setTimeout> | null = null;

    const connect = () => {
      void mayHavePersistedFirebaseSession()
        .then((hasSession) => {
          if (!mountedRef.current) return;
          if (!hasSession) {
            setAuthReady(true);
            return;
          }
          return ensureAuthListener().then(() => undefined);
        })
        .catch(() => {
          if (mountedRef.current) setAuthReady(true);
        });
    };

    type IdleWindow = Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    const win: IdleWindow | undefined = typeof window !== 'undefined' ? window : undefined;

    if (win && typeof win.requestIdleCallback === 'function') {
      idleId = win.requestIdleCallback(connect, { timeout: 600 });
    } else {
      timerId = globalThis.setTimeout(connect, 180);
    }

    return () => {
      mountedRef.current = false;
      authUnsubRef.current?.();
      authUnsubRef.current = null;
      if (idleId !== null && win && typeof win.cancelIdleCallback === 'function') {
        win.cancelIdleCallback(idleId);
      }
      if (timerId !== null) {
        globalThis.clearTimeout(timerId);
      }
    };
  }, [ensureAuthListener]);

  // Firestore SDK is loaded ONLY when an authenticated user is present.
  useEffect(() => {
    if (!authReady || !user) return;
    let cancelled = false;
    setProfileReady(false);
    setProfileError(null);
    void loadStoreRuntime()
      .then((store) =>
        store.ensureUserProfile(user, {
          preferredModel: 'gemini-4-hydrogen',
          preferredRole: 'socratic',
          theme: currentTheme,
        })
      )
      .then((doc) => {
        if (!cancelled) {
          setProfile(doc);
          setProfileReady(true);
          setProfileError(null);
          setAuthError(null);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          const message = err instanceof Error ? err.message : 'Unable to sync learner profile.';
          setAuthError(message);
          setProfileError(message);
          setProfileReady(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [authReady, user, profileAttempt]); // Intentionally omit currentTheme to avoid re-running profile bootstrap on theme toggle

  const signInWithGoogle = useCallback(async () => {
    setSigningIn(true);
    setAuthError(null);
    setIncognito(false);
    try {
      const rt = await ensureAuthListener();
      await rt.signInWithPopup(rt.auth, rt.googleProvider);
      setAuthSessionHint(true);
    } catch (err) {
      const code = (err as { code?: string })?.code;
      if (code !== 'auth/popup-closed-by-user' && code !== 'auth/cancelled-popup-request') {
        setAuthError(err instanceof Error ? err.message : 'Google sign-in failed.');
      }
    } finally {
      setSigningIn(false);
    }
  }, [ensureAuthListener]);

  const retryProfile = useCallback(() => {
    setProfileError(null);
    setAuthError(null);
    setProfileAttempt((count) => count + 1);
  }, []);

  const signOutUser = useCallback(async () => {
    setAuthError(null);
    try {
      const rt = await ensureAuthListener();
      await rt.signOut(rt.auth);
      setAuthSessionHint(false);
      setProfile(null);
      setProfileReady(false);
      setProfileError(null);
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Sign-out failed.');
    }
  }, [ensureAuthListener]);

  const enterIncognito = useCallback(async () => {
    setAuthError(null);
    if (authRuntimePromise) {
      try {
        const rt = await authRuntimePromise;
        if (rt.auth.currentUser) {
          await rt.signOut(rt.auth);
          setAuthSessionHint(false);
        }
      } catch (err) {
        setAuthError(
          err instanceof Error ? err.message : 'Could not sign out before entering incognito.'
        );
        return;
      }
    }
    setProfile(null);
    setProfileReady(false);
    setProfileError(null);
    setIncognito(true);
  }, []);

  const exitIncognito = useCallback(() => {
    setIncognito(false);
  }, []);

  const savePreferences = useCallback(
    async (patch: Partial<Pick<UserProfileDoc, 'preferredModel' | 'preferredRole' | 'theme'>>) => {
      if (!user || !profileReady || incognito) return;
      setProfile((prev) => (prev ? { ...prev, ...patch } : prev));
      try {
        const store = await loadStoreRuntime();
        await store.updateUserPreferences(user.uid, patch);
      } catch (err) {
        setAuthError(err instanceof Error ? err.message : 'Failed to save preferences.');
      }
    },
    [user, profileReady, incognito]
  );

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      authReady,
      profileReady,
      profileError,
      profile,
      signingIn,
      incognito,
      authError,
      signInWithGoogle,
      signOutUser,
      retryProfile,
      enterIncognito,
      exitIncognito,
      savePreferences,
    }),
    [
      user,
      authReady,
      profileReady,
      profileError,
      profile,
      signingIn,
      incognito,
      authError,
      signInWithGoogle,
      signOutUser,
      retryProfile,
      enterIncognito,
      exitIncognito,
      savePreferences,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}

export type { ChatModelId, TutorRoleId };
