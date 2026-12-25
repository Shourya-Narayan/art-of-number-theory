import { CH07_BRIDGES } from './bridges/ch07';
import { CH07_EXAMPLE_ITEMS } from './ch07_examples';
import { CH07_PROBLEM_ITEMS } from './ch07_problems';
import { CH07_THEORY_ITEMS } from './ch07_theory';
import type { ProofItemData } from './types';

/**
 * Chapter 7: Floor & Ceiling Functions, Fractional Parts, Beatty & Conjugates
 * Complete verified syllabus (41 items: 2 Bridges + 39 core items):
 * - 2 Foundation Bridges (bridge-7.0, bridge-7.1)
 * - 12 Def / Thm / Lem (Thm 7.5 -> `hermite-jumps`, Thm 7.7 -> `gauss-hyperbola`, Thm 7.9 -> `dirichlet-hyperbola`, Thm 7.10 -> `beatty-partition`)
 * - 9 Worked Examples (we-7.12..we-7.20)
 * - 5 Level 1 Problems (l1.1..l1.5)
 * - 8 Level 2 Problems (l2.1 -> `offset-floor-descent` .. l2.8, including official ISI/CMI PYQs)
 * - 5 Level 3 Olympiad Problems (l3.1..l3.5)
 */
export const CH07_ITEMS: ProofItemData[] = [
  ...CH07_BRIDGES,
  ...CH07_THEORY_ITEMS,
  ...CH07_EXAMPLE_ITEMS,
  ...CH07_PROBLEM_ITEMS,
];
