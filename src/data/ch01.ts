import { CH01_BRIDGES } from './bridges/ch01';
import { CH01_EXAMPLES_ITEMS } from './ch01_examples';
import { CH01_PROBLEMS_ITEMS } from './ch01_problems';
import { CH01_THEORY_ITEMS } from './ch01_theory';
import type { ProofItemData } from './types';

/**
 * Complete Chapter 1 dataset from ch01.pdf (pages 8–57) + 2 Beginner Bridges:
 * 2 Bridges + 19 Def/Thm/Lem + 7 WE + 5 L1 + 13 L2 (incl. 10 ISI/CMI PYQs) + 5 L3 = 51 verified items.
 */
export const CH01_ITEMS: ProofItemData[] = [
  ...CH01_BRIDGES,
  ...CH01_THEORY_ITEMS,
  ...CH01_EXAMPLES_ITEMS,
  ...CH01_PROBLEMS_ITEMS,
];
