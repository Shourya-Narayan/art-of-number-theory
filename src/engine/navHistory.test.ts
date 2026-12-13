import assert from 'node:assert/strict';
import test from 'node:test';
import {
  canGoBackNav,
  canGoForwardNav,
  createNavHistory,
  goBackNavHistory,
  goForwardNavHistory,
  jumpToNavHistory,
  pushNavHistory,
  updateCurrentHistoryStep,
  type HistoryEntry,
} from './navHistory';

const CH12: HistoryEntry = {
  chapter: 12,
  id: 'isi-pyq-index',
  badge: 'ISI PYQs',
  title: 'Complete ISI Past Year Archive',
  stepIdx: 0,
};
const CH2: HistoryEntry = {
  chapter: 2,
  id: 'def-2.1',
  badge: 'Def 2.1',
  title: 'Prime and Composite Numbers',
  stepIdx: 0,
};
const CH9: HistoryEntry = {
  chapter: 9,
  id: 'thm-9.2',
  badge: 'Thm 9.2',
  title: 'Order Divides Euler Totient',
  stepIdx: 1,
};
const CH5: HistoryEntry = {
  chapter: 5,
  id: 'thm-5.9',
  badge: 'Thm 5.9',
  title: 'Wilson & Lucas',
  stepIdx: 0,
};

test('navHistory walks ch12 -> ch2 -> ch9, steps back to ch2 and ch12, and forward back to ch9', () => {
  let state = createNavHistory(CH12);
  assert.equal(canGoBackNav(state), false);
  assert.equal(canGoForwardNav(state), false);

  state = pushNavHistory(state, CH2);
  state = pushNavHistory(state, CH9);
  assert.equal(state.entries.length, 3);
  assert.equal(state.index, 2);
  assert.equal(canGoBackNav(state), true);
  assert.equal(canGoForwardNav(state), false);

  // Back from ch9 -> ch2
  const back1 = goBackNavHistory(state);
  assert.equal(back1.target?.id, 'def-2.1');
  assert.equal(canGoBackNav(back1.state), true);
  assert.equal(canGoForwardNav(back1.state), true);

  // Back from ch2 -> ch12
  const back2 = goBackNavHistory(back1.state);
  assert.equal(back2.target?.id, 'isi-pyq-index');
  assert.equal(canGoBackNav(back2.state), false);
  assert.equal(canGoForwardNav(back2.state), true);

  // Forward ch12 -> ch2 -> ch9
  const fwd1 = goForwardNavHistory(back2.state);
  assert.equal(fwd1.target?.id, 'def-2.1');
  const fwd2 = goForwardNavHistory(fwd1.state);
  assert.equal(fwd2.target?.id, 'thm-9.2');
  assert.equal(fwd2.target?.stepIdx, 1);
  assert.equal(canGoForwardNav(fwd2.state), false);
});

test('navHistory jumpToNavHistory switches directly while preserving the trail', () => {
  let state = createNavHistory(CH12);
  state = pushNavHistory(state, CH2);
  state = pushNavHistory(state, CH9);

  const jumped = jumpToNavHistory(state, 0);
  assert.equal(jumped.target?.id, 'isi-pyq-index');
  assert.equal(jumped.state.entries.length, 3);
  assert.equal(canGoForwardNav(jumped.state), true);

  const backToCh9 = jumpToNavHistory(jumped.state, 2);
  assert.equal(backToCh9.target?.id, 'thm-9.2');
  assert.equal(canGoBackNav(backToCh9.state), true);
});

test('navHistory deduplicates consecutive same-item pushes, updates step, trims forward branch, and enforces cap', () => {
  let state = createNavHistory(CH12);
  state = pushNavHistory(state, { ...CH12, stepIdx: 2 });
  assert.equal(state.entries.length, 1);
  assert.equal(state.entries[0].stepIdx, 2);

  state = updateCurrentHistoryStep(state, 3);
  assert.equal(state.entries[0].stepIdx, 3);

  state = pushNavHistory(state, CH2);
  state = pushNavHistory(state, CH9);
  const back = goBackNavHistory(state).state; // at CH2

  // Visiting CH5 from CH2 trims CH9 from forward branch
  const branched = pushNavHistory(back, CH5);
  assert.deepEqual(
    branched.entries.map((e) => e.id),
    ['isi-pyq-index', 'def-2.1', 'thm-5.9']
  );
  assert.equal(canGoForwardNav(branched), false);

  // Enforce maxEntries cap
  const capped = pushNavHistory(branched, CH9, 3);
  assert.deepEqual(
    capped.entries.map((e) => e.id),
    ['def-2.1', 'thm-5.9', 'thm-9.2']
  );
  assert.equal(capped.index, 2);
});

test('history restores the view and solution even when the step stays the same', () => {
  const initial = createNavHistory(CH9);
  const algebraic = updateCurrentHistoryStep(initial, CH9.stepIdx, 'algebraic', 1);
  const result = goBackNavHistory(pushNavHistory(algebraic, CH2));
  assert.deepEqual(result.target, { ...CH9, view: 'algebraic', solution: 1 });
});
