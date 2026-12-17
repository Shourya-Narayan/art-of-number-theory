import type { ProofItemData } from './types';
import { CH09_BRIDGES } from './bridges/ch09';
import { CH09_THEORY_ITEMS } from './ch09_theory';
import { CH09_EXAMPLE_ITEMS } from './ch09_examples';
import { CH09_PROBLEM_ITEMS } from './ch09_problems';

/**
 * Chapter 9: Orders, Primitive Roots, Quadratic Residues & Two Squares (Complete 48-item Catalog):
 * - 2 Foundation Bridges (bridge-9.0, bridge-9.1)
 * - 23 Def / Thm / Lem (Thm 9.8 -> `primitive-root-cycle`, Thm 9.12 -> `qr-mirror-symmetry`, Lem 9.13 -> `gauss-qr-lemma`, Thm 9.15 -> `eisenstein-qr`, Lem 9.17 -> `thue-pigeonhole`)
 * - 8 Worked Examples (we-9.20 through we-9.27, with altSolutions on we-9.21)
 * - 5 Level 1 Problems (l1.1–l1.5)
 * - 5 Level 2 Problems (ISI PYQs: l2.1–l2.5)
 * - 5 Level 3 Problems (Olympiad Extensions: l3.1–l3.5)
 */
export const CH09_ITEMS: ProofItemData[] = [
  ...CH09_BRIDGES,
  ...CH09_THEORY_ITEMS,
  ...CH09_EXAMPLE_ITEMS,
  ...CH09_PROBLEM_ITEMS,
];
