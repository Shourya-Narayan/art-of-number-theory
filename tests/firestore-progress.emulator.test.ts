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
  doc,
  getDoc,
  getDocs,
  Timestamp,
  writeBatch,
  type Firestore,
} from 'firebase/firestore';
import { ensureProfile, readAllProgress, writeProgress } from '../src/lib/firestoreProgress';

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
