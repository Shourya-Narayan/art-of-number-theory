import {
  compareContentIds,
  getContentId,
  type ContentId,
} from '../data/contentIdentity';
import type { ProofSummary } from '../data/types';
import {
  CONCEPT_TAXONOMY,
  normalizeConceptText,
  type ConceptDefinition,
} from './conceptSearch';
import {
  getLocalDayKey,
  type ItemLearningSummary,
  type LearningEvent,
} from './learningHistory';
import {
  buildMasteryIndex,
  type ItemMasteryState,
  type ManualProgressInput,
} from './mastery';
import type {
  CreateCustomGuidedSessionParams,
  CustomGuidedSessionEntry,
} from './sessionLifecycle';
import { toSafeItemKey } from '../lib/studyValidation';

export interface DailyStudyActivity {
  dayKey: string;
  label: string;
  studySec: number;
  eventCount: number;
  intensity: 0 | 1 | 2 | 3 | 4;
}

export interface TechniqueMasteryStat {
  conceptId: string;
  label: string;
  shortLabel: string;
  category: ConceptDefinition['category'];
  chapters: readonly number[];
  totalItems: number;
  masteredCount: number;
  practicedCount: number;
  needsReviewCount: number;
  unseenCount: number;
  readinessPct: number;
}

export interface MistakeNotebookEntry {
  item: ProofSummary;
  contentId: ContentId;
  mastery: ItemMasteryState;
  urgencyScore: number;
  reasons: string[];
  lastActivityAtMs: number | null;
}

export interface StudyInsightsSnapshot {
  totalStudyItems: number;
  trackedCount: number;
  masteredCount: number;
  practicedCount: number;
  inProgressCount: number;
  needsReviewCount: number;
  totalStudySec: number;
  independentSolves: number;
  quickCheckFirstAttempts: number;
  quickCheckFirstCorrect: number;
  quickCheckAccuracyPct: number | null;
  activeStudyDays: number;
  currentStreakDays: number;
  bestStreakDays: number;
  heatmap14Days: DailyStudyActivity[];
  techniqueStats: TechniqueMasteryStat[];
  mistakes: MistakeNotebookEntry[];
  bookmarkedCount: number;
  notesCount: number;
}

export interface StudyNoteInput extends ManualProgressInput {
  note?: string;
}

export interface BuildStudyInsightsParams {
  items: readonly ProofSummary[];
  learningSummaries?: Readonly<Record<ContentId, ItemLearningSummary>>;
  learningEvents?: readonly LearningEvent[];
  progressMap?: Readonly<Record<string, StudyNoteInput>>;
  masteryById?: ReadonlyMap<ContentId, ItemMasteryState>;
  concepts?: readonly ConceptDefinition[];
  nowMs?: number;
}

const DAY_MS = 24 * 60 * 60 * 1000;
const SHORT_MONTHS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
] as const;

function sanitizeNowMs(nowMs: number | undefined): number {
  return nowMs !== undefined && Number.isFinite(nowMs) ? Math.trunc(nowMs) : Date.now();
}

function dayKeyFromParts(year: number, monthIndex: number, day: number): string {
  const mm = String(monthIndex + 1).padStart(2, '0');
  const dd = String(day).padStart(2, '0');
  return `${year}-${mm}-${dd}`;
}

function parseDayKeyToUtcNoonMs(dayKey: string): number | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dayKey);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (!Number.isFinite(year) || month < 1 || month > 12 || day < 1 || day > 31) return null;
  const utcMs = Date.UTC(year, month - 1, day, 12, 0, 0);
  const check = new Date(utcMs);
  if (
    check.getUTCFullYear() !== year ||
    check.getUTCMonth() !== month - 1 ||
    check.getUTCDate() !== day
  ) {
    return null;
  }
  return utcMs;
}

function computeIntensity(studySec: number, eventCount: number): 0 | 1 | 2 | 3 | 4 {
  if (studySec <= 0 && eventCount <= 0) return 0;
  if (studySec >= 1800 || eventCount >= 10) return 4;
  if (studySec >= 900 || eventCount >= 5) return 3;
  if (studySec >= 300 || eventCount >= 2) return 2;
  return 1;
}

function computeStreaks(
  activeDayKeys: ReadonlySet<string>,
  todayKey: string
): { currentStreakDays: number; bestStreakDays: number } {
  if (activeDayKeys.size === 0) {
    return { currentStreakDays: 0, bestStreakDays: 0 };
  }

  const sortedDays = Array.from(activeDayKeys)
    .map((key) => ({ key, utcNoon: parseDayKeyToUtcNoonMs(key) }))
    .filter((entry): entry is { key: string; utcNoon: number } => entry.utcNoon !== null)
    .sort((a, b) => a.utcNoon - b.utcNoon);

  if (sortedDays.length === 0) {
    return { currentStreakDays: 0, bestStreakDays: 0 };
  }

  let bestStreak = 1;
  let running = 1;
  for (let i = 1; i < sortedDays.length; i++) {
    const gapDays = Math.round((sortedDays[i].utcNoon - sortedDays[i - 1].utcNoon) / DAY_MS);
    if (gapDays === 1) {
      running++;
      if (running > bestStreak) bestStreak = running;
    } else if (gapDays > 1) {
      running = 1;
    }
  }

  const todayUtc = parseDayKeyToUtcNoonMs(todayKey);
  let currentStreak = 0;
  if (todayUtc !== null) {
    let cursorUtc = activeDayKeys.has(todayKey)
      ? todayUtc
      : todayUtc - DAY_MS;
    while (true) {
      const d = new Date(cursorUtc);
      const key = dayKeyFromParts(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate());
      if (!activeDayKeys.has(key)) break;
      currentStreak++;
      cursorUtc -= DAY_MS;
    }
  }

  return { currentStreakDays: currentStreak, bestStreakDays: bestStreak };
}

function buildHeatmap14Days(
  nowMs: number,
  dailySec: ReadonlyMap<string, number>,
  dailyCount: ReadonlyMap<string, number>
): DailyStudyActivity[] {
  const anchor = new Date(nowMs);
  const baseYear = anchor.getFullYear();
  const baseMonth = anchor.getMonth();
  const baseDay = anchor.getDate();
  const cells: DailyStudyActivity[] = [];

  for (let offset = 13; offset >= 0; offset--) {
    const d = new Date(baseYear, baseMonth, baseDay - offset, 12, 0, 0);
    const dayKey = dayKeyFromParts(d.getFullYear(), d.getMonth(), d.getDate());
    const studySec = dailySec.get(dayKey) ?? 0;
    const eventCount = dailyCount.get(dayKey) ?? 0;
    cells.push({
      dayKey,
      label: `${SHORT_MONTHS[d.getMonth()]} ${d.getDate()}`,
      studySec,
      eventCount,
      intensity: computeIntensity(studySec, eventCount),
    });
  }

  return cells;
}

const techniqueMapCache = new WeakMap<
  readonly ProofSummary[],
  WeakMap<readonly ConceptDefinition[], ReadonlyMap<string, readonly ProofSummary[]>>
>();

function mapItemsToTechniques(
  rawItems: readonly ProofSummary[],
  studyItems: readonly ProofSummary[],
  concepts: readonly ConceptDefinition[]
): ReadonlyMap<string, readonly ProofSummary[]> {
  let byConcepts = techniqueMapCache.get(rawItems);
  if (byConcepts) {
    const cached = byConcepts.get(concepts);
    if (cached) return cached;
  } else {
    byConcepts = new WeakMap();
    techniqueMapCache.set(rawItems, byConcepts);
  }

  const byConcept = new Map<string, ProofSummary[]>();
  for (const c of concepts) {
    byConcept.set(c.id, []);
  }

  const normalizedKeywords = concepts.map((c) => ({
    concept: c,
    starters: new Set<ContentId>(c.starterIds),
    chapters: new Set<number>(c.chapters),
    keywords: c.keywords.map((kw) => normalizeConceptText(kw)).filter((kw) => kw.length >= 2),
  }));

  for (const item of studyItems) {
    const cid = getContentId(item);
    const hay = normalizeConceptText(`${item.title} ${item.source ?? ''}`);
    let matchedAny = false;

    for (const entry of normalizedKeywords) {
      const isStarter = entry.starters.has(cid);
      const inChapter = entry.chapters.has(item.chapter);
      let kwHits = 0;
      for (const kw of entry.keywords) {
        if (hay.includes(kw)) kwHits++;
      }
      if (isStarter || (inChapter && kwHits >= 1) || kwHits >= 2) {
        byConcept.get(entry.concept.id)?.push(item);
        matchedAny = true;
      }
    }

    // Ensure every study item contributes to at least one chapter-aligned technique bucket.
    if (!matchedAny) {
      const fallback = normalizedKeywords.find((entry) => entry.chapters.has(item.chapter));
      if (fallback) {
        byConcept.get(fallback.concept.id)?.push(item);
      }
    }
  }

  byConcepts.set(concepts, byConcept);
  return byConcept;
}

/**
 * Computes a learner-isolated analytics snapshot covering study streaks, 14-day activity
 * heatmap, 23-technique mastery readiness, and an auto-curated Mistake Notebook.
 */
export function buildStudyInsights({
  items,
  learningSummaries,
  learningEvents = [],
  progressMap,
  masteryById: providedMasteryById,
  concepts = CONCEPT_TAXONOMY,
  nowMs,
}: BuildStudyInsightsParams): StudyInsightsSnapshot {
  const safeNowMs = sanitizeNowMs(nowMs);
  const studyItems = items.filter((item) => item.chapter !== 12 && item.kind !== 'Ref');
  // Pass `items` directly (e.g. ALL_PROOF_ITEMS) so buildMasteryIndex hits the shared WeakMap cache.
  const masteryById =
    providedMasteryById ?? buildMasteryIndex(items, learningSummaries, progressMap);

  let trackedCount = 0;
  let masteredCount = 0;
  let practicedCount = 0;
  let inProgressCount = 0;
  let needsReviewCount = 0;
  let totalStudySec = 0;
  let independentSolves = 0;
  let quickCheckFirstAttempts = 0;
  let quickCheckFirstCorrect = 0;
  let bookmarkedCount = 0;
  let notesCount = 0;

  const mistakes: MistakeNotebookEntry[] = [];

  for (const item of studyItems) {
    const cid = getContentId(item);
    const mastery = masteryById.get(cid);
    const summary = learningSummaries?.[cid] ?? mastery?.summary ?? null;
    const progress = progressMap?.[toSafeItemKey(item.chapter, item.id)];

    if (progress?.bookmarked || progress?.status === 'bookmarked') bookmarkedCount++;
    if (typeof progress?.note === 'string' && progress.note.trim().length > 0) notesCount++;

    if (mastery) {
      if (mastery.tier !== 'unseen') trackedCount++;
      if (mastery.tier === 'mastered' && !mastery.needsReview) masteredCount++;
      else if (mastery.tier === 'practiced' && !mastery.needsReview) practicedCount++;
      else if (mastery.tier === 'in_progress' && !mastery.needsReview) inProgressCount++;
      if (mastery.needsReview) needsReviewCount++;
    }

    const reasons: string[] = [];
    let urgencyScore = 0;

    if (summary) {
      totalStudySec += Math.max(0, summary.totalStudySec);
      independentSolves += Math.max(0, summary.independentSolves);
      quickCheckFirstAttempts += Math.max(0, summary.quickCheckFirstAttempts);
      quickCheckFirstCorrect += Math.max(0, summary.quickCheckFirstCorrect);

      if (summary.lastQuickCheckCorrect === false) {
        reasons.push('Missed 1st-try check');
        urgencyScore += 36;
      }
      if (summary.lastAttemptOutcome === 'revealed_solution') {
        reasons.push('Revealed solution');
        urgencyScore += 42;
      } else if (summary.lastAttemptOutcome === 'solved_with_hints') {
        reasons.push('Solved with hints');
        urgencyScore += 24;
      } else if (summary.lastAttemptOutcome === 'skipped') {
        reasons.push('Skipped attempt');
        urgencyScore += 20;
      }
      if (summary.latestConfidence === 1) {
        reasons.push('Shaky confidence');
        urgencyScore += 30;
      }
    }

    if (mastery?.needsReview && reasons.length === 0) {
      reasons.push('Flagged for review');
      urgencyScore += 18;
    }

    if (reasons.length > 0 && mastery) {
      if (item.isPyq) urgencyScore += 10;
      if (item.priority === 'essential' || item.priority === 'both') urgencyScore += 6;
      mistakes.push({
        item,
        contentId: cid,
        mastery,
        urgencyScore,
        reasons,
        lastActivityAtMs: summary?.lastActivityAtMs ?? null,
      });
    }
  }

  mistakes.sort((a, b) => {
    if (b.urgencyScore !== a.urgencyScore) return b.urgencyScore - a.urgencyScore;
    const at = a.lastActivityAtMs ?? 0;
    const bt = b.lastActivityAtMs ?? 0;
    if (bt !== at) return bt - at;
    return compareContentIds(a.contentId, b.contentId);
  });

  const dailySec = new Map<string, number>();
  const dailyCount = new Map<string, number>();
  const activeDayKeys = new Set<string>();

  for (const ev of learningEvents) {
    if (!Number.isFinite(ev.occurredAtMs)) continue;
    const key = getLocalDayKey(ev.occurredAtMs);
    activeDayKeys.add(key);
    dailyCount.set(key, (dailyCount.get(key) ?? 0) + 1);
    if (typeof ev.durationSec === 'number' && Number.isFinite(ev.durationSec) && ev.durationSec > 0) {
      dailySec.set(key, (dailySec.get(key) ?? 0) + Math.trunc(ev.durationSec));
    }
  }

  // Fallback for archived-only summaries when detailed events were compacted away.
  if (learningSummaries) {
    for (const summary of Object.values(learningSummaries)) {
      if (summary?.lastActivityAtMs && Number.isFinite(summary.lastActivityAtMs)) {
        const key = getLocalDayKey(summary.lastActivityAtMs);
        activeDayKeys.add(key);
        if (!dailyCount.has(key)) {
          dailyCount.set(key, 1);
        }
      }
    }
  }

  const todayKey = getLocalDayKey(safeNowMs);
  const { currentStreakDays, bestStreakDays } = computeStreaks(activeDayKeys, todayKey);
  const heatmap14Days = buildHeatmap14Days(safeNowMs, dailySec, dailyCount);

  const itemsByConcept = mapItemsToTechniques(items, studyItems, concepts);
  const techniqueStats: TechniqueMasteryStat[] = concepts.map((concept) => {
    const members = itemsByConcept.get(concept.id) ?? [];
    let cMastered = 0;
    let cPracticed = 0;
    let cReview = 0;
    let cUnseen = 0;
    let scoreSum = 0;

    for (const member of members) {
      const m = masteryById.get(getContentId(member));
      if (!m || m.tier === 'unseen') {
        cUnseen++;
        continue;
      }
      scoreSum += m.score;
      if (m.needsReview) cReview++;
      else if (m.tier === 'mastered') cMastered++;
      else if (m.tier === 'practiced') cPracticed++;
    }

    const readinessPct = members.length > 0 ? Math.round(scoreSum / members.length) : 0;
    return {
      conceptId: concept.id,
      label: concept.label,
      shortLabel: concept.shortLabel,
      category: concept.category,
      chapters: concept.chapters,
      totalItems: members.length,
      masteredCount: cMastered,
      practicedCount: cPracticed,
      needsReviewCount: cReview,
      unseenCount: cUnseen,
      readinessPct,
    };
  });

  const quickCheckAccuracyPct =
    quickCheckFirstAttempts > 0
      ? Math.round((quickCheckFirstCorrect / quickCheckFirstAttempts) * 100)
      : null;

  return {
    totalStudyItems: studyItems.length,
    trackedCount,
    masteredCount,
    practicedCount,
    inProgressCount,
    needsReviewCount,
    totalStudySec,
    independentSolves,
    quickCheckFirstAttempts,
    quickCheckFirstCorrect,
    quickCheckAccuracyPct,
    activeStudyDays: activeDayKeys.size,
    currentStreakDays,
    bestStreakDays,
    heatmap14Days,
    techniqueStats,
    mistakes,
    bookmarkedCount,
    notesCount,
  };
}

/** Builds a guided session payload directly from the learner's Mistake Notebook. */
export function buildMistakeDrillPlan(
  mistakes: readonly MistakeNotebookEntry[],
  maxItems = 6
): CreateCustomGuidedSessionParams | null {
  if (mistakes.length === 0) return null;
  const cap = Math.max(1, Math.min(8, Math.trunc(maxItems)));
  const entries: CustomGuidedSessionEntry[] = mistakes.slice(0, cap).map((entry) => ({
    item: entry.item,
    contentId: entry.contentId,
    roleLabel: entry.reasons[0] ?? 'Mistake Drill',
    reason: entry.reasons.join(' · '),
  }));

  return {
    preset: 'weak_review',
    title: 'Mistake Notebook Drill',
    subtitle: `${entries.length} ${entries.length === 1 ? 'item' : 'items'} needing a clean blind pass`,
    entries,
    maxItems: entries.length,
  };
}

function formatStudyDuration(sec: number): string {
  const safe = Math.max(0, Math.trunc(sec));
  if (safe < 60) return `${safe}s`;
  const mins = Math.floor(safe / 60);
  if (mins < 60) return `${mins}m`;
  const hrs = Math.floor(mins / 60);
  const rem = mins % 60;
  return rem > 0 ? `${hrs}h ${rem}m` : `${hrs}h`;
}

/**
 * Generates a clean, self-contained Markdown study sheet from the learner's insights,
 * mistake notebook, bookmarked proofs, and personal KaTeX notes.
 */
export function buildStudySheetMarkdown(params: {
  items: readonly ProofSummary[];
  insights: StudyInsightsSnapshot;
  progressMap?: Readonly<Record<string, StudyNoteInput>>;
  exportedAtMs?: number;
}): string {
  const { items, insights, progressMap = {}, exportedAtMs = Date.now() } = params;
  const dateStr = getLocalDayKey(exportedAtMs);
  const lines: string[] = [];

  lines.push('# The Art of Number Theory: Personal Study Sheet');
  lines.push(`Generated on ${dateStr}`);
  lines.push('');
  lines.push('## Progress Snapshot');
  lines.push(`- Foreground study time: ${formatStudyDuration(insights.totalStudySec)}`);
  lines.push(`- Current streak: ${insights.currentStreakDays}d (Best: ${insights.bestStreakDays}d across ${insights.activeStudyDays} active days)`);
  lines.push(`- Mastery: ${insights.masteredCount} mastered, ${insights.practicedCount} practiced, ${insights.needsReviewCount} due for review (out of ${insights.totalStudyItems} items)`);
  if (insights.quickCheckAccuracyPct !== null) {
    lines.push(`- First-try quick checks: ${insights.quickCheckFirstCorrect}/${insights.quickCheckFirstAttempts} (${insights.quickCheckAccuracyPct}%)`);
  }
  lines.push('');

  if (insights.mistakes.length > 0) {
    lines.push(`## Mistake Notebook (${insights.mistakes.length})`);
    for (const m of insights.mistakes.slice(0, 30)) {
      lines.push(
        `- **Ch.${m.item.chapter} ${m.item.badge}** (${m.item.title}) [${m.reasons.join('; ')}] \`#ch${m.item.chapter}/${m.item.id}\``
      );
    }
    lines.push('');
  }

  const weakTechniques = [...insights.techniqueStats]
    .filter((t) => t.needsReviewCount > 0 || t.readinessPct > 0)
    .sort((a, b) => a.readinessPct - b.readinessPct || b.needsReviewCount - a.needsReviewCount)
    .slice(0, 8);
  if (weakTechniques.length > 0) {
    lines.push('## Technique Readiness');
    for (const t of weakTechniques) {
      lines.push(
        `- **${t.label}**: ${t.readinessPct}% readiness (${t.masteredCount} mastered, ${t.needsReviewCount} review, ${t.totalItems} items)`
      );
    }
    lines.push('');
  }

  const notedAndBookmarked = items.filter((item) => {
    if (item.chapter === 12 || item.kind === 'Ref') return false;
    const doc = progressMap[toSafeItemKey(item.chapter, item.id)];
    if (!doc) return false;
    return Boolean(
      doc.bookmarked ||
        doc.status === 'bookmarked' ||
        (typeof doc.note === 'string' && doc.note.trim().length > 0)
    );
  });

  if (notedAndBookmarked.length > 0) {
    lines.push(`## Bookmarks & Personal Notes (${notedAndBookmarked.length})`);
    for (const item of notedAndBookmarked) {
      const doc = progressMap[toSafeItemKey(item.chapter, item.id)];
      const tags: string[] = [];
      if (doc?.bookmarked || doc?.status === 'bookmarked') tags.push('Bookmarked');
      if (doc?.status && doc.status !== 'bookmarked') tags.push(doc.status);
      lines.push(
        `### Ch.${item.chapter} · ${item.badge}: ${item.title}${tags.length > 0 ? ` (${tags.join(', ')})` : ''}`
      );
      lines.push(`Link: \`#ch${item.chapter}/${item.id}\``);
      const trimmedNote = typeof doc?.note === 'string' ? doc.note.trim() : '';
      if (trimmedNote) {
        lines.push('');
        lines.push(trimmedNote);
      }
      lines.push('');
    }
  }

  return lines.join('\n').trimEnd() + '\n';
}
