export interface SprintLinkTarget {
  label: string;
  chapter: number;
  targetId: string;
}

export interface SprintWeekPlan {
  week: number;
  daysLabel: string;
  chaptersLabel: string;
  title: string;
  pyqQuota: string;
  focus: string;
  liveTargets: SprintLinkTarget[];
}

export interface SprintDayBlock {
  days: string;
  week: number;
  chaptersLabel: string;
  coreTheory: string;
  mandatorySummary: string;
  targets: SprintLinkTarget[];
}

export const CH12_DAILY_DRILL_LOOP =
  'Daily Drill Loop: Read Stage 1–2 proofs → Memorize the chapter card → Blind-trigger drill (90s/problem) → Full Level 2 PYQ write-ups.';

/**
 * Section 12.4: Figure 12.2 Four-Week ISI & CMI Number Theory Sprint Roadmap (ch12.pdf p. 19)
 */
export const CH12_SPRINT_WEEKS: SprintWeekPlan[] = [
  {
    week: 1,
    daysLabel: 'Days 1–7',
    chaptersLabel: 'Ch. 1–3',
    title: 'Euclidean, FTA, Bases & Repunits',
    pyqQuota: '40 PYQs (Ch. 1–3)',
    focus:
      'Master the Division Algorithm, Bézout’s Identity, Ideal Theorem, Frobenius symmetry, multiset $v_p$ lattice laws, SFFT, block divisibility rules, repunits, and Cantor factorial base.',
    liveTargets: [
      { label: 'Ch.1 Euclid Tiling', chapter: 1, targetId: 'thm-1.10' },
      { label: 'Ch.1 Frobenius Lanes', chapter: 1, targetId: 'thm-1.13' },
      { label: 'Ch.2 p-adic Towers', chapter: 2, targetId: 'thm-2.13' },
      { label: 'Ch.3 Mod-13 Cycle', chapter: 3, targetId: 'thm-3.8' },
    ],
  },
  {
    week: 2,
    daysLabel: 'Days 8–14',
    chaptersLabel: 'Ch. 4–6',
    title: 'CRT, Equal Sets, Euler/Lucas, Möbius',
    pyqQuota: '24 PYQs (Ch. 4–6)',
    focus:
      'Lock in the cancellation law, Equal Sets, CRT idempotents, non-coprime CRT, Hensel lifting, FLT, Korselt, Wilson, non-coprime Euler shift, Lucas’s Theorem, Dirichlet convolution, and Möbius inversion.',
    liveTargets: [
      { label: 'Ch.4 Linear Congruence Wheel', chapter: 4, targetId: 'thm-4.5' },
      { label: 'Ch.4 CRT Grid', chapter: 4, targetId: 'thm-4.7' },
      { label: 'Ch.4 Equal Sets', chapter: 4, targetId: 'lem-4.9' },
      { label: 'Ch.5 Wilson Wheel', chapter: 5, targetId: 'thm-5.4' },
      { label: 'Ch.5 Lucas Fractal', chapter: 5, targetId: 'thm-5.13' },
      { label: 'Ch.6 Euclid–Euler Scale', chapter: 6, targetId: 'thm-6.5' },
      { label: 'Ch.6 Dirichlet Lattice', chapter: 6, targetId: 'thm-6.12' },
      { label: 'Ch.6 Hasse Cube', chapter: 6, targetId: 'thm-6.15' },
    ],
  },
  {
    week: 3,
    daysLabel: 'Days 15–21',
    chaptersLabel: 'Ch. 7–9',
    title: 'Floors, vₚ/LTE, Orders, QR & x² + y²',
    pyqQuota: '15 PYQs (Ch. 7–9)',
    focus:
      'Master Hermite’s identity, Gauss lattice sums, Dirichlet hyperbola, Beatty’s theorem, algebraic conjugates, Legendre, Kummer, all $4$ LTE cases, Zsigmondy, multiplicative orders, primitive roots, QR, and Fermat’s Two-Square Theorem.',
    liveTargets: [
      { label: 'Ch.7 Gauss Lattice', chapter: 7, targetId: 'thm-7.7' },
      { label: 'Ch.7 Dirichlet Hyperbola', chapter: 7, targetId: 'thm-7.9' },
      { label: 'Ch.8 Legendre/Kummer', chapter: 8, targetId: 'thm-8.5' },
      { label: 'Ch.8 Kummer Carries', chapter: 8, targetId: 'thm-8.6' },
      { label: 'Ch.8 LTE Tower', chapter: 8, targetId: 'thm-8.9' },
      { label: 'Ch.9 Primitive Roots', chapter: 9, targetId: 'thm-9.8' },
      { label: 'Ch.9 Eisenstein QR', chapter: 9, targetId: 'thm-9.15' },
    ],
  },
  {
    week: 4,
    daysLabel: 'Days 22–28',
    chaptersLabel: 'Ch. 10–12',
    title: 'ℤ[X], Diophantine 6-Play & Timed Mocks',
    pyqQuota: '37 PYQs + Mocks',
    focus:
      'Synthesize $(a - b) \\mid (P(a) - P(b))$, Rational Root, polynomial Bézout, Eisenstein, algebraic integers, Kronecker, Pythagorean descent, Vieta jumping, Pell, continued fractions, blind $42$-signal drills, and full $2$-hour mocks.',
    liveTargets: [
      { label: 'Ch.10 Lagrange Basis', chapter: 10, targetId: 'thm-10.10' },
      { label: 'Ch.10 Finite Diff', chapter: 10, targetId: 'thm-10.11' },
      { label: 'Ch.10 Poly Bézout', chapter: 10, targetId: 'thm-10.23' },
      { label: 'Ch.10 Kronecker Disk', chapter: 10, targetId: 'thm-10.25' },
      { label: 'Ch.11 Vieta Jumping', chapter: 11, targetId: 'thm-11.11' },
      { label: 'Ch.11 Farey Mediant Fan', chapter: 11, targetId: 'thm-11.20' },
      { label: 'Ch.12 Mastery DAG', chapter: 12, targetId: 'nt-roadmap-dag' },
    ],
  },
];

/**
 * Section 12.4: Table 12.21 28-Day Actionable Revision and PYQ Sprint Plan (ch12.pdf p. 19)
 */
export const CH12_SPRINT_DAYS: SprintDayBlock[] = [
  {
    days: 'Days 1–3',
    week: 1,
    chaptersLabel: 'Chapters 1 & 2',
    coreTheory:
      'Master Division Alg., Bézout, Ideal Theorem ($a\\mathbb{Z} + b\\mathbb{Z}$), Frobenius, Multiset $v_p$, $3$-var. lattice laws, SFFT, Sophie Germain.',
    mandatorySummary:
      'ISI UGA 2021 Q17, 2022 Q9, 2024 Q11/Q16; UGB 2021 Q2; CMI 2015 A3/B5, 2016 A7, 2011 C1, 2018 B6.',
    targets: [
      { label: 'ISI UGA 2021 Q17', chapter: 1, targetId: 'l2.5' },
      { label: 'ISI UGA 2022 Q9', chapter: 1, targetId: 'l2.6' },
      { label: 'ISI UGA 2024 Q11', chapter: 2, targetId: 'l2.9' },
      { label: 'ISI UGA 2024 Q16', chapter: 2, targetId: 'l2.10' },
      { label: 'ISI UGB 2021 Q2', chapter: 1, targetId: 'l2.8' },
      { label: 'CMI 2015 A3', chapter: 1, targetId: 'l2.1' },
      { label: 'CMI 2015 B5', chapter: 1, targetId: 'l2.2' },
      { label: 'CMI 2016 A7', chapter: 1, targetId: 'l2.3' },
      { label: 'CMI 2011 C1', chapter: 2, targetId: 'l2.5' },
      { label: 'CMI 2018 B6', chapter: 1, targetId: 'l2.4' },
    ],
  },
  {
    days: 'Days 4–7',
    week: 1,
    chaptersLabel: 'Chapter 3',
    coreTheory:
      'Base-$b$ digit counts, block rules ($7, 11, 13, 37, 101$), repunits $\\gcd(R_m, R_n)$, Cantor factorial base for $\\mathbb{Q}$.',
    mandatorySummary:
      'ISI UGB 2021 Q3, 2023 Q1, 2017 Q5, 2016 S Q7/Q39; UGA 2026 A18, 2018 Q6/Q18, 2023 Q8; CMI 2013 B3.',
    targets: [
      { label: 'ISI UGB 2021 Q3', chapter: 3, targetId: 'l2.1' },
      { label: 'ISI UGB 2023 Q1', chapter: 3, targetId: 'l2.2' },
      { label: 'ISI UGB 2017 Q5', chapter: 3, targetId: 'l2.3' },
      { label: 'ISI 2016 S Q7', chapter: 3, targetId: 'l2.4' },
      { label: 'ISI 2016 S Q39', chapter: 3, targetId: 'l2.6' },
      { label: 'ISI UGA 2026 A18', chapter: 3, targetId: 'l2.7' },
      { label: 'ISI UGA 2018 Q6', chapter: 3, targetId: 'l2.10' },
      { label: 'ISI UGA 2018 Q18', chapter: 3, targetId: 'l2.11' },
      { label: 'ISI UGA 2023 Q8', chapter: 3, targetId: 'l2.8' },
      { label: 'CMI 2013 B3', chapter: 3, targetId: 'l2.15' },
    ],
  },
  {
    days: 'Days 8–10',
    week: 2,
    chaptersLabel: 'Chapter 4',
    coreTheory:
      'Cancellation law, Equal Sets, CRT with idempotents, non-coprime CRT, Hensel lifting, small-modulus squares and cubes, prefix-sum Pigeonhole.',
    mandatorySummary:
      'ISI UGB 2026 Q6, 2017 Q1, 2016 M Q8; UGA 2023 Q11, 2022 Q19, 2016 M Q18; CMI 2021 A2, 2020 A10, 2010 B1, 2015 B3.',
    targets: [
      { label: 'ISI UGB 2026 Q6', chapter: 4, targetId: 'l2.5' },
      { label: 'ISI UGB 2017 Q1', chapter: 4, targetId: 'l2.10' },
      { label: 'ISI 2016 M Q8', chapter: 4, targetId: 'l2.6' },
      { label: 'ISI UGA 2023 Q11', chapter: 4, targetId: 'l2.7' },
      { label: 'ISI UGA 2022 Q19', chapter: 4, targetId: 'l2.8' },
      { label: 'ISI 2016 M Q18', chapter: 4, targetId: 'l2.9' },
      { label: 'CMI 2021 A2', chapter: 4, targetId: 'l2.1' },
      { label: 'CMI 2020 A10', chapter: 4, targetId: 'l2.2' },
      { label: 'CMI 2010 B1', chapter: 4, targetId: 'l2.3' },
      { label: 'CMI 2015 B3', chapter: 4, targetId: 'l2.4' },
    ],
  },
  {
    days: 'Days 11–14',
    week: 2,
    chaptersLabel: 'Chapters 5 & 6',
    coreTheory:
      'FLT, Korselt, Wilson, non-coprime Euler shift, Lucas’s Theorem, $\\tau/\\sigma/\\prod d$, Dirichlet convolution, Möbius, Euclid–Euler.',
    mandatorySummary:
      'ISI UGA 2023 Q4/Q15, 2022 Q21, 2016 S Q67/Q72/Q81; UGB 2022 Q5, 2023 Q4; CMI 2010 A5, 2016 A3, 2019 A1, 2020 A8.',
    targets: [
      { label: 'ISI UGA 2023 Q4', chapter: 5, targetId: 'l2.3' },
      { label: 'ISI UGA 2023 Q15', chapter: 6, targetId: 'l2.3' },
      { label: 'ISI UGA 2022 Q21', chapter: 5, targetId: 'l2.4' },
      { label: 'ISI 2016 S Q67', chapter: 5, targetId: 'l2.6' },
      { label: 'ISI 2016 S Q72', chapter: 6, targetId: 'l2.4' },
      { label: 'ISI 2016 S Q81', chapter: 5, targetId: 'l2.7' },
      { label: 'ISI UGB 2022 Q5', chapter: 6, targetId: 'l2.1' },
      { label: 'ISI UGB 2023 Q4', chapter: 6, targetId: 'l2.2' },
      { label: 'CMI 2010 A5', chapter: 5, targetId: 'l2.1' },
      { label: 'CMI 2016 A3', chapter: 5, targetId: 'l2.2' },
      { label: 'CMI 2019 A1', chapter: 6, targetId: 'l2.5' },
      { label: 'CMI 2020 A8', chapter: 6, targetId: 'l2.6' },
    ],
  },
  {
    days: 'Days 15–18',
    week: 3,
    chaptersLabel: 'Chapters 7 & 8',
    coreTheory:
      'Hermite’s identity, Gauss lattice sum, Dirichlet hyperbola, Beatty, algebraic conjugates, Legendre, Kummer, all $4$ LTE cases, Zsigmondy.',
    mandatorySummary:
      'ISI UGA 2023 Q20, 2021 Q29, 2020 Q12/Q14, 2019 Q27, 2016 M Q12, 2016 S Q85; CMI 2017 B4, 2014 A6.',
    targets: [
      { label: 'ISI UGA 2023 Q20', chapter: 7, targetId: 'l2.2' },
      { label: 'ISI UGA 2021 Q29', chapter: 7, targetId: 'l2.3' },
      { label: 'ISI UGA 2020 Q12', chapter: 7, targetId: 'l2.4' },
      { label: 'ISI UGA 2020 Q14', chapter: 7, targetId: 'l2.5' },
      { label: 'ISI UGA 2019 Q27', chapter: 8, targetId: 'l2.3' },
      { label: 'ISI 2016 M Q12', chapter: 8, targetId: 'l2.2' },
      { label: 'ISI 2016 S Q85', chapter: 8, targetId: 'l2.4' },
      { label: 'CMI 2017 B4', chapter: 7, targetId: 'l2.1' },
      { label: 'CMI 2014 A6', chapter: 8, targetId: 'l2.1' },
    ],
  },
  {
    days: 'Days 19–21',
    week: 3,
    chaptersLabel: 'Chapter 9',
    coreTheory:
      'Multiplicative order, primitive root criterion ($1, 2, 4, p^k, 2p^k$), Euler’s criterion, QR + supplements, Thue’s lemma, Two-Square Theorem.',
    mandatorySummary:
      'ISI UGB 2026 Q4, 2016 S Q26; UGA 2020 Q19, 2016 S Q61/Q75; Level 3 QR and $x^2 + y^2$ proofs.',
    targets: [
      { label: 'ISI UGB 2026 Q4', chapter: 9, targetId: 'l2.1' },
      { label: 'ISI 2016 S Q26', chapter: 9, targetId: 'l2.3' },
      { label: 'ISI UGA 2020 Q19', chapter: 9, targetId: 'l2.2' },
      { label: 'ISI 2016 S Q61', chapter: 9, targetId: 'l2.4' },
      { label: 'ISI 2016 S Q75', chapter: 9, targetId: 'l2.5' },
      { label: 'Ch.9 L3.1', chapter: 9, targetId: 'l3.1' },
      { label: 'Ch.9 L3.4', chapter: 9, targetId: 'l3.4' },
    ],
  },
  {
    days: 'Days 22–25',
    week: 4,
    chaptersLabel: 'Chapters 10 & 11',
    coreTheory:
      '$(a - b) \\mid (P(a) - P(b))$, Rational Root, polynomial Bézout, Eisenstein, algebraic integers, Kronecker, Pythagorean triples, descent, Vieta jumping, Pell, three/four squares, and continued fractions.',
    mandatorySummary:
      'ISI UGB 2019 Q7, 2020 Q1/Q7, 2019 Q1, 2018 Q7, 2017 Q6, 2026 Q8; UGA 2024 Q24, 2022 Q23; CMI 2014 B2, 2012 B7, 2019 A6, 2016 B6.',
    targets: [
      { label: 'ISI UGB 2019 Q7', chapter: 10, targetId: 'l2.1' },
      { label: 'ISI UGB 2020 Q1', chapter: 10, targetId: 'l2.4' },
      { label: 'ISI UGB 2020 Q7', chapter: 11, targetId: 'l2.6' },
      { label: 'ISI UGB 2019 Q1', chapter: 11, targetId: 'l2.8' },
      { label: 'ISI UGB 2018 Q7', chapter: 11, targetId: 'l2.7' },
      { label: 'ISI UGB 2017 Q6', chapter: 11, targetId: 'l2.9' },
      { label: 'ISI UGB 2026 Q8', chapter: 11, targetId: 'l2.5' },
      { label: 'ISI UGA 2024 Q24', chapter: 11, targetId: 'l2.13' },
      { label: 'ISI UGA 2022 Q23', chapter: 11, targetId: 'l2.18' },
      { label: 'CMI 2014 B2', chapter: 10, targetId: 'l2.2' },
      { label: 'CMI 2012 B7', chapter: 10, targetId: 'l2.3' },
      { label: 'CMI 2019 A6', chapter: 11, targetId: 'l2.2' },
      { label: 'CMI 2016 B6', chapter: 11, targetId: 'l2.4' },
    ],
  },
  {
    days: 'Days 26–28',
    week: 4,
    chaptersLabel: 'Chapter 12 Mocks',
    coreTheory:
      'Blind-flashcard drill across Section 12.2 (all $42$ pattern signals); sit two $2$-hour UGA/CMI-A speed papers and two $2$-hour UGB/CMI-B proof papers.',
    mandatorySummary:
      'Re-solve every missed PYQ in Tables 12.14–12.19 from blank paper; audit boundary cases ($p = 2, 3$, $4 \\nmid (x - y)$, $n$ even, composite moduli).',
    targets: [
      { label: '42 Signal Drill', chapter: 12, targetId: 'exam-playbook' },
      { label: 'ISI Directory (101)', chapter: 12, targetId: 'isi-pyq-index' },
      { label: 'CMI Directory (26)', chapter: 12, targetId: 'cmi-pyq-index' },
      { label: 'Fig 12.1 Mastery DAG', chapter: 12, targetId: 'nt-roadmap-dag' },
    ],
  },
];
