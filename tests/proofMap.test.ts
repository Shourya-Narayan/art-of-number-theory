import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ProofDependencyGraph } from '../src/components/ProofDependencyGraph.tsx';
import { ALL_PROOF_ITEMS, findProofItemByContentId } from '../src/data/catalogIndex.ts';
import { getContentId, type ContentId } from '../src/data/contentIdentity.ts';
import { loadProof } from '../src/data/loadProof.ts';
import { getProofNeighborhood } from '../src/engine/proofGraph.ts';

function lookup(id: ContentId) {
  const item = findProofItemByContentId(id);
  assert.ok(item, id);
  return item;
}

const noOp = () => {};

function renderMap(id: ContentId, compact: boolean) {
  return renderToStaticMarkup(createElement(ProofDependencyGraph, {
    item: lookup(id), onNavigate: noOp, compact,
  }));
}

test('compact and full maps show every discovery-only proof without invented prerequisites', () => {
  let optionalOnly = 0;
  for (const item of ALL_PROOF_ITEMS) {
    const id = getContentId(item);
    const { dependsOn, usedBy, discovery } = getProofNeighborhood(item);
    if (dependsOn.length || usedBy.length) continue;
    const connections = [...discovery.outgoing, ...discovery.incoming, ...discovery.symmetric];
    if (connections.length) optionalOnly++;
    for (const compact of [true, false]) {
      const html = renderMap(id, compact);
      if (!connections.length) {
        assert.equal(html, '', id);
        continue;
      }
      assert.match(html, /data-testid="dependency-mini-graph"/, id);
      assert.doesNotMatch(html, /Filter downstream uses|Prerequisite Chapter|Used by Chapter/, id);
      assert.ok((html.match(/<button\b/g) ?? []).length >= connections.length, id);
      for (const link of connections) assert.ok(html.includes(link.node.item.badge), id);
    }
  }
  assert.equal(optionalOnly, 38);
});

test('the Euclidean Algorithm map distinguishes its warm-up from its two prerequisites and two exams', () => {
  for (const compact of [true, false]) {
    const html = renderMap('1/thm-1.10', compact);
    assert.equal((html.match(/aria-label="Prerequisite Chapter/g) ?? []).length, 2);
    assert.match(html, /Bridge 1\.0/);
    assert.doesNotMatch(html, /Prerequisite Chapter 1 Bridge 1\.0/);
    assert.match(html, /ISI 2019 UGA Q12/);
    assert.match(html, /ISI 2019 UGA Q23/);
    assert.match(html, /Thm 1\.12/);
  }
});

test('Practice Mode gates the map, takeaway and next actions even on single-step alternative solutions', async () => {
  const hooks = registerHooks({
    load(url, context, nextLoad) {
      if (url.endsWith('/katex.min.css')) return { format: 'module', source: '', shortCircuit: true };
      return nextLoad(url, context);
    },
  });
  const { AlgebraicWhiteboard } = await import('../src/components/AlgebraicWhiteboard.tsx')
    .finally(() => hooks.deregister());

  const cases = [
    { id: '1/bridge-1.0', solution: 0 },
    { id: '1/thm-1.10', solution: 0 },
    { id: '6/l1.2', solution: 0 },
    { id: '11/thm-11.17', solution: 0 },
  ] as const;
  const singleStep = [];
  for (const record of ALL_PROOF_ITEMS.filter(item => item.chapter === 1)) {
    const { item } = await loadProof(record);
    for (const [index, alternative] of (item.altSolutions ?? []).entries()) {
      if (alternative.steps.length === 1) singleStep.push({ id: getContentId(item), solution: index + 1 });
    }
  }
  assert.equal(singleStep.length, 8);
  for (const { id, solution } of [...cases, ...singleStep]) {
    const { item } = await loadProof(lookup(id), { view: 'algebraic', solution });
    const steps = solution ? item.altSolutions![solution - 1].steps : item.steps;
    const render = (revealed: boolean) => renderToStaticMarkup(createElement(AlgebraicWhiteboard, {
      item, steps, altSolIdx: solution, practiceMode: true, solutionRevealed: revealed,
      revealAllSteps: false, activeStepIdx: revealed ? steps.length - 1 : 0,
      keyIdeaVisible: false, hoverTag: null, splitMode: item.mode === 'live',
      onSelectStep: noOp, onSelectAltSol: noOp, onTogglePracticeMode: noOp,
      onShowKeyIdea: noOp, onStartStepping: noOp, onRevealAll: noOp, onNavigateRef: noOp,
    }));
    assert.doesNotMatch(render(false), /jumpToDepsBtn|dependency-mini-graph|continueLearningStrip|Key Takeaway|quickCheckCard/, id);
    const revealed = render(true);
    assert.match(revealed, /jumpToDepsBtn/, id);
    assert.match(revealed, /dependency-mini-graph/, id);
    assert.match(revealed, /Key Takeaway/, id);
  }
});
