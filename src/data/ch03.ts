import { CH03_BRIDGES } from './bridges/ch03';
import { CH03_EXAMPLE_L1_ITEMS } from './ch03_examples';
import { CH03_PROBLEM_ITEMS } from './ch03_problems';
import { CH03_THEORY_ITEMS } from './ch03_theory';
import type { ProofItemData } from './types';

/**
 * Complete Chapter 3 Syllabus (Positional Base Systems, Digits, Repunits & Divisibility Criteria)
 * Source: nt.pdf / ch03.pdf (original PDF pages 99–138, printed pages 93–131)
 *
 * Verified Inventory (50 items: 1 Bridge + 49 core items):
 * - Foundation Bridge: 1 (bridge-3.0)
 * - Def / Thm / Lem: 13 (thm-3.1, def-3.2, thm-3.3, def-3.4, thm-3.5 [LIVE mod13-cycle], thm-3.7, thm-3.8, thm-3.9, def-3.10, lem-3.11, thm-3.12, thm-3.13, thm-3.14)
 * - Worked Examples:  9 (we-3.6, we-3.15 – we-3.22)
 * - Level 1 Drills:   5 (l1.1 – l1.5)
 * - Level 2 PYQs/BM: 17 (l2.1 – l2.17, including 15 official ISI/CMI PYQs l2.1–l2.15)
 * - Level 3 Olympiad: 5 (l3.1 – l3.5)
 */
export const CH03_ITEMS: ProofItemData[] = [
  ...CH03_BRIDGES,
  ...CH03_THEORY_ITEMS,
  ...CH03_EXAMPLE_L1_ITEMS,
  ...CH03_PROBLEM_ITEMS,
];
