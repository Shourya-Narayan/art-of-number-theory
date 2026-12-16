import assert from 'node:assert/strict';
import test from 'node:test';
import { canTriggerAutoReload, isChunkLoadError, recoverFromChunkError } from './chunkRecovery.ts';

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

test('failed imports cannot start an unbounded reload loop when session storage is blocked', async (t) => {
  assert.equal(canTriggerAutoReload(null), false);
  assert.equal(canTriggerAutoReload({
    getItem: () => null,
    setItem: () => { throw new Error('quota'); },
  }), false);
  const original = Object.getOwnPropertyDescriptor(globalThis, 'window');
  t.after(() => {
    if (original) Object.defineProperty(globalThis, 'window', original);
    else Reflect.deleteProperty(globalThis, 'window');
  });
  Object.defineProperty(globalThis, 'window', {
    configurable: true,
    value: {
      get sessionStorage() { throw new Error('Storage access denied'); },
      location: { reload() { assert.fail('unexpected reload'); } },
    },
  });
  assert.equal(await recoverFromChunkError(), false);
});
