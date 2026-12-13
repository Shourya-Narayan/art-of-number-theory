import type { ProofItemData } from './types';

export {
  CH12_FORMULA_CARDS,
  CH12_TRIAGE_PROTOCOL,
  type FormulaCardRow,
  type FormulaRefLink,
  type MasterFormulaCard,
  type TriageStep,
} from './ch12_formulas';
export { CH12_TRIGGER_SIGNALS, type TriggerSignalRow } from './ch12_triggers';
export {
  CH12_ALL_PYQ_ROWS,
  CH12_CMI_PYQS,
  CH12_ISI_PYQS,
  CH12_PYQ_SUMMARY,
  CMI_2015_B5_VERIFICATION_NOTE,
  type PyqChapterSummaryRow,
  type PyqDirectoryRow,
  type PyqExamKind,
  type PyqPaperType,
} from './ch12_pyqs';
export {
  CH12_DAILY_DRILL_LOOP,
  CH12_SPRINT_DAYS,
  CH12_SPRINT_WEEKS,
  type SprintDayBlock,
  type SprintLinkTarget,
  type SprintWeekPlan,
} from './ch12_sprint';

export const CH12_ITEMS: ProofItemData[] = [
  {
    id: 'nt-roadmap-dag',
    chapter: 12,
    badge: 'Fig 12.1',
    title: 'Number Theory 12-Chapter Dependency DAG',
    kind: 'Ref',
    stage: 'Thm',
    mode: 'live',
    liveModuleId: 'nt-roadmap-dag',
    source: 'The Art of Number Theory · Ch.12 (Sec. 12.1)',
    priority: 'essential',
    page: 446,
    bookFigure: 'Fig 12.1 · Dependency Architecture Across Chapters 1–11',
    statement:
      'Interactive syllabus dependency map connecting foundational Euclidean, prime, and positional tools (Chapters 1–3) through the modular and $p$-adic engines (Chapters 4–8) to multiplicative orders, integer polynomials, and nonlinear Diophantine equations (Chapters 9–11). Switch to Algebraic or Split mode for all $10$ Master Formula Reference Cards (Tables 12.1–12.10).',
    keyIdea:
      'Mastery in number theory is compressing the structural architecture onto ten clean reference sheets so that every problem signature triggers the right weapon in seconds.',
    steps: [
      {
        label: '1. Part I: Foundations (Ch. 1–3)',
        math: ['\\text{WOP} \\to \\text{Bézout/Ideals} \\to \\text{FTA/Valuations} \\to \\text{Base-}b\\text{ \\& Repunits}'],
        note: 'Divisibility, Division Algorithm, Bézout, Frobenius, FTA, $v_p$ lattice laws, base-$b$ blocks, and Cantor factorial base (Tables 12.1–12.3).',
        tag: 'dag-p1',
      },
      {
        label: '2. Part II: Modular Engine (Ch. 4–6)',
        math: ['\\text{CRT \\& Equal Sets} \\to \\text{FLT/Euler/Wilson/Lucas} \\to \\text{Dirichlet \\& Möbius}'],
        note: 'Congruence rings, orthogonal idempotents, non-coprime Euler shift, divisor functions, and Möbius inversion (Tables 12.4–12.6).',
        tag: 'dag-p2',
      },
      {
        label: '3. Part III: Deep Tools (Ch. 7–9)',
        math: ['\\text{Floors/Beatty} + \\text{Legendre/Kummer/LTE} + \\text{Orders/QR/}x^2+y^2'],
        note: 'Hermite, Gauss lattice sums, Dirichlet hyperbola, exact $p$-adic lifting, Zsigmondy, primitive roots, and Two-Square Theorem (Tables 12.7–12.9).',
        tag: 'dag-p3',
      },
      {
        label: '4. Part IV: Synthesis & Exam Playbook (Ch. 10–12)',
        math: ['\\mathbb{Z}[X]\\text{ \\& Eisenstein} + \\text{6-Play Diophantines} \\to \\text{116 Official PYQs}'],
        note: 'Master Law $(a - b) \\mid (P(a) - P(b))$, algebraic integers, Pythagorean descent, Vieta jumping, and Pell (Table 12.10) backed by the full Chapter 12 Command Center.',
        isKeyManipulation: true,
        tag: 'dag-p4',
      },
    ],
    takeaway:
      'Audit every hypothesis alongside every conclusion before quoting a theorem: $\\gcd(a, m) = 1$, $p \\nmid x, y$, $n$ odd, $4 \\mid x - y$, monic $P \\in \\mathbb{Z}[X]$, and the three Zsigmondy exceptions.',
  },
  {
    id: 'exam-playbook',
    chapter: 12,
    badge: 'Playbook',
    title: '10 Master Formula Cards & 36 Exam Trigger Signals',
    kind: 'Ref',
    stage: 'Ex',
    mode: 'algebraic',
    source: 'Chapter 12 · Sec. 12.1–12.2 (Tables 12.1–12.13)',
    priority: 'essential',
    page: 447,
    statement:
      'Complete Chapter 12 rapid-reference command center: all $10$ Master Formula Reference Cards (Tables 12.1–12.10) and all $36$ Rapid Exam-Hall Trigger Signals (Tables 12.11–12.13) mapping “When You See $X$” to its 1st-Strike Move, 2nd-Strike Classic Trap, and direct theorem links.',
    keyIdea:
      'In timed ISI (UGA $2$-hour MCQ/MSQ, UGB $2$-hour proof) and CMI examinations, identifying the algebraic signature within the first $60$–$90$ seconds separates routine solves from stalled attempts.',
    steps: [
      {
        label: '1. Execute the 90-Second Exam-Hall Triage Protocol',
        math: ['\\text{Classify Universe} \\to \\text{Fire 1st-Strike (12.2)} \\to \\text{Audit Hypotheses} \\to \\text{Sanity-Check Exit}'],
        note: 'Browse all $10$ Formula Reference Cards and search all $36$ Trigger Signals in the interactive Command Center.',
        isKeyManipulation: true,
        tag: 'cmd-play',
      },
    ],
    takeaway:
      'Drill all $36$ Trigger Signals blind until every signature triggers both its 1st-strike weapon and its 2nd-strike edge-case trap automatically.',
  },
  {
    id: 'isi-pyq-index',
    chapter: 12,
    badge: 'ISI PYQs',
    title: 'Complete ISI B.Stat/B.Math PYQ Directory (101 Entries)',
    kind: 'Ref',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGA & UGB Archive (2015–2026 · Tables 12.14–12.18)',
    isPyq: true,
    priority: 'essential',
    page: 456,
    statement:
      'Complete cross-indexed directory of all $101$ official ISI B.Stat/B.Math Number Theory & Borderline/Hybrid entries ($90$ unique problems $+$ $11$ cross-paper repeats across 2015–2024 and 2026), filterable by `ISI UGA`, `ISI UGB`, Year, and Chapter, with every row jumping directly to `#chN/id`.',
    keyIdea:
      'ISI UGA rewards rapid modular/valuation eliminations and counting bounds; ISI UGB rewards structural proofs via ideals, CRT, Legendre/LTE, integer polynomials, and nonlinear Diophantines.',
    steps: [
      {
        label: '1. Filter & Jump Straight to Any of the 101 ISI Entries',
        math: ['90\\text{ Unique ISI} + 11\\text{ Cross-Paper Repeats} = 101\\text{ Indexed Rows}'],
        note: 'Click any row in the ISI & CMI PYQ Cross-Index to jump directly to its full proof with Practice Mode (`H`) ready.',
        tag: 'cmd-isi',
      },
    ],
    takeaway:
      'Use Table 12.20’s chapter distribution (led by Ch.11 with $25$ unique ISI PYQs and Ch.3 with $14$) to allocate timed revision where ISI tests heaviest.',
  },
  {
    id: 'cmi-pyq-index',
    chapter: 12,
    badge: 'CMI PYQs',
    title: 'Complete CMI B.Sc Entrance PYQ Directory (26 Entries)',
    kind: 'Ref',
    stage: 'L3',
    mode: 'algebraic',
    source: 'CMI Part A, B & C Archive (2010–2021 · Table 12.19)',
    isPyq: true,
    priority: 'essential',
    page: 461,
    statement:
      'Complete cross-indexed directory of all $26$ official CMI B.Sc. Entrance Number Theory problems (2010–2021, Part A, Part B, and Part C), including the verification repair on CMI 2015 Part B Q5 ($\\max \\gcd(2n + 9, 6n^2 + 11n - 2) = 35$), with every row linked straight to `#chN/id`.',
    keyIdea:
      'CMI Part A tests subtle edge cases and multi-select traps; CMI Part B rewards clean structural invariants (board unfolding, ideal closure, monovariant square-squeezing, resultant bounds).',
    steps: [
      {
        label: '1. Jump Directly to Any of the 26 CMI PYQs',
        math: ['90\\text{ Unique ISI} + 26\\text{ CMI} = 116\\text{ Total Official PYQs (2010–2026)}'],
        note: 'Filter by `CMI Part A`, `CMI Part B`, Year, or Chapter inside the PYQ Cross-Index and click any row to launch Practice Mode.',
        tag: 'cmd-cmi',
      },
    ],
    takeaway:
      'On CMI Part A questions, always sanity-check extreme boundary cases ($p = 2, 3$, $n = 0, 1$, prime powers, and non-integer real inputs) before finalizing your answer.',
  },
  {
    id: 'study-roadmap',
    chapter: 12,
    badge: 'Sprint',
    title: '4-Week ISI & CMI Sprint Study Schedule (28 Days)',
    kind: 'Ref',
    stage: 'Ex',
    mode: 'algebraic',
    source: 'Chapter 12 · Sec. 12.4 (Fig. 12.2 & Table 12.21)',
    priority: 'essential',
    page: 464,
    statement:
      'Structured $28$-day, $4$-week ISI & CMI Number Theory Sprint Schedule covering all $116$ official PYQs: Week 1 (Days 1–7, Ch.1–3, $40$ PYQs), Week 2 (Days 8–14, Ch.4–6, $24$ PYQs), Week 3 (Days 15–21, Ch.7–9, $15$ PYQs), and Week 4 (Days 22–28, Ch.10–12, $37$ PYQs $+$ timed mocks).',
    keyIdea:
      'Follow the Daily Drill Loop: read Stage 1–2 proofs $\\to$ memorize the chapter reference card $\\to$ blind-trigger drill ($90$s/problem) $\\to$ full Level 2 PYQ write-ups.',
    steps: [
      {
        label: '1. Execute Table 12.21 Day-by-Day Targets',
        math: ['\\text{Days 1–7 (40)} \\to \\text{Days 8–14 (24)} \\to \\text{Days 15–21 (15)} \\to \\text{Days 22–28 (37 + Mocks)}'],
        note: 'Click any day-block’s mandatory PYQ chip in the Sprint tab to jump straight into timed Practice Mode.',
        tag: 'cmd-sprint',
      },
    ],
    takeaway:
      'Reserve Days 26–28 for blind flashcards across all $36$ triggers, four timed $2$-hour mock papers, and blank-paper re-solves of every missed PYQ.',
  },
];
