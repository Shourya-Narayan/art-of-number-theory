import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ALL_PROOF_ITEMS } from '../data/catalogIndex';
import { loadProof } from '../data/loadProof';
import {
  acknowledgeCloudProgressEntry,
  clearProofInk,
  computeProgressMergePlan,
  createEmptyScopedProgressState,
  getPendingProgressUploadCount,
  getProgressStorageKeyForOwner,
  GUEST_PROGRESS_IMPORT_LEDGER_KEY,
  importGuestProgressToUid,
  loadLocalProgress,
  loadProofInk,
  loadScopedProgressState,
  LOCAL_INK_STORAGE_KEY,
  LOCAL_PROGRESS_STORAGE_KEY,
  MAX_INK_PROOFS,
  MAX_POINTS_PER_STROKE,
  partitionLegacyLocalProgress,
  reconcileCloudProgressSnapshot,
  saveLocalProgressEntry,
  saveLocalProgressMap,
  saveProofInk,
  saveScopedProgressEntry,
  type ScopedProgressState,
  type StorageLike,
} from './localStudyStore';
import {
  applyProgressUpdateController,
  hydrateAndSyncProofProgressController,
  reconcileProgressAuthTransition,
  type ConfirmedCloudSnapshot,
  type ProofProgressCloudAdapter,
} from '../hooks/useProofProgress';
import { persistProgressNoteAction, ProgressNotesTab } from '../components/ProgressNotesTab';
import type { ProofProgressDoc } from './firestoreProgress';
import type { ScribbleStroke } from '../types/proof';

function createMemoryStorage(): StorageLike {
  const data = new Map<string, string>();
  return {
    getItem: (k) => (data.has(k) ? data.get(k)! : null),
    setItem: (k, v) => {
      data.set(k, v);
    },
    removeItem: (k) => {
      data.delete(k);
    },
  };
}

test('local progress sanitizes payloads, preserves createdAtMs, and supports non-persisted incognito writes', () => {
  const storage = createMemoryStorage();
  const item = { chapter: 1, id: 'thm-1.10', badge: 'Thm 1.10', title: 'Euclidean Algorithm' };

  const first = saveLocalProgressEntry(
    item,
    { status: 'in_progress', note: 'N'.repeat(2000) },
    { nowMs: 1000, storage }
  );
  assert.equal(first.itemKey, 'ch1_thm-1_10');
  assert.equal(first.note.length, 1500);
  assert.equal(first.createdAtMs, 1000);
  assert.equal(first.updatedAtMs, 1000);

  const second = saveLocalProgressEntry(
    item,
    { bookmarked: true, status: 'mastered' },
    { nowMs: 5000, storage }
  );
  assert.equal(second.createdAtMs, 1000);
  assert.equal(second.updatedAtMs, 5000);
  assert.equal(second.bookmarked, true);
  assert.equal(second.status, 'mastered');
  assert.equal(second.note.length, 1500);

  const reloaded = loadLocalProgress(storage);
  assert.equal(reloaded[first.itemKey].status, 'mastered');
  assert.equal(reloaded[first.itemKey].bookmarked, true);

  // Incognito (persist: false) must not mutate storage
  const ephemeral = saveLocalProgressEntry(
    { chapter: 3, id: 'thm-3.5', badge: 'Thm 3.5', title: 'Periodicity' },
    { status: 'mastered', note: 'Secret incognito note' },
    { nowMs: 9000, storage, persist: false }
  );
  assert.equal(ephemeral.status, 'mastered');
  assert.equal(loadLocalProgress(storage)[ephemeral.itemKey], undefined);

  // Corrupt storage falls back cleanly
  storage.setItem(LOCAL_PROGRESS_STORAGE_KEY, '{not valid json');
  assert.deepEqual(Object.keys(loadLocalProgress(storage)), []);
});

test('computeProgressMergePlan uploads only new or strictly newer local edits and preserves earliest createdAtMs', () => {
  const mkDoc = (overrides: Partial<ProofProgressDoc> & { itemKey: string; itemId: string }): ProofProgressDoc => ({
    ownerId: 'local',
    chapter: 1,
    badge: 'Thm',
    title: 'Proof',
    status: 'in_progress',
    bookmarked: false,
    note: '',
    createdAtMs: 1000,
    updatedAtMs: 2000,
    ...overrides,
  });

  const localDocs: Record<string, ProofProgressDoc> = {
    // Local-only -> must upload
    ch1_a: mkDoc({ itemKey: 'ch1_a', itemId: 'a', note: 'Local only', createdAtMs: 1000, updatedAtMs: 3000 }),
    // Newer local edit -> must upload & keep earlier cloud createdAtMs
    ch1_b: mkDoc({ itemKey: 'ch1_b', itemId: 'b', status: 'mastered', note: 'Newer local', createdAtMs: 2000, updatedAtMs: 8000 }),
    // Older local edit -> cloud wins, do NOT upload, preserve earlier local createdAtMs
    ch1_c: mkDoc({ itemKey: 'ch1_c', itemId: 'c', note: 'Stale local', createdAtMs: 500, updatedAtMs: 4000 }),
    // Identical semantic fields even with newer timestamp -> skip redundant upload
    ch1_d: mkDoc({ itemKey: 'ch1_d', itemId: 'd', note: 'Same', status: 'mastered', bookmarked: true, createdAtMs: 1000, updatedAtMs: 9000 }),
  };

  const cloudDocs: Record<string, ProofProgressDoc> = {
    ch1_b: mkDoc({ itemKey: 'ch1_b', itemId: 'b', ownerId: 'uid-1', status: 'in_progress', note: 'Older cloud', createdAtMs: 1200, updatedAtMs: 5000 }),
    ch1_c: mkDoc({ itemKey: 'ch1_c', itemId: 'c', ownerId: 'uid-1', status: 'mastered', note: 'Newer cloud', createdAtMs: 1500, updatedAtMs: 7000 }),
    ch1_d: mkDoc({ itemKey: 'ch1_d', itemId: 'd', ownerId: 'uid-1', note: 'Same', status: 'mastered', bookmarked: true, createdAtMs: 1000, updatedAtMs: 3000 }),
    ch1_e: mkDoc({ itemKey: 'ch1_e', itemId: 'e', ownerId: 'uid-1', note: 'Cloud only', createdAtMs: 1000, updatedAtMs: 2000 }),
  };

  const plan = computeProgressMergePlan(localDocs, cloudDocs);
  assert.deepEqual(
    plan.toUpload.map((d) => d.itemKey),
    ['ch1_b', 'ch1_a']
  );
  assert.equal(plan.merged.ch1_a.note, 'Local only');
  assert.equal(plan.merged.ch1_b.note, 'Newer local');
  assert.equal(plan.merged.ch1_b.createdAtMs, 1200);
  assert.equal(plan.merged.ch1_c.note, 'Newer cloud');
  assert.equal(plan.merged.ch1_c.createdAtMs, 500);
  assert.equal(plan.merged.ch1_e.note, 'Cloud only');
});

test('per-proof ink store normalizes across viewport sizes, downsamples long strokes, and enforces 40-proof LRU cap', () => {
  const storage = createMemoryStorage();
  const longPoints = Array.from({ length: 650 }, (_, i) => ({ x: i, y: i * 0.5 }));
  const strokes: ScribbleStroke[] = [
    { tool: 'pen', color: 'gold', points: [{ x: 250, y: 150 }, { x: 500, y: 300 }] },
    { tool: 'highlight', color: 'blue', points: longPoints },
  ];

  saveProofInk('ch1_thm-1_10', strokes, 1000, 600, { nowMs: 1000, storage });

  // Restoring onto a resized 2000x1200 viewport scales proportionally
  const restored = loadProofInk('ch1_thm-1_10', 2000, 1200, storage);
  assert.equal(restored.length, 2);
  assert.equal(restored[0].tool, 'pen');
  assert.equal(restored[0].color, 'gold');
  assert.ok(Math.abs(restored[0].points[0].x - 500) < 1);
  assert.ok(Math.abs(restored[0].points[0].y - 300) < 1);
  assert.equal(restored[1].points.length, MAX_POINTS_PER_STROKE);

  // Clearing removes the proof entry
  clearProofInk('ch1_thm-1_10', storage);
  assert.deepEqual(loadProofInk('ch1_thm-1_10', 1000, 600, storage), []);

  // LRU eviction caps stored proofs at MAX_INK_PROOFS (40)
  for (let i = 0; i < MAX_INK_PROOFS + 5; i++) {
    saveProofInk(
      `ch1_item_${i}`,
      [{ tool: 'pen', color: 'red', points: [{ x: 10, y: 10 }, { x: 20, y: 20 }] }],
      1000,
      600,
      { nowMs: 1000 + i, storage }
    );
  }
  const rawStored = JSON.parse(storage.getItem(LOCAL_INK_STORAGE_KEY) || '{}') as Record<string, unknown>;
  assert.equal(Object.keys(rawStored).length, MAX_INK_PROOFS);
  // Oldest 5 evicted, newest retained
  assert.equal(rawStored.ch1_item_0, undefined);
  assert.equal(rawStored.ch1_item_4, undefined);
  assert.ok(rawStored[`ch1_item_${MAX_INK_PROOFS + 4}`]);
});

function makeItem(id: string, chapter = 1) {
  return {
    chapter,
    id,
    badge: `Thm ${chapter}.1`,
    title: `Proof ${id}`,
  };
}

function makeDoc(
  overrides: Partial<ProofProgressDoc> & { itemKey: string; itemId: string }
): ProofProgressDoc {
  return {
    ownerId: 'local',
    chapter: 1,
    badge: 'Thm',
    title: 'Proof',
    status: 'in_progress',
    bookmarked: false,
    note: '',
    createdAtMs: 1000,
    updatedAtMs: 2000,
    ...overrides,
  };
}

test('Phase 8.5A: lazy Firebase split stays clean in useProofProgress and ProgressNotesTab', () => {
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

test('Phase 8.5A: per-UID durable storage isolates users from guests and each other', () => {
  const storage = createMemoryStorage();
  const aliceKey = getProgressStorageKeyForOwner('alice')!;
  const bobKey = getProgressStorageKeyForOwner('bob')!;
  assert.notEqual(aliceKey, LOCAL_PROGRESS_STORAGE_KEY);
  assert.notEqual(bobKey, LOCAL_PROGRESS_STORAGE_KEY);
  assert.notEqual(aliceKey, bobKey);
  assert.equal(getProgressStorageKeyForOwner('incognito'), null);

  saveScopedProgressEntry(
    makeItem('thm-1.1'),
    { status: 'mastered', note: 'Guest note' },
    { ownerId: 'local', nowMs: 1000, storage }
  );
  saveScopedProgressEntry(
    makeItem('thm-1.2'),
    { status: 'mastered', note: 'Alice private note' },
    { ownerId: 'alice', nowMs: 2000, storage }
  );
  saveScopedProgressEntry(
    makeItem('thm-1.3'),
    { bookmarked: true, note: 'Bob private note' },
    { ownerId: 'bob', nowMs: 3000, storage }
  );

  // Guest sees only guest notes
  const guestMap = loadLocalProgress(storage);
  assert.deepEqual(Object.keys(guestMap), ['ch1_thm-1_1']);
  assert.equal(guestMap['ch1_thm-1_1'].note, 'Guest note');

  // Alice and Bob only see their own UID records
  const aliceState = loadScopedProgressState('alice', storage);
  assert.deepEqual(Object.keys(aliceState.localDocs), ['ch1_thm-1_2']);
  assert.equal(aliceState.localDocs['ch1_thm-1_2'].ownerId, 'alice');

  const bobState = loadScopedProgressState('bob', storage);
  assert.deepEqual(Object.keys(bobState.localDocs), ['ch1_thm-1_3']);
  assert.equal(bobState.localDocs['ch1_thm-1_3'].ownerId, 'bob');

  // Calling saveLocalProgressMap with foreign UID entries strips them from guest storage
  saveLocalProgressMap(
    {
      'ch1_thm-1_1': makeDoc({ itemKey: 'ch1_thm-1_1', itemId: 'thm-1.1', ownerId: 'local', note: 'Safe guest' }),
      'ch1_thm-1_2': makeDoc({ itemKey: 'ch1_thm-1_2', itemId: 'thm-1.2', ownerId: 'alice', note: 'Leak' }),
      'ch1_thm-1_9': makeDoc({ itemKey: 'ch1_thm-1_9', itemId: 'thm-1.9', ownerId: 'incognito', note: 'Incog' }),
    },
    storage
  );
  assert.deepEqual(Object.keys(loadLocalProgress(storage)), ['ch1_thm-1_1']);

  // computeProgressMergePlan rejects foreign UID and incognito entries even if supplied directly
  const planForBob = computeProgressMergePlan(
    {
      'ch1_thm-1_2': makeDoc({ itemKey: 'ch1_thm-1_2', itemId: 'thm-1.2', ownerId: 'alice', note: 'Alice leak' }),
      'ch1_thm-1_9': makeDoc({ itemKey: 'ch1_thm-1_9', itemId: 'thm-1.9', ownerId: 'incognito', note: 'Incog leak' }),
      'ch1_thm-1_4': makeDoc({ itemKey: 'ch1_thm-1_4', itemId: 'thm-1.4', ownerId: 'bob', note: 'Bob own' }),
    },
    {},
    { targetOwnerId: 'bob' }
  );
  assert.deepEqual(Object.keys(planForBob.merged), ['ch1_thm-1_4']);
  assert.deepEqual(planForBob.toUpload.map((d) => d.itemKey), ['ch1_thm-1_4']);
});

test('Phase 8.5A: legacy mixed-owner progress key safely partitions into UID stores without leaking to guest', () => {
  const storage = createMemoryStorage();
  const mixedLegacy: Record<string, unknown> = {
    ch1_alice: makeDoc({
      itemKey: 'ch1_alice',
      itemId: 'alice',
      ownerId: 'alice',
      status: 'mastered',
      note: 'Alice pre-8.5A note',
      updatedAtMs: 5000,
    }),
    ch1_bob: makeDoc({
      itemKey: 'ch1_bob',
      itemId: 'bob',
      ownerId: 'bob',
      bookmarked: true,
      note: 'Bob pre-8.5A note',
      updatedAtMs: 6000,
    }),
    ch1_guest: makeDoc({
      itemKey: 'ch1_guest',
      itemId: 'guest',
      ownerId: 'local',
      note: 'Guest legacy note',
      updatedAtMs: 4000,
    }),
    ch1_no_owner: {
      chapter: 1,
      itemId: 'no-owner',
      badge: 'Thm',
      title: 'Legacy No Owner',
      status: 'in_progress',
      bookmarked: false,
      note: 'Pre-owner note',
      createdAtMs: 1000,
      updatedAtMs: 2000,
    },
    ch1_incog: makeDoc({
      itemKey: 'ch1_incog',
      itemId: 'incog',
      ownerId: 'incognito',
      note: 'Should be dropped',
      updatedAtMs: 9000,
    }),
  };

  storage.setItem(LOCAL_PROGRESS_STORAGE_KEY, JSON.stringify(mixedLegacy));

  // Guest load partitions foreign records out and returns only guest/unowned entries
  const guestDocs = loadLocalProgress(storage);
  assert.deepEqual(Object.keys(guestDocs).sort(), ['ch1_guest', 'ch1_no-owner']);
  assert.equal(guestDocs.ch1_alice, undefined);
  assert.equal(guestDocs.ch1_bob, undefined);
  assert.equal(guestDocs.ch1_incog, undefined);

  // Alice and Bob each recover only their partitioned records in their isolated UID keys
  const aliceState = loadScopedProgressState('alice', storage);
  assert.deepEqual(Object.keys(aliceState.localDocs), ['ch1_alice']);
  assert.equal(aliceState.localDocs.ch1_alice.note, 'Alice pre-8.5A note');
  assert.deepEqual(aliceState.pendingKeys, ['ch1_alice']);

  const bobState = loadScopedProgressState('bob', storage);
  assert.deepEqual(Object.keys(bobState.localDocs), ['ch1_bob']);
  assert.equal(bobState.localDocs.ch1_bob.note, 'Bob pre-8.5A note');

  // Subsequent guest write does not lose Alice's or Bob's partitioned notes
  saveLocalProgressEntry(makeItem('new-guest'), { note: 'Post-partition guest' }, { nowMs: 7000, storage });
  assert.equal(loadScopedProgressState('alice', storage).localDocs.ch1_alice.note, 'Alice pre-8.5A note');
  assert.equal(loadScopedProgressState('bob', storage).localDocs.ch1_bob.note, 'Bob pre-8.5A note');

  // Quota error while persisting a UID bucket retains unpersisted entry in raw legacy store while still hiding from guest
  const quotaStorage: StorageLike = {
    getItem: (k) => storage.getItem(k),
    setItem: (k, v) => {
      if (k === getProgressStorageKeyForOwner('carol')) {
        throw new Error('QuotaExceededError');
      }
      storage.setItem(k, v);
    },
    removeItem: (k) => storage.removeItem(k),
  };
  storage.setItem(
    LOCAL_PROGRESS_STORAGE_KEY,
    JSON.stringify({
      ch1_carol: makeDoc({ itemKey: 'ch1_carol', itemId: 'carol', ownerId: 'carol', note: 'Carol' }),
      ch1_guest: makeDoc({ itemKey: 'ch1_guest', itemId: 'guest', ownerId: 'local', note: 'Guest' }),
    })
  );
  const partResult = partitionLegacyLocalProgress(quotaStorage);
  assert.deepEqual(Object.keys(partResult.guestDocs), ['ch1_guest']);
  assert.equal(partResult.partitionedUids.includes('carol'), false);
  const rawAfterQuota = JSON.parse(storage.getItem(LOCAL_PROGRESS_STORAGE_KEY)!) as Record<string, ProofProgressDoc>;
  assert.equal(rawAfterQuota.ch1_carol.ownerId, 'carol');
});

test('Phase 8.5A: guest notes import once per note on sign-in, never leak on sign-out or into a second account', () => {
  const storage = createMemoryStorage();

  // 1. Guest writes two local notes
  saveLocalProgressEntry(makeItem('g1'), { note: 'Guest note 1', status: 'mastered' }, { nowMs: 1000, storage });
  saveLocalProgressEntry(makeItem('g2'), { note: 'Guest note 2', bookmarked: true }, { nowMs: 2000, storage });

  // 2. Alice signs in -> both legitimate guest notes import into Alice once
  const aliceSignIn = reconcileProgressAuthTransition({
    userUid: 'alice',
    incognito: false,
    storage,
    nowMs: 3000,
  });
  assert.deepEqual(aliceSignIn.importedGuestKeys.sort(), ['ch1_g1', 'ch1_g2']);
  assert.deepEqual(Object.keys(aliceSignIn.scopedState.localDocs).sort(), ['ch1_g1', 'ch1_g2']);
  assert.equal(aliceSignIn.scopedState.localDocs.ch1_g1.ownerId, 'alice');
  assert.deepEqual(aliceSignIn.scopedState.pendingKeys.sort(), ['ch1_g1', 'ch1_g2']);

  // Alice adds a private signed-in note
  saveScopedProgressEntry(
    makeItem('alice-only'),
    { note: 'Alice cloud secret', status: 'mastered' },
    { ownerId: 'alice', nowMs: 3500, storage }
  );

  // 3. Alice signs out -> Guest sees ZERO of Alice's notes or claimed notes
  const guestAfterSignOut = reconcileProgressAuthTransition({
    userUid: undefined,
    incognito: false,
    storage,
    nowMs: 4000,
  });
  assert.deepEqual(Object.keys(guestAfterSignOut.scopedState.localDocs), []);

  // 4. Even if stale duplicate guest data is injected at the original timestamp, Bob must NOT import it
  storage.setItem(
    LOCAL_PROGRESS_STORAGE_KEY,
    JSON.stringify({
      ch1_g1: makeDoc({
        itemKey: 'ch1_g1',
        itemId: 'g1',
        ownerId: 'local',
        status: 'mastered',
        note: 'Guest note 1',
        createdAtMs: 1000,
        updatedAtMs: 1000,
      }),
    })
  );
  const bobSignIn = reconcileProgressAuthTransition({
    userUid: 'bob',
    incognito: false,
    storage,
    nowMs: 5000,
  });
  assert.deepEqual(bobSignIn.importedGuestKeys, []);
  assert.deepEqual(Object.keys(bobSignIn.scopedState.localDocs), []);

  // 5. Guest later signs out and creates brand new notes (including on ch1_g1 after sign-out) -> Bob imports those once
  saveLocalProgressEntry(
    makeItem('g1'),
    { note: 'New guest note after Alice', status: 'in_progress' },
    { nowMs: 6000, storage }
  );
  saveLocalProgressEntry(
    makeItem('g3'),
    { note: 'Brand new guest note 3' },
    { nowMs: 6500, storage }
  );
  const bobSecondSignIn = importGuestProgressToUid('bob', storage, { nowMs: 7000 });
  assert.deepEqual(bobSecondSignIn.importedKeys.sort(), ['ch1_g1', 'ch1_g3']);
  assert.equal(bobSecondSignIn.state.localDocs.ch1_g1.note, 'New guest note after Alice');
  assert.equal(bobSecondSignIn.state.localDocs.ch1_g1.ownerId, 'bob');

  // Re-signing in as Alice keeps Alice's own isolated notes and never pulls Bob's notes
  const aliceReload = reconcileProgressAuthTransition({
    userUid: 'alice',
    incognito: false,
    storage,
    nowMs: 8000,
  });
  assert.deepEqual(aliceReload.importedGuestKeys, []);
  assert.equal(aliceReload.scopedState.localDocs.ch1_g1.note, 'Guest note 1');
  assert.equal(aliceReload.scopedState.localDocs['ch1_alice-only'].note, 'Alice cloud secret');
  assert.equal(aliceReload.scopedState.localDocs.ch1_g3, undefined);
  assert.ok(storage.getItem(GUEST_PROGRESS_IMPORT_LEDGER_KEY));
});

test('Phase 8.5A: incognito remains strictly memory-only across store, hook controller, and tab action', async () => {
  const spyStorage: StorageLike = {
    getItem: () => {
      throw new Error('getItem must not be called in incognito');
    },
    setItem: () => {
      throw new Error('setItem must not be called in incognito');
    },
    removeItem: () => {
      throw new Error('removeItem must not be called in incognito');
    },
  };

  const authIncog = reconcileProgressAuthTransition({
    userUid: undefined,
    incognito: true,
    storage: spyStorage,
  });
  assert.equal(authIncog.activeOwner, 'incognito');
  assert.deepEqual(Object.keys(authIncog.scopedState.localDocs), []);

  const scopedStateRef = { current: createEmptyScopedProgressState('incognito') };
  const incognitoMapRef: { current: Record<string, ProofProgressDoc> } = { current: {} };
  const confirmedCloudRef: { current: ConfirmedCloudSnapshot | null } = { current: null };
  let upsertCalls = 0;

  const actionResult = await persistProgressNoteAction({
    item: makeItem('incog-1'),
    changes: { status: 'mastered', bookmarked: true, note: 'Ephemeral proof note' },
    uid: 'alice',
    profileReady: true,
    incognito: true,
    isOnline: true,
    existingIncognitoMap: incognitoMapRef.current,
    storage: spyStorage,
    nowMs: 9000,
    upsertCloud: async () => {
      upsertCalls += 1;
      throw new Error('upsertCloud must not be called in incognito');
    },
    onProgressUpdated: (doc, options) => {
      applyProgressUpdateController({
        doc,
        options,
        incognito: true,
        userUid: 'alice',
        scopedStateRef,
        incognitoMapRef,
        confirmedCloudRef,
        applyScopedState: () => {},
        applyIncognitoMap: () => {},
        applyConfirmedCloud: () => {},
        storage: spyStorage,
      });
    },
  });

  assert.equal(upsertCalls, 0);
  assert.equal(actionResult.notice, 'Incognito · Not saved');
  assert.equal(actionResult.doc.ownerId, 'incognito');
  assert.equal(incognitoMapRef.current['ch1_incog-1'].note, 'Ephemeral proof note');
  assert.equal(confirmedCloudRef.current, null);
});

test('Phase 8.5A: uses userUid before profileReady, gates Firestore by profileReady, and handles offline multi-proof + same-tick edits', async () => {
  const storage = createMemoryStorage();
  const scopedStateRef: { current: ScopedProgressState } = {
    current: loadScopedProgressState('alice', storage),
  };
  const incognitoMapRef: { current: Record<string, ProofProgressDoc> } = { current: {} };
  const confirmedCloudRef: { current: ConfirmedCloudSnapshot | null } = { current: null };
  let cloudCalls = 0;

  const updateHandler = (doc: ProofProgressDoc, options?: { cloudConfirmed?: boolean; expectedSeq?: number; writeSeq?: number }) => {
    applyProgressUpdateController({
      doc,
      options,
      incognito: false,
      userUid: 'alice',
      scopedStateRef,
      incognitoMapRef,
      confirmedCloudRef,
      applyScopedState: (next) => {
        scopedStateRef.current = next;
      },
      applyIncognitoMap: () => {},
      applyConfirmedCloud: (next) => {
        confirmedCloudRef.current = next;
      },
      storage,
    });
  };

  // 1. Signed-in before profileReady: writes with ownerId = 'alice', never touches Firestore, never leaks to guest
  const preReady = await persistProgressNoteAction({
    item: makeItem('p1'),
    changes: { note: 'Pre-profileReady edit', status: 'mastered' },
    uid: 'alice',
    profileReady: false,
    incognito: false,
    isOnline: true,
    storage,
    nowMs: 1000,
    upsertCloud: async () => {
      cloudCalls += 1;
      throw new Error('Firestore must be gated by profileReady');
    },
    onProgressUpdated: updateHandler,
  });

  assert.equal(cloudCalls, 0);
  assert.equal(preReady.doc.ownerId, 'alice');
  assert.equal(confirmedCloudRef.current, null);
  assert.equal(getPendingProgressUploadCount(scopedStateRef.current, null), 1);
  assert.deepEqual(Object.keys(loadLocalProgress(storage)), []);

  // 2. Two proofs edited offline while profileReady is true -> both persist durably without clobbering
  const off1 = await persistProgressNoteAction({
    item: makeItem('p1'),
    changes: { note: 'Offline p1 v2', status: 'mastered', bookmarked: true },
    uid: 'alice',
    profileReady: true,
    incognito: false,
    isOnline: false,
    storage,
    nowMs: 2000,
    upsertCloud: async () => {
      cloudCalls += 1;
      throw new Error('Offline must skip Firestore call');
    },
    onProgressUpdated: updateHandler,
  });
  const off2 = await persistProgressNoteAction({
    item: makeItem('p2'),
    changes: { note: 'Offline p2', status: 'bookmarked' },
    uid: 'alice',
    profileReady: true,
    incognito: false,
    isOnline: false,
    storage,
    nowMs: 2001,
    upsertCloud: async () => {
      cloudCalls += 1;
      throw new Error('Offline must skip Firestore call');
    },
    onProgressUpdated: updateHandler,
  });

  assert.equal(cloudCalls, 0);
  assert.equal(off1.doc.note, 'Offline p1 v2');
  assert.equal(off2.doc.note, 'Offline p2');
  const reloadedAlice = loadScopedProgressState('alice', storage);
  assert.deepEqual(Object.keys(reloadedAlice.localDocs).sort(), ['ch1_p1', 'ch1_p2']);
  assert.deepEqual(reloadedAlice.pendingKeys.sort(), ['ch1_p1', 'ch1_p2']);
  assert.equal(getPendingProgressUploadCount(reloadedAlice, null), 2);
  assert.equal(confirmedCloudRef.current, null);

  // 3. Same-tick updates on same proof + different proof preserve all fields
  const [same1, same2, same3] = await Promise.all([
    persistProgressNoteAction({
      item: makeItem('same'),
      changes: { status: 'mastered' },
      uid: 'alice',
      profileReady: true,
      incognito: false,
      isOnline: false,
      storage,
      nowMs: 3000,
      onProgressUpdated: updateHandler,
    }),
    persistProgressNoteAction({
      item: makeItem('same'),
      changes: { bookmarked: true },
      uid: 'alice',
      profileReady: true,
      incognito: false,
      isOnline: false,
      storage,
      nowMs: 3000,
      onProgressUpdated: updateHandler,
    }),
    persistProgressNoteAction({
      item: makeItem('other-same-tick'),
      changes: { note: 'Alongside same-tick' },
      uid: 'alice',
      profileReady: true,
      incognito: false,
      isOnline: false,
      storage,
      nowMs: 3000,
      onProgressUpdated: updateHandler,
    }),
  ]);
  assert.equal(same1.seq, 1);
  assert.equal(same2.seq, 2);
  assert.equal(same2.doc.status, 'mastered');
  assert.equal(same2.doc.bookmarked, true);
  assert.equal(same3.doc.note, 'Alongside same-tick');
  const afterSameTick = loadScopedProgressState('alice', storage);
  assert.equal(afterSameTick.localDocs.ch1_same.status, 'mastered');
  assert.equal(afterSameTick.localDocs.ch1_same.bookmarked, true);
  assert.equal(afterSameTick.localDocs['ch1_other-same-tick'].note, 'Alongside same-tick');
});

test('Phase 8.5A: separates confirmed cloud from local merged state, prevents stale overwrites, and blocks speculative acks', async () => {
  const storage = createMemoryStorage();
  const scopedStateRef: { current: ScopedProgressState } = {
    current: loadScopedProgressState('alice', storage),
  };
  const incognitoMapRef: { current: Record<string, ProofProgressDoc> } = { current: {} };
  const confirmedCloudRef: { current: ConfirmedCloudSnapshot | null } = { current: null };

  const updateHandler = (
    doc: ProofProgressDoc,
    options?: { cloudConfirmed?: boolean; expectedSeq?: number; writeSeq?: number }
  ) => {
    applyProgressUpdateController({
      doc,
      options,
      incognito: false,
      userUid: 'alice',
      scopedStateRef,
      incognitoMapRef,
      confirmedCloudRef,
      applyScopedState: (next) => {
        scopedStateRef.current = next;
      },
      applyIncognitoMap: () => {},
      applyConfirmedCloud: (next) => {
        confirmedCloudRef.current = next;
      },
      storage,
    });
  };

  // 1. Online failure in persistProgressNoteAction persists locally and does NOT speculatively confirm cloud
  const failedOnline = await persistProgressNoteAction({
    item: makeItem('flaky'),
    changes: { note: 'Must remain pending', status: 'mastered' },
    uid: 'alice',
    profileReady: true,
    incognito: false,
    isOnline: true,
    storage,
    nowMs: 2000,
    upsertCloud: async () => {
      throw new Error('Network timeout');
    },
    onProgressUpdated: updateHandler,
  });
  assert.equal(failedOnline.cloudSynced, false);
  assert.match(failedOnline.error ?? '', /Cloud sync failed.*saved on this device/);
  assert.equal(confirmedCloudRef.current, null);
  assert.equal(getPendingProgressUploadCount(scopedStateRef.current, null), 1);

  // Even a direct 1-arg update while online never speculatively marks confirmedCloud
  updateHandler(
    makeDoc({
      itemKey: 'ch1_direct',
      itemId: 'direct',
      ownerId: 'alice',
      note: 'Unconfirmed 1-arg',
      updatedAtMs: 2500,
    })
  );
  assert.equal(confirmedCloudRef.current, null);

  // Cross-owner stale callback is rejected
  updateHandler(
    makeDoc({
      itemKey: 'ch1_foreign',
      itemId: 'foreign',
      ownerId: 'bob',
      note: 'Must reject Bob',
      updatedAtMs: 9999,
    })
  );
  assert.equal(scopedStateRef.current.localDocs.ch1_foreign, undefined);

  // 2. Stale async upsert response must not clobber newer local edit made while request was in flight
  let resolveFirst!: (doc: ProofProgressDoc) => void;
  const firstPromise = persistProgressNoteAction({
    item: makeItem('race'),
    changes: { note: 'Edit 1' },
    uid: 'alice',
    profileReady: true,
    incognito: false,
    isOnline: true,
    storage,
    nowMs: 3000,
    upsertCloud: () =>
      new Promise<ProofProgressDoc>((resolve) => {
        resolveFirst = resolve;
      }),
    onProgressUpdated: updateHandler,
  });

  // Immediately make Edit 2 offline while Edit 1 is still in flight
  const secondEdit = await persistProgressNoteAction({
    item: makeItem('race'),
    changes: { note: 'Edit 2 newer', status: 'mastered' },
    uid: 'alice',
    profileReady: true,
    incognito: false,
    isOnline: false,
    storage,
    nowMs: 3100,
    onProgressUpdated: updateHandler,
  });
  assert.equal(secondEdit.seq, 2);

  // Now Edit 1's server response resolves (even with higher server timestamp!)
  resolveFirst(
    makeDoc({
      itemKey: 'ch1_race',
      itemId: 'race',
      ownerId: 'alice',
      note: 'Edit 1',
      status: 'in_progress',
      createdAtMs: 3000,
      updatedAtMs: 9999,
    })
  );
  const firstResult = await firstPromise;
  assert.equal(firstResult.cloudSynced, false);
  assert.equal(scopedStateRef.current.localDocs.ch1_race.note, 'Edit 2 newer');
  assert.equal(scopedStateRef.current.localDocs.ch1_race.status, 'mastered');
  assert.ok(scopedStateRef.current.pendingKeys.includes('ch1_race'));
  const confirmedAfterRace = confirmedCloudRef.current as ConfirmedCloudSnapshot | null;
  assert.equal(confirmedAfterRace?.docs.ch1_race.note, 'Edit 1');

  // 3. Hydrate loop preserves mid-flight edits on both the uploading item and another item,
  //    and leaves failed uploads out of confirmedCloud
  const syncStorage = createMemoryStorage();
  const s1 = saveScopedProgressEntry(
    makeItem('up1'),
    { note: 'Local up1 v1', status: 'mastered' },
    { ownerId: 'alice', nowMs: 5000, storage: syncStorage }
  );
  saveScopedProgressEntry(
    makeItem('up2'),
    { note: 'Local up2 fails' },
    { ownerId: 'alice', nowMs: 4000, storage: syncStorage }
  );
  let hookState = loadScopedProgressState('alice', syncStorage);
  const hookConfirmedRef: { current: ConfirmedCloudSnapshot | null } = { current: null };

  const adapter: ProofProgressCloudAdapter = {
    loadAllProgress: async () => ({
      ch1_cloudOnly: makeDoc({
        itemKey: 'ch1_cloudOnly',
        itemId: 'cloudOnly',
        ownerId: 'alice',
        note: 'From cloud',
        updatedAtMs: 1000,
      }),
    }),
    upsertProofProgress: async (_uid, item, changes) => {
      if (item.id === 'up1') {
        // Simulate mid-flight user edits on up1 AND new proof mid3 during upload
        saveScopedProgressEntry(
          makeItem('up1'),
          { note: 'Local up1 v2 midflight', status: 'bookmarked' },
          { ownerId: 'alice', nowMs: 6000, storage: syncStorage }
        );
        saveScopedProgressEntry(
          makeItem('mid3'),
          { note: 'Added midflight' },
          { ownerId: 'alice', nowMs: 6500, storage: syncStorage }
        );
        return makeDoc({
          itemKey: 'ch1_up1',
          itemId: 'up1',
          ownerId: 'alice',
          status: changes.status ?? 'in_progress',
          bookmarked: Boolean(changes.bookmarked),
          note: changes.note ?? '',
          createdAtMs: s1.doc.createdAtMs,
          updatedAtMs: 7000,
        });
      }
      throw new Error('Simulated upload error on up2');
    },
  };

  const outcome = await hydrateAndSyncProofProgressController({
    uid: 'alice',
    isCancelled: () => false,
    getLatestState: () => hookState,
    applyState: (nextState, confirmed) => {
      hookState = nextState;
      hookConfirmedRef.current = confirmed;
    },
    loadCloudAdapter: async () => adapter,
    storage: syncStorage,
  });

  assert.equal(outcome.cancelled, false);
  assert.equal(outcome.error, false);
  assert.equal(hookState.localDocs.ch1_up1.note, 'Local up1 v2 midflight');
  assert.equal(hookState.localDocs.ch1_mid3.note, 'Added midflight');
  assert.equal(hookState.localDocs.ch1_up2.note, 'Local up2 fails');
  assert.equal(hookState.localDocs.ch1_cloudOnly.note, 'From cloud');

  // Confirmed cloud has only cloudOnly and up1's server-acknowledged v1, never failed up2 or unuploaded mid3
  assert.ok(hookConfirmedRef.current);
  assert.equal(hookConfirmedRef.current.docs.ch1_cloudOnly.note, 'From cloud');
  assert.equal(hookConfirmedRef.current.docs.ch1_up1.note, 'Local up1 v1');
  assert.equal(hookConfirmedRef.current.docs.ch1_up2, undefined);
  assert.equal(hookConfirmedRef.current.docs.ch1_mid3, undefined);
  assert.equal(getPendingProgressUploadCount(hookState, hookConfirmedRef.current.docs), 3);

  // 4. Clock-skew resilience: offline edit on previously confirmed entry is not dropped when cloud clock is ahead
  const skewStorage = createMemoryStorage();
  const serverFutureDoc = makeDoc({
    itemKey: 'ch1_skew',
    itemId: 'skew',
    ownerId: 'alice',
    note: 'Synced from server',
    createdAtMs: 9_000_000_000_000,
    updatedAtMs: 9_000_000_000_000,
  });
  reconcileCloudProgressSnapshot('alice', { ch1_skew: serverFutureDoc }, skewStorage);
  acknowledgeCloudProgressEntry('alice', serverFutureDoc, undefined, skewStorage);
  // Local device clock is far behind server, yet saveScopedProgressEntry advances monotonically
  const skewedLocal = saveScopedProgressEntry(
    makeItem('skew'),
    { note: 'Edited offline with behind clock' },
    { ownerId: 'alice', storage: skewStorage }
  );
  assert.ok(skewedLocal.doc.updatedAtMs > serverFutureDoc.updatedAtMs);
  const reconciledAfterSkew = reconcileCloudProgressSnapshot(
    'alice',
    { ch1_skew: serverFutureDoc },
    skewStorage
  );
  assert.equal(reconciledAfterSkew.toUpload.length, 1);
  assert.equal(reconciledAfterSkew.state.localDocs.ch1_skew.note, 'Edited offline with behind clock');
});

test('Phase 8.5A: guest writes on colliding itemKey preserve unmigrated legacy UID draft and ProgressNotesTab renders cleanly', async () => {
  const storage = createMemoryStorage();
  const aliceDraft = saveLocalProgressEntry(
    makeItem('collide'),
    { note: 'Alice unmigrated draft', status: 'mastered' },
    { ownerId: 'alice', nowMs: 1000, persist: false }
  );
  storage.setItem(LOCAL_PROGRESS_STORAGE_KEY, JSON.stringify({ [aliceDraft.itemKey]: aliceDraft }));

  const quotaAliceStorage: StorageLike = {
    getItem: (k) => storage.getItem(k),
    setItem: (k, v) => {
      if (k === getProgressStorageKeyForOwner('alice')) throw new Error('QuotaExceededError');
      storage.setItem(k, v);
    },
    removeItem: (k) => storage.removeItem(k),
  };

  // Guest writes on the EXACT same itemKey while Alice's UID bucket cannot yet persist
  saveLocalProgressEntry(
    makeItem('collide'),
    { note: 'Guest note on same item' },
    { nowMs: 2000, storage: quotaAliceStorage }
  );
  const bobImport = importGuestProgressToUid('bob', quotaAliceStorage, { nowMs: 3000 });
  assert.equal(bobImport.state.localDocs[aliceDraft.itemKey].note, 'Guest note on same item');
  assert.equal(bobImport.state.localDocs[aliceDraft.itemKey].ownerId, 'bob');

  // Once writable, Alice recovers her unmigrated draft intact
  const aliceState = loadScopedProgressState('alice', storage);
  assert.equal(aliceState.localDocs[aliceDraft.itemKey].note, 'Alice unmigrated draft');
  assert.equal(aliceState.localDocs[aliceDraft.itemKey].ownerId, 'alice');

  // ProgressNotesTab renders cleanly in Guest, Incognito, and Signed-in states without storage/Firebase side effects
  const { item: sampleItem } = await loadProof(ALL_PROOF_ITEMS[0], { view: 'algebraic' });
  const guestHtml = renderToStaticMarkup(
    createElement(ProgressNotesTab, {
      activeItem: sampleItem,
      uid: null,
      profileReady: false,
      incognito: false,
      progressMap: {},
      onProgressUpdated: () => {},
      onSelectProofItem: () => {},
      onRequestSignIn: () => {},
    })
  );
  assert.ok(guestHtml.includes('Saved on this device'));

  const incogHtml = renderToStaticMarkup(
    createElement(ProgressNotesTab, {
      activeItem: sampleItem,
      uid: null,
      profileReady: false,
      incognito: true,
      progressMap: {},
      onProgressUpdated: () => {},
      onSelectProofItem: () => {},
      onRequestSignIn: () => {},
    })
  );
  assert.ok(incogHtml.includes('Incognito mode'));

  const signedInHtml = renderToStaticMarkup(
    createElement(ProgressNotesTab, {
      activeItem: sampleItem,
      uid: 'alice',
      profileReady: true,
      incognito: false,
      progressMap: {
        [aliceDraft.itemKey]: aliceDraft,
      },
      onProgressUpdated: () => {},
      onSelectProofItem: () => {},
      onRequestSignIn: () => {},
    })
  );
  assert.ok(signedInHtml.includes('Alice unmigrated draft'));
});
