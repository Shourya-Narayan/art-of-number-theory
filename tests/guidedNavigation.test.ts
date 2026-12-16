import assert from 'node:assert/strict';
import test, { type TestContext } from 'node:test';
import { useRef } from 'react';
import { ALL_PROOF_ITEMS } from '../src/data/catalogIndex';
import { getContentId } from '../src/data/contentIdentity';
import { loadProof } from '../src/data/loadProof';
import { getCatalogProofGraph } from '../src/engine/proofGraph';
import { useGuidedSession, type LoadGuidedSessionGraph } from '../src/hooks/useGuidedSession';
import { useProofNavigation } from '../src/hooks/useProofNavigation';
import { hookHarness } from './helpers/hookHarness';

const items = ALL_PROOF_ITEMS.filter(p => p.chapter === 1 && p.kind === 'L1').slice(0, 4);
const plan = {
  title: 'Guided navigation', subtitle: 'Regression',
  entries: items.slice(0, 3).map(item => ({ item, roleLabel: 'Review', reason: 'Due' })),
};

function deferred() {
  let resolve!: () => void;
  const ready = new Promise<void>(done => { resolve = done; });
  return { ready, resolve };
}

async function setup(t: TestContext) {
  const initial = await loadProof(items[3]);
  const messages: string[] = [];
  const requests: string[] = [];
  const commits: string[] = [];
  let loader = loadProof;
  let graph: LoadGuidedSessionGraph = async () => getCatalogProofGraph();
  const showToast = (msg: string) => messages.push(msg);
  const app = hookHarness(t, ({ owner }: { owner: string }) => {
    const cancel = useRef(() => {});
    const navigation = useProofNavigation({
      learnerKey: owner, initial, canvasRef: { current: null },
      currentStepRef: { current: 0 }, currentHashRef: { current: '#ch1/l1.4' },
      showToast, onStopPlayback: () => {}, onCloseDrawer: () => {},
      onManualNavigation: () => cancel.current(),
      onProofCommitted: target => commits.push(getContentId(target.item)),
      loadItem: (item, position) => {
        requests.push(getContentId(item));
        return loader(item, position);
      },
    });
    const guided = useGuidedSession({
      learnerKey: owner, activeContentId: getContentId(navigation.activeItem), items,
      onNavigateItem: (item, signal) => navigation.switchToItem(item, 0, { signal }),
      showToast, loadGraph: () => graph(),
    });
    cancel.current = guided.cancelPendingNavigation;
    return { navigation, guided };
  });
  await app.render({ owner: 'alice' });
  return {
    app, messages, requests, commits,
    setLoader: (next: typeof loadProof) => { loader = next; },
    setGraph: (next: LoadGuidedSessionGraph) => { graph = next; },
    async start() {
      await app.update(async () => { await app.current.guided.startCustomSession(plan); });
    },
    async manual(index: number) {
      await app.update(async () => { assert.equal(await app.current.navigation.switchToItem(items[index]), true); });
    },
  };
}

test('load failures leave the displayed proof, queue and prior completion summary unchanged', async t => {
  const { app, messages, commits, setLoader, start } = await setup(t);
  const fail = async () => { throw new Error('Unavailable proof'); };
  setLoader(fail);
  await start();
  assert.equal(app.current.guided.session, null);
  assert.equal(app.current.guided.isNavigating, false);
  assert.equal(app.current.navigation.activeItem.id, items[3].id);
  assert.deepEqual(commits, []);
  assert.equal(messages.length, 1);
  assert.match(messages[0], /try again/i);
  setLoader(loadProof);
  await start();
  const original = app.current.guided.session;
  assert.ok(original);
  setLoader(fail);
  await app.update(() => app.current.guided.advanceCurrentItem({ studied: true }));
  await app.update(() => app.current.guided.skipCurrentItem());
  await app.update(() => app.current.guided.jumpToIndex(2));
  await start();
  assert.equal(app.current.guided.session, original);
  assert.equal(app.current.guided.metrics?.completedCount, 0);
  assert.equal(app.current.guided.metrics?.skippedCount, 0);
  assert.equal(app.current.navigation.activeItem.id, items[0].id);
  assert.equal(app.current.navigation.navHistory.entries.length, 2);
  assert.equal(messages.filter(msg => msg.startsWith('Started')).length, 1);
  setLoader(loadProof);
  await app.update(() => app.current.guided.advanceCurrentItem({ studied: true }));
  await app.update(() => app.current.guided.skipCurrentItem());
  await app.update(() => app.current.guided.advanceCurrentItem({ studied: true }));
  const summary = app.current.guided.completedSummary;
  assert.ok(summary);
  assert.equal(summary.metrics.completedCount, 2);
  assert.equal(summary.metrics.skippedCount, 1);
  setLoader(fail);
  await start();
  assert.equal(app.current.guided.completedSummary, summary);
  assert.equal(app.current.guided.session, null);
});

test('one move at a time keeps late evidence and waits to change the current index', async t => {
  const { app, setLoader, start, requests } = await setup(t);
  await start();
  const gate = deferred();
  setLoader(async (...args) => { await gate.ready; return loadProof(...args); });
  let advancing!: Promise<void>;
  await app.update(() => {
    advancing = app.current.guided.advanceCurrentItem({ studied: true });
    void app.current.guided.advanceCurrentItem({ studied: true });
    void app.current.guided.skipCurrentItem();
    void app.current.guided.jumpToIndex(2);
  });
  assert.equal(app.current.guided.isNavigating, true);
  assert.equal(app.current.guided.session?.activeIndex, 0);
  assert.equal(app.current.guided.metrics?.completedCount, 0);
  assert.deepEqual(requests, items.slice(0, 2).map(getContentId));
  await app.update(() => {
    app.current.guided.recordOutcomeForEvent({
      contentId: getContentId(items[0]), kind: 'self_rating', confidence: 2,
    });
  });
  await app.update(async () => { gate.resolve(); await advancing; });
  assert.equal(app.current.guided.session?.activeIndex, 1);
  assert.equal(app.current.guided.metrics?.completedCount, 1);
  assert.equal(app.current.guided.session?.items[0].result?.confidence, 2);
  assert.equal(app.current.guided.session?.items[0].result?.studied, true);
  assert.equal(app.current.guided.isNavigating, false);
  assert.equal(app.current.navigation.activeItem.id, items[1].id);
});

test('manual browsing supersedes a delayed guided move and Resume does not complete or skip anything', async t => {
  const { app, setLoader, start, manual, messages } = await setup(t);
  await start();
  const gate = deferred();
  setLoader(async (...args) => { await gate.ready; return loadProof(...args); });
  let advancing!: Promise<void>;
  await app.update(() => { advancing = app.current.guided.advanceCurrentItem({ studied: true }); });
  setLoader(loadProof);
  await manual(3);
  await app.update(async () => { gate.resolve(); await advancing; });
  assert.equal(app.current.navigation.activeItem.id, items[3].id);
  assert.equal(app.current.guided.needsResume, true);
  assert.equal(app.current.guided.metrics?.completedCount, 0);
  assert.equal(messages.length, 1);
  await app.update(() => app.current.guided.advanceCurrentItem({ studied: true }));
  assert.equal(app.current.navigation.activeItem.id, items[0].id);
  assert.equal(app.current.guided.needsResume, false);
  assert.equal(app.current.guided.metrics?.completedCount, 0);
  assert.equal(app.current.guided.session?.items[0].result, null);
  await manual(1);
  await app.update(() => app.current.guided.skipCurrentItem());
  assert.equal(app.current.guided.metrics?.skippedCount, 0);
  assert.equal(app.current.navigation.activeItem.id, items[0].id);
});

test('ending a session or changing accounts prevents a delayed proof from being committed', async t => {
  const { app, setLoader, start, commits, messages } = await setup(t);
  await start();
  const staleOwner = app.current.guided;
  const staleNavigate = app.current.navigation.switchToItem;
  const gate = deferred();
  setLoader(async (...args) => { await gate.ready; return loadProof(...args); });
  let jump!: Promise<void>;
  await app.update(() => { jump = app.current.guided.jumpToIndex(2); });
  await app.update(() => app.current.guided.endSession());
  assert.equal(app.current.navigation.pendingNavigationRef.current, false);
  assert.equal(app.current.guided.session, null);
  let starting!: ReturnType<typeof staleOwner.startCustomSession>;
  await app.update(() => { starting = app.current.guided.startCustomSession(plan); });
  await app.render({ owner: 'bob' });
  await app.render({ owner: 'alice' });
  await app.update(async () => {
    gate.resolve();
    await jump;
    assert.equal(await starting, null);
    assert.equal(await staleOwner.startCustomSession(plan), null);
    assert.equal(await staleNavigate(items[3]), false);
  });
  assert.equal(app.current.guided.session, null);
  assert.equal(app.current.guided.isNavigating, false);
  assert.deepEqual(commits, [getContentId(items[0])]);
  assert.equal(messages.length, 2);
});

test('a manual proof wins while a preset is being built, and a newer start supersedes a slower start', async t => {
  const { app, setGraph, setLoader, manual, requests, commits, start } = await setup(t);
  const gate = deferred();
  setGraph(async () => { await gate.ready; return getCatalogProofGraph(); });
  let creating!: ReturnType<typeof app.current.guided.startSession>;
  await app.update(() => {
    creating = app.current.guided.startSession('chapter_drill', { activeChapter: 1 });
  });
  await manual(2);
  await app.update(async () => { gate.resolve(); assert.equal(await creating, null); });
  assert.equal(app.current.guided.session, null);
  assert.deepEqual(requests, [getContentId(items[2])]);

  const slow = deferred();
  setLoader(async (...args) => { await slow.ready; return loadProof(...args); });
  let first!: ReturnType<typeof app.current.guided.startCustomSession>;
  await app.update(() => {
    first = app.current.guided.startCustomSession({ ...plan, entries: [plan.entries[1]] });
  });
  setLoader(loadProof);
  await start();
  await app.update(async () => { slow.resolve(); assert.equal(await first, null); });
  assert.deepEqual(commits, [getContentId(items[2]), getContentId(items[0])]);
  assert.equal(app.current.guided.activeQueueItem?.contentId, getContentId(items[0]));
});

test('both synchronous throws and rejected navigation promises fail without a success toast', async t => {
  const messages: string[] = [];
  const app = hookHarness(t, ({ reject }: { reject: boolean }) => useGuidedSession({
    items,
    onNavigateItem: () => {
      if (reject) return Promise.reject(new Error('Missing lazy chunk'));
      throw new Error('Navigation unavailable');
    },
    showToast: msg => messages.push(msg),
  }));
  for (const reject of [false, true]) {
    await app.render({ reject });
    await app.update(async () => { assert.equal(await app.current.startCustomSession(plan), null); });
    assert.equal(app.current.session, null);
    assert.equal(app.current.isNavigating, false);
  }
  assert.equal(messages.length, 2);
  assert.ok(messages.every(msg => msg.includes('try again')));
});
