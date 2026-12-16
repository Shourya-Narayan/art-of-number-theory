import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test, { type TestContext } from 'node:test';
import type { User } from 'firebase/auth';
import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import {
  AUTH_SESSION_HINT_KEY,
  AuthProvider,
  classifyAuthError,
  formatSafeAuthError,
  isCancelledAuthError,
  probePersistedFirebaseSession,
  useAuth,
  type AuthContextValue,
  type AuthProviderRuntimeDeps,
  type FirebaseAuthRuntime,
  type StudyStoreRuntime,
} from '../src/context/AuthContext';
import type { UserProfileDoc } from '../src/lib/studyStore';
import { memoryStorage } from './helpers/hookHarness';

function makeUser(uid: string, overrides?: Partial<User>): User {
  return {
    uid,
    email: `${uid}@example.com`,
    displayName: `Learner ${uid}`,
    photoURL: null,
    emailVerified: true,
    isAnonymous: false,
    ...overrides,
  } as unknown as User;
}

function makeProfile(uid: string, overrides?: Partial<UserProfileDoc>): UserProfileDoc {
  return {
    uid,
    displayName: `Learner ${uid}`,
    email: `${uid}@example.com`,
    preferredModel: 'gemini-4-hydrogen',
    preferredRole: 'socratic',
    theme: 'light',
    ...overrides,
  };
}

function createDeferred<T>() {
  let resolve!: (value: T | PromiseLike<T>) => void;
  let reject!: (reason?: unknown) => void;
  const promise = new Promise<T>((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
}

function mountAuthHarness(
  t: TestContext,
  options?: {
    storage?: Storage;
    isOnlineInitial?: boolean;
    indexedDbNames?: readonly string[] | 'throw' | 'missing';
    currentTheme?: 'light' | 'dark';
    runtimeDeps?: Partial<AuthProviderRuntimeDeps>;
  }
) {
  const storage = options?.storage ?? memoryStorage();
  const online = { onLine: options?.isOnlineInitial ?? true };
  const win = Object.assign(new EventTarget(), {
    HTMLIFrameElement: class {},
    HTMLElement: class {},
    localStorage: storage,
  });
  const doc = Object.assign(new EventTarget(), {
    nodeType: 9,
    defaultView: win,
    activeElement: null,
    body: null,
    visibilityState: 'visible' as DocumentVisibilityState,
  });
  Object.assign(win, { document: doc });
  const container = Object.assign(new EventTarget(), {
    nodeType: 1,
    ownerDocument: doc,
    tagName: 'DIV',
    nodeName: 'DIV',
    namespaceURI: 'http://www.w3.org/1999/xhtml',
  });

  const globals: Record<string, unknown> = {
    window: win,
    document: doc,
    navigator: online,
    IS_REACT_ACT_ENVIRONMENT: true,
  };

  if (options?.indexedDbNames !== 'missing') {
    const names = options?.indexedDbNames ?? [];
    globals.indexedDB = {
      databases: async () => {
        if (names === 'throw') throw new Error('IDB blocked');
        return names.map((name) => ({ name }));
      },
    };
  } else {
    globals.indexedDB = undefined;
  }

  const previous = new Map<string, PropertyDescriptor | undefined>();
  for (const [key, value] of Object.entries(globals)) {
    previous.set(key, Object.getOwnPropertyDescriptor(globalThis, key));
    if (value === undefined) {
      Reflect.deleteProperty(globalThis, key);
    } else {
      Object.defineProperty(globalThis, key, { value, configurable: true });
    }
  }

  const root = createRoot(container as unknown as HTMLElement);
  t.after(async () => {
    try {
      await act(async () => {
        root.unmount();
      });
    } finally {
      for (const [key, descriptor] of previous) {
        if (descriptor) Object.defineProperty(globalThis, key, descriptor);
        else Reflect.deleteProperty(globalThis, key);
      }
    }
  });

  let latestAuth: AuthContextValue | null = null;
  function Consumer() {
    latestAuth = useAuth();
    return null;
  }

  const defaultFastSchedule = (cb: () => void) => {
    const id = globalThis.setTimeout(cb, 0);
    return () => globalThis.clearTimeout(id);
  };

  let currentTheme: 'light' | 'dark' = options?.currentTheme ?? 'light';
  let currentRuntimeDeps: Partial<AuthProviderRuntimeDeps> = {
    scheduleStartup: defaultFastSchedule,
    ...options?.runtimeDeps,
  };

  async function render(next?: {
    currentTheme?: 'light' | 'dark';
    runtimeDeps?: Partial<AuthProviderRuntimeDeps>;
  }) {
    if (next?.currentTheme) currentTheme = next.currentTheme;
    if (next?.runtimeDeps) currentRuntimeDeps = { ...currentRuntimeDeps, ...next.runtimeDeps };
    await act(async () => {
      root.render(
        createElement(AuthProvider, {
          currentTheme,
          runtimeDeps: currentRuntimeDeps,
          children: createElement(Consumer),
        })
      );
    });
  }

  return {
    storage,
    win,
    doc,
    online,
    get auth(): AuthContextValue {
      if (!latestAuth) throw new Error('AuthProvider has not rendered yet');
      return latestAuth;
    },
    render,
    async update(callback: () => void | Promise<void>) {
      await act(callback);
    },
  };
}

async function flushAsync(
  app: { update: (cb: () => void | Promise<void>) => Promise<void> },
  waitMs = 10
): Promise<void> {
  await app.update(async () => {
    await new Promise((resolve) => setTimeout(resolve, waitMs));
  });
}

async function waitUntil(
  app: { update: (cb: () => void | Promise<void>) => Promise<void> },
  predicate: () => boolean,
  label: string,
  timeoutMs = 2000
): Promise<void> {
  const deadline = Date.now() + timeoutMs;
  while (!predicate()) {
    if (Date.now() >= deadline) {
      assert.fail(`Timed out waiting for: ${label}`);
    }
    await flushAsync(app, 5);
  }
}

function createFakeAuthRuntime(initialUser: User | null = null) {
  let currentUser: User | null = initialUser;
  const listeners = new Set<(user: User | null) => void>();
  let popupResult: User | null = null;
  let popupError: unknown = null;
  let signOutError: unknown = null;
  let signOutCalls = 0;
  let popupCalls = 0;
  let listenerAttachments = 0;

  const authInstance = {
    get currentUser() {
      return currentUser;
    },
  } as unknown as FirebaseAuthRuntime['auth'];

  const runtime: FirebaseAuthRuntime = {
    auth: authInstance,
    googleProvider: {} as FirebaseAuthRuntime['googleProvider'],
    onAuthStateChanged: (_auth, next) => {
      listenerAttachments += 1;
      listeners.add(next);
      queueMicrotask(() => {
        if (listeners.has(next)) next(currentUser);
      });
      return () => {
        listeners.delete(next);
      };
    },
    signInWithPopup: async () => {
      popupCalls += 1;
      if (popupError) throw popupError;
      currentUser = popupResult;
      for (const listener of listeners) listener(currentUser);
      return currentUser ? { user: currentUser } : undefined;
    },
    signOut: async () => {
      signOutCalls += 1;
      if (signOutError) throw signOutError;
      currentUser = null;
      for (const listener of listeners) listener(null);
    },
  };

  return {
    runtime,
    emitUser(nextUser: User | null) {
      currentUser = nextUser;
      for (const listener of listeners) listener(nextUser);
    },
    setPopupResult(nextUser: User | null) {
      popupResult = nextUser;
      popupError = null;
    },
    setPopupError(err: unknown) {
      popupError = err;
    },
    setSignOutError(err: unknown) {
      signOutError = err;
    },
    getCounts() {
      return { listenerAttachments, popupCalls, signOutCalls, activeListeners: listeners.size };
    },
  };
}

function assertNoSensitiveLeak(message: string | null | undefined, forbidden: string[] = []): void {
  if (!message) return;
  assert.doesNotMatch(message, /\{.*"authInfo"|@|\bat\s+\S+:\d+|users\/|Firebase:\s*Error/i);
  for (const token of forbidden) {
    assert.equal(message.includes(token), false, `Unexpected leaked token "${token}" in "${message}"`);
  }
}

test('Phase 8.5B: AuthContext keeps lazy Firebase split with zero static runtime imports', () => {
  const sourcePath = path.resolve(process.cwd(), 'src', 'context', 'AuthContext.tsx');
  const sourceText = fs.readFileSync(sourcePath, 'utf8');
  const staticImports = Array.from(
    sourceText.matchAll(/^\s*import\s+(?!type\b)[\s\S]*?\s+from\s+['"]([^'"]+)['"]\s*;/gm),
    (match) => match[1]
  );
  for (const spec of staticImports) {
    assert.equal(
      /(?:firebase|studyStore|firestore)/i.test(spec),
      false,
      `Unexpected static runtime Firebase/studyStore import "${spec}" in AuthContext.tsx`
    );
  }
});

test('Phase 8.5B: pure helpers classify and sanitize raw Firebase JSON, email, UID, and stack messages', () => {
  const rawFirestoreJson = JSON.stringify({
    error: 'Missing or insufficient permissions.',
    authInfo: {
      userId: 'uid_alice_secret_99',
      email: 'alice.secret@example.com',
      emailVerified: true,
      providerInfo: [{ providerId: 'google.com', email: 'alice.secret@example.com' }],
    },
    operationType: 'write',
    path: 'users/uid_alice_secret_99',
  });
  const forbidden = [
    'uid_alice_secret_99',
    'alice.secret@example.com',
    'authInfo',
    'operationType',
    'users/',
    'at loadAuthRuntime',
    'https://cdn.example.com/firebaseAuth.js',
  ];

  const jsonErr = new Error(rawFirestoreJson);
  assert.equal(classifyAuthError(jsonErr, true), 'permission_denied');
  for (const op of ['profile', 'preferences', 'sign_in', 'sign_out', 'enter_incognito'] as const) {
    const safe = formatSafeAuthError(jsonErr, op, { isOnline: true });
    assert.ok(safe.length > 10);
    assertNoSensitiveLeak(safe, forbidden);
  }

  const stackChunkErr = new Error(
    'Failed to fetch dynamically imported module: https://cdn.example.com/firebaseAuth.js for alice.secret@example.com (uid_alice_secret_99)\n    at loadAuthRuntime (AuthContext.tsx:88:12)'
  );
  assert.equal(classifyAuthError(stackChunkErr, false), 'offline');
  const restoreMsg = formatSafeAuthError(stackChunkErr, 'restore', { isOnline: false });
  assert.match(restoreMsg, /cannot be restored/i);
  assert.match(restoreMsg, /guest/i);
  assert.match(restoreMsg, /reconnect/i);
  assertNoSensitiveLeak(restoreMsg, forbidden);

  assert.equal(isCancelledAuthError({ code: 'auth/popup-closed-by-user' }), true);
  assert.equal(isCancelledAuthError({ code: 'auth/cancelled-popup-request' }), true);
  assert.equal(isCancelledAuthError({ code: 'auth/popup-blocked' }), false);
});

test('Phase 8.5B: probePersistedFirebaseSession preserves 0 KB Firebase on fresh guest and detects session hints', async () => {
  const emptyStorage = memoryStorage();
  const fresh = await probePersistedFirebaseSession({
    storage: emptyStorage,
    listDatabases: async () => [{ name: 'unrelated-db' }],
  });
  assert.deepEqual(fresh, { shouldLoadAuth: false, hasPersistedHint: false });

  const idbHint = await probePersistedFirebaseSession({
    storage: emptyStorage,
    listDatabases: async () => [{ name: 'firebaseLocalStorageDb' }],
  });
  assert.deepEqual(idbHint, { shouldLoadAuth: true, hasPersistedHint: true });

  const lsStorage = memoryStorage();
  lsStorage.setItem(AUTH_SESSION_HINT_KEY, '1');
  const lsHint = await probePersistedFirebaseSession({
    storage: lsStorage,
    listDatabases: async () => [],
  });
  assert.deepEqual(lsHint, { shouldLoadAuth: true, hasPersistedHint: true });

  const brokenIdb = await probePersistedFirebaseSession({
    storage: emptyStorage,
    listDatabases: async () => {
      throw new Error('IDB blocked');
    },
  });
  assert.deepEqual(brokenIdb, { shouldLoadAuth: true, hasPersistedHint: false });
});

test('Phase 8.5B: fresh guest loads 0 KB Firebase Auth and 0 KB Firestore online or offline', async (t) => {
  let authLoads = 0;
  let storeLoads = 0;
  const app = mountAuthHarness(t, {
    isOnlineInitial: false,
    indexedDbNames: [],
    runtimeDeps: {
      loadAuthRuntime: async () => {
        authLoads += 1;
        throw new Error('Must not load Firebase Auth on fresh guest');
      },
      loadStoreRuntime: async () => {
        storeLoads += 1;
        throw new Error('Must not load Firestore on fresh guest');
      },
    },
  });

  await app.render();
  await waitUntil(app, () => app.auth.authReady, 'fresh guest authReady');

  assert.equal(authLoads, 0);
  assert.equal(storeLoads, 0);
  assert.equal(app.auth.user, null);
  assert.equal(app.auth.learnerKey, 'guest');
  assert.equal(app.auth.profileReady, false);
  assert.equal(app.auth.profileError, null);
  assert.equal(app.auth.authError, null);

  // Going online or toggling Incognito as a fresh guest still keeps 0 KB Firebase
  await app.update(async () => {
    app.online.onLine = true;
    app.win.dispatchEvent(new Event('online'));
    await app.auth.enterIncognito();
  });
  assert.equal(app.auth.incognito, true);
  assert.equal(app.auth.learnerKey, 'private');
  await app.update(() => {
    app.auth.exitIncognito();
  });
  await flushAsync(app, 10);
  assert.equal(authLoads, 0);
  assert.equal(storeLoads, 0);
  assert.equal(app.auth.learnerKey, 'guest');
});

test('Phase 8.5B: loadAuthRuntime failing with persisted session hint uses guest without prior UID and resumes on reconnect', async (t) => {
  const storage = memoryStorage();
  storage.setItem(AUTH_SESSION_HINT_KEY, '1');

  const alice = makeUser('alice_uid_42');
  const aliceProfile = makeProfile('alice_uid_42');
  const fakeAuth = createFakeAuthRuntime(alice);

  let authLoadAttempts = 0;
  let storeLoadAttempts = 0;

  const app = mountAuthHarness(t, {
    storage,
    isOnlineInitial: false,
    indexedDbNames: ['firebaseLocalStorageDb'],
    runtimeDeps: {
      loadAuthRuntime: async () => {
        authLoadAttempts += 1;
        if (authLoadAttempts === 1) {
          throw new Error(
            'Failed to fetch dynamically imported module for alice_uid_42@example.com (uid: alice_uid_42)\n    at AuthContext.tsx:99:1'
          );
        }
        return fakeAuth.runtime;
      },
      loadStoreRuntime: async (): Promise<StudyStoreRuntime> => {
        storeLoadAttempts += 1;
        return {
          ensureUserProfile: async () => aliceProfile,
          updateUserPreferences: async () => {},
        };
      },
    },
  });

  await app.render();
  await waitUntil(app, () => app.auth.authReady, 'offline restore settles as guest');

  assert.equal(authLoadAttempts, 1);
  assert.equal(storeLoadAttempts, 0);
  assert.equal(app.auth.user, null);
  assert.equal(app.auth.learnerKey, 'guest');
  assert.equal(app.auth.profileReady, false);
  assert.equal(app.auth.profileError, null);
  assert.equal(storage.getItem(AUTH_SESSION_HINT_KEY), '1');
  assert.ok(app.auth.authError);
  assert.match(app.auth.authError, /cannot be restored/i);
  assert.match(app.auth.authError, /guest/i);
  assert.match(app.auth.authError, /reconnect/i);
  assertNoSensitiveLeak(app.auth.authError, ['alice_uid_42', 'AuthContext.tsx']);

  // Reconnect restores the authenticated account, clears restore authError, and loads profile
  await app.update(() => {
    app.online.onLine = true;
    app.win.dispatchEvent(new Event('online'));
  });

  await waitUntil(
    app,
    () => app.auth.user?.uid === 'alice_uid_42' && app.auth.profileReady,
    'reconnect restores account and profile'
  );

  assert.equal(authLoadAttempts, 2);
  assert.equal(storeLoadAttempts, 1);
  assert.equal(app.auth.learnerKey, 'account:alice_uid_42');
  assert.equal(app.auth.authError, null);
  assert.equal(app.auth.profileError, null);
  assert.equal(app.auth.profile?.uid, 'alice_uid_42');
});

test('Phase 8.5B: catches missed online event fired while loadAuthRuntime is rejecting', async (t) => {
  const storage = memoryStorage();
  storage.setItem(AUTH_SESSION_HINT_KEY, '1');

  const alice = makeUser('alice_race');
  const fakeAuth = createFakeAuthRuntime(alice);
  const firstAuthLoad = createDeferred<FirebaseAuthRuntime>();
  let authLoadAttempts = 0;

  const app = mountAuthHarness(t, {
    storage,
    isOnlineInitial: false,
    indexedDbNames: ['firebaseLocalStorageDb'],
    runtimeDeps: {
      loadAuthRuntime: () => {
        authLoadAttempts += 1;
        if (authLoadAttempts === 1) return firstAuthLoad.promise;
        return Promise.resolve(fakeAuth.runtime);
      },
      loadStoreRuntime: async () => ({
        ensureUserProfile: async () => makeProfile('alice_race'),
        updateUserPreferences: async () => {},
      }),
    },
  });

  await app.render();
  await waitUntil(app, () => authLoadAttempts === 1, 'initial loadAuthRuntime started');

  // Reconnect event fires BEFORE the first loadAuthRuntime rejection settles
  await app.update(() => {
    app.online.onLine = true;
    app.win.dispatchEvent(new Event('online'));
  });
  await app.update(() => {
    firstAuthLoad.reject(new Error('Network offline'));
  });

  await waitUntil(
    app,
    () => app.auth.user?.uid === 'alice_race' && app.auth.profileReady,
    'missed online event resumes loadAuthRuntime'
  );
  assert.equal(authLoadAttempts, 2);
  assert.equal(app.auth.authError, null);
});

test('Phase 8.5B: skips ensureUserProfile while offline and resumes on background online or visibilitychange', async (t) => {
  const storage = memoryStorage();
  storage.setItem(AUTH_SESSION_HINT_KEY, '1');

  const alice = makeUser('alice_cached');
  const fakeAuth = createFakeAuthRuntime(alice);
  let ensureCalls = 0;
  let storeLoads = 0;

  const app = mountAuthHarness(t, {
    storage,
    isOnlineInitial: false,
    indexedDbNames: ['firebaseLocalStorageDb'],
    runtimeDeps: {
      loadAuthRuntime: async () => fakeAuth.runtime,
      loadStoreRuntime: async () => {
        storeLoads += 1;
        return {
          ensureUserProfile: async (u) => {
            ensureCalls += 1;
            return makeProfile(u.uid);
          },
          updateUserPreferences: async () => {},
        };
      },
    },
  });

  await app.render();
  await waitUntil(
    app,
    () => app.auth.authReady && app.auth.user?.uid === 'alice_cached',
    'cached offline auth settles with UID'
  );

  assert.equal(app.auth.learnerKey, 'account:alice_cached');
  assert.equal(app.auth.profileReady, false);
  assert.ok(app.auth.profileError);
  assert.equal(app.auth.authError, null);
  assert.equal(storeLoads, 0);
  assert.equal(ensureCalls, 0);

  // Manual retry while still offline must still not call ensureUserProfile
  await app.update(() => {
    app.auth.retryProfile();
  });
  await flushAsync(app, 10);
  assert.equal(ensureCalls, 0);
  assert.equal(app.auth.profileReady, false);
  assert.ok(app.auth.profileError);

  // Online event resumes even if tab is currently hidden
  await app.update(() => {
    app.doc.visibilityState = 'hidden';
    app.online.onLine = true;
    app.win.dispatchEvent(new Event('online'));
  });

  await waitUntil(app, () => app.auth.profileReady, 'profile loads on reconnect even while hidden');
  assert.equal(ensureCalls, 1);
  assert.equal(app.auth.profileError, null);
  assert.equal(app.auth.authError, null);
});

test('Phase 8.5B: catches missed online event during ensureUserProfile failure and does not loop when online fails', async (t) => {
  const storage = memoryStorage();
  storage.setItem(AUTH_SESSION_HINT_KEY, '1');

  const alice = makeUser('alice_profile_race');
  const fakeAuth = createFakeAuthRuntime(alice);
  const firstProfileCall = createDeferred<UserProfileDoc>();
  let ensureCalls = 0;
  let allowSuccess = false;

  const app = mountAuthHarness(t, {
    storage,
    isOnlineInitial: true,
    indexedDbNames: ['firebaseLocalStorageDb'],
    runtimeDeps: {
      loadAuthRuntime: async () => fakeAuth.runtime,
      loadStoreRuntime: async () => ({
        ensureUserProfile: async (u) => {
          ensureCalls += 1;
          if (ensureCalls === 1) return firstProfileCall.promise;
          if (!allowSuccess) {
            throw new Error(
              JSON.stringify({
                error: 'The service is currently unavailable.',
                authInfo: { userId: u.uid, email: 'alice_profile_race@example.com' },
                operationType: 'write',
                path: `users/${u.uid}`,
              })
            );
          }
          return makeProfile(u.uid);
        },
        updateUserPreferences: async () => {},
      }),
    },
  });

  await app.render();
  await waitUntil(app, () => ensureCalls === 1, 'initial ensureUserProfile started');

  // Connection flaps and fires 'online' while first ensureUserProfile call is still rejecting
  await app.update(() => {
    app.online.onLine = false;
    app.online.onLine = true;
    app.win.dispatchEvent(new Event('online'));
  });
  await app.update(() => {
    firstProfileCall.reject(new Error('client is offline'));
  });

  // Missed 'online' triggers one catch-up retry (ensureCalls === 2), which fails online and STOPS (no infinite loop!)
  await waitUntil(
    app,
    () => ensureCalls === 2 && app.auth.profileError !== null,
    'catch-up retry ran once and settled safely'
  );
  await flushAsync(app, 25);
  assert.equal(ensureCalls, 2);
  assert.equal(app.auth.profileReady, false);
  assertNoSensitiveLeak(app.auth.profileError, ['alice_profile_race', 'authInfo', 'users/']);
  assertNoSensitiveLeak(app.auth.authError, ['alice_profile_race', 'authInfo', 'users/']);

  // Visibility return recovers once backend is healthy
  allowSuccess = true;
  await app.update(() => {
    app.doc.visibilityState = 'visible';
    app.doc.dispatchEvent(new Event('visibilitychange'));
  });
  await waitUntil(app, () => app.auth.profileReady, 'visibilitychange recovers profile');
  assert.equal(ensureCalls, 3);
  assert.equal(app.auth.authError, null);
  assert.equal(app.auth.profileError, null);
});

test('Phase 8.5B: stale ensureUserProfile and savePreferences replies cannot overwrite new owner UI', async (t) => {
  const storage = memoryStorage();
  storage.setItem(AUTH_SESSION_HINT_KEY, '1');

  const alice = makeUser('alice_stale');
  const bob = makeUser('bob_new');
  const fakeAuth = createFakeAuthRuntime(alice);

  const aliceProfileDeferred = createDeferred<UserProfileDoc>();
  const alicePrefDeferred = createDeferred<void>();
  const prefWrites: Array<{ uid: string; patch: Record<string, unknown> }> = [];
  let alicePrefAttempted = false;

  const app = mountAuthHarness(t, {
    storage,
    isOnlineInitial: true,
    indexedDbNames: ['firebaseLocalStorageDb'],
    runtimeDeps: {
      loadAuthRuntime: async () => fakeAuth.runtime,
      loadStoreRuntime: async () => ({
        ensureUserProfile: async (u) => {
          if (u.uid === 'alice_stale' && !alicePrefAttempted) {
            return aliceProfileDeferred.promise;
          }
          return makeProfile(u.uid);
        },
        updateUserPreferences: async (uid, patch) => {
          prefWrites.push({ uid, patch });
          if (uid === 'alice_stale') {
            return alicePrefDeferred.promise;
          }
        },
      }),
    },
  });

  await app.render();
  await waitUntil(app, () => app.auth.user?.uid === 'alice_stale', 'alice active');

  // Switch to Bob BEFORE Alice's profile finishes loading
  await app.update(() => {
    fakeAuth.emitUser(bob);
  });
  await waitUntil(
    app,
    () => app.auth.user?.uid === 'bob_new' && app.auth.profileReady,
    'bob profile ready'
  );

  // Now Alice's stale ensureUserProfile rejects late with raw JSON -> Bob's UI must stay untouched
  await app.update(() => {
    aliceProfileDeferred.reject(
      new Error(JSON.stringify({ error: 'permission-denied', authInfo: { userId: 'alice_stale' } }))
    );
  });
  await flushAsync(app, 10);
  assert.equal(app.auth.user?.uid, 'bob_new');
  assert.equal(app.auth.profile?.uid, 'bob_new');
  assert.equal(app.auth.profileReady, true);
  assert.equal(app.auth.profileError, null);
  assert.equal(app.auth.authError, null);

  // Switch back to Alice, make her profile ready, start an offline + slow online pref save, then switch to Bob
  alicePrefAttempted = true;
  await app.update(() => {
    fakeAuth.emitUser(alice);
  });
  await waitUntil(
    app,
    () => app.auth.user?.uid === 'alice_stale' && app.auth.profileReady,
    'alice profile ready'
  );

  // Offline preference save queues for Alice only; switching to Bob before reconnect drops Alice's pending queue
  await app.update(async () => {
    app.online.onLine = false;
    await app.auth.savePreferences({ theme: 'dark' });
  });
  assert.equal(app.auth.profile?.theme, 'dark');
  assert.equal(prefWrites.length, 0);

  await app.update(() => {
    app.online.onLine = true;
  });
  // Trigger Alice online pref save in flight, then switch to Bob BEFORE it rejects
  let aliceSavePromise!: Promise<void>;
  await app.update(() => {
    aliceSavePromise = app.auth.savePreferences({ preferredRole: 'reviewer' });
  });
  await waitUntil(app, () => prefWrites.length === 1, 'alice pref write started');

  await app.update(() => {
    fakeAuth.emitUser(bob);
  });
  await waitUntil(
    app,
    () => app.auth.user?.uid === 'bob_new' && app.auth.profileReady,
    'bob active again'
  );

  await app.update(async () => {
    alicePrefDeferred.reject(
      new Error(
        JSON.stringify({
          error: 'Missing or insufficient permissions.',
          authInfo: { userId: 'alice_stale', email: 'alice_stale@example.com' },
          path: 'users/alice_stale',
        })
      )
    );
    await aliceSavePromise;
    app.win.dispatchEvent(new Event('online'));
  });
  await flushAsync(app, 10);

  // Bob's UI has zero errors and Alice's offline/stale patch never wrote to Bob
  assert.equal(app.auth.authError, null);
  assert.equal(app.auth.profile?.uid, 'bob_new');
  assert.equal(app.auth.profile?.theme, 'light');
  assert.equal(prefWrites.some((w) => w.uid === 'bob_new'), false);
});

test('Phase 8.5B: offline preference save flushes on reconnect for same owner and sanitizes errors', async (t) => {
  const storage = memoryStorage();
  storage.setItem(AUTH_SESSION_HINT_KEY, '1');

  const alice = makeUser('alice_prefs');
  const fakeAuth = createFakeAuthRuntime(alice);
  const writes: Array<{ uid: string; patch: Record<string, unknown> }> = [];
  let failNextPrefWrite = false;

  const app = mountAuthHarness(t, {
    storage,
    isOnlineInitial: true,
    indexedDbNames: ['firebaseLocalStorageDb'],
    runtimeDeps: {
      loadAuthRuntime: async () => fakeAuth.runtime,
      loadStoreRuntime: async () => ({
        ensureUserProfile: async (u) => makeProfile(u.uid),
        updateUserPreferences: async (uid, patch) => {
          if (failNextPrefWrite) {
            failNextPrefWrite = false;
            throw new Error(
              JSON.stringify({
                error: 'Missing or insufficient permissions.',
                authInfo: { userId: uid, email: 'alice_prefs@example.com' },
                path: `users/${uid}`,
              })
            );
          }
          writes.push({ uid, patch });
        },
      }),
    },
  });

  await app.render();
  await waitUntil(app, () => app.auth.profileReady, 'alice profile ready for prefs');

  // Offline save updates local profile and queues without calling Firestore
  app.online.onLine = false;
  await app.update(async () => {
    await app.auth.savePreferences({ theme: 'dark' });
  });
  assert.equal(writes.length, 0);
  assert.equal(app.auth.profile?.theme, 'dark');
  assert.equal(app.auth.authError, null);

  // Reconnect flushes the queued patch
  await app.update(() => {
    app.online.onLine = true;
    app.win.dispatchEvent(new Event('online'));
  });
  await waitUntil(app, () => writes.length === 1, 'queued preference flushed on reconnect');
  assert.deepEqual(writes[0], { uid: 'alice_prefs', patch: { theme: 'dark' } });

  // Online preference write failure surfaces safe sanitized error
  failNextPrefWrite = true;
  await app.update(async () => {
    await app.auth.savePreferences({ preferredRole: 'intuition' });
  });
  assert.ok(app.auth.authError);
  assert.match(app.auth.authError, /permissions/i);
  assertNoSensitiveLeak(app.auth.authError, ['alice_prefs', 'alice_prefs@example.com', 'users/']);
});

test('Phase 8.5B: signOut, Incognito privacy, cancelled popup, and same-UID re-emissions behave safely', async (t) => {
  const storage = memoryStorage();
  storage.setItem(AUTH_SESSION_HINT_KEY, '1');

  const alice = makeUser('alice_priv');
  const fakeAuth = createFakeAuthRuntime(alice);
  let ensureCalls = 0;

  const app = mountAuthHarness(t, {
    storage,
    isOnlineInitial: true,
    indexedDbNames: ['firebaseLocalStorageDb'],
    runtimeDeps: {
      loadAuthRuntime: async () => fakeAuth.runtime,
      loadStoreRuntime: async () => ({
        ensureUserProfile: async (u) => {
          ensureCalls += 1;
          return makeProfile(u.uid);
        },
        updateUserPreferences: async () => {},
      }),
    },
  });

  await app.render();
  await waitUntil(app, () => app.auth.profileReady, 'alice ready');
  assert.equal(ensureCalls, 1);

  // Re-emitting same User reference or refreshed token for same UID must NOT break profileReady
  await app.update(() => {
    fakeAuth.emitUser(alice);
    fakeAuth.emitUser(makeUser('alice_priv', { displayName: 'Alice Refreshed' }));
  });
  await flushAsync(app, 10);
  assert.equal(app.auth.profileReady, true);
  assert.equal(ensureCalls, 1);

  // signOut failure surfaces safe sanitized error and keeps session intact
  fakeAuth.setSignOutError(
    new Error('signOut boom for alice_priv@example.com (alice_priv)\n    at signOut (Auth.ts:10:2)')
  );
  await app.update(async () => {
    await app.auth.signOutUser();
  });
  assert.ok(app.auth.authError);
  assertNoSensitiveLeak(app.auth.authError, ['alice_priv', 'alice_priv@example.com', 'Auth.ts']);
  assert.equal(app.auth.user?.uid, 'alice_priv');

  // enterIncognito failure when signOut throws keeps signed-in user and sanitizes error
  await app.update(async () => {
    await app.auth.enterIncognito();
  });
  assert.equal(app.auth.incognito, false);
  assertNoSensitiveLeak(app.auth.authError, ['alice_priv', 'Auth.ts']);

  // Clear signOut error -> enterIncognito succeeds, signs out, clears hint, isolates state
  fakeAuth.setSignOutError(null);
  await app.update(async () => {
    await app.auth.enterIncognito();
  });
  assert.equal(app.auth.incognito, true);
  assert.equal(app.auth.user, null);
  assert.equal(app.auth.learnerKey, 'private');
  assert.equal(app.auth.profileReady, false);
  assert.equal(storage.getItem(AUTH_SESSION_HINT_KEY), null);

  // Background auth emission while Incognito is active cannot leak into Incognito or unmask on exit
  await app.update(() => {
    fakeAuth.emitUser(alice);
  });
  assert.equal(app.auth.incognito, true);
  assert.equal(app.auth.user, null);
  assert.equal(app.auth.learnerKey, 'private');

  // Cancelled Google sign-in popup inside Incognito keeps Incognito active and authError null
  fakeAuth.setPopupError({ code: 'auth/popup-closed-by-user' });
  await app.update(async () => {
    await app.auth.signInWithGoogle();
  });
  assert.equal(app.auth.incognito, true);
  assert.equal(app.auth.user, null);
  assert.equal(app.auth.learnerKey, 'private');
  assert.equal(app.auth.authError, null);

  // Successful sign-in from Incognito exits Incognito and commits new user
  const bob = makeUser('bob_after_incog');
  fakeAuth.setPopupResult(bob);
  await app.update(async () => {
    await app.auth.signInWithGoogle();
  });
  await waitUntil(
    app,
    () => !app.auth.incognito && app.auth.user?.uid === 'bob_after_incog' && app.auth.profileReady,
    'sign in from incognito switches to bob'
  );
  assert.equal(app.auth.learnerKey, 'account:bob_after_incog');

  // Clean signOut transitions back to guest and clears session hint
  await app.update(async () => {
    await app.auth.signOutUser();
  });
  assert.equal(app.auth.user, null);
  assert.equal(app.auth.learnerKey, 'guest');
  assert.equal(app.auth.profileReady, false);
  assert.equal(storage.getItem(AUTH_SESSION_HINT_KEY), null);
});

test('Phase 8.5B: offline signInWithGoogle fails safely, preserves Incognito, and handles stale signOut/store replies', async (t) => {
  const storage = memoryStorage();
  storage.setItem(AUTH_SESSION_HINT_KEY, '1');

  const alice = makeUser('alice_so');
  const bob = makeUser('bob_so');
  const signOutGate = createDeferred<void>();
  const storeGate = createDeferred<StudyStoreRuntime>();
  const ensuredUids: string[] = [];

  let currentUser: User | null = alice;
  const listeners = new Set<(user: User | null) => void>();
  let authLoadCalls = 0;

  const customAuthRuntime: FirebaseAuthRuntime = {
    auth: {
      get currentUser() {
        return currentUser;
      },
    } as unknown as FirebaseAuthRuntime['auth'],
    googleProvider: {} as FirebaseAuthRuntime['googleProvider'],
    onAuthStateChanged: (_auth, next) => {
      listeners.add(next);
      queueMicrotask(() => {
        if (listeners.has(next)) next(currentUser);
      });
      return () => {
        listeners.delete(next);
      };
    },
    signInWithPopup: async () => {
      throw new Error('offline');
    },
    signOut: async () => {
      await signOutGate.promise;
    },
  };

  const app = mountAuthHarness(t, {
    storage,
    isOnlineInitial: true,
    indexedDbNames: ['firebaseLocalStorageDb'],
    runtimeDeps: {
      loadAuthRuntime: async () => {
        authLoadCalls += 1;
        return customAuthRuntime;
      },
      loadStoreRuntime: () => storeGate.promise,
    },
  });

  await app.render();
  await waitUntil(app, () => app.auth.user?.uid === 'alice_so', 'alice signed in');

  // Switch to Bob while loadStoreRuntime is still pending -> resolving storeGate must ONLY call ensureUserProfile for Bob
  await app.update(() => {
    currentUser = bob;
    for (const listener of listeners) listener(bob);
  });
  await waitUntil(app, () => app.auth.user?.uid === 'bob_so', 'bob active');

  await app.update(() => {
    storeGate.resolve({
      ensureUserProfile: async (u) => {
        ensuredUids.push(u.uid);
        return makeProfile(u.uid);
      },
      updateUserPreferences: async () => {},
    });
  });
  await waitUntil(app, () => app.auth.profileReady, 'bob ready after storeGate resolves');
  assert.deepEqual(ensuredUids, ['bob_so']);

  // Start signOutUser while signOut is slow, then switch to new user before stale signOut rejects
  let staleSignOutPromise!: Promise<void>;
  await app.update(() => {
    staleSignOutPromise = app.auth.signOutUser();
  });
  const carol = makeUser('carol_so');
  await app.update(() => {
    currentUser = carol;
    for (const listener of listeners) listener(carol);
  });
  await waitUntil(app, () => app.auth.user?.uid === 'carol_so' && app.auth.profileReady, 'carol ready');

  await app.update(async () => {
    signOutGate.reject(new Error('late signOut failure for bob_so@example.com'));
    await staleSignOutPromise;
  });
  assert.equal(app.auth.user?.uid, 'carol_so');
  assert.equal(app.auth.authError, null);
  assert.equal(authLoadCalls, 1);
});

test('Phase 8.5B: missed offline->online transition between deferral and listener setup recovers automatically', async (t) => {
  const storage = memoryStorage();
  storage.setItem(AUTH_SESSION_HINT_KEY, '1');

  const alice = makeUser('alice_missed');
  const fakeAuth = createFakeAuthRuntime(alice);
  let onlineChecks = 0;
  let ensureCalls = 0;

  // Simulate navigator.onLine flipping from false (when profile effect checks) to true (when reconnect effect installs)
  // without dispatching an 'online' event in between.
  const app = mountAuthHarness(t, {
    storage,
    isOnlineInitial: false,
    indexedDbNames: ['firebaseLocalStorageDb'],
    runtimeDeps: {
      isOnline: () => {
        onlineChecks += 1;
        return onlineChecks > 2;
      },
      loadAuthRuntime: async () => fakeAuth.runtime,
      loadStoreRuntime: async () => ({
        ensureUserProfile: async (u) => {
          ensureCalls += 1;
          return makeProfile(u.uid);
        },
        updateUserPreferences: async () => {},
      }),
    },
  });

  await app.render();
  await waitUntil(app, () => app.auth.profileReady, 'missed online check automatically recovers profile');
  assert.equal(ensureCalls, 1);
  assert.equal(app.auth.user?.uid, 'alice_missed');
});

test('Phase 8.5B: offline signInWithGoogle fails safely and keeps Incognito private', async (t) => {
  let authLoads = 0;
  const app = mountAuthHarness(t, {
    isOnlineInitial: false,
    indexedDbNames: [],
    runtimeDeps: {
      loadAuthRuntime: async () => {
        authLoads += 1;
        throw new Error('Should not load auth runtime when offline signIn is rejected upfront');
      },
    },
  });
  await app.render();
  await waitUntil(app, () => app.auth.authReady, 'guest offline ready');
  await app.update(async () => {
    await app.auth.enterIncognito();
    await app.auth.signInWithGoogle();
  });
  assert.equal(authLoads, 0);
  assert.equal(app.auth.incognito, true);
  assert.equal(app.auth.learnerKey, 'private');
  assert.match(app.auth.authError ?? '', /offline/i);
  assertNoSensitiveLeak(app.auth.authError);
});

test('entering Incognito before the startup probe signs out a persisted account even with blocked storage', async (t) => {
  const brokenStorage: Storage = {
    get length() {
      return 0;
    },
    key: () => null,
    getItem: () => {
      throw new Error('SecurityError: storage blocked');
    },
    setItem: () => {
      throw new Error('SecurityError: storage blocked');
    },
    removeItem: () => {
      throw new Error('SecurityError: storage blocked');
    },
    clear: () => {},
  };

  let authLoads = 0;
  const alice = makeUser('alice_deferred_incog');
  const fakeAuth = createFakeAuthRuntime(alice);
  let startupCb: (() => void) | null = null;

  const app = mountAuthHarness(t, {
    storage: brokenStorage,
    isOnlineInitial: true,
    indexedDbNames: ['firebaseLocalStorageDb'],
    runtimeDeps: {
      scheduleStartup: (cb) => {
        startupCb = cb;
        return () => {
          startupCb = null;
        };
      },
      loadAuthRuntime: async () => {
        authLoads += 1;
        return fakeAuth.runtime;
      },
      loadStoreRuntime: async () => ({
        ensureUserProfile: async (u) => makeProfile(u.uid),
        updateUserPreferences: async () => {},
      }),
    },
  });

  await app.render();
  // User enters Incognito BEFORE startup callback runs
  await app.update(async () => {
    await app.auth.enterIncognito();
  });
  assert.equal(app.auth.incognito, true);
  assert.equal(app.auth.learnerKey, 'private');

  assert.equal(fakeAuth.getCounts().signOutCalls, 1);
  // The delayed startup callback must not restore a user while Incognito is active.
  await app.update(() => {
    startupCb?.();
  });
  await flushAsync(app, 10);
  assert.equal(authLoads, 1);
  assert.equal(app.auth.user, null);

  // Leaving private study must not reopen another person's account on a shared device.
  await app.update(() => {
    app.auth.exitIncognito();
  });
  await flushAsync(app, 10);
  assert.equal(app.auth.learnerKey, 'guest');
  assert.equal(app.auth.user, null);
  assert.equal(app.auth.profileReady, false);
  assert.equal(authLoads, 1);
});

