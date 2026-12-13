import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import {
  BLUEPRINT_LIMITS,
  sanitizeProgressPayload,
  sanitizeUserProfilePayload,
  toSafeItemKey,
} from './src/lib/studyValidation';

const rulesText = fs.readFileSync(path.resolve(process.cwd(), 'firestore.rules'), 'utf8');
const blueprint = JSON.parse(
  fs.readFileSync(path.resolve(process.cwd(), 'firebase-blueprint.json'), 'utf8')
) as {
  entities: Record<string, { properties: Record<string, { maxLength?: number }> }>;
  firestore: Record<string, unknown>;
};

test('toSafeItemKey always satisfies Firestore isValidId pattern ^[a-zA-Z0-9_-]+$', () => {
  const keys = [
    toSafeItemKey(1, 'thm-1.12'),
    toSafeItemKey(11, 'l2.26'),
    toSafeItemKey(12, 'nt-roadmap-dag'),
    toSafeItemKey(5, 'bad/../../id$with*chars'),
  ];
  for (const key of keys) {
    assert.match(key, BLUEPRINT_LIMITS.idPattern);
    assert.ok(key.length >= 1 && key.length <= BLUEPRINT_LIMITS.itemKeyMax);
  }
});

test('blueprint-synchronized sanitizers enforce volumetric caps and allowlists', () => {
  const prof = sanitizeUserProfilePayload({
    uid: 'user_123',
    displayName: 'A'.repeat(300),
    email: 'learner@example.com',
    photoURL: 'https://example.com/' + 'x'.repeat(600),
    preferredModel: 'gemini-4-carbon',
    preferredRole: 'socratic',
    theme: 'dark',
  });
  assert.equal(prof.displayName.length, blueprint.entities.UserProfile.properties.displayName.maxLength);
  assert.equal(prof.photoURL?.length, blueprint.entities.UserProfile.properties.photoURL.maxLength);

  const prog = sanitizeProgressPayload({
    ownerId: 'user_123',
    chapter: 99,
    itemId: 'thm-1.12',
    badge: 'Thm 1.12',
    title: 'Linear Diophantine',
    status: 'mastered',
    bookmarked: true,
    note: 'N'.repeat(5000),
  });
  assert.equal(prog.chapter, 12);
  assert.equal(prog.note.length, blueprint.entities.ProofProgress.properties.note.maxLength);
});

test('firestore.rules enforces all Dirty Dozen security invariants', () => {
  // Pillar 0: Default-deny catch-all at top
  assert.match(rulesText, /match \/\{document=\*\*\}\s*\{\s*allow read, write: if false;\s*\}/);

  // Pillar 1: Master gate parent existence check on subcollections
  assert.match(rulesText, /function parentUserExists\(userId\)/);
  assert.match(rulesText, /exists\(\/databases\/\$\(database\)\/documents\/users\/\$\(userId\)\)/);

  // Pillar 2 & 4: Anti-update-gap & affectedKeys().hasOnly()
  assert.match(rulesText, /isValidUserProfile\(incoming\(\), userId\)/);
  assert.match(rulesText, /isValidProofProgress\(incoming\(\), userId\)/);
  assert.match(rulesText, /incoming\(\)\.diff\(existing\(\)\)\.affectedKeys\(\)\.hasOnly\(/);

  // Pillar 3: Path variable ID hardening
  assert.match(rulesText, /function isValidId\(id\)/);

  // Pillar 6: PII isolation (no listing /users)
  assert.match(rulesText, /match \/users\/\{userId\}[\s\S]*?allow list: if false;/);

  // Verified email mandate on writes
  assert.match(rulesText, /request\.auth\.token\.email_verified == true/);

  // Temporal integrity (request.time)
  assert.match(rulesText, /incoming\(\)\.createdAt == request\.time/);
  assert.match(rulesText, /incoming\(\)\.updatedAt == request\.time/);

  // Pillar 8: Secure list queries checking resource.data.ownerId
  assert.match(rulesText, /allow list: if isOwner\(userId\) && isValidId\(userId\)\s*&& resource\.data\.ownerId == request\.auth\.uid;/);

  // Append-only history logs block client update forgery
  assert.ok((rulesText.match(/allow update: if false;/g) || []).length >= 3);

  // Every blueprint collection has a matching rule block
  for (const col of ['match /users/{userId}', 'match /progress/{itemKey}', 'match /chatMessages/{messageId}', 'match /evaluations/{evalId}', 'match /musicTracks/{trackId}']) {
    assert.ok(rulesText.includes(col), `Missing rule block for ${col}`);
  }
});
