import { CH07_BRIDGES } from './bridges/ch07';
import { CH07_EXAMPLE_ITEMS } from './ch07_examples';
import { CH07_PROBLEM_ITEMS } from './ch07_problems';
import { CH07_THEORY_ITEMS } from './ch07_theory';
import type { ProofItemData } from './types';

/**
 * Chapter 7: Floor & Ceiling Functions, Fractional Parts, Beatty & Conjugates
 * Complete verified syllabus (40 items: 1 Bridge + 39 core items):
 * - 1 Foundation Bridge (bridge-7.0)
 * - 11 Def / Thm / Lem (def-7.1..thm-7.11; thm-7.7 linked to LIVE canvas `ch7/gauss-hyperbola`)
 * - 9 Worked Examples (we-7.12..we-7.20)
 * - 5 Level 1 Problems (l1.1..l1.5)
 * - 9 Level 2 Problems (l2.1..l2.9, including 6 official ISI/CMI PYQs)
 * - 5 Level 3 Olympiad Problems (l3.1..l3.5)
 */
export const CH07_ITEMS: ProofItemData[] = [
  ...CH07_BRIDGES,
  ...CH07_THEORY_ITEMS,
  ...CH07_EXAMPLE_ITEMS,
  ...CH07_PROBLEM_ITEMS,
];
