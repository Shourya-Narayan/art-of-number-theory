import type { InkColor, ScribbleStroke } from '../types/proof';
import type { ProofProgressDoc, ProgressChanges, ProgressItem } from './firestoreProgress';
import { sanitizeProgressPayload, toSafeItemKey } from './studyValidation';

export const LOCAL_PROGRESS_STORAGE_KEY = 'aont:local-progress:v1';
export const LOCAL_INK_STORAGE_KEY = 'aont:proof-ink:v1';

export const MAX_INK_PROOFS = 40;
export const MAX_STROKES_PER_PROOF = 80;
export const MAX_POINTS_PER_STROKE = 400;

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

export interface NormalizedScribbleStroke {
  tool: 'highlight' | 'pen';
  color: InkColor;
  points: Array<[number, number]>;
}

export interface SavedProofInk {
  updatedAtMs: number;
  strokes: NormalizedScribbleStroke[];
}

const VALID_INK_COLORS = new Set<InkColor>(['gold', 'blue', 'red', 'green']);

function getBrowserStorage(override?: StorageLike | null): StorageLike | null {
  if (override !== undefined) return override;
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

function finiteTimestamp(value: unknown, fallback: number): number {
  return typeof value === 'number' && Number.isFinite(value) && value > 0
    ? Math.trunc(value)
    : fallback;
}

function round4(n: number): number {
  return Math.round(n * 10000) / 10000;
}

function clampUnit(n: number): number {
  if (!Number.isFinite(n)) return 0;
  return Math.max(0, Math.min(1, n));
}

function downsamplePoints(
  points: Array<{ x: number; y: number }>,
  maxPoints: number
): Array<{ x: number; y: number }> {
  if (points.length <= maxPoints) return points;
  const result: Array<{ x: number; y: number }> = [];
  const step = (points.length - 1) / (maxPoints - 1);
  for (let i = 0; i < maxPoints - 1; i++) {
    result.push(points[Math.round(i * step)]);
  }
  result.push(points[points.length - 1]);
  return result;
}

function sanitizeStoredProgressDoc(raw: unknown): ProofProgressDoc | null {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as Record<string, unknown>;
  const chapterNum = Number(obj.chapter);
  if (!Number.isFinite(chapterNum)) return null;
  const itemId = typeof obj.itemId === 'string' ? obj.itemId : '';
  if (!itemId.trim()) return null;

  const clean = sanitizeProgressPayload({
    ownerId: typeof obj.ownerId === 'string' && obj.ownerId.trim() ? obj.ownerId : 'local',
    chapter: chapterNum,
    itemId,
    badge: typeof obj.badge === 'string' ? obj.badge : 'Item',
    title: typeof obj.title === 'string' ? obj.title : 'Untitled Proof',
    status: obj.status as ProofProgressDoc['status'],
    bookmarked: Boolean(obj.bookmarked),
    note: typeof obj.note === 'string' ? obj.note : '',
  });

  const now = Date.now();
  const createdAtMs = finiteTimestamp(obj.createdAtMs, now);
  const updatedAtMs = Math.max(createdAtMs, finiteTimestamp(obj.updatedAtMs, createdAtMs));
  const itemKey = toSafeItemKey(clean.chapter, clean.itemId);

  return {
    itemKey,
    ...clean,
    createdAtMs,
    updatedAtMs,
  };
}

/**
 * Loads sanitized on-device study progress records. Returns an empty map on corrupt/missing storage.
 */
export function loadLocalProgress(storage?: StorageLike | null): Record<string, ProofProgressDoc> {
  const result: Record<string, ProofProgressDoc> = Object.create(null);
  const store = getBrowserStorage(storage);
  if (!store) return result;

  try {
    const raw = store.getItem(LOCAL_PROGRESS_STORAGE_KEY);
    if (!raw) return result;
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return result;

    for (const value of Object.values(parsed as Record<string, unknown>)) {
      const clean = sanitizeStoredProgressDoc(value);
      if (clean) {
        result[clean.itemKey] = clean;
      }
    }
  } catch {
    return Object.create(null);
  }
  return result;
}

/**
 * Persists a full progress map to browser storage (used as local mirror for offline continuity).
 */
export function saveLocalProgressMap(
  docs: Record<string, ProofProgressDoc>,
  storage?: StorageLike | null
): void {
  const store = getBrowserStorage(storage);
  if (!store) return;
  try {
    const sanitized: Record<string, ProofProgressDoc> = {};
    for (const value of Object.values(docs)) {
      const clean = sanitizeStoredProgressDoc(value);
      if (clean) {
        sanitized[clean.itemKey] = clean;
      }
    }
    store.setItem(LOCAL_PROGRESS_STORAGE_KEY, JSON.stringify(sanitized));
  } catch {
    // Ignore storage quota or private-mode security errors gracefully
  }
}

/**
 * Updates or creates a single proof progress record locally, preserving createdAtMs.
 */
export function saveLocalProgressEntry(
  item: ProgressItem,
  changes: ProgressChanges,
  options?: {
    existingMap?: Record<string, ProofProgressDoc>;
    ownerId?: string;
    nowMs?: number;
    storage?: StorageLike | null;
    persist?: boolean;
  }
): ProofProgressDoc {
  const persist = options?.persist !== false;
  const now = options?.nowMs ?? Date.now();
  const baseMap = options?.existingMap ?? (persist ? loadLocalProgress(options?.storage) : Object.create(null));
  const itemKey = toSafeItemKey(item.chapter, item.id);
  const previous = baseMap[itemKey];

  const clean = sanitizeProgressPayload({
    ownerId: options?.ownerId ?? previous?.ownerId ?? 'local',
    chapter: item.chapter,
    itemId: item.id,
    badge: item.badge,
    title: item.title,
    status: changes.status ?? previous?.status ?? 'in_progress',
    bookmarked: changes.bookmarked ?? previous?.bookmarked ?? false,
    note: changes.note ?? previous?.note ?? '',
  });

  const createdAtMs = previous?.createdAtMs ?? now;
  const updatedAtMs = Math.max(createdAtMs, now);
  const nextDoc: ProofProgressDoc = {
    itemKey,
    ...clean,
    createdAtMs,
    updatedAtMs,
  };

  if (persist) {
    const nextMap: Record<string, ProofProgressDoc> = { ...baseMap, [itemKey]: nextDoc };
    saveLocalProgressMap(nextMap, options?.storage);
  }
  return nextDoc;
}

export interface ProgressMergePlan {
  toUpload: ProofProgressDoc[];
  merged: Record<string, ProofProgressDoc>;
}

/**
 * Computes a conflict-safe merge between local progress and Firestore cloud progress:
 * - Newer `updatedAtMs` wins per proof when semantic fields differ.
 * - Earliest `createdAtMs` is preserved.
 * - Only local entries that are new or strictly newer with semantic differences are queued for upload.
 */
export function computeProgressMergePlan(
  localDocs: Record<string, ProofProgressDoc>,
  cloudDocs: Record<string, ProofProgressDoc>
): ProgressMergePlan {
  const merged: Record<string, ProofProgressDoc> = Object.create(null);
  const toUpload: ProofProgressDoc[] = [];

  for (const [key, cloudDoc] of Object.entries(cloudDocs)) {
    merged[key] = cloudDoc;
  }

  for (const [key, localDoc] of Object.entries(localDocs)) {
    const cloudDoc = cloudDocs[key];
    if (!cloudDoc) {
      merged[key] = localDoc;
      toUpload.push(localDoc);
      continue;
    }

    const earliestCreatedAt = Math.min(localDoc.createdAtMs, cloudDoc.createdAtMs);
    const semanticallyEqual =
      localDoc.status === cloudDoc.status &&
      localDoc.bookmarked === cloudDoc.bookmarked &&
      localDoc.note === cloudDoc.note;

    if (!semanticallyEqual && localDoc.updatedAtMs > cloudDoc.updatedAtMs) {
      const winner: ProofProgressDoc = {
        ...localDoc,
        ownerId: cloudDoc.ownerId,
        createdAtMs: earliestCreatedAt,
      };
      merged[key] = winner;
      toUpload.push(winner);
    } else {
      merged[key] = {
        ...cloudDoc,
        createdAtMs: earliestCreatedAt,
      };
    }
  }

  // Upload most recently updated local changes first
  toUpload.sort((a, b) => b.updatedAtMs - a.updatedAtMs);
  return { toUpload, merged };
}

/**
 * Serializes logical-pixel strokes into compact normalized [0..1] viewport coordinates.
 */
export function serializeStrokesForViewport(
  strokes: ScribbleStroke[],
  viewportWidth: number,
  viewportHeight: number
): NormalizedScribbleStroke[] {
  const safeW = Math.max(1, viewportWidth);
  const safeH = Math.max(1, viewportHeight);
  const kept = strokes.slice(-MAX_STROKES_PER_PROOF);
  const out: NormalizedScribbleStroke[] = [];

  for (const st of kept) {
    if (!st || (st.tool !== 'pen' && st.tool !== 'highlight')) continue;
    if (!VALID_INK_COLORS.has(st.color)) continue;
    if (!Array.isArray(st.points) || st.points.length < 2) continue;

    const sampled = downsamplePoints(st.points, MAX_POINTS_PER_STROKE);
    const points: Array<[number, number]> = sampled.map((pt) => [
      round4(clampUnit(pt.x / safeW)),
      round4(clampUnit(pt.y / safeH)),
    ]);

    out.push({
      tool: st.tool,
      color: st.color,
      points,
    });
  }
  return out;
}

/**
 * Restores normalized [0..1] strokes back to logical pixel coordinates for the active viewport.
 */
export function deserializeStrokesForViewport(
  normalized: NormalizedScribbleStroke[],
  viewportWidth: number,
  viewportHeight: number
): ScribbleStroke[] {
  const safeW = Math.max(1, viewportWidth);
  const safeH = Math.max(1, viewportHeight);
  const out: ScribbleStroke[] = [];

  for (const st of normalized.slice(-MAX_STROKES_PER_PROOF)) {
    if (!st || (st.tool !== 'pen' && st.tool !== 'highlight')) continue;
    if (!VALID_INK_COLORS.has(st.color)) continue;
    if (!Array.isArray(st.points) || st.points.length < 2) continue;

    const points: Array<{ x: number; y: number }> = [];
    for (const pair of st.points.slice(0, MAX_POINTS_PER_STROKE)) {
      if (!Array.isArray(pair) || pair.length !== 2) continue;
      const nx = Number(pair[0]);
      const ny = Number(pair[1]);
      if (!Number.isFinite(nx) || !Number.isFinite(ny)) continue;
      points.push({
        x: clampUnit(nx) * safeW,
        y: clampUnit(ny) * safeH,
      });
    }
    if (points.length >= 2) {
      out.push({
        tool: st.tool,
        color: st.color,
        points,
      });
    }
  }
  return out;
}

function loadRawInkMap(store: StorageLike): Record<string, SavedProofInk> {
  const map: Record<string, SavedProofInk> = Object.create(null);
  try {
    const raw = store.getItem(LOCAL_INK_STORAGE_KEY);
    if (!raw) return map;
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return map;

    for (const [key, entry] of Object.entries(parsed as Record<string, unknown>)) {
      if (!entry || typeof entry !== 'object') continue;
      const obj = entry as Record<string, unknown>;
      if (!Array.isArray(obj.strokes) || obj.strokes.length === 0) continue;
      map[key] = {
        updatedAtMs: finiteTimestamp(obj.updatedAtMs, 1),
        strokes: obj.strokes as NormalizedScribbleStroke[],
      };
    }
  } catch {
    return Object.create(null);
  }
  return map;
}

function writeRawInkMap(store: StorageLike, map: Record<string, SavedProofInk>): void {
  const entries = Object.entries(map);
  if (entries.length === 0) {
    try {
      store.removeItem(LOCAL_INK_STORAGE_KEY);
    } catch {
      // ignore
    }
    return;
  }

  // Enforce LRU cap (keep the most recently annotated MAX_INK_PROOFS proofs)
  entries.sort((a, b) => b[1].updatedAtMs - a[1].updatedAtMs);
  const pruned: Record<string, SavedProofInk> = {};
  for (const [key, val] of entries.slice(0, MAX_INK_PROOFS)) {
    pruned[key] = val;
  }

  try {
    store.setItem(LOCAL_INK_STORAGE_KEY, JSON.stringify(pruned));
  } catch {
    // If quota exceeded, shed half the oldest proofs and retry once
    try {
      const reduced: Record<string, SavedProofInk> = {};
      for (const [key, val] of entries.slice(0, Math.max(1, Math.floor(MAX_INK_PROOFS / 2)))) {
        reduced[key] = val;
      }
      store.setItem(LOCAL_INK_STORAGE_KEY, JSON.stringify(reduced));
    } catch {
      // Ignore unrecoverable storage errors
    }
  }
}

export function loadProofInk(
  itemKey: string,
  viewportWidth: number,
  viewportHeight: number,
  storage?: StorageLike | null
): ScribbleStroke[] {
  const store = getBrowserStorage(storage);
  if (!store || !itemKey) return [];
  const map = loadRawInkMap(store);
  const entry = map[itemKey];
  if (!entry) return [];
  return deserializeStrokesForViewport(entry.strokes, viewportWidth, viewportHeight);
}

export function saveProofInk(
  itemKey: string,
  strokes: ScribbleStroke[],
  viewportWidth: number,
  viewportHeight: number,
  options?: { nowMs?: number; storage?: StorageLike | null }
): void {
  const store = getBrowserStorage(options?.storage);
  if (!store || !itemKey) return;
  const map = loadRawInkMap(store);
  const normalized = serializeStrokesForViewport(strokes, viewportWidth, viewportHeight);
  if (normalized.length === 0) {
    delete map[itemKey];
  } else {
    map[itemKey] = {
      updatedAtMs: options?.nowMs ?? Date.now(),
      strokes: normalized,
    };
  }
  writeRawInkMap(store, map);
}

export function clearProofInk(itemKey: string, storage?: StorageLike | null): void {
  const store = getBrowserStorage(storage);
  if (!store || !itemKey) return;
  const map = loadRawInkMap(store);
  if (itemKey in map) {
    delete map[itemKey];
    writeRawInkMap(store, map);
  }
}
