import { useCallback, useEffect, useState } from 'react';
import {
  computeProgressMergePlan,
  loadLocalProgress,
  saveLocalProgressMap,
} from '../lib/localStudyStore';
import type { ProofProgressDoc } from '../lib/studyStore';

interface UseProofProgressOptions {
  userUid: string | undefined;
  profileReady: boolean;
  profileError: boolean;
  retryProfile: () => void;
  incognito: boolean;
  showToast: (msg: string) => void;
}

export interface UseProofProgressResult {
  progressMap: Record<string, ProofProgressDoc>;
  progressState: 'loading' | 'ready' | 'error';
  retryProgress: () => void;
  handleProgressUpdated: (doc: ProofProgressDoc) => void;
}

/**
 * Manages local-first proof progress, bookmarks, and personal study notes.
 * - Guest: persisted in localStorage.
 * - Incognito: strictly in-memory, cleared when entering/exiting Incognito.
 * - Signed-in: hydrates owner-scoped Firestore docs and merges newer local edits upward.
 */
export function useProofProgress({
  userUid,
  profileReady,
  profileError,
  retryProfile,
  incognito,
  showToast,
}: UseProofProgressOptions): UseProofProgressResult {
  const [localProgress, setLocalProgress] = useState<Record<string, ProofProgressDoc>>(() =>
    loadLocalProgress()
  );
  const [incognitoProgress, setIncognitoProgress] = useState<Record<string, ProofProgressDoc>>({});
  const [cloudProgress, setCloudProgress] = useState<{
    uid: string;
    docs: Record<string, ProofProgressDoc>;
    error?: boolean;
  } | null>(null);
  const [attempt, setAttempt] = useState(0);

  const progressUid = profileReady ? userUid : undefined;
  const ownProgress = cloudProgress && cloudProgress.uid === progressUid ? cloudProgress : null;

  // Isolate Incognito progress strictly in memory and refresh local cache when leaving Incognito
  useEffect(() => {
    if (incognito) {
      setIncognitoProgress({});
    } else {
      setLocalProgress(loadLocalProgress());
    }
  }, [incognito]);

  // Hydrate Firestore progress on sign-in and merge newer local edits into cloud
  useEffect(() => {
    setCloudProgress(null);
    if (!progressUid) return;
    let cancelled = false;
    (async () => {
      try {
        const { loadAllProgress, upsertProofProgress } = await import('../lib/studyStore');
        const cloudDocs = await loadAllProgress(progressUid);
        if (cancelled) return;

        const localDocs = loadLocalProgress();
        const plan = computeProgressMergePlan(localDocs, cloudDocs);
        const mergedDocs: Record<string, ProofProgressDoc> = { ...plan.merged };
        let uploadedCount = 0;

        for (const doc of plan.toUpload.slice(0, 25)) {
          if (cancelled) return;
          try {
            const committed = await upsertProofProgress(
              progressUid,
              {
                chapter: doc.chapter,
                id: doc.itemId,
                badge: doc.badge,
                title: doc.title,
              },
              {
                status: doc.status,
                bookmarked: doc.bookmarked,
                note: doc.note,
              }
            );
            mergedDocs[committed.itemKey] = committed;
            uploadedCount += 1;
          } catch {
            // Retain merged local doc so a future sync pass can retry
          }
        }

        if (cancelled) return;
        saveLocalProgressMap(mergedDocs);
        setLocalProgress(mergedDocs);
        setCloudProgress({ uid: progressUid, docs: mergedDocs });
        if (uploadedCount > 0) {
          showToast(
            `Synced ${uploadedCount} local ${uploadedCount === 1 ? 'note' : 'notes'} to cloud`
          );
        }
      } catch {
        if (!cancelled) {
          setCloudProgress({ uid: progressUid, docs: loadLocalProgress(), error: true });
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [progressUid, attempt, showToast]);

  const progressMap = userUid
    ? (ownProgress?.docs ?? localProgress)
    : incognito
      ? incognitoProgress
      : localProgress;

  const progressState: 'loading' | 'ready' | 'error' = userUid
    ? profileError || ownProgress?.error
      ? 'error'
      : ownProgress
        ? 'ready'
        : 'loading'
    : 'ready';

  const retryProgress = useCallback(() => {
    if (profileError || !profileReady) {
      retryProfile();
    } else {
      setAttempt((count) => count + 1);
    }
  }, [profileError, profileReady, retryProfile]);

  const handleProgressUpdated = useCallback(
    (doc: ProofProgressDoc) => {
      if (incognito) {
        setIncognitoProgress((prev) => ({ ...prev, [doc.itemKey]: doc }));
        return;
      }
      setLocalProgress((prev) => ({ ...prev, [doc.itemKey]: doc }));
      if (userUid) {
        setCloudProgress((prev) =>
          prev?.uid === userUid
            ? { ...prev, docs: { ...prev.docs, [doc.itemKey]: doc } }
            : prev
        );
      }
    },
    [incognito, userUid]
  );

  return {
    progressMap,
    progressState,
    retryProgress,
    handleProgressUpdated,
  };
}
