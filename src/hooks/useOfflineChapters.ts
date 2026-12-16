import { useCallback, useEffect, useRef, useState } from 'react';
import {
  clearOfflineChapterDownloads,
  createEmptyOfflineChapterManifest,
  downloadChapterOffline,
  downloadChaptersOffline,
  OFFLINE_CHAPTER_NUMBERS,
  OFFLINE_CHAPTERS_CHANGED,
  OFFLINE_CHAPTERS_STORAGE_KEY,
  reconcileOfflineChapterManifest,
  type OfflineChapterEntry,
  type OfflineChapterManifest,
  type OfflineDownloadBatchProgress,
  type OfflineReconcileResult,
} from '../lib/offlineChapters';
import type { StorageLike } from '../lib/localStudyStore';

export interface OfflineChapterError {
  kind: 'download_failed' | 'partial_batch' | 'unsupported' | 'cache_unverified' | 'validation_failed' | 'clear_failed';
  message: string;
  failedChapters: number[];
  chapter?: number;
}

interface Snapshot {
  manifest: OfflineChapterManifest;
  verifiedChapters: Readonly<Record<number, OfflineChapterEntry>>;
  verifiedCount: number;
  isChecking: boolean;
  hasValidated: boolean;
  cacheSupported: boolean | null;
  error: OfflineChapterError | null;
}

type Batch = Awaited<ReturnType<typeof downloadChaptersOffline>>;
type Check = Pick<OfflineReconcileResult, 'manifest' | 'supported' | 'error'>;

interface Options {
  enabled?: boolean;
  storage?: StorageLike | null;
  reconcile?: (deps: { storage?: StorageLike | null }) => Promise<Check>;
  downloadChapter?: typeof downloadChapterOffline;
  downloadChapters?: typeof downloadChaptersOffline;
  clearDownloads?: typeof clearOfflineChapterDownloads;
}

export interface UseOfflineChaptersResult extends Snapshot {
  downloadingChapter: number | null;
  batchProgress: OfflineDownloadBatchProgress | null;
  isClearing: boolean;
  notice: string | null;
  isChapterReady(chapter: number): boolean;
  validate(options?: { showChecking?: boolean }): Promise<void>;
  downloadChapter(chapter: number): Promise<boolean>;
  downloadChapters(chapters?: readonly number[]): Promise<Batch | null>;
  stopBatch?(): void;
  clearDownloads(): Promise<void>;
  retry(): Promise<void>;
}

function initial(enabled: boolean): Snapshot {
  return {
    manifest: createEmptyOfflineChapterManifest(), verifiedChapters: {}, verifiedCount: 0,
    isChecking: enabled, hasValidated: false, cacheSupported: null, error: null,
  };
}

function verified(manifest: OfflineChapterManifest, chapter: number) {
  const entry = manifest.chapters[chapter];
  return Boolean(entry?.swCacheVerified && manifest.packVersion && entry.packVersion === manifest.packVersion);
}

function checked(
  manifest: OfflineChapterManifest,
  error: OfflineChapterError | null,
  supported: boolean | null,
): Snapshot {
  const verifiedChapters: Record<number, OfflineChapterEntry> = {};
  if (supported) {
    for (const ch of OFFLINE_CHAPTER_NUMBERS) {
      if (verified(manifest, ch)) verifiedChapters[ch] = manifest.chapters[ch];
    }
  }
  return {
    manifest, verifiedChapters, verifiedCount: Object.keys(verifiedChapters).length,
    isChecking: false, hasValidated: true, cacheSupported: supported, error,
  };
}

function detail(error: unknown) {
  return error instanceof Error ? error.message : 'Please check your connection and retry.';
}

/** The Atlas and Settings start with no trusted entries. Only the active build can verify a pack. */
export function useOfflineChapters(options: Options = {}): UseOfflineChaptersResult {
  const { enabled = true } = options;
  const latest = useRef(options);
  latest.current = options;
  const [snapshot, setSnapshot] = useState(() => initial(enabled));
  const current = useRef(snapshot);
  const [downloadingChapter, setDownloadingChapter] = useState<number | null>(null);
  const [batchProgress, setBatchProgress] = useState<OfflineDownloadBatchProgress | null>(null);
  const [isClearing, setIsClearing] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const revision = useRef(0);
  const mutating = useRef(false);
  const needsValidation = useRef(false);
  const batch = useRef<{ stopped: boolean } | null>(null);

  const publish = useCallback((next: Snapshot) => {
    // At most twelve small entries. Repeated focus/visibility events often give the same answer.
    if (JSON.stringify(current.current) === JSON.stringify(next)) return;
    current.current = next;
    setSnapshot(next);
  }, []);

  const validate = useCallback(async (opts?: { showChecking?: boolean }) => {
    if (latest.current.enabled === false) return;
    if (mutating.current) {
      needsValidation.current = true;
      return;
    }
    const id = ++revision.current;
    if (opts?.showChecking) publish(initial(true));
    const { reconcile = reconcileOfflineChapterManifest, storage } = latest.current;
    try {
      const { manifest, supported, error } = await reconcile({ storage });
      if (revision.current !== id) return;
      let issue = current.current.error;
      if (!supported) {
        issue = { kind: 'unsupported', failedChapters: [], message: error || 'Offline storage is unavailable.' };
      } else if (issue?.kind !== 'clear_failed' && !issue?.failedChapters.some((ch) => !verified(manifest, ch))) {
        issue = null;
      }
      if (!supported || current.current.verifiedCount > Object.keys(manifest.chapters).length) setNotice(null);
      publish(checked(manifest, issue, supported));
    } catch (error) {
      if (revision.current !== id) return;
      setNotice(null);
      publish(checked(createEmptyOfflineChapterManifest(), {
        kind: 'validation_failed', failedChapters: [], message: 'Could not verify downloads. ' + detail(error),
      }, null));
    }
  }, [publish]);

  useEffect(() => {
    mutating.current = false;
    needsValidation.current = false;
    setNotice(null);
    setDownloadingChapter(null);
    setIsClearing(false);
    setBatchProgress(null);
    if (!enabled) {
      publish(initial(false));
      return;
    }
    void validate({ showChecking: true });
    const check = () => { void validate(); };
    const onVisible = () => { if (document.visibilityState === 'visible') check(); };
    const onStorage = (event: StorageEvent) => {
      if (event.key == null || event.key === OFFLINE_CHAPTERS_STORAGE_KEY) check();
    };
    window.addEventListener('focus', check);
    window.addEventListener('storage', onStorage);
    window.addEventListener(OFFLINE_CHAPTERS_CHANGED, check);
    document.addEventListener('visibilitychange', onVisible);
    navigator.serviceWorker?.addEventListener('controllerchange', check);
    return () => {
      revision.current++;
      window.removeEventListener('focus', check);
      window.removeEventListener('storage', onStorage);
      window.removeEventListener(OFFLINE_CHAPTERS_CHANGED, check);
      document.removeEventListener('visibilitychange', onVisible);
      navigator.serviceWorker?.removeEventListener('controllerchange', check);
    };
  }, [enabled, validate, publish]);

  function start() {
    if (batch.current) batch.current.stopped = true;
    mutating.current = true;
    setNotice(null);
    setDownloadingChapter(null);
    setBatchProgress(null);
    setIsClearing(false);
    return ++revision.current;
  }

  function finish(id: number) {
    if (id !== revision.current) return;
    mutating.current = false;
    setDownloadingChapter(null);
    setBatchProgress(null);
    setIsClearing(false);
    batch.current = null;
    if (needsValidation.current) {
      needsValidation.current = false;
      void validate();
    }
  }

  async function downloadChapter(chapter: number) {
    const id = start();
    setDownloadingChapter(chapter);
    const { downloadChapter: download = downloadChapterOffline, storage } = latest.current;
    try {
      const manifest = await download(chapter, { storage });
      if (id !== revision.current) return false;
      if (!verified(manifest, chapter)) {
        const supported = current.current.cacheSupported;
        const chapters = manifest.packVersion === current.current.manifest.packVersion
          ? { ...current.current.verifiedChapters } : {};
        delete chapters[chapter];
        publish(checked({ ...manifest, chapters }, {
          kind: supported === false ? 'unsupported' : 'cache_unverified',
          failedChapters: [chapter], chapter,
          message: supported === false ? 'Offline storage is unsupported.' :
            'The Service Worker cache could not be verified. Please retry.',
        }, supported));
        return false;
      }
      // A single download only rechecks the requested chapter. Do not promote
      // an unrelated stored flag that was never verified in this UI session.
      const previous = current.current;
      const chapters = previous.manifest.packVersion === manifest.packVersion
        ? { ...previous.verifiedChapters } : {};
      chapters[chapter] = manifest.chapters[chapter];
      publish(checked({ ...manifest, chapters }, null, true));
      setNotice(`Chapter ${chapter} ready offline`);
      return true;
    } catch (err) {
      if (id !== revision.current) return false;
      const { manifest, cacheSupported } = current.current;
      const chapters = { ...current.current.verifiedChapters };
      delete chapters[chapter];
      publish(checked({ ...manifest, chapters }, {
        kind: 'download_failed', chapter, failedChapters: [chapter],
        message: `Could not download Chapter ${chapter}. ${detail(err)}`,
      }, cacheSupported));
      return false;
    } finally {
      finish(id);
    }
  }

  async function downloadChapters(chapters: readonly number[] = OFFLINE_CHAPTER_NUMBERS) {
    const targets = OFFLINE_CHAPTER_NUMBERS.filter((ch) => chapters.includes(ch));
    if (!targets.length) return null;
    const id = start();
    const { downloadChapters: download = downloadChaptersOffline, storage } = latest.current;
    // Closing Settings detaches the UI only. Explicit cancellation or cache
    // clear stops the batch after the current chapter has settled.
    const request = { stopped: false };
    batch.current = request;
    setBatchProgress({ completedChapters: 0, totalChapters: targets.length, currentChapter: targets[0], failedChapters: [] });
    try {
      const result = await download(targets, {
        storage,
        onProgress: (p) => { if (id === revision.current) setBatchProgress(p); },
        isCancelled: () => request.stopped,
      });
      if (id !== revision.current) return null;
      if (request.stopped) {
        needsValidation.current = true;
        setNotice(`Stopped after ${result.completedChapters} verified chapters.`);
        return result;
      }
      const failed = targets.filter((ch) => result.failedChapters.includes(ch) || !verified(result.manifest, ch));
      const count = targets.length - failed.length;
      const kept = current.current.manifest.packVersion === result.manifest.packVersion
        ? { ...current.current.verifiedChapters } : {};
      for (const ch of targets) {
        if (failed.includes(ch)) delete kept[ch];
        else kept[ch] = result.manifest.chapters[ch];
      }
      publish(checked({ ...result.manifest, chapters: kept }, failed.length ? {
        kind: 'partial_batch', failedChapters: failed,
        message: `Verified ${count}/${targets.length} chapters. Retry ${failed.map((ch) => 'Ch. ' + ch).join(', ')}.`,
      } : null, count ? true : current.current.cacheSupported));
      if (!failed.length) setNotice(`Verified ${count} ${count === 1 ? 'chapter' : 'chapters'} for offline study.`);
      return { manifest: result.manifest, failedChapters: failed, completedChapters: count };
    } catch (error) {
      if (id === revision.current) {
        publish(checked(createEmptyOfflineChapterManifest(), {
          kind: 'partial_batch', failedChapters: targets, message: detail(error),
        }, current.current.cacheSupported));
      }
      return null;
    } finally {
      finish(id);
    }
  }

  async function clearDownloads() {
    const id = start();
    setIsClearing(true);
    const { clearDownloads: clear = clearOfflineChapterDownloads, storage } = latest.current;
    try {
      await clear({ storage });
      if (id !== revision.current) return;
      publish(checked(createEmptyOfflineChapterManifest(), null, current.current.cacheSupported));
      setNotice('Offline downloads cleared');
    } catch (error) {
      if (id === revision.current) {
        needsValidation.current = true;
        publish({ ...current.current, isChecking: false,
          error: { kind: 'clear_failed', failedChapters: [], message: 'Could not clear downloads. ' + detail(error) } });
      }
    } finally {
      finish(id);
    }
  }

  async function retry() {
    const error = current.current.error;
    if (error?.kind === 'clear_failed') await clearDownloads();
    else if (error?.chapter) await downloadChapter(error.chapter);
    else if (error?.failedChapters.length) await downloadChapters(error.failedChapters);
    else await validate({ showChecking: true });
  }

  return {
    ...snapshot, downloadingChapter, batchProgress, isClearing, notice, validate,
    isChapterReady: (chapter) => Boolean(snapshot.verifiedChapters[chapter]),
    stopBatch: () => {
      if (batch.current) {
        batch.current.stopped = true;
        setNotice('Stopping after this chapter…');
      }
    },
    downloadChapter, downloadChapters, clearDownloads, retry,
  };
}
