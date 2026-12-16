import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import {
  ALLOWED_LEARNING_EVENT_KINDS,
  ALLOWED_PRACTICE_OUTCOMES,
  ALLOWED_VIEW_MODES,
  BLUEPRINT_LIMITS,
  LEARNING_EVENT_LIMITS,
  sanitizeLearningEventPayload,
  sanitizeProgressPayload,
  sanitizeUserProfilePayload,
  toSafeItemKey,
} from './src/lib/studyValidation';

interface BlueprintProperty {
  type?: string;
  enum?: readonly (string | number)[];
  minLength?: number;
  maxLength?: number;
  minimum?: number;
  maximum?: number;
  pattern?: string;
  format?: string;
}

const rulesText = fs.readFileSync(path.resolve(process.cwd(), 'firestore.rules'), 'utf8');
const blueprint = JSON.parse(
  fs.readFileSync(path.resolve(process.cwd(), 'firebase-blueprint.json'), 'utf8')
) as {
  entities: Record<string, { properties: Record<string, BlueprintProperty>; required?: readonly string[] }>;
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
  assert.match(rulesText, /isValidLearningEvent\(incoming\(\), userId\)/);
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
  assert.ok((rulesText.match(/allow update: if false;/g) || []).length >= 4);

  // Every blueprint collection has a matching rule block
  for (const col of [
    'match /users/{userId}',
    'match /progress/{itemKey}',
    'match /chatMessages/{messageId}',
    'match /evaluations/{evalId}',
    'match /musicTracks/{trackId}',
    'match /learningEvents/{eventId}',
  ]) {
    assert.ok(rulesText.includes(col), `Missing rule block for ${col}`);
  }

  // Stage 2E: /users/{userId}/learningEvents/{eventId} append-only rules and validator
  const learningEventMatch = rulesText.match(
    /match \/learningEvents\/\{eventId\}\s*\{([\s\S]*?)\n\s{6}\}/
  );
  assert.ok(learningEventMatch, 'Expected match /learningEvents/{eventId} block');
  const learningEventBlock = learningEventMatch[1];
  assert.match(
    learningEventBlock,
    /allow get:\s*if isOwner\(userId\)\s*&&\s*isValidId\(userId\)\s*&&\s*isValidId\(eventId\)\s*&&\s*existing\(\)\.ownerId == request\.auth\.uid;/
  );
  assert.match(
    learningEventBlock,
    /allow list:\s*if isOwner\(userId\)\s*&&\s*isValidId\(userId\)\s*&&\s*resource\.data\.ownerId == request\.auth\.uid;/
  );
  assert.match(
    learningEventBlock,
    /allow create:\s*if isVerifiedOwner\(userId\)\s*&&\s*isValidId\(userId\)\s*&&\s*isValidId\(eventId\)\s*&&\s*isValidLearningEvent\(incoming\(\), userId\)\s*&&\s*incoming\(\)\.eventId == eventId\s*&&\s*incoming\(\)\.createdAt == request\.time\s*&&\s*parentUserExists\(userId\);/
  );
  assert.match(learningEventBlock, /allow update:\s*if false;/);
  assert.match(
    learningEventBlock,
    /allow delete:\s*if isVerifiedOwner\(userId\)\s*&&\s*isValidId\(userId\)\s*&&\s*isValidId\(eventId\)\s*&&\s*existing\(\)\.ownerId == request\.auth\.uid\s*&&\s*parentUserExists\(userId\);/
  );

  const learningEventFnMatch = rulesText.match(
    /function isValidLearningEvent\(data, userId\)\s*\{([\s\S]*?)\n\s{4}\}/
  );
  assert.ok(learningEventFnMatch, 'Expected isValidLearningEvent(data, userId) function');
  const learningEventFn = learningEventFnMatch[1];
  assert.match(learningEventFn, /data\.keys\(\)\.hasAll\(/);
  assert.match(learningEventFn, /data\.keys\(\)\.hasOnly\(/);
  assert.match(learningEventFn, /data\.schemaVersion is int && data\.schemaVersion == 1/);
  assert.match(learningEventFn, /data\.contentId\.matches\('\^\(1\[0-2\]\|\[1-9\]\)\\\\\/\[a-z0-9\.\\\\-\]\+\$'\)/);
  assert.match(learningEventFn, /data\.occurredAtMs is int && data\.occurredAtMs >= 1700000000000 && data\.occurredAtMs <= 4102444800000/);
  assert.match(learningEventFn, /data\.durationSec is int && data\.durationSec >= 0 && data\.durationSec <= 7200/);
  for (const optionalField of [
    'viewMode',
    'altSolIdx',
    'stepsRevealed',
    'totalSteps',
    'hintsUsed',
    'outcome',
    'correct',
    'isRetry',
    'selectedIndex',
    'confidence',
  ]) {
    assert.ok(
      learningEventFn.includes(`!('${optionalField}' in data)`),
      `Missing optional guard for ${optionalField} in isValidLearningEvent`
    );
  }
});

test('LearningEventRecord blueprint matches studyValidation constants and allowlists', () => {
  const entity = blueprint.entities.LearningEventRecord;
  assert.ok(entity, 'Missing LearningEventRecord entity in firebase-blueprint.json');
  assert.ok(
    blueprint.firestore['/users/{userId}/learningEvents/{eventId}'],
    'Missing /users/{userId}/learningEvents/{eventId} collection in firebase-blueprint.json'
  );

  const props = entity.properties;
  assert.deepEqual(entity.required, [
    'schemaVersion',
    'eventId',
    'ownerId',
    'contentId',
    'itemKey',
    'chapter',
    'kind',
    'occurredAtMs',
    'durationSec',
    'createdAt',
  ]);
  assert.deepEqual(props.schemaVersion.enum, [LEARNING_EVENT_LIMITS.schemaVersion]);
  assert.equal(props.eventId.minLength, LEARNING_EVENT_LIMITS.eventIdMin);
  assert.equal(props.eventId.maxLength, LEARNING_EVENT_LIMITS.eventIdMax);
  assert.equal(props.ownerId.minLength, LEARNING_EVENT_LIMITS.ownerIdMin);
  assert.equal(props.ownerId.maxLength, LEARNING_EVENT_LIMITS.ownerIdMax);
  assert.equal(props.contentId.minLength, LEARNING_EVENT_LIMITS.contentIdMin);
  assert.equal(props.contentId.maxLength, LEARNING_EVENT_LIMITS.contentIdMax);
  assert.equal(props.itemKey.minLength, LEARNING_EVENT_LIMITS.itemKeyMin);
  assert.equal(props.itemKey.maxLength, LEARNING_EVENT_LIMITS.itemKeyMax);
  assert.equal(props.chapter.minimum, LEARNING_EVENT_LIMITS.chapterMin);
  assert.equal(props.chapter.maximum, LEARNING_EVENT_LIMITS.chapterMax);
  assert.deepEqual(props.kind.enum, [...ALLOWED_LEARNING_EVENT_KINDS]);
  assert.equal(props.kind.maxLength, LEARNING_EVENT_LIMITS.kindMax);
  assert.equal(props.occurredAtMs.minimum, LEARNING_EVENT_LIMITS.occurredAtMsMin);
  assert.equal(props.occurredAtMs.maximum, LEARNING_EVENT_LIMITS.occurredAtMsMax);
  assert.equal(props.durationSec.minimum, LEARNING_EVENT_LIMITS.durationSecMin);
  assert.equal(props.durationSec.maximum, LEARNING_EVENT_LIMITS.durationSecMax);
  assert.deepEqual(props.viewMode.enum, [...ALLOWED_VIEW_MODES]);
  assert.equal(props.viewMode.maxLength, LEARNING_EVENT_LIMITS.viewModeMax);
  assert.equal(props.altSolIdx.minimum, LEARNING_EVENT_LIMITS.altSolIdxMin);
  assert.equal(props.altSolIdx.maximum, LEARNING_EVENT_LIMITS.altSolIdxMax);
  assert.equal(props.stepsRevealed.minimum, LEARNING_EVENT_LIMITS.stepsRevealedMin);
  assert.equal(props.stepsRevealed.maximum, LEARNING_EVENT_LIMITS.stepsRevealedMax);
  assert.equal(props.totalSteps.minimum, LEARNING_EVENT_LIMITS.totalStepsMin);
  assert.equal(props.totalSteps.maximum, LEARNING_EVENT_LIMITS.totalStepsMax);
  assert.equal(props.hintsUsed.minimum, LEARNING_EVENT_LIMITS.hintsUsedMin);
  assert.equal(props.hintsUsed.maximum, LEARNING_EVENT_LIMITS.hintsUsedMax);
  assert.deepEqual(props.outcome.enum, [...ALLOWED_PRACTICE_OUTCOMES]);
  assert.equal(props.outcome.maxLength, LEARNING_EVENT_LIMITS.outcomeMax);
  assert.equal(props.selectedIndex.minimum, LEARNING_EVENT_LIMITS.selectedIndexMin);
  assert.equal(props.selectedIndex.maximum, LEARNING_EVENT_LIMITS.selectedIndexMax);
  assert.equal(props.confidence.minimum, LEARNING_EVENT_LIMITS.confidenceMin);
  assert.equal(props.confidence.maximum, LEARNING_EVENT_LIMITS.confidenceMax);
});

test('sanitizeLearningEventPayload enforces bounds, patterns, and optional fields against blueprint', () => {
  const props = blueprint.entities.LearningEventRecord.properties;
  const eventIdRegex = new RegExp(props.eventId.pattern!);
  const ownerIdRegex = new RegExp(props.ownerId.pattern!);
  const contentIdRegex = new RegExp(props.contentId.pattern!);
  const itemKeyRegex = new RegExp(props.itemKey.pattern!);

  const valid = sanitizeLearningEventPayload({
    schemaVersion: 1,
    eventId: 'evt_2026_study_001',
    ownerId: 'user_123',
    contentId: '12/pyq-2019',
    itemKey: 'ch12_pyq-2019',
    chapter: 12,
    kind: 'practice_attempt',
    occurredAtMs: 1750000000000,
    durationSec: 420,
    viewMode: 'split',
    altSolIdx: 1,
    stepsRevealed: 4,
    totalSteps: 6,
    hintsUsed: 2,
    outcome: 'solved_with_hints',
    correct: true,
    isRetry: false,
    selectedIndex: 2,
    confidence: 3,
  });

  assert.equal(valid.schemaVersion, 1);
  assert.equal(valid.eventId, 'evt_2026_study_001');
  assert.equal(valid.contentId, '12/pyq-2019');
  assert.equal(valid.kind, 'practice_attempt');
  assert.equal(valid.viewMode, 'split');
  assert.equal(valid.outcome, 'solved_with_hints');
  assert.equal(valid.correct, true);
  assert.equal(valid.isRetry, false);
  assert.equal(valid.confidence, 3);
  assert.match(valid.eventId, eventIdRegex);
  assert.match(valid.ownerId, ownerIdRegex);
  assert.match(valid.contentId, contentIdRegex);
  assert.match(valid.itemKey, itemKeyRegex);

  const clamped = sanitizeLearningEventPayload({
    schemaVersion: 99,
    eventId: 'abc',
    ownerId: 'U'.repeat(300),
    contentId: '99/' + 'X'.repeat(200),
    itemKey: 'K'.repeat(200),
    chapter: 99,
    kind: 'invalid_kind' as unknown as 'study_visit',
    occurredAtMs: 1000,
    durationSec: 99999,
    viewMode: 'bogus_mode' as unknown as 'visual',
    altSolIdx: 50,
    stepsRevealed: -3,
    totalSteps: 0,
    hintsUsed: 42,
    outcome: 'invalid_outcome' as unknown as 'skipped',
    selectedIndex: 99,
    confidence: 7,
  });

  assert.equal(clamped.schemaVersion, 1);
  assert.ok(clamped.eventId.length >= props.eventId.minLength!);
  assert.ok(clamped.eventId.length <= props.eventId.maxLength!);
  assert.match(clamped.eventId, eventIdRegex);
  assert.equal(clamped.ownerId.length, props.ownerId.maxLength);
  assert.match(clamped.ownerId, ownerIdRegex);
  assert.equal(clamped.contentId.length, props.contentId.maxLength);
  assert.match(clamped.contentId, contentIdRegex);
  assert.equal(clamped.itemKey.length, props.itemKey.maxLength);
  assert.match(clamped.itemKey, itemKeyRegex);
  assert.equal(clamped.chapter, props.chapter.maximum);
  assert.ok((props.kind.enum as readonly string[]).includes(clamped.kind));
  assert.equal(clamped.occurredAtMs, props.occurredAtMs.minimum);
  assert.equal(clamped.durationSec, props.durationSec.maximum);
  assert.equal('viewMode' in clamped, false);
  assert.equal('outcome' in clamped, false);
  assert.equal('correct' in clamped, false);
  assert.equal('isRetry' in clamped, false);
  assert.equal(clamped.altSolIdx, props.altSolIdx.maximum);
  assert.equal(clamped.stepsRevealed, props.stepsRevealed.minimum);
  assert.equal(clamped.totalSteps, props.totalSteps.minimum);
  assert.equal(clamped.hintsUsed, props.hintsUsed.maximum);
  assert.equal(clamped.selectedIndex, props.selectedIndex.maximum);
  assert.equal(clamped.confidence, props.confidence.maximum);

  const minimal = sanitizeLearningEventPayload({
    eventId: 'bad/id?*',
    ownerId: '',
    contentId: '0/Bad*Id!',
    chapter: -5,
    kind: 'self_rating',
    occurredAtMs: 9999999999999,
    durationSec: -10,
  });
  assert.match(minimal.eventId, eventIdRegex);
  assert.ok(minimal.eventId.length >= props.eventId.minLength!);
  assert.match(minimal.ownerId, ownerIdRegex);
  assert.match(minimal.contentId, contentIdRegex);
  assert.match(minimal.itemKey, itemKeyRegex);
  assert.equal(minimal.chapter, props.chapter.minimum);
  assert.equal(minimal.occurredAtMs, props.occurredAtMs.maximum);
  assert.equal(minimal.durationSec, props.durationSec.minimum);
  for (const key of Object.keys(minimal)) {
    assert.ok(key in props, `Unexpected property ${key}`);
  }
  for (const requiredKey of blueprint.entities.LearningEventRecord.required!) {
    if (requiredKey === 'createdAt') continue;
    assert.ok(requiredKey in minimal, `Missing required property ${requiredKey}`);
  }
});

test('duration-only learning records reject missing seconds and action metadata before upload', () => {
  const base = {
    ownerId: 'alice', eventId: 'ev_time_01', contentId: '1/thm-1.10', chapter: 1,
    itemKey: 'ch1_thm-1_10', kind: 'study_time' as const, occurredAtMs: 1_750_000_000_000, durationSec: 7200,
  };
  assert.deepEqual(sanitizeLearningEventPayload(base), { schemaVersion: 1, ...base });
  for (const extra of [{ durationSec: 0 }, { durationSec: 1.1 }, { durationSec: 7201 },
    { confidence: 2 }, { isRetry: false }, { viewMode: 'algebraic' as const }]) {
    assert.throws(() => sanitizeLearningEventPayload({ ...base, ...extra }), /duration-only/);
  }
});
