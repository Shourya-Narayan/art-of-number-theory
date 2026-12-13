import { CH08_BRIDGES } from './bridges/ch08';
import { CH08_EXAMPLE_ITEMS } from './ch08_examples';
import { CH08_PROBLEM_ITEMS } from './ch08_problems';
import { CH08_THEORY_ITEMS } from './ch08_theory';
import type { ProofItemData } from './types';

/**
 * Chapter 8: p-adic Valuations, Legendre's Formula & Lifting the Exponent (LTE)
 * Complete verified syllabus (38 items: 1 Bridge + 37 core items):
 * - 1 Foundation Bridge (bridge-8.0)
 * - 13 Def / Thm / Lem (def-8.1..thm-8.13)
 * - 7 Worked Examples (we-8.13..we-8.19)
 * - 5 Level 1 Problems (l1.1..l1.5)
 * - 7 Level 2 Problems (l2.1..l2.7, including 4 official ISI/CMI PYQs)
 * - 5 Level 3 Olympiad Problems (l3.1..l3.5)
 */
export const CH08_ITEMS: ProofItemData[] = [
  ...CH08_BRIDGES,
  ...CH08_THEORY_ITEMS,
  ...CH08_EXAMPLE_ITEMS,
  ...CH08_PROBLEM_ITEMS,
];
