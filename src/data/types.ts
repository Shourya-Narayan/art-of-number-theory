import type { FormulaChip, StageTag } from '../types/proof';
import type { ContentId } from './contentIdentity';

export const CURRICULUM_SCHEMA_VERSION = 1 as const;
export type CurriculumSchemaVersion = typeof CURRICULUM_SCHEMA_VERSION;

export const ITEM_KINDS = ['Bridge', 'Def', 'Thm', 'Lem', 'WE', 'L1', 'L2', 'L3', 'Ref'] as const;
export type ItemKind = (typeof ITEM_KINDS)[number];

export const STAGE_TAGS = ['Thm', 'Ex', 'L1', 'L2', 'L3'] as const satisfies readonly StageTag[];

export const PRIORITY_TAGS = ['essential', 'low-prob', 'both'] as const;
export type PriorityTag = (typeof PRIORITY_TAGS)[number];

export const RELATION_KINDS = [
  'requires',
  'appliesTo',
  'motivates',
  'generalizes',
  'alternativeOf',
  'commonlyConfusedWith',
] as const;
export type RelationKind = (typeof RELATION_KINDS)[number];

export const SYMMETRIC_RELATION_KINDS = ['alternativeOf', 'commonlyConfusedWith'] as const;
export type SymmetricRelationKind = (typeof SYMMETRIC_RELATION_KINDS)[number];

export interface TypedRelation {
  kind: RelationKind;
  target: ContentId;
}

export interface DerivationLine {
  /** Display-mode KaTeX equation/expression (without surrounding `$$`). */
  math: string;
  /** Concise plain-English/KaTeX reason right beside the equation. */
  reason: string;
  /** Optional accent highlight for the key hinge line. */
  highlight?: boolean;
}

export interface AlgebraicStep {
  /** Plain Unicode label (no `$` delimiters, LaTeX backslashes, or `_subscript` syntax). */
  label: string;
  /** Optional 1-2 line "How to think of this move" teacher cue shown before the algebra. */
  whyMove?: string;
  /** Optional 2-column chalkboard derivation (`equation | reason`). */
  lines?: DerivationLine[];
  /** Display-mode KaTeX strings rendered without surrounding `$$`. */
  math?: string[];
  /** Mixed prose + `$...$` KaTeX explanation (must be >= 75 chars for Chapters 1 to 11). */
  note: string;
  isKeyManipulation?: boolean;
  tag?: string;
  chips?: FormulaChip[];
  duration?: number;
}

export interface AltSolution {
  title: string;
  summary?: string;
  steps: AlgebraicStep[];
}

export interface ToyExampleData {
  title: string;
  setup: string;
  math: string[];
  result: string;
}

export interface QuickCheckData {
  question: string;
  options: string[];
  answerIndex: number;
  explanation: string;
}

export interface ProofSummaryBase {
  id: string;
  chapter: number;
  badge: string;
  title: string;
  kind: ItemKind;
  stage: StageTag;
  source?: string;
  isPyq?: boolean;
  priority?: PriorityTag;
  /**
   * Explicit typed relationships using canonical ContentId targets (`<chapter>/<localId>`).
   * Only `requires` constrains prerequisite order and must form a chapter-monotonic DAG.
   */
  relations?: TypedRelation[];
}

export interface LiveModeFields {
  mode: 'live';
  /** Matches `ProofModule.id` in `src/proofs/chXX.ts` when `mode === 'live'`. */
  liveModuleId: string;
}

export interface AlgebraicModeFields {
  mode: 'algebraic';
  liveModuleId?: never;
}

export type LiveProofSummary = ProofSummaryBase & LiveModeFields;
export type AlgebraicProofSummary = ProofSummaryBase & AlgebraicModeFields;
export type ProofSummary = LiveProofSummary | AlgebraicProofSummary;

export interface ProofBodyFields {
  page?: number;
  statement: string;
  /**
   * Spoiler-free 1-2 sentence Socratic nudge shown in Practice Mode before revealing
   * `keyIdea` and `steps`. Required on all problem items (`WE`, `L1`, `L2`, `L3`) in Ch. 1-11.
   */
  hint?: string;
  keyIdea: string;
  whyItWorks?: string;
  toyExample?: ToyExampleData;
  quickCheck?: QuickCheckData;
  /** Ch. 2 to 11 items must contain 3 to 6 steps. */
  steps: AlgebraicStep[];
  altSolutions?: AltSolution[];
  takeaway: string;
  pitfall?: string;
  bookFigure?: string;
  statementDiagram?: 'carrom-examples';
  interactiveBridge?:
    | 'wop-induction-descent-flowchart'
    | 'wop-principle-board'
    | 'induction-principle-board'
    | 'infinite-descent-board'
    | 'division-algorithm-board'
    | 'euclid-division-algorithm-board'
    | 'concept-whiteboard';
}

export type LiveProofItemData = LiveProofSummary & ProofBodyFields;
export type AlgebraicProofItemData = AlgebraicProofSummary & ProofBodyFields;
export type ProofItemData = LiveProofItemData | AlgebraicProofItemData;

export interface CurriculumContract {
  readonly schemaVersion: CurriculumSchemaVersion;
  readonly items: readonly ProofItemData[];
}

export interface CurriculumSummaryContract {
  readonly schemaVersion: CurriculumSchemaVersion;
  readonly items: readonly ProofSummary[];
}

export function isLiveProofItem<Item extends ProofSummary>(
  item: Item
): item is Extract<Item, LiveModeFields> {
  return item.mode === 'live';
}

export function isRelationKind(value: string): value is RelationKind {
  return (RELATION_KINDS as readonly string[]).includes(value);
}

export function isSymmetricRelationKind(kind: RelationKind): kind is SymmetricRelationKind {
  return kind === 'alternativeOf' || kind === 'commonlyConfusedWith';
}

export function toProofSummary(item: ProofItemData): ProofSummary {
  const summaryBase: ProofSummaryBase = {
    chapter: item.chapter,
    id: item.id,
    badge: item.badge,
    title: item.title,
    kind: item.kind,
    stage: item.stage,
  };
  if (item.source) summaryBase.source = item.source;
  if (item.isPyq) summaryBase.isPyq = true;
  if (item.priority !== undefined) summaryBase.priority = item.priority;
  if (item.relations && item.relations.length > 0) summaryBase.relations = item.relations;

  if (item.mode === 'live') {
    return {
      ...summaryBase,
      mode: 'live',
      liveModuleId: item.liveModuleId,
    };
  }

  return {
    ...summaryBase,
    mode: 'algebraic',
  };
}

export interface ChapterMeta {
  number: number;
  part: string;
  title: string;
  shortTitle: string;
}

export type AtlasFilterTag =
  | 'All'
  | 'LIVE'
  | 'Bridge'
  | 'Algebraic'
  | 'Thm'
  | 'Ex'
  | 'L1'
  | 'L2'
  | 'L3'
  | 'PYQ'
  | '★';

export type LiveViewMode = 'visual' | 'algebraic' | 'split';
