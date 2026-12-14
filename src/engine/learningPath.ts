import { getContentId } from '../data/contentIdentity';
import type { ItemKind, ProofSummary } from '../data/types';
import type { ProofNeighborhood } from './proofGraph';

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

const PRACTICE_ORDER: readonly ItemKind[] = ['WE', 'L1', 'L2'];

export function getNextLearningRecommendation(
  current: ProofSummary,
  chapterItems: readonly ProofSummary[],
  neighborhood: Pick<ProofNeighborhood, 'usedBy' | 'discovery'>
): NextLearningRecommendation {
  const currentId = getContentId(current);
  const idx = chapterItems.findIndex(item => getContentId(item) === currentId);
  const nextInChapter =
    idx >= 0 && idx + 1 < chapterItems.length ? chapterItems[idx + 1] : null;

  const stage = classifyLearningStage(current.kind);
  let recommendedPractice: ProofSummary | null = null;
  if (stage === 'bridges' || stage === 'theory') {
    const applications = neighborhood.discovery.outgoing
      .filter(link => link.kind === 'appliesTo')
      .map(link => link.node);
    const candidates = [...neighborhood.usedBy, ...applications]
      .filter(node => PRACTICE_ORDER.includes(node.item.kind))
      .sort((left, right) =>
        PRACTICE_ORDER.indexOf(left.item.kind) - PRACTICE_ORDER.indexOf(right.item.kind) ||
        left.key.localeCompare(right.key, 'en', { numeric: true })
      );
    recommendedPractice =
      candidates[0]?.item ??
      chapterItems.find((it) => it.kind === 'WE' || it.kind === 'L1') ??
      null;
    if (recommendedPractice && nextInChapter && getContentId(recommendedPractice) === getContentId(nextInChapter)) {
      recommendedPractice = null;
    }
  }

  const firstBridge = chapterItems.find((it) => it.kind === 'Bridge') ?? null;
  const starterBridge =
    firstBridge && getContentId(firstBridge) !== currentId
      ? firstBridge
      : null;

  return {
    nextInChapter,
    recommendedPractice,
    starterBridge,
  };
}
