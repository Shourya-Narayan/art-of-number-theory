/**
 * Pure validation & sanitization helpers synchronized verbatim with firebase-blueprint.json
 * and firestore.rules so every outgoing payload obeys volumetric & pattern bounds.
 */

export type ChatModelId =
  | 'gemini-4-carbon'
  | 'gemini-4-neon'
  | 'gemini-4-hydrogen'
  | 'gemini-3.1-flash-lite';

export type TutorRoleId = 'socratic' | 'reviewer' | 'intuition' | 'quick';
export type ProgressStatus = 'in_progress' | 'mastered' | 'bookmarked';

export const BLUEPRINT_LIMITS = {
  idPattern: /^[a-zA-Z0-9_-]+$/,
  uidMax: 128,
  displayNameMax: 120,
  emailMax: 200,
  photoURLMax: 500,
  itemKeyMax: 100,
  itemIdMax: 80,
  badgeMax: 40,
  titleMax: 200,
  noteMax: 1500,
} as const;

const ALLOWED_CHAT_MODELS: readonly ChatModelId[] = [
  'gemini-4-carbon',
  'gemini-4-neon',
  'gemini-4-hydrogen',
  'gemini-3.1-flash-lite',
];
const ALLOWED_ROLES: readonly TutorRoleId[] = ['socratic', 'reviewer', 'intuition', 'quick'];
const ALLOWED_STATUSES: readonly ProgressStatus[] = ['in_progress', 'mastered', 'bookmarked'];

function clampText(raw: string, maxLen: number, fallback = ''): string {
  const trimmed = String(raw ?? '').trim();
  if (!trimmed) return fallback;
  return trimmed.slice(0, maxLen);
}

export function toSafeItemKey(chapter: number, itemId: string): string {
  const safeId = String(itemId || 'item').replace(/[^a-zA-Z0-9_-]/g, '_');
  const combined = `ch${Math.max(1, Math.min(12, Math.trunc(chapter)))}_${safeId}`;
  return combined.slice(0, BLUEPRINT_LIMITS.itemKeyMax);
}

export function sanitizeUserProfilePayload(input: {
  uid: string;
  displayName: string;
  email: string;
  photoURL?: string;
  preferredModel: ChatModelId;
  preferredRole: TutorRoleId;
  theme: 'light' | 'dark';
}) {
  const base: {
    uid: string;
    displayName: string;
    email: string;
    photoURL?: string;
    preferredModel: ChatModelId;
    preferredRole: TutorRoleId;
    theme: 'light' | 'dark';
  } = {
    uid: clampText(input.uid, BLUEPRINT_LIMITS.uidMax, 'user'),
    displayName: clampText(input.displayName, BLUEPRINT_LIMITS.displayNameMax, 'Number Theorist'),
    email: clampText(input.email, BLUEPRINT_LIMITS.emailMax, 'user@example.com'),
    preferredModel: ALLOWED_CHAT_MODELS.includes(input.preferredModel)
      ? input.preferredModel
      : 'gemini-4-hydrogen',
    preferredRole: ALLOWED_ROLES.includes(input.preferredRole) ? input.preferredRole : 'socratic',
    theme: input.theme === 'dark' ? 'dark' : 'light',
  };

  if (input.photoURL && input.photoURL.trim()) {
    base.photoURL = clampText(input.photoURL, BLUEPRINT_LIMITS.photoURLMax);
  }
  return base;
}

export function sanitizeProgressPayload(input: {
  ownerId: string;
  chapter: number;
  itemId: string;
  badge: string;
  title: string;
  status: ProgressStatus;
  bookmarked: boolean;
  note: string;
}) {
  const safeItemId = clampText(
    String(input.itemId).replace(/[^a-zA-Z0-9._-]/g, '_'),
    BLUEPRINT_LIMITS.itemIdMax,
    'item'
  );
  return {
    ownerId: clampText(input.ownerId, BLUEPRINT_LIMITS.uidMax, 'user'),
    chapter: Math.max(1, Math.min(12, Math.trunc(input.chapter))),
    itemId: safeItemId,
    badge: clampText(input.badge, BLUEPRINT_LIMITS.badgeMax, 'Item'),
    title: clampText(input.title, BLUEPRINT_LIMITS.titleMax, 'Untitled Proof'),
    status: ALLOWED_STATUSES.includes(input.status) ? input.status : 'in_progress',
    bookmarked: Boolean(input.bookmarked),
    note: String(input.note ?? '').slice(0, BLUEPRINT_LIMITS.noteMax),
  };
}

export const ALLOWED_LEARNING_EVENT_KINDS = [
  'study_visit',
  'quick_check',
  'practice_attempt',
  'self_rating',
  'study_time',
] as const;
export type LearningEventKind = (typeof ALLOWED_LEARNING_EVENT_KINDS)[number];

export const ALLOWED_PRACTICE_OUTCOMES = [
  'solved_independent',
  'solved_with_hints',
  'revealed_solution',
  'skipped',
] as const;
export type PracticeOutcome = (typeof ALLOWED_PRACTICE_OUTCOMES)[number];

export const ALLOWED_VIEW_MODES = ['visual', 'algebraic', 'split'] as const;
export type LearningEventViewMode = (typeof ALLOWED_VIEW_MODES)[number];

export const LEARNING_EVENT_LIMITS = {
  schemaVersion: 1,
  eventIdMin: 8,
  eventIdMax: 64,
  eventIdPattern: /^[a-zA-Z0-9_-]+$/,
  ownerIdMin: 1,
  ownerIdMax: 128,
  ownerIdPattern: /^[a-zA-Z0-9_-]+$/,
  contentIdMin: 3,
  contentIdMax: 84,
  contentIdPattern: /^(?:[1-9]|1[0-2])\/[a-z0-9.-]+$/,
  itemKeyMin: 1,
  itemKeyMax: 100,
  itemKeyPattern: /^[a-zA-Z0-9_-]+$/,
  chapterMin: 1,
  chapterMax: 12,
  kindMax: 24,
  occurredAtMsMin: 1700000000000,
  occurredAtMsMax: 4102444800000,
  durationSecMin: 0,
  durationSecMax: 7200,
  viewModeMax: 16,
  altSolIdxMin: 0,
  altSolIdxMax: 10,
  stepsRevealedMin: 0,
  stepsRevealedMax: 20,
  totalStepsMin: 1,
  totalStepsMax: 20,
  hintsUsedMin: 0,
  hintsUsedMax: 10,
  outcomeMax: 24,
  selectedIndexMin: 0,
  selectedIndexMax: 10,
  confidenceMin: 1,
  confidenceMax: 3,
} as const;

export interface LearningEventPayloadInput {
  schemaVersion?: number;
  eventId: string;
  ownerId: string;
  contentId: string;
  itemKey?: string;
  chapter: number;
  kind: LearningEventKind;
  occurredAtMs: number;
  durationSec: number;
  viewMode?: LearningEventViewMode;
  altSolIdx?: number;
  stepsRevealed?: number;
  totalSteps?: number;
  hintsUsed?: number;
  outcome?: PracticeOutcome;
  correct?: boolean;
  isRetry?: boolean;
  selectedIndex?: number;
  confidence?: number;
}

export interface SanitizedLearningEventPayload {
  schemaVersion: 1;
  eventId: string;
  ownerId: string;
  contentId: string;
  itemKey: string;
  chapter: number;
  kind: LearningEventKind;
  occurredAtMs: number;
  durationSec: number;
  viewMode?: LearningEventViewMode;
  altSolIdx?: number;
  stepsRevealed?: number;
  totalSteps?: number;
  hintsUsed?: number;
  outcome?: PracticeOutcome;
  correct?: boolean;
  isRetry?: boolean;
  selectedIndex?: number;
  confidence?: number;
}

function clampInt(value: unknown, min: number, max: number, fallback: number): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) return fallback;
  return Math.max(min, Math.min(max, Math.trunc(value)));
}

function sanitizeOptionalInt(
  value: unknown,
  min: number,
  max: number
): number | undefined {
  if (typeof value !== 'number' || !Number.isFinite(value)) return undefined;
  return Math.max(min, Math.min(max, Math.trunc(value)));
}

function sanitizeEventId(raw: string): string {
  const cleaned = String(raw ?? '')
    .trim()
    .replace(/[^a-zA-Z0-9_-]/g, '_')
    .slice(0, LEARNING_EVENT_LIMITS.eventIdMax);
  if (!cleaned) return 'evt_0000';
  if (cleaned.length < LEARNING_EVENT_LIMITS.eventIdMin) {
    return cleaned.padEnd(LEARNING_EVENT_LIMITS.eventIdMin, '0');
  }
  return cleaned;
}

function sanitizeContentId(
  raw: string,
  fallbackChapter: number
): { contentId: string; localId: string } {
  const trimmed = String(raw ?? '').trim();
  const slashIdx = trimmed.indexOf('/');
  let chapterPrefix = String(fallbackChapter);
  let rawLocal = trimmed;

  if (slashIdx > 0) {
    const rawPrefix = trimmed.slice(0, slashIdx);
    const parsedPrefix = Number(rawPrefix);
    if (
      /^\d{1,2}$/.test(rawPrefix) &&
      Number.isInteger(parsedPrefix) &&
      parsedPrefix >= LEARNING_EVENT_LIMITS.chapterMin &&
      parsedPrefix <= LEARNING_EVENT_LIMITS.chapterMax
    ) {
      chapterPrefix = String(parsedPrefix);
    }
    rawLocal = trimmed.slice(slashIdx + 1);
  }

  const cleanLocal = rawLocal.toLowerCase().replace(/[^a-z0-9.-]/g, '-') || 'item';
  const maxLocalLen = LEARNING_EVENT_LIMITS.contentIdMax - chapterPrefix.length - 1;
  const localId = cleanLocal.slice(0, maxLocalLen);
  return {
    contentId: `${chapterPrefix}/${localId}`,
    localId,
  };
}

const STUDY_TIME_FIELDS = new Set([
  'schemaVersion', 'eventId', 'ownerId', 'contentId', 'itemKey', 'chapter',
  'kind', 'occurredAtMs', 'durationSec', 'createdAt',
]);

/** Reject action data on a duration-only event before sanitization can mask it. */
export function isStudyTimePayloadValid(input: object, durationSec: unknown): boolean {
  return typeof durationSec === 'number' && Number.isInteger(durationSec) &&
    durationSec >= 1 && durationSec <= LEARNING_EVENT_LIMITS.durationSecMax &&
    Object.keys(input).every(key => STUDY_TIME_FIELDS.has(key));
}

/**
 * Sanitizes an append-only learning event payload to match LearningEventRecord
 * in firebase-blueprint.json and isValidLearningEvent in firestore.rules.
 */
export function sanitizeLearningEventPayload(
  input: LearningEventPayloadInput
): SanitizedLearningEventPayload {
  if (input.kind === 'study_time' && !isStudyTimePayloadValid(input, input.durationSec)) {
    throw new Error('Invalid duration-only learning event');
  }
  const chapter = clampInt(
    input.chapter,
    LEARNING_EVENT_LIMITS.chapterMin,
    LEARNING_EVENT_LIMITS.chapterMax,
    1
  );
  const { contentId, localId } = sanitizeContentId(input.contentId, chapter);

  const rawOwner = String(input.ownerId ?? '')
    .trim()
    .replace(/[^a-zA-Z0-9_-]/g, '_')
    .slice(0, LEARNING_EVENT_LIMITS.ownerIdMax);
  const ownerId = rawOwner || 'user';

  const rawItemKey = String(input.itemKey ?? '')
    .trim()
    .replace(/[^a-zA-Z0-9_-]/g, '_')
    .slice(0, LEARNING_EVENT_LIMITS.itemKeyMax);
  const itemKey = rawItemKey || toSafeItemKey(chapter, localId);

  const nowFallback = clampInt(
    Date.now(),
    LEARNING_EVENT_LIMITS.occurredAtMsMin,
    LEARNING_EVENT_LIMITS.occurredAtMsMax,
    LEARNING_EVENT_LIMITS.occurredAtMsMin
  );

  const out: SanitizedLearningEventPayload = {
    schemaVersion: LEARNING_EVENT_LIMITS.schemaVersion,
    eventId: sanitizeEventId(input.eventId),
    ownerId,
    contentId,
    itemKey,
    chapter,
    kind: ALLOWED_LEARNING_EVENT_KINDS.includes(input.kind) ? input.kind : 'study_visit',
    occurredAtMs: clampInt(
      input.occurredAtMs,
      LEARNING_EVENT_LIMITS.occurredAtMsMin,
      LEARNING_EVENT_LIMITS.occurredAtMsMax,
      nowFallback
    ),
    durationSec: clampInt(
      input.durationSec,
      LEARNING_EVENT_LIMITS.durationSecMin,
      LEARNING_EVENT_LIMITS.durationSecMax,
      0
    ),
  };

  if (input.viewMode !== undefined && ALLOWED_VIEW_MODES.includes(input.viewMode)) {
    out.viewMode = input.viewMode;
  }

  const altSolIdx = sanitizeOptionalInt(
    input.altSolIdx,
    LEARNING_EVENT_LIMITS.altSolIdxMin,
    LEARNING_EVENT_LIMITS.altSolIdxMax
  );
  if (altSolIdx !== undefined) out.altSolIdx = altSolIdx;

  const stepsRevealed = sanitizeOptionalInt(
    input.stepsRevealed,
    LEARNING_EVENT_LIMITS.stepsRevealedMin,
    LEARNING_EVENT_LIMITS.stepsRevealedMax
  );
  if (stepsRevealed !== undefined) out.stepsRevealed = stepsRevealed;

  const totalSteps = sanitizeOptionalInt(
    input.totalSteps,
    LEARNING_EVENT_LIMITS.totalStepsMin,
    LEARNING_EVENT_LIMITS.totalStepsMax
  );
  if (totalSteps !== undefined) out.totalSteps = totalSteps;

  const hintsUsed = sanitizeOptionalInt(
    input.hintsUsed,
    LEARNING_EVENT_LIMITS.hintsUsedMin,
    LEARNING_EVENT_LIMITS.hintsUsedMax
  );
  if (hintsUsed !== undefined) out.hintsUsed = hintsUsed;

  if (input.outcome !== undefined && ALLOWED_PRACTICE_OUTCOMES.includes(input.outcome)) {
    out.outcome = input.outcome;
  }

  if (typeof input.correct === 'boolean') {
    out.correct = input.correct;
  }

  if (typeof input.isRetry === 'boolean') {
    out.isRetry = input.isRetry;
  }

  const selectedIndex = sanitizeOptionalInt(
    input.selectedIndex,
    LEARNING_EVENT_LIMITS.selectedIndexMin,
    LEARNING_EVENT_LIMITS.selectedIndexMax
  );
  if (selectedIndex !== undefined) out.selectedIndex = selectedIndex;

  const confidence = sanitizeOptionalInt(
    input.confidence,
    LEARNING_EVENT_LIMITS.confidenceMin,
    LEARNING_EVENT_LIMITS.confidenceMax
  );
  if (confidence !== undefined) out.confidence = confidence;

  return out;
}
