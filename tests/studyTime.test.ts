import assert from 'node:assert/strict';
import test, { type TestContext } from 'node:test';
import { ALL_PROOF_ITEMS } from '../src/data/catalogIndex';
import { getContentId } from '../src/data/contentIdentity';
import { loadProof } from '../src/data/loadProof';
import { evaluateItemMastery } from '../src/engine/mastery';
import { useActiveProofSession } from '../src/hooks/useActiveProofSession';
import { useLearningHistory } from '../src/hooks/useLearningHistory';
import { loadLocalLearningHistory } from '../src/lib/localLearningStore';
import { hookHarness } from './helpers/hookHarness';

const start = 1_760_000_000_000;
const id = '1/thm-1.10';
type Inputs = { owner?: string; second?: boolean; reset?: number; step?: number };

async function setup(t: TestContext) {
  const items = await Promise.all([id, '1/lem-1.9'].map(async key => {
    const summary = ALL_PROOF_ITEMS.find(item => getContentId(item) === key);
    assert.ok(summary);
    return (await loadProof(summary, { view: 'algebraic' })).item;
  }));
  let now = start;
  t.mock.method(Date, 'now', () => now);
  const app = hookHarness(t, ({ owner, second, reset, step }: Inputs) => {
    const incognito = owner === 'incognito';
    const history = useLearningHistory({ userUid: incognito ? undefined : owner, profileReady: false, incognito });
    const activeItem = items[second ? 1 : 0];
    const active = useActiveProofSession({
      activeItem, learnerKey: owner ?? 'guest', viewMode: 'algebraic', altSolIdx: 0,
      totalSteps: 4, practiceMode: false, stepIdx: step ?? 0, revealAllSteps: false,
      keyIdeaVisible: false, solutionRevealed: false, sessionResetKey: reset, incognito,
      learningSummaries: history.summaries, onRecordEvent: history.recordEvent,
    });
    return { history, active };
  });
  return {
    app, item: items[0],
    at: (seconds: number) => { now = start + seconds * 1000; },
    async visibility(visible: boolean) {
      await app.update(() => {
        app.doc.visibilityState = visible ? 'visible' : 'hidden';
        app.doc.dispatchEvent(new Event('visibilitychange'));
      });
    },
    async page(type: 'pagehide' | 'pageshow', persisted = true) {
      await app.update(() => {
        app.win.dispatchEvent(Object.assign(new Event(type), { persisted }));
      });
    },
  };
}

test('real session and history hooks count each second once and keep a missed first try due for review', async t => {
  const { app, at, item } = await setup(t);
  await app.render({});
  at(15);
  await app.render({ step: 3 });
  at(20);
  await app.update(() => app.current.active.notifyQuickCheckAnswer(0, false));
  at(25);
  await app.update(() => app.current.active.notifyQuickCheckAnswer(1, true));
  at(30);
  await app.update(() => app.current.active.notifyConfidenceRating(3));
  await app.render({ second: true });
  const summary = app.current.history.summaries[id];
  assert.equal(summary.totalStudySec, 30);
  assert.equal(summary.visitCount, 1);
  assert.equal(summary.lastQuickCheckCorrect, false);
  assert.equal(summary.lastQuickCheckAtMs, start + 20_000);
  assert.equal(summary.quickCheckFirstCorrect, 0);
  assert.equal(evaluateItemMastery(item, summary).needsReview, true);
  assert.deepEqual(loadLocalLearningHistory(app.storage).events.map(e => [e.kind, e.durationSec]), [
    ['study_visit', 15], ['quick_check', 5], ['quick_check', 5], ['self_rating', 5],
  ]);
});

test('hidden tabs, cached pages and repeated exit events flush the tail once', async t => {
  const { app, at, visibility, page } = await setup(t);
  await app.render({});
  at(16);
  await visibility(false);
  at(116);
  await visibility(true);
  at(120);
  await page('pagehide');
  at(220);
  await page('pageshow');
  at(250);
  await visibility(false);
  await page('pagehide', false);
  await page('pagehide', false);
  await app.render({ second: true });
  assert.deepEqual(app.current.history.events.map(e => [e.kind, e.durationSec]), [
    ['study_visit', 16], ['study_time', 4], ['study_time', 30],
  ]);
  assert.equal(app.current.history.summaries[id].totalStudySec, 50);
});

test('ratings, retries and duration-only revisits never extend the 30-minute visit throttle', async t => {
  const { app, at } = await setup(t);
  await app.render({});
  at(15);
  await app.render({ step: 3 });
  at(1200);
  await app.update(() => app.current.active.notifyConfidenceRating(2));
  await app.render({ second: true });
  at(1210);
  await app.render({});
  at(1250);
  await app.render({ second: true });
  assert.equal(app.current.history.summaries[id].visitCount, 1);
  assert.equal(app.current.history.summaries[id].totalStudySec, 1240);
  at(1800);
  await app.render({});
  at(1815);
  await app.render({ second: true });
  assert.equal(app.current.history.summaries[id].visitCount, 2);
  assert.equal(app.current.history.summaries[id].lastStudyVisitAtMs, start + 1_815_000);
  assert.equal(app.current.history.summaries[id].totalStudySec, 1255);
});

test('stale callbacks and timer cleanup never attach old history to a different learner', async t => {
  const { app, at } = await setup(t);
  await app.render({ owner: 'alice' });
  const stale = app.current.active;
  at(90);
  await app.render({ owner: 'bob' });
  await app.update(() => stale.notifyQuickCheckAnswer(2, true));
  assert.equal(app.current.history.events.length, 0);
  at(91);
  await app.render({ owner: 'alice' });
  await app.update(() => stale.notifyConfidenceRating(3));
  assert.equal(app.current.history.events.length, 0);
  await app.render({ owner: 'incognito' });
  at(111);
  await app.render({ owner: 'incognito', second: true });
  assert.equal(app.current.history.summaries[id].totalStudySec, 20);
  await app.render({ owner: 'alice' });
  assert.equal(app.current.history.events.length, 0);
  assert.equal(loadLocalLearningHistory(app.storage, 'bob').events.length, 0);
  assert.equal(loadLocalLearningHistory(app.storage, 'alice').events.length, 0);
});
