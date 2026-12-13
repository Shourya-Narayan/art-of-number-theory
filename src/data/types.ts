import type { FormulaChip, StageTag } from '../types/proof';

export type ItemKind = 'Bridge' | 'Def' | 'Thm' | 'Lem' | 'WE' | 'L1' | 'L2' | 'L3' | 'Ref';

export type PriorityTag = 'essential' | 'low-prob' | 'both';

export interface AlgebraicStep {
  label: string;
  math?: string[];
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

export interface ProofItemData {
  id: string;
  chapter: number;
  badge: string;
  title: string;
  kind: ItemKind;
  stage: StageTag;
  mode: 'live' | 'algebraic';
  liveModuleId?: string;
  source?: string;
  isPyq?: boolean;
  priority?: PriorityTag;
  page?: number;
  statement: string;
  keyIdea: string;
  whyItWorks?: string;
  toyExample?: ToyExampleData;
  quickCheck?: QuickCheckData;
  steps: AlgebraicStep[];
  altSolutions?: AltSolution[];
  takeaway: string;
  pitfall?: string;
  refs?: string[];
  bookFigure?: string;
  statementDiagram?: 'carrom-examples';
}

export type ProofSummary = Pick<ProofItemData,
  'id' | 'chapter' | 'badge' | 'title' | 'kind' | 'stage' | 'mode' |
  'liveModuleId' | 'source' | 'isPyq' | 'priority' | 'refs'
>;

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
