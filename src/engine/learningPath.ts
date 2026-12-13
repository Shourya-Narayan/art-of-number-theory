import type { ItemKind, ProofSummary } from '../data/types';

export type LearningStageId = 'bridges' | 'theory' | 'examples' | 'practice' | 'reference';

export interface LearningStageGroup {
  id: LearningStageId;
  title: string;
  subtitle: string;
  items: ProofSummary[];
}

export interface NextLearningRecommendation {
  nextInChapter: ProofSummary | null;
  recommendedPractice: ProofSummary | null;
  starterBridge: ProofSummary | null;
}

export function classifyLearningStage(kind: ItemKind): LearningStageId {
  switch (kind) {
    case 'Bridge':
      return 'bridges';
    case 'Def':
    case 'Lem':
    case 'Thm':
      return 'theory';
    case 'WE':
      return 'examples';
    case 'L1':
    case 'L2':
    case 'L3':
      return 'practice';
    case 'Ref':
    default:
      return 'reference';
  }
}

const STAGE_META: Record<LearningStageId, { title: string; subtitle: string }> = {
  bridges: {
    title: 'Step 1: Start Here (Foundation Bridges)',
    subtitle: 'Plain-English intuition before formal proofs',
  },
  theory: {
    title: 'Step 2: Core Definitions & Theorems',
    subtitle: 'Essential ideas and visual proofs',
  },
  examples: {
    title: 'Step 3: Guided Worked Examples',
    subtitle: 'Watch the theorems solve real problems',
  },
  practice: {
    title: 'Step 4: Practice Ladder (L1 to L3)',
    subtitle: 'Warm-ups, exam PYQs, and Olympiad challenges',
  },
  reference: {
    title: 'Exam Command Center & Playbooks',
    subtitle: 'Formulas, trigger signals, PYQs, and sprint plans',
  },
};

const STAGE_ORDER: LearningStageId[] = ['bridges', 'theory', 'examples', 'practice', 'reference'];

/**
 * Groups a chapter's items into clear progressive learning stages so newcomers
 * immediately see the intended study order instead of a flat list.
 */
export function groupChapterLearningPath(items: ProofSummary[]): LearningStageGroup[] {
  const buckets = new Map<LearningStageId, ProofSummary[]>();
  for (const id of STAGE_ORDER) {
    buckets.set(id, []);
  }
  for (const item of items) {
    const stageId = classifyLearningStage(item.kind);
    buckets.get(stageId)!.push(item);
  }
  const groups: LearningStageGroup[] = [];
  for (const id of STAGE_ORDER) {
    const stageItems = buckets.get(id)!;
    if (stageItems.length > 0) {
      groups.push({
        id,
        title: STAGE_META[id].title,
        subtitle: STAGE_META[id].subtitle,
        items: stageItems,
      });
    }
  }
  return groups;
}

/**
 * Computes contextual next-step navigation for the current proof item:
 * - nextInChapter: the immediate next item in the same chapter's learning order
 * - recommendedPractice: if viewing a Bridge/Def/Thm/Lem, a matching downstream WE/L1
 * - starterBridge: the chapter's first Foundation Bridge (if not already on it)
 */
export function getNextLearningRecommendation(
  current: ProofSummary,
  chapterItems: ProofSummary[],
  downstreamItems: ProofSummary[]
): NextLearningRecommendation {
  const idx = chapterItems.findIndex(
    (it) => it.chapter === current.chapter && it.id === current.id
  );
  const nextInChapter =
    idx >= 0 && idx + 1 < chapterItems.length ? chapterItems[idx + 1] : null;

  const isConcept =
    current.kind === 'Bridge' ||
    current.kind === 'Def' ||
    current.kind === 'Lem' ||
    current.kind === 'Thm';

  let recommendedPractice: ProofSummary | null = null;
  if (isConcept) {
    recommendedPractice =
      downstreamItems.find((it) => it.kind === 'WE' || it.kind === 'L1') ??
      downstreamItems.find((it) => it.kind === 'L2') ??
      chapterItems.find((it) => it.kind === 'WE' || it.kind === 'L1') ??
      null;
    if (
      recommendedPractice &&
      nextInChapter &&
      recommendedPractice.chapter === nextInChapter.chapter &&
      recommendedPractice.id === nextInChapter.id
    ) {
      recommendedPractice = null;
    }
  }

  const firstBridge = chapterItems.find((it) => it.kind === 'Bridge') ?? null;
  const starterBridge =
    firstBridge && (firstBridge.id !== current.id || firstBridge.chapter !== current.chapter)
      ? firstBridge
      : null;

  return {
    nextInChapter,
    recommendedPractice,
    starterBridge,
  };
}
