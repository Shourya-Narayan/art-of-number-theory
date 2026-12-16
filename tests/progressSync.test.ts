import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import {
  persistProgressNoteAction,
  type PersistProgressNoteActionResult,
} from '../src/components/ProgressNotesTab';
import {
  hydrateAndSyncProofProgressController,
  syncPendingProgressBatchController,
  useProofProgress,
  type ProofProgressCloudAdapter,
  type UseProofProgressOptions,
} from '../src/hooks/useProofProgress';
import {
  readAllProgress,
  writeProgress,
  type AuthoritativeProgressPage,
  type AuthoritativeProgressSnapshot,
  type ProgressChanges,
  type ProgressItem,
  type ProofProgressDoc,
} from '../src/lib/firestoreProgress';
import {
  loadLocalProgress,
  loadScopedProgressState,
  LOCAL_PROGRESS_STORAGE_KEY,
  readExistingUidProgressState,
  saveLocalProgressEntry,
  saveScopedProgressEntry,
  type ScopedProgressState,
} from '../src/lib/localStudyStore';
import { toSafeItemKey } from '../src/lib/studyValidation';
import { hookHarness, memoryStorage } from './helpers/hookHarness';

const BASE_TS = new Date(2026, 2, 10, 12, 0, 0, 0).getTime();
const noOp = () => {};

function makeItem(index: number, chapter = 1): ProgressItem {
  const id = `thm-${chapter}.${index}`;
  return {
    chapter,
    id,
    badge: `Thm ${chapter}.${index}`,
    title: `Proof ${chapter}.${index}`,
  };
}

function makeDoc(
  overrides: Partial<ProofProgressDoc> & { itemId: string; ownerId?: string }
): ProofProgressDoc {
  const chapter = overrides.chapter ?? 1;
  const itemKey = overrides.itemKey ?? toSafeItemKey(chapter, overrides.itemId);
  return {
    itemKey,
    ownerId: overrides.ownerId ?? 'alice',
    chapter,
    itemId: overrides.itemId,
    badge: overrides.badge ?? `Thm ${chapter}.1`,
    title: overrides.title ?? `Proof ${overrides.itemId}`,
    status: overrides.status ?? 'in_progress',
    bookmarked: overrides.bookmarked ?? false,
    note: overrides.note ?? '',
    createdAtMs: overrides.createdAtMs ?? BASE_TS,
    updatedAtMs: overrides.updatedAtMs ?? BASE_TS + 1000,
  };
}

function makeSnap(
  doc: ProofProgressDoc,
  metadata?: { fromCache?: boolean; hasPendingWrites?: boolean },
  omitTimestamp = false
): AuthoritativeProgressSnapshot {
  return {
    id: doc.itemKey,
    metadata,
    data: () => ({
      ownerId: doc.ownerId,
      chapter: doc.chapter,
      itemId: doc.itemId,
      badge: doc.badge,
      title: doc.title,
      status: doc.status,
      bookmarked: doc.bookmarked,
      note: doc.note,
      createdAt: { toMillis: () => doc.createdAtMs },
      updatedAt: omitTimestamp ? undefined : { toMillis: () => doc.updatedAtMs },
    }),
  };
}

async function flushAsync(
  app: { update: (cb: () => void | Promise<void>) => Promise<void> },
  waitMs = 15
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

function createServerAdapter(
  _uid: string,
  initialServerDocs: Record<string, ProofProgressDoc> = {},
  hooks?: {
    onRead?: (targetUid: string, callIndex: number) => Promise<void> | void;
    onUpsert?: (
      targetUid: string,
      item: ProgressItem,
      changes: ProgressChanges,
      callIndex: number
    ) => Promise<void> | void;
  }
): {
  adapter: ProofProgressCloudAdapter;
  serverDocs: Record<string, ProofProgressDoc>;
  readUids: string[];
  upsertedKeys: string[];
  getReadCount: () => number;
} {
  const serverDocs: Record<string, ProofProgressDoc> = { ...initialServerDocs };
  const readUids: string[] = [];
  const upsertedKeys: string[] = [];
  let nextServerTs = BASE_TS + 10_000;

  const adapter: ProofProgressCloudAdapter = {
    loadAllProgress: async (targetUid) => {
      readUids.push(targetUid);
      if (hooks?.onRead) {
        await hooks.onRead(targetUid, readUids.length);
      }
      const owned: Record<string, ProofProgressDoc> = {};
      for (const [key, doc] of Object.entries(serverDocs)) {
        if (doc.ownerId === targetUid) owned[key] = { ...doc };
      }
      return owned;
    },
    upsertProofProgress: async (targetUid, item, changes) => {
      const itemKey = toSafeItemKey(item.chapter, item.id);
      upsertedKeys.push(itemKey);
      if (hooks?.onUpsert) {
        await hooks.onUpsert(targetUid, item, changes, upsertedKeys.length);
      }
      nextServerTs += 10;
      const prev = serverDocs[itemKey];
      const committed: ProofProgressDoc = {
        itemKey,
        ownerId: targetUid,
        chapter: item.chapter,
        itemId: item.id,
        badge: item.badge,
        title: item.title,
        status: changes.status ?? prev?.status ?? 'in_progress',
        bookmarked: changes.bookmarked ?? prev?.bookmarked ?? false,
        note: changes.note ?? prev?.note ?? '',
        createdAtMs: prev?.createdAtMs ?? nextServerTs,
        updatedAtMs: nextServerTs,
      };
      serverDocs[itemKey] = committed;
      return committed;
    },
  };

  return {
    adapter,
    serverDocs,
    readUids,
    upsertedKeys,
    getReadCount: () => readUids.length,
  };
}

test('Phase 8.5B: lazy Firebase split stays intact across useProofProgress and ProgressNotesTab', () => {
  for (const relPath of [
    path.resolve(process.cwd(), 'src', 'hooks', 'useProofProgress.ts'),
    path.resolve(process.cwd(), 'src', 'components', 'ProgressNotesTab.tsx'),
  ]) {
    const sourceText = fs.readFileSync(relPath, 'utf8');
    const staticImports = Array.from(
      sourceText.matchAll(/^\s*import\s+(?!type\b)[\s\S]*?\s+from\s+['"]([^'"]+)['"]\s*;/gm),
      (match) => match[1]
    );
    for (const spec of staticImports) {
      assert.equal(
        /(?:^|\/)(?:firebase(?:Auth)?|studyStore|firestoreProgress)(?:\.[tj]s)?$/i.test(spec),
        false,
        `Unexpected static runtime Firebase/studyStore import "${spec}" in ${relPath}`
      );
    }
  }
});

test('server-only readAllProgress enforces pagination, rejects cache/pending-writes, and checks ownership and timestamps', async () => {
  const uid = 'alice';
  const docs = Array.from({ length: 5 }, (_, idx) =>
    makeDoc({
      itemId: `thm-1.${idx + 1}`,
      ownerId: uid,
      note: `Server ${idx + 1}`,
      updatedAtMs: BASE_TS + (idx + 1) * 1000,
    })
  );

  const pageFrom = (
    start: number,
    end: number,
    metadata?: { fromCache?: boolean; hasPendingWrites?: boolean },
    docMeta?: (idx: number) => { fromCache?: boolean; hasPendingWrites?: boolean } | undefined
  ): AuthoritativeProgressPage => {
    const slice = docs.slice(start, end).map((d, offset) =>
      makeSnap(d, docMeta ? docMeta(start + offset) : undefined)
    );
    return {
      docs: slice,
      size: slice.length,
      metadata: metadata ?? { fromCache: false, hasPendingWrites: false },
    };
  };

  // Multi-page server-confirmed read succeeds (2 + 2 + 1)
  let pageCalls = 0;
  const loaded = await readAllProgress({} as never, uid, {
    pageSize: 2,
    fetchPage: async (cursor) => {
      pageCalls += 1;
      if (!cursor) return pageFrom(0, 2);
      if (cursor.id === docs[1].itemKey) return pageFrom(2, 4);
      return pageFrom(4, 5);
    },
  });
  assert.equal(pageCalls, 3);
  assert.equal(Object.keys(loaded).length, 5);
  assert.equal(loaded[docs[4].itemKey].note, 'Server 5');

  // Rejects page 1 fromCache: true
  await assert.rejects(
    () =>
      readAllProgress({} as never, uid, {
        pageSize: 2,
        fetchPage: async () => pageFrom(0, 2, { fromCache: true, hasPendingWrites: false }),
      }),
    /cache-only/i
  );

  // Rejects page 2 fromCache: true without returning partial page 1
  await assert.rejects(
    () =>
      readAllProgress({} as never, uid, {
        pageSize: 2,
        fetchPage: async (cursor) =>
          !cursor ? pageFrom(0, 2) : pageFrom(2, 4, { fromCache: true, hasPendingWrites: false }),
      }),
    /cache-only/i
  );

  // Rejects page with hasPendingWrites: true
  await assert.rejects(
    () =>
      readAllProgress({} as never, uid, {
        pageSize: 2,
        fetchPage: async () => pageFrom(0, 2, { fromCache: false, hasPendingWrites: true }),
      }),
    /pending writes/i
  );

  // Rejects individual doc with fromCache: true even if page metadata claims server
  await assert.rejects(
    () =>
      readAllProgress({} as never, uid, {
        pageSize: 5,
        fetchPage: async () =>
          pageFrom(0, 5, { fromCache: false, hasPendingWrites: false }, (idx) =>
            idx === 3 ? { fromCache: true } : undefined
          ),
      }),
    /cache-only/i
  );

  // Rejects foreign ownerId document
  await assert.rejects(
    () =>
      readAllProgress({} as never, uid, {
        pageSize: 5,
        fetchPage: async () => ({
          metadata: { fromCache: false, hasPendingWrites: false },
          size: 1,
          docs: [makeSnap(makeDoc({ itemId: 'thm-1.9', ownerId: 'bob' }))],
        }),
      }),
    /different owner/i
  );

  // Rejects incomplete server timestamp
  await assert.rejects(
    () =>
      readAllProgress({} as never, uid, {
        pageSize: 5,
        fetchPage: async () => ({
          metadata: { fromCache: false, hasPendingWrites: false },
          size: 1,
          docs: [makeSnap(docs[0], undefined, true)],
        }),
      }),
    /Incomplete server progress timestamp/
  );

  // Rejects non-advancing pagination cursor
  await assert.rejects(
    () =>
      readAllProgress({} as never, uid, {
        pageSize: 2,
        fetchPage: async () => pageFrom(0, 2),
      }),
    /cursor did not advance/i
  );

  assert.equal(typeof writeProgress, 'function');
});

test('controller enforces batch cap 25 on 26 pending items and resumes remaining 1 via continuation pass', async () => {
  const storage = memoryStorage();
  const uid = 'alice_ctrl_26';
  for (let i = 1; i <= 26; i++) {
    saveScopedProgressEntry(makeItem(i), { note: `Note ${i}`, status: 'mastered' }, {
      ownerId: uid,
      nowMs: BASE_TS + i * 10,
      storage,
    });
  }

  let state: ScopedProgressState = loadScopedProgressState(uid, storage);
  const { adapter, serverDocs, getReadCount } = createServerAdapter(uid);

  // Even when a caller requests >25, batch cap 25 is strictly enforced per pass
  const firstPass = await hydrateAndSyncProofProgressController({
    uid,
    isCancelled: () => false,
    getLatestState: () => state,
    applyState: (next) => {
      state = next;
    },
    loadCloudAdapter: async () => adapter,
    storage,
    maxUploadsPerPass: 30,
  });

  assert.equal(firstPass.cancelled, false);
  assert.equal(firstPass.error, false);
  assert.equal(firstPass.uploadedCount, 25);
  assert.equal(firstPass.remainingPendingCount, 1);
  assert.equal(firstPass.hasMore, true);
  assert.equal(Object.keys(serverDocs).length, 25);
  assert.equal(getReadCount(), 1);

  const secondPass = await syncPendingProgressBatchController({
    uid,
    isCancelled: () => false,
    getLatestState: () => state,
    applyState: (next) => {
      state = next;
    },
    loadCloudAdapter: async () => adapter,
    storage,
    maxUploadsPerPass: 25,
    hasFullSnapshot: true,
  });

  assert.equal(secondPass.cancelled, false);
  assert.equal(secondPass.error, false);
  assert.equal(secondPass.uploadedCount, 1);
  assert.equal(secondPass.remainingPendingCount, 0);
  assert.equal(secondPass.hasMore, false);
  assert.equal(Object.keys(serverDocs).length, 26);
  assert.equal(getReadCount(), 1);
});

test('failed server-only hydration preserves local and confirmed records with exact pending counts and recovers on retry', async (t) => {
  const storage = memoryStorage();
  const uid = 'alice_hydrate_fail';
  const confirmedItem = makeItem(1);
  const pendingItem = makeItem(2);
  const remoteItem = makeItem(3);

  const preConfirmed = makeDoc({
    itemId: confirmedItem.id,
    ownerId: uid,
    status: 'mastered',
    note: 'Confirmed earlier',
    createdAtMs: BASE_TS,
    updatedAtMs: BASE_TS + 100,
  });

  // Seed 1 confirmed entry + 1 pending offline edit
  saveScopedProgressEntry(confirmedItem, { status: 'mastered', note: 'Confirmed earlier' }, {
    ownerId: uid,
    nowMs: BASE_TS + 100,
    storage,
  });
  const seeded = loadScopedProgressState(uid, storage);
  storage.setItem(
    `aont:local-progress:uid:v1:${uid}`,
    JSON.stringify({
      schemaVersion: 1,
      ownerId: uid,
      localDocs: { [preConfirmed.itemKey]: preConfirmed },
      confirmedDocs: { [preConfirmed.itemKey]: preConfirmed },
      hasConfirmedSnapshot: true,
      localSeqByKey: { [preConfirmed.itemKey]: seeded.localSeqByKey[preConfirmed.itemKey] },
      pendingKeys: [],
    })
  );
  saveScopedProgressEntry(pendingItem, { note: 'Pending local draft' }, {
    ownerId: uid,
    nowMs: BASE_TS + 200,
    storage,
  });

  let rejectRead = true;
  let readCalls = 0;
  const { adapter, serverDocs, upsertedKeys } = createServerAdapter(
    uid,
    {
      [preConfirmed.itemKey]: preConfirmed,
      [toSafeItemKey(remoteItem.chapter, remoteItem.id)]: makeDoc({
        itemId: remoteItem.id,
        ownerId: uid,
        note: 'Added from another device',
        updatedAtMs: BASE_TS + 500,
      }),
    },
    {
      onRead: async () => {
        readCalls += 1;
        if (rejectRead) {
          throw new Error('Rejected cache-only Firestore progress query snapshot.');
        }
      },
    }
  );

  const app = hookHarness(
    t,
    (props: UseProofProgressOptions) => useProofProgress(props),
    storage
  );

  await app.render({
    userUid: uid,
    profileReady: true,
    profileError: false,
    retryProfile: noOp,
    incognito: false,
    showToast: noOp,
    loadCloudAdapter: async () => adapter,
    backoffDelaysMs: [5, 10],
  });

  await waitUntil(
    app,
    () => readCalls === 3 && !app.current.isSyncing && app.current.progressState === 'error',
    'hydration bounded retries exhausted'
  );
  await flushAsync(app, 25);

  assert.equal(readCalls, 3);
  assert.equal(upsertedKeys.length, 0);
  assert.equal(app.current.progressState, 'error');
  assert.equal(app.current.pendingUploadCount, 1);
  assert.equal(app.current.progressMap[preConfirmed.itemKey]?.note, 'Confirmed earlier');
  assert.equal(
    app.current.progressMap[toSafeItemKey(pendingItem.chapter, pendingItem.id)]?.note,
    'Pending local draft'
  );

  // Server recovers and manual retryProgress() hydrates remote item + uploads ONLY the 1 pending item
  rejectRead = false;
  await app.update(() => {
    app.current.retryProgress();
  });

  await waitUntil(
    app,
    () => !app.current.isSyncing && app.current.progressState === 'ready',
    'hydration recovery complete'
  );

  assert.equal(app.current.pendingUploadCount, 0);
  assert.deepEqual(upsertedKeys, [toSafeItemKey(pendingItem.chapter, pendingItem.id)]);
  assert.equal(
    app.current.progressMap[toSafeItemKey(remoteItem.chapter, remoteItem.id)]?.note,
    'Added from another device'
  );
  assert.equal(
    serverDocs[toSafeItemKey(pendingItem.chapter, pendingItem.id)]?.note,
    'Pending local draft'
  );
});

test('hook drains 26 pending edits across batch cap 25 in continuation passes with one cloud read', async (t) => {
  const storage = memoryStorage();
  const uid = 'alice_26_hook';
  for (let i = 1; i <= 26; i++) {
    saveScopedProgressEntry(makeItem(i), { note: `Queued ${i}`, status: 'mastered' }, {
      ownerId: uid,
      nowMs: BASE_TS + i * 20,
      storage,
    });
  }

  let pendingInStorageBefore26th = -1;
  let confirmedInStorageBefore26th = -1;
  const toasts: string[] = [];

  const { adapter, serverDocs, getReadCount, upsertedKeys } = createServerAdapter(
    uid,
    {},
    {
      onUpsert: async (_u, _item, _changes, callIndex) => {
        if (callIndex === 26) {
          const snapshot = readExistingUidProgressState(uid, storage);
          pendingInStorageBefore26th = snapshot?.pendingKeys.length ?? -1;
          confirmedInStorageBefore26th = Object.keys(snapshot?.confirmedDocs ?? {}).length;
        }
      },
    }
  );

  const app = hookHarness(
    t,
    (props: UseProofProgressOptions) => useProofProgress(props),
    storage
  );

  await app.render({
    userUid: uid,
    profileReady: true,
    profileError: false,
    retryProfile: noOp,
    incognito: false,
    showToast: (msg) => toasts.push(msg),
    loadCloudAdapter: async () => adapter,
  });

  await waitUntil(
    app,
    () => !app.current.isSyncing && app.current.pendingUploadCount === 0,
    '26 pending notes drained'
  );

  assert.equal(getReadCount(), 1);
  assert.equal(upsertedKeys.length, 26);
  assert.equal(confirmedInStorageBefore26th, 25);
  assert.equal(pendingInStorageBefore26th, 1);
  assert.equal(Object.keys(serverDocs).length, 26);
  assert.equal(app.current.progressState, 'ready');
  assert.equal(app.current.pendingUploadCount, 0);
  assert.deepEqual(toasts, ['Synced 26 local notes to cloud']);
});

test('hook drains >50 pending items with partial failures, bounded retries, accurate pending counts, and manual recovery', async (t) => {
  const storage = memoryStorage();
  const uid = 'alice_55_partial';
  for (let i = 1; i <= 55; i++) {
    saveScopedProgressEntry(makeItem(i), { note: `Item ${i}`, status: 'mastered' }, {
      ownerId: uid,
      nowMs: BASE_TS + i * 20,
      storage,
    });
  }

  const key5 = toSafeItemKey(1, makeItem(5).id);
  const key30 = toSafeItemKey(1, makeItem(30).id);
  const key52 = toSafeItemKey(1, makeItem(52).id);
  const attemptsByKey = new Map<string, number>();
  let allowItem52 = false;

  const { adapter, serverDocs, getReadCount } = createServerAdapter(
    uid,
    {},
    {
      onUpsert: async (_u, item) => {
        const key = toSafeItemKey(item.chapter, item.id);
        const count = (attemptsByKey.get(key) ?? 0) + 1;
        attemptsByKey.set(key, count);
        if (key === key5 && count === 1) throw new Error('Transient error on 5');
        if (key === key30 && count <= 2) throw new Error('Transient error on 30');
        if (key === key52 && !allowItem52) throw new Error('Persistent error on 52');
      },
    }
  );

  const app = hookHarness(
    t,
    (props: UseProofProgressOptions) => useProofProgress(props),
    storage
  );

  await app.render({
    userUid: uid,
    profileReady: true,
    profileError: false,
    retryProfile: noOp,
    incognito: false,
    showToast: noOp,
    loadCloudAdapter: async () => adapter,
    backoffDelaysMs: [10, 15],
  });

  await waitUntil(
    app,
    () =>
      (attemptsByKey.get(key52) ?? 0) === 3 &&
      !app.current.isSyncing &&
      app.current.progressState === 'error',
    '55-item bounded retries exhausted'
  );

  // Even after extra wait and visibilitychange, bounded retries do not loop
  await app.update(() => {
    app.doc.visibilityState = 'visible';
    app.doc.dispatchEvent(new Event('visibilitychange'));
  });
  await flushAsync(app, 35);

  assert.equal(getReadCount(), 1);
  assert.equal(attemptsByKey.get(key5), 2);
  assert.equal(attemptsByKey.get(key30), 3);
  assert.equal(attemptsByKey.get(key52), 3);
  assert.equal(Object.keys(serverDocs).length, 54);
  assert.equal(key52 in serverDocs, false);
  assert.equal(app.current.pendingUploadCount, 1);
  assert.equal(app.current.progressState, 'error');
  assert.equal(app.current.progressMap[key52]?.note, 'Item 52');

  const storedBeforeManual = readExistingUidProgressState(uid, storage)!;
  assert.deepEqual(storedBeforeManual.pendingKeys, [key52]);
  assert.equal(storedBeforeManual.confirmedDocs[key52], undefined);

  // Recover backend and manually retry -> uploads only remaining 1 item
  allowItem52 = true;
  await app.update(() => {
    app.current.retryProgress();
  });

  await waitUntil(
    app,
    () => !app.current.isSyncing && app.current.pendingUploadCount === 0,
    'manual retry finishes item 52'
  );

  assert.equal(Object.keys(serverDocs).length, 55);
  assert.equal(serverDocs[key52]?.note, 'Item 52');
  assert.equal(app.current.pendingUploadCount, 0);
  assert.equal(app.current.progressState, 'ready');
});

test('simultaneous visibility, online, and manual retry requests coalesce with zero duplicate uploads', async (t) => {
  const storage = memoryStorage();
  const uid = 'alice_coalesce';
  for (let i = 1; i <= 3; i++) {
    saveScopedProgressEntry(makeItem(i), { note: `Coalesce ${i}` }, {
      ownerId: uid,
      nowMs: BASE_TS + i * 10,
      storage,
    });
  }

  let releaseRead!: () => void;
  const readGate = new Promise<void>((resolve) => {
    releaseRead = resolve;
  });

  const { adapter, upsertedKeys, getReadCount } = createServerAdapter(
    uid,
    {},
    {
      onRead: async (_u, callIndex) => {
        if (callIndex === 1) await readGate;
      },
      onUpsert: async () => {
        await new Promise((resolve) => setTimeout(resolve, 10));
      },
    }
  );

  const app = hookHarness(
    t,
    (props: UseProofProgressOptions) => useProofProgress(props),
    storage
  );

  await app.render({
    userUid: uid,
    profileReady: true,
    profileError: false,
    retryProfile: noOp,
    incognito: false,
    showToast: noOp,
    loadCloudAdapter: async () => adapter,
  });

  await waitUntil(app, () => getReadCount() === 1 && app.current.isSyncing, 'initial read active');

  // Trigger visibility, online, and manual retry simultaneously during initial flight
  await app.update(() => {
    app.doc.visibilityState = 'visible';
    app.doc.dispatchEvent(new Event('visibilitychange'));
    app.win.dispatchEvent(new Event('online'));
    app.current.retryProgress();
    app.current.retryProgress();
  });

  await app.update(() => {
    releaseRead();
  });

  await waitUntil(
    app,
    () => !app.current.isSyncing && app.current.pendingUploadCount === 0,
    'coalesced initial sync completed'
  );

  assert.equal(getReadCount(), 1);
  assert.equal(upsertedKeys.length, 3);
  assert.equal(new Set(upsertedKeys).size, 3);

  // Also test simultaneous triggers after going offline and queuing one more edit
  app.online.onLine = false;
  const extraItem = makeItem(4);
  await app.update(async () => {
    await persistProgressNoteAction({
      item: extraItem,
      changes: { note: 'Queued offline 4', status: 'mastered' },
      uid,
      profileReady: true,
      incognito: false,
      isOnline: false,
      onProgressUpdated: app.current.handleProgressUpdated,
      storage,
    });
  });
  assert.equal(app.current.pendingUploadCount, 1);

  const uploadsBeforeReconnect = upsertedKeys.length;
  app.online.onLine = true;
  await app.update(() => {
    app.win.dispatchEvent(new Event('online'));
    app.doc.dispatchEvent(new Event('visibilitychange'));
    app.current.retryProgress();
  });

  await waitUntil(
    app,
    () => !app.current.isSyncing && app.current.pendingUploadCount === 0,
    'reconnect simultaneous sync completed'
  );

  assert.deepEqual(upsertedKeys.slice(uploadsBeforeReconnect), [
    toSafeItemKey(extraItem.chapter, extraItem.id),
  ]);
});

test('offline edits to two different proofs persist before profileReady and offline, and sync cleanly on reconnect', async (t) => {
  const storage = memoryStorage();
  const uid = 'alice_two_proofs';
  const proofA = makeItem(1, 1);
  const proofB = makeItem(2, 2);
  const keyA = toSafeItemKey(proofA.chapter, proofA.id);
  const keyB = toSafeItemKey(proofB.chapter, proofB.id);

  let loaderCalls = 0;
  const { adapter, serverDocs, upsertedKeys } = createServerAdapter(uid);

  const app = hookHarness(
    t,
    (props: UseProofProgressOptions) => useProofProgress(props),
    storage
  );

  // 1. Before profileReady: adapter is never loaded and edits persist to UID store
  await app.render({
    userUid: uid,
    profileReady: false,
    profileError: false,
    retryProfile: noOp,
    incognito: false,
    showToast: noOp,
    loadCloudAdapter: async () => {
      loaderCalls += 1;
      return adapter;
    },
  });

  await app.update(async () => {
    const resA = await persistProgressNoteAction({
      item: proofA,
      changes: { status: 'mastered', note: 'Pre-profile A' },
      uid,
      profileReady: false,
      incognito: false,
      isOnline: true,
      onProgressUpdated: app.current.handleProgressUpdated,
      upsertCloud: async () => assert.fail('Must not hit cloud before profileReady'),
      storage,
    });
    assert.equal(resA.cloudSynced, false);

    const resB = await persistProgressNoteAction({
      item: proofB,
      changes: { bookmarked: true, note: 'Pre-profile B' },
      uid,
      profileReady: false,
      incognito: false,
      isOnline: true,
      onProgressUpdated: app.current.handleProgressUpdated,
      upsertCloud: async () => assert.fail('Must not hit cloud before profileReady'),
      storage,
    });
    assert.equal(resB.cloudSynced, false);
  });

  assert.equal(loaderCalls, 0);
  assert.equal(app.current.pendingUploadCount, 2);

  // 2. Profile becomes ready while browser is offline -> edits remain intact, zero cloud calls
  app.online.onLine = false;
  await app.render({
    userUid: uid,
    profileReady: true,
    profileError: false,
    retryProfile: noOp,
    incognito: false,
    showToast: noOp,
    loadCloudAdapter: async () => {
      loaderCalls += 1;
      return adapter;
    },
  });

  await app.update(async () => {
    await persistProgressNoteAction({
      item: proofB,
      changes: { note: 'Offline B v2', status: 'bookmarked' },
      uid,
      profileReady: true,
      incognito: false,
      isOnline: false,
      onProgressUpdated: app.current.handleProgressUpdated,
      upsertCloud: async () => assert.fail('Must not hit cloud while offline'),
      storage,
    });
  });

  assert.equal(loaderCalls, 0);
  assert.equal(app.current.progressState, 'error');
  assert.equal(app.current.pendingUploadCount, 2);
  assert.equal(app.current.progressMap[keyA]?.note, 'Pre-profile A');
  assert.equal(app.current.progressMap[keyB]?.note, 'Offline B v2');
  assert.equal(app.current.progressMap[keyB]?.bookmarked, true);

  // 3. Reconnect -> both proofs upload cleanly
  app.online.onLine = true;
  await app.update(() => {
    app.win.dispatchEvent(new Event('online'));
  });

  await waitUntil(
    app,
    () => !app.current.isSyncing && app.current.pendingUploadCount === 0,
    'offline two-proof edits synced'
  );

  assert.equal(loaderCalls, 1);
  assert.equal(app.current.progressState, 'ready');
  assert.deepEqual([...upsertedKeys].sort(), [keyA, keyB].sort());
  assert.equal(serverDocs[keyA]?.note, 'Pre-profile A');
  assert.equal(serverDocs[keyB]?.note, 'Offline B v2');
  assert.equal(serverDocs[keyB]?.bookmarked, true);
});

test('same-proof mid-flight save serializes uploads, enforces latest seq guards, and avoids duplicate writes', async (t) => {
  const storage = memoryStorage();
  const uid = 'alice_midflight';
  const item = makeItem(1);
  const itemKey = toSafeItemKey(item.chapter, item.id);

  saveScopedProgressEntry(item, { note: 'Edit v1', status: 'in_progress' }, {
    ownerId: uid,
    nowMs: BASE_TS + 100,
    storage,
  });

  let releaseV1!: () => void;
  const v1Gate = new Promise<void>((resolve) => {
    releaseV1 = resolve;
  });
  let releaseV2!: () => void;
  const v2Gate = new Promise<void>((resolve) => {
    releaseV2 = resolve;
  });

  let activeForItem = 0;
  let maxConcurrentForItem = 0;
  const observedNotes: string[] = [];

  const adapter: ProofProgressCloudAdapter = {
    loadAllProgress: async () => ({}),
    upsertProofProgress: async (targetUid, targetItem, changes) => {
      activeForItem += 1;
      maxConcurrentForItem = Math.max(maxConcurrentForItem, activeForItem);
      const note = changes.note ?? '';
      observedNotes.push(note);
      try {
        if (note === 'Edit v1') {
          await v1Gate;
          // Return an artificially high server timestamp to prove seq guard beats timestamp
          return makeDoc({
            itemId: targetItem.id,
            ownerId: targetUid,
            status: changes.status ?? 'in_progress',
            bookmarked: Boolean(changes.bookmarked),
            note: 'Edit v1',
            createdAtMs: BASE_TS + 100,
            updatedAtMs: BASE_TS + 999_999,
          });
        }
        await v2Gate;
        return makeDoc({
          itemId: targetItem.id,
          ownerId: targetUid,
          status: changes.status ?? 'in_progress',
          bookmarked: Boolean(changes.bookmarked),
          note,
          createdAtMs: BASE_TS + 100,
          updatedAtMs: BASE_TS + 2000,
        });
      } finally {
        activeForItem -= 1;
      }
    },
  };

  const app = hookHarness(
    t,
    (props: UseProofProgressOptions) => useProofProgress(props),
    storage
  );

  await app.render({
    userUid: uid,
    profileReady: true,
    profileError: false,
    retryProfile: noOp,
    incognito: false,
    showToast: noOp,
    loadCloudAdapter: async () => adapter,
  });

  await waitUntil(app, () => observedNotes.length === 1, 'v1 upload started');

  // Fire same-proof mid-flight save via persistProgressNoteAction while v1 is in flight
  let v2ActionPromise!: Promise<PersistProgressNoteActionResult>;
  await app.update(() => {
    v2ActionPromise = persistProgressNoteAction({
      item,
      changes: { note: 'Edit v2 newer', status: 'mastered' },
      uid,
      profileReady: true,
      incognito: false,
      isOnline: true,
      onProgressUpdated: app.current.handleProgressUpdated,
      upsertCloud: adapter.upsertProofProgress,
      storage,
    });
  });

  // v2 saved locally right away, pendingUploadCount === 1, and v2 did NOT overlap v1
  assert.equal(app.current.progressMap[itemKey]?.note, 'Edit v2 newer');
  assert.equal(app.current.pendingUploadCount, 1);
  assert.equal(observedNotes.length, 1);
  assert.equal(maxConcurrentForItem, 1);

  // Release v1 -> stale ack must NOT clobber v2 or drop pendingUploadCount
  await app.update(() => {
    releaseV1();
  });
  await waitUntil(app, () => observedNotes.length === 2, 'v2 serialized upload started');

  assert.equal(app.current.progressMap[itemKey]?.note, 'Edit v2 newer');
  assert.equal(app.current.pendingUploadCount, 1);
  assert.equal(maxConcurrentForItem, 1);

  // Release v2 -> resolves cleanly with zero duplicate Batch 2 uploads
  let v2Result!: PersistProgressNoteActionResult;
  await app.update(async () => {
    releaseV2();
    v2Result = await v2ActionPromise;
  });
  await waitUntil(
    app,
    () => !app.current.isSyncing && app.current.pendingUploadCount === 0,
    'v2 confirmed'
  );

  assert.equal(v2Result.cloudSynced, true);
  assert.deepEqual(observedNotes, ['Edit v1', 'Edit v2 newer']);
  assert.equal(app.current.progressMap[itemKey]?.note, 'Edit v2 newer');
  assert.equal(app.current.progressMap[itemKey]?.status, 'mastered');
  assert.equal(app.current.pendingUploadCount, 0);
  assert.equal(app.current.progressState, 'ready');

  // Also test direct handleProgressUpdated mid-flight edit on a second proof while another upload is paused
  const item2 = makeItem(2);
  const item2Key = toSafeItemKey(item2.chapter, item2.id);
  let releaseDirectV1!: () => void;
  const directV1Gate = new Promise<void>((resolve) => {
    releaseDirectV1 = resolve;
  });
  let directV1Blocked = true;
  const directAdapter: ProofProgressCloudAdapter = {
    loadAllProgress: adapter.loadAllProgress,
    upsertProofProgress: async (targetUid, targetItem, changes) => {
      observedNotes.push(changes.note ?? '');
      if (targetItem.id === item2.id && directV1Blocked && changes.note === 'Direct v1') {
        await directV1Gate;
        return makeDoc({
          itemId: targetItem.id,
          ownerId: targetUid,
          note: 'Direct v1',
          updatedAtMs: BASE_TS + 999_999,
        });
      }
      return makeDoc({
        itemId: targetItem.id,
        ownerId: targetUid,
        status: changes.status ?? 'in_progress',
        bookmarked: Boolean(changes.bookmarked),
        note: changes.note ?? '',
        updatedAtMs: BASE_TS + 5000,
      });
    },
  };

  await app.render({
    userUid: uid,
    profileReady: true,
    profileError: false,
    retryProfile: noOp,
    incognito: false,
    showToast: noOp,
    loadCloudAdapter: async () => directAdapter,
  });

  await app.update(() => {
    app.current.handleProgressUpdated(
      makeDoc({ itemId: item2.id, ownerId: uid, note: 'Direct v1', updatedAtMs: BASE_TS + 3000 })
    );
  });

  await waitUntil(app, () => observedNotes.includes('Direct v1'), 'Direct v1 in flight');

  await app.update(() => {
    app.current.handleProgressUpdated(
      makeDoc({ itemId: item2.id, ownerId: uid, note: 'Direct v2', updatedAtMs: BASE_TS + 3500 })
    );
  });
  assert.equal(app.current.progressMap[item2Key]?.note, 'Direct v2');
  assert.equal(app.current.pendingUploadCount, 1);

  directV1Blocked = false;
  await app.update(() => {
    releaseDirectV1();
  });

  await waitUntil(
    app,
    () => !app.current.isSyncing && app.current.pendingUploadCount === 0,
    'Direct v2 confirmed after v1'
  );
  assert.deepEqual(observedNotes.slice(2), ['Direct v1', 'Direct v2']);
  assert.equal(app.current.progressMap[item2Key]?.note, 'Direct v2');
});

test('failed mid-flight persistProgressNoteAction write re-queues via cloudError and recovers via bounded backoff', async (t) => {
  const storage = memoryStorage();
  const uid = 'alice_requeue';
  const item = makeItem(7);
  const itemKey = toSafeItemKey(item.chapter, item.id);

  let failFirstUpsert = true;
  let upsertAttempts = 0;
  const { adapter, serverDocs } = createServerAdapter(
    uid,
    {},
    {
      onUpsert: async () => {
        upsertAttempts += 1;
        if (failFirstUpsert && upsertAttempts === 1) {
          throw new Error('Temporary 503');
        }
      },
    }
  );

  const app = hookHarness(
    t,
    (props: UseProofProgressOptions) => useProofProgress(props),
    storage
  );

  await app.render({
    userUid: uid,
    profileReady: true,
    profileError: false,
    retryProfile: noOp,
    incognito: false,
    showToast: noOp,
    loadCloudAdapter: async () => adapter,
    backoffDelaysMs: [10, 20],
  });

  await waitUntil(app, () => app.current.progressState === 'ready', 'initial hydrate ready');

  let actionRes!: PersistProgressNoteActionResult;
  await app.update(async () => {
    actionRes = await persistProgressNoteAction({
      item,
      changes: { note: 'Needs re-queue', status: 'mastered' },
      uid,
      profileReady: true,
      incognito: false,
      isOnline: true,
      onProgressUpdated: app.current.handleProgressUpdated,
      upsertCloud: adapter.upsertProofProgress,
      storage,
    });
  });

  assert.equal(actionRes.cloudSynced, false);
  assert.match(actionRes.error ?? '', /Cloud sync failed.*saved on this device/);
  assert.doesNotMatch(actionRes.error ?? '', /Temporary 503/);
  assert.equal(app.current.progressMap[itemKey]?.note, 'Needs re-queue');
  assert.equal(app.current.pendingUploadCount, 1);
  assert.equal(app.current.progressState, 'error');

  // Bounded backoff automatically retries and clears pendingUploadCount and error
  failFirstUpsert = false;
  await waitUntil(
    app,
    () => !app.current.isSyncing && app.current.pendingUploadCount === 0 && app.current.progressState === 'ready',
    're-queued write recovered via backoff'
  );

  assert.equal(upsertAttempts, 2);
  assert.equal(serverDocs[itemKey]?.note, 'Needs re-queue');
  assert.equal(app.current.pendingUploadCount, 0);
  assert.equal(app.current.progressState, 'ready');
});

test('user switch during read or upload aborts stale writes and preserves UID, guest, and incognito isolation', async (t) => {
  const storage = memoryStorage();
  const aliceUid = 'alice_switch';
  const bobUid = 'bob_switch';

  const alicePendingItem = makeItem(1);
  const alicePendingKey = toSafeItemKey(alicePendingItem.chapter, alicePendingItem.id);
  const bobDoc = makeDoc({
    itemId: 'thm-2.1',
    chapter: 2,
    ownerId: bobUid,
    note: 'Bob cloud private',
    status: 'mastered',
  });

  // Seed guest note before any login -> must import once into Alice only
  saveLocalProgressEntry(alicePendingItem, { note: 'Guest once for Alice', status: 'mastered' }, {
    nowMs: BASE_TS + 50,
    storage,
  });

  let releaseAliceRead!: () => void;
  const aliceReadGate = new Promise<void>((resolve) => {
    releaseAliceRead = resolve;
  });
  let aliceReadCount = 0;

  let releaseAliceUpload!: () => void;
  const aliceUploadGate = new Promise<void>((resolve) => {
    releaseAliceUpload = resolve;
  });
  let blockAliceUpload = false;

  const { adapter, serverDocs, upsertedKeys } = createServerAdapter(
    aliceUid,
    { [bobDoc.itemKey]: bobDoc },
    {
      onRead: async (targetUid) => {
        if (targetUid === aliceUid) {
          aliceReadCount += 1;
          if (aliceReadCount === 1) await aliceReadGate;
        }
      },
      onUpsert: async (targetUid, item) => {
        if (targetUid === aliceUid && blockAliceUpload && item.id === alicePendingItem.id) {
          await aliceUploadGate;
        }
      },
    }
  );

  const app = hookHarness(
    t,
    (props: UseProofProgressOptions) => useProofProgress(props),
    storage
  );

  // Phase A: Start Alice hydrate (read paused in flight), then switch to Bob
  await app.render({
    userUid: aliceUid,
    profileReady: true,
    profileError: false,
    retryProfile: noOp,
    incognito: false,
    showToast: noOp,
    loadCloudAdapter: async () => adapter,
  });

  await waitUntil(app, () => aliceReadCount === 1 && app.current.isSyncing, 'Alice read in flight');

  await app.render({
    userUid: bobUid,
    profileReady: true,
    profileError: false,
    retryProfile: noOp,
    incognito: false,
    showToast: noOp,
    loadCloudAdapter: async () => adapter,
  });

  // Immediately isolated on switch, before Alice read resolves
  assert.equal(alicePendingKey in app.current.progressMap, false);

  await waitUntil(
    app,
    () => !app.current.isSyncing && app.current.progressState === 'ready',
    'Bob hydrated'
  );
  assert.deepEqual(Object.keys(app.current.progressMap), [bobDoc.itemKey]);

  // Release stale Alice read -> must not affect Bob or upload Alice's pending note
  await app.update(() => {
    releaseAliceRead();
  });
  await flushAsync(app, 25);
  assert.deepEqual(Object.keys(app.current.progressMap), [bobDoc.itemKey]);
  assert.equal(upsertedKeys.length, 0);
  assert.deepEqual(Object.keys(loadLocalProgress(storage)), []);

  // Phase B: Switch back to Alice with upload paused, queue a mid-flight UI save on the same locked proof, then switch to Bob -> Incognito -> Guest
  blockAliceUpload = true;
  await app.render({
    userUid: aliceUid,
    profileReady: true,
    profileError: false,
    retryProfile: noOp,
    incognito: false,
    showToast: noOp,
    loadCloudAdapter: async () => adapter,
  });

  await waitUntil(
    app,
    () => upsertedKeys.includes(alicePendingKey),
    'Alice upload in flight'
  );

  let abortedUiSave!: Promise<PersistProgressNoteActionResult>;
  let supersededCloudCalled = false;
  await app.update(() => {
    abortedUiSave = persistProgressNoteAction({
      item: alicePendingItem,
      changes: { note: 'Alice queued during switch' },
      uid: aliceUid,
      profileReady: true,
      incognito: false,
      isOnline: true,
      onProgressUpdated: app.current.handleProgressUpdated,
      upsertCloud: async () => {
        supersededCloudCalled = true;
        return assert.fail('Superseded Alice UI save must abort before hitting cloud');
      },
      storage,
    });
  });

  // Switch away to Bob while Alice upload + queued UI save are in flight
  await app.render({
    userUid: bobUid,
    profileReady: true,
    profileError: false,
    retryProfile: noOp,
    incognito: false,
    showToast: noOp,
    loadCloudAdapter: async () => adapter,
  });
  await waitUntil(app, () => app.current.progressState === 'ready', 'Bob ready after Alice switch');

  // Release Alice's in-flight upload and verify queued UI save aborted cleanly before calling upsertCloud
  let midSaveRes!: PersistProgressNoteActionResult;
  await app.update(async () => {
    releaseAliceUpload();
    midSaveRes = await abortedUiSave;
  });
  await flushAsync(app, 30);

  assert.equal(supersededCloudCalled, false);
  assert.equal(midSaveRes.cloudSynced, false);
  assert.deepEqual(Object.keys(app.current.progressMap), [bobDoc.itemKey]);
  assert.equal(serverDocs[alicePendingKey]?.note, 'Guest once for Alice');

  // Enter Incognito: verify zero storage mutations and memory-only clearing on exit
  const storageSnapshot = new Map<string, string>();
  for (let i = 0; i < storage.length; i++) {
    const k = storage.key(i)!;
    storageSnapshot.set(k, storage.getItem(k)!);
  }

  await app.render({
    userUid: bobUid,
    profileReady: true,
    profileError: false,
    retryProfile: noOp,
    incognito: true,
    showToast: noOp,
    loadCloudAdapter: async () => adapter,
  });

  await app.update(async () => {
    const incogRes = await persistProgressNoteAction({
      item: makeItem(9),
      changes: { note: 'Incognito secret' },
      uid: bobUid,
      profileReady: true,
      incognito: true,
      onProgressUpdated: app.current.handleProgressUpdated,
      upsertCloud: async () => assert.fail('Incognito must not call cloud'),
      storage,
    });
    assert.equal(incogRes.notice, 'Incognito · Not saved');
  });

  assert.equal(app.current.pendingUploadCount, 0);
  assert.equal(Object.values(app.current.progressMap)[0]?.note, 'Incognito secret');
  assert.equal(storage.length, storageSnapshot.size);
  for (const [k, v] of storageSnapshot) {
    assert.equal(storage.getItem(k), v);
  }

  // Exit Incognito to Guest -> Incognito cleared, Bob/Alice completely hidden
  await app.render({
    userUid: undefined,
    profileReady: false,
    profileError: false,
    retryProfile: noOp,
    incognito: false,
    showToast: noOp,
    loadCloudAdapter: async () => adapter,
  });
  assert.deepEqual(Object.keys(app.current.progressMap), []);
  assert.equal(storage.getItem(LOCAL_PROGRESS_STORAGE_KEY), null);

  // Re-login as Alice -> Alice's queued mid-switch note syncs cleanly
  blockAliceUpload = false;
  await app.render({
    userUid: aliceUid,
    profileReady: true,
    profileError: false,
    retryProfile: noOp,
    incognito: false,
    showToast: noOp,
    loadCloudAdapter: async () => adapter,
  });

  await waitUntil(
    app,
    () => !app.current.isSyncing && app.current.pendingUploadCount === 0 && app.current.progressState === 'ready',
    'Alice final recovery sync'
  );

  assert.equal(app.current.progressMap[alicePendingKey]?.note, 'Alice queued during switch');
  assert.equal(serverDocs[alicePendingKey]?.note, 'Alice queued during switch');
  assert.equal(app.current.progressMap[bobDoc.itemKey], undefined);
});

test('foreign cloud commit owner is rejected and re-queued while blocked-storage online save still acknowledges cleanly', async (t) => {
  const storage = memoryStorage();
  const uid = 'alice_owner_guard';
  const item = makeItem(10);
  const itemKey = toSafeItemKey(item.chapter, item.id);

  let returnForeignOwner = true;
  const { adapter, serverDocs } = createServerAdapter(uid);
  const app = hookHarness(
    t,
    (props: UseProofProgressOptions) => useProofProgress(props),
    storage
  );

  await app.render({
    userUid: uid,
    profileReady: true,
    profileError: false,
    retryProfile: noOp,
    incognito: false,
    showToast: noOp,
    loadCloudAdapter: async () => adapter,
    backoffDelaysMs: [10],
  });
  await waitUntil(app, () => app.current.progressState === 'ready', 'initial ready');

  let foreignResult!: PersistProgressNoteActionResult;
  await app.update(async () => {
    foreignResult = await persistProgressNoteAction({
      item,
      changes: { note: 'Must stay Alice', status: 'mastered' },
      uid,
      profileReady: true,
      incognito: false,
      isOnline: true,
      onProgressUpdated: app.current.handleProgressUpdated,
      upsertCloud: async (_targetUid, targetItem, changes) =>
        makeDoc({
          itemId: targetItem.id,
          ownerId: returnForeignOwner ? 'bob' : uid,
          status: changes.status ?? 'in_progress',
          bookmarked: Boolean(changes.bookmarked),
          note: changes.note ?? '',
        }),
      storage,
    });
  });

  assert.equal(foreignResult.cloudSynced, false);
  assert.match(foreignResult.error ?? '', /different note/i);
  assert.equal(app.current.pendingUploadCount, 1);
  assert.equal(app.current.progressState, 'error');

  // Backoff retry uploads legitimately via adapter and clears pendingUploadCount
  returnForeignOwner = false;
  await waitUntil(
    app,
    () => !app.current.isSyncing && app.current.pendingUploadCount === 0 && app.current.progressState === 'ready',
    'recovered after foreign commit rejection'
  );
  assert.equal(serverDocs[itemKey]?.note, 'Must stay Alice');

  // Direct blocked-storage online save still confirms cleanly via fallbackState
  const blockedRes = await persistProgressNoteAction({
    item: makeItem(11),
    changes: { note: 'Blocked localStorage online sync' },
    uid,
    profileReady: true,
    incognito: false,
    isOnline: true,
    onProgressUpdated: noOp,
    upsertCloud: adapter.upsertProofProgress,
    storage: null,
  });
  assert.equal(blockedRes.cloudSynced, true);
  assert.equal(blockedRes.notice, 'Synced to cloud');
});
