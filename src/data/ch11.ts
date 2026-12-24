import type { ProofItemData } from './types';
import { CH11_BRIDGES } from './bridges/ch11';
import { CH11_THEORY_ITEMS } from './ch11_theory';
import { CH11_EXAMPLE_ITEMS } from './ch11_examples';
import { CH11_PROBLEM_ITEMS_PART_A } from './ch11_problems_partA';
import { CH11_PROBLEM_ITEMS_PART_B } from './ch11_problems_partB';

/**
 * Chapter 11: Nonlinear Diophantine Equations, Descent, Vieta Jumping & Pell Equations (67 items):
 * - 2 Foundation Bridges (bridge-11.0, bridge-11.1)
 * - 19 Def / Thm / Lem (Thm 11.4 -> `square-squeezing`, Thm 11.9 -> `fermat-descent`, Thm 11.11 -> `vieta-jumping`, Thm 11.15 -> `pell-hyperbola`)
 * - 8 Worked Examples (we-11.16 through we-11.23)
 * - 5 Level 1 Problems (l1.1–l1.5)
 * - 29 Level 2 Problems (Official ISI/CMI PYQs: l2.1–l2.29)
 * - 4 Level 3 Problems (l3.1–l3.4)
 */
export const CH11_ITEMS: ProofItemData[] = [
  ...CH11_BRIDGES,
  ...CH11_THEORY_ITEMS,
  ...CH11_EXAMPLE_ITEMS,
  ...CH11_PROBLEM_ITEMS_PART_A,
  ...CH11_PROBLEM_ITEMS_PART_B,
];
