import {
  collection,
  doc,
  documentId,
  getDocFromServer,
  getDocs,
  limit,
  orderBy,
  query,
  runTransaction,
  serverTimestamp,
  startAfter,
  where,
  type Firestore,
  type QueryDocumentSnapshot,
  type Timestamp,
} from 'firebase/firestore';
import type { User } from 'firebase/auth';
import {
  sanitizeProgressPayload,
  sanitizeUserProfilePayload,
  toSafeItemKey,
  type ChatModelId,
  type ProgressStatus,
  type TutorRoleId,
} from './studyValidation';

export interface UserProfileDoc {
  uid: string;
  displayName: string;
  email: string;
  photoURL?: string;
  preferredModel: ChatModelId;
  preferredRole: TutorRoleId;
  theme: 'light' | 'dark';
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface ProofProgressDoc {
  itemKey: string;
  ownerId: string;
  chapter: number;
  itemId: string;
  badge: string;
  title: string;
  status: ProgressStatus;
  bookmarked: boolean;
  note: string;
  createdAtMs: number;
  updatedAtMs: number;
}

export type ProfileDefaults = Pick<UserProfileDoc, 'preferredModel' | 'preferredRole' | 'theme'>;
export type ProgressItem = { chapter: number; id: string; badge: string; title: string };
export type ProgressChanges = Partial<Pick<ProofProgressDoc, 'status' | 'bookmarked' | 'note'>>;

export function ensureProfile(
  db: Firestore,
  user: Pick<User, 'uid' | 'displayName' | 'email' | 'photoURL'>,
  defaults: ProfileDefaults
): Promise<UserProfileDoc> {
  const ref = doc(db, 'users', user.uid);
  return runTransaction(db, async (transaction) => {
    const snap = await transaction.get(ref);
    if (snap.exists()) return snap.data() as UserProfileDoc;

    const profile = sanitizeUserProfilePayload({
      uid: user.uid,
      displayName: user.displayName || user.email?.split('@')[0] || 'Number Theorist',
      email: user.email || `${user.uid}@users.local`,
      photoURL: user.photoURL || undefined,
      ...defaults,
    });
    transaction.set(ref, {
      ...profile,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return profile;
  });
}

function readProgress(snap: QueryDocumentSnapshot): ProofProgressDoc {
  const data = snap.data({ serverTimestamps: 'estimate' });
  return {
    itemKey: snap.id,
    ownerId: data.ownerId,
    chapter: data.chapter,
    itemId: data.itemId,
    badge: data.badge,
    title: data.title,
    status: data.status,
    bookmarked: data.bookmarked,
    note: data.note,
    createdAtMs: data.createdAt.toMillis(),
    updatedAtMs: data.updatedAt.toMillis(),
  };
}

const PAGE_SIZE = 100;

export async function readAllProgress(db: Firestore, uid: string): Promise<Record<string, ProofProgressDoc>> {
  const base = query(
    collection(db, 'users', uid, 'progress'),
    where('ownerId', '==', uid),
    orderBy(documentId()),
    limit(PAGE_SIZE)
  );
  const progress: Record<string, ProofProgressDoc> = Object.create(null);
  let cursor: QueryDocumentSnapshot | undefined;
  do {
    const page = await getDocs(cursor ? query(base, startAfter(cursor)) : base);
    for (const snap of page.docs) progress[snap.id] = readProgress(snap);
    cursor = page.size === PAGE_SIZE ? page.docs[page.size - 1] : undefined;
  } while (cursor);
  return progress;
}

export async function writeProgress(
  db: Firestore,
  uid: string,
  item: ProgressItem,
  changes: ProgressChanges
): Promise<ProofProgressDoc> {
  const itemKey = toSafeItemKey(item.chapter, item.id);
  const ref = doc(db, 'users', uid, 'progress', itemKey);
  await runTransaction(db, async (transaction) => {
    const snap = await transaction.get(ref);
    const previous = snap.data();
    const clean = sanitizeProgressPayload({
      ownerId: uid,
      chapter: item.chapter,
      itemId: item.id,
      badge: item.badge,
      title: item.title,
      status: changes.status ?? previous?.status ?? 'in_progress',
      bookmarked: changes.bookmarked ?? previous?.bookmarked ?? false,
      note: changes.note ?? previous?.note ?? '',
    });
    if (previous) {
      if (previous.chapter !== clean.chapter || previous.itemId !== clean.itemId) {
        throw new Error('This progress key belongs to a different proof.');
      }
      transaction.update(ref, {
        badge: clean.badge,
        title: clean.title,
        status: clean.status,
        bookmarked: clean.bookmarked,
        note: clean.note,
        updatedAt: serverTimestamp(),
      });
    } else {
      transaction.set(ref, {
        ...clean,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  });
  // Server timestamps are resolved after the transaction commits.
  const saved = await getDocFromServer(ref);
  if (!saved.exists()) throw new Error('The saved progress was deleted.');
  return readProgress(saved);
}
