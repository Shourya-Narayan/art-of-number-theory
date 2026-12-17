import { CH05_BRIDGES } from './bridges/ch05';
import { CH05_EXAMPLE_L1_ITEMS } from './ch05_examples';
import { CH05_PROBLEM_ITEMS } from './ch05_problems';
import { CH05_THEORY_ITEMS } from './ch05_theory';
import type { ProofItemData } from './types';

/**
 * Chapter 5 Complete Syllabus Inventory (49 items: 2 Bridges + 47 core items):
 * -  2 Foundation Bridges (Bridge 5.0, Bridge 5.1)
 * - 20 Def / Thm / Lem (Thm 5.3 -> `korselt-filter`, Thm 5.4 -> `wilson-wheel`, Thm 5.13 -> `lucas-sierpinski`, Lem 5.15 -> `euler-lasso`)
 * -  7 Worked Examples (WE 5.17 – WE 5.23; WE 5.18 -> `euler-power-tower`, altSolution on WE 5.21)
 * -  5 Level 1 Warm-Ups (L1.1 – L1.5)
 * - 10 Level 2 ISI/CMI PYQs & Contest Problems (L2.1 – L2.10, 7 official PYQs)
 * -  5 Level 3 Olympiad Challenges (L3.1 – L3.5)
 */
export const CH05_ITEMS: ProofItemData[] = [
  ...CH05_BRIDGES,
  ...CH05_THEORY_ITEMS,
  ...CH05_EXAMPLE_L1_ITEMS,
  ...CH05_PROBLEM_ITEMS,
];
