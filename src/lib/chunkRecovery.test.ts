import assert from 'node:assert/strict';
import test from 'node:test';
import { canTriggerAutoReload, isChunkLoadError } from './chunkRecovery.ts';

test('isChunkLoadError identifies browser dynamic-import failures without false positives', () => {
  assert.equal(
    isChunkLoadError(new TypeError('Failed to fetch dynamically imported module: https://example.com/assets/ch01-C4H8H3rj.js')),
    true
  );
  assert.equal(isChunkLoadError(new Error('Importing a module script failed.')), true);
  assert.equal(isChunkLoadError('ChunkLoadError: Loading chunk 4 failed'), true);
  assert.equal(isChunkLoadError(new Error('Network timeout while saving note')), false);
  assert.equal(isChunkLoadError(null), false);
});

test('canTriggerAutoReload enforces cooldown window to avoid infinite offline reload loops', () => {
  const store = new Map<string, string>();
  const mockStorage = {
    getItem: (k: string) => store.get(k) ?? null,
    setItem: (k: string, v: string) => {
      store.set(k, v);
    },
  };

  assert.equal(canTriggerAutoReload(mockStorage, 100_000, 20_000), true);
  assert.equal(canTriggerAutoReload(mockStorage, 105_000, 20_000), false);
  assert.equal(canTriggerAutoReload(mockStorage, 121_000, 20_000), true);
});
