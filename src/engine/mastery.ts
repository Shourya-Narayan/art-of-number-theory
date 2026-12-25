import { getContentId, compareContentIds, type ContentId } from '../data/contentIdentity';
import type { ItemKind, ProofSummary } from '../data/types';
import { firstAnswerResult, type ItemLearningSummary } from './learningHistory';
import type { ProofGraphIndex } from './proofGraph';
import { toSafeItemKey, type ProgressStatus } from '../lib/studyValidation';

export const MASTERY_TIERS = ['unseen', 'in_progress', 'practiced', 'mastered'] as const;
export type MasteryTier = (typeof MASTERY_TIERS)[number];
export type MasterySource = 'none' | 'study' | 'practice' | 'manual' | 'combined';
export type PrerequisiteReadinessStatus = 'ready' | 'partial' | 'missing_prereqs';

export interface ManualProgressInput {
  status?: ProgressStatus;
  bookmarked?: boolean;
  updatedAtMs?: number;
}

export interface ItemMasteryState {
  contentId: ContentId;
  chapter: number;
  kind: ItemKind;
  tier: MasteryTier;
  score: number;
  needsReview: boolean;
  source: MasterySource;
  manualStatus: ProgressStatus | null;
  bookmarked: boolean;
  reasons: string[];
  summary: ItemLearningSummary | null;
}

export interface PrerequisiteDiagnostic {
  item: ProofSummary;
  contentId: ContentId;
  mastery: ItemMasteryState;
  depth: number;
  isDirect: boolean;
  blockingReason: string;
}

export interface PrerequisiteReadiness {
  itemContentId: ContentId;
  status: PrerequisiteReadinessStatus;
  directTotal: number;
  directReadyCount: number;
  directMasteredCount: number;
  directUnseenCount: number;
  directNeedsReviewCount: number;
  directDiagnostics: PrerequisiteDiagnostic[];
  weakestFirst: PrerequisiteDiagnostic[];
  missingCount: number;
  summaryText: string;
}

export interface ChapterMasterySummary {
  chapter: number;
  totalItems: number;
  masteredCount: number;
  practicedCount: number;
  inProgressCount: number;
  unseenCount: number;
  needsReviewCount: number;
  averageScore: number;
  readinessFraction: number;
}

type GraphNode = ProofGraphIndex['nodesByKey'] extends Map<string, infer N> ? N : never;

interface NormalizedSignals {
  visitCount: number;
  totalStudySec: number;
  quickCheckFirstAttempts: number;
  lastQuickCheckCorrect: boolean | null;
  lastQuickCheckAtMs: number | null;
  practiceAttempts: number;
  independentSolves: number;
  hintedSolves: number;
  lastAttemptOutcome: ItemLearningSummary['lastAttemptOutcome'];
  lastAttemptAtMs: number | null;
  lastIndependentSolveAtMs: number | null;
  latestConfidence: ItemLearningSummary['latestConfidence'];
  latestConfidenceAtMs: number | null;
  lastActivityAtMs: number | null;
  distinctStudyDays: number;
  hasStudySignals: boolean;
  hasPracticeSignals: boolean;
  hasAnyActivity: boolean;
  manualStatus: ProgressStatus | null;
  bookmarked: boolean;
  manualUpdatedAtMs: number | null;
  hasManualMastered: boolean;
  hasManualReviewSoon: boolean;
  hasAnyManualSignal: boolean;
  isNegativeAttemptOutcome: boolean;
  lastShakyConfidenceAtMs: number | null;
  latestNegativeAtMs: number | null;
  hasNegativeSignal: boolean;
  manualOverriddenByNewerStruggle: boolean;
  effectiveManualMastered: boolean;
  manualSupersedesOlderNegative: boolean;
  manualSupersedesHints: boolean;
  source: MasterySource;
}

function clampScore(raw: number): number {
  if (!Number.isFinite(raw)) return 0;
  return Math.max(0, Math.min(100, Math.round(raw)));
}

function isProblemKind(kind: ItemKind): boolean {
  return kind === 'L1' || kind === 'L2' || kind === 'L3';
}

function computeMasterySource(
  hasStudySignals: boolean,
  hasPracticeSignals: boolean,
  hasAnyManualSignal: boolean
): MasterySource {
  const activeCount =
    (hasStudySignals ? 1 : 0) + (hasPracticeSignals ? 1 : 0) + (hasAnyManualSignal ? 1 : 0);
  if (activeCount === 0) return 'none';
  if (activeCount >= 2) return 'combined';
  if (hasStudySignals) return 'study';
  if (hasPracticeSignals) return 'practice';
  return 'manual';
}

function extractSignals(
  kind: ItemKind,
  summary: ItemLearningSummary | null,
  manual: ManualProgressInput | null
): NormalizedSignals {
  const visitCount = summary?.visitCount ?? 0;
  const totalStudySec = summary?.totalStudySec ?? 0;
  const quickCheckFirstAttempts = summary?.quickCheckFirstAttempts ?? 0;
  const lastQuickCheckCorrect = summary ? firstAnswerResult(summary) : null;
  const lastQuickCheckAtMs = summary?.lastQuickCheckAtMs ?? null;
  const practiceAttempts = summary?.practiceAttempts ?? 0;
  const independentSolves = summary?.independentSolves ?? 0;
  const hintedSolves = summary?.hintedSolves ?? 0;
  const lastAttemptOutcome = summary?.lastAttemptOutcome ?? null;
  const lastAttemptAtMs = summary?.lastAttemptAtMs ?? null;
  const lastIndependentSolveAtMs = summary?.lastIndependentSolveAtMs ?? null;
  const latestConfidence = summary?.latestConfidence ?? null;
  const latestConfidenceAtMs = summary?.latestConfidenceAtMs ?? null;
  const lastActivityAtMs = summary?.lastActivityAtMs ?? null;
  const distinctStudyDays = summary?.distinctStudyDays ?? 0;

  const hasStudySignals =
    visitCount > 0 ||
    totalStudySec > 0 ||
    quickCheckFirstAttempts > 0 ||
    latestConfidence !== null;
  const hasPracticeSignals = practiceAttempts > 0;
  const hasAnyActivity = hasStudySignals || hasPracticeSignals;

  const manualStatus = manual?.status ?? null;
  const bookmarked = Boolean(manual?.bookmarked);
  const manualUpdatedAtMs =
    typeof manual?.updatedAtMs === 'number' && Number.isFinite(manual.updatedAtMs)
      ? manual.updatedAtMs
      : null;

  const hasManualMastered = manualStatus === 'mastered';
  const hasManualReviewSoon =
    manualStatus === 'bookmarked' &&
    (manualUpdatedAtMs === null || lastActivityAtMs === null || manualUpdatedAtMs >= lastActivityAtMs);
  const hasAnyManualSignal =
    manualStatus === 'mastered' ||
    manualStatus === 'in_progress' ||
    manualStatus === 'bookmarked' ||
    bookmarked;

  const isNegativeAttemptOutcome =
    kind !== 'WE' &&
    (lastAttemptOutcome === 'revealed_solution' || lastAttemptOutcome === 'skipped');

  const lastQuickCheckWrongAtMs =
    lastQuickCheckCorrect === false ? (lastQuickCheckAtMs ?? lastActivityAtMs) : null;
  const lastNegativeAttemptAtMs = isNegativeAttemptOutcome
    ? (lastAttemptAtMs ?? lastActivityAtMs)
    : null;
  const lastShakyConfidenceAtMs =
    latestConfidence === 1 ? (latestConfidenceAtMs ?? lastActivityAtMs) : null;

  const negativeTimestamps: number[] = [];
  if (lastQuickCheckWrongAtMs !== null) negativeTimestamps.push(lastQuickCheckWrongAtMs);
  if (lastNegativeAttemptAtMs !== null) negativeTimestamps.push(lastNegativeAttemptAtMs);
  if (lastShakyConfidenceAtMs !== null) negativeTimestamps.push(lastShakyConfidenceAtMs);

  const latestNegativeAtMs =
    negativeTimestamps.length > 0 ? Math.max(...negativeTimestamps) : null;
  const hasNegativeSignal =
    latestConfidence === 1 || lastQuickCheckCorrect === false || isNegativeAttemptOutcome;

  const manualOverriddenByNewerStruggle =
    hasManualMastered &&
    hasNegativeSignal &&
    (manualUpdatedAtMs !== null
      ? latestNegativeAtMs !== null && latestNegativeAtMs > manualUpdatedAtMs
      : latestNegativeAtMs === null ||
        lastIndependentSolveAtMs === null ||
        latestNegativeAtMs > lastIndependentSolveAtMs);

  const problemShakyBlocksManualMastered =
    isProblemKind(kind) &&
    latestConfidence === 1 &&
    (manualUpdatedAtMs === null ||
      lastShakyConfidenceAtMs === null ||
      manualUpdatedAtMs <= lastShakyConfidenceAtMs);

  const effectiveManualMastered =
    hasManualMastered && !manualOverriddenByNewerStruggle && !problemShakyBlocksManualMastered;

  const manualSupersedesOlderNegative =
    effectiveManualMastered &&
    manualUpdatedAtMs !== null &&
    (latestNegativeAtMs === null || manualUpdatedAtMs > latestNegativeAtMs);

  const latestAttemptReferenceMs = lastAttemptAtMs ?? lastActivityAtMs;
  const manualSupersedesHints =
    effectiveManualMastered &&
    manualUpdatedAtMs !== null &&
    latestAttemptReferenceMs !== null &&
    manualUpdatedAtMs > latestAttemptReferenceMs;

  return {
    visitCount,
    totalStudySec,
    quickCheckFirstAttempts,
    lastQuickCheckCorrect,
    lastQuickCheckAtMs,
    practiceAttempts,
    independentSolves,
    hintedSolves,
    lastAttemptOutcome,
    lastAttemptAtMs,
    lastIndependentSolveAtMs,
    latestConfidence,
    latestConfidenceAtMs,
    lastActivityAtMs,
    distinctStudyDays,
    hasStudySignals,
    hasPracticeSignals,
    hasAnyActivity,
    manualStatus,
    bookmarked,
    manualUpdatedAtMs,
    hasManualMastered,
    hasManualReviewSoon,
    hasAnyManualSignal,
    isNegativeAttemptOutcome,
    lastShakyConfidenceAtMs,
    latestNegativeAtMs,
    hasNegativeSignal,
    manualOverriddenByNewerStruggle,
    effectiveManualMastered,
    manualSupersedesOlderNegative,
    manualSupersedesHints,
    source: computeMasterySource(hasStudySignals, hasPracticeSignals, hasAnyManualSignal),
  };
}

function appendStruggleReasons(reasons: string[], s: NormalizedSignals): void {
  if (s.manualOverriddenByNewerStruggle) {
    reasons.push('Recent struggle requires review after manual mastery mark');
  }
  if (s.hasManualReviewSoon) {
    reasons.push('Flagged for review soon');
  }
  if (!s.manualSupersedesOlderNegative) {
    if (s.latestConfidence === 1) {
      reasons.push('Rated Shaky confidence; review recommended');
    }
    if (s.lastQuickCheckCorrect === false) {
      reasons.push('Missed Quick Check; review recommended');
    }
    if (s.isNegativeAttemptOutcome) {
      reasons.push('Solution revealed or skipped; retry independently');
    }
  }
}

function evaluateRefItem(
  s: NormalizedSignals
): Pick<ItemMasteryState, 'tier' | 'score' | 'needsReview' | 'reasons'> {
  const needsReview =
    s.manualOverriddenByNewerStruggle ||
    s.hasManualReviewSoon ||
    (!s.manualSupersedesOlderNegative &&
      (s.latestConfidence === 1 || s.lastQuickCheckCorrect === false));

  if (s.effectiveManualMastered && !needsReview) {
    return {
      tier: 'mastered',
      score: 90,
      needsReview: false,
      reasons: ['Marked mastered manually'],
    };
  }

  if (s.hasAnyActivity) {
    const reasons: string[] = [];
    appendStruggleReasons(reasons, s);
    let score = 40;
    if (s.visitCount >= 2) score += 8;
    if (s.totalStudySec >= 60) score += 4;
    if (s.latestConfidence === 3) score += 5;
    else if (s.latestConfidence === 2) score += 2;
    else if (s.latestConfidence === 1) score -= 5;
    if (reasons.length === 0) {
      reasons.push('Reference guide reviewed');
    }
    return {
      tier: 'in_progress',
      score: Math.max(35, Math.min(55, clampScore(score))),
      needsReview,
      reasons,
    };
  }

  const reasons: string[] = [];
  if (s.hasManualReviewSoon) {
    reasons.push('Flagged for review soon');
  } else if (s.manualStatus === 'in_progress') {
    reasons.push('Marked in progress manually');
  } else if (s.bookmarked) {
    reasons.push('Bookmarked for study');
  } else {
    reasons.push('Reference guide opened');
  }

  const score =
    s.manualStatus === 'in_progress' || s.manualStatus === 'bookmarked'
      ? 20
      : s.bookmarked
        ? 10
        : 35;

  return {
    tier: 'in_progress',
    score,
    needsReview,
    reasons,
  };
}

function evaluateProblemItem(
  s: NormalizedSignals
): Pick<ItemMasteryState, 'tier' | 'score' | 'needsReview' | 'reasons'> {
  const hintDependentOnly =
    s.hintedSolves > 0 && s.independentSolves === 0 && !s.manualSupersedesHints;

  const needsReview =
    s.manualOverriddenByNewerStruggle ||
    s.hasManualReviewSoon ||
    hintDependentOnly ||
    (!s.manualSupersedesOlderNegative &&
      (s.latestConfidence === 1 ||
        s.isNegativeAttemptOutcome ||
        s.lastQuickCheckCorrect === false));

  if (s.lastAttemptOutcome === 'solved_independent' && s.independentSolves >= 1) {
    if (!needsReview) {
      const cemented =
        s.independentSolves >= 2 ||
        s.distinctStudyDays >= 2 ||
        (s.latestConfidence === 3 && s.lastQuickCheckCorrect !== false) ||
        s.effectiveManualMastered;

      if (cemented) {
        const rawScore =
          88 +
          Math.min(6, (s.independentSolves - 1) * 3) +
          (s.distinctStudyDays >= 2 ? 3 : 0) +
          (s.latestConfidence === 3 ? 2 : s.latestConfidence === 2 ? 1 : 0) +
          (s.lastQuickCheckCorrect === true ? 2 : 0);

        const reasons: string[] = [];
        if (s.independentSolves >= 2) {
          reasons.push(`Solved independently ${s.independentSolves} times`);
        } else if (s.distinctStudyDays >= 2) {
          reasons.push('Solved independently across multiple study days');
        } else if (s.latestConfidence === 3) {
          reasons.push('Solved independently with Solid confidence');
        } else {
          reasons.push('Solved independently and confirmed manually');
        }

        return {
          tier: 'mastered',
          score: Math.max(88, Math.min(100, clampScore(rawScore))),
          needsReview: false,
          reasons,
        };
      }

      const practicedScore =
        74 +
        (s.latestConfidence === 2 ? 4 : 0) +
        (s.lastQuickCheckCorrect === true ? 3 : 0) +
        (s.visitCount >= 2 ? 1 : 0);

      return {
        tier: 'practiced',
        score: Math.max(74, Math.min(82, clampScore(practicedScore))),
        needsReview: false,
        reasons: ['Solved independently once; revisit on another day or rate Solid to master'],
      };
    }

    const reasons: string[] = [];
    appendStruggleReasons(reasons, s);

    const dropToInProgress =
      s.latestConfidence === 1 ||
      (s.manualOverriddenByNewerStruggle &&
        (s.lastIndependentSolveAtMs === null ||
          s.latestNegativeAtMs === null ||
          s.latestNegativeAtMs > s.lastIndependentSolveAtMs));

    if (dropToInProgress) {
      const cappedScore = Math.min(
        55,
        42 +
          (s.independentSolves >= 2 ? 8 : 4) +
          (s.lastQuickCheckCorrect === true ? 5 : 0)
      );
      if (reasons.length === 0) {
        reasons.push('Needs review after recent struggle');
      }
      return {
        tier: 'in_progress',
        score: clampScore(cappedScore),
        needsReview: true,
        reasons,
      };
    }

    const practicedCapped = Math.min(
      68,
      60 +
        (s.independentSolves >= 2 ? 5 : 0) +
        (s.latestConfidence === 3 ? 3 : s.latestConfidence === 2 ? 2 : 0)
    );
    if (reasons.length === 0) {
      reasons.push('Solved independently, but recent check needs review');
    }
    return {
      tier: 'practiced',
      score: clampScore(practicedCapped),
      needsReview: true,
      reasons,
    };
  }

  if (s.independentSolves >= 1) {
    if (s.effectiveManualMastered && !needsReview) {
      return {
        tier: 'mastered',
        score: 85,
        needsReview: false,
        reasons: ['Marked mastered manually'],
      };
    }

    if (
      s.lastAttemptOutcome === 'solved_with_hints' &&
      s.latestConfidence !== 1 &&
      s.lastQuickCheckCorrect !== false &&
      !s.manualOverriddenByNewerStruggle &&
      !s.hasManualReviewSoon
    ) {
      return {
        tier: 'practiced',
        score: 60,
        needsReview: false,
        reasons: ['Solved independently before; latest attempt used hints'],
      };
    }

    const reasons: string[] = [];
    appendStruggleReasons(reasons, s);
    if (reasons.length === 0) {
      reasons.push('Solved earlier; recent attempt needs independent retry');
    }
    const score =
      s.latestConfidence === 1 || s.isNegativeAttemptOutcome ? 42 : 48;
    return {
      tier: 'in_progress',
      score,
      needsReview: true,
      reasons,
    };
  }

  if (s.effectiveManualMastered && !needsReview) {
    return {
      tier: 'mastered',
      score: 85,
      needsReview: false,
      reasons: ['Marked mastered manually'],
    };
  }

  if (s.hintedSolves >= 1) {
    const reasons: string[] = ['Solved with hints; retry independently'];
    appendStruggleReasons(reasons, s);
    let score =
      45 +
      (s.latestConfidence === 3 ? 6 : s.latestConfidence === 2 ? 4 : s.latestConfidence === 1 ? -3 : 0) +
      (s.lastQuickCheckCorrect === true ? 5 : s.lastQuickCheckCorrect === false ? -3 : 0);
    if (s.latestConfidence === 1) {
      score = Math.min(50, score);
    }
    return {
      tier: 'in_progress',
      score: Math.max(42, Math.min(58, clampScore(score))),
      needsReview: true,
      reasons,
    };
  }

  if (s.hasAnyActivity) {
    const reasons: string[] = [];
    appendStruggleReasons(reasons, s);
    let score = 22;
    if (s.isNegativeAttemptOutcome) {
      score -= 6;
    } else if (s.visitCount >= 1) {
      score += 4 + (s.visitCount >= 2 ? 3 : 0) + (s.totalStudySec >= 60 ? 3 : 0);
    }
    if (s.lastQuickCheckCorrect === true) score += 10;
    else if (s.lastQuickCheckCorrect === false) score -= 4;

    if (s.latestConfidence === 3) score += 8;
    else if (s.latestConfidence === 2) score += 5;
    else if (s.latestConfidence === 1) score -= 4;

    if (s.latestConfidence === 1 || s.isNegativeAttemptOutcome) {
      score = Math.min(38, score);
    }

    if (reasons.length === 0) {
      reasons.push('Studied problem; attempt an independent solve to advance');
    }

    return {
      tier: 'in_progress',
      score: Math.max(15, Math.min(45, clampScore(score))),
      needsReview,
      reasons,
    };
  }

  const manualReasons: string[] = [];
  if (s.hasManualReviewSoon) {
    manualReasons.push('Flagged for review soon');
  } else if (s.manualStatus === 'in_progress') {
    manualReasons.push('Marked in progress manually');
  } else {
    manualReasons.push('Bookmarked for study');
  }

  return {
    tier: 'in_progress',
    score: s.manualStatus === 'in_progress' || s.manualStatus === 'bookmarked' ? 20 : 10,
    needsReview,
    reasons: manualReasons,
  };
}

function evaluateConceptOrWorkedExampleItem(
  kind: ItemKind,
  s: NormalizedSignals
): Pick<ItemMasteryState, 'tier' | 'score' | 'needsReview' | 'reasons'> {
  const needsReview =
    s.manualOverriddenByNewerStruggle ||
    s.hasManualReviewSoon ||
    (!s.manualSupersedesOlderNegative &&
      (s.latestConfidence === 1 ||
        s.lastQuickCheckCorrect === false ||
        s.isNegativeAttemptOutcome));

  const solvedIndependentlyCleanly =
    s.independentSolves >= 1 &&
    s.lastAttemptOutcome !== 'revealed_solution' &&
    s.lastAttemptOutcome !== 'skipped';

  const quickCheckConfirmedDeeply =
    s.lastQuickCheckCorrect === true &&
    (s.latestConfidence === 3 || s.distinctStudyDays >= 2 || s.visitCount >= 2);

  const solidAfterVisit = s.latestConfidence === 3 && s.visitCount >= 1;

  if (
    !needsReview &&
    (solvedIndependentlyCleanly ||
      quickCheckConfirmedDeeply ||
      solidAfterVisit ||
      s.effectiveManualMastered)
  ) {
    const reasons: string[] = [];
    if (solvedIndependentlyCleanly) {
      reasons.push(
        kind === 'WE'
          ? 'Worked example solved independently in practice mode'
          : 'Solved independently without hints'
      );
    }
    if (quickCheckConfirmedDeeply) {
      reasons.push('Confirmed with Quick Check across study');
    }
    if (solidAfterVisit && !quickCheckConfirmedDeeply) {
      reasons.push('Studied and rated Solid confidence');
    }
    if (s.effectiveManualMastered && reasons.length === 0) {
      reasons.push('Marked mastered manually');
    }

    const rawScore =
      85 +
      (solvedIndependentlyCleanly ? 6 + (s.independentSolves >= 2 ? 2 : 0) : 0) +
      (s.lastQuickCheckCorrect === true ? 5 : 0) +
      (s.latestConfidence === 3 ? 4 : s.latestConfidence === 2 ? 2 : 0) +
      (s.distinctStudyDays >= 2 ? 3 : s.visitCount >= 2 ? 2 : 0);

    return {
      tier: 'mastered',
      score: Math.max(85, Math.min(100, clampScore(rawScore))),
      needsReview: false,
      reasons,
    };
  }

  if (
    !needsReview &&
    (s.lastQuickCheckCorrect === true ||
      (s.visitCount >= 1 && s.latestConfidence === 2) ||
      (s.visitCount >= 2 && s.totalStudySec >= 60) ||
      s.hintedSolves >= 1)
  ) {
    const reasons: string[] = [];
    if (s.lastQuickCheckCorrect === true) {
      reasons.push('Passed Quick Check; revisit or rate Solid to master');
    } else if (s.visitCount >= 1 && s.latestConfidence === 2) {
      reasons.push('Studied with Good confidence; confirm with Quick Check or another review');
    } else if (s.visitCount >= 2 && s.totalStudySec >= 60) {
      reasons.push('Reviewed across multiple visits; confirm with Quick Check or Solid rating');
    } else {
      reasons.push('Practiced with hints; review or retry independently to master');
    }

    const rawScore =
      62 +
      (s.lastQuickCheckCorrect === true ? 10 : 0) +
      (s.latestConfidence === 3 ? 7 : s.latestConfidence === 2 ? 5 : 0) +
      (s.visitCount >= 2 ? 4 : s.visitCount === 1 ? 2 : 0) +
      (s.totalStudySec >= 60 ? 3 : 0) +
      (s.hintedSolves >= 1 ? 3 : 0);

    return {
      tier: 'practiced',
      score: Math.max(62, Math.min(82, clampScore(rawScore))),
      needsReview: false,
      reasons,
    };
  }

  if (s.hasAnyActivity) {
    const reasons: string[] = [];
    appendStruggleReasons(reasons, s);
    if (reasons.length === 0) {
      reasons.push(
        s.visitCount >= 1
          ? 'Studied once; confirm with Quick Check or confidence'
          : 'Started study; complete a visit or Quick Check to advance'
      );
    }

    let rawScore =
      25 +
      Math.min(10, s.visitCount * 5) +
      (s.totalStudySec >= 60 ? 6 : s.totalStudySec >= 15 ? 3 : 0) +
      (s.lastQuickCheckCorrect === true ? 8 : s.lastQuickCheckCorrect === false ? -4 : 0) +
      (s.latestConfidence === 3 ? 8 : s.latestConfidence === 2 ? 5 : s.latestConfidence === 1 ? -5 : 0) +
      (s.isNegativeAttemptOutcome ? -6 : 0);

    if (needsReview) {
      rawScore = Math.min(50, rawScore);
    }

    return {
      tier: 'in_progress',
      score: Math.max(15, Math.min(58, clampScore(rawScore))),
      needsReview,
      reasons,
    };
  }

  const manualReasons: string[] = [];
  if (s.hasManualReviewSoon) {
    manualReasons.push('Flagged for review soon');
  } else if (s.manualStatus === 'in_progress') {
    manualReasons.push('Marked in progress manually');
  } else if (s.bookmarked) {
    manualReasons.push('Bookmarked for study');
  } else {
    manualReasons.push('Marked for review');
  }

  return {
    tier: 'in_progress',
    score: s.manualStatus === 'in_progress' || s.manualStatus === 'bookmarked' ? 20 : 10,
    needsReview,
    reasons: manualReasons,
  };
}

/**
 * Evaluates honest item-level mastery by combining passive study dwell, Quick Checks,
 * independent vs. hinted practice outcomes, self-ratings, and manual progress marks.
 */
export function evaluateItemMastery(
  item: ProofSummary,
  summary?: ItemLearningSummary | null,
  manual?: ManualProgressInput | null
): ItemMasteryState {
  const contentId = getContentId(item);
  const normalizedSummary = summary ?? null;
  const normalizedManual = manual ?? null;
  const signals = extractSignals(item.kind, normalizedSummary, normalizedManual);

  if (!signals.hasAnyActivity && !signals.hasAnyManualSignal) {
    return {
      contentId,
      chapter: item.chapter,
      kind: item.kind,
      tier: 'unseen',
      score: 0,
      needsReview: false,
      source: 'none',
      manualStatus: signals.manualStatus,
      bookmarked: signals.bookmarked,
      reasons: ['Not studied or practiced yet'],
      summary: normalizedSummary,
    };
  }

  const evaluated =
    item.kind === 'Ref'
      ? evaluateRefItem(signals)
      : isProblemKind(item.kind)
        ? evaluateProblemItem(signals)
        : evaluateConceptOrWorkedExampleItem(item.kind, signals);

  return {
    contentId,
    chapter: item.chapter,
    kind: item.kind,
    tier: evaluated.tier,
    score: evaluated.score,
    needsReview: evaluated.needsReview,
    source: signals.source,
    manualStatus: signals.manualStatus,
    bookmarked: signals.bookmarked,
    reasons: evaluated.reasons,
    summary: normalizedSummary,
  };
}

const EMPTY_MASTERY_SENTINEL: Readonly<Record<string, never>> = Object.freeze({});
const masteryIndexCache = new WeakMap<
  readonly ProofSummary[],
  WeakMap<object, WeakMap<object, ReadonlyMap<ContentId, ItemMasteryState>>>
>();

/**
 * Builds a canonical `ContentId`-keyed mastery index over all supplied curriculum items.
 * Results are transparently cached by immutable input references via `WeakMap`.
 */
export function buildMasteryIndex(
  items: readonly ProofSummary[],
  summaries?: Readonly<Record<ContentId, ItemLearningSummary>>,
  progressMap?: Readonly<Record<string, ManualProgressInput>>
): ReadonlyMap<ContentId, ItemMasteryState> {
  const summariesKey = summaries ?? EMPTY_MASTERY_SENTINEL;
  const progressKey = progressMap ?? EMPTY_MASTERY_SENTINEL;

  let bySummaries = masteryIndexCache.get(items);
  if (!bySummaries) {
    bySummaries = new WeakMap();
    masteryIndexCache.set(items, bySummaries);
  }
  let byProgress = bySummaries.get(summariesKey);
  if (!byProgress) {
    byProgress = new WeakMap();
    bySummaries.set(summariesKey, byProgress);
  }
  const cached = byProgress.get(progressKey);
  if (cached) return cached;

  const result = new Map<ContentId, ItemMasteryState>();
  for (let index = 0; index < items.length; index++) {
    const item = items[index];
    const contentId = getContentId(item);
    const summary =
      summaries && Object.prototype.hasOwnProperty.call(summaries, contentId)
        ? summaries[contentId]
        : null;
    const safeKey = toSafeItemKey(item.chapter, item.id);
    const manual =
      progressMap && Object.prototype.hasOwnProperty.call(progressMap, safeKey)
        ? progressMap[safeKey]
        : null;
    result.set(contentId, evaluateItemMastery(item, summary, manual));
  }
  byProgress.set(progressKey, result);
  return result;
}

function isMasteryReady(mastery: ItemMasteryState): boolean {
  return (mastery.tier === 'practiced' || mastery.tier === 'mastered') && !mastery.needsReview;
}

function describePrerequisiteState(mastery: ItemMasteryState): string {
  if (mastery.needsReview) {
    if (mastery.summary?.latestConfidence === 1) {
      return 'Needs review (rated Shaky)';
    }
    if (mastery.summary?.lastQuickCheckCorrect === false) {
      return 'Needs review (missed Quick Check)';
    }
    if (
      mastery.summary?.lastAttemptOutcome === 'revealed_solution' ||
      mastery.summary?.lastAttemptOutcome === 'skipped'
    ) {
      return 'Needs review (retry independently)';
    }
    if (
      (mastery.summary?.hintedSolves ?? 0) > 0 &&
      (mastery.summary?.independentSolves ?? 0) === 0
    ) {
      return 'Needs review (solve without hints)';
    }
    return 'Needs review';
  }

  if (mastery.tier === 'unseen') {
    return 'Not started yet';
  }
  if (mastery.tier === 'in_progress') {
    const onlyVisitedOnce =
      (mastery.summary?.visitCount ?? 0) === 1 &&
      (mastery.summary?.quickCheckFirstAttempts ?? 0) === 0 &&
      (mastery.summary?.practiceAttempts ?? 0) === 0;
    return onlyVisitedOnce ? 'Only visited once' : 'In progress';
  }
  if (mastery.tier === 'practiced') {
    return 'Practiced';
  }
  return 'Mastered';
}

function compareDirectDiagnostics(
  left: PrerequisiteDiagnostic,
  right: PrerequisiteDiagnostic
): number {
  const leftWeakRank = left.mastery.needsReview
    ? 0
    : left.mastery.tier === 'unseen'
      ? 1
      : left.mastery.tier === 'in_progress'
        ? 2
        : left.mastery.tier === 'practiced'
          ? 3
          : 4;
  const rightWeakRank = right.mastery.needsReview
    ? 0
    : right.mastery.tier === 'unseen'
      ? 1
      : right.mastery.tier === 'in_progress'
        ? 2
        : right.mastery.tier === 'practiced'
          ? 3
          : 4;
  if (leftWeakRank !== rightWeakRank) return leftWeakRank - rightWeakRank;
  if (left.mastery.score !== right.mastery.score) {
    return left.mastery.score - right.mastery.score;
  }
  if (left.item.chapter !== right.item.chapter) {
    return left.item.chapter - right.item.chapter;
  }
  return compareContentIds(left.contentId, right.contentId);
}

function compareWeakDiagnostics(
  left: PrerequisiteDiagnostic,
  right: PrerequisiteDiagnostic
): number {
  const leftBucket = left.mastery.needsReview || left.mastery.tier === 'unseen' ? 0 : 1;
  const rightBucket = right.mastery.needsReview || right.mastery.tier === 'unseen' ? 0 : 1;
  if (leftBucket !== rightBucket) return leftBucket - rightBucket;

  if (left.mastery.score !== right.mastery.score) {
    return left.mastery.score - right.mastery.score;
  }
  if (left.mastery.needsReview !== right.mastery.needsReview) {
    return left.mastery.needsReview ? -1 : 1;
  }
  if (left.isDirect !== right.isDirect) {
    return left.isDirect ? -1 : 1;
  }
  if (left.item.chapter !== right.item.chapter) {
    return left.item.chapter - right.item.chapter;
  }
  return compareContentIds(left.contentId, right.contentId);
}

interface CollectedAncestors {
  nodeById: Map<ContentId, GraphNode>;
  depthById: Map<ContentId, number>;
}

function collectTransitiveRequiredAncestors(
  itemContentId: ContentId,
  directNodes: readonly GraphNode[],
  dependsOnByKey: ProofGraphIndex['dependsOnByKey']
): CollectedAncestors {
  const nodeById = new Map<ContentId, GraphNode>();
  const depthById = new Map<ContentId, number>();
  const bfsQueue: ContentId[] = [];

  for (let i = 0; i < directNodes.length; i++) {
    const node = directNodes[i];
    nodeById.set(node.key, node);
    depthById.set(node.key, 1);
    bfsQueue.push(node.key);
  }

  for (let head = 0; head < bfsQueue.length; head++) {
    const currentId = bfsQueue[head];
    const currentDepth = depthById.get(currentId)!;
    const prereqNodes = dependsOnByKey.get(currentId) ?? [];
    for (let j = 0; j < prereqNodes.length; j++) {
      const prereq = prereqNodes[j];
      if (!prereq || prereq.key === itemContentId) continue;
      if (!depthById.has(prereq.key)) {
        nodeById.set(prereq.key, prereq);
        depthById.set(prereq.key, currentDepth + 1);
        bfsQueue.push(prereq.key);
      }
    }
  }

  return { nodeById, depthById };
}

function pickCycleFallbackNode(
  nodeIds: Iterable<ContentId>,
  processed: ReadonlySet<ContentId>,
  weakSet: ReadonlySet<ContentId>,
  inDegree: ReadonlyMap<ContentId, number>,
  diagnosticById: ReadonlyMap<ContentId, PrerequisiteDiagnostic>
): ContentId | null {
  let fallbackId: ContentId | null = null;
  let fallbackIsNonWeak = false;
  let fallbackDeg = Number.POSITIVE_INFINITY;

  for (const id of nodeIds) {
    if (processed.has(id)) continue;
    const deg = inDegree.get(id)!;
    const isNonWeak = !weakSet.has(id);

    if (fallbackId === null) {
      fallbackId = id;
      fallbackIsNonWeak = isNonWeak;
      fallbackDeg = deg;
      continue;
    }
    if (isNonWeak !== fallbackIsNonWeak) {
      if (isNonWeak) {
        fallbackId = id;
        fallbackIsNonWeak = true;
        fallbackDeg = deg;
      }
      continue;
    }
    if (deg !== fallbackDeg) {
      if (deg < fallbackDeg) {
        fallbackId = id;
        fallbackDeg = deg;
      }
      continue;
    }
    if (isNonWeak) {
      if (compareContentIds(id, fallbackId) < 0) {
        fallbackId = id;
      }
    } else if (
      compareWeakDiagnostics(diagnosticById.get(id)!, diagnosticById.get(fallbackId)!) < 0
    ) {
      fallbackId = id;
    }
  }

  return fallbackId;
}

function orderWeakPrerequisitesBottomUp(
  ancestors: CollectedAncestors,
  dependsOnByKey: ProofGraphIndex['dependsOnByKey'],
  masteryById: ReadonlyMap<ContentId, ItemMasteryState>
): PrerequisiteDiagnostic[] {
  const { nodeById, depthById } = ancestors;
  const diagnosticById = new Map<ContentId, PrerequisiteDiagnostic>();
  const weakSet = new Set<ContentId>();
  const inDegree = new Map<ContentId, number>();
  const dependentsInScope = new Map<ContentId, ContentId[]>();

  for (const id of nodeById.keys()) {
    inDegree.set(id, 0);
    dependentsInScope.set(id, []);
  }

  for (const [id, node] of nodeById) {
    const mastery = masteryById.get(id) ?? evaluateItemMastery(node.item);
    const depth = depthById.get(id)!;
    if (!isMasteryReady(mastery)) {
      weakSet.add(id);
      diagnosticById.set(id, {
        item: node.item,
        contentId: id,
        mastery,
        depth,
        isDirect: depth === 1,
        blockingReason: describePrerequisiteState(mastery),
      });
    }

    const prereqs = dependsOnByKey.get(id) ?? [];
    const seenPrereqsForNode = new Set<ContentId>();
    for (let j = 0; j < prereqs.length; j++) {
      const prereq = prereqs[j];
      if (!prereq || prereq.key === id || !nodeById.has(prereq.key)) continue;
      if (seenPrereqsForNode.has(prereq.key)) continue;
      seenPrereqsForNode.add(prereq.key);
      dependentsInScope.get(prereq.key)?.push(id);
      inDegree.set(id, (inDegree.get(id) ?? 0) + 1);
    }
  }

  if (weakSet.size === 0) return [];

  const weakestFirst: PrerequisiteDiagnostic[] = [];
  const processed = new Set<ContentId>();
  const readyNonWeak: ContentId[] = [];
  const readyWeak: ContentId[] = [];

  for (const [id, deg] of inDegree) {
    if (deg === 0) {
      if (weakSet.has(id)) readyWeak.push(id);
      else readyNonWeak.push(id);
    }
  }

  const unlockDependents = (id: ContentId): void => {
    const deps = dependentsInScope.get(id)!;
    for (let j = 0; j < deps.length; j++) {
      const depId = deps[j];
      if (processed.has(depId)) continue;
      const nextDeg = inDegree.get(depId)! - 1;
      inDegree.set(depId, nextDeg);
      if (nextDeg === 0) {
        if (weakSet.has(depId)) readyWeak.push(depId);
        else readyNonWeak.push(depId);
      }
    }
  };

  while (processed.size < nodeById.size) {
    // Drain non-weak ready nodes immediately so mastered intermediates never delay weak foundations
    while (readyNonWeak.length > 0) {
      const readyId = readyNonWeak.pop()!;
      if (processed.has(readyId)) continue;
      processed.add(readyId);
      unlockDependents(readyId);
    }

    if (readyWeak.length > 0) {
      let bestIdx = 0;
      let bestDiag = diagnosticById.get(readyWeak[0])!;
      for (let i = 1; i < readyWeak.length; i++) {
        const candidateDiag = diagnosticById.get(readyWeak[i])!;
        if (compareWeakDiagnostics(candidateDiag, bestDiag) < 0) {
          bestIdx = i;
          bestDiag = candidateDiag;
        }
      }
      const nextWeakId = readyWeak[bestIdx];
      const lastIdx = readyWeak.length - 1;
      if (bestIdx !== lastIdx) {
        readyWeak[bestIdx] = readyWeak[lastIdx];
      }
      readyWeak.pop();
      if (processed.has(nextWeakId)) continue;
      processed.add(nextWeakId);
      weakestFirst.push(bestDiag);
      unlockDependents(nextWeakId);
      continue;
    }

    if (processed.size >= nodeById.size) break;

    const fallbackId = pickCycleFallbackNode(
      nodeById.keys(),
      processed,
      weakSet,
      inDegree,
      diagnosticById
    );
    if (fallbackId === null) break;
    processed.add(fallbackId);
    if (weakSet.has(fallbackId)) {
      weakestFirst.push(diagnosticById.get(fallbackId)!);
    }
    unlockDependents(fallbackId);
  }

  return weakestFirst;
}

const readinessCache = new WeakMap<
  Pick<ProofGraphIndex, 'nodesByKey' | 'dependsOnByKey'>,
  WeakMap<ReadonlyMap<ContentId, ItemMasteryState>, Map<ContentId, PrerequisiteReadiness>>
>();

/**
 * Evaluates direct and transitive `requires` prerequisite readiness for an item.
 * Discovery edges are ignored; weak/incomplete ancestors are ordered bottom-up
 * so foundational prerequisites strictly precede their dependents.
 */
export function assessPrerequisiteReadiness(
  item: ProofSummary,
  graph: Pick<ProofGraphIndex, 'nodesByKey' | 'dependsOnByKey'>,
  masteryById: ReadonlyMap<ContentId, ItemMasteryState>
): PrerequisiteReadiness {
  const itemContentId = getContentId(item);
  let byMastery = readinessCache.get(graph);
  if (!byMastery) {
    byMastery = new WeakMap();
    readinessCache.set(graph, byMastery);
  }
  let byItem = byMastery.get(masteryById);
  if (!byItem) {
    byItem = new Map();
    byMastery.set(masteryById, byItem);
  }
  const cachedReadiness = byItem.get(itemContentId);
  if (cachedReadiness) return cachedReadiness;

  const rawDirectNodes = graph.dependsOnByKey.get(itemContentId) ?? [];

  const directNodes: GraphNode[] = [];
  const directSeen = new Set<ContentId>();
  for (let i = 0; i < rawDirectNodes.length; i++) {
    const node = rawDirectNodes[i];
    if (!node || node.key === itemContentId || directSeen.has(node.key)) continue;
    directSeen.add(node.key);
    directNodes.push(node);
  }

  const directDiagnostics: PrerequisiteDiagnostic[] = [];
  let directReadyCount = 0;
  let directMasteredCount = 0;
  let directUnseenCount = 0;
  let directNeedsReviewCount = 0;

  for (let i = 0; i < directNodes.length; i++) {
    const node = directNodes[i];
    const mastery = masteryById.get(node.key) ?? evaluateItemMastery(node.item);
    const ready = isMasteryReady(mastery);
    if (ready) directReadyCount++;
    if (mastery.tier === 'mastered' && !mastery.needsReview) directMasteredCount++;
    if (mastery.tier === 'unseen') directUnseenCount++;
    if (mastery.needsReview) directNeedsReviewCount++;

    directDiagnostics.push({
      item: node.item,
      contentId: node.key,
      mastery,
      depth: 1,
      isDirect: true,
      blockingReason: describePrerequisiteState(mastery),
    });
  }
  directDiagnostics.sort(compareDirectDiagnostics);

  const ancestors = collectTransitiveRequiredAncestors(
    itemContentId,
    directNodes,
    graph.dependsOnByKey
  );
  const weakestFirst = orderWeakPrerequisitesBottomUp(
    ancestors,
    graph.dependsOnByKey,
    masteryById
  );

  const directTotal = directNodes.length;
  const missingCount = weakestFirst.length;

  let status: PrerequisiteReadinessStatus;
  if (missingCount === 0) {
    status = 'ready';
  } else if (directReadyCount > 0 || (directTotal > 0 && directUnseenCount < directTotal)) {
    status = 'partial';
  } else {
    status = 'missing_prereqs';
  }

  let summaryText: string;
  if (directTotal === 0) {
    summaryText = 'No required prerequisites';
  } else if (missingCount === 0) {
    summaryText = `All ${directTotal} ${directTotal === 1 ? 'prerequisite' : 'prerequisites'} ready`;
  } else {
    const starter = weakestFirst[0];
    const starterLabel = `Ch.${starter.item.chapter} ${starter.item.badge}`;
    const allWeakNeedReview = weakestFirst.every((diag) => diag.mastery.needsReview);
    if (allWeakNeedReview) {
      summaryText = `Review ${missingCount} ${missingCount === 1 ? 'prerequisite' : 'prerequisites'} · Start with ${starterLabel}`;
    } else {
      summaryText = `${directReadyCount} of ${directTotal} direct ${directTotal === 1 ? 'prerequisite' : 'prerequisites'} ready · Start with ${starterLabel}`;
    }
  }

  const readinessResult: PrerequisiteReadiness = {
    itemContentId,
    status,
    directTotal,
    directReadyCount,
    directMasteredCount,
    directUnseenCount,
    directNeedsReviewCount,
    directDiagnostics,
    weakestFirst,
    missingCount,
    summaryText,
  };
  byItem.set(itemContentId, readinessResult);
  return readinessResult;
}

/**
 * Aggregates mastery counts, average score, and weighted readiness per chapter.
 */
export function summarizeChapterMastery(
  items: readonly ProofSummary[],
  masteryById: ReadonlyMap<ContentId, ItemMasteryState>
): Record<number, ChapterMasterySummary> {
  const byChapter = new Map<number, ProofSummary[]>();
  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    const existing = byChapter.get(item.chapter);
    if (existing) existing.push(item);
    else byChapter.set(item.chapter, [item]);
  }

  const chapters = Array.from(byChapter.keys()).sort((left, right) => left - right);
  const result: Record<number, ChapterMasterySummary> = {};

  for (let i = 0; i < chapters.length; i++) {
    const chapter = chapters[i];
    const chapterItems = byChapter.get(chapter)!;
    const totalItems = chapterItems.length;
    let masteredCount = 0;
    let practicedCount = 0;
    let inProgressCount = 0;
    let unseenCount = 0;
    let needsReviewCount = 0;
    let scoreSum = 0;

    for (let j = 0; j < totalItems; j++) {
      const item = chapterItems[j];
      const state = masteryById.get(getContentId(item)) ?? evaluateItemMastery(item);
      scoreSum += state.score;
      if (state.needsReview) needsReviewCount++;
      if (state.tier === 'mastered') masteredCount++;
      else if (state.tier === 'practiced') practicedCount++;
      else if (state.tier === 'in_progress') inProgressCount++;
      else unseenCount++;
    }

    result[chapter] = {
      chapter,
      totalItems,
      masteredCount,
      practicedCount,
      inProgressCount,
      unseenCount,
      needsReviewCount,
      averageScore: totalItems > 0 ? Math.round(scoreSum / totalItems) : 0,
      readinessFraction: totalItems > 0 ? (masteredCount + 0.5 * practicedCount) / totalItems : 0,
    };
  }

  return result;
}
