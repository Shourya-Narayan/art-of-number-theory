import { CH02_BRIDGES } from './bridges/ch02';
import { CH02_EXAMPLE_L1_ITEMS } from './ch02_examples';
import { CH02_PROBLEM_ITEMS } from './ch02_problems';
import { CH02_THEORY_ITEMS } from './ch02_theory';
import type { ProofItemData } from './types';

/**
 * Complete Chapter 2 inventory (51 verified items: 1 Bridge + 50 from ch02.pdf, pages 58–98):
 * - 1 Foundation Bridge (Bridge 2.0)
 * - 14 Def / Thm / Lem (Def 2.1 – Thm 2.16; Thm 2.13 linked to LIVE module `sieve-venn`)
 * - 9 Worked Examples (WE 2.3, WE 2.5, WE 2.17 – WE 2.23)
 * - 5 Level 1 Foundation Problems (L1.1 – L1.5)
 * - 17 Level 2 ISI/CMI PYQs & Titu Core Problems (L2.1 – L2.17, incl. 15 ISI/CMI PYQs)
 * - 5 Level 3 Olympiad Challenge Problems (L3.1 – L3.5)
 */
export const CH02_ITEMS: ProofItemData[] = [
  ...CH02_BRIDGES,
  ...CH02_THEORY_ITEMS,
  ...CH02_EXAMPLE_L1_ITEMS,
  ...CH02_PROBLEM_ITEMS,
];
