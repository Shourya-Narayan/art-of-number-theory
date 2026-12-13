import assert from 'node:assert/strict';
import test from 'node:test';
import {
  clearProofInk,
  computeProgressMergePlan,
  loadLocalProgress,
  loadProofInk,
  LOCAL_INK_STORAGE_KEY,
  LOCAL_PROGRESS_STORAGE_KEY,
  MAX_INK_PROOFS,
  MAX_POINTS_PER_STROKE,
  saveLocalProgressEntry,
  saveProofInk,
  type StorageLike,
} from './localStudyStore';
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
