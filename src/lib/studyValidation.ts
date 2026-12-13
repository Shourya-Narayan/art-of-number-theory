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
