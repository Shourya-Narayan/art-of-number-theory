import type { ProofItemData } from './types';
import { CH10_BRIDGES } from './bridges/ch10';
import { CH10_THEORY_ITEMS } from './ch10_theory';
import { CH10_EXAMPLE_ITEMS } from './ch10_examples';
import { CH10_PROBLEM_ITEMS } from './ch10_problems';

/**
 * Chapter 10: Integer Polynomials, Algebraic Numbers & Arithmetic Constructions (Complete 49-item Catalog):
 * - 2 Foundation Bridges (bridge-10.0, bridge-10.1)
 * - 21 Def / Thm / Lem (Thm 10.5 -> `poly-div-orbit`, Thm 10.11 -> `finite-diff`, Thm 10.15 -> `eisenstein-newton`)
 * - 8 Worked Examples (we-10.24 through we-10.31)
 * - 5 Level 1 Problems (l1.1–l1.5)
 * - 8 Level 2 Problems (Official ISI/CMI PYQs: l2.1–l2.8)
 * - 5 Level 3 Problems (Olympiad & Challenge: l3.1–l3.5)
 */
export const CH10_ITEMS: ProofItemData[] = [
  ...CH10_BRIDGES,
  ...CH10_THEORY_ITEMS,
  ...CH10_EXAMPLE_ITEMS,
  ...CH10_PROBLEM_ITEMS,
];
