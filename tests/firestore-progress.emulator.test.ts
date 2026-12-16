import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
import test from 'node:test';
import {
  initializeTestEnvironment,
  assertFails,
  type RulesTestContext,
} from '@firebase/rules-unit-testing';
import {
  collection,
  disableNetwork,
  doc,
  documentId,
  enableNetwork,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  orderBy,
  query,
  Timestamp,
  where,
  writeBatch,
  type DocumentReference,
  type Firestore,
} from 'firebase/firestore';
import { ensureProfile, readAllProgress, writeProgress } from '../src/lib/firestoreProgress';
import {
  getPendingProgressUploadCount,
  loadScopedProgressState,
  saveScopedProgressEntry,
  type ScopedProgressState,
  type StorageLike,
} from '../src/lib/localStudyStore';
import {
  hydrateAndSyncProofProgressController,
  type ConfirmedCloudSnapshot,
  type ProofProgressCloudAdapter,
} from '../src/hooks/useProofProgress';

function createMemoryStorage(): StorageLike {
  const data = new Map<string, string>();
  return {
    getItem: (key) => (data.has(key) ? data.get(key)! : null),
    setItem: (key, value) => {
      data.set(key, value);
    },
    removeItem: (key) => {
      data.delete(key);
    },
  };
}

function pinServerDocInCache(ref: DocumentReference): Promise<() => void> {
  return new Promise((resolve, reject) => {
    let settled = false;
    let unsubscribe: () => void = () => {};
    unsubscribe = onSnapshot(
      ref,
      (snap) => {
        if (!settled && snap.exists() && !snap.metadata.fromCache) {
          settled = true;
          resolve(unsubscribe);
        }
      },
      (err) => {
        if (!settled) {
          settled = true;
          unsubscribe();
          reject(err);
        }
      }
    );
  });
}

/**
 * Unwraps the exact modular Firestore delegate configured by @firebase/rules-unit-testing
 * (with its loopback emulator connection and mockUserToken) without constructing a separate
 * unconfigured Firestore instance via getFirestore(getApp(...)).
 */
function toModularFirestore(compatDb: ReturnType<RulesTestContext['firestore']>): Firestore {
  const delegate = (compatDb as unknown as { _delegate?: Firestore })._delegate;
  assert.ok(delegate, 'Expected rules-unit-testing Firestore compat wrapper to expose _delegate');
  return delegate;
}

test('owners can edit paginated progress and concurrent saves preserve fields and creation time', async () => {
  const env = await initializeTestEnvironment({
    projectId: 'demo-number-theory',
    firestore: { rules: await readFile(new URL('../firestore.rules', import.meta.url), 'utf8') },
  });
  try {
    await env.clearFirestore();
    const aliceDb = toModularFirestore(
      env.authenticatedContext('alice', { email_verified: true }).firestore()
    );
    const bobDb = toModularFirestore(
      env.authenticatedContext('bob', { email_verified: true }).firestore()
    );

    await ensureProfile(
      aliceDb,
      { uid: 'alice', displayName: 'Alice', email: 'alice@example.org', photoURL: null },
      { preferredModel: 'gemini-4-hydrogen', preferredRole: 'socratic', theme: 'light' }
    );

    const item = { chapter: 1, id: 'target', badge: 'Thm', title: 'Target' };
    const original = await writeProgress(aliceDb, 'alice', item, { note: 'Original' });

    await env.withSecurityRulesDisabled(async (ctx) => {
      const seed = toModularFirestore(ctx.firestore());
      const batch = writeBatch(seed);
      for (let i = 0; i < 101; i++) {
        batch.set(doc(seed, 'users', 'alice', 'progress', `ch1_earlier_${i}`), {
          ownerId: 'alice',
          chapter: 1,
          itemId: `earlier_${i}`,
          badge: 'Thm',
          title: 'Proof',
          status: 'in_progress',
          bookmarked: false,
          note: '',
          createdAt: Timestamp.now(),
          updatedAt: Timestamp.now(),
        });
      }
      await batch.commit();
    });

    assert.equal(Object.keys(await readAllProgress(aliceDb, 'alice')).length, 102);

    await Promise.all([
      writeProgress(aliceDb, 'alice', item, { note: 'Updated' }),
      writeProgress(aliceDb, 'alice', item, { bookmarked: true }),
    ]);

    const saved = (await readAllProgress(aliceDb, 'alice'))[original.itemKey];
    assert.equal(saved.createdAtMs, original.createdAtMs);
    assert.equal(saved.note, 'Updated');
    assert.equal(saved.bookmarked, true);

    await assertFails(getDoc(doc(bobDb, 'users/alice/progress', original.itemKey)));
    await assertFails(getDocs(collection(bobDb, 'users/alice/progress')));
    await assertFails(writeProgress(bobDb, 'alice', item, { note: 'Changed' }));
  } finally {
    await env.cleanup();
  }
});

test('authoritative progress reads reject offline and partial caches, preserve local queued records, and sync after reconnect', async () => {
  const env = await initializeTestEnvironment({
    projectId: 'demo-number-theory',
    firestore: { rules: await readFile(new URL('../firestore.rules', import.meta.url), 'utf8') },
  });
  let unpinPartialCache: (() => void) | undefined;
  try {
    await env.clearFirestore();
    const aliceRemoteDb = toModularFirestore(
      env.authenticatedContext('alice', { email_verified: true }).firestore()
    );
    const aliceColdOfflineDb = toModularFirestore(
      env.authenticatedContext('alice', { email_verified: true }).firestore()
    );
    const aliceDb = toModularFirestore(
      env.authenticatedContext('alice', { email_verified: true }).firestore()
    );

    await ensureProfile(
      aliceRemoteDb,
      { uid: 'alice', displayName: 'Alice', email: 'alice@example.org', photoURL: null },
      { preferredModel: 'gemini-4-hydrogen', preferredRole: 'socratic', theme: 'light' }
    );

    const itemCached = { chapter: 1, id: 'thm-1.10', badge: 'Thm 1.10', title: 'Euclidean Algorithm' };
    const itemServerConfirmed = { chapter: 2, id: 'def-2.1', badge: 'Def 2.1', title: 'Divisibility' };
    const itemRemoteWhileOffline = { chapter: 3, id: 'thm-3.1', badge: 'Thm 3.1', title: 'Division Algorithm' };
    const itemQueuedOffline = { chapter: 4, id: 'thm-4.2', badge: 'Thm 4.2', title: 'Wilson Theorem' };

    const serverDoc1 = await writeProgress(aliceRemoteDb, 'alice', itemCached, {
      status: 'mastered',
      note: 'Server confirmed 1',
    });
    const serverDoc2 = await writeProgress(aliceRemoteDb, 'alice', itemServerConfirmed, {
      status: 'bookmarked',
      bookmarked: true,
      note: 'Server confirmed 2',
    });

    const storage = createMemoryStorage();
    const remoteAdapter: ProofProgressCloudAdapter = {
      loadAllProgress: (uid) => readAllProgress(aliceRemoteDb, uid),
      upsertProofProgress: (uid, item, changes) => writeProgress(aliceRemoteDb, uid, item, changes),
    };
    const stateBox: { current: ScopedProgressState } = {
      current: loadScopedProgressState('alice', storage),
    };
    const confirmedHistory: ConfirmedCloudSnapshot[] = [];

    const initialHydrate = await hydrateAndSyncProofProgressController({
      uid: 'alice',
      isCancelled: () => false,
      getLatestState: () => stateBox.current,
      applyState: (nextState, confirmed) => {
        stateBox.current = nextState;
        confirmedHistory.push(confirmed);
      },
      loadCloudAdapter: async () => remoteAdapter,
      storage,
    });
    assert.partialDeepStrictEqual(initialHydrate, { cancelled: false, uploadedCount: 0, error: false, remainingPendingCount: 0 });
    assert.equal(loadScopedProgressState('alice', storage).confirmedDocs[serverDoc2.itemKey]?.note, 'Server confirmed 2');

    // Cold/empty offline cache: raw getDocs returns empty cache, authoritative readAllProgress rejects, reconnect succeeds.
    await disableNetwork(aliceColdOfflineDb);
    const coldQuery = query(
      collection(aliceColdOfflineDb, 'users', 'alice', 'progress'),
      where('ownerId', '==', 'alice'),
      orderBy(documentId()),
      limit(100)
    );
    const coldCachedSnap = await getDocs(coldQuery);
    assert.equal(coldCachedSnap.metadata.fromCache, true);
    assert.equal(coldCachedSnap.size, 0);
    await assert.rejects(() => readAllProgress(aliceColdOfflineDb, 'alice'));

    await enableNetwork(aliceColdOfflineDb);
    const coldReconnected = await readAllProgress(aliceColdOfflineDb, 'alice');
    assert.deepEqual(
      Object.keys(coldReconnected).sort(),
      [serverDoc1.itemKey, serverDoc2.itemKey].sort()
    );

    // Partial offline cache: aliceDb caches only serverDoc1, goes offline, and must reject authoritative reads.
    unpinPartialCache = await pinServerDocInCache(
      doc(aliceDb, 'users', 'alice', 'progress', serverDoc1.itemKey)
    );
    await disableNetwork(aliceDb);

    const aliceQuery = query(
      collection(aliceDb, 'users', 'alice', 'progress'),
      where('ownerId', '==', 'alice'),
      orderBy(documentId()),
      limit(100)
    );
    const partialCachedSnap = await getDocs(aliceQuery);
    assert.equal(partialCachedSnap.metadata.fromCache, true);
    assert.equal(partialCachedSnap.size, 1);
    assert.equal(partialCachedSnap.docs[0].id, serverDoc1.itemKey);

    await assert.rejects(() => readAllProgress(aliceDb, 'alice'));

    // Another online device writes serverDoc3 while aliceDb is offline; locally, Alice queues two edits.
    const serverDoc3 = await writeProgress(aliceRemoteDb, 'alice', itemRemoteWhileOffline, {
      status: 'in_progress',
      note: 'Created on remote device while offline',
    });

    const queuedNew = saveScopedProgressEntry(
      itemQueuedOffline,
      { status: 'mastered', bookmarked: true, note: 'Queued offline new proof' },
      { ownerId: 'alice', storage, nowMs: serverDoc1.updatedAtMs + 5_000 }
    );
    saveScopedProgressEntry(
      itemCached,
      { note: 'Edited offline on primary device' },
      { ownerId: 'alice', storage, nowMs: serverDoc1.updatedAtMs + 6_000 }
    );

    const aliceAdapter: ProofProgressCloudAdapter = {
      loadAllProgress: (uid) => readAllProgress(aliceDb, uid),
      upsertProofProgress: (uid, item, changes) => writeProgress(aliceDb, uid, item, changes),
    };
    stateBox.current = loadScopedProgressState('alice', storage);
    confirmedHistory.length = 0;

    const offlineHydrate = await hydrateAndSyncProofProgressController({
      uid: 'alice',
      isCancelled: () => false,
      getLatestState: () => stateBox.current,
      applyState: (nextState, confirmed) => {
        stateBox.current = nextState;
        confirmedHistory.push(confirmed);
      },
      loadCloudAdapter: async () => aliceAdapter,
      storage,
    });
    assert.partialDeepStrictEqual(offlineHydrate, { cancelled: false, uploadedCount: 0, error: true });
    assert.equal(confirmedHistory.at(-1)?.error, true);

    const persistedWhileOffline = loadScopedProgressState('alice', storage);
    assert.equal(
      persistedWhileOffline.localDocs[serverDoc2.itemKey]?.note,
      'Server confirmed 2'
    );
    assert.equal(
      persistedWhileOffline.confirmedDocs[serverDoc2.itemKey]?.note,
      'Server confirmed 2'
    );
    assert.equal(
      persistedWhileOffline.localDocs[serverDoc1.itemKey]?.note,
      'Edited offline on primary device'
    );
    assert.equal(
      persistedWhileOffline.localDocs[queuedNew.doc.itemKey]?.note,
      'Queued offline new proof'
    );
    assert.deepEqual(
      [...persistedWhileOffline.pendingKeys].sort(),
      [serverDoc1.itemKey, queuedNew.doc.itemKey].sort()
    );
    assert.equal(getPendingProgressUploadCount(persistedWhileOffline), 2);

    // Reconnect: authoritative read returns server state (including serverDoc3) and controller flushes local queue.
    unpinPartialCache();
    unpinPartialCache = undefined;
    await enableNetwork(aliceDb);

    const serverBeforeSync = await readAllProgress(aliceDb, 'alice');
    assert.deepEqual(
      Object.keys(serverBeforeSync).sort(),
      [serverDoc1.itemKey, serverDoc2.itemKey, serverDoc3.itemKey].sort()
    );
    assert.equal(
      serverBeforeSync[serverDoc3.itemKey]?.note,
      'Created on remote device while offline'
    );

    stateBox.current = loadScopedProgressState('alice', storage);
    confirmedHistory.length = 0;
    const reconnectHydrate = await hydrateAndSyncProofProgressController({
      uid: 'alice',
      isCancelled: () => false,
      getLatestState: () => stateBox.current,
      applyState: (nextState, confirmed) => {
        stateBox.current = nextState;
        confirmedHistory.push(confirmed);
      },
      loadCloudAdapter: async () => aliceAdapter,
      storage,
    });
    assert.partialDeepStrictEqual(reconnectHydrate, { cancelled: false, uploadedCount: 2, error: false, remainingPendingCount: 0 });
    const finalConfirmed = confirmedHistory.at(-1);
    assert.ok(finalConfirmed);
    assert.equal(finalConfirmed.error, undefined);

    const finalStored = loadScopedProgressState('alice', storage);
    assert.deepEqual(finalStored.pendingKeys, []);
    assert.equal(getPendingProgressUploadCount(finalStored, finalConfirmed.docs), 0);
    assert.equal(
      finalStored.localDocs[serverDoc1.itemKey]?.note,
      'Edited offline on primary device'
    );
    assert.equal(finalStored.localDocs[serverDoc1.itemKey]?.status, 'mastered');
    assert.equal(finalStored.localDocs[serverDoc2.itemKey]?.note, 'Server confirmed 2');
    assert.equal(finalStored.localDocs[serverDoc2.itemKey]?.bookmarked, true);
    assert.equal(
      finalStored.localDocs[serverDoc3.itemKey]?.note,
      'Created on remote device while offline'
    );
    assert.equal(finalStored.localDocs[queuedNew.doc.itemKey]?.note, 'Queued offline new proof');
    assert.equal(finalStored.localDocs[queuedNew.doc.itemKey]?.status, 'mastered');
    assert.equal(finalStored.localDocs[queuedNew.doc.itemKey]?.bookmarked, true);

    const remoteVerify = await readAllProgress(aliceRemoteDb, 'alice');
    assert.deepEqual(
      Object.keys(remoteVerify).sort(),
      [serverDoc1.itemKey, serverDoc2.itemKey, serverDoc3.itemKey, queuedNew.doc.itemKey].sort()
    );
    assert.equal(remoteVerify[serverDoc1.itemKey]?.note, 'Edited offline on primary device');
    assert.equal(remoteVerify[queuedNew.doc.itemKey]?.note, 'Queued offline new proof');
  } finally {
    unpinPartialCache?.();
    await env.cleanup();
  }
});
