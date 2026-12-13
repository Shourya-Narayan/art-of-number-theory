import assert from 'node:assert/strict';
import test from 'node:test';
import type { ProofSummary } from '../data/types';
import {
  classifyLearningStage,
  getNextLearningRecommendation,
  groupChapterLearningPath,
} from './learningPath';

function makeSummary(overrides: Partial<ProofSummary> & Pick<ProofSummary, 'id' | 'kind'>): ProofSummary {
  return {
    chapter: 1,
    badge: overrides.id.toUpperCase(),
    title: `Title for ${overrides.id}`,
    stage: 'Thm',
    mode: 'algebraic',
    ...overrides,
  };
}

test('classifyLearningStage maps all item kinds into progressive stages', () => {
  assert.equal(classifyLearningStage('Bridge'), 'bridges');
  assert.equal(classifyLearningStage('Def'), 'theory');
  assert.equal(classifyLearningStage('Lem'), 'theory');
  assert.equal(classifyLearningStage('Thm'), 'theory');
  assert.equal(classifyLearningStage('WE'), 'examples');
  assert.equal(classifyLearningStage('L1'), 'practice');
  assert.equal(classifyLearningStage('L2'), 'practice');
  assert.equal(classifyLearningStage('L3'), 'practice');
  assert.equal(classifyLearningStage('Ref'), 'reference');
});

test('groupChapterLearningPath groups items in Bridges -> Theory -> Examples -> Practice order', () => {
  const sample: ProofSummary[] = [
    makeSummary({ id: 'l1.1', kind: 'L1' }),
    makeSummary({ id: 'thm-1.1', kind: 'Thm' }),
    makeSummary({ id: 'bridge-1.0', kind: 'Bridge' }),
    makeSummary({ id: 'we-1.1', kind: 'WE' }),
    makeSummary({ id: 'def-1.1', kind: 'Def' }),
  ];

  const groups = groupChapterLearningPath(sample);
  assert.deepEqual(
    groups.map((g) => g.id),
    ['bridges', 'theory', 'examples', 'practice']
  );
  assert.deepEqual(
    groups[1].items.map((it) => it.id),
    ['thm-1.1', 'def-1.1']
  );
});

test('getNextLearningRecommendation returns next item, downstream practice, and starter bridge without duplicating next', () => {
  const bridge = makeSummary({ id: 'bridge-1.0', kind: 'Bridge' });
  const thm = makeSummary({ id: 'thm-1.1', kind: 'Thm' });
  const we = makeSummary({ id: 'we-1.1', kind: 'WE' });
  const l1 = makeSummary({ id: 'l1.1', kind: 'L1' });
  const chapterItems = [bridge, thm, we, l1];

  const fromThm = getNextLearningRecommendation(thm, chapterItems, [l1]);
  assert.equal(fromThm.nextInChapter?.id, 'we-1.1');
  assert.equal(fromThm.recommendedPractice?.id, 'l1.1');
  assert.equal(fromThm.starterBridge?.id, 'bridge-1.0');

  // If downstream practice equals nextInChapter, avoid showing duplicate buttons
  const fromThmSame = getNextLearningRecommendation(thm, chapterItems, [we]);
  assert.equal(fromThmSame.nextInChapter?.id, 'we-1.1');
  assert.equal(fromThmSame.recommendedPractice, null);

  // On a practice problem, do not suggest another practice shortcut
  const fromL1 = getNextLearningRecommendation(l1, chapterItems, []);
  assert.equal(fromL1.nextInChapter, null);
  assert.equal(fromL1.recommendedPractice, null);
});
