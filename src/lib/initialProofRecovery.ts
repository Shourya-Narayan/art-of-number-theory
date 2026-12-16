import { DEFAULT_INITIAL_ITEM, resolveProofItem } from '../data/catalogIndex';
import type { LoadedProofResult, ProofPosition } from '../data/loadProof';
import type { ProofSummary } from '../data/types';
import { parseHash } from '../engine/math/routing';
import { isChunkLoadError, recoverFromChunkError } from './chunkRecovery';

export interface StartupProofTarget {
  entry: ProofSummary;
  position: ProofPosition;
  isDefault: boolean;
}

export interface InitialProofRecoveryDeps {
  loadPrimary: () => Promise<LoadedProofResult>;
  loadFallback: () => Promise<LoadedProofResult>;
  isChunkError?: (error: unknown) => boolean;
  recoverStaleShell?: () => Promise<boolean>;
  isOffline?: () => boolean;
  isStale?: () => boolean;
}

export type InitialProofRecoveryResult =
  | {
      status: 'ok';
      loaded: LoadedProofResult;
      recovered: false;
      notice: null;
    }
  | {
      status: 'recovered';
      loaded: LoadedProofResult;
      recovered: true;
      requestedItem: ProofSummary;
      notice: string;
    }
  | {
      status: 'stale';
    }
  | {
      status: 'error';
      error: Error;
      isChunkError: boolean;
      fallbackAttempted: boolean;
    };

const FALLBACK_UNAVAILABLE_ERRORS = new WeakSet<Error>();

/** Marks an error created after fallback recovery was unavailable or already default. */
export function markFallbackUnavailableError(error: Error): Error {
  FALLBACK_UNAVAILABLE_ERRORS.add(error);
  return error;
}

/** Returns true when startup recovery already determined DEFAULT_INITIAL_ITEM could not load. */
export function isFallbackUnavailableError(error: unknown): boolean {
  return error instanceof Error && FALLBACK_UNAVAILABLE_ERRORS.has(error);
}

function toError(error: unknown): Error {
  if (error instanceof Error) return error;
  if (typeof error === 'string' && error.trim()) return new Error(error);
  if (
    error &&
    typeof error === 'object' &&
    'message' in error &&
    typeof (error as { message?: unknown }).message === 'string'
  ) {
    return new Error(String((error as { message: string }).message));
  }
  return new Error('Failed to load proof.');
}

function isSameProofSummary(a: ProofSummary, b: ProofSummary): boolean {
  return a.chapter === b.chapter && a.id === b.id;
}

function defaultIsOffline(): boolean {
  return typeof navigator !== 'undefined' && navigator.onLine === false;
}

/** Resolves the startup target entry and position for a URL hash. */
export function resolveStartupTarget(hash: string): StartupProofTarget {
  const position = parseHash(hash);
  const entry = (position && resolveProofItem(position.chapter, position.id)) ?? DEFAULT_INITIAL_ITEM;
  return {
    entry,
    position: position ?? {},
    isDefault: isSameProofSummary(entry, DEFAULT_INITIAL_ITEM),
  };
}

/** Builds an honest notice explaining why startup fell back to DEFAULT_INITIAL_ITEM. */
export function formatInitialRecoveryNotice(
  requestedItem: ProofSummary,
  fallbackItem: ProofSummary,
  offline: boolean
): string {
  const targetLabel = `Ch. ${requestedItem.chapter} (${requestedItem.badge})`;
  const fallbackLabel = `Ch. ${fallbackItem.chapter} (${fallbackItem.badge})`;
  if (offline) {
    return `${targetLabel} is unavailable offline. Opened ${fallbackLabel} instead; downloaded chapters and the Atlas remain available.`;
  }
  return `Could not load ${targetLabel}. Opened ${fallbackLabel} instead.`;
}

/**
 * Loads the initial deep-linked proof with bounded offline/chunk fallback to DEFAULT_INITIAL_ITEM.
 * Unrelated errors remain visible, valid hashes resolve untouched, and stale requests never commit.
 */
export async function loadInitialProofWithRecovery(
  hash: string,
  deps: InitialProofRecoveryDeps
): Promise<InitialProofRecoveryResult> {
  const target = resolveStartupTarget(hash);
  const isChunkError = deps.isChunkError ?? isChunkLoadError;
  const recoverStaleShell = deps.recoverStaleShell ?? (() => recoverFromChunkError(false));
  const isOffline = deps.isOffline ?? defaultIsOffline;
  const isStale = deps.isStale ?? (() => false);

  try {
    const loaded = await deps.loadPrimary();
    if (isStale()) return { status: 'stale' };
    return { status: 'ok', loaded, recovered: false, notice: null };
  } catch (primaryErr) {
    if (isStale()) return { status: 'stale' };
    const normalizedPrimary = toError(primaryErr);
    if (!isChunkError(primaryErr)) {
      return {
        status: 'error',
        error: normalizedPrimary,
        isChunkError: false,
        fallbackAttempted: false,
      };
    }

    if (target.isDefault) {
      await recoverStaleShell().catch(() => false);
      if (isStale()) return { status: 'stale' };
      return {
        status: 'error',
        error: markFallbackUnavailableError(normalizedPrimary),
        isChunkError: true,
        fallbackAttempted: false,
      };
    }

    try {
      const fallbackLoaded = await deps.loadFallback();
      if (isStale()) return { status: 'stale' };
      return {
        status: 'recovered',
        loaded: fallbackLoaded,
        recovered: true,
        requestedItem: target.entry,
        notice: formatInitialRecoveryNotice(target.entry, fallbackLoaded.item, isOffline()),
      };
    } catch (fallbackErr) {
      if (isStale()) return { status: 'stale' };
      const normalizedFallback = toError(fallbackErr);
      const fallbackIsChunk = isChunkError(fallbackErr);
      if (fallbackIsChunk) {
        await recoverStaleShell().catch(() => false);
        if (isStale()) return { status: 'stale' };
        markFallbackUnavailableError(normalizedFallback);
      }
      return {
        status: 'error',
        error: normalizedFallback,
        isChunkError: fallbackIsChunk,
        fallbackAttempted: true,
      };
    }
  }
}
