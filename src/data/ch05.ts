import { CH05_BRIDGES } from './bridges/ch05';
import { CH05_EXAMPLE_L1_ITEMS } from './ch05_examples';
import { CH05_PROBLEM_ITEMS } from './ch05_problems';
import { CH05_THEORY_ITEMS } from './ch05_theory';
import type { ProofItemData } from './types';

/**
 * Chapter 5 Complete Syllabus Inventory (45 items: 1 Bridge + 44 core items):
 * -  1 Foundation Bridge (Bridge 5.0)
 * - 17 Def / Thm / Lem (Thm 5.1 – Thm 5.17, with Thm 5.4 -> LIVE wilson-wheel and Thm 5.13 -> LIVE lucas-sierpinski)
 * -  7 Worked Examples (WE 5.17 – WE 5.23, with altSolution on WE 5.21)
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
