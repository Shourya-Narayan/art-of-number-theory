import type { ProofItemData } from './types';
import { CH09_BRIDGES } from './bridges/ch09';
import { CH09_THEORY_ITEMS } from './ch09_theory';
import { CH09_EXAMPLE_ITEMS } from './ch09_examples';
import { CH09_PROBLEM_ITEMS } from './ch09_problems';

/**
 * Chapter 9: Orders, Primitive Roots, Quadratic Residues & Two Squares (Complete 44-item Catalog):
 * - 2 Foundation Bridges (bridge-9.0, bridge-9.1)
 * - 20 Def / Thm / Lem (def-9.1 through thm-9.20, including LIVE thm-9.15 → ch9/eisenstein-qr)
 * - 8 Worked Examples (we-9.20 through we-9.27, with altSolutions on we-9.21)
 * - 4 Level 1 Problems (l1.1–l1.4)
 * - 5 Level 2 Problems (ISI PYQs: l2.1–l2.5)
 * - 5 Level 3 Problems (Olympiad Extensions: l3.1–l3.5)
 */
export const CH09_ITEMS: ProofItemData[] = [
  ...CH09_BRIDGES,
  ...CH09_THEORY_ITEMS,
  ...CH09_EXAMPLE_ITEMS,
  ...CH09_PROBLEM_ITEMS,
];
