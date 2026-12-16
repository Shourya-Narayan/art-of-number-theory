import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { getContentId, type ContentId } from '../data/contentIdentity';
import type { ItemKind, ProofSummary, TypedRelation } from '../data/types';
import { toSafeItemKey } from '../lib/studyValidation';
import type { ItemLearningSummary } from './learningHistory';
import { buildProofGraph, type ProofGraphIndex } from './proofGraph';
import {
  MASTERY_TIERS,
  assessPrerequisiteReadiness,
  buildMasteryIndex,
  evaluateItemMastery,
  summarizeChapterMastery,
  type ManualProgressInput,
} from './mastery';

function makeItem(
  chapter: number,
  id: string,
  kind: ItemKind,
  relations?: TypedRelation[],
  badge?: string
): ProofSummary {
  const stage =
    kind === 'L1' || kind === 'L2' || kind === 'L3'
      ? kind
      : kind === 'WE'
        ? 'Ex'
        : 'Thm';
  return {
    id,
    chapter,
    badge: badge ?? `${kind} ${id}`,
    title: `Title for ${chapter}/${id}`,
    kind,
    stage,
    mode: 'algebraic',
    ...(relations ? { relations } : {}),
  };
}

function makeSummary(
  contentId: ContentId,
  overrides: Partial<ItemLearningSummary> = {}
): ItemLearningSummary {
  return {
    contentId,
    visitCount: 0,
    totalStudySec: 0,
    quickCheckFirstAttempts: 0,
    quickCheckFirstCorrect: 0,
    lastQuickCheckCorrect: null,
    lastQuickCheckAtMs: null,
    practiceAttempts: 0,
    independentSolves: 0,
    hintedSolves: 0,
    revealedAttempts: 0,
    skippedAttempts: 0,
    lastAttemptOutcome: null,
    lastAttemptAtMs: null,
    lastIndependentSolveAtMs: null,
    latestConfidence: null,
    latestConfidenceAtMs: null,
    firstSeenAtMs: null,
    lastActivityAtMs: null,
    distinctStudyDays: 0,
    ...overrides,
  };
}

test('mastery stays framework-free, wall-clock-free, and obeys repo prose hygiene', () => {
  const sourcePath = path.resolve(process.cwd(), 'src', 'engine', 'mastery.ts');
  const sourceText = fs.readFileSync(sourcePath, 'utf8');

  const staticImports = Array.from(
    sourceText.matchAll(/^\s*import\s+(type\s+)?[\s\S]*?\s+from\s+['"]([^'"]+)['"]\s*;/gm),
    (match) => ({ isTypeOnly: Boolean(match[1]), spec: match[2] })
  );

  assert.deepEqual(
    staticImports.map((entry) => entry.spec).sort(),
    [
      '../data/contentIdentity',
      '../data/types',
      '../lib/studyValidation',
      './learningHistory',
      './proofGraph',
    ]
  );

  const proofGraphImport = staticImports.find((entry) => entry.spec === './proofGraph');
  assert.ok(proofGraphImport);
  assert.equal(proofGraphImport.isTypeOnly, true, 'proofGraph import must be type-only');

  assert.equal(/\bimport\s*\(/.test(sourceText), false);
  assert.equal(/\brequire\s*\(/.test(sourceText), false);

  for (const forbidden of [
    /\breact\b/i,
    /\bfirebase\b/i,
    /\bfirestoreProgress\b/,
    /\bcatalogIndex\b/,
    /\bkatex\b/i,
    /\bwindow\b/,
    /\bdocument\b/,
    /\blocalStorage\b/,
    /\bsessionStorage\b/,
    /['"]node:/,
    /\bDate\s*\./,
    /\bnew\s+Date\b/,
    /\bperformance\b/,
  ]) {
    assert.equal(forbidden.test(sourceText), false, `Forbidden reference matched: ${forbidden}`);
  }

  const emDashChar = String.fromCharCode(0x2014); // em-dash
  assert.equal(sourceText.includes(emDashChar), false, 'em-dash is forbidden');

  const buzzRe = /\b(effortlessly|effortless|superpower|superpowers|crush|crushes|crushed|devastating|seamless|seamlessly)\b/i; // buzzRe
  assert.equal(buzzRe.test(sourceText), false, 'Banned buzzword matched in mastery.ts');
});

test('exports expected tier constants and handles unseen, bookmarks, and passive concept visits honestly', () => {
  assert.deepEqual(MASTERY_TIERS, ['unseen', 'in_progress', 'practiced', 'mastered']);

  const thm = makeItem(1, 'thm-1.10', 'Thm');
  const bridge = makeItem(1, 'bridge-1.0', 'Bridge');
  const thmId = getContentId(thm);

  const unseen = evaluateItemMastery(thm);
  assert.equal(unseen.contentId, thmId);
  assert.equal(unseen.tier, 'unseen');
  assert.equal(unseen.score, 0);
  assert.equal(unseen.needsReview, false);
  assert.equal(unseen.source, 'none');
  assert.equal(unseen.bookmarked, false);
  assert.ok(unseen.reasons.length >= 1);

  const onlyBookmarked = evaluateItemMastery(thm, null, { bookmarked: true });
  assert.equal(onlyBookmarked.tier, 'in_progress');
  assert.equal(onlyBookmarked.score, 10);
  assert.equal(onlyBookmarked.needsReview, false);
  assert.equal(onlyBookmarked.bookmarked, true);
  assert.equal(onlyBookmarked.source, 'manual');

  const manualInProgress = evaluateItemMastery(thm, null, { status: 'in_progress' });
  assert.equal(manualInProgress.tier, 'in_progress');
  assert.equal(manualInProgress.score, 20);
  assert.equal(manualInProgress.needsReview, false);
  assert.equal(manualInProgress.manualStatus, 'in_progress');

  const manualReviewSoon = evaluateItemMastery(thm, null, { status: 'bookmarked' });
  assert.equal(manualReviewSoon.tier, 'in_progress');
  assert.equal(manualReviewSoon.score, 20);
  assert.equal(manualReviewSoon.needsReview, true);

  const singlePassiveThm = evaluateItemMastery(
    thm,
    makeSummary(thmId, {
      visitCount: 1,
      totalStudySec: 45,
      distinctStudyDays: 1,
      firstSeenAtMs: 1_750_000_000_000,
      lastActivityAtMs: 1_750_000_045_000,
    })
  );
  assert.equal(singlePassiveThm.tier, 'in_progress');
  assert.ok(singlePassiveThm.score >= 15 && singlePassiveThm.score <= 58);
  assert.equal(singlePassiveThm.needsReview, false);
  assert.equal(singlePassiveThm.source, 'study');

  const singlePassiveBridge = evaluateItemMastery(
    bridge,
    makeSummary(getContentId(bridge), { visitCount: 1, totalStudySec: 30, distinctStudyDays: 1 })
  );
  assert.equal(singlePassiveBridge.tier, 'in_progress');
  assert.notEqual(singlePassiveBridge.tier, 'mastered');

  const singleVisitQcOnly = evaluateItemMastery(
    thm,
    makeSummary(thmId, {
      visitCount: 1,
      totalStudySec: 50,
      quickCheckFirstAttempts: 1,
      quickCheckFirstCorrect: 1,
      lastQuickCheckCorrect: true,
      lastQuickCheckAtMs: 1_750_000_050_000,
      distinctStudyDays: 1,
    })
  );
  assert.equal(singleVisitQcOnly.tier, 'practiced');
  assert.ok(singleVisitQcOnly.score >= 62 && singleVisitQcOnly.score <= 82);
  assert.equal(singleVisitQcOnly.needsReview, false);

  const qcWithSolid = evaluateItemMastery(
    thm,
    makeSummary(thmId, {
      visitCount: 1,
      totalStudySec: 70,
      quickCheckFirstAttempts: 1,
      quickCheckFirstCorrect: 1,
      lastQuickCheckCorrect: true,
      lastQuickCheckAtMs: 1_750_000_050_000,
      latestConfidence: 3,
      latestConfidenceAtMs: 1_750_000_070_000,
      distinctStudyDays: 1,
    })
  );
  assert.equal(qcWithSolid.tier, 'mastered');
  assert.ok(qcWithSolid.score >= 85 && qcWithSolid.score <= 100);
  assert.equal(qcWithSolid.needsReview, false);

  const qcMultiDay = evaluateItemMastery(
    bridge,
    makeSummary(getContentId(bridge), {
      visitCount: 2,
      totalStudySec: 120,
      quickCheckFirstAttempts: 1,
      quickCheckFirstCorrect: 1,
      lastQuickCheckCorrect: true,
      lastQuickCheckAtMs: 1_750_000_050_000,
      distinctStudyDays: 2,
    })
  );
  assert.equal(qcMultiDay.tier, 'mastered');
  assert.ok(qcMultiDay.score >= 85);
});

test('L1/L2/L3 problems enforce honest mastery across passive visits, hints, struggles, and repeated solves', () => {
  const l1 = makeItem(1, 'l1.1', 'L1');
  const l2 = makeItem(2, 'l2.4', 'L2');
  const l3 = makeItem(3, 'l3.2', 'L3');
  const l1Id = getContentId(l1);
  const l2Id = getContentId(l2);
  const l3Id = getContentId(l3);

  // Passive visits + Solid + QC alone NEVER practice/master a problem
  const passiveProblem = evaluateItemMastery(
    l2,
    makeSummary(l2Id, {
      visitCount: 4,
      totalStudySec: 360,
      quickCheckFirstAttempts: 1,
      quickCheckFirstCorrect: 1,
      lastQuickCheckCorrect: true,
      lastQuickCheckAtMs: 1_750_000_100_000,
      latestConfidence: 3,
      latestConfidenceAtMs: 1_750_000_120_000,
      distinctStudyDays: 3,
    })
  );
  assert.equal(passiveProblem.tier, 'in_progress');
  assert.ok(passiveProblem.score <= 45);
  assert.equal(passiveProblem.needsReview, false);

  // Revealed solution and skipped stay in_progress with needsReview
  for (const outcome of ['revealed_solution', 'skipped'] as const) {
    const struggled = evaluateItemMastery(
      l1,
      makeSummary(l1Id, {
        practiceAttempts: 1,
        revealedAttempts: outcome === 'revealed_solution' ? 1 : 0,
        skippedAttempts: outcome === 'skipped' ? 1 : 0,
        lastAttemptOutcome: outcome,
        lastAttemptAtMs: 1_750_000_100_000,
        lastActivityAtMs: 1_750_000_100_000,
      })
    );
    assert.equal(struggled.tier, 'in_progress');
    assert.equal(struggled.needsReview, true);
    assert.equal(struggled.source, 'practice');
  }

  // Hinted solve only stays in_progress with needsReview
  const hintedOnly = evaluateItemMastery(
    l2,
    makeSummary(l2Id, {
      practiceAttempts: 1,
      hintedSolves: 1,
      lastAttemptOutcome: 'solved_with_hints',
      lastAttemptAtMs: 1_750_000_100_000,
      latestConfidence: 2,
      latestConfidenceAtMs: 1_750_000_110_000,
    })
  );
  assert.equal(hintedOnly.tier, 'in_progress');
  assert.equal(hintedOnly.needsReview, true);
  assert.ok(hintedOnly.score >= 42 && hintedOnly.score <= 58);

  // Single independent solve on 1 day without Solid -> practiced
  const singleSolve = evaluateItemMastery(
    l1,
    makeSummary(l1Id, {
      practiceAttempts: 1,
      independentSolves: 1,
      lastAttemptOutcome: 'solved_independent',
      lastAttemptAtMs: 1_750_000_100_000,
      lastIndependentSolveAtMs: 1_750_000_100_000,
      latestConfidence: 2,
      latestConfidenceAtMs: 1_750_000_110_000,
      distinctStudyDays: 1,
    })
  );
  assert.equal(singleSolve.tier, 'practiced');
  assert.ok(singleSolve.score >= 74 && singleSolve.score <= 82);
  assert.equal(singleSolve.needsReview, false);
  assert.ok(
    singleSolve.reasons.some((r) =>
      r.includes('Solved independently once; revisit on another day or rate Solid to master')
    )
  );

  // Independent solve + Shaky confidence -> capped at in_progress (<= 55) + needsReview
  const solveButShaky = evaluateItemMastery(
    l3,
    makeSummary(l3Id, {
      practiceAttempts: 2,
      independentSolves: 2,
      lastAttemptOutcome: 'solved_independent',
      lastAttemptAtMs: 1_750_000_200_000,
      lastIndependentSolveAtMs: 1_750_000_200_000,
      latestConfidence: 1,
      latestConfidenceAtMs: 1_750_000_210_000,
      distinctStudyDays: 2,
    })
  );
  assert.equal(solveButShaky.tier, 'in_progress');
  assert.ok(solveButShaky.score <= 55);
  assert.equal(solveButShaky.needsReview, true);

  // Independent solve + missed Quick Check -> practiced capped at 68 + needsReview
  const solveMissedQc = evaluateItemMastery(
    l2,
    makeSummary(l2Id, {
      practiceAttempts: 1,
      independentSolves: 1,
      lastAttemptOutcome: 'solved_independent',
      lastAttemptAtMs: 1_750_000_200_000,
      lastIndependentSolveAtMs: 1_750_000_200_000,
      quickCheckFirstAttempts: 1,
      lastQuickCheckCorrect: false,
      lastQuickCheckAtMs: 1_750_000_220_000,
      distinctStudyDays: 1,
    })
  );
  assert.equal(solveMissedQc.tier, 'practiced');
  assert.ok(solveMissedQc.score <= 68);
  assert.equal(solveMissedQc.needsReview, true);

  // Earlier independent solve, newer revealed_solution -> in_progress + needsReview
  const regressedReveal = evaluateItemMastery(
    l1,
    makeSummary(l1Id, {
      practiceAttempts: 2,
      independentSolves: 1,
      revealedAttempts: 1,
      lastAttemptOutcome: 'revealed_solution',
      lastAttemptAtMs: 1_750_000_300_000,
      lastIndependentSolveAtMs: 1_750_000_100_000,
    })
  );
  assert.equal(regressedReveal.tier, 'in_progress');
  assert.equal(regressedReveal.needsReview, true);

  // Earlier independent solve, newer hinted solve -> practiced capped at 60
  const regressedHint = evaluateItemMastery(
    l1,
    makeSummary(l1Id, {
      practiceAttempts: 2,
      independentSolves: 1,
      hintedSolves: 1,
      lastAttemptOutcome: 'solved_with_hints',
      lastAttemptAtMs: 1_750_000_300_000,
      lastIndependentSolveAtMs: 1_750_000_100_000,
      latestConfidence: 2,
      latestConfidenceAtMs: 1_750_000_305_000,
    })
  );
  assert.equal(regressedHint.tier, 'practiced');
  assert.equal(regressedHint.score, 60);
  assert.equal(regressedHint.needsReview, false);

  // Three ways to cement mastered on problems: >=2 solves, >=2 study days, or solve + Solid
  const twoSolves = evaluateItemMastery(
    l1,
    makeSummary(l1Id, {
      practiceAttempts: 2,
      independentSolves: 2,
      lastAttemptOutcome: 'solved_independent',
      lastAttemptAtMs: 1_750_000_200_000,
      lastIndependentSolveAtMs: 1_750_000_200_000,
      distinctStudyDays: 1,
    })
  );
  assert.equal(twoSolves.tier, 'mastered');
  assert.ok(twoSolves.score >= 88);

  const twoDays = evaluateItemMastery(
    l2,
    makeSummary(l2Id, {
      visitCount: 2,
      practiceAttempts: 1,
      independentSolves: 1,
      lastAttemptOutcome: 'solved_independent',
      lastAttemptAtMs: 1_750_100_000_000,
      lastIndependentSolveAtMs: 1_750_100_000_000,
      distinctStudyDays: 2,
    })
  );
  assert.equal(twoDays.tier, 'mastered');
  assert.ok(twoDays.score >= 88);
  assert.equal(twoDays.source, 'combined');

  const solveAndSolid = evaluateItemMastery(
    l3,
    makeSummary(l3Id, {
      practiceAttempts: 1,
      independentSolves: 1,
      lastAttemptOutcome: 'solved_independent',
      lastAttemptAtMs: 1_750_000_100_000,
      lastIndependentSolveAtMs: 1_750_000_100_000,
      latestConfidence: 3,
      latestConfidenceAtMs: 1_750_000_110_000,
      distinctStudyDays: 1,
    })
  );
  assert.equal(solveAndSolid.tier, 'mastered');
  assert.ok(solveAndSolid.score >= 88);
  assert.equal(solveAndSolid.needsReview, false);
});

test('manual mastered attestation obeys timestamp precedence against newer and older struggles', () => {
  const thm = makeItem(1, 'thm-1.10', 'Thm');
  const prob = makeItem(1, 'l1.3', 'L1');
  const thmId = getContentId(thm);
  const probId = getContentId(prob);

  const manualOnly = evaluateItemMastery(prob, null, { status: 'mastered' });
  assert.equal(manualOnly.tier, 'mastered');
  assert.equal(manualOnly.score, 85);
  assert.equal(manualOnly.needsReview, false);
  assert.equal(manualOnly.source, 'manual');

  // Older struggles superseded by a newer manual mastered mark
  const olderNegativeCases: Array<Partial<ItemLearningSummary>> = [
    {
      practiceAttempts: 1,
      revealedAttempts: 1,
      lastAttemptOutcome: 'revealed_solution',
      lastAttemptAtMs: 1_750_000_100_000,
    },
    {
      practiceAttempts: 1,
      skippedAttempts: 1,
      lastAttemptOutcome: 'skipped',
      lastAttemptAtMs: 1_750_000_100_000,
    },
    {
      visitCount: 1,
      latestConfidence: 1,
      latestConfidenceAtMs: 1_750_000_100_000,
    },
    {
      visitCount: 1,
      quickCheckFirstAttempts: 1,
      lastQuickCheckCorrect: false,
      lastQuickCheckAtMs: 1_750_000_100_000,
    },
  ];

  for (const negativeCase of olderNegativeCases) {
    const manualNewer: ManualProgressInput = {
      status: 'mastered',
      updatedAtMs: 1_750_000_200_000,
    };
    const res = evaluateItemMastery(prob, makeSummary(probId, negativeCase), manualNewer);
    assert.equal(res.tier, 'mastered');
    assert.ok(res.score >= 85);
    assert.equal(res.needsReview, false);
  }

  // Newer struggles override an older manual mastered mark to in_progress + needsReview
  const newerNegativeCases: Array<Partial<ItemLearningSummary>> = [
    {
      practiceAttempts: 1,
      revealedAttempts: 1,
      lastAttemptOutcome: 'revealed_solution',
      lastAttemptAtMs: 1_750_000_300_000,
    },
    {
      practiceAttempts: 1,
      skippedAttempts: 1,
      lastAttemptOutcome: 'skipped',
      lastAttemptAtMs: 1_750_000_300_000,
    },
    {
      visitCount: 1,
      latestConfidence: 1,
      latestConfidenceAtMs: 1_750_000_300_000,
    },
    {
      visitCount: 1,
      quickCheckFirstAttempts: 1,
      lastQuickCheckCorrect: false,
      lastQuickCheckAtMs: 1_750_000_300_000,
    },
  ];

  for (const negativeCase of newerNegativeCases) {
    const manualOlder: ManualProgressInput = {
      status: 'mastered',
      updatedAtMs: 1_750_000_100_000,
    };
    const resProb = evaluateItemMastery(prob, makeSummary(probId, negativeCase), manualOlder);
    assert.equal(resProb.tier, 'in_progress');
    assert.equal(resProb.needsReview, true);

    const resThm = evaluateItemMastery(thm, makeSummary(thmId, negativeCase), manualOlder);
    assert.equal(resThm.tier, 'in_progress');
    assert.equal(resThm.needsReview, true);
  }

  // Untimestamped manual mastered cannot bypass Shaky confidence on L1-L3
  const untimestampedShaky = evaluateItemMastery(
    prob,
    makeSummary(probId, {
      practiceAttempts: 1,
      independentSolves: 1,
      lastAttemptOutcome: 'solved_independent',
      lastAttemptAtMs: 1_750_000_200_000,
      lastIndependentSolveAtMs: 1_750_000_200_000,
      latestConfidence: 1,
      latestConfidenceAtMs: 1_750_000_100_000,
    }),
    { status: 'mastered' }
  );
  assert.equal(untimestampedShaky.tier, 'in_progress');
  assert.equal(untimestampedShaky.needsReview, true);
});

test('WE worked examples allow non-punitive reveal and practice solves, and Ref stays non-blocking', () => {
  const we = makeItem(2, 'we-2.1', 'WE');
  const weId = getContentId(we);

  // Revealing steps on a worked example does not flag needsReview
  const weRevealedOnce = evaluateItemMastery(
    we,
    makeSummary(weId, {
      visitCount: 1,
      totalStudySec: 40,
      practiceAttempts: 1,
      revealedAttempts: 1,
      lastAttemptOutcome: 'revealed_solution',
      lastAttemptAtMs: 1_750_000_100_000,
    })
  );
  assert.equal(weRevealedOnce.tier, 'in_progress');
  assert.equal(weRevealedOnce.needsReview, false);

  // Repeated study on WE reaches practiced
  const weStudiedWell = evaluateItemMastery(
    we,
    makeSummary(weId, {
      visitCount: 2,
      totalStudySec: 95,
      distinctStudyDays: 1,
    })
  );
  assert.equal(weStudiedWell.tier, 'practiced');
  assert.equal(weStudiedWell.needsReview, false);

  // Solving a WE independently in practice mode reaches mastered
  const weSolvedIndependent = evaluateItemMastery(
    we,
    makeSummary(weId, {
      visitCount: 1,
      practiceAttempts: 1,
      independentSolves: 1,
      lastAttemptOutcome: 'solved_independent',
      lastAttemptAtMs: 1_750_000_150_000,
      lastIndependentSolveAtMs: 1_750_000_150_000,
    })
  );
  assert.equal(weSolvedIndependent.tier, 'mastered');
  assert.ok(weSolvedIndependent.score >= 85);
  assert.equal(weSolvedIndependent.needsReview, false);

  // Missed Quick Check on WE flags needsReview
  const weMissedQc = evaluateItemMastery(
    we,
    makeSummary(weId, {
      visitCount: 2,
      totalStudySec: 95,
      quickCheckFirstAttempts: 1,
      lastQuickCheckCorrect: false,
      lastQuickCheckAtMs: 1_750_000_160_000,
    })
  );
  assert.equal(weMissedQc.tier, 'in_progress');
  assert.equal(weMissedQc.needsReview, true);

  // Ref behavior
  const ref = makeItem(12, 'formulas', 'Ref');
  const refId = getContentId(ref);

  assert.equal(evaluateItemMastery(ref).tier, 'unseen');

  const refStudied = evaluateItemMastery(ref, makeSummary(refId, { visitCount: 1, totalStudySec: 40 }));
  assert.equal(refStudied.tier, 'in_progress');
  assert.ok(refStudied.score >= 35 && refStudied.score <= 55);
  assert.equal(refStudied.needsReview, false);

  const refShaky = evaluateItemMastery(
    ref,
    makeSummary(refId, {
      visitCount: 1,
      latestConfidence: 1,
      latestConfidenceAtMs: 1_750_000_100_000,
    })
  );
  assert.equal(refShaky.tier, 'in_progress');
  assert.equal(refShaky.needsReview, true);

  const refManual = evaluateItemMastery(ref, null, { status: 'mastered' });
  assert.equal(refManual.tier, 'mastered');
  assert.equal(refManual.score, 90);
});

test('buildMasteryIndex joins summaries by ContentId and progressMap by toSafeItemKey', () => {
  const thm = makeItem(1, 'thm-1.10', 'Thm');
  const prob = makeItem(4, 'l2.5', 'L2');
  const unseen = makeItem(4, 'l1.1', 'L1');

  const thmId = getContentId(thm);
  const probId = getContentId(prob);
  const unseenId = getContentId(unseen);

  const index = buildMasteryIndex(
    [thm, prob, unseen],
    {
      [thmId]: makeSummary(thmId, { visitCount: 1, latestConfidence: 3, latestConfidenceAtMs: 1_750_000_100_000 }),
    },
    {
      [toSafeItemKey(prob.chapter, prob.id)]: {
        status: 'mastered',
        bookmarked: true,
        updatedAtMs: 1_750_000_200_000,
      },
    }
  );

  assert.equal(index.size, 3);
  assert.equal(index.get(thmId)?.tier, 'mastered');
  assert.equal(index.get(probId)?.tier, 'mastered');
  assert.equal(index.get(probId)?.bookmarked, true);
  assert.equal(index.get(probId)?.source, 'manual');
  assert.equal(index.get(unseenId)?.tier, 'unseen');
});

test('assessPrerequisiteReadiness ignores discovery edges, handles deep/diamond DAGs bottom-up, and survives cycles', () => {
  const bridge = makeItem(1, 'bridge-1.0', 'Bridge', undefined, 'Bridge 1.0');
  const thm10 = makeItem(
    1,
    'thm-1.10',
    'Thm',
    [{ kind: 'requires', target: '1/bridge-1.0' }],
    'Thm 1.10'
  );
  const thm12 = makeItem(
    1,
    'thm-1.12',
    'Thm',
    [{ kind: 'requires', target: '1/thm-1.10' }],
    'Thm 1.12'
  );
  const distractor = makeItem(1, 'def-1.99', 'Def', undefined, 'Def 1.99');
  const l25 = makeItem(
    2,
    'l2.5',
    'L2',
    [
      { kind: 'requires', target: '1/thm-1.12' },
      { kind: 'appliesTo', target: '1/def-1.99' },
      { kind: 'motivates', target: '1/def-1.99' },
      { kind: 'generalizes', target: '1/def-1.99' },
      { kind: 'alternativeOf', target: '1/def-1.99' },
      { kind: 'commonlyConfusedWith', target: '1/def-1.99' },
    ],
    'L2.5'
  );

  const items = [bridge, thm10, thm12, distractor, l25];
  const graph = buildProofGraph(items, []);

  // 1. Intermediate mastered node (Thm 1.10) still catches unseen root ancestor (Bridge 1.0)
  //    and Bridge 1.0 strictly precedes Thm 1.12 in weakestFirst; distractor is ignored.
  const masteryPartialChain = buildMasteryIndex(items, {
    '1/thm-1.10': makeSummary('1/thm-1.10', {
      visitCount: 2,
      quickCheckFirstAttempts: 1,
      quickCheckFirstCorrect: 1,
      lastQuickCheckCorrect: true,
      lastQuickCheckAtMs: 1_750_000_100_000,
    }),
  });

  const chainDiag = assessPrerequisiteReadiness(l25, graph, masteryPartialChain);
  assert.equal(chainDiag.itemContentId, '2/l2.5');
  assert.equal(chainDiag.directTotal, 1);
  assert.equal(chainDiag.directReadyCount, 0);
  assert.equal(chainDiag.directUnseenCount, 1);
  assert.equal(chainDiag.status, 'missing_prereqs');
  assert.equal(chainDiag.missingCount, 2);
  assert.deepEqual(
    chainDiag.weakestFirst.map((d) => d.contentId),
    ['1/bridge-1.0', '1/thm-1.12']
  );
  assert.equal(chainDiag.weakestFirst[0].depth, 3);
  assert.equal(chainDiag.weakestFirst[0].isDirect, false);
  assert.equal(chainDiag.weakestFirst[1].depth, 1);
  assert.equal(chainDiag.weakestFirst[1].isDirect, true);
  assert.ok(!chainDiag.weakestFirst.some((d) => d.contentId === '1/def-1.99'));

  // 2. Direct prereq mastered while transitive root is unseen -> status is 'partial'
  const masteryDirectReadyOnly = buildMasteryIndex(items, {
    '1/thm-1.10': makeSummary('1/thm-1.10', {
      visitCount: 1,
      latestConfidence: 3,
      latestConfidenceAtMs: 1_750_000_100_000,
    }),
    '1/thm-1.12': makeSummary('1/thm-1.12', {
      visitCount: 1,
      latestConfidence: 3,
      latestConfidenceAtMs: 1_750_000_100_000,
    }),
  });
  const directReadyDiag = assessPrerequisiteReadiness(l25, graph, masteryDirectReadyOnly);
  assert.equal(directReadyDiag.status, 'partial');
  assert.equal(directReadyDiag.directReadyCount, 1);
  assert.deepEqual(
    directReadyDiag.weakestFirst.map((d) => d.contentId),
    ['1/bridge-1.0']
  );

  // 3. All required ancestors ready -> status 'ready'
  const masteryAllReady = buildMasteryIndex(items, {
    '1/bridge-1.0': makeSummary('1/bridge-1.0', {
      visitCount: 1,
      quickCheckFirstAttempts: 1,
      quickCheckFirstCorrect: 1,
      lastQuickCheckCorrect: true,
      lastQuickCheckAtMs: 1_750_000_100_000,
    }),
    '1/thm-1.10': makeSummary('1/thm-1.10', {
      visitCount: 1,
      latestConfidence: 3,
      latestConfidenceAtMs: 1_750_000_100_000,
    }),
    '1/thm-1.12': makeSummary('1/thm-1.12', {
      visitCount: 1,
      latestConfidence: 3,
      latestConfidenceAtMs: 1_750_000_100_000,
    }),
  });
  const readyDiag = assessPrerequisiteReadiness(l25, graph, masteryAllReady);
  assert.equal(readyDiag.status, 'ready');
  assert.equal(readyDiag.missingCount, 0);
  assert.deepEqual(readyDiag.weakestFirst, []);
  assert.equal(readyDiag.directMasteredCount, 1);
  assert.equal(readyDiag.summaryText, 'All 1 prerequisite ready');

  // 4. No prerequisites -> ready
  const noPrereqDiag = assessPrerequisiteReadiness(bridge, graph, masteryAllReady);
  assert.equal(noPrereqDiag.status, 'ready');
  assert.equal(noPrereqDiag.directTotal, 0);
  assert.equal(noPrereqDiag.summaryText, 'No required prerequisites');

  // 5. Diamond DAG: Root <- {Left (in_progress), Right (unseen)} <- Target
  const root = makeItem(1, 'root', 'Bridge');
  const left = makeItem(1, 'left', 'Thm', [{ kind: 'requires', target: '1/root' }]);
  const right = makeItem(1, 'right', 'Thm', [{ kind: 'requires', target: '1/root' }]);
  const target = makeItem(2, 'target', 'L2', [
    { kind: 'requires', target: '1/left' },
    { kind: 'requires', target: '1/right' },
  ]);
  const diamondItems = [root, left, right, target];
  const diamondGraph = buildProofGraph(diamondItems, []);
  const diamondMastery = buildMasteryIndex(diamondItems, {
    '1/left': makeSummary('1/left', { visitCount: 1, totalStudySec: 40 }),
  });
  const diamondDiag = assessPrerequisiteReadiness(target, diamondGraph, diamondMastery);
  assert.equal(diamondDiag.status, 'partial');
  assert.equal(diamondDiag.directTotal, 2);
  assert.equal(diamondDiag.directReadyCount, 0);
  assert.equal(diamondDiag.directUnseenCount, 1);
  assert.deepEqual(
    diamondDiag.weakestFirst.map((d) => d.contentId),
    ['1/root', '1/right', '1/left']
  );

  // 6. All-needs-review prerequisite summary text
  const reviewMastery = buildMasteryIndex(items, {
    '1/bridge-1.0': makeSummary('1/bridge-1.0', {
      visitCount: 1,
      latestConfidence: 1,
      latestConfidenceAtMs: 1_750_000_100_000,
    }),
    '1/thm-1.10': makeSummary('1/thm-1.10', {
      visitCount: 1,
      quickCheckFirstAttempts: 1,
      lastQuickCheckCorrect: false,
      lastQuickCheckAtMs: 1_750_000_100_000,
    }),
    '1/thm-1.12': makeSummary('1/thm-1.12', {
      visitCount: 1,
      latestConfidence: 1,
      latestConfidenceAtMs: 1_750_000_100_000,
    }),
  });
  const reviewDiag = assessPrerequisiteReadiness(l25, graph, reviewMastery);
  assert.equal(reviewDiag.status, 'partial');
  assert.equal(reviewDiag.directNeedsReviewCount, 1);
  assert.ok(reviewDiag.summaryText.startsWith('Review 3 prerequisites'));

  // 7. Synthetic cycle graph: terminates cleanly, deduplicates, excludes self
  const cycA = makeItem(1, 'cyc-a', 'Thm');
  const cycB = makeItem(1, 'cyc-b', 'Thm');
  const cycTarget = makeItem(2, 'cyc-t', 'L1');
  const nodeA = { key: '1/cyc-a' as ContentId, item: cycA, isTheory: true, isPyq: false, pyqLabels: [] };
  const nodeB = { key: '1/cyc-b' as ContentId, item: cycB, isTheory: true, isPyq: false, pyqLabels: [] };
  const nodeT = { key: '2/cyc-t' as ContentId, item: cycTarget, isTheory: false, isPyq: false, pyqLabels: [] };
  const cycleGraph: Pick<ProofGraphIndex, 'nodesByKey' | 'dependsOnByKey'> = {
    nodesByKey: new Map([
      [nodeA.key, nodeA],
      [nodeB.key, nodeB],
      [nodeT.key, nodeT],
    ]),
    dependsOnByKey: new Map([
      [nodeT.key, [nodeA, nodeA]],
      [nodeA.key, [nodeB, nodeT]],
      [nodeB.key, [nodeA]],
    ]),
  };
  const cycleDiag = assessPrerequisiteReadiness(cycTarget, cycleGraph, new Map());
  assert.equal(cycleDiag.directTotal, 1);
  assert.equal(cycleDiag.weakestFirst.length, 2);
  assert.ok(!cycleDiag.weakestFirst.some((d) => d.contentId === '2/cyc-t'));
});

test('summarizeChapterMastery aggregates counts, averageScore, and weighted readinessFraction', () => {
  const ch1A = makeItem(1, 'a', 'Bridge');
  const ch1B = makeItem(1, 'b', 'Thm');
  const ch1C = makeItem(1, 'c', 'L1');
  const ch1D = makeItem(1, 'd', 'L2');
  const ch12R = makeItem(12, 'r', 'Ref');

  const items = [ch1A, ch1B, ch1C, ch1D, ch12R];
  const mastery = buildMasteryIndex(items, {
    '1/a': makeSummary('1/a', {
      visitCount: 1,
      latestConfidence: 3,
      latestConfidenceAtMs: 1_750_000_100_000,
    }), // mastered
    '1/b': makeSummary('1/b', {
      visitCount: 1,
      quickCheckFirstAttempts: 1,
      quickCheckFirstCorrect: 1,
      lastQuickCheckCorrect: true,
      lastQuickCheckAtMs: 1_750_000_100_000,
    }), // practiced
    '1/c': makeSummary('1/c', {
      practiceAttempts: 1,
      revealedAttempts: 1,
      lastAttemptOutcome: 'revealed_solution',
      lastAttemptAtMs: 1_750_000_100_000,
    }), // in_progress + needsReview
  });

  const summary = summarizeChapterMastery(items, mastery);
  assert.deepEqual(Object.keys(summary), ['1', '12']);

  const ch1 = summary[1];
  assert.equal(ch1.chapter, 1);
  assert.equal(ch1.totalItems, 4);
  assert.equal(ch1.masteredCount, 1);
  assert.equal(ch1.practicedCount, 1);
  assert.equal(ch1.inProgressCount, 1);
  assert.equal(ch1.unseenCount, 1);
  assert.equal(ch1.needsReviewCount, 1);

  const expectedAvg = Math.round(
    (mastery.get('1/a')!.score +
      mastery.get('1/b')!.score +
      mastery.get('1/c')!.score +
      mastery.get('1/d')!.score) /
      4
  );
  assert.equal(ch1.averageScore, expectedAvg);
  assert.equal(ch1.readinessFraction, (1 + 0.5 * 1) / 4);

  const ch12 = summary[12];
  assert.equal(ch12.chapter, 12);
  assert.equal(ch12.totalItems, 1);
  assert.equal(ch12.unseenCount, 1);
  assert.equal(ch12.averageScore, 0);
  assert.equal(ch12.readinessFraction, 0);

  assert.deepEqual(summarizeChapterMastery([], new Map()), {});
});

test('a legacy retry success cannot establish mastery without a successful first try', () => {
  const item = makeItem(1, 'thm-1.10', 'Thm');
  const afterRetry = makeSummary('1/thm-1.10', {
    visitCount: 3, totalStudySec: 90, quickCheckFirstAttempts: 1, quickCheckFirstCorrect: 0,
    lastQuickCheckCorrect: true, lastQuickCheckAtMs: 1_750_000_000_000,
    latestConfidence: 3, distinctStudyDays: 2,
  });
  const evaluated = evaluateItemMastery(item, afterRetry);
  assert.equal(evaluated.needsReview, true);
  assert.notEqual(evaluated.tier, 'mastered');
  assert.equal(evaluateItemMastery(item, {
    ...afterRetry, quickCheckFirstCorrect: 1,
  }).tier, 'mastered');
});
