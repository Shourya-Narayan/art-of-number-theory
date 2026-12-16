import assert from 'node:assert/strict';
import test from 'node:test';
import { ALL_PROOF_ITEMS } from '../src/data/catalogIndex';
import { loadProof } from '../src/data/loadProof';
import { getContentId } from '../src/data/contentIdentity';
import { getCatalogProofGraph } from '../src/engine/proofGraph';
import { useActiveProofSession } from '../src/hooks/useActiveProofSession';
import { useGuidedSession } from '../src/hooks/useGuidedSession';
import { useLearningHistory } from '../src/hooks/useLearningHistory';
import { usePlaybackController } from '../src/hooks/usePlaybackController';
import { useProofProgress } from '../src/hooks/useProofProgress';
import { useProofNavigation } from '../src/hooks/useProofNavigation';
import { useWorkspaceOverlays } from '../src/hooks/useWorkspaceOverlays';
import { persistProgressNoteAction } from '../src/components/ProgressNotesTab';
import {
  appendLearningEventToEnvelope,
  createEmptyLearningHistoryEnvelope,
} from '../src/engine/learningHistory';
import {
  clearLocalLearningHistory,
  getLearningHistoryStorageKey,
  importGuestLearningHistoryToUser,
  loadLocalLearningHistory,
  LOCAL_LEARNING_HISTORY_STORAGE_KEY,
  saveLocalLearningHistory,
} from '../src/lib/localLearningStore';
import {
  getProgressStorageKeyForOwner,
  GUEST_PROGRESS_IMPORT_LEDGER_KEY,
  importGuestProgressToUid,
  loadScopedProgressState,
  LOCAL_PROGRESS_STORAGE_KEY,
  saveLocalProgressEntry,
} from '../src/lib/localStudyStore';
import { hookHarness, memoryStorage } from './helpers/hookHarness';

const noOp = () => {};
const problems = ALL_PROOF_ITEMS.filter((item) => item.chapter === 1 && item.kind === 'L2').slice(0, 2);

function storageContents(storage: Storage) {
  return Array.from({ length: storage.length }, (_, i) => {
    const key = storage.key(i)!;
    return [key, storage.getItem(key)];
  });
}

test('changing learner clears search, filters, open notes and previous notices', async (t) => {
  const app = hookHarness(t, ({ key }: { key: string }) => useWorkspaceOverlays(key));
  await app.render({ key: 'private' });
  await app.update(() => {
    app.current.setNotesOpen(true);
    app.current.setDrawerOpen(true);
    app.current.setFilterTag('LIVE');
    app.current.setSearchQuery('private search');
    app.current.showToast('previous learner notice');
  });
  await app.render({ key: 'guest' });
  assert.equal(app.current.searchQuery, '');
  assert.equal(app.current.filterTag, 'All');
  assert.equal(app.current.notesOpen || app.current.drawerOpen, false);
  assert.equal(app.current.toastMsg, null);
});

test('a new guest revision still imports after the device clock moves backwards', () => {
  const storage = memoryStorage();
  const first = saveLocalProgressEntry(problems[0], { note: 'first draft' }, { nowMs: 8000, storage });
  importGuestProgressToUid('alice', storage);
  const later = saveLocalProgressEntry(problems[0], { note: 'distinct draft' }, { nowMs: 3000, storage });
  assert.ok(later.updatedAtMs > first.updatedAtMs);
  assert.equal(importGuestProgressToUid('bob', storage).state.localDocs[first.itemKey].note, 'distinct draft');
  assert.equal(loadScopedProgressState('alice', storage).localDocs[first.itemKey].note, 'first draft');
  assert.doesNotMatch(storage.getItem(GUEST_PROGRESS_IMPORT_LEDGER_KEY) ?? '', /draft|alice|bob/);
});

test('the visited trail and navigation callbacks cannot follow a learner into another session', async (t) => {
  const initial = await loadProof(problems[0], { view: 'algebraic' });
  const app = hookHarness(t, ({ learnerKey }: { learnerKey: string }) => useProofNavigation({
    initial, learnerKey, canvasRef: { current: null }, currentHashRef: { current: '' },
    currentStepRef: { current: 0 }, showToast: noOp, onStopPlayback: noOp,
    onCloseDrawer: noOp, onProofCommitted: noOp,
  }));
  await app.render({ learnerKey: 'account:alice' });
  const aliceNavigate = app.current.switchToItem;
  await app.update(async () => { await aliceNavigate(problems[1]); });
  assert.equal(app.current.navHistory.entries.length, 2);
  await app.render({ learnerKey: 'private' });
  assert.equal(app.current.canHistoryBack, false);
  assert.deepEqual(app.current.navHistory.entries.map(e => e.id), [problems[1].id]);
  await app.update(async () => { await aliceNavigate(problems[0]); });
  assert.equal(app.current.activeItem.id, problems[1].id);
  await app.update(async () => { await app.current.switchToItem(problems[0]); });
  await app.render({ learnerKey: 'guest' });
  assert.deepEqual(app.current.navHistory.entries.map(e => e.id), [problems[0].id]);
});

test('failed legacy note migration cannot let a guest save or import erase an account draft', () => {
  const storage = memoryStorage();
  const draft = saveLocalProgressEntry(problems[0], { note: 'Private' }, {
    persist: false, ownerId: 'alice',
  });
  storage.setItem(LOCAL_PROGRESS_STORAGE_KEY, JSON.stringify({ [draft.itemKey]: draft }));
  const full = {
    ...storage,
    setItem(key: string, value: string) {
      if (key === getProgressStorageKeyForOwner('alice')) throw new Error('Quota exceeded');
      storage.setItem(key, value);
    },
  };
  saveLocalProgressEntry(problems[0], { note: 'Guest' }, { storage: full });
  assert.equal(loadScopedProgressState('local', full).localDocs[draft.itemKey]?.note, 'Guest');
  assert.equal(loadScopedProgressState('local', full).localDocs[draft.itemKey]?.note, 'Guest');
  const bob = importGuestProgressToUid('bob', full);
  assert.equal(bob.state.localDocs[draft.itemKey]?.note, 'Guest');
  assert.doesNotMatch(storage.getItem(GUEST_PROGRESS_IMPORT_LEDGER_KEY) ?? '', /bob|Guest|Private/);
  assert.equal(loadScopedProgressState('alice', storage).localDocs[draft.itemKey]?.note, 'Private');
});

test('a failed guest history import cannot enqueue the same event to two accounts', () => {
  const storage = memoryStorage();
  const { envelope } = appendLearningEventToEnvelope(createEmptyLearningHistoryEnvelope('local'), {
    kind: 'study_visit', contentId: getContentId(problems[0]), durationSec: 20, occurredAtMs: Date.now(),
  });
  saveLocalLearningHistory(envelope, { storage });
  const full = {
    ...storage,
    setItem(key: string, value: string) {
      if (key === getLearningHistoryStorageKey('alice')) throw new Error('Quota exceeded');
      storage.setItem(key, value);
    },
  };
  const failed = importGuestLearningHistoryToUser('alice', { storage: full });
  assert.equal(failed.importedGuest, false);
  assert.equal(failed.envelope.events.length, 0);
  assert.equal(importGuestLearningHistoryToUser('alice', { storage }).envelope.events.length, 1);
  assert.equal(importGuestLearningHistoryToUser('bob', { storage }).envelope.events.length, 0);
});

test('a blocked browser store cannot produce a saved-on-device notice', async () => {
  for (const uid of [null, 'alice']) {
    const result = await persistProgressNoteAction({
      item: problems[0], uid, profileReady: false, incognito: false, changes: { note: 'Keep me' },
      storage: null, onProgressUpdated: (doc) => assert.equal(doc.note, 'Keep me'),
    });
    assert.ok(result.error);
    assert.doesNotMatch(result.notice, /saved|synced/i);
  }
});

test('clearing guest history during interrupted migration preserves other owners in the same v1 file', () => {
  const storage = memoryStorage();
  const scopes = ['local', 'alice'];
  const events = scopes.map((ownerId, i) => appendLearningEventToEnvelope(
    createEmptyLearningHistoryEnvelope(ownerId),
    { kind: 'study_visit', contentId: getContentId(problems[i]), durationSec: 16, occurredAtMs: Date.now() },
    { ownerId }
  ).event);
  storage.setItem(LOCAL_LEARNING_HISTORY_STORAGE_KEY, JSON.stringify({
    ...createEmptyLearningHistoryEnvelope('local'), events, pendingUploadIds: events.map((e) => e.eventId),
  }));
  const full = {
    ...storage,
    setItem(key: string, value: string) {
      if (key === getLearningHistoryStorageKey('alice')) throw new Error('Quota exceeded');
      storage.setItem(key, value);
    },
  };
  clearLocalLearningHistory(full, 'local');
  assert.equal(loadLocalLearningHistory(storage).events.length, 0);
  assert.deepEqual(loadLocalLearningHistory(storage, 'alice').pendingUploadIds, [events[1].eventId]);
});

test('sign-in in another tab consumes guest work without a stale tab resurrecting it', async (t) => {
  const app = hookHarness(t, () => {
    const opts = { userUid: undefined, profileReady: false, incognito: false };
    const history = useLearningHistory(opts);
    const progress = useProofProgress({ ...opts, profileError: false, retryProfile: noOp, showToast: noOp });
    return { history, progress };
  });
  saveLocalProgressEntry(problems[0], { note: 'first learner' }, { storage: app.storage });
  await app.render({});
  const record = (eventId: string) => app.current.history.recordEvent({
    eventId, contentId: getContentId(problems[0]), kind: 'study_visit', durationSec: 20, occurredAtMs: Date.now(),
  });
  await app.update(() => { record('ev_before_adoption'); });
  assert.equal(Object.keys(app.current.progress.progressMap).length, 1);
  importGuestProgressToUid('alice', app.storage);
  importGuestLearningHistoryToUser('alice', { storage: app.storage });
  await app.update(() => {
    for (const key of [LOCAL_PROGRESS_STORAGE_KEY, getLearningHistoryStorageKey('local')]) {
      app.win.dispatchEvent(Object.assign(new Event('storage'), { key }));
    }
  });
  assert.equal(app.current.history.events.length, 0);
  assert.equal(Object.keys(app.current.progress.progressMap).length, 0);
  await app.update(() => { record('ev_after_adoption'); });
  const bob = importGuestLearningHistoryToUser('bob', { storage: app.storage });
  assert.deepEqual(bob.envelope.pendingUploadIds, ['ev_after_adoption']);
  assert.deepEqual(loadLocalLearningHistory(app.storage, 'alice').pendingUploadIds, ['ev_before_adoption']);
});

test('guest work follows only the first sign-in and pending edits survive sign-out before profile loading', async (t) => {
  const app = hookHarness(t, ({ userUid }: { userUid?: string }) => {
    const opts = { userUid, incognito: false, profileReady: false };
    const history = useLearningHistory(opts);
    const progress = useProofProgress({ ...opts, profileError: false, retryProfile: noOp, showToast: noOp });
    return { history, progress };
  });
  const save = (index: number, note: string, uid: string | null) => app.update(async () => {
    const result = await persistProgressNoteAction({
      item: problems[index], changes: { note }, uid, profileReady: false, incognito: false,
      onProgressUpdated: app.current.progress.handleProgressUpdated,
      upsertCloud: async () => assert.fail('Profile is not ready'),
    });
    assert.equal(result.cloudSynced, false);
    app.current.history.recordEvent({
      contentId: getContentId(problems[index]), kind: 'study_visit',
      durationSec: 18, occurredAtMs: Date.now(),
    });
  });
  const notes = () => Object.values(app.current.progress.progressMap).map((doc) => doc.note).sort();
  await app.render({});
  await save(0, 'Guest work', null);
  await app.render({ userUid: 'alice' });
  assert.deepEqual(notes(), ['Guest work']);
  assert.equal(app.current.history.events.length, 1);
  await save(1, 'Pre-profile edit', 'alice');
  assert.deepEqual(notes(), ['Guest work', 'Pre-profile edit']);
  assert.equal(app.current.progress.pendingUploadCount, 2);
  const ids = app.current.history.events.map((event) => event.eventId);
  assert.equal(ids.length, 2);
  await app.render({});
  assert.deepEqual(notes(), []);
  assert.equal(app.current.history.stats.eventCount, 0);
  await app.render({ userUid: 'bob' });
  assert.deepEqual(notes(), []);
  assert.equal(app.current.history.stats.eventCount, 0);
  await save(0, 'Bob only', 'bob');
  await app.update(() => app.current.history.clearHistory());
  await app.render({ userUid: 'alice' });
  assert.deepEqual(notes(), ['Guest work', 'Pre-profile edit']);
  assert.equal(app.current.progress.pendingUploadCount, 2);
  assert.deepEqual(app.current.history.events.map((event) => event.eventId), ids);
  assert.ok(app.current.history.events.every((event) => event.ownerId === 'alice'));
  assert.equal(app.current.history.stats.pendingSyncCount, 2);
});

test('an open hint or revealed solution cannot move from learner A to B through sign-out', async (t) => {
  const proofs = await Promise.all(problems.map((item) => loadProof(item, { view: 'algebraic' })));
  const app = hookHarness(t, ({ uid, idx = 0 }: { uid?: string; idx?: number }) => {
    const learnerKey = uid ? 'account:' + uid : 'guest';
    const { item } = proofs[idx];
    const history = useLearningHistory({ userUid: uid, profileReady: false, incognito: false });
    const playback = usePlaybackController({
      learnerKey, initial: proofs[0], activeItem: item, liveModule: null, liveViewMode: 'algebraic',
      altSolIdx: 0, param: 0, extra: {}, showGeometryCanvas: false, speed: 1,
      setSpeed: noOp, canvasRef: { current: null }, setPlayProgressDom: noOp,
    });
    const active = useActiveProofSession({
      learnerKey, activeItem: item, viewMode: 'algebraic', altSolIdx: 0,
      totalSteps: playback.totalSteps, practiceMode: playback.practiceMode,
      stepIdx: playback.clampedStepIdx, revealAllSteps: playback.revealAllSteps,
      keyIdeaVisible: playback.keyIdeaVisible, solutionRevealed: playback.solutionRevealed,
      sessionResetKey: playback.sessionResetKey, learningSummaries: history.summaries,
      onRecordEvent: history.recordEvent,
    });
    return { history, playback, active };
  });
  await app.render({ uid: 'alice' });
  await app.update(() => app.current.playback.setKeyIdeaVisible(true));
  await app.render({});
  assert.equal(app.current.playback.keyIdeaVisible, false);
  assert.equal(app.current.history.stats.eventCount, 0);
  await app.render({ uid: 'bob' });
  await app.render({ uid: 'bob', idx: 1 });
  assert.equal(app.current.history.stats.eventCount, 0);
  await app.update(() => app.current.playback.handleStartStepping());
  await app.render({ uid: 'alice' });
  assert.equal(app.current.playback.solutionRevealed, false);
  assert.equal(app.current.history.stats.eventCount, 0);
  await app.update(() => app.current.playback.setKeyIdeaVisible(true));
  await app.render({ uid: 'alice', idx: 1 });
  assert.equal(app.current.history.events.length, 1);
  assert.equal(app.current.history.events[0].contentId, getContentId(problems[0]));
  assert.equal(app.current.history.events[0].outcome, 'skipped');
  assert.equal(app.current.history.events[0].ownerId, 'alice');
});

test('guided queues and summaries are private to the current learner', async (t) => {
  const firstRenders = new Set<string>();
  const app = hookHarness(t, ({ learnerKey }: { learnerKey: string }) => {
    const guided = useGuidedSession({ learnerKey, items: problems, onNavigateItem: () => true });
    if (!firstRenders.has(learnerKey)) {
      firstRenders.add(learnerKey);
      assert.equal(guided.session, null);
      assert.equal(guided.metrics, null);
      assert.equal(guided.activeQueueItem, null);
      assert.equal(guided.completedSummary, null);
    }
    return guided;
  });
  const start = async () => {
    await app.update(() => {
      app.current.startCustomSession({
        title: 'Focused practice', subtitle: 'One problem',
        entries: [{ item: problems[0], roleLabel: 'Practice', reason: 'Retry' }],
      });
    });
  };
  await app.render({ learnerKey: 'alice' });
  await start();
  assert.ok(app.current.session);
  await app.render({ learnerKey: 'private' });
  assert.equal(app.current.session, null);
  await start();
  await app.update(() => app.current.advanceCurrentItem({ studied: true }));
  assert.ok(app.current.completedSummary);
  await app.render({ learnerKey: 'bob' });
  assert.equal(app.current.completedSummary, null);
});

test('session restore keeps the requested deep-link step, then clears it on a real owner change', async (t) => {
  const proof = await loadProof(problems[0], { view: 'algebraic' });
  const initial = { ...proof, stepIdx: 1 };
  const app = hookHarness(t, ({ learnerKey }: { learnerKey?: string }) =>
    usePlaybackController({
      learnerKey, initial, activeItem: proof.item, liveModule: null, liveViewMode: 'algebraic',
      altSolIdx: 0, param: 0, extra: {}, showGeometryCanvas: false, speed: 1,
      setSpeed: noOp, canvasRef: { current: null }, setPlayProgressDom: noOp,
    })
  );
  await app.render({});
  await app.render({ learnerKey: 'account:alice' });
  assert.equal(app.current.clampedStepIdx, 1);
  assert.equal(app.current.solutionRevealed, true);
  await app.update(() => app.current.handleRevealAll());
  await app.render({ learnerKey: 'account:bob' });
  assert.equal(app.current.clampedStepIdx, 0);
  assert.equal(app.current.solutionRevealed, false);
  assert.equal(app.current.keyIdeaVisible, false);
  assert.equal(app.current.revealAllSteps, false);
});

test('entering private study before authentication resolves resets a revealed solution', async (t) => {
  const proof = await loadProof(problems[0], { view: 'algebraic' });
  const app = hookHarness(t, ({ learnerKey }: { learnerKey?: string }) => usePlaybackController({
    learnerKey, initial: { ...proof, stepIdx: 1 }, activeItem: proof.item, liveModule: null,
    liveViewMode: 'algebraic', altSolIdx: 0, param: 0, extra: {}, showGeometryCanvas: false,
    speed: 1, setSpeed: noOp, canvasRef: { current: null }, setPlayProgressDom: noOp,
  }));
  await app.render({});
  assert.equal(app.current.solutionRevealed, true);
  await app.render({ learnerKey: 'private' });
  assert.equal(app.current.solutionRevealed, false);
  assert.equal(app.current.clampedStepIdx, 0);
});

test('a pending plan cannot navigate for a different account when the graph finishes loading', async (t) => {
  let release!: () => void;
  const ready = new Promise<void>((resolve) => { release = resolve; });
  const navigations: string[] = [];
  const app = hookHarness(t, ({ learnerKey }: { learnerKey: string }) =>
    useGuidedSession({
      learnerKey, items: problems,
      onNavigateItem: (item) => { navigations.push(getContentId(item)); return true; },
      loadGraph: async () => { await ready; return getCatalogProofGraph(); },
    })
  );
  await app.render({ learnerKey: 'alice' });
  let starting!: ReturnType<typeof app.current.startSession>;
  await app.update(() => { starting = app.current.startSession('chapter_drill', { activeChapter: 1 }); });
  await app.render({ learnerKey: 'bob' });
  release();
  assert.equal(await starting, null);
  assert.deepEqual(navigations, []);
  assert.equal(app.current.session, null);
});

test('a legacy signed-in cache stays private from the first guest render, even before profile sync', async (t) => {
  const storage = memoryStorage();
  const saved = saveLocalProgressEntry(problems[0], { note: 'Private draft' }, {
    ownerId: 'alice', persist: false,
  });
  storage.setItem(LOCAL_PROGRESS_STORAGE_KEY, JSON.stringify({ [saved.itemKey]: saved }));
  const input = {
    contentId: getContentId(problems[0]), kind: 'study_visit' as const,
    durationSec: 16, occurredAtMs: Date.now(),
  };
  const { envelope } = appendLearningEventToEnvelope(
    createEmptyLearningHistoryEnvelope('alice'), input, { ownerId: 'alice' }
  );
  storage.setItem(LOCAL_LEARNING_HISTORY_STORAGE_KEY, JSON.stringify(envelope));
  const renders: string[] = [];
  const app = hookHarness(t, ({ userUid, incognito = false }: { userUid?: string; incognito?: boolean }) => {
    const opts = { userUid, incognito, profileReady: false };
    const history = useLearningHistory(opts);
    const progress = useProofProgress({
      ...opts, profileError: false, retryProfile: noOp, showToast: noOp,
    });
    if (userUid !== 'alice' && !incognito) {
      renders.push(JSON.stringify([history.envelope, progress.progressMap, history.exportHistoryJson()]));
    }
    return { history, progress };
  }, storage);
  await app.render({});
  await app.render({ userUid: 'bob' });
  await app.render({ userUid: 'alice' });
  assert.equal(app.current.progress.progressMap[saved.itemKey]?.note, saved.note);
  assert.equal(app.current.history.stats.pendingSyncCount, 1);
  await app.render({ userUid: 'bob' });
  assert.ok(renders.length >= 3);
  for (const render of renders) assert.doesNotMatch(render, /alice|Private draft/);
  await app.render({ incognito: true });
  const before = storageContents(storage);
  await app.update(() => { app.current.history.recordEvent(input); });
  assert.equal(app.current.history.events.length, 1);
  assert.deepEqual(storageContents(storage), before);
  await app.render({});
  assert.equal(app.current.history.stats.eventCount, 0);
  await app.render({ userUid: 'alice' });
  assert.equal(app.current.history.events[0]?.eventId, envelope.events[0].eventId);
  assert.equal(app.current.history.stats.pendingSyncCount, 1);
});
