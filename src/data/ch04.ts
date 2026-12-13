import type { ProofItemData } from './types';
import { CH04_BRIDGES } from './bridges/ch04';
import { CH04_EXAMPLE_L1_ITEMS } from './ch04_examples';
import { CH04_PROBLEM_ITEMS } from './ch04_problems';
import { CH04_THEORY_ITEMS } from './ch04_theory';

/**
 * Chapter 4: Congruence Arithmetic, Equal Sets & The Chinese Remainder Theorem
 * Complete verified inventory (49 items: 2 Bridges + 47 core items):
 * - 2 Foundation Bridges (Bridge 4.0, Bridge 4.1)
 * - 16 Def / Thm / Lem (Thm 4.7 -> `crt-grid`, Lem 4.9 -> `equal-sets-map`, Thm 4.16 -> `hensel-lifting`)
 * - 7 Worked Examples (WE 4.16 – WE 4.22)
 * - 6 Level 1 Problems (L1.1 – L1.6)
 * - 13 Level 2 Problems (11 Official ISI/CMI PYQs L2.1–L2.11 + 2 Titu Bridges L2.12–L2.13)
 * - 5 Level 3 Olympiad Synthesis Problems (L3.1 – L3.5; L3.3 -> `crt-lattice-block`)
 */
export const CH04_ITEMS: ProofItemData[] = [
  ...CH04_BRIDGES,
  ...CH04_THEORY_ITEMS,
  ...CH04_EXAMPLE_L1_ITEMS,
  ...CH04_PROBLEM_ITEMS,
];
