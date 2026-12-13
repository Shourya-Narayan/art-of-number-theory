import {
  AlertCircle,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  Cloud,
  Save,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { resolveProofItem } from '../data/catalogIndex';
import type { ProofItemData, ProofSummary } from '../data/types';
import { saveLocalProgressEntry } from '../lib/localStudyStore';
import {
  toSafeItemKey,
  upsertProofProgress,
  type ProgressStatus,
  type ProofProgressDoc,
} from '../lib/studyStore';

interface ProgressNotesTabProps {
  activeItem: ProofItemData;
  uid: string | null;
  profileReady: boolean;
  incognito?: boolean;
  progressMap: Record<string, ProofProgressDoc>;
  onProgressUpdated: (doc: ProofProgressDoc) => void;
  onSelectProofItem: (item: ProofSummary) => void;
  onRequestSignIn: () => void;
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

  useEffect(() => {
    setStatus(existing?.status ?? 'in_progress');
    setBookmarked(existing?.bookmarked ?? false);
    setNote(existing?.note ?? '');
    setSavedNotice(null);
    setErrorMsg(null);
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
    const target = { ...nextState };
    if (!nextState || note !== (existing?.note ?? '')) target.note = note;
    const itemMeta = {
      chapter: activeItem.chapter,
      id: activeItem.id,
      badge: activeItem.badge,
      title: activeItem.title,
    };

    setErrorMsg(null);
    setSavedNotice(null);

    // Incognito: keep changes strictly in memory without writing to device storage or Firestore
    if (incognito) {
      const ephemeral = saveLocalProgressEntry(itemMeta, target, {
        existingMap: progressMap,
        ownerId: 'incognito',
        persist: false,
      });
      onProgressUpdated(ephemeral);
      setSavedNotice('Incognito · Not saved');
      return;
    }

    // Guest / signed-out / offline before profile bootstrap: save immediately on device
    if (!uid || !profileReady) {
      const localDoc = saveLocalProgressEntry(itemMeta, target, {
        existingMap: progressMap,
        ownerId: 'local',
        persist: true,
      });
      onProgressUpdated(localDoc);
      setSavedNotice('Saved on this device');
      return;
    }

    setSaving(true);
    try {
      const updated = await upsertProofProgress(uid, itemMeta, target);
      saveLocalProgressEntry(itemMeta, {
        status: updated.status,
        bookmarked: updated.bookmarked,
        note: updated.note,
      }, {
        existingMap: progressMap,
        ownerId: uid,
        nowMs: updated.updatedAtMs,
        persist: true,
      });
      onProgressUpdated(updated);
      setSavedNotice('Synced to cloud');
    } catch (err) {
      // Fall back to on-device save if offline so learner notes are never lost
      const fallback = saveLocalProgressEntry(itemMeta, target, {
        existingMap: progressMap,
        ownerId: uid,
        persist: true,
      });
      onProgressUpdated(fallback);
      const isOffline = typeof navigator !== 'undefined' && !navigator.onLine;
      if (isOffline) {
        setSavedNotice('Saved on this device · Will sync online');
      } else {
        setSavedNotice('Saved on this device');
        setErrorMsg(err instanceof Error ? err.message : 'Unable to sync to cloud.');
      }
    } finally {
      setSaving(false);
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
              className="tool-btn active self-start h-8 px-3"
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
            className={`tool-btn h-8 px-2.5 shrink-0 ${bookmarked ? 'active' : ''}`}
            onClick={() => {
              const next = !bookmarked;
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
                setStatus(opt.id);
                void persistCurrent({ status: opt.id });
              }}
              className={`h-8 rounded-lg border text-xs font-semibold transition-colors ${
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
              setNote(e.target.value);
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
              className="tool-btn active h-8 px-3"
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

      {/* Summary & Saved Items List */}
      <div className="flex flex-col gap-2 pt-2 border-t border-[var(--island-border)]">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-[var(--ink)]">Tracked Library</span>
          <span className="text-[11px] text-[var(--muted)] tabular-nums">
            {masteredCount} mastered · {bookmarkedCount} bookmarked
          </span>
        </div>

        {savedEntries.length === 0 ? (
          <p className="text-xs text-[var(--muted)]">
            Mark theorems as Mastered or save notes to build your personal revision queue.
          </p>
        ) : (
          <div className="flex flex-col gap-1.5">
            {savedEntries.slice(0, 12).map((entry) => (
              <button
                key={entry.itemKey}
                type="button"
                onClick={() => {
                  const found = resolveProofItem(entry.chapter, entry.itemId);
                  if (found) onSelectProofItem(found);
                }}
                className="text-left rounded-lg border border-[var(--chip-border)] bg-[var(--chip-bg)] hover:border-[var(--accent)] px-2.5 py-2 flex items-center justify-between gap-2 transition-colors"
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
        )}
      </div>
    </div>
  );
}
