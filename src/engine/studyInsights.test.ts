import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { atlasEntries } from '../data/atlasEntries';
import { type ContentId } from '../data/contentIdentity';
import { toSafeItemKey } from '../lib/studyValidation';
import { CONCEPT_TAXONOMY } from './conceptSearch';
import {
  type ItemLearningSummary,
  type LearningEvent,
} from './learningHistory';
import { createCustomGuidedSessionState } from './sessionLifecycle';
import {
  buildMistakeDrillPlan,
  buildStudyInsights,
  buildStudySheetMarkdown,
} from './studyInsights';

const DAY_MS = 24 * 60 * 60 * 1000;

function makeSummary(
  contentId: ContentId,
  overrides: Partial<ItemLearningSummary>
): ItemLearningSummary {
  return {
    contentId,
    visitCount: 1,
    totalStudySec: 60,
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
    lastIndependentSolveAtMs: null,
    latestConfidence: null,
    latestConfidenceAtMs: null,
    firstSeenAtMs: 1_760_000_000_000,
    lastActivityAtMs: 1_760_000_000_000,
    distinctStudyDays: 1,
    ...overrides,
  };
}

test('studyInsights stays pure (zero React, DOM, or Firebase imports) and obeys prose hygiene', () => {
  const source = fs.readFileSync(
    path.resolve(process.cwd(), 'src/engine/studyInsights.ts'),
    'utf8'
  );
  assert.doesNotMatch(source, /\bfrom\s+['"](react|react-dom|firebase|katex)/);
  assert.doesNotMatch(source, /\b(window|document|localStorage)\b/);
  assert.equal(source.includes('\u2014'), false);
});

test('buildStudyInsights computes streaks, 14-day heatmap, 19-technique readiness, and mistake notebook', () => {
  const nowMs = new Date(2026, 4, 15, 14, 0, 0).getTime();
  const summaries: Record<ContentId, ItemLearningSummary> = {
    '1/thm-1.10': makeSummary('1/thm-1.10', {
      visitCount: 3,
      totalStudySec: 420,
      quickCheckFirstAttempts: 1,
      quickCheckFirstCorrect: 1,
      lastQuickCheckCorrect: true,
      lastQuickCheckAtMs: nowMs - DAY_MS,
      practiceAttempts: 2,
      independentSolves: 2,
      lastAttemptOutcome: 'solved_independent',
      lastIndependentSolveAtMs: nowMs,
      latestConfidence: 3,
      latestConfidenceAtMs: nowMs,
      lastActivityAtMs: nowMs,
      distinctStudyDays: 3,
    }),
    '8/thm-8.9': makeSummary('8/thm-8.9', {
      visitCount: 2,
      totalStudySec: 300,
      quickCheckFirstAttempts: 1,
      quickCheckFirstCorrect: 0,
      lastQuickCheckCorrect: false,
      lastQuickCheckAtMs: nowMs - DAY_MS,
      practiceAttempts: 1,
      revealedAttempts: 1,
      lastAttemptOutcome: 'revealed_solution',
      latestConfidence: 1,
      latestConfidenceAtMs: nowMs - DAY_MS,
      lastActivityAtMs: nowMs - DAY_MS,
      distinctStudyDays: 1,
    }),
    '4/thm-4.7': makeSummary('4/thm-4.7', {
      visitCount: 1,
      totalStudySec: 180,
      practiceAttempts: 1,
      hintedSolves: 1,
      lastAttemptOutcome: 'solved_with_hints',
      lastActivityAtMs: nowMs - 2 * DAY_MS,
    }),
  };

  const events: LearningEvent[] = [
    {
      eventId: 'evt_day0',
      ownerId: 'guest',
      contentId: '1/thm-1.10',
      itemKey: toSafeItemKey(1, 'thm-1.10'),
      chapter: 1,
      kind: 'study_visit',
      occurredAtMs: nowMs,
      durationSec: 420,
      schemaVersion: 1,
    },
    {
      eventId: 'evt_day1',
      ownerId: 'guest',
      contentId: '8/thm-8.9',
      itemKey: toSafeItemKey(8, 'thm-8.9'),
      chapter: 8,
      kind: 'practice_attempt',
      outcome: 'revealed_solution',
      occurredAtMs: nowMs - DAY_MS,
      durationSec: 300,
      schemaVersion: 1,
    },
    {
      eventId: 'evt_day2',
      ownerId: 'guest',
      contentId: '4/thm-4.7',
      itemKey: toSafeItemKey(4, 'thm-4.7'),
      chapter: 4,
      kind: 'practice_attempt',
      outcome: 'solved_with_hints',
      occurredAtMs: nowMs - 2 * DAY_MS,
      durationSec: 180,
      schemaVersion: 1,
    },
    {
      eventId: 'evt_old_streak_a',
      ownerId: 'guest',
      contentId: '1/thm-1.10',
      itemKey: toSafeItemKey(1, 'thm-1.10'),
      chapter: 1,
      kind: 'study_time',
      occurredAtMs: nowMs - 8 * DAY_MS,
      durationSec: 600,
      schemaVersion: 1,
    },
  ];

  const progressMap = {
    [toSafeItemKey(1, 'thm-1.10')]: {
      status: 'mastered' as const,
      bookmarked: true,
      note: 'Carve $b \\times b$ squares repeatedly.',
      updatedAtMs: nowMs,
    },
  };

  const insights = buildStudyInsights({
    items: atlasEntries,
    learningSummaries: summaries,
    learningEvents: events,
    progressMap,
    nowMs,
  });

  assert.equal(insights.totalStudyItems, 526);
  assert.equal(insights.totalStudySec, 900);
  assert.equal(insights.independentSolves, 2);
  assert.equal(insights.quickCheckFirstAttempts, 2);
  assert.equal(insights.quickCheckFirstCorrect, 1);
  assert.equal(insights.quickCheckAccuracyPct, 50);
  assert.equal(insights.currentStreakDays, 3);
  assert.equal(insights.bestStreakDays, 3);
  assert.equal(insights.activeStudyDays, 4);
  assert.equal(insights.bookmarkedCount, 1);
  assert.equal(insights.notesCount, 1);

  assert.equal(insights.heatmap14Days.length, 14);
  assert.equal(insights.heatmap14Days[13].studySec, 420);
  assert.equal(insights.heatmap14Days[13].intensity, 2);
  assert.equal(insights.heatmap14Days[12].studySec, 300);

  assert.equal(insights.techniqueStats.length, CONCEPT_TAXONOMY.length);
  const lteStat = insights.techniqueStats.find((t) => t.conceptId === 'lte-zsigmondy');
  assert.ok(lteStat && lteStat.needsReviewCount >= 1);

  assert.equal(insights.mistakes.length, 2);
  assert.equal(insights.mistakes[0].contentId, '8/thm-8.9');
  assert.ok(insights.mistakes[0].reasons.includes('Missed 1st-try check'));
  assert.ok(insights.mistakes[0].reasons.includes('Revealed solution'));
  assert.ok(insights.mistakes[0].reasons.includes('Shaky confidence'));
  assert.equal(insights.mistakes[1].contentId, '4/thm-4.7');

  const drill = buildMistakeDrillPlan(insights.mistakes, 4);
  assert.ok(drill);
  const queue = createCustomGuidedSessionState({ ...drill, nowMs });
  assert.ok(queue);
  assert.deepEqual(
    queue.items.map((x) => x.contentId),
    ['8/thm-8.9', '4/thm-4.7']
  );

  const md = buildStudySheetMarkdown({
    items: atlasEntries,
    insights,
    progressMap,
    exportedAtMs: nowMs,
  });
  assert.equal(md.includes('\u2014'), false);
  assert.match(md, /# The Art of Number Theory: Personal Study Sheet/);
  assert.match(md, /Mistake Notebook \(2\)/);
  assert.match(md, /#ch8\/thm-8\.9/);
  assert.match(md, /Carve \$b \\times b\$ squares repeatedly\./);
});

test('buildStudyInsights handles completely empty learner state cleanly', () => {
  const insights = buildStudyInsights({
    items: atlasEntries,
    nowMs: 1_760_000_000_000,
  });
  assert.equal(insights.trackedCount, 0);
  assert.equal(insights.currentStreakDays, 0);
  assert.equal(insights.bestStreakDays, 0);
  assert.equal(insights.quickCheckAccuracyPct, null);
  assert.equal(insights.mistakes.length, 0);
  assert.equal(insights.heatmap14Days.length, 14);
  assert.equal(buildMistakeDrillPlan(insights.mistakes), null);
});

test('buildStudyInsights includes manual Review Soon bookmarks without summaries and avoids double-counting inProgressCount', () => {
  const nowMs = 1_760_000_000_000;
  const insights = buildStudyInsights({
    items: atlasEntries,
    progressMap: {
      [toSafeItemKey(1, 'thm-1.10')]: {
        status: 'bookmarked',
        bookmarked: true,
        updatedAtMs: nowMs,
      },
    },
    nowMs,
  });
  assert.equal(insights.needsReviewCount, 1);
  assert.equal(insights.inProgressCount, 0);
  assert.equal(insights.mistakes.length, 1);
  assert.equal(insights.mistakes[0].contentId, '1/thm-1.10');
  assert.deepEqual(insights.mistakes[0].reasons, ['Flagged for review']);
});
