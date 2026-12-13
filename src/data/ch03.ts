import { CH03_BRIDGES } from './bridges/ch03';
import { CH03_EXAMPLE_L1_ITEMS } from './ch03_examples';
import { CH03_PROBLEM_ITEMS } from './ch03_problems';
import { CH03_THEORY_ITEMS } from './ch03_theory';
import type { ProofItemData } from './types';

/**
 * Complete Chapter 3 Syllabus (Positional Base Systems, Digits, Repunits & Divisibility Criteria)
 * Source: ch03 (pages 99–138, printed pages 93–131)
 *
 * Verified Inventory (50 items: 2 Bridges + 48 core items):
 * - Foundation Bridges: 2 (bridge-3.0, bridge-3.1)
 * - Def / Thm / Lem:   13 (thm-3.1 .. thm-3.14; thm-3.8 -> `mod13-cycle`, thm-3.9 -> `digit-sum-carry`)
 * - Worked Examples:    9 (we-3.6, we-3.15 .. we-3.22; we-3.22 -> `pandigital-repunit`)
 * - Level 1 Drills:     5 (l1.1 .. l1.5)
 * - Level 2 PYQs/BM:   16 (l2.1 .. l2.15, l2.17, incl. 15 official ISI/CMI PYQs; l2.13 -> `josephus-circle`, l2.15 -> `repeating-block-power`)
 * - Level 3 Olympiad:   5 (l3.1 .. l3.5; l3.4 -> `balanced-ternary-scale`, l3.5 -> `greedy-ap-base`)
 */
export const CH03_ITEMS: ProofItemData[] = [
  ...CH03_BRIDGES,
  ...CH03_THEORY_ITEMS,
  ...CH03_EXAMPLE_L1_ITEMS,
  ...CH03_PROBLEM_ITEMS,
];
