import { CH08_BRIDGES } from './bridges/ch08';
import { CH08_EXAMPLE_ITEMS } from './ch08_examples';
import { CH08_PROBLEM_ITEMS } from './ch08_problems';
import { CH08_THEORY_ITEMS } from './ch08_theory';
import type { ProofItemData } from './types';

/**
 * Chapter 8: p-adic Valuations, Legendre's Formula & Lifting the Exponent (LTE)
 * Complete verified syllabus (37 items: 2 Bridges + 35 core items):
 * - 2 Foundation Bridges (bridge-8.0, bridge-8.1)
 * - 12 Def / Thm / Lem (Lem 8.4 -> `ultrametric-lock`, Thm 8.5 -> `legendre-kummer`, Thm 8.6 -> `kummer-carries`, Thm 8.9 -> `lte-tower`, Thm 8.11 -> `zsigmondy-birth`)
 * - 7 Worked Examples (we-8.13..we-8.19)
 * - 5 Level 1 Problems (l1.1..l1.5)
 * - 6 Level 2 Problems (l2.1..l2.6, including 4 official ISI/CMI PYQs)
 * - 5 Level 3 Olympiad Problems (l3.1..l3.5)
 */
export const CH08_ITEMS: ProofItemData[] = [
  ...CH08_BRIDGES,
  ...CH08_THEORY_ITEMS,
  ...CH08_EXAMPLE_ITEMS,
  ...CH08_PROBLEM_ITEMS,
];
