import { CH02_BRIDGES } from './bridges/ch02';
import { CH02_EXAMPLE_L1_ITEMS } from './ch02_examples';
import { CH02_PROBLEM_ITEMS } from './ch02_problems';
import { CH02_THEORY_ITEMS } from './ch02_theory';
import type { ProofItemData } from './types';

/**
 * Complete Chapter 2 inventory (50 verified items: 2 Bridges + 48 from ch02, pages 58–98):
 * - 2 Foundation Bridges (Bridge 2.0, Bridge 2.1)
 * - 13 Def / Thm / Lem (Def 2.1 – Thm 2.16; Thm 2.9 linked to `euclid-primorial`, Thm 2.13 linked to `sieve-venn`)
 * - 8 Worked Examples (WE 2.5, WE 2.17 – WE 2.23; WE 2.21 linked to `divisor-involution`)
 * - 5 Level 1 Foundation Problems (L1.1 – L1.5)
 * - 17 Level 2 ISI/CMI PYQs & Titu Core Problems (L2.1 – L2.17, incl. 15 ISI/CMI PYQs; L2.9 linked to `mod30-wheel`)
 * - 5 Level 3 Olympiad Challenge Problems (L3.1 – L3.5; L3.4 linked to `chebyshev-primorial`, L3.5 linked to `divisor-telescope`)
 */
export const CH02_ITEMS: ProofItemData[] = [
  ...CH02_BRIDGES,
  ...CH02_THEORY_ITEMS,
  ...CH02_EXAMPLE_L1_ITEMS,
  ...CH02_PROBLEM_ITEMS,
];
