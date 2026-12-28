export type BoardAccent = 'accent' | 'blue' | 'gold' | 'green' | 'violet' | 'red';

export type StatementFlowPart =
  | { type: 'pill'; math: string; tone: BoardAccent }
  | { type: 'connector'; text: string; tone?: BoardAccent };

export interface HypothesisCheckBranch {
  pillMath: string;
  pillTone: BoardAccent;
  label?: string;
  hintLabel?: string;
  hintBody?: string;
}

export interface InteractiveCheckPrompt {
  promptText: string;
  inputPrefix: string;
  placeholder?: string;
  acceptedAnswers: readonly string[];
  correctFeedback: string;
  wrongFeedback: string;
  revealAnswer: string;
}

export interface SocraticQuestion {
  id: string;
  label: string;
  prompt: string;
  answer: string;
}

export interface ComparisonBranch {
  id: string;
  title: string;
  tone: BoardAccent;
  body: string;
  math?: string;
}

export interface PictorialRow {
  caption?: string;
  math: readonly string[];
  note?: string;
}

export interface ProofStepLine {
  math: string;
  reason: string;
  highlight?: boolean;
}

export interface ProofSubStep {
  heading: string;
  whyMove?: string;
  lines?: readonly ProofStepLine[];
  math?: readonly string[];
  body?: string;
}

export interface StepLadderNode {
  math: string;
  sublabel?: string;
  tone?: BoardAccent;
}

export interface FactorOverlapRow {
  label: string;
  items: readonly {
    math: string;
    tone?: BoardAccent;
    highlight?: boolean;
  }[];
  note?: string;
}

export interface ParallelTableRow {
  cells: readonly string[];
  highlight?: boolean;
}

export interface PropertyGridCard {
  math: string;
  label: string;
  tone: BoardAccent;
}

export type VisualLabSpec =
  | {
      kind: 'step-ladder';
      heading: string;
      caption?: string;
      nodes: readonly StepLadderNode[];
      arrowLabel?: string;
      footer?: string;
    }
  | {
      kind: 'factor-overlap';
      heading: string;
      caption?: string;
      rows: readonly FactorOverlapRow[];
      takeawayMath?: string;
      takeawayNote?: string;
    }
  | {
      kind: 'parallel-table';
      heading: string;
      caption?: string;
      headers: readonly string[];
      rows: readonly ParallelTableRow[];
      footer?: string;
    }
  | {
      kind: 'property-grid';
      heading: string;
      cards: readonly PropertyGridCard[];
    };

export interface PracticeDrill {
  num: number;
  tag: string;
  source?: string;
  prompt: string;
}

export interface StatementFlowRow {
  badge?: string;
  title?: string;
  highlight?: boolean;
  parts: readonly StatementFlowPart[];
}

export interface ConceptBoardSpec {
  intuition?: {
    kind: 'basic' | 'key-tip';
    text: string;
  };
  statementFlow?: {
    label: string;
    subtitle?: string;
    parts?: readonly StatementFlowPart[];
    rows?: readonly StatementFlowRow[];
    caption?: string;
  };
  visualLab?: VisualLabSpec;
  topComparison?: {
    rootLabel: string;
    left: ComparisonBranch;
    right: ComparisonBranch;
  };
  questions?: readonly SocraticQuestion[];
  example?: {
    heading: string;
    setupMath?: string;
    setupText?: string;
    branches?: readonly [HypothesisCheckBranch, HypothesisCheckBranch];
    conclusion?: {
      connector: string;
      pillMath: string;
      pillTone: BoardAccent;
    };
    interactiveCheck?: InteractiveCheckPrompt;
  };
  pictorial?: {
    heading: string;
    steps: readonly PictorialRow[];
  };
  proof?: {
    eyebrow: string;
    title: string;
    tone: BoardAccent;
    steps: readonly ProofSubStep[];
    caution?: {
      title: string;
      text: string;
    };
  };
  postProofQuestions?: readonly SocraticQuestion[];
  thinkPrompt?: {
    question: string;
    answer: string;
  };
  practice?: {
    title: string;
    subtitle?: string;
    problems: readonly PracticeDrill[];
  };
}
