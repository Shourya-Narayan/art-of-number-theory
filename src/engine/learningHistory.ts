import {
  compareContentIds,
  isValidChapterNumber,
  parseContentId,
  type ContentId,
} from '../data/contentIdentity';
import type { LiveViewMode } from '../data/types';
import { ALLOWED_LEARNING_EVENT_KINDS, isStudyTimePayloadValid, toSafeItemKey } from '../lib/studyValidation';

export const LEARNING_HISTORY_SCHEMA_VERSION = 1 as const;
export const MAX_LOCAL_LEARNING_EVENTS = 1500;
export const MAX_SYNC_EVENTS_PER_PASS = 40;
export const STUDY_VISIT_DWELL_MS = 15_000;
export const STUDY_VISIT_THROTTLE_MS = 30 * 60 * 1000;
export const MIN_OCCURRED_AT_MS = 1_700_000_000_000;
export const MAX_OCCURRED_AT_MS = 4_102_444_800_000;
export const EVENT_ID_PATTERN = /^[a-zA-Z0-9_-]{8,64}$/;

export const LEARNING_EVENT_KINDS = ALLOWED_LEARNING_EVENT_KINDS;

export const PRACTICE_OUTCOMES = [
  'solved_independent',
  'solved_with_hints',
  'revealed_solution',
  'skipped',
] as const;

export type LearningEventKind = (typeof LEARNING_EVENT_KINDS)[number];
export type PracticeOutcome = (typeof PRACTICE_OUTCOMES)[number];
export type ConfidenceLevel = 1 | 2 | 3;

export interface LearningEvent {
  schemaVersion: 1;
  eventId: string;
  ownerId: string;
  contentId: ContentId;
  itemKey: string;
  chapter: number;
  kind: LearningEventKind;
  occurredAtMs: number;
  durationSec: number;
  viewMode?: LiveViewMode;
  altSolIdx?: number;
  stepsRevealed?: number;
  totalSteps?: number;
  hintsUsed?: number;
  outcome?: PracticeOutcome;
  correct?: boolean;
  isRetry?: boolean;
  selectedIndex?: number;
  confidence?: ConfidenceLevel;
}

export type LearningEventInput = Omit<
  LearningEvent,
  'schemaVersion' | 'eventId' | 'ownerId' | 'itemKey' | 'chapter'
> & {
  chapter?: number;
  eventId?: string;
  ownerId?: string;
  itemKey?: string;
};

export interface ArchivedItemRollup {
  contentId: ContentId;
  visitCount: number;
  lastStudyVisitAtMs?: number | null;
  totalStudySec: number;
  quickCheckFirstAttempts: number;
  quickCheckFirstCorrect: number;
  lastQuickCheckCorrect: boolean | null;
  lastQuickCheckAtMs: number | null;
  lastQuickCheckEventId?: string;
  practiceAttempts: number;
  independentSolves: number;
  hintedSolves: number;
  revealedAttempts: number;
  skippedAttempts: number;
  lastAttemptOutcome: PracticeOutcome | null;
  lastAttemptAtMs: number | null;
  lastAttemptEventId?: string;
  lastIndependentSolveAtMs: number | null;
  latestConfidence: ConfidenceLevel | null;
  latestConfidenceAtMs: number | null;
  lastConfidenceEventId?: string;
  firstSeenAtMs: number | null;
  lastActivityAtMs: number | null;
  distinctDayKeys: string[];
}

export interface LocalLearningHistoryEnvelope {
  schemaVersion: 1;
  ownerId?: string;
  events: LearningEvent[];
  archivedRollups: Record<ContentId, ArchivedItemRollup>;
  unsyncedRollups?: Record<ContentId, ArchivedItemRollup>;
  pendingUploadIds: string[];
  lastSyncedAtMs: number | null;
}

export interface ItemLearningSummary {
  contentId: ContentId;
  visitCount: number;
  lastStudyVisitAtMs?: number | null;
  totalStudySec: number;
  quickCheckFirstAttempts: number;
  quickCheckFirstCorrect: number;
  lastQuickCheckCorrect: boolean | null;
  lastQuickCheckAtMs: number | null;
  practiceAttempts: number;
  independentSolves: number;
  hintedSolves: number;
  revealedAttempts: number;
  skippedAttempts: number;
  lastAttemptOutcome: PracticeOutcome | null;
  lastAttemptAtMs?: number | null;
  lastIndependentSolveAtMs: number | null;
  latestConfidence: ConfidenceLevel | null;
  latestConfidenceAtMs: number | null;
  firstSeenAtMs: number | null;
  lastActivityAtMs: number | null;
  distinctStudyDays: number;
}

// Older rollups could store a successful retry as the latest answer. A positive
// result needs at least one recorded first-try success to be credible.
export function firstAnswerResult(
  summary: Pick<ItemLearningSummary, 'quickCheckFirstAttempts' | 'quickCheckFirstCorrect' | 'lastQuickCheckCorrect'>
): boolean | null {
  if (!summary.quickCheckFirstAttempts || summary.lastQuickCheckCorrect === null) return null;
  return summary.lastQuickCheckCorrect && summary.quickCheckFirstCorrect > 0;
}

export interface LearningHistoryMergePlan {
  merged: LocalLearningHistoryEnvelope;
  toUpload: LearningEvent[];
}

export interface LearningHistoryExport {
  schemaVersion: 1;
  exportedAtMs: number;
  events: LearningEvent[];
  archivedRollups: Record<ContentId, ArchivedItemRollup>;
}

const MAX_DURATION_SEC = 7200;
const MAX_ALT_SOL_IDX = 10;
const MAX_STEPS_BOUND = 20;
const MAX_HINTS_USED = 10;
const MAX_SELECTED_INDEX = 10;
const OWNER_ID_PATTERN = /^[a-zA-Z0-9_-]{1,128}$/;
const DAY_KEY_PATTERN = /^\d{4}-(?:0[1-9]|1[0-2])-(?:0[1-9]|[12]\d|3[01])$/;
const ALLOWED_VIEW_MODES: readonly LiveViewMode[] = ['visual', 'algebraic', 'split'];

function compareAscii(left: string, right: string): number {
  if (left < right) return -1;
  if (left > right) return 1;
  return 0;
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function isIntInRange(value: unknown, min: number, max: number): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value >= min && value <= max;
}

function isValidTimestamp(value: unknown): value is number {
  return (
    typeof value === 'number' &&
    Number.isFinite(value) &&
    value >= MIN_OCCURRED_AT_MS &&
    value <= MAX_OCCURRED_AT_MS
  );
}

function isValidConfidence(value: unknown): value is ConfidenceLevel {
  return value === 1 || value === 2 || value === 3;
}

function isLearningEventKind(value: unknown): value is LearningEventKind {
  return typeof value === 'string' && (LEARNING_EVENT_KINDS as readonly string[]).includes(value);
}

function isPracticeOutcome(value: unknown): value is PracticeOutcome {
  return typeof value === 'string' && (PRACTICE_OUTCOMES as readonly string[]).includes(value);
}

function isLiveViewMode(value: unknown): value is LiveViewMode {
  return typeof value === 'string' && (ALLOWED_VIEW_MODES as readonly string[]).includes(value);
}

function sanitizeOwnerId(raw: unknown, fallback: string): string {
  const safeFallback =
    typeof fallback === 'string' && OWNER_ID_PATTERN.test(fallback.trim())
      ? fallback.trim()
      : 'local';
  if (typeof raw !== 'string') return safeFallback;
  const trimmed = raw.trim();
  if (!trimmed || !OWNER_ID_PATTERN.test(trimmed)) return safeFallback;
  return trimmed;
}

function toNonNegativeInt(value: unknown): number {
  if (typeof value !== 'number' || !Number.isFinite(value) || value < 0) return 0;
  return Math.trunc(value);
}

function sanitizeDayKeys(raw: unknown): string[] {
  if (!Array.isArray(raw)) return [];
  const unique = new Set<string>();
  for (const entry of raw) {
    if (typeof entry === 'string' && DAY_KEY_PATTERN.test(entry)) {
      unique.add(entry);
    }
  }
  return Array.from(unique).sort(compareAscii);
}

function createEmptyArchivedRollup(contentId: ContentId): ArchivedItemRollup {
  return {
    contentId,
    visitCount: 0,
    lastStudyVisitAtMs: null,
    totalStudySec: 0,
    quickCheckFirstAttempts: 0,
    quickCheckFirstCorrect: 0,
    lastQuickCheckCorrect: null,
    lastQuickCheckAtMs: null,
    practiceAttempts: 0,
    independentSolves: 0,
    hintedSolves: 0,
    revealedAttempts: 0,
    skippedAttempts: 0,
    lastAttemptOutcome: null,
    lastAttemptAtMs: null,
    lastIndependentSolveAtMs: null,
    latestConfidence: null,
    latestConfidenceAtMs: null,
    firstSeenAtMs: null,
    lastActivityAtMs: null,
    distinctDayKeys: [],
  };
}

function cloneArchivedRollup(rollup: ArchivedItemRollup): ArchivedItemRollup {
  const cloned: ArchivedItemRollup = {
    contentId: rollup.contentId,
    visitCount: rollup.visitCount,
    lastStudyVisitAtMs: rollup.lastStudyVisitAtMs ?? null,
    totalStudySec: rollup.totalStudySec,
    quickCheckFirstAttempts: rollup.quickCheckFirstAttempts,
    quickCheckFirstCorrect: rollup.quickCheckFirstCorrect,
    lastQuickCheckCorrect: firstAnswerResult(rollup),
    lastQuickCheckAtMs: rollup.lastQuickCheckAtMs,
    practiceAttempts: rollup.practiceAttempts,
    independentSolves: rollup.independentSolves,
    hintedSolves: rollup.hintedSolves,
    revealedAttempts: rollup.revealedAttempts,
    skippedAttempts: rollup.skippedAttempts,
    lastAttemptOutcome: rollup.lastAttemptOutcome,
    lastAttemptAtMs: rollup.lastAttemptAtMs,
    lastIndependentSolveAtMs: rollup.lastIndependentSolveAtMs,
    latestConfidence: rollup.latestConfidence,
    latestConfidenceAtMs: rollup.latestConfidenceAtMs,
    firstSeenAtMs: rollup.firstSeenAtMs,
    lastActivityAtMs: rollup.lastActivityAtMs,
    distinctDayKeys: Array.from(new Set(rollup.distinctDayKeys)).sort(compareAscii),
  };
  if (rollup.lastQuickCheckEventId !== undefined) {
    cloned.lastQuickCheckEventId = rollup.lastQuickCheckEventId;
  }
  if (rollup.lastAttemptEventId !== undefined) {
    cloned.lastAttemptEventId = rollup.lastAttemptEventId;
  }
  if (rollup.lastConfidenceEventId !== undefined) {
    cloned.lastConfidenceEventId = rollup.lastConfidenceEventId;
  }
  return cloned;
}

function cloneArchivedRollupsRecord(
  rollups?: Record<ContentId, ArchivedItemRollup>
): Record<ContentId, ArchivedItemRollup> {
  const result: Record<ContentId, ArchivedItemRollup> = {};
  if (!rollups) return result;
  const keys = Object.keys(rollups).sort(compareContentIds) as ContentId[];
  for (const key of keys) {
    const entry = rollups[key] as ArchivedItemRollup | undefined;
    if (entry) {
      result[key] = cloneArchivedRollup(entry);
    }
  }
  return result;
}

function sanitizeArchivedRollup(rawKey: string, raw: unknown): ArchivedItemRollup | null {
  if (!isPlainObject(raw)) return null;
  const parsedKey = parseContentId(rawKey);
  if (!parsedKey) return null;

  if (raw.contentId !== undefined) {
    if (typeof raw.contentId !== 'string') return null;
    const parsedField = parseContentId(raw.contentId);
    if (!parsedField || parsedField.contentId !== parsedKey.contentId) return null;
  }

  const quickCheckFirstAttempts = toNonNegativeInt(raw.quickCheckFirstAttempts);
  const quickCheckFirstCorrect = Math.min(
    quickCheckFirstAttempts,
    toNonNegativeInt(raw.quickCheckFirstCorrect)
  );

  const independentSolves = toNonNegativeInt(raw.independentSolves);
  const hintedSolves = toNonNegativeInt(raw.hintedSolves);
  const revealedAttempts = toNonNegativeInt(raw.revealedAttempts);
  const skippedAttempts = toNonNegativeInt(raw.skippedAttempts);
  const practiceAttempts = Math.max(
    toNonNegativeInt(raw.practiceAttempts),
    independentSolves + hintedSolves + revealedAttempts + skippedAttempts
  );

  const hasValidQcPair = quickCheckFirstAttempts > 0 &&
    typeof raw.lastQuickCheckCorrect === 'boolean' && isValidTimestamp(raw.lastQuickCheckAtMs);
  const hasValidConfPair =
    isValidConfidence(raw.latestConfidence) && isValidTimestamp(raw.latestConfidenceAtMs);
  const lastAttemptOutcome = isPracticeOutcome(raw.lastAttemptOutcome)
    ? raw.lastAttemptOutcome
    : null;
  const lastAttemptAtMs =
    lastAttemptOutcome !== null && isValidTimestamp(raw.lastAttemptAtMs)
      ? Math.trunc(raw.lastAttemptAtMs)
      : null;

  const firstSeenAtMs = isValidTimestamp(raw.firstSeenAtMs)
    ? Math.trunc(raw.firstSeenAtMs)
    : null;
  const rawLastActivity = isValidTimestamp(raw.lastActivityAtMs)
    ? Math.trunc(raw.lastActivityAtMs)
    : null;
  const lastActivityAtMs =
    firstSeenAtMs !== null && rawLastActivity !== null
      ? Math.max(firstSeenAtMs, rawLastActivity)
      : rawLastActivity ?? firstSeenAtMs;

  const sanitized: ArchivedItemRollup = {
    contentId: parsedKey.contentId,
    visitCount: toNonNegativeInt(raw.visitCount),
    lastStudyVisitAtMs: toNonNegativeInt(raw.visitCount) > 0 && isValidTimestamp(raw.lastStudyVisitAtMs)
      ? Math.trunc(raw.lastStudyVisitAtMs) : null,
    totalStudySec: toNonNegativeInt(raw.totalStudySec),
    quickCheckFirstAttempts,
    quickCheckFirstCorrect,
    lastQuickCheckCorrect: hasValidQcPair ? raw.lastQuickCheckCorrect === true && quickCheckFirstCorrect > 0 : null,
    lastQuickCheckAtMs: hasValidQcPair ? Math.trunc(raw.lastQuickCheckAtMs as number) : null,
    practiceAttempts,
    independentSolves,
    hintedSolves,
    revealedAttempts,
    skippedAttempts,
    lastAttemptOutcome,
    lastAttemptAtMs,
    lastIndependentSolveAtMs: isValidTimestamp(raw.lastIndependentSolveAtMs)
      ? Math.trunc(raw.lastIndependentSolveAtMs)
      : null,
    latestConfidence: hasValidConfPair ? (raw.latestConfidence as ConfidenceLevel) : null,
    latestConfidenceAtMs: hasValidConfPair ? Math.trunc(raw.latestConfidenceAtMs as number) : null,
    firstSeenAtMs,
    lastActivityAtMs,
    distinctDayKeys: sanitizeDayKeys(raw.distinctDayKeys),
  };

  if (
    hasValidQcPair &&
    typeof raw.lastQuickCheckEventId === 'string' &&
    EVENT_ID_PATTERN.test(raw.lastQuickCheckEventId)
  ) {
    sanitized.lastQuickCheckEventId = raw.lastQuickCheckEventId;
  }
  if (
    lastAttemptAtMs !== null &&
    typeof raw.lastAttemptEventId === 'string' &&
    EVENT_ID_PATTERN.test(raw.lastAttemptEventId)
  ) {
    sanitized.lastAttemptEventId = raw.lastAttemptEventId;
  }
  if (
    hasValidConfPair &&
    typeof raw.lastConfidenceEventId === 'string' &&
    EVENT_ID_PATTERN.test(raw.lastConfidenceEventId)
  ) {
    sanitized.lastConfidenceEventId = raw.lastConfidenceEventId;
  }

  return sanitized;
}

function sanitizeArchivedRollupsRecord(raw: unknown): Record<ContentId, ArchivedItemRollup> {
  const result: Record<ContentId, ArchivedItemRollup> = {};
  if (!isPlainObject(raw)) return result;

  const entries: ArchivedItemRollup[] = [];
  for (const [key, value] of Object.entries(raw)) {
    const clean = sanitizeArchivedRollup(key, value);
    if (clean) {
      entries.push(clean);
    }
  }
  entries.sort((left, right) => compareContentIds(left.contentId, right.contentId));
  for (const entry of entries) {
    result[entry.contentId] = entry;
  }
  return result;
}

function compareEvents(left: LearningEvent, right: LearningEvent): number {
  return left.occurredAtMs - right.occurredAtMs || compareAscii(left.eventId, right.eventId);
}

function dedupeAndSortEvents(events: readonly LearningEvent[]): LearningEvent[] {
  const byId = new Map<string, LearningEvent>();
  for (const event of events) {
    if (!byId.has(event.eventId)) {
      byId.set(event.eventId, event);
    }
  }
  return Array.from(byId.values()).sort(compareEvents);
}

function isEventNewerOrEqual(
  eventAtMs: number,
  eventId: string,
  currentAtMs: number | null,
  currentEventId?: string
): boolean {
  if (currentAtMs === null) return true;
  if (eventAtMs > currentAtMs) return true;
  if (eventAtMs < currentAtMs) return false;
  if (currentEventId !== undefined) {
    return compareAscii(eventId, currentEventId) >= 0;
  }
  return true;
}

function applyEventsToRollups(
  sortedEvents: readonly LearningEvent[],
  baseRollups?: Record<ContentId, ArchivedItemRollup>
): Record<ContentId, ArchivedItemRollup> {
  const working: Record<ContentId, ArchivedItemRollup> = cloneArchivedRollupsRecord(baseRollups);
  const dayKeysMap = new Map<ContentId, Set<string>>();
  const lastAttemptAtMsMap = new Map<ContentId, number | null>();

  for (const key of Object.keys(working) as ContentId[]) {
    const rollup = working[key];
    dayKeysMap.set(key, new Set(rollup.distinctDayKeys));
    lastAttemptAtMsMap.set(key, rollup.lastAttemptAtMs);
  }

  for (const event of sortedEvents) {
    let acc = working[event.contentId] as ArchivedItemRollup | undefined;
    let dayKeys = dayKeysMap.get(event.contentId);
    if (!acc || !dayKeys) {
      acc = createEmptyArchivedRollup(event.contentId);
      working[event.contentId] = acc;
      dayKeys = new Set<string>();
      dayKeysMap.set(event.contentId, dayKeys);
      lastAttemptAtMsMap.set(event.contentId, null);
    }

    acc.firstSeenAtMs =
      acc.firstSeenAtMs === null ? event.occurredAtMs : Math.min(acc.firstSeenAtMs, event.occurredAtMs);
    acc.lastActivityAtMs =
      acc.lastActivityAtMs === null
        ? event.occurredAtMs
        : Math.max(acc.lastActivityAtMs, event.occurredAtMs);
    acc.totalStudySec += event.durationSec;

    dayKeys.add(getLocalDayKey(event.occurredAtMs));

    if (event.kind === 'study_visit') {
      acc.visitCount += 1;
      acc.lastStudyVisitAtMs = Math.max(acc.lastStudyVisitAtMs ?? 0, event.occurredAtMs);
    } else if (event.kind === 'quick_check' && event.isRetry !== true) {
      acc.quickCheckFirstAttempts += 1;
      if (event.correct === true) acc.quickCheckFirstCorrect += 1;
      if (typeof event.correct === 'boolean') {
        if (
          acc.lastQuickCheckCorrect === null ||
          isEventNewerOrEqual(
            event.occurredAtMs,
            event.eventId,
            acc.lastQuickCheckAtMs,
            acc.lastQuickCheckEventId
          )
        ) {
          acc.lastQuickCheckAtMs = event.occurredAtMs;
          acc.lastQuickCheckCorrect = event.correct;
          acc.lastQuickCheckEventId = event.eventId;
        }
      }
    } else if (event.kind === 'practice_attempt') {
      acc.practiceAttempts += 1;
      if (event.outcome === 'solved_independent') {
        acc.independentSolves += 1;
        acc.lastIndependentSolveAtMs =
          acc.lastIndependentSolveAtMs === null
            ? event.occurredAtMs
            : Math.max(acc.lastIndependentSolveAtMs, event.occurredAtMs);
      } else if (event.outcome === 'solved_with_hints') {
        acc.hintedSolves += 1;
      } else if (event.outcome === 'revealed_solution') {
        acc.revealedAttempts += 1;
      } else if (event.outcome === 'skipped') {
        acc.skippedAttempts += 1;
      }

      if (event.outcome !== undefined) {
        const lastAttemptAtMs = lastAttemptAtMsMap.get(event.contentId) ?? null;
        if (
          acc.lastAttemptOutcome === null ||
          isEventNewerOrEqual(
            event.occurredAtMs,
            event.eventId,
            lastAttemptAtMs,
            acc.lastAttemptEventId
          )
        ) {
          acc.lastAttemptOutcome = event.outcome;
          acc.lastAttemptAtMs = event.occurredAtMs;
          acc.lastAttemptEventId = event.eventId;
          lastAttemptAtMsMap.set(event.contentId, event.occurredAtMs);
        }
      }
    }

    if (event.confidence !== undefined) {
      if (
        acc.latestConfidence === null ||
        isEventNewerOrEqual(
          event.occurredAtMs,
          event.eventId,
          acc.latestConfidenceAtMs,
          acc.lastConfidenceEventId
        )
      ) {
        acc.latestConfidenceAtMs = event.occurredAtMs;
        acc.latestConfidence = event.confidence;
        acc.lastConfidenceEventId = event.eventId;
      }
    }
  }

  const sortedResult: Record<ContentId, ArchivedItemRollup> = {};
  const sortedKeys = Object.keys(working).sort(compareContentIds) as ContentId[];
  for (const key of sortedKeys) {
    const rollup = working[key];
    rollup.distinctDayKeys = Array.from(dayKeysMap.get(key)!).sort(compareAscii);
    sortedResult[key] = rollup;
  }
  return sortedResult;
}

/**
 * Formats a Unix epoch timestamp (ms) into the local calendar day key (`YYYY-MM-DD`).
 */
export function getLocalDayKey(ms: number): string {
  const safeMs = Number.isFinite(ms) ? ms : 0;
  const date = new Date(safeMs);
  if (Number.isNaN(date.getTime())) {
    return '1970-01-01';
  }
  const year = String(date.getFullYear()).padStart(4, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Generates a compact, URL/Firestore-safe event identifier matching `EVENT_ID_PATTERN`.
 */
export function createLearningEventId(nowMs = Date.now()): string {
  const safeMs = Number.isFinite(nowMs) && nowMs > 0 ? Math.trunc(nowMs) : Date.now();
  const tsPart = safeMs.toString(36);
  const randA = Math.floor(Math.random() * 60_466_176)
    .toString(36)
    .padStart(5, '0');
  const randB = Math.floor(Math.random() * 60_466_176)
    .toString(36)
    .padStart(5, '0');
  return `ev_${tsPart}_${randA}${randB}`.slice(0, 64);
}

/**
 * Validates and normalizes an untrusted learning event payload.
 * Returns `null` when required identifiers, enums, or bounds are invalid.
 */
export function sanitizeLearningEvent(
  raw: unknown,
  fallbackOwnerId = 'local'
): LearningEvent | null {
  if (!isPlainObject(raw)) return null;

  if (raw.schemaVersion !== undefined && raw.schemaVersion !== LEARNING_HISTORY_SCHEMA_VERSION) {
    return null;
  }
  if (typeof raw.eventId !== 'string' || !EVENT_ID_PATTERN.test(raw.eventId)) {
    return null;
  }
  if (typeof raw.contentId !== 'string') {
    return null;
  }

  const parsedContent = parseContentId(raw.contentId);
  if (!parsedContent || !isValidChapterNumber(parsedContent.chapter)) {
    return null;
  }

  if (raw.chapter !== undefined) {
    if (
      typeof raw.chapter !== 'number' ||
      !isValidChapterNumber(raw.chapter) ||
      raw.chapter !== parsedContent.chapter
    ) {
      return null;
    }
  }

  if (!isLearningEventKind(raw.kind)) {
    return null;
  }
  if (!isValidTimestamp(raw.occurredAtMs)) {
    return null;
  }
  if (!isIntInRange(raw.durationSec, 0, MAX_DURATION_SEC)) {
    return null;
  }
  if (raw.kind === 'study_time' && !isStudyTimePayloadValid(raw, raw.durationSec)) {
    return null;
  }

  if (raw.viewMode !== undefined && !isLiveViewMode(raw.viewMode)) {
    return null;
  }
  if (raw.altSolIdx !== undefined && !isIntInRange(raw.altSolIdx, 0, MAX_ALT_SOL_IDX)) {
    return null;
  }
  if (raw.stepsRevealed !== undefined && !isIntInRange(raw.stepsRevealed, 0, MAX_STEPS_BOUND)) {
    return null;
  }
  if (raw.totalSteps !== undefined && !isIntInRange(raw.totalSteps, 1, MAX_STEPS_BOUND)) {
    return null;
  }
  if (raw.hintsUsed !== undefined && !isIntInRange(raw.hintsUsed, 0, MAX_HINTS_USED)) {
    return null;
  }
  if (raw.outcome !== undefined && !isPracticeOutcome(raw.outcome)) {
    return null;
  }
  if (raw.correct !== undefined && typeof raw.correct !== 'boolean') {
    return null;
  }
  if (raw.isRetry !== undefined && typeof raw.isRetry !== 'boolean') {
    return null;
  }
  if (raw.selectedIndex !== undefined && !isIntInRange(raw.selectedIndex, 0, MAX_SELECTED_INDEX)) {
    return null;
  }
  if (raw.confidence !== undefined && !isValidConfidence(raw.confidence)) {
    return null;
  }

  const clean: LearningEvent = {
    schemaVersion: LEARNING_HISTORY_SCHEMA_VERSION,
    eventId: raw.eventId,
    ownerId: sanitizeOwnerId(raw.ownerId, fallbackOwnerId),
    contentId: parsedContent.contentId,
    itemKey: toSafeItemKey(parsedContent.chapter, parsedContent.localId),
    chapter: parsedContent.chapter,
    kind: raw.kind,
    occurredAtMs: Math.trunc(raw.occurredAtMs),
    durationSec: raw.durationSec,
  };

  if (raw.viewMode !== undefined) clean.viewMode = raw.viewMode;
  if (raw.altSolIdx !== undefined) clean.altSolIdx = raw.altSolIdx;
  if (raw.stepsRevealed !== undefined) clean.stepsRevealed = raw.stepsRevealed;
  if (raw.totalSteps !== undefined) clean.totalSteps = raw.totalSteps;
  if (raw.hintsUsed !== undefined) clean.hintsUsed = raw.hintsUsed;
  if (raw.outcome !== undefined) clean.outcome = raw.outcome;
  if (raw.correct !== undefined) clean.correct = raw.correct;
  if (raw.isRetry !== undefined) clean.isRetry = raw.isRetry;
  if (raw.selectedIndex !== undefined) clean.selectedIndex = raw.selectedIndex;
  if (raw.confidence !== undefined) clean.confidence = raw.confidence;

  return clean;
}

/**
 * Creates a fresh empty local learning history envelope.
 */
export function createEmptyLearningHistoryEnvelope(
  ownerId = 'local'
): LocalLearningHistoryEnvelope {
  return {
    schemaVersion: LEARNING_HISTORY_SCHEMA_VERSION,
    ownerId: sanitizeOwnerId(ownerId, 'local'),
    events: [],
    archivedRollups: {},
    unsyncedRollups: {},
    pendingUploadIds: [],
    lastSyncedAtMs: null,
  };
}

/**
 * Sanitizes, deduplicates, and sorts a persisted or imported learning history envelope.
 */
export function normalizeLearningHistoryEnvelope(
  raw: unknown,
  fallbackOwnerId = 'local'
): LocalLearningHistoryEnvelope {
  if (!isPlainObject(raw)) {
    return createEmptyLearningHistoryEnvelope(fallbackOwnerId);
  }
  if (raw.schemaVersion !== undefined && raw.schemaVersion !== LEARNING_HISTORY_SCHEMA_VERSION) {
    return createEmptyLearningHistoryEnvelope(fallbackOwnerId);
  }

  const ownerId = sanitizeOwnerId(raw.ownerId, fallbackOwnerId);
  const rawEvents = Array.isArray(raw.events) ? raw.events : [];
  const sanitizedEvents: LearningEvent[] = [];
  for (const entry of rawEvents) {
    const clean = sanitizeLearningEvent(entry, fallbackOwnerId);
    if (clean) {
      sanitizedEvents.push(clean);
    }
  }
  const events = dedupeAndSortEvents(sanitizedEvents);
  const validEventIds = new Set(events.map((ev) => ev.eventId));

  const archivedRollups = sanitizeArchivedRollupsRecord(raw.archivedRollups);
  const unsyncedRollups = sanitizeArchivedRollupsRecord(raw.unsyncedRollups);

  const pendingUploadIds: string[] = [];
  if (Array.isArray(raw.pendingUploadIds)) {
    const seenPending = new Set<string>();
    for (const id of raw.pendingUploadIds) {
      if (typeof id === 'string' && validEventIds.has(id) && !seenPending.has(id)) {
        seenPending.add(id);
        pendingUploadIds.push(id);
      }
    }
  }

  const lastSyncedAtMs = isValidTimestamp(raw.lastSyncedAtMs)
    ? Math.trunc(raw.lastSyncedAtMs)
    : null;

  return {
    schemaVersion: LEARNING_HISTORY_SCHEMA_VERSION,
    ownerId,
    events,
    archivedRollups,
    unsyncedRollups,
    pendingUploadIds,
    lastSyncedAtMs,
  };
}

/**
 * Evicts the oldest events beyond `maxEvents` into `archivedRollups` while conserving
 * all summary counts, latest timestamps/outcomes, earliest `firstSeenAtMs`, and `distinctDayKeys`.
 * Prioritizes retaining `protectedIds` before evicting unprotected events, and folds any evicted
 * protected events into both `archivedRollups` and `unsyncedRollups`.
 */
export function compactLearningEvents(
  events: readonly LearningEvent[],
  archivedRollups?: Record<ContentId, ArchivedItemRollup>,
  maxEvents = MAX_LOCAL_LEARNING_EVENTS,
  options?: {
    protectedIds?: ReadonlySet<string>;
    unsyncedRollups?: Record<ContentId, ArchivedItemRollup>;
  }
): {
  events: LearningEvent[];
  archivedRollups: Record<ContentId, ArchivedItemRollup>;
  unsyncedRollups: Record<ContentId, ArchivedItemRollup>;
} {
  const sorted = dedupeAndSortEvents(events);
  const safeMax = Number.isFinite(maxEvents)
    ? Math.max(0, Math.trunc(maxEvents))
    : MAX_LOCAL_LEARNING_EVENTS;

  if (sorted.length <= safeMax) {
    return {
      events: sorted,
      archivedRollups: cloneArchivedRollupsRecord(archivedRollups),
      unsyncedRollups: cloneArchivedRollupsRecord(options?.unsyncedRollups),
    };
  }

  const evictCount = sorted.length - safeMax;
  const protectedIds = options?.protectedIds;

  if (!protectedIds || protectedIds.size === 0) {
    const toEvict = sorted.slice(0, evictCount);
    const retained = sorted.slice(evictCount);
    return {
      events: retained,
      archivedRollups: applyEventsToRollups(toEvict, archivedRollups),
      unsyncedRollups: cloneArchivedRollupsRecord(options?.unsyncedRollups),
    };
  }

  const unprotected: LearningEvent[] = [];
  const protectedEvents: LearningEvent[] = [];
  for (const ev of sorted) {
    if (protectedIds.has(ev.eventId)) {
      protectedEvents.push(ev);
    } else {
      unprotected.push(ev);
    }
  }

  const unprotectedEvictCount = Math.min(unprotected.length, evictCount);
  const protectedEvictCount = evictCount - unprotectedEvictCount;

  const evictedUnprotected = unprotected.slice(0, unprotectedEvictCount);
  const retainedUnprotected = unprotected.slice(unprotectedEvictCount);
  const evictedProtected = protectedEvents.slice(0, protectedEvictCount);
  const retainedProtected = protectedEvents.slice(protectedEvictCount);

  const toEvict =
    evictedProtected.length > 0
      ? evictedUnprotected.concat(evictedProtected).sort(compareEvents)
      : evictedUnprotected;
  const retained = retainedUnprotected.concat(retainedProtected).sort(compareEvents);

  return {
    events: retained,
    archivedRollups: applyEventsToRollups(toEvict, archivedRollups),
    unsyncedRollups:
      evictedProtected.length > 0
        ? applyEventsToRollups(evictedProtected, options?.unsyncedRollups)
        : cloneArchivedRollupsRecord(options?.unsyncedRollups),
  };
}

/**
 * Appends a new learning event to an envelope, deduplicating by `eventId`, compacting
 * overflow into `archivedRollups` (and `unsyncedRollups` when pending events overflow),
 * and maintaining `pendingUploadIds`.
 */
export function appendLearningEventToEnvelope(
  envelope: LocalLearningHistoryEnvelope,
  input: LearningEventInput,
  options?: {
    ownerId?: string;
    markPending?: boolean;
    maxEvents?: number;
  }
): {
  envelope: LocalLearningHistoryEnvelope;
  event: LearningEvent;
} {
  const ownerId = sanitizeOwnerId(options?.ownerId ?? input.ownerId, 'local');
  const clampedDurationSec =
    typeof input.durationSec === 'number' && Number.isFinite(input.durationSec)
      ? Math.max(0, Math.min(MAX_DURATION_SEC, Math.round(input.durationSec)))
      : -1;

  const candidate = sanitizeLearningEvent(
    {
      ...input,
      schemaVersion: LEARNING_HISTORY_SCHEMA_VERSION,
      eventId: input.eventId !== undefined ? input.eventId : createLearningEventId(input.occurredAtMs),
      ownerId,
      durationSec: input.kind === 'study_time' ? input.durationSec : clampedDurationSec,
    },
    ownerId
  );

  if (!candidate) {
    throw new Error('Invalid learning event input');
  }

  const existingById = new Map<string, LearningEvent>();
  for (const ev of envelope.events) {
    if (!existingById.has(ev.eventId)) {
      existingById.set(ev.eventId, ev);
    }
  }

  const alreadyPresent = existingById.has(candidate.eventId);
  const effectiveEvent = alreadyPresent ? existingById.get(candidate.eventId)! : candidate;
  if (!alreadyPresent) {
    existingById.set(candidate.eventId, candidate);
  }

  const markPending = options?.markPending !== false;
  const protectedIds = new Set<string>();
  for (const id of envelope.pendingUploadIds) {
    if (existingById.has(id)) {
      protectedIds.add(id);
    }
  }
  if (!alreadyPresent && markPending) {
    protectedIds.add(effectiveEvent.eventId);
  }

  const compacted = compactLearningEvents(
    Array.from(existingById.values()),
    envelope.archivedRollups,
    options?.maxEvents ?? MAX_LOCAL_LEARNING_EVENTS,
    {
      protectedIds,
      unsyncedRollups: envelope.unsyncedRollups,
    }
  );

  const retainedIds = new Set(compacted.events.map((ev) => ev.eventId));
  const pendingSet = new Set<string>();
  const pendingUploadIds: string[] = [];

  for (const id of envelope.pendingUploadIds) {
    if (retainedIds.has(id) && !pendingSet.has(id)) {
      pendingSet.add(id);
      pendingUploadIds.push(id);
    }
  }

  if (!alreadyPresent && markPending && retainedIds.has(effectiveEvent.eventId) && !pendingSet.has(effectiveEvent.eventId)) {
    pendingUploadIds.push(effectiveEvent.eventId);
  }

  const existingEnvelopeOwner =
    typeof envelope.ownerId === 'string' && OWNER_ID_PATTERN.test(envelope.ownerId.trim())
      ? envelope.ownerId.trim()
      : 'local';
  const envelopeOwnerId = existingEnvelopeOwner !== 'local' ? existingEnvelopeOwner : ownerId;

  return {
    envelope: {
      schemaVersion: LEARNING_HISTORY_SCHEMA_VERSION,
      ownerId: envelopeOwnerId,
      events: compacted.events,
      archivedRollups: compacted.archivedRollups,
      unsyncedRollups: compacted.unsyncedRollups,
      pendingUploadIds,
      lastSyncedAtMs: envelope.lastSyncedAtMs,
    },
    event: effectiveEvent,
  };
}

/**
 * Order-independently reduces archived rollups and retained events into per-item learning summaries.
 */
export function reduceLearningHistory(
  events: readonly LearningEvent[],
  archivedRollups?: Record<ContentId, ArchivedItemRollup>
): Record<ContentId, ItemLearningSummary> {
  const sorted = dedupeAndSortEvents(events);
  const combined = applyEventsToRollups(sorted, archivedRollups);
  const summaries: Record<ContentId, ItemLearningSummary> = {};

  for (const key of Object.keys(combined).sort(compareContentIds) as ContentId[]) {
    const entry = combined[key];
    summaries[key] = {
      contentId: entry.contentId,
      visitCount: entry.visitCount,
      lastStudyVisitAtMs: entry.lastStudyVisitAtMs ?? null,
      totalStudySec: entry.totalStudySec,
      quickCheckFirstAttempts: entry.quickCheckFirstAttempts,
      quickCheckFirstCorrect: entry.quickCheckFirstCorrect,
      lastQuickCheckCorrect: entry.lastQuickCheckCorrect,
      lastQuickCheckAtMs: entry.lastQuickCheckAtMs,
      practiceAttempts: entry.practiceAttempts,
      independentSolves: entry.independentSolves,
      hintedSolves: entry.hintedSolves,
      revealedAttempts: entry.revealedAttempts,
      skippedAttempts: entry.skippedAttempts,
      lastAttemptOutcome: entry.lastAttemptOutcome,
      lastAttemptAtMs: entry.lastAttemptAtMs,
      lastIndependentSolveAtMs: entry.lastIndependentSolveAtMs,
      latestConfidence: entry.latestConfidence,
      latestConfidenceAtMs: entry.latestConfidenceAtMs,
      firstSeenAtMs: entry.firstSeenAtMs,
      lastActivityAtMs: entry.lastActivityAtMs,
      distinctStudyDays: entry.distinctDayKeys.length,
    };
  }

  return summaries;
}

/**
 * Merges a local learning history envelope with cloud events via CRDT set-union on `eventId`,
 * isolating local history by `ownerId`, reconstructing synced rollups cleanly from `cloudEvents`
 * plus `unsyncedRollups`, and prioritizing retention of unsynced events in `pendingUploadIds`.
 */
export function mergeLearningHistories(
  localEnvelope: LocalLearningHistoryEnvelope,
  cloudEvents: readonly LearningEvent[],
  options?: {
    ownerId?: string;
    maxEvents?: number;
    nowMs?: number;
  }
): LearningHistoryMergePlan {
  const rawOwnerId = typeof options?.ownerId === 'string' ? options.ownerId.trim() : '';
  const safeOwnerId = OWNER_ID_PATTERN.test(rawOwnerId) ? rawOwnerId : null;

  const rawLocalEnvelopeOwner =
    typeof localEnvelope.ownerId === 'string' && OWNER_ID_PATTERN.test(localEnvelope.ownerId.trim())
      ? localEnvelope.ownerId.trim()
      : undefined;

  const isLocalEnvelopeEligible =
    safeOwnerId === null ||
    rawLocalEnvelopeOwner === undefined ||
    rawLocalEnvelopeOwner === 'local' ||
    rawLocalEnvelopeOwner === safeOwnerId;

  const cloudById = new Map<string, LearningEvent>();
  for (const ev of cloudEvents) {
    if (!cloudById.has(ev.eventId)) {
      cloudById.set(ev.eventId, ev);
    }
  }

  const unionById = new Map<string, LearningEvent>();
  for (const [eventId, cloudEvent] of cloudById) {
    unionById.set(eventId, cloudEvent);
  }

  const toUpload: LearningEvent[] = [];
  if (isLocalEnvelopeEligible) {
    const seenLocal = new Set<string>();
    for (const localEvent of localEnvelope.events) {
      if (seenLocal.has(localEvent.eventId)) continue;
      seenLocal.add(localEvent.eventId);

      if (
        safeOwnerId !== null &&
        localEvent.ownerId !== 'local' &&
        localEvent.ownerId !== safeOwnerId
      ) {
        continue;
      }

      if (!cloudById.has(localEvent.eventId)) {
        const prepared =
          safeOwnerId !== null && localEvent.ownerId !== safeOwnerId
            ? { ...localEvent, ownerId: safeOwnerId }
            : localEvent;
        toUpload.push(prepared);
        unionById.set(prepared.eventId, prepared);
      }
    }
  }

  toUpload.sort(compareEvents);

  const unsyncedBaseRollups = isLocalEnvelopeEligible
    ? cloneArchivedRollupsRecord(localEnvelope.unsyncedRollups)
    : {};
  const unsyncedIds = new Set(toUpload.map((ev) => ev.eventId));

  const compacted = compactLearningEvents(
    Array.from(unionById.values()),
    unsyncedBaseRollups,
    options?.maxEvents ?? MAX_LOCAL_LEARNING_EVENTS,
    {
      protectedIds: unsyncedIds,
      unsyncedRollups: cloneArchivedRollupsRecord(unsyncedBaseRollups),
    }
  );

  const retainedIds = new Set(compacted.events.map((ev) => ev.eventId));
  const retainedToUpload = toUpload.filter((ev) => retainedIds.has(ev.eventId));
  const pendingUploadIds = retainedToUpload.map((ev) => ev.eventId);

  const rawNow = options?.nowMs ?? Date.now();
  const lastSyncedAtMs = Number.isFinite(rawNow) ? Math.trunc(rawNow) : Date.now();
  const mergedOwnerId = safeOwnerId ?? rawLocalEnvelopeOwner ?? 'local';

  return {
    merged: {
      schemaVersion: LEARNING_HISTORY_SCHEMA_VERSION,
      ownerId: mergedOwnerId,
      events: compacted.events,
      archivedRollups: compacted.archivedRollups,
      unsyncedRollups: compacted.unsyncedRollups,
      pendingUploadIds,
      lastSyncedAtMs,
    },
    toUpload: retainedToUpload,
  };
}

/**
 * Serializes a learning history envelope into a portable versioned JSON export string.
 */
export function serializeLearningHistoryExport(
  envelope: LocalLearningHistoryEnvelope,
  nowMs = Date.now()
): string {
  const safeNow = Number.isFinite(nowMs) ? Math.trunc(nowMs) : Date.now();
  const payload: LearningHistoryExport = {
    schemaVersion: LEARNING_HISTORY_SCHEMA_VERSION,
    exportedAtMs: safeNow,
    events: dedupeAndSortEvents(envelope.events),
    archivedRollups: cloneArchivedRollupsRecord(envelope.archivedRollups),
  };
  return JSON.stringify(payload, null, 2);
}

/**
 * Parses and validates an exported JSON backup into a normalized `LocalLearningHistoryEnvelope`.
 * Returns `null` if the JSON is malformed, not an object, has an unsupported schema version,
 * or lacks a valid `events` array.
 */
export function parseLearningHistoryImport(raw: string): LocalLearningHistoryEnvelope | null {
  if (typeof raw !== 'string' || !raw.trim()) {
    return null;
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return null;
  }

  if (!isPlainObject(parsed)) {
    return null;
  }
  if (parsed.schemaVersion !== LEARNING_HISTORY_SCHEMA_VERSION) {
    return null;
  }
  if (!Array.isArray(parsed.events)) {
    return null;
  }
  if (parsed.archivedRollups !== undefined && !isPlainObject(parsed.archivedRollups)) {
    return null;
  }
  if (
    parsed.exportedAtMs !== undefined &&
    (typeof parsed.exportedAtMs !== 'number' || !Number.isFinite(parsed.exportedAtMs))
  ) {
    return null;
  }

  return normalizeLearningHistoryEnvelope(parsed, 'local');
}
