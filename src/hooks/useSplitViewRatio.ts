import { useCallback, useEffect, useRef, useState } from 'react';

export const MIN_SPLIT_RATIO = 0.35;
export const MAX_SPLIT_RATIO = 0.65;
export const DEFAULT_SPLIT_RATIO = 0.52;
export const SPLIT_RATIO_STORAGE_KEY = 'nt-split-ratio-v1';

export interface UseSplitViewRatioOptions {
  incognito?: boolean;
}

export interface UseSplitViewRatioResult {
  splitRatio: number;
  setSplitRatio: (next: number) => void;
  resetSplitRatio: () => void;
}

interface NormalSplitState {
  ratio: number;
  shouldPersist: boolean;
  hydrated: boolean;
}

export function clampSplitRatio(value: number): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    return DEFAULT_SPLIT_RATIO;
  }
  const clamped = Math.min(MAX_SPLIT_RATIO, Math.max(MIN_SPLIT_RATIO, value));
  return Math.round(clamped * 1000) / 1000;
}

function readStoredSplitRatio(): number {
  if (typeof window === 'undefined') return DEFAULT_SPLIT_RATIO;
  try {
    const storage = window.localStorage;
    if (!storage) return DEFAULT_SPLIT_RATIO;
    const raw = storage.getItem(SPLIT_RATIO_STORAGE_KEY);
    if (raw === null || raw.trim() === '') return DEFAULT_SPLIT_RATIO;
    return clampSplitRatio(Number(raw));
  } catch {
    return DEFAULT_SPLIT_RATIO;
  }
}

function writeStoredSplitRatio(ratio: number): void {
  if (typeof window === 'undefined') return;
  try {
    const storage = window.localStorage;
    if (!storage) return;
    storage.setItem(SPLIT_RATIO_STORAGE_KEY, String(clampSplitRatio(ratio)));
  } catch {
    // Ignore storage quota or privacy restrictions
  }
}

/**
 * Manages the persisted desktop split-view canvas fraction (`0.35..0.65`).
 * Skips all localStorage reads and writes while Incognito is active.
 */
export function useSplitViewRatio(
  options?: UseSplitViewRatioOptions
): UseSplitViewRatioResult {
  const incognito = Boolean(options?.incognito);

  const [prevIncognito, setPrevIncognito] = useState<boolean>(incognito);
  const [normalState, setNormalState] = useState<NormalSplitState>(() =>
    incognito
      ? { ratio: DEFAULT_SPLIT_RATIO, shouldPersist: false, hydrated: false }
      : { ratio: readStoredSplitRatio(), shouldPersist: false, hydrated: true }
  );
  const [privateRatio, setPrivateRatio] = useState<number>(() => normalState.ratio);

  const lastPersistedStateRef = useRef<NormalSplitState | null>(null);

  if (incognito !== prevIncognito) {
    setPrevIncognito(incognito);
    if (incognito) {
      setPrivateRatio(normalState.ratio);
    } else if (!normalState.hydrated) {
      setNormalState({
        ratio: readStoredSplitRatio(),
        shouldPersist: false,
        hydrated: true,
      });
    }
  }

  const incognitoRef = useRef<boolean>(incognito);
  incognitoRef.current = incognito;

  useEffect(() => {
    if (incognito) return;
    if (!normalState.shouldPersist) return;
    if (lastPersistedStateRef.current === normalState) return;
    writeStoredSplitRatio(normalState.ratio);
    lastPersistedStateRef.current = normalState;
  }, [incognito, normalState]);

  const setSplitRatio = useCallback((next: number) => {
    const clamped = clampSplitRatio(next);
    if (incognitoRef.current) {
      setPrivateRatio(clamped);
      return;
    }
    setNormalState((prev) =>
      prev.hydrated && prev.ratio === clamped
        ? prev
        : { ratio: clamped, shouldPersist: true, hydrated: true }
    );
  }, []);

  const resetSplitRatio = useCallback(() => {
    setSplitRatio(DEFAULT_SPLIT_RATIO);
  }, [setSplitRatio]);

  return {
    splitRatio: incognito ? privateRatio : normalState.ratio,
    setSplitRatio,
    resetSplitRatio,
  };
}
