import {
  ensureProfile,
  readAllProgress,
  writeProgress,
  type ProfileDefaults,
  type ProgressChanges,
  type ProgressItem,
  type ProofProgressDoc,
  type UserProfileDoc,
} from './firestoreProgress';
export type { ProofProgressDoc, UserProfileDoc } from './firestoreProgress';
import { doc, serverTimestamp, updateDoc } from 'firebase/firestore';
import type { User } from 'firebase/auth';
import { db, handleFirestoreError, OperationType } from './firebase';
import {
  toSafeItemKey,
  type ChatModelId,
  type ProgressStatus,
  type TutorRoleId,
} from './studyValidation';

export { toSafeItemKey };
export type { ChatModelId, ProgressStatus, TutorRoleId };

export async function ensureUserProfile(user: User, defaults: ProfileDefaults): Promise<UserProfileDoc> {
  try {
    return await ensureProfile(db, user, defaults);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `users/${user.uid}`);
  }
}

export async function updateUserPreferences(
  uid: string,
  patch: Partial<Pick<UserProfileDoc, 'preferredModel' | 'preferredRole' | 'theme'>>
): Promise<void> {
  const path = `users/${uid}`;
  const ref = doc(db, 'users', uid);
  const cleanPatch: Record<string, unknown> = { updatedAt: serverTimestamp() };
  if (patch.preferredModel) cleanPatch.preferredModel = patch.preferredModel;
  if (patch.preferredRole) cleanPatch.preferredRole = patch.preferredRole;
  if (patch.theme) cleanPatch.theme = patch.theme;

  try {
    await updateDoc(ref, cleanPatch);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function loadAllProgress(uid: string): Promise<Record<string, ProofProgressDoc>> {
  try {
    return await readAllProgress(db, uid);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, `users/${uid}/progress`);
  }
}

export async function upsertProofProgress(
  uid: string,
  item: ProgressItem,
  changes: ProgressChanges
): Promise<ProofProgressDoc> {
  try {
    return await writeProgress(db, uid, item, changes);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `users/${uid}/progress/${toSafeItemKey(item.chapter, item.id)}`);
  }
}
