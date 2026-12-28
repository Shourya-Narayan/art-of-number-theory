import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { resolveMatches } from '../scripts/ai-inspect.mjs';
import {
  auditCurriculum,
  buildIdentityCompatibilitySnapshot,
  formatAuditReport,
  loadRepoAuditInput,
  type AuditInput,
  type CompatibilityFixture,
} from '../scripts/curriculumAudit.ts';
import { validateCurriculumSchema } from '../scripts/curriculumValidation.ts';
import { ALL_PROOF_ITEMS, ITEMS_BY_CHAPTER, resolveProofItem } from '../src/data/catalogIndex.ts';
import { getContentId } from '../src/data/contentIdentity.ts';
import {
  loadChapterBundleModules,
  loadProof,
  preloadInitialProof,
  resolveProofSections,
} from '../src/data/loadProof.ts';
import { CURRICULUM_SCHEMA_VERSION, type ProofSummary } from '../src/data/types.ts';
import { formatHash, parseHash } from '../src/engine/math/routing.ts';
import { getProofNeighborhood, getProofNodeKey } from '../src/engine/proofGraph.ts';
import {
  loadLocalProgress,
  loadProofInk,
  LOCAL_INK_STORAGE_KEY,
  LOCAL_PROGRESS_STORAGE_KEY,
  saveLocalProgressEntry,
  type StorageLike,
} from '../src/lib/localStudyStore.ts';
import { BLUEPRINT_LIMITS, toSafeItemKey } from '../src/lib/studyValidation.ts';
import { addedCurriculumItems, addedLiveUpgrades, retiredCurriculumItems } from './fixtures/phase1-relations.ts';

const FIXTURE_PATH = path.resolve(process.cwd(), 'tests', 'fixtures', 'phase1-baseline.json');

test('the inspector resolves each canonical ID and saved hash to exactly one source item', () => {
  const fixture = JSON.parse(fs.readFileSync(FIXTURE_PATH, 'utf8')) as CompatibilityFixture;
  const matchedIds = (query: string) => resolveMatches(query).matches.map(getContentId);
  for (const { contentId, publicHash } of fixture.items) {
    if (contentId in retiredCurriculumItems) {
      assert.deepEqual(matchedIds(contentId), [], `Retired item ${contentId} should not remain in catalog`);
      continue;
    }
    assert.deepEqual(matchedIds(contentId), [contentId], contentId);
    assert.deepEqual(matchedIds(publicHash), [contentId], publicHash);
  }
  for (const { contentId, legacyHash } of fixture.aliases) {
    assert.deepEqual(matchedIds(`${legacyHash}@2?view=split`), [contentId], legacyHash);
  }
  assert.deepEqual(matchedIds('12/l2.9'), []);
  assert.deepEqual(matchedIds('#ch12/euclid-tiling'), []);
  const repeated = fixture.repeatedLocalIds.find((entry) => entry.localId === 'l2.9');
  assert.ok(repeated);
  assert.deepEqual(new Set(matchedIds('l2.9')), new Set(repeated.contentIds));
});

function createMemoryStorage(initial?: Record<string, string>): StorageLike {
  const data = new Map<string, string>(Object.entries(initial ?? {}));
  return {
    getItem: (k) => (data.has(k) ? data.get(k)! : null),
    setItem: (k, v) => {
      data.set(k, v);
    },
    removeItem: (k) => {
      data.delete(k);
    },
  };
}

function cloneAuditInput(base: AuditInput): {
  items: ProofSummary[];
  learningAids: Record<string, unknown>;
  ch12Targets: AuditInput['ch12Targets'][number][];
  pyqRows: AuditInput['pyqRows'][number][];
} {
  return {
    items: base.items.map((it) => ({
      ...it,
      relations: it.relations ? it.relations.map((rel) => ({ ...rel })) : undefined,
    })),
    learningAids: { ...base.learningAids },
    ch12Targets: base.ch12Targets.map((t) => ({ ...t })),
    pyqRows: base.pyqRows.map((p) => ({ ...p })),
  };
}

test('current identity and typed-relation audit reproduces exact curriculum inventory with zero hard failures', () => {
  const report = auditCurriculum(loadRepoAuditInput());

  assert.equal(report.ok, true, `Expected clean curriculum audit:\n${formatAuditReport(report)}`);
  assert.equal(report.counts.items, 552);
  assert.equal(report.counts.liveItems, 63);
  assert.equal(report.counts.distinctAliases, 62);
  assert.equal(report.counts.repeatedLocalIdCount, 28);
  assert.equal(report.counts.repeatedLocalIdItemCount, 232);
  assert.equal(report.counts.storageKeys, 552);
  assert.equal(report.counts.learningAids, 312);
  assert.equal(report.counts.ch12TargetOccurrences, 468);
  assert.deepEqual(report.counts.ch12TargetsBySource, {
    'formula-primary': 11,
    'formula-ref': 118,
    'trigger-target': 42,
    'trigger-ref': 69,
    pyq: 127,
    'sprint-week-live': 26,
    'sprint-day': 75,
  });
  assert.equal(report.counts.pyqRows, 127);
  assert.equal(report.counts.typedRelations, 1057);
  assert.deepEqual(report.counts.typedRelationsByKind, {
    requires: 785,
    appliesTo: 47,
    motivates: 200,
    generalizes: 15,
    alternativeOf: 5,
    commonlyConfusedWith: 5,
  });
  assert.equal(report.counts.requiresEdges, 785);
  assert.equal(report.counts.discoveryRelations, 272);
  assert.equal(report.counts.discoveryOnlyItems, 40);
  assert.equal(report.counts.isolatedItems, 5);
  assert.equal(report.counts.directExamLinkCount, 149);
  assert.equal(report.counts.twoHopExamLinkCount, 164);
  assert.equal(report.counts.twoHopMultiIntermediateCount, 7);

  // Every hard issue bucket must be empty
  assert.deepEqual(report.issues, {
    invalidItemIds: [],
    canonicalIdCollisions: [],
    storageKeyCollisions: [],
    aliasCollisions: [],
    unexpectedLegacyRefs: [],
    typedRelationIssues: [],
    brokenLearningAids: [],
    brokenCh12Targets: [],
    brokenPyqTargets: [],
    brokenConceptTargets: [],
    graphCycles: [],
    forwardRequiresViolations: [],
  });
  assert.equal(report.typedRelationAudit.ok, true);
  assert.equal(report.typedRelationAudit.isAcyclic, true);

  // Human-readable output includes PASS, actual typed-graph counts, and zero em-dashes
  const formatted = formatAuditReport(report);
  assert.ok(formatted.includes('Status: PASS'));
  assert.ok(formatted.includes('552'));
  assert.ok(formatted.includes('1057 (785 requires, 272 discovery)'));
  assert.ok(formatted.includes('149 direct PYQ links | 164 two-hop PYQ links (7 with multiple intermediates)'));
  assert.ok(formatted.includes('40 discovery-only | 5 isolated'));
  assert.equal(formatted.includes('\u2014'), false);
});

test('immutable Stage 1A baseline fixture stays intact outside src/ and every published item, alias, and storage key is preserved', () => {
  assert.equal(fs.existsSync(FIXTURE_PATH), true, `Missing baseline fixture at ${FIXTURE_PATH}`);
  assert.equal(
    path.relative(process.cwd(), FIXTURE_PATH).split(path.sep)[0],
    'tests',
    'Compatibility fixture must stay outside src/ and the browser bundle'
  );

  const rawText = fs.readFileSync(FIXTURE_PATH, 'utf8').replace(/\r\n/g, '\n');
  const baseline = JSON.parse(rawText) as CompatibilityFixture;
  const currentIdentity = buildIdentityCompatibilitySnapshot(loadRepoAuditInput());

  // Every Stage 1A baseline item keeps its exact identity, hash, storage key, and liveModuleId
  // (modulo explicitly reviewed post-Stage-1A LIVE upgrades in addedLiveUpgrades),
  // while post-Stage-1A additions are accounted for strictly by addedCurriculumItems.
  const currentById = new Map(currentIdentity.items.map((item) => [item.contentId, item]));
  const baselineIds = new Set(baseline.items.map((item) => item.contentId));
  for (const baseItem of baseline.items) {
    const retired = retiredCurriculumItems[baseItem.contentId as keyof typeof retiredCurriculumItems];
    if (retired) {
      assert.equal(currentById.has(baseItem.contentId), false, `Retired item ${baseItem.contentId} must be removed`);
      assert.equal(currentById.has(retired.mergedInto), true, `Missing merge target ${retired.mergedInto}`);
      const [chStr, localId] = baseItem.contentId.split('/');
      assert.equal(getContentId(resolveProofItem(Number(chStr), localId)!), retired.mergedInto);
      continue;
    }
    const upgradedLiveId = addedLiveUpgrades[baseItem.contentId as keyof typeof addedLiveUpgrades];
    const expectedItem = upgradedLiveId ? { ...baseItem, liveModuleId: upgradedLiveId } : baseItem;
    assert.deepEqual(currentById.get(baseItem.contentId), expectedItem, `Stage 1A drift on ${baseItem.contentId}`);
  }
  const extraIds = currentIdentity.items
    .map((item) => item.contentId)
    .filter((id) => !baselineIds.has(id))
    .sort();
  assert.deepEqual(extraIds, [...addedCurriculumItems].sort());
  assert.equal(
    currentIdentity.items.length,
    baseline.items.length + addedCurriculumItems.length - Object.keys(retiredCurriculumItems).length
  );

  // Every Stage 1A baseline alias remains intact; extra aliases must match addedLiveUpgrades
  const baselineAliasKeys = new Set(baseline.aliases.map((a) => `${a.contentId}|${a.alias}`));
  const currentBaselineAliases = currentIdentity.aliases.filter((a) =>
    baselineAliasKeys.has(`${a.contentId}|${a.alias}`)
  );
  assert.deepEqual(currentBaselineAliases, baseline.aliases);
  const extraAliases = currentIdentity.aliases
    .filter((a) => !baselineAliasKeys.has(`${a.contentId}|${a.alias}`))
    .map((a) => [a.contentId, a.alias] as const)
    .sort((x, y) => x[0].localeCompare(y[0]));
  const expectedExtraAliases = Object.entries(addedLiveUpgrades).sort((x, y) => x[0].localeCompare(y[0]));
  assert.deepEqual(extraAliases, expectedExtraAliases);
  assert.deepEqual(currentIdentity.repeatedLocalIds, baseline.repeatedLocalIds);

  // Historical Stage 1A baseline snapshot counts remain immutable in the frozen fixture
  assert.equal(baseline.items.length, 531);
  assert.equal(baseline.aliases.length, 55);
  assert.equal(baseline.repeatedLocalIds.length, 28);
  assert.equal(baseline.directedDependencyPairs.length, 995);
  assert.equal(baseline.directExamLinks.length, 188);
  assert.equal(baseline.twoHopExamLinks.length, 309);
  assert.equal(baseline.summary.authoredRefs, 1380);
  assert.equal(baseline.summary.distinctPairs, 995);
  assert.equal(baseline.summary.reciprocalPairs, 385);
  assert.equal(baseline.summary.dependencyDirectionOnlyPairs, 488);
  assert.equal(baseline.summary.reversedOnlyPairs, 122);
});

test('compatibility invariants: repeated local IDs, dotted IDs, renderer aliases, legacy hashes, and Ch.3-to-Ch.11 motivation link', () => {
  const fixture = JSON.parse(fs.readFileSync(FIXTURE_PATH, 'utf8')) as CompatibilityFixture;

  // 1. Repeated local IDs (e.g. l2.9 across Chapters 1, 2, 3 and beyond) resolve distinctly
  const l29Group = fixture.repeatedLocalIds.find((g) => g.localId === 'l2.9');
  assert.ok(l29Group, 'Expected l2.9 in repeatedLocalIds');
  assert.ok(l29Group.contentIds.includes('1/l2.9'));
  assert.ok(l29Group.contentIds.includes('2/l2.9'));
  assert.ok(l29Group.contentIds.includes('3/l2.9'));

  const ch1L29 = resolveProofItem(1, 'l2.9');
  const ch2L29 = resolveProofItem(2, 'l2.9');
  const ch3L29 = resolveProofItem(3, 'l2.9');
  assert.ok(ch1L29 && ch2L29 && ch3L29);
  assert.equal(getProofNodeKey(ch1L29), '1/l2.9');
  assert.equal(getProofNodeKey(ch2L29), '2/l2.9');
  assert.equal(getProofNodeKey(ch3L29), '3/l2.9');
  assert.equal(ch1L29.liveModuleId, 'reachability-cone');
  assert.equal(ch2L29.liveModuleId, 'mod30-wheel');
  assert.notEqual(ch1L29.title, ch2L29.title);
  assert.notEqual(ch2L29.title, ch3L29.title);
  assert.deepEqual(
    [
      toSafeItemKey(ch1L29.chapter, ch1L29.id),
      toSafeItemKey(ch2L29.chapter, ch2L29.id),
      toSafeItemKey(ch3L29.chapter, ch3L29.id),
    ],
    ['ch1_l2_9', 'ch2_l2_9', 'ch3_l2_9']
  );

  // 2. Dotted IDs preserve hash formatting, step, view, solution, and storage key
  const splitHash = formatHash(1, 'thm-1.10', 2, 'split', 1);
  assert.equal(splitHash, '#ch1/thm-1.10@2?view=split&solution=1');
  const parsedSplit = parseHash(splitHash);
  assert.deepEqual(parsedSplit, {
    chapter: 1,
    id: 'thm-1.10',
    step: 2,
    view: 'split',
    solution: 1,
  });
  const euclid = resolveProofItem(parsedSplit.chapter, parsedSplit.id);
  assert.ok(euclid);
  assert.equal(getProofNodeKey(euclid), '1/thm-1.10');
  assert.equal(toSafeItemKey(euclid.chapter, euclid.id), 'ch1_thm-1_10');

  // 3. Every renderer alias and legacy hash resolves to its canonical item and storage key
  for (const aliasEntry of fixture.aliases) {
    const parsedLegacy = parseHash(aliasEntry.legacyHash);
    assert.ok(parsedLegacy, `Failed to parse legacy hash ${aliasEntry.legacyHash}`);
    const resolved = resolveProofItem(parsedLegacy.chapter, parsedLegacy.id);
    assert.ok(resolved, `Failed to resolve legacy hash ${aliasEntry.legacyHash}`);
    assert.equal(
      getProofNodeKey(resolved),
      aliasEntry.contentId,
      `Legacy hash ${aliasEntry.legacyHash} drifted from ${aliasEntry.contentId}`
    );
    assert.equal(
      toSafeItemKey(resolved.chapter, resolved.id),
      aliasEntry.storageKey,
      `Storage key drifted for legacy hash ${aliasEntry.legacyHash}`
    );
  }

  // Legacy hash with step and view preserves query parameters while resolving canonically
  const legacyWithParams = parseHash('#ch1/euclid-tiling@3?view=algebraic');
  assert.deepEqual(legacyWithParams, {
    chapter: 1,
    id: 'euclid-tiling',
    step: 3,
    view: 'algebraic',
  });
  assert.equal(
    getProofNodeKey(resolveProofItem(legacyWithParams.chapter, legacyWithParams.id)!),
    '1/thm-1.10'
  );

  // Self-named live module in Chapter 12 resolves canonically
  const roadmap = resolveProofItem(12, 'nt-roadmap-dag');
  assert.ok(roadmap);
  assert.equal(getProofNodeKey(roadmap), '12/nt-roadmap-dag');

  // 4. Historical Stage 1A Ch.3-to-Ch.11 pair in frozen fixture vs live explicit discovery link
  const pairCh3Ch11 = fixture.directedDependencyPairs.find(
    (p) => p.dependent === '11/thm-11.4' && p.prerequisite === '3/we-3.17'
  );
  assert.deepEqual(pairCh3Ch11, {
    dependent: '11/thm-11.4',
    prerequisite: '3/we-3.17',
    authoring: 'reversed-only',
  });
  const we317 = resolveProofItem(3, 'we-3.17')!;
  const thm114 = resolveProofItem(11, 'thm-11.4')!;
  const we317Hood = getProofNeighborhood(we317);
  const thm114Hood = getProofNeighborhood(thm114);
  assert.equal(we317Hood.dependsOn.some((d) => d.key === '11/thm-11.4'), false);
  assert.equal(we317Hood.usedBy.some((u) => u.key === '11/thm-11.4'), false);
  assert.equal(thm114Hood.dependsOn.some((d) => d.key === '3/we-3.17'), false);
  assert.equal(
    we317Hood.discovery.outgoing.some(
      (link) => link.kind === 'motivates' && link.node.key === '11/thm-11.4'
    ),
    true
  );
  assert.equal(
    thm114Hood.discovery.incoming.some(
      (link) => link.kind === 'motivates' && link.node.key === '3/we-3.17'
    ),
    true
  );

  // 5. Demonstrate why navigation fallback cannot replace strict target checks
  const fallbackHit = resolveProofItem(1, 'deliberately-nonexistent-id');
  assert.equal(
    fallbackHit ? getProofNodeKey(fallbackHit) : null,
    '1/thm-1.10',
    'Navigation fallback still returns the first live item in Chapter 1'
  );
});

test('the initial loader restores every published proof, view, step and alternate solution', async () => {
  const fixture = JSON.parse(fs.readFileSync(FIXTURE_PATH, 'utf8')) as CompatibilityFixture;
  for (const entry of [...fixture.items, ...fixture.aliases]) {
    const address = 'legacyHash' in entry ? entry.legacyHash : entry.publicHash;
    const retired = retiredCurriculumItems[entry.contentId as keyof typeof retiredCurriculumItems];
    const expectedContentId = retired ? retired.mergedInto : entry.contentId;
    const { item, renderer } = await preloadInitialProof(address);
    assert.equal(getProofNodeKey(item), expectedContentId, address);
    if (!retired) {
      assert.equal(toSafeItemKey(item.chapter, item.id), entry.storageKey, address);
    }
    const expectedRendererId =
      'alias' in entry
        ? entry.alias
        : (addedLiveUpgrades[entry.contentId as keyof typeof addedLiveUpgrades] ?? entry.liveModuleId);
    assert.equal(renderer?.id ?? null, expectedRendererId, address);

    const views = renderer ? (['visual', 'split', 'algebraic'] as const) : (['algebraic'] as const);
    const writtenSolutions = [item.steps, ...(item.altSolutions ?? []).map((alt) => alt.steps)];
    const { chapter, id } = parseHash(address)!;
    for (const view of views) {
      const solutions = view === 'visual' && renderer ? [renderer.steps] : writtenSolutions;
      for (const [solution, steps] of solutions.entries()) {
        for (const step of steps.keys()) {
          const hash = formatHash(chapter, id, step, view, solution);
          const restored = await preloadInitialProof(hash);
          assert.equal(getProofNodeKey(restored.item), expectedContentId, hash);
          assert.equal(restored.view, view, hash);
          assert.equal(restored.stepIdx, step, hash);
          assert.equal(restored.solution, solution, hash);
        }
      }
    }
  }
});

test('populated pre-change local progress and ink records reopen cleanly via canonical and legacy hashes', () => {
  const preChangeProgress = {
    'ch1_thm-1_10': {
      itemKey: 'ch1_thm-1_10',
      ownerId: 'local',
      chapter: 1,
      itemId: 'thm-1.10',
      badge: 'Thm 1.10',
      title: 'Euclidean Algorithm',
      status: 'mastered',
      bookmarked: true,
      note: 'Carve b x b squares until r = 0.',
      createdAtMs: 1700000001000,
      updatedAtMs: 1700000005000,
    },
    ch1_l2_9: {
      itemKey: 'ch1_l2_9',
      ownerId: 'local',
      chapter: 1,
      itemId: 'l2.9',
      badge: 'L2.9',
      title: 'Chapter 1 L2.9',
      status: 'in_progress',
      bookmarked: false,
      note: 'Ch.1 vector cone note.',
      createdAtMs: 1700000002000,
      updatedAtMs: 1700000002000,
    },
    ch2_l2_9: {
      itemKey: 'ch2_l2_9',
      ownerId: 'local',
      chapter: 2,
      itemId: 'l2.9',
      badge: 'L2.9',
      title: 'Chapter 2 L2.9',
      status: 'mastered',
      bookmarked: true,
      note: 'Ch.2 mod-30 wheel note.',
      createdAtMs: 1700000003000,
      updatedAtMs: 1700000006000,
    },
    ch3_l2_9: {
      itemKey: 'ch3_l2_9',
      ownerId: 'local',
      chapter: 3,
      itemId: 'l2.9',
      badge: 'L2.9',
      title: 'Chapter 3 L2.9',
      status: 'bookmarked',
      bookmarked: true,
      note: 'Ch.3 repunit note.',
      createdAtMs: 1700000004000,
      updatedAtMs: 1700000004000,
    },
    'ch11_thm-11_4': {
      itemKey: 'ch11_thm-11_4',
      ownerId: 'local',
      chapter: 11,
      itemId: 'thm-11.4',
      badge: 'Thm 11.4',
      title: 'Polynomial Square-Squeezing',
      status: 'in_progress',
      bookmarked: true,
      note: 'Sandwich between consecutive squares.',
      createdAtMs: 1700000007000,
      updatedAtMs: 1700000008000,
    },
  };

  const preChangeInk = {
    'ch1_thm-1_10': {
      updatedAtMs: 1700000009000,
      strokes: [
        {
          tool: 'pen',
          color: 'gold',
          points: [
            [0.1, 0.2],
            [0.5, 0.6],
          ],
        },
      ],
    },
    ch2_l2_9: {
      updatedAtMs: 1700000010000,
      strokes: [
        {
          tool: 'highlight',
          color: 'blue',
          points: [
            [0.25, 0.25],
            [0.75, 0.75],
          ],
        },
      ],
    },
  };

  const storage = createMemoryStorage({
    [LOCAL_PROGRESS_STORAGE_KEY]: JSON.stringify(preChangeProgress),
    [LOCAL_INK_STORAGE_KEY]: JSON.stringify(preChangeInk),
  });

  const loadedProgress = loadLocalProgress(storage);
  assert.equal(Object.keys(loadedProgress).length, 5);

  // Opening via legacy hash #ch1/euclid-tiling recovers the dotted canonical progress and ink
  const legacyEuclid = parseHash('#ch1/euclid-tiling@2?view=split')!;
  const resolvedEuclid = resolveProofItem(legacyEuclid.chapter, legacyEuclid.id)!;
  const euclidKey = toSafeItemKey(resolvedEuclid.chapter, resolvedEuclid.id);
  assert.equal(euclidKey, 'ch1_thm-1_10');
  assert.equal(loadedProgress[euclidKey].note, 'Carve b x b squares until r = 0.');
  assert.equal(loadedProgress[euclidKey].status, 'mastered');
  assert.equal(loadedProgress[euclidKey].createdAtMs, 1700000001000);

  const euclidInk = loadProofInk(euclidKey, 1000, 500, storage);
  assert.equal(euclidInk.length, 1);
  assert.equal(euclidInk[0].color, 'gold');
  assert.equal(euclidInk[0].points[0].x, 100);
  assert.equal(euclidInk[0].points[0].y, 100);

  // Repeated local IDs across chapters stay completely isolated (including legacy aliases)
  const ch1ViaAlias = resolveProofItem(1, 'reachability-cone')!;
  const ch2ViaAlias = resolveProofItem(2, 'mod30-wheel')!;
  const ch3Canonical = resolveProofItem(3, 'l2.9')!;
  const ch1Key = toSafeItemKey(ch1ViaAlias.chapter, ch1ViaAlias.id);
  const ch2Key = toSafeItemKey(ch2ViaAlias.chapter, ch2ViaAlias.id);
  const ch3Key = toSafeItemKey(ch3Canonical.chapter, ch3Canonical.id);

  assert.equal(loadedProgress[ch1Key].note, 'Ch.1 vector cone note.');
  assert.equal(loadedProgress[ch2Key].note, 'Ch.2 mod-30 wheel note.');
  assert.equal(loadedProgress[ch3Key].note, 'Ch.3 repunit note.');
  assert.equal(loadProofInk(ch1Key, 1000, 500, storage).length, 0);
  assert.equal(loadProofInk(ch2Key, 1000, 500, storage).length, 1);

  // Updating Ch.1 l2.9 preserves its createdAtMs and never overwrites Ch.2 or Ch.3 l2.9
  const updated = saveLocalProgressEntry(
    ch1ViaAlias,
    { status: 'mastered', note: 'Updated Ch.1 cone note.' },
    { nowMs: 1700000020000, storage }
  );
  assert.equal(updated.itemKey, 'ch1_l2_9');
  assert.equal(updated.createdAtMs, 1700000002000);
  const reloaded = loadLocalProgress(storage);
  assert.equal(reloaded.ch1_l2_9.note, 'Updated Ch.1 cone note.');
  assert.equal(reloaded.ch2_l2_9.note, 'Ch.2 mod-30 wheel note.');
  assert.equal(reloaded.ch3_l2_9.note, 'Ch.3 repunit note.');
  assert.equal(reloaded['ch11_thm-11_4'].note, 'Sandwich between consecutive squares.');
});

test('negative audit: broken item ID and canonical ID collision fail naming the affected item', () => {
  const base = loadRepoAuditInput();

  // 1. Invalid local ID and out-of-range chapter
  const badIdInput = cloneAuditInput(base);
  badIdInput.items.push({
    ...badIdInput.items[0],
    chapter: 13,
    id: 'bad/id',
    mode: 'algebraic',
    liveModuleId: undefined,
    relations: undefined,
  });
  const badIdReport = auditCurriculum(badIdInput);
  assert.equal(badIdReport.ok, false);
  assert.ok(
    badIdReport.issues.invalidItemIds.some((e) => e.id === 'bad/id' && e.chapter === 13),
    'Expected invalidItemIds to name chapter 13 and bad/id'
  );
  assert.ok(formatAuditReport(badIdReport).includes('bad/id'));

  // 2. Duplicate canonical ID
  const dupIdInput = cloneAuditInput(base);
  dupIdInput.items.push({
    ...dupIdInput.items.find((it) => it.chapter === 1 && it.id === 'thm-1.10')!,
    mode: 'algebraic',
    liveModuleId: undefined,
    relations: undefined,
  });
  const dupIdReport = auditCurriculum(dupIdInput);
  assert.equal(dupIdReport.ok, false);
  assert.ok(
    dupIdReport.issues.canonicalIdCollisions.some((c) => c.key === '1/thm-1.10'),
    'Expected canonicalIdCollisions to name 1/thm-1.10'
  );
});

test('negative audit: wrong-chapter targets, broken relations, and unexpected legacy refs fail strictly without navigation fallback', () => {
  const base = loadRepoAuditInput();
  const mutated = cloneAuditInput(base);

  // Wrong-chapter typed relation + missing typed relation + unexpected legacy refs on 2/thm-2.7
  const thm27 = mutated.items.find((it) => it.chapter === 2 && it.id === 'thm-2.7')!;
  thm27.relations = [
    ...(thm27.relations ?? []),
    { kind: 'requires', target: '2/thm-1.10' },
    { kind: 'requires', target: '2/missing-lemma-99' },
  ];
  (thm27 as { refs?: string[] }).refs = ['ch1/thm-1.10'];

  // Wrong-chapter learning aid key
  mutated.learningAids['2/thm-1.10'] = { whyItWorks: 'Wrong chapter aid.' };

  // Wrong-chapter Ch.12 target + renderer-alias Ch.12 target
  mutated.ch12Targets.push(
    {
      source: 'formula-ref',
      location: 'formula-card:1.row[0].ref[99]',
      chapter: 2,
      targetId: 'thm-1.10',
    },
    {
      source: 'trigger-ref',
      location: 'trigger:1.ref[99]',
      chapter: 1,
      targetId: 'euclid-tiling',
    }
  );

  // Wrong-chapter PYQ metadata target
  mutated.pyqRows.push({
    chapter: 2,
    targetId: 'thm-1.10',
    label: 'Synthetic Wrong-Chapter PYQ',
  });

  const report = auditCurriculum(mutated);
  assert.equal(report.ok, false);

  assert.ok(
    report.issues.unexpectedLegacyRefs.some(
      (issue) => issue.sourceId === '2/thm-2.7' && issue.target === 'ch1/thm-1.10'
    ),
    'Expected unexpected legacy refs on 2/thm-2.7 to fail audit'
  );

  const wrongChRel = report.issues.typedRelationIssues.find(
    (issue) =>
      issue.code === 'wrong-chapter-target' &&
      issue.sourceId === '2/thm-2.7' &&
      issue.target === '2/thm-1.10'
  );
  assert.ok(wrongChRel, 'Expected wrong-chapter typed relation on 2/thm-2.7');
  assert.ok(wrongChRel.message.includes('1/thm-1.10'));

  assert.ok(
    report.issues.typedRelationIssues.some(
      (issue) =>
        issue.code === 'missing-target' &&
        issue.sourceId === '2/thm-2.7' &&
        issue.target === '2/missing-lemma-99'
    ),
    'Expected nonexistent typed relation target on 2/thm-2.7'
  );

  const wrongAid = report.issues.brokenLearningAids.find((a) => a.key === '2/thm-1.10');
  assert.ok(wrongAid, 'Expected wrong-chapter learning aid 2/thm-1.10 to fail');
  assert.ok(wrongAid.reason.includes('1/thm-1.10'));

  const wrongCh12 = report.issues.brokenCh12Targets.find(
    (t) => t.location === 'formula-card:1.row[0].ref[99]'
  );
  assert.ok(wrongCh12, 'Expected wrong-chapter Ch.12 target to fail without fallback');
  assert.ok(wrongCh12.reason.includes('1/thm-1.10'));

  const aliasCh12 = report.issues.brokenCh12Targets.find((t) => t.location === 'trigger:1.ref[99]');
  assert.ok(aliasCh12, 'Expected renderer alias in Ch.12 target to fail strict check');
  assert.ok(aliasCh12.reason.includes('thm-1.10'));

  const wrongPyq = report.issues.brokenPyqTargets.find((p) => p.label === 'Synthetic Wrong-Chapter PYQ');
  assert.ok(wrongPyq, 'Expected wrong-chapter PYQ row to fail strict check');
  assert.ok(wrongPyq.reason.includes('1/thm-1.10'));
});

test('malformed identity fields report the affected row instead of crashing the indexer', () => {
  const item = {
    chapter: 1,
    id: 'sample',
    mode: 'algebraic',
    kind: 'Thm',
    stage: 'Thm',
    badge: 'Thm',
    title: 'Sample',
  } satisfies ProofSummary;
  const malformed = [
    { ...item, id: undefined },
    { ...item, id: 42 },
    { ...item, chapter: 13 },
    { ...item, mode: 'live', liveModuleId: 7 },
  ] as unknown as ProofSummary[];
  const report = validateCurriculumSchema({
    schemaVersion: CURRICULUM_SCHEMA_VERSION,
    items: malformed,
    renderers: [],
    learningAids: {},
    ch12Targets: [],
    pyqRows: [],
  });
  assert.equal(report.ok, false);
  const fields = report.issues.map((issue) => [issue.sourceId, issue.field, issue.target]);
  assert.ok(fields.some(([source, field]) => source === 'items[0]' && field === 'id'));
  assert.ok(fields.some(([, field, target]) => field === 'id' && target === '42'));
  assert.ok(fields.some(([, field, target]) => field === 'chapter' && target === '13'));
  assert.ok(
    fields.some(
      ([source, field, target]) =>
        source === '1/sample' && field === 'liveModuleId' && target === '7'
    )
  );
});

test('a published ID must survive progress storage even without a key collision', () => {
  const item: ProofSummary = {
    chapter: 1,
    id: 'a'.repeat(BLUEPRINT_LIMITS.itemIdMax),
    mode: 'algebraic',
    kind: 'Thm',
    stage: 'Thm',
    badge: 'Thm',
    title: 'Storage limit',
  };
  const input = { items: [item], learningAids: {}, pyqRows: [], ch12Targets: [] };
  assert.equal(auditCurriculum(input).ok, true);
  const storage = createMemoryStorage();
  const saved = saveLocalProgressEntry(item, { note: 'Reopen me' }, { storage });
  assert.equal(loadLocalProgress(storage)[saved.itemKey].itemId, item.id);

  const tooLong = { ...item, id: item.id + 'b' };
  const report = auditCurriculum({ ...input, items: [tooLong] });
  assert.equal(report.ok, false);
  assert.deepEqual(report.issues.storageKeyCollisions, []);
  assert.deepEqual(
    report.issues.invalidItemIds.map((issue) => issue.id),
    [tooLong.id]
  );
});

test('negative audit: sanitized storage key collisions fail naming both colliding items', () => {
  const base = loadRepoAuditInput();

  // Case 1: dotted ID vs underscored ID sanitize to the same Firestore/localStorage key
  const dotVsUnderscore = cloneAuditInput(base);
  const template = dotVsUnderscore.items[0];
  dotVsUnderscore.items.push({
    ...template,
    chapter: 1,
    id: 'thm-1_10',
    mode: 'algebraic',
    liveModuleId: undefined,
    relations: undefined,
  });
  const report1 = auditCurriculum(dotVsUnderscore);
  assert.equal(report1.ok, false);
  const col1 = report1.issues.storageKeyCollisions.find((c) => c.key === 'ch1_thm-1_10');
  assert.ok(col1, 'Expected storageKeyCollisions to report ch1_thm-1_10');
  assert.deepEqual(col1.items, ['1/thm-1.10', '1/thm-1_10']);

  const truncation = cloneAuditInput(base);
  const longPrefix = `long-${'a'.repeat(92)}`;
  truncation.items.push(
    {
      ...template,
      chapter: 1,
      id: `${longPrefix}-1`,
      mode: 'algebraic',
      liveModuleId: undefined,
      relations: undefined,
    },
    {
      ...template,
      chapter: 1,
      id: `${longPrefix}-2`,
      mode: 'algebraic',
      liveModuleId: undefined,
      relations: undefined,
    }
  );
  const report2 = auditCurriculum(truncation);
  assert.equal(report2.ok, false);
  assert.deepEqual(
    report2.issues.invalidItemIds.map((issue) => issue.id),
    [`${longPrefix}-1`, `${longPrefix}-2`]
  );
  assert.deepEqual(report2.issues.canonicalIdCollisions, []);
  assert.equal(report2.issues.storageKeyCollisions.length, 1);
  assert.deepEqual(report2.issues.storageKeyCollisions[0].items, [
    `1/${longPrefix}-1`,
    `1/${longPrefix}-2`,
  ]);
});

test('negative audit: ambiguous targets, alias collisions, self/duplicate relations, and forward requires fail with affected items named', () => {
  const base = loadRepoAuditInput();
  const mutated = cloneAuditInput(base);

  // Ambiguous unqualified target on 12/exam-playbook
  const playbook = mutated.items.find((it) => it.chapter === 12 && it.id === 'exam-playbook')!;
  playbook.relations = [{ kind: 'requires', target: 'l2.9' as unknown as `${number}/${string}` }];

  // Alias collision: duplicate liveModuleId + alias colliding with another canonical ID
  const thm112 = mutated.items.find((it) => it.chapter === 1 && it.id === 'thm-1.12')!;
  thm112.liveModuleId = 'euclid-tiling';

  const thm113 = mutated.items.find((it) => it.chapter === 1 && it.id === 'thm-1.13')!;
  thm113.liveModuleId = 'thm-1.10';

  // Self-relation, duplicate relation, and forward-chapter requires on 1/thm-1.10
  const thm110 = mutated.items.find((it) => it.chapter === 1 && it.id === 'thm-1.10')!;
  thm110.relations = [
    ...(thm110.relations ?? []),
    { kind: 'requires', target: '1/thm-1.10' },
    { kind: 'requires', target: '1/lem-1.9' },
    { kind: 'requires', target: '2/thm-2.7' },
  ];

  const report = auditCurriculum(mutated);
  assert.equal(report.ok, false);

  const ambig = report.issues.typedRelationIssues.find(
    (issue) =>
      issue.code === 'ambiguous-target' &&
      issue.sourceId === '12/exam-playbook' &&
      issue.target === 'l2.9'
  );
  assert.ok(ambig, 'Expected ambiguous unqualified target l2.9 from 12/exam-playbook to fail');
  assert.ok(ambig.message.includes('1/l2.9'));
  assert.ok(ambig.message.includes('2/l2.9'));
  assert.ok(ambig.message.includes('3/l2.9'));

  assert.ok(
    report.issues.aliasCollisions.some(
      (c) =>
        c.alias === 'euclid-tiling' &&
        c.items.includes('1/thm-1.10') &&
        c.items.includes('1/thm-1.12')
    ),
    'Expected duplicate liveModuleId collision for euclid-tiling'
  );
  assert.ok(
    report.issues.aliasCollisions.some(
      (c) =>
        c.alias === 'thm-1.10' &&
        c.items.includes('1/thm-1.10') &&
        c.items.includes('1/thm-1.13')
    ),
    'Expected alias-vs-canonical-ID collision for thm-1.10'
  );

  assert.ok(
    report.issues.typedRelationIssues.some(
      (issue) =>
        issue.code === 'self-relation' &&
        issue.sourceId === '1/thm-1.10' &&
        issue.target === '1/thm-1.10'
    ),
    'Expected self-relation on 1/thm-1.10'
  );
  assert.ok(
    report.issues.typedRelationIssues.some(
      (issue) =>
        issue.code === 'duplicate-relation' &&
        issue.sourceId === '1/thm-1.10' &&
        issue.target === '1/lem-1.9'
    ),
    'Expected duplicate relation 1/thm-1.10 -> 1/lem-1.9'
  );
  assert.ok(
    report.issues.forwardRequiresViolations.includes('1/thm-1.10 requires 2/thm-2.7'),
    'Expected forward-chapter requires violation on 1/thm-1.10'
  );
});

test('per-section loader resolves all 552 catalog items and offline chapter bundles cleanly', async () => {
  for (const summary of ALL_PROOF_ITEMS) {
    const sections = resolveProofSections(summary);
    assert.ok(sections.length >= 1, `Expected at least one section for ${getContentId(summary)}`);
    const loaded = await loadProof(summary);
    assert.equal(getContentId(loaded.item), getContentId(summary));
    if (summary.mode === 'live') {
      assert.equal(loaded.renderer?.id, summary.liveModuleId);
    } else {
      assert.equal(loaded.renderer, null);
    }
  }
  for (let ch = 1; ch <= 12; ch++) {
    const expectedItems = ITEMS_BY_CHAPTER[ch] ?? [];
    const expectedLive = expectedItems.filter((item) => item.mode === 'live').length;
    const bundle = await loadChapterBundleModules(ch);
    assert.equal(bundle.chapter, ch);
    assert.equal(bundle.itemCount, expectedItems.length, `Chapter ${ch} itemCount mismatch`);
    assert.equal(bundle.liveCount, expectedLive, `Chapter ${ch} liveCount mismatch`);
  }
});
