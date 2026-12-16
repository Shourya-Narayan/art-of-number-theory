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

export const AUTH_SESSION_HINT_KEY = 'nt_has_auth_session_v1';

export type PreferencePatch = Partial<
  Pick<UserProfileDoc, 'preferredModel' | 'preferredRole' | 'theme'>
>;

export interface FirebaseAuthRuntime {
  auth: typeof import('../lib/firebaseAuth').auth;
  googleProvider: typeof import('../lib/firebaseAuth').googleProvider;
  onAuthStateChanged: (
    auth: typeof import('../lib/firebaseAuth').auth,
    next: (user: User | null) => void
  ) => () => void;
  signInWithPopup: (
    auth: typeof import('../lib/firebaseAuth').auth,
    provider: typeof import('../lib/firebaseAuth').googleProvider
  ) => Promise<{ user?: User | null } | void>;
  signOut: (auth: typeof import('../lib/firebaseAuth').auth) => Promise<void>;
}

export interface StudyStoreRuntime {
  ensureUserProfile: typeof import('../lib/studyStore').ensureUserProfile;
  updateUserPreferences: (uid: string, patch: PreferencePatch) => Promise<void>;
}

export interface PersistedSessionProbeResult {
  shouldLoadAuth: boolean;
  hasPersistedHint: boolean;
}

export interface AuthProviderRuntimeDeps {
  loadAuthRuntime?: () => Promise<FirebaseAuthRuntime>;
  loadStoreRuntime?: () => Promise<StudyStoreRuntime>;
  probePersistedSession?: () => Promise<PersistedSessionProbeResult>;
  getAuthSessionHint?: () => boolean;
  setAuthSessionHint?: (hasSession: boolean) => void;
  isOnline?: () => boolean;
  getVisibilityState?: () => DocumentVisibilityState;
  scheduleStartup?: (callback: () => void) => () => void;
}

export type AuthErrorOperation =
  | 'restore'
  | 'profile'
  | 'sign_in'
  | 'sign_out'
  | 'enter_incognito'
  | 'preferences';

export type AuthErrorKind =
  | 'offline'
  | 'permission_denied'
  | 'popup_blocked'
  | 'cancelled'
  | 'unauthenticated'
  | 'rate_limited'
  | 'unknown';

let authRuntimePromise: Promise<FirebaseAuthRuntime> | null = null;
let storeRuntimePromise: Promise<StudyStoreRuntime> | null = null;

function loadAuthRuntime(): Promise<FirebaseAuthRuntime> {
  if (!authRuntimePromise) {
    authRuntimePromise = Promise.all([
      import('../lib/firebaseAuth'),
      import('firebase/auth'),
    ])
      .then(([fb, authMod]): FirebaseAuthRuntime => ({
        auth: fb.auth,
        googleProvider: fb.googleProvider,
        onAuthStateChanged: (authInstance, next) =>
          authMod.onAuthStateChanged(authInstance, next),
        signInWithPopup: (authInstance, provider) =>
          authMod.signInWithPopup(authInstance, provider),
        signOut: (authInstance) => authMod.signOut(authInstance),
      }))
      .catch((err) => {
        authRuntimePromise = null;
        throw err;
      });
  }
  return authRuntimePromise;
}

function loadStoreRuntime(): Promise<StudyStoreRuntime> {
  if (!storeRuntimePromise) {
    storeRuntimePromise = import('../lib/studyStore')
      .then((storeMod) => ({
        ensureUserProfile: storeMod.ensureUserProfile,
        updateUserPreferences: storeMod.updateUserPreferences,
      }))
      .catch((err) => {
        storeRuntimePromise = null;
        throw err;
      });
  }
  return storeRuntimePromise;
}

function defaultIsOnline(): boolean {
  return typeof navigator === 'undefined' || navigator.onLine !== false;
}

function defaultGetVisibilityState(): DocumentVisibilityState {
  if (typeof document === 'undefined') return 'visible';
  return document.visibilityState ?? 'visible';
}

function getDefaultStorage(): Storage | null {
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

export function readAuthSessionHint(
  storage: Pick<Storage, 'getItem'> | null = getDefaultStorage()
): boolean {
  if (!storage) return false;
  try {
    return storage.getItem(AUTH_SESSION_HINT_KEY) === '1';
  } catch {
    return false;
  }
}

export function writeAuthSessionHint(
  hasSession: boolean,
  storage: Pick<Storage, 'setItem' | 'removeItem'> | null = getDefaultStorage()
): void {
  if (!storage) return;
  try {
    if (hasSession) {
      storage.setItem(AUTH_SESSION_HINT_KEY, '1');
    } else {
      storage.removeItem(AUTH_SESSION_HINT_KEY);
    }
  } catch {
    // Ignore storage errors in private browsing modes
  }
}

export async function probePersistedFirebaseSession(options?: {
  storage?: Pick<Storage, 'getItem'> | null;
  listDatabases?: () => Promise<Array<{ name?: string }>>;
}): Promise<PersistedSessionProbeResult> {
  const storage = options?.storage === undefined ? getDefaultStorage() : options.storage;
  if (readAuthSessionHint(storage)) {
    return { shouldLoadAuth: true, hasPersistedHint: true };
  }

  const listDatabases =
    options?.listDatabases ??
    (typeof indexedDB !== 'undefined' && typeof indexedDB.databases === 'function'
      ? () => indexedDB.databases()
      : undefined);

  if (listDatabases) {
    try {
      const dbs = await listDatabases();
      const hasFirebaseDb = Array.isArray(dbs)
        ? dbs.some((dbInfo) => dbInfo?.name === 'firebaseLocalStorageDb')
        : false;
      return { shouldLoadAuth: hasFirebaseDb, hasPersistedHint: hasFirebaseDb };
    } catch {
      return { shouldLoadAuth: true, hasPersistedHint: false };
    }
  }

  // Legacy browsers without indexedDB.databases() may still hold an un-hinted IndexedDB session,
  // while headless/Node environments without indexedDB have no persisted Firebase session.
  const hasIndexedDb = typeof indexedDB !== 'undefined';
  return { shouldLoadAuth: hasIndexedDb, hasPersistedHint: false };
}

const MAX_ERROR_INSPECT_DEPTH = 4;

function classifyNormalizedCodeOrText(raw: string): AuthErrorKind {
  const text = raw.trim().toLowerCase();
  if (!text) return 'unknown';
  if (/popup-closed-by-user|cancelled-popup-request/.test(text)) return 'cancelled';
  if (text.includes('popup-blocked')) return 'popup_blocked';
  if (/permission[-_]denied|missing or insufficient permissions|unauthorized-domain/.test(text)) return 'permission_denied';
  if (/too-many-requests|resource-exhausted/.test(text)) return 'rate_limited';
  if (/unauthenticated|user-token-expired|invalid-user-token|user-disabled/.test(text)) return 'unauthenticated';
  if (/network-request-failed|unavailable|failed to fetch|importing a module script failed|dynamically imported module|chunkloaderror|networkerror|err_internet_disconnected|offline/.test(text)) return 'offline';
  return 'unknown';
}

function inspectAuthError(
  error: unknown,
  seen: Set<unknown>,
  depth: number
): AuthErrorKind {
  if (!error || depth > MAX_ERROR_INSPECT_DEPTH) return 'unknown';

  if (typeof error === 'string') {
    const trimmed = error.trim();
    if (trimmed.startsWith('{')) {
      try {
        const parsed = JSON.parse(trimmed) as unknown;
        if (parsed && typeof parsed === 'object') {
          return inspectAuthError(parsed, seen, depth + 1);
        }
      } catch {
        // Ignore invalid JSON and classify from normalized signal text below
      }
    }
    return classifyNormalizedCodeOrText(trimmed);
  }

  if (typeof error !== 'object') return 'unknown';
  if (seen.has(error)) return 'unknown';
  seen.add(error);

  const record = error as Record<string, unknown>;
  if (typeof record.code === 'string') {
    const fromCode = classifyNormalizedCodeOrText(record.code);
    if (fromCode !== 'unknown') return fromCode;
  }
  if (record.name === 'ChunkLoadError') {
    return 'offline';
  }
  // Inspect nested error/message/cause only for classification; never inspect authInfo/path/email/uid.
  for (const nested of [record.error, record.message, record.cause]) {
    if (nested !== undefined) {
      const kind = inspectAuthError(nested, seen, depth + 1);
      if (kind !== 'unknown') return kind;
    }
  }
  return 'unknown';
}

/**
 * Classifies Firebase Auth, Firestore, handleFirestoreError JSON, and chunk errors
 * without ever surfacing raw error payloads.
 */
export function classifyAuthError(error: unknown, isOnline = true): AuthErrorKind {
  const detected = inspectAuthError(error, new Set<unknown>(), 0);
  if (detected !== 'unknown') return detected;
  return isOnline ? 'unknown' : 'offline';
}

export function isCancelledAuthError(error: unknown): boolean {
  return classifyAuthError(error, true) === 'cancelled';
}

/**
 * Maps an auth or profile error to a safe static user message, never exposing
 * raw Firebase JSON, emails, UIDs, paths, or stack traces.
 */
export function formatSafeAuthError(
  error: unknown,
  operation: AuthErrorOperation,
  options?: { isOnline?: boolean }
): string {
  const isOnline = options?.isOnline ?? defaultIsOnline();
  const kind = classifyAuthError(error, isOnline);

  switch (operation) {
    case 'restore':
      return kind === 'offline' || !isOnline
        ? 'Your signed-in account cannot be restored while offline. Using guest mode on this device until you reconnect.'
        : 'Your signed-in account cannot be restored right now. Using guest mode on this device until you reconnect.';
    case 'profile':
      if (kind === 'offline' || !isOnline) {
        return 'Cloud profile sync is paused while offline. Your work stays on this device until you reconnect.';
      }
      if (kind === 'permission_denied') {
        return 'Cloud profile sync was denied by server permissions. Your work stays on this device.';
      }
      if (kind === 'unauthenticated') {
        return 'Your session needs to be refreshed. Please sign in again to sync your profile.';
      }
      return 'Unable to load your cloud profile right now. Your work stays on this device.';
    case 'sign_in':
      if (kind === 'offline' || !isOnline) {
        return 'Google sign-in is unavailable while offline. Reconnect and try again.';
      }
      if (kind === 'popup_blocked') {
        return 'Google sign-in popup was blocked by your browser. Allow popups for this site and try again.';
      }
      if (kind === 'rate_limited') {
        return 'Too many sign-in attempts. Please wait a moment and try again.';
      }
      if (kind === 'permission_denied') {
        return 'Google sign-in is not authorized for this site address.';
      }
      return 'Google sign-in could not be completed. Please try again.';
    case 'sign_out':
      if (kind === 'offline' || !isOnline) {
        return 'Cannot complete sign-out while offline. Reconnect and try again.';
      }
      return 'Sign-out could not be completed. Please try again.';
    case 'enter_incognito':
      if (kind === 'offline' || !isOnline) {
        return 'Could not finish signing out while offline before entering Incognito. Reconnect and try again.';
      }
      return 'Could not sign out before entering Incognito. Please try again.';
    case 'preferences':
      if (kind === 'offline' || !isOnline) {
        return 'Preferences are kept on this device. Cloud sync will resume when you reconnect.';
      }
      if (kind === 'permission_denied') {
        return 'Cloud preferences could not be saved due to permissions. Your setting stays on this device.';
      }
      return 'Could not save cloud preferences right now. Your setting stays on this device.';
  }
}

function defaultScheduleStartup(callback: () => void): () => void {
  type IdleWindow = Window & {
    requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
    cancelIdleCallback?: (id: number) => void;
  };
  const win: IdleWindow | undefined = typeof window !== 'undefined' ? window : undefined;

  if (win && typeof win.requestIdleCallback === 'function') {
    const idleId = win.requestIdleCallback(callback, { timeout: 600 });
    return () => {
      if (typeof win.cancelIdleCallback === 'function') {
        win.cancelIdleCallback(idleId);
      }
    };
  }
  const timerId = globalThis.setTimeout(callback, 180);
  return () => {
    globalThis.clearTimeout(timerId);
  };
}

export interface AuthContextValue {
  user: User | null;
  /** Stable across profile loading, retries and preference changes. */
  learnerKey: string;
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
  savePreferences: (patch: PreferencePatch) => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

interface PendingPreferenceSave {
  uid: string;
  epoch: number;
  patch: PreferencePatch;
}

export function AuthProvider({
  children,
  currentTheme,
  runtimeDeps,
}: {
  children: ReactNode;
  currentTheme: 'light' | 'dark';
  runtimeDeps?: Partial<AuthProviderRuntimeDeps>;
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

  const runtimeDepsRef = useRef(runtimeDeps);
  runtimeDepsRef.current = runtimeDeps;
  const currentThemeRef = useRef(currentTheme);
  currentThemeRef.current = currentTheme;

  const mountedRef = useRef(true);
  const authUnsubRef = useRef<(() => void) | null>(null);
  const instanceAuthRuntimeRef = useRef<Promise<FirebaseAuthRuntime> | null>(null);
  const instanceStoreRuntimeRef = useRef<Promise<StudyStoreRuntime> | null>(null);

  const sessionEpochRef = useRef(0);
  const activeUidRef = useRef<string | null>(null);
  const userRef = useRef<User | null>(null);
  const incognitoRef = useRef(false);
  const authReadyRef = useRef(false);
  const profileReadyRef = useRef(false);

  const signInSeqRef = useRef(0);
  const signOutSeqRef = useRef(0);
  const incognitoSeqRef = useRef(0);
  const prefSaveSeqRef = useRef(0);
  const pendingPrefRef = useRef<PendingPreferenceSave | null>(null);

  const authCheckedOnceRef = useRef(false);
  const authRecoveryPendingRef = useRef(false);
  const restoreErrorActiveRef = useRef(false);
  const authConnectInFlightRef = useRef(false);
  const authConnectSawOnlineRef = useRef(false);
  const connectAttemptIdRef = useRef(0);

  const profileRetryNeededRef = useRef(false);
  const profileInFlightRef = useRef(false);
  const profileSawOnlineInFlightRef = useRef(false);
  const profileFailedOfflineRef = useRef(false);

  const checkOnline = useCallback((): boolean => {
    const override = runtimeDepsRef.current?.isOnline;
    return override ? override() : defaultIsOnline();
  }, []);

  const getVisibility = useCallback((): DocumentVisibilityState => {
    const override = runtimeDepsRef.current?.getVisibilityState;
    return override ? override() : defaultGetVisibilityState();
  }, []);

  const readHint = useCallback((): boolean => {
    const override = runtimeDepsRef.current?.getAuthSessionHint;
    return override ? override() : readAuthSessionHint();
  }, []);

  const writeHint = useCallback((hasSession: boolean): void => {
    const override = runtimeDepsRef.current?.setAuthSessionHint;
    if (override) {
      override(hasSession);
    } else {
      writeAuthSessionHint(hasSession);
    }
  }, []);

  const probeSession = useCallback((): Promise<PersistedSessionProbeResult> => {
    const override = runtimeDepsRef.current?.probePersistedSession;
    return override ? override() : probePersistedFirebaseSession();
  }, []);

  const hasAuthRuntimeLoaded = useCallback((): boolean => {
    if (runtimeDepsRef.current?.loadAuthRuntime) {
      return instanceAuthRuntimeRef.current !== null;
    }
    return authRuntimePromise !== null || instanceAuthRuntimeRef.current !== null;
  }, []);

  const loadCachedRuntime = useCallback(
    <T,>(
      cacheRef: { current: Promise<T> | null },
      override: (() => Promise<T>) | undefined,
      fallback: () => Promise<T>
    ): Promise<T> => {
      if (!override) {
        return fallback();
      }
      if (!cacheRef.current) {
        let raw: Promise<T>;
        try {
          raw = Promise.resolve(override());
        } catch (err) {
          return Promise.reject(err);
        }
        const wrapped: Promise<T> = raw.catch((err) => {
          if (cacheRef.current === wrapped) {
            cacheRef.current = null;
          }
          throw err;
        });
        cacheRef.current = wrapped;
      }
      return cacheRef.current;
    },
    []
  );

  const loadAuth = useCallback((): Promise<FirebaseAuthRuntime> => {
    return loadCachedRuntime(
      instanceAuthRuntimeRef,
      runtimeDepsRef.current?.loadAuthRuntime,
      loadAuthRuntime
    );
  }, [loadCachedRuntime]);

  const loadStore = useCallback((): Promise<StudyStoreRuntime> => {
    return loadCachedRuntime(
      instanceStoreRuntimeRef,
      runtimeDepsRef.current?.loadStoreRuntime,
      loadStoreRuntime
    );
  }, [loadCachedRuntime]);

  const clearTransientProfileState = useCallback(() => {
    pendingPrefRef.current = null;
    profileRetryNeededRef.current = false;
    profileFailedOfflineRef.current = false;
    profileSawOnlineInFlightRef.current = false;
    profileInFlightRef.current = false;
    profileReadyRef.current = false;
    setProfile(null);
    setProfileReady(false);
    setProfileError(null);
  }, []);

  const commitAuthIdentity = useCallback(
    (nextUser: User | null) => {
      const prevUid = activeUidRef.current;
      const nextUid = nextUser?.uid ?? null;
      const hadRestoreError = restoreErrorActiveRef.current;

      writeHint(Boolean(nextUser));
      authCheckedOnceRef.current = true;
      authRecoveryPendingRef.current = false;
      restoreErrorActiveRef.current = false;
      authReadyRef.current = true;
      setAuthReady(true);

      if (prevUid !== nextUid) {
        sessionEpochRef.current += 1;
        clearTransientProfileState();
        activeUidRef.current = nextUid;
        userRef.current = nextUser;
        if (nextUid !== null) {
          signOutSeqRef.current += 1;
        }
        setUser(nextUser);
        setAuthError(null);
        return;
      }

      if (nextUser && userRef.current !== nextUser) {
        userRef.current = nextUser;
        setUser(nextUser);
      }
      if (hadRestoreError) {
        setAuthError(null);
      }
    },
    [clearTransientProfileState, writeHint]
  );

  const attachAuthListener = useCallback(
    (rt: FirebaseAuthRuntime): void => {
      if (!mountedRef.current || authUnsubRef.current) return;
      authUnsubRef.current = rt.onAuthStateChanged(rt.auth, (nextUser) => {
        if (!mountedRef.current) return;
        if (incognitoRef.current) {
          if (!nextUser) {
            writeHint(false);
            activeUidRef.current = null;
            userRef.current = null;
            setUser(null);
          }
          return;
        }
        commitAuthIdentity(nextUser);
      });
    },
    [commitAuthIdentity, writeHint]
  );

  const runAuthConnect = useCallback(
    async (
      reason: 'startup' | 'reconnect' | 'visibility' | 'exit_incognito' | 'missed_online'
    ): Promise<void> => {
      if (!mountedRef.current || incognitoRef.current) return;
      if (authUnsubRef.current) {
        authRecoveryPendingRef.current = false;
        authConnectInFlightRef.current = false;
        if (!authReadyRef.current) {
          authReadyRef.current = true;
          setAuthReady(true);
        }
        return;
      }
      if (authConnectInFlightRef.current) return;

      const attemptId = ++connectAttemptIdRef.current;
      const attemptEpoch = sessionEpochRef.current;
      authConnectInFlightRef.current = true;
      authConnectSawOnlineRef.current = false;
      const startedOffline = !checkOnline();
      let knownPersistedHint = readHint();

      try {
        const probe = await probeSession();
        knownPersistedHint = knownPersistedHint || probe.hasPersistedHint;
        if (
          !mountedRef.current ||
          incognitoRef.current ||
          attemptEpoch !== sessionEpochRef.current
        ) {
          if (attemptId === connectAttemptIdRef.current) {
            authConnectInFlightRef.current = false;
          }
          return;
        }

        if (!probe.shouldLoadAuth) {
          if (attemptId === connectAttemptIdRef.current) {
            authConnectInFlightRef.current = false;
          }
          authCheckedOnceRef.current = true;
          authRecoveryPendingRef.current = false;
          authReadyRef.current = true;
          setAuthReady(true);
          return;
        }

        const rt = await loadAuth();
        if (attemptId === connectAttemptIdRef.current) {
          authConnectInFlightRef.current = false;
        }
        if (
          !mountedRef.current ||
          incognitoRef.current ||
          attemptEpoch !== sessionEpochRef.current
        ) {
          return;
        }

        authRecoveryPendingRef.current = false;
        attachAuthListener(rt);
      } catch (err) {
        if (attemptId === connectAttemptIdRef.current) {
          authConnectInFlightRef.current = false;
        }
        if (!mountedRef.current) return;

        if (incognitoRef.current || attemptEpoch !== sessionEpochRef.current) {
          if (knownPersistedHint) {
            authRecoveryPendingRef.current = true;
          }
          return;
        }

        authReadyRef.current = true;
        setAuthReady(true);

        if (knownPersistedHint) {
          authRecoveryPendingRef.current = true;
          restoreErrorActiveRef.current = true;
          setAuthError(formatSafeAuthError(err, 'restore', { isOnline: checkOnline() }));

          const missedReconnect =
            authConnectSawOnlineRef.current || (startedOffline && checkOnline());
          authConnectSawOnlineRef.current = false;
          if (missedReconnect && reason !== 'missed_online') {
            void runAuthConnect('missed_online');
          }
        } else {
          authRecoveryPendingRef.current = false;
          restoreErrorActiveRef.current = false;
          authConnectSawOnlineRef.current = false;
        }
      }
    },
    [attachAuthListener, checkOnline, loadAuth, probeSession, readHint]
  );

  // Only load Firebase Auth on startup if a persisted session may exist.
  // Fresh guests download 0 KB of Firebase Auth and 0 KB of Firestore.
  useEffect(() => {
    mountedRef.current = true;
    const scheduler = runtimeDepsRef.current?.scheduleStartup ?? defaultScheduleStartup;

    const handleOnline = () => {
      if (!checkOnline()) return;
      if (authConnectInFlightRef.current) {
        authConnectSawOnlineRef.current = true;
        return;
      }
      if (authRecoveryPendingRef.current && !incognitoRef.current) {
        void runAuthConnect('reconnect');
      }
    };

    const handleVisibility = () => {
      if (getVisibility() !== 'visible' || !checkOnline()) return;
      if (authConnectInFlightRef.current) {
        authConnectSawOnlineRef.current = true;
        return;
      }
      if (authRecoveryPendingRef.current && !incognitoRef.current) {
        void runAuthConnect('visibility');
      }
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('online', handleOnline);
    }
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', handleVisibility);
    }

    const cancelStartup = scheduler(() => {
      void runAuthConnect('startup');
    });

    return () => {
      mountedRef.current = false;
      cancelStartup();
      authConnectInFlightRef.current = false;
      if (typeof window !== 'undefined') {
        window.removeEventListener('online', handleOnline);
      }
      if (typeof document !== 'undefined') {
        document.removeEventListener('visibilitychange', handleVisibility);
      }
      authUnsubRef.current?.();
      authUnsubRef.current = null;
    };
  }, [checkOnline, getVisibility, runAuthConnect]);

  const queuePendingPreference = useCallback(
    (uid: string, epoch: number, patch: PreferencePatch, preferNewerExisting: boolean) => {
      const existing =
        pendingPrefRef.current &&
        pendingPrefRef.current.uid === uid &&
        pendingPrefRef.current.epoch === epoch
          ? pendingPrefRef.current.patch
          : {};
      pendingPrefRef.current = {
        uid,
        epoch,
        patch: preferNewerExisting ? { ...patch, ...existing } : { ...existing, ...patch },
      };
    },
    []
  );

  const persistPreferencePatch = useCallback(
    async (uid: string, epoch: number, patch: PreferencePatch) => {
      const reqSeq = ++prefSaveSeqRef.current;
      try {
        const store = await loadStore();
        if (
          !mountedRef.current ||
          incognitoRef.current ||
          sessionEpochRef.current !== epoch ||
          activeUidRef.current !== uid
        ) {
          return;
        }
        await store.updateUserPreferences(uid, patch);
        if (
          mountedRef.current &&
          !incognitoRef.current &&
          sessionEpochRef.current === epoch &&
          activeUidRef.current === uid &&
          reqSeq === prefSaveSeqRef.current
        ) {
          setAuthError(null);
        }
      } catch (err) {
        if (
          !mountedRef.current ||
          incognitoRef.current ||
          sessionEpochRef.current !== epoch ||
          activeUidRef.current !== uid ||
          reqSeq !== prefSaveSeqRef.current
        ) {
          return;
        }
        const onlineNow = checkOnline();
        if (!onlineNow || classifyAuthError(err, onlineNow) === 'offline') {
          queuePendingPreference(uid, epoch, patch, true);
        }
        restoreErrorActiveRef.current = false;
        setAuthError(formatSafeAuthError(err, 'preferences', { isOnline: onlineNow }));
      }
    },
    [checkOnline, loadStore, queuePendingPreference]
  );

  const flushPendingPreferences = useCallback(async () => {
    const pending = pendingPrefRef.current;
    if (!pending || !mountedRef.current) return;
    if (
      incognitoRef.current ||
      !profileReadyRef.current ||
      activeUidRef.current !== pending.uid ||
      sessionEpochRef.current !== pending.epoch ||
      !checkOnline()
    ) {
      return;
    }

    pendingPrefRef.current = null;
    await persistPreferencePatch(pending.uid, pending.epoch, pending.patch);
  }, [checkOnline, persistPreferencePatch]);

  const retryProfile = useCallback(() => {
    if (incognitoRef.current || !activeUidRef.current) return;
    setProfileError(null);
    setAuthError(null);
    setProfileAttempt((count) => count + 1);
  }, []);

  const effectiveUserUid = incognito ? null : user?.uid ?? null;

  // Firestore SDK is loaded ONLY when an authenticated, non-incognito user is online.
  useEffect(() => {
    if (!authReady || !effectiveUserUid || incognito) return;
    const activeUser = userRef.current;
    if (!activeUser || activeUser.uid !== effectiveUserUid) return;

    if (!checkOnline()) {
      profileInFlightRef.current = false;
      profileRetryNeededRef.current = true;
      profileFailedOfflineRef.current = true;
      profileReadyRef.current = false;
      setProfile(null);
      setProfileReady(false);
      setProfileError(formatSafeAuthError(null, 'profile', { isOnline: false }));
      return;
    }

    let cancelled = false;
    const effectEpoch = sessionEpochRef.current;
    profileInFlightRef.current = true;
    profileSawOnlineInFlightRef.current = false;
    profileRetryNeededRef.current = false;
    profileFailedOfflineRef.current = false;
    profileReadyRef.current = false;
    setProfileReady(false);
    setProfileError(null);

    void loadStore()
      .then((store) => {
        if (
          cancelled ||
          !mountedRef.current ||
          incognitoRef.current ||
          sessionEpochRef.current !== effectEpoch ||
          activeUidRef.current !== effectiveUserUid
        ) {
          return null;
        }
        if (!checkOnline()) {
          throw new Error('client is offline');
        }
        return store.ensureUserProfile(activeUser, {
          preferredModel: 'gemini-4-hydrogen',
          preferredRole: 'socratic',
          theme: currentThemeRef.current,
        });
      })
      .then((doc) => {
        if (
          !doc ||
          cancelled ||
          !mountedRef.current ||
          incognitoRef.current ||
          sessionEpochRef.current !== effectEpoch ||
          activeUidRef.current !== effectiveUserUid ||
          doc.uid !== effectiveUserUid
        ) {
          return;
        }
        profileInFlightRef.current = false;
        profileRetryNeededRef.current = false;
        profileFailedOfflineRef.current = false;
        profileSawOnlineInFlightRef.current = false;
        profileReadyRef.current = true;
        setProfile(doc);
        setProfileReady(true);
        setProfileError(null);
        setAuthError(null);
        void flushPendingPreferences();
      })
      .catch((err) => {
        if (
          cancelled ||
          !mountedRef.current ||
          incognitoRef.current ||
          sessionEpochRef.current !== effectEpoch ||
          activeUidRef.current !== effectiveUserUid
        ) {
          return;
        }
        profileInFlightRef.current = false;
        const onlineNow = checkOnline();
        const safeMsg = formatSafeAuthError(err, 'profile', { isOnline: onlineNow });
        const isOfflineFailure = !onlineNow || classifyAuthError(err, onlineNow) === 'offline';

        profileReadyRef.current = false;
        profileRetryNeededRef.current = true;
        profileFailedOfflineRef.current = isOfflineFailure;
        setProfile(null);
        setProfileReady(false);
        setProfileError(safeMsg);
        if (onlineNow) {
          restoreErrorActiveRef.current = false;
          setAuthError(safeMsg);
        }

        const sawMissedOnline = profileSawOnlineInFlightRef.current;
        profileSawOnlineInFlightRef.current = false;
        if (sawMissedOnline) {
          profileFailedOfflineRef.current = false;
          retryProfile();
        }
      });

    return () => {
      cancelled = true;
      profileInFlightRef.current = false;
    };
  }, [
    authReady,
    effectiveUserUid,
    profileAttempt,
    incognito,
    checkOnline,
    loadStore,
    flushPendingPreferences,
    retryProfile,
  ]); // Intentionally omit currentTheme to avoid re-running profile bootstrap on theme toggle

  // Keep reconnect/visibility listeners armed throughout the signed-in session so missed
  // offline -> online transitions between profile deferral and listener setup still resume.
  useEffect(() => {
    if (typeof window === 'undefined' || !authReady || !effectiveUserUid || incognito) return;

    const handleOnline = () => {
      if (!checkOnline()) return;
      if (profileInFlightRef.current) {
        profileSawOnlineInFlightRef.current = true;
        return;
      }
      if (profileRetryNeededRef.current) {
        profileFailedOfflineRef.current = false;
        profileSawOnlineInFlightRef.current = false;
        retryProfile();
        return;
      }
      if (pendingPrefRef.current && profileReadyRef.current) {
        void flushPendingPreferences();
      }
    };

    const handleVisibility = () => {
      if (getVisibility() === 'visible') {
        handleOnline();
      }
    };

    if (
      profileRetryNeededRef.current &&
      (profileSawOnlineInFlightRef.current || profileFailedOfflineRef.current) &&
      checkOnline()
    ) {
      profileFailedOfflineRef.current = false;
      profileSawOnlineInFlightRef.current = false;
      retryProfile();
    } else if (pendingPrefRef.current && profileReadyRef.current && checkOnline()) {
      void flushPendingPreferences();
    }

    window.addEventListener('online', handleOnline);
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', handleVisibility);
    }
    return () => {
      window.removeEventListener('online', handleOnline);
      if (typeof document !== 'undefined') {
        document.removeEventListener('visibilitychange', handleVisibility);
      }
    };
  }, [
    authReady,
    effectiveUserUid,
    incognito,
    checkOnline,
    getVisibility,
    retryProfile,
    flushPendingPreferences,
  ]);

  const signInWithGoogle = useCallback(async () => {
    const reqSeq = ++signInSeqRef.current;
    const startedIncognito = incognitoRef.current;
    setSigningIn(true);
    setAuthError(null);

    if (!checkOnline()) {
      restoreErrorActiveRef.current = false;
      setAuthError(formatSafeAuthError(null, 'sign_in', { isOnline: false }));
      setSigningIn(false);
      return;
    }

    try {
      const rt = await loadAuth();
      if (!mountedRef.current || reqSeq !== signInSeqRef.current) return;

      if (!startedIncognito) {
        attachAuthListener(rt);
      }

      const cred = await rt.signInWithPopup(rt.auth, rt.googleProvider);
      if (!mountedRef.current || reqSeq !== signInSeqRef.current) return;

      // Cancelling the popup must keep a private session private.
      incognitoRef.current = false;
      setIncognito(false);
      signOutSeqRef.current += 1;

      const resolvedUser =
        (cred && typeof cred === 'object' && 'user' in cred ? cred.user : undefined) ??
        rt.auth.currentUser ??
        null;
      if (startedIncognito) {
        attachAuthListener(rt);
      }
      if (resolvedUser) {
        commitAuthIdentity(resolvedUser);
      } else {
        writeHint(true);
        restoreErrorActiveRef.current = false;
        setAuthError(null);
      }
    } catch (err) {
      if (!mountedRef.current || reqSeq !== signInSeqRef.current) return;
      if (!isCancelledAuthError(err)) {
        restoreErrorActiveRef.current = false;
        setAuthError(formatSafeAuthError(err, 'sign_in', { isOnline: checkOnline() }));
      }
    } finally {
      if (mountedRef.current && reqSeq === signInSeqRef.current) {
        setSigningIn(false);
      }
    }
  }, [attachAuthListener, checkOnline, commitAuthIdentity, loadAuth, writeHint]);

  const signOutUser = useCallback(async () => {
    const capturedEpoch = sessionEpochRef.current;
    const reqSeq = ++signOutSeqRef.current;
    signInSeqRef.current += 1;
    setAuthError(null);

    try {
      const rt = await loadAuth();
      if (!mountedRef.current || reqSeq !== signOutSeqRef.current || incognitoRef.current) {
        return;
      }
      attachAuthListener(rt);
      await rt.signOut(rt.auth);
      if (!mountedRef.current || reqSeq !== signOutSeqRef.current || incognitoRef.current) {
        return;
      }
      commitAuthIdentity(null);
    } catch (err) {
      if (
        !mountedRef.current ||
        reqSeq !== signOutSeqRef.current ||
        incognitoRef.current ||
        sessionEpochRef.current !== capturedEpoch
      ) {
        return;
      }
      restoreErrorActiveRef.current = false;
      setAuthError(formatSafeAuthError(err, 'sign_out', { isOnline: checkOnline() }));
    }
  }, [attachAuthListener, checkOnline, commitAuthIdentity, loadAuth]);

  const applyIncognitoTransition = useCallback(
    (nextIncognito: boolean) => {
      sessionEpochRef.current += 1;
      clearTransientProfileState();
      activeUidRef.current = null;
      userRef.current = null;
      incognitoRef.current = nextIncognito;
      restoreErrorActiveRef.current = false;
      setUser(null);
      setAuthError(null);
      setIncognito(nextIncognito);
    },
    [clearTransientProfileState]
  );

  const enterIncognito = useCallback(async () => {
    if (signingIn || incognitoRef.current) return;
    const reqSeq = ++incognitoSeqRef.current;
    const stale = () => !mountedRef.current || reqSeq !== incognitoSeqRef.current;
    signInSeqRef.current += 1;
    signOutSeqRef.current += 1;
    setAuthError(null);
    try {
      // The startup probe runs at idle. Before it finishes, currentUser can
      // still be null even though Firebase has a persisted login to restore.
      const hasSession = hasAuthRuntimeLoaded() || readHint() || authRecoveryPendingRef.current ||
        (!authCheckedOnceRef.current && (await probeSession()).shouldLoadAuth);
      if (stale()) return;
      if (hasSession) {
        const runtime = await loadAuth();
        await runtime.auth.authStateReady?.();
        if (stale()) return;
        if (runtime.auth.currentUser) await runtime.signOut(runtime.auth);
        if (stale()) return;
        writeHint(false);
      }
    } catch (error) {
      if (!stale()) setAuthError(formatSafeAuthError(error, 'enter_incognito', { isOnline: checkOnline() }));
      return;
    }
    authCheckedOnceRef.current = true;
    authRecoveryPendingRef.current = false;
    authReadyRef.current = true;
    setAuthReady(true);
    applyIncognitoTransition(true);
  }, [applyIncognitoTransition, checkOnline, hasAuthRuntimeLoaded, loadAuth, probeSession, readHint, signingIn, writeHint]);

  const exitIncognito = useCallback(() => {
    if (!incognitoRef.current) return;
    incognitoSeqRef.current += 1;
    signInSeqRef.current += 1;
    applyIncognitoTransition(false);

    if (!authUnsubRef.current && (authRecoveryPendingRef.current || !authCheckedOnceRef.current)) {
      void runAuthConnect('exit_incognito');
    }
  }, [applyIncognitoTransition, runAuthConnect]);

  const savePreferences = useCallback(
    async (patch: PreferencePatch) => {
      const currentUid = activeUidRef.current;
      const currentEpoch = sessionEpochRef.current;
      if (!currentUid || !profileReadyRef.current || incognitoRef.current) return;

      setProfile((prev) => (prev && prev.uid === currentUid ? { ...prev, ...patch } : prev));

      if (!checkOnline()) {
        queuePendingPreference(currentUid, currentEpoch, patch, false);
        return;
      }

      const mergedPatch =
        pendingPrefRef.current &&
        pendingPrefRef.current.uid === currentUid &&
        pendingPrefRef.current.epoch === currentEpoch
          ? { ...pendingPrefRef.current.patch, ...patch }
          : patch;
      if (
        pendingPrefRef.current?.uid === currentUid &&
        pendingPrefRef.current?.epoch === currentEpoch
      ) {
        pendingPrefRef.current = null;
      }

      await persistPreferencePatch(currentUid, currentEpoch, mergedPatch);
    },
    [checkOnline, persistPreferencePatch, queuePendingPreference]
  );

  const value = useMemo<AuthContextValue>(
    () => ({
      user: incognito ? null : user,
      learnerKey: incognito ? 'private' : user ? `account:${user.uid}` : 'guest',
      authReady,
      profileReady: !incognito && profileReady,
      profileError: incognito ? null : profileError,
      profile: incognito ? null : profile,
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
