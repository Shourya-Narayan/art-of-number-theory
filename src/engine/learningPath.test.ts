import assert from 'node:assert/strict';
import test from 'node:test';
import type { AlgebraicProofSummary, ProofSummary, ProofSummaryBase } from '../data/types';
import { getContentId } from '../data/contentIdentity';
import { buildProofGraph, getProofNeighborhoodFromGraph } from './proofGraph';
import {
  classifyLearningStage,
  getNextLearningRecommendation,
  groupChapterLearningPath,
} from './learningPath';

function makeSummary(
  overrides: Partial<Omit<AlgebraicProofSummary, 'mode' | 'liveModuleId'>> &
    Pick<ProofSummaryBase, 'id' | 'kind'>
): AlgebraicProofSummary {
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

  const recommend = (exercise: ProofSummary) => {
    const graph = buildProofGraph(chapterItems.map(item => item === exercise
      ? { ...item, relations: [{ kind: 'requires', target: getContentId(thm) }] }
      : item
    ), []);
    return getNextLearningRecommendation(thm, chapterItems, getProofNeighborhoodFromGraph(graph, thm));
  };
  const fromThm = recommend(l1);
  assert.equal(fromThm.nextInChapter?.id, 'we-1.1');
  assert.equal(fromThm.recommendedPractice?.id, 'l1.1');
  assert.equal(fromThm.starterBridge?.id, 'bridge-1.0');

  // If downstream practice equals nextInChapter, avoid showing duplicate buttons
  const fromThmSame = recommend(we);
  assert.equal(fromThmSame.nextInChapter?.id, 'we-1.1');
  assert.equal(fromThmSame.recommendedPractice, null);

  // On a practice problem, do not suggest another practice shortcut
  const fromL1 = getNextLearningRecommendation(l1, chapterItems, getProofNeighborhoodFromGraph(buildProofGraph(chapterItems, []), l1));
  assert.equal(fromL1.nextInChapter, null);
  assert.equal(fromL1.recommendedPractice, null);
});

test('practice combines outgoing applications with actual uses, ignoring context and incoming applications', () => {
  const theorem = makeSummary({
    id: 'thm-1.1',
    kind: 'Thm',
    relations: [
      { kind: 'appliesTo', target: '1/we-1.9' },
      { kind: 'motivates', target: '1/we-1.2' },
      { kind: 'alternativeOf', target: '1/we-1.3' },
    ],
  });
  const topic = makeSummary({ id: 'thm-1.2', kind: 'Thm' });
  const example = (id: string) => makeSummary({ id, kind: 'WE' });
  const incoming = makeSummary({
    id: 'we-1.4', kind: 'WE', relations: [{ kind: 'appliesTo', target: '1/thm-1.1' }],
  });
  const direct = makeSummary({
    id: 'we-1.10', kind: 'WE', relations: [{ kind: 'requires', target: '1/thm-1.1' }],
  });
  const application = example('we-1.9');
  const chapter = [theorem, topic, example('we-1.2'), example('we-1.3'), incoming, direct, application];
  for (const items of [chapter, [...chapter].reverse()]) {
    const graph = buildProofGraph(items, []);
    const neighborhood = getProofNeighborhoodFromGraph(graph, theorem);
    assert.deepEqual(neighborhood.usedBy.map(node => node.key), ['1/we-1.10']);
    const next = getNextLearningRecommendation(theorem, chapter, neighborhood);
    assert.equal(next.recommendedPractice, application);
    assert.equal(next.nextInChapter, topic);
  }
});
