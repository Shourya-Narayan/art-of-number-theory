import {
  Activity,
  AlertCircle,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  Cloud,
  History,
  Save,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ALL_PROOF_ITEMS,
  findExactProofItem,
  findProofItemByContentId,
  resolveLegacyProofRef,
} from '../data/catalogIndex';
import { getContentId, type ContentId } from '../data/contentIdentity';
import type { ProofItemData, ProofSummary } from '../data/types';
import type {
  ConfidenceLevel,
  ItemLearningSummary,
  LearningEvent,
} from '../engine/learningHistory';
import {
  assessPrerequisiteReadiness,
  buildMasteryIndex,
  evaluateItemMastery,
} from '../engine/mastery';
import { getCatalogProofGraph } from '../engine/proofGraph';
import type { ProgressUpdateOptions } from '../hooks/useProofProgress';
import type { ProgressChanges, ProgressItem, ProofProgressDoc } from '../lib/firestoreProgress';
import {
  acknowledgeCloudProgressEntry,
  captureProgressHookSession,
  isProgressHookSessionSuperseded,
  readExistingUidProgressState,
  runSerializedProgressUpload,
  saveLocalProgressEntry,
  saveScopedProgressEntry,
  type StorageLike,
} from '../lib/localStudyStore';
import { toSafeItemKey, type ProgressStatus } from '../lib/studyValidation';
import {
  getMasteryDisplayMeta,
  getReadinessDisplayMeta,
  MASTERY_BADGE_TONE_CLASSES,
} from './proofNeighborhoodDisplay';

export interface ProgressNotesTabProps {
  activeItem: ProofItemData;
  uid: string | null;
  profileReady: boolean;
  incognito?: boolean;
  progressMap: Record<string, ProofProgressDoc>;
  onProgressUpdated: (doc: ProofProgressDoc, options?: ProgressUpdateOptions) => void;
  onSelectProofItem: (item: ProofSummary) => void;
  onRequestSignIn: () => void;
  learningSummaries?: Readonly<Record<ContentId, ItemLearningSummary>>;
  learningEvents?: readonly LearningEvent[];
  onRecordConfidence?: (confidence: ConfidenceLevel) => void;
}

export interface PersistProgressNoteActionParams {
  item: ProgressItem;
  changes: ProgressChanges;
  uid: string | null;
  profileReady: boolean;
  incognito: boolean;
  isOnline?: boolean;
  existingIncognitoMap?: Record<string, ProofProgressDoc>;
  onProgressUpdated: (doc: ProofProgressDoc, options?: ProgressUpdateOptions) => void;
  upsertCloud?: (
    uid: string,
    item: ProgressItem,
    changes: ProgressChanges
  ) => Promise<ProofProgressDoc>;
  storage?: StorageLike | null;
  nowMs?: number;
}

export interface PersistProgressNoteActionResult {
  doc: ProofProgressDoc;
  notice: string;
  error: string | null;
  cloudSynced: boolean;
  seq: number;
}

/**
 * Persists a single progress/note edit locally first (before any async network work) using `uid`
 * as owner even before `profileReady`, gates Firestore writes on `uid && profileReady`, and
 * guards cloud acknowledgements against stale responses using the local write sequence.
 */
export async function persistProgressNoteAction({
  item,
  changes,
  uid,
  profileReady,
  incognito,
  isOnline,
  existingIncognitoMap,
  onProgressUpdated,
  upsertCloud,
  storage,
  nowMs,
}: PersistProgressNoteActionParams): Promise<PersistProgressNoteActionResult> {
  if (incognito) {
    const ephemeral = saveLocalProgressEntry(item, changes, {
      existingMap: existingIncognitoMap,
      ownerId: 'incognito',
      nowMs,
      persist: false,
    });
    onProgressUpdated(ephemeral, { cloudConfirmed: false });
    return {
      doc: ephemeral,
      notice: 'Incognito · Not saved',
      error: null,
      cloudSynced: false,
      seq: 0,
    };
  }

  const trimmedUid = typeof uid === 'string' ? uid.trim() : '';
  const ownerId =
    trimmedUid && trimmedUid !== 'local' && trimmedUid !== 'incognito' ? trimmedUid : 'local';
  const hookSession = captureProgressHookSession();

  // Persist synchronously to owner-scoped durable storage before any asynchronous work
  const saved = saveScopedProgressEntry(item, changes, {
    ownerId,
    nowMs,
    storage,
    persist: true,
  });
  onProgressUpdated(saved.doc, { cloudConfirmed: false, writeSeq: saved.seq });
  const localResult: PersistProgressNoteActionResult = {
    doc: saved.doc,
    notice: !saved.persisted ? 'In memory only' : ownerId === 'local'
      ? 'Saved on this device' : 'Saved on this device · Will sync online',
    error: saved.persisted ? null : 'Device storage is unavailable. Copy this note before closing the page.',
    cloudSynced: false,
    seq: saved.seq,
  };
  const onlineNow = isOnline ?? (typeof navigator === 'undefined' ? true : navigator.onLine !== false);
  if (ownerId === 'local' || !profileReady || !onlineNow) return localResult;

  try {
    return await runSerializedProgressUpload(ownerId, saved.doc.itemKey, async () => {
      if (isProgressHookSessionSuperseded(hookSession)) {
        return localResult;
      }

      if (storage !== null) {
        const latestStored = readExistingUidProgressState(ownerId, storage);
        if (latestStored) {
          const latestSeq = latestStored.localSeqByKey[saved.doc.itemKey] ?? 0;
          if (latestSeq > saved.seq) {
            return {
              ...localResult,
              doc: latestStored.localDocs[saved.doc.itemKey] ?? saved.doc,
            };
          }
          if (
            latestSeq === saved.seq &&
            !latestStored.pendingKeys.includes(saved.doc.itemKey) &&
            latestStored.confirmedDocs[saved.doc.itemKey]
          ) {
            const resolvedDoc =
              latestStored.localDocs[saved.doc.itemKey] ?? latestStored.confirmedDocs[saved.doc.itemKey];
            if (!isProgressHookSessionSuperseded(hookSession)) {
              onProgressUpdated(resolvedDoc, { cloudConfirmed: true, expectedSeq: saved.seq });
            }
            return {
              doc: resolvedDoc,
              notice: 'Synced to cloud',
              error: null,
              cloudSynced: true,
              seq: saved.seq,
            };
          }
        }
      }

      const cloudUpsert = upsertCloud ?? (await import('../lib/studyStore')).upsertProofProgress;
      if (isProgressHookSessionSuperseded(hookSession)) {
        return localResult;
      }

      const committed = await cloudUpsert(ownerId, item, {
        status: saved.doc.status,
        bookmarked: saved.doc.bookmarked,
        note: saved.doc.note,
      });
      if (committed.ownerId !== ownerId || committed.itemKey !== saved.doc.itemKey) {
        if (!isProgressHookSessionSuperseded(hookSession)) {
          onProgressUpdated(saved.doc, {
            cloudConfirmed: false,
            cloudError: true,
            expectedSeq: saved.seq,
          });
        }
        return { ...localResult, error: 'The cloud response belongs to a different note.' };
      }

      if (isProgressHookSessionSuperseded(hookSession)) return localResult;
      const ack = acknowledgeCloudProgressEntry(ownerId, committed, saved.seq, storage, {
        fallbackState: saved.persisted ? undefined : saved.state,
      });
      if (!isProgressHookSessionSuperseded(hookSession)) {
        if (ack.acknowledged) {
          onProgressUpdated(ack.doc, { cloudConfirmed: true, expectedSeq: saved.seq });
        } else {
          // A newer local edit arrived while this request was in flight; confirm server snapshot safely without clobbering
          onProgressUpdated(committed, { cloudConfirmed: true, expectedSeq: saved.seq });
        }
      }
      if (ack.acknowledged) {
        return {
          doc: ack.doc,
          notice: 'Synced to cloud',
          error: null,
          cloudSynced: true,
          seq: saved.seq,
        };
      }

      return { ...localResult, doc: ack.latestLocalDoc ?? saved.doc };
    });
  } catch {
    const offlineFallback =
      isOnline === false ||
      (isOnline === undefined && typeof navigator !== 'undefined' && navigator.onLine === false);
    if (!offlineFallback && saved.persisted && !isProgressHookSessionSuperseded(hookSession)) {
      onProgressUpdated(saved.doc, {
        cloudConfirmed: false,
        cloudError: true,
        expectedSeq: saved.seq,
      });
    }
    if (offlineFallback || !saved.persisted) return localResult;
    return {
      ...localResult,
      error: 'Cloud sync failed. Your edit is saved on this device. Retry from Account settings.',
    };
  }
}

const CONFIDENCE_OPTIONS: ReadonlyArray<{
  level: ConfidenceLevel;
  label: string;
  activeClass: string;
}> = [
  {
    level: 1,
    label: 'Shaky',
    activeClass: 'bg-[var(--gold-soft)] border-[var(--gold)] text-[var(--gold)]',
  },
  {
    level: 2,
    label: 'Working',
    activeClass: 'bg-[var(--accent-soft)] border-[var(--accent)] text-[var(--accent)]',
  },
  {
    level: 3,
    label: 'Solid',
    activeClass: 'bg-[var(--green-soft)] border-[var(--green)] text-[var(--green)]',
  },
];

function formatDuration(totalSec: number): string {
  if (!Number.isFinite(totalSec) || totalSec <= 0) return '0s';
  const rounded = Math.round(totalSec);
  if (rounded < 60) return `${rounded}s`;
  if (rounded < 3600) {
    const mins = Math.min(59, Math.max(1, Math.round(rounded / 60)));
    return `${mins}m`;
  }
  const hours = Math.floor(rounded / 3600);
  const remMins = Math.round((rounded % 3600) / 60);
  return remMins > 0 && remMins < 60 ? `${hours}h ${remMins}m` : `${hours}h`;
}

function formatActivityDate(ms: number | null): string {
  if (ms === null || !Number.isFinite(ms)) return 'Never';
  const diffMs = Date.now() - ms;
  if (diffMs < 60_000) return 'Just now';
  if (diffMs < 3_600_000) return `${Math.floor(diffMs / 60_000)}m ago`;
  if (diffMs < 86_400_000) return `${Math.floor(diffMs / 3_600_000)}h ago`;
  if (diffMs < 7 * 86_400_000) return `${Math.floor(diffMs / 86_400_000)}d ago`;
  const date = new Date(ms);
  const sameYear = date.getFullYear() === new Date().getFullYear();
  return date.toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    ...(sameYear ? {} : { year: 'numeric' }),
  });
}

function getLearningEventLabel(ev: LearningEvent): string {
  if (ev.kind === 'study_time') return 'Continued studying';
  if (ev.kind === 'practice_attempt') {
    if (ev.outcome === 'solved_independent') return 'Solved independently';
    if (ev.outcome === 'solved_with_hints') return 'Solved with hints';
    if (ev.outcome === 'revealed_solution') return 'Revealed solution';
    if (ev.outcome === 'skipped') return 'Skipped practice';
    return 'Practice attempt';
  }
  if (ev.kind === 'quick_check') {
    if (ev.isRetry) return ev.correct ? 'Retry correct' : 'Retry missed';
    if (ev.correct === true) return 'Quick check correct';
    if (ev.correct === false) return 'Quick check missed';
    return 'Quick check';
  }
  if (ev.kind === 'self_rating') {
    if (ev.confidence === 3) return 'Confidence: Solid';
    if (ev.confidence === 2) return 'Confidence: Working';
    if (ev.confidence === 1) return 'Confidence: Shaky';
    return 'Confidence check-in';
  }
  return 'Studied';
}

function getLearningEventToneClass(ev: LearningEvent): string {
  if (
    (ev.kind === 'practice_attempt' && ev.outcome === 'solved_independent') ||
    (ev.kind === 'quick_check' && ev.correct === true) ||
    (ev.kind === 'self_rating' && ev.confidence === 3)
  ) {
    return 'text-[var(--green)]';
  }
  if (
    (ev.kind === 'practice_attempt' && ev.outcome === 'revealed_solution') ||
    (ev.kind === 'quick_check' && ev.correct === false)
  ) {
    return 'text-[var(--red)]';
  }
  if (
    (ev.kind === 'practice_attempt' && ev.outcome === 'solved_with_hints') ||
    (ev.kind === 'self_rating' && ev.confidence === 1)
  ) {
    return 'text-[var(--gold)]';
  }
  return 'text-[var(--accent)]';
}

export function ProgressNotesTab({
  activeItem,
  uid,
  profileReady,
  incognito = false,
  progressMap,
  onProgressUpdated,
  onSelectProofItem,
  onRequestSignIn,
  learningSummaries,
  learningEvents,
  onRecordConfidence,
}: ProgressNotesTabProps) {
  const itemKey = useMemo(
    () => toSafeItemKey(activeItem.chapter, activeItem.id),
    [activeItem.chapter, activeItem.id]
  );
  const existing = progressMap[itemKey];

  const [status, setStatus] = useState<ProgressStatus>(existing?.status ?? 'in_progress');
  const [bookmarked, setBookmarked] = useState<boolean>(existing?.bookmarked ?? false);
  const [note, setNote] = useState<string>(existing?.note ?? '');
  const [saving, setSaving] = useState<boolean>(false);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [bottomTab, setBottomTab] = useState<'library' | 'activity'>('library');

  const mountedRef = useRef(true);
  const activeItemKeyRef = useRef(itemKey);
  activeItemKeyRef.current = itemKey;
  const activeUidRef = useRef(uid);
  activeUidRef.current = uid;
  const prevItemKeyRef = useRef(itemKey);
  const prevSyncedSnapshotRef = useRef<{
    itemKey: string;
    status: ProgressStatus;
    bookmarked: boolean;
    note: string;
  }>({
    itemKey,
    status: existing?.status ?? 'in_progress',
    bookmarked: existing?.bookmarked ?? false,
    note: existing?.note ?? '',
  });
  const draftRef = useRef<{ status: ProgressStatus; bookmarked: boolean; note: string }>({
    status: existing?.status ?? 'in_progress',
    bookmarked: existing?.bookmarked ?? false,
    note: existing?.note ?? '',
  });
  const inFlightSavesRef = useRef(0);
  const actionTokenRef = useRef(0);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const currentContentId = useMemo(() => getContentId(activeItem), [activeItem]);
  const currentSummary = learningSummaries?.[currentContentId];
  const currentMastery = useMemo(
    () => evaluateItemMastery(activeItem, currentSummary, existing),
    [activeItem, currentSummary, existing]
  );
  const currentMasteryDisplay = getMasteryDisplayMeta(currentMastery);
  const hasAnyProgress = useMemo(
    () => Boolean(learningSummaries) || Object.keys(progressMap).length > 0,
    [learningSummaries, progressMap]
  );
  const catalogMasteryIndex = useMemo(
    () =>
      hasAnyProgress ? buildMasteryIndex(ALL_PROOF_ITEMS, learningSummaries, progressMap) : null,
    [hasAnyProgress, learningSummaries, progressMap]
  );
  const prereqReadiness = useMemo(() => {
    if (activeItem.chapter > 11 || !catalogMasteryIndex) {
      return null;
    }
    return assessPrerequisiteReadiness(activeItem, getCatalogProofGraph(), catalogMasteryIndex);
  }, [activeItem, catalogMasteryIndex]);
  const prereqReadinessDisplay = prereqReadiness ? getReadinessDisplayMeta(prereqReadiness) : null;

  const recentEvents = useMemo(() => {
    if (!learningEvents || learningEvents.length === 0) return [];
    return [...learningEvents]
      .sort(
        (left, right) =>
          right.occurredAtMs - left.occurredAtMs ||
          (right.eventId < left.eventId ? -1 : right.eventId > left.eventId ? 1 : 0)
      )
      .slice(0, 25);
  }, [learningEvents]);

  useEffect(() => {
    const nextStatus = existing?.status ?? 'in_progress';
    const nextBookmarked = existing?.bookmarked ?? false;
    const nextNote = existing?.note ?? '';
    const itemChanged = prevItemKeyRef.current !== itemKey;
    const prevSnap = prevSyncedSnapshotRef.current;
    const existingChanged =
      itemChanged ||
      prevSnap.status !== nextStatus ||
      prevSnap.bookmarked !== nextBookmarked ||
      prevSnap.note !== nextNote;

    prevItemKeyRef.current = itemKey;
    prevSyncedSnapshotRef.current = {
      itemKey,
      status: nextStatus,
      bookmarked: nextBookmarked,
      note: nextNote,
    };

    if (itemChanged) {
      actionTokenRef.current += 1;
      inFlightSavesRef.current = 0;
      draftRef.current = { status: nextStatus, bookmarked: nextBookmarked, note: nextNote };
      setStatus(nextStatus);
      setBookmarked(nextBookmarked);
      setNote(nextNote);
      setSaving(false);
      setSavedNotice(null);
      setErrorMsg(null);
      return;
    }

    const isDraftClean =
      draftRef.current.status === prevSnap.status &&
      draftRef.current.bookmarked === prevSnap.bookmarked &&
      draftRef.current.note === prevSnap.note;

    if (existingChanged && inFlightSavesRef.current === 0 && isDraftClean) {
      draftRef.current = { status: nextStatus, bookmarked: nextBookmarked, note: nextNote };
      setStatus(nextStatus);
      setBookmarked(nextBookmarked);
      setNote(nextNote);
    }
  }, [itemKey, existing?.status, existing?.bookmarked, existing?.note]);

  const savedEntries = useMemo(
    () => Object.values(progressMap).sort((a, b) => b.updatedAtMs - a.updatedAtMs),
    [progressMap]
  );
  const masteredCount = useMemo(
    () => savedEntries.filter((e) => e.status === 'mastered').length,
    [savedEntries]
  );
  const bookmarkedCount = useMemo(
    () => savedEntries.filter((e) => e.bookmarked).length,
    [savedEntries]
  );

  const persistCurrent = async (
    nextState?: Partial<{ status: ProgressStatus; bookmarked: boolean; note: string }>
  ) => {
    const mergedDraft = {
      status: nextState?.status ?? draftRef.current.status,
      bookmarked: nextState?.bookmarked ?? draftRef.current.bookmarked,
      note: nextState?.note ?? draftRef.current.note,
    };
    draftRef.current = mergedDraft;

    const itemMeta: ProgressItem = {
      chapter: activeItem.chapter,
      id: activeItem.id,
      badge: activeItem.badge,
      title: activeItem.title,
    };

    const requestKey = itemKey;
    const requestUid = uid;
    const requestToken = ++actionTokenRef.current;
    const isOnlineNow = typeof navigator === 'undefined' ? true : navigator.onLine !== false;
    const willAttemptCloud = Boolean(!incognito && uid && profileReady && isOnlineNow);

    setErrorMsg(null);
    setSavedNotice(null);
    if (willAttemptCloud) {
      inFlightSavesRef.current += 1;
      setSaving(true);
    }

    try {
      const result = await persistProgressNoteAction({
        item: itemMeta,
        changes: mergedDraft,
        uid,
        profileReady,
        incognito,
        isOnline: isOnlineNow,
        existingIncognitoMap: incognito ? progressMap : undefined,
        onProgressUpdated,
      });

      if (
        !mountedRef.current ||
        activeItemKeyRef.current !== requestKey ||
        activeUidRef.current !== requestUid
      ) {
        return;
      }
      if (actionTokenRef.current === requestToken) {
        setSavedNotice(result.notice);
        setErrorMsg(result.error);
      }
    } finally {
      if (willAttemptCloud) {
        inFlightSavesRef.current = Math.max(0, inFlightSavesRef.current - 1);
      }
      if (
        mountedRef.current &&
        activeItemKeyRef.current === requestKey &&
        activeUidRef.current === requestUid &&
        inFlightSavesRef.current === 0
      ) {
        setSaving(false);
      }
    }
  };

  return (
    <div className="flex flex-col h-full min-h-0 overflow-y-auto drawer-scroll gap-3 pb-2 select-text">
      {!uid && (
        <div className="rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] p-3 flex flex-col gap-2">
          <div className="flex items-center gap-2 text-xs font-bold text-[var(--ink)]">
            <Cloud size={15} className="text-[var(--accent)]" />
            <span>
              {incognito
                ? 'Incognito mode · Notes stay in memory only'
                : 'Saved on this device · Sign in to sync across devices'}
            </span>
          </div>
          <p className="text-xs text-[var(--muted)] leading-relaxed">
            {incognito
              ? 'Local storage and cloud sync are paused while Incognito is active.'
              : 'Your mastery status, bookmarks, and notes save locally right away and merge into your private Firestore library whenever you sign in.'}
          </p>
          {!incognito && (
            <button
              type="button"
              className="tool-btn active self-start h-8 px-3 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)]"
              onClick={onRequestSignIn}
            >
              Sign in with Google
            </button>
          )}
        </div>
      )}

      {/* Current Proof Controls */}
      <div className="rounded-xl border border-[var(--chip-border)] bg-[var(--chip-bg)] p-3 flex flex-col gap-2.5">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="text-[11px] font-semibold uppercase tracking-wide text-[var(--muted)]">
              Chapter {activeItem.chapter} · {activeItem.badge}
            </div>
            <div className="text-xs font-bold text-[var(--ink)] leading-snug">
              {activeItem.title}
            </div>
          </div>
          <button
            type="button"
            className={`tool-btn h-8 px-2.5 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)] ${bookmarked ? 'active' : ''}`}
            onClick={() => {
              const next = !draftRef.current.bookmarked;
              draftRef.current = { ...draftRef.current, bookmarked: next };
              setBookmarked(next);
              void persistCurrent({ bookmarked: next });
            }}
            disabled={saving}
            aria-pressed={bookmarked}
          >
            {bookmarked ? <BookmarkCheck size={14} /> : <Bookmark size={14} />}
            <span>{bookmarked ? 'Saved' : 'Bookmark'}</span>
          </button>
        </div>

        {/* Mastery Status Buttons */}
        <div className="grid grid-cols-3 gap-1.5">
          {(
            [
              { id: 'in_progress', label: 'Studying' },
              { id: 'bookmarked', label: 'Review Soon' },
              { id: 'mastered', label: 'Mastered' },
            ] as const
          ).map((opt) => (
            <button
              key={opt.id}
              disabled={saving}
              type="button"
              onClick={() => {
                draftRef.current = { ...draftRef.current, status: opt.id };
                setStatus(opt.id);
                void persistCurrent({ status: opt.id });
              }}
              className={`h-8 rounded-lg border text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)] ${
                status === opt.id
                  ? opt.id === 'mastered'
                    ? 'bg-[var(--green-soft)] border-[var(--green)] text-[var(--green)]'
                    : 'bg-[var(--accent-soft)] border-[var(--accent)] text-[var(--accent)]'
                  : 'border-[var(--chip-border)] bg-[var(--island-bg)] text-[var(--muted)] hover:text-[var(--ink)]'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {/* Computed Mastery & Prerequisite Readiness */}
        <div
          data-testid="notes-mastery-breakdown"
          className="rounded-lg border border-[var(--chip-border)] bg-[var(--island-bg)]/80 px-2.5 py-2 flex flex-col gap-1.5 overflow-hidden"
        >
          <div className="flex flex-wrap items-center justify-between gap-1.5">
            <span className="text-[11px] font-semibold text-[var(--ink)]">Mastery engine</span>
            <span
              className={`inline-flex items-center px-1.5 py-0.5 rounded border text-[10px] leading-none tabular-nums ${MASTERY_BADGE_TONE_CLASSES[currentMasteryDisplay.tone]}`}
            >
              {currentMasteryDisplay.label} · {currentMastery.score}%
            </span>
          </div>
          {currentMastery.reasons.length > 0 && (
            <div className="text-[11px] text-[var(--muted)] leading-snug break-words">
              {currentMastery.reasons[0]}
            </div>
          )}
          {prereqReadiness && prereqReadiness.weakestFirst.length > 0 && (
            <div className="pt-1 border-t border-[var(--island-border)] flex flex-col gap-1">
              <div className="flex items-center justify-between gap-1.5 flex-wrap">
                <span className="text-[10.5px] font-semibold text-[var(--muted)]">
                  Recommended prerequisite
                </span>
                {prereqReadinessDisplay && (
                  <span
                    className={`inline-flex items-center px-1.5 py-0.5 rounded border text-[9.5px] leading-none tabular-nums ${MASTERY_BADGE_TONE_CLASSES[prereqReadinessDisplay.tone]}`}
                  >
                    {prereqReadinessDisplay.label}
                  </span>
                )}
              </div>
              <div className="flex flex-wrap gap-1">
                {prereqReadiness.weakestFirst.slice(0, 3).map((diag) => (
                  <button
                    key={diag.contentId}
                    type="button"
                    onClick={() => onSelectProofItem(diag.item)}
                    title={`${diag.item.badge}: ${diag.item.title} (${diag.blockingReason})`}
                    className="px-2 py-0.5 rounded-md border border-[var(--chip-border)] bg-[var(--chip-bg)] hover:border-[var(--accent)] text-[10.5px] font-semibold text-[var(--ink)] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)]"
                  >
                    Ch.{diag.item.chapter} · {diag.item.badge}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Current Proof Activity Summary & Quick Confidence Check-in */}
        <div className="rounded-lg border border-[var(--chip-border)] bg-[var(--island-bg)]/80 px-2.5 py-2 flex flex-col gap-2 overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-1.5">
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--ink)]">
              <Activity size={12} className="text-[var(--accent)] shrink-0" />
              <span>Activity</span>
            </span>
            {currentSummary ? (
              <span
                className="text-[11px] text-[var(--muted)] tabular-nums"
                title={
                  currentSummary.lastActivityAtMs !== null
                    ? new Date(currentSummary.lastActivityAtMs).toLocaleString()
                    : undefined
                }
              >
                Last studied: {formatActivityDate(currentSummary.lastActivityAtMs)}
              </span>
            ) : (
              <span className="text-[11px] text-[var(--muted)]">No recorded activity yet</span>
            )}
          </div>

          {currentSummary && (
            <div className="grid grid-cols-2 gap-x-3 gap-y-1 text-[11px] pt-1 border-t border-[var(--island-border)]">
              <div className="flex items-center justify-between gap-1.5">
                <span className="text-[var(--muted)]">Visits</span>
                <span className="font-bold text-[var(--ink)] tabular-nums">
                  {currentSummary.visitCount}
                </span>
              </div>
              <div className="flex items-center justify-between gap-1.5">
                <span className="text-[var(--muted)]">Study time</span>
                <span className="font-bold text-[var(--ink)] tabular-nums">
                  {formatDuration(currentSummary.totalStudySec)}
                </span>
              </div>
              <div className="flex items-center justify-between gap-1.5">
                <span className="text-[var(--muted)]">Quick check</span>
                <span className="font-bold text-[var(--ink)] tabular-nums">
                  {currentSummary.quickCheckFirstCorrect}/{currentSummary.quickCheckFirstAttempts}
                </span>
              </div>
              <div className="flex items-center justify-between gap-1.5">
                <span className="text-[var(--muted)]">Independent solves</span>
                <span className="font-bold text-[var(--ink)] tabular-nums">
                  {currentSummary.independentSolves}
                </span>
              </div>
            </div>
          )}

          <div className="flex flex-col gap-1 pt-1 border-t border-[var(--island-border)]">
            <span className="text-[10.5px] font-semibold text-[var(--muted)]">
              Confidence check-in
            </span>
            <div className="grid grid-cols-3 gap-1.5">
              {CONFIDENCE_OPTIONS.map((opt) => {
                const isSelected = currentSummary?.latestConfidence === opt.level;
                return (
                  <button
                    key={opt.level}
                    type="button"
                    disabled={!onRecordConfidence}
                    aria-pressed={isSelected}
                    onClick={() => onRecordConfidence?.(opt.level)}
                    className={`h-7 rounded-md border text-[11px] font-semibold transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)] ${
                      isSelected
                        ? opt.activeClass
                        : 'border-[var(--chip-border)] bg-[var(--chip-bg)] text-[var(--muted)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Personal Note */}
        <div className="flex flex-col gap-1">
          <label htmlFor="studyNoteInput" className="text-[11px] font-semibold text-[var(--muted)]">
            Personal Proof Note / Key Trick ({note.length}/1500)
          </label>
          <textarea
            id="studyNoteInput"
            rows={4}
            maxLength={1500}
            value={note}
            onChange={(e) => {
              actionTokenRef.current += 1;
              const val = e.target.value;
              draftRef.current = { ...draftRef.current, note: val };
              setNote(val);
              setSavedNotice(null);
            }}
            placeholder="Jot down the crucial substitution, modular trick, or edge case to remember…"
            className="w-full resize-y rounded-lg border border-[var(--chip-border)] bg-[var(--island-bg)] px-2.5 py-2 text-xs text-[var(--ink)] placeholder:text-[var(--muted)] outline-none focus:border-[var(--accent)]"
          />
          <div className="flex items-center justify-between gap-2 pt-0.5">
            <span className="text-[11px] text-[var(--green)] font-semibold">
              {savedNotice ?? ''}
            </span>
            <button
              type="button"
              disabled={saving}
              onClick={() => void persistCurrent()}
              className="tool-btn active h-8 px-3 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)]"
            >
              <Save size={13} />
              <span>{saving ? 'Saving…' : 'Save Note'}</span>
            </button>
          </div>
        </div>
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="rounded-lg border border-[var(--red)] bg-[var(--chip-bg)] px-3 py-2 text-xs text-[var(--red)] flex items-start gap-2 overflow-hidden"
        >
          <AlertCircle size={14} className="shrink-0 mt-0.5" />
          <span className="min-w-0 flex-1 break-words leading-relaxed">{errorMsg}</span>
        </div>
      )}

      {/* Toggleable Tracked Library & Recent Activity Feed */}
      <div className="flex flex-col gap-2 pt-2 border-t border-[var(--island-border)]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div
            role="tablist"
            aria-label="Study history views"
            className="inline-flex items-center gap-1 rounded-lg border border-[var(--chip-border)] bg-[var(--chip-bg)] p-0.5"
          >
            <button
              type="button"
              role="tab"
              id="notesBottomTabLibrary"
              aria-selected={bottomTab === 'library'}
              aria-controls="notesBottomPanelLibrary"
              onClick={() => setBottomTab('library')}
              className={`px-2 py-1 rounded-md text-[11px] font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)] ${
                bottomTab === 'library'
                  ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                  : 'text-[var(--muted)] hover:text-[var(--ink)]'
              }`}
            >
              Tracked Library
            </button>
            <button
              type="button"
              role="tab"
              id="notesBottomTabActivity"
              aria-selected={bottomTab === 'activity'}
              aria-controls="notesBottomPanelActivity"
              onClick={() => setBottomTab('activity')}
              className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)] ${
                bottomTab === 'activity'
                  ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                  : 'text-[var(--muted)] hover:text-[var(--ink)]'
              }`}
            >
              <History size={11} className="shrink-0" />
              <span>Recent Activity</span>
            </button>
          </div>

          <span className="text-[11px] text-[var(--muted)] tabular-nums">
            {bottomTab === 'library'
              ? `${masteredCount} mastered · ${bookmarkedCount} bookmarked`
              : `${recentEvents.length} recent`}
          </span>
        </div>

        {bottomTab === 'library' ? (
          savedEntries.length === 0 ? (
            <p
              id="notesBottomPanelLibrary"
              role="tabpanel"
              aria-labelledby="notesBottomTabLibrary"
              className="text-xs text-[var(--muted)]"
            >
              Mark theorems as Mastered or save notes to build your personal revision queue.
            </p>
          ) : (
            <div
              id="notesBottomPanelLibrary"
              className="flex flex-col gap-1.5"
              role="tabpanel"
              aria-labelledby="notesBottomTabLibrary"
            >
              {savedEntries.slice(0, 12).map((entry) => (
                <button
                  key={entry.itemKey}
                  type="button"
                  onClick={() => {
                    const exact = findExactProofItem(entry.chapter, entry.itemId);
                    if (exact) {
                      onSelectProofItem(exact);
                      return;
                    }
                    const res = resolveLegacyProofRef(entry.itemId, entry.chapter);
                    if (res.status === 'resolved') {
                      onSelectProofItem(res.item);
                    }
                  }}
                  className="text-left rounded-lg border border-[var(--chip-border)] bg-[var(--chip-bg)] hover:border-[var(--accent)] px-2.5 py-2 flex items-center justify-between gap-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)]"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-[var(--ink)] truncate">
                      Ch.{entry.chapter} · {entry.badge}: {entry.title}
                    </div>
                    {entry.note && (
                      <div className="text-[11px] text-[var(--muted)] truncate">{entry.note}</div>
                    )}
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {entry.status === 'mastered' && (
                      <CheckCircle2 size={14} className="text-[var(--green)]" />
                    )}
                    {entry.bookmarked && <BookmarkCheck size={14} className="text-[var(--accent)]" />}
                  </div>
                </button>
              ))}
            </div>
          )
        ) : recentEvents.length === 0 ? (
          <p
            id="notesBottomPanelActivity"
            role="tabpanel"
            aria-labelledby="notesBottomTabActivity"
            className="text-xs text-[var(--muted)]"
          >
            No learning activity recorded yet. Study proofs, answer quick checks, or record confidence check-ins to see your timeline.
          </p>
        ) : (
          <div
            id="notesBottomPanelActivity"
            className="flex flex-col gap-1.5"
            role="tabpanel"
            aria-labelledby="notesBottomTabActivity"
          >
            {recentEvents.map((ev) => {
              const localFallback = ev.contentId.split('/')[1] || '';
              const legacyMatch = resolveLegacyProofRef(ev.contentId, ev.chapter);
              const targetItem =
                findProofItemByContentId(ev.contentId) ??
                (legacyMatch.status === 'resolved' ? legacyMatch.item : null);
              const label = getLearningEventLabel(ev);
              const toneClass = getLearningEventToneClass(ev);
              const chapterBadgeLabel = targetItem
                ? `Ch.${targetItem.chapter} · ${targetItem.badge}: ${targetItem.title}`
                : `Ch.${ev.chapter} · ${localFallback || ev.contentId}`;

              return (
                <button
                  key={ev.eventId}
                  type="button"
                  disabled={!targetItem}
                  onClick={() => {
                    if (targetItem) onSelectProofItem(targetItem);
                  }}
                  className="text-left rounded-lg border border-[var(--chip-border)] bg-[var(--chip-bg)] hover:border-[var(--accent)] disabled:opacity-60 disabled:cursor-not-allowed px-2.5 py-2 flex flex-col gap-0.5 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className={`text-xs font-semibold truncate ${toneClass}`}>{label}</span>
                    <span
                      className="text-[11px] text-[var(--muted)] tabular-nums shrink-0"
                      title={new Date(ev.occurredAtMs).toLocaleString()}
                    >
                      {ev.durationSec > 0
                        ? `${formatDuration(ev.durationSec)} · `
                        : ''}
                      {formatActivityDate(ev.occurredAtMs)}
                    </span>
                  </div>
                  <div className="text-[11px] text-[var(--muted)] truncate">
                    {chapterBadgeLabel}
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
