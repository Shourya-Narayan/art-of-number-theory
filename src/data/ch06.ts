import type { ProofItemData } from './types';
import { CH06_BRIDGES } from './bridges/ch06';
import { CH06_THEORY_ITEMS } from './ch06_theory';
import { CH06_EXAMPLE_L1_ITEMS } from './ch06_examples';
import { CH06_PROBLEM_ITEMS } from './ch06_problems';

/**
 * Chapter 6: Multiplicative Functions, Divisor Sums, Dirichlet Convolution & Möbius Inversion
 * Complete 44-item catalog (1 Bridge + 17 Def/Thm/Lem + 7 WE + 5 L1 + 9 L2 [6 ISI/CMI PYQs] + 5 L3).
 * Source: ch06.pdf (original book PDF pages 209–244).
 */
export const CH06_ITEMS: ProofItemData[] = [
  ...CH06_BRIDGES,
  ...CH06_THEORY_ITEMS,
  ...CH06_EXAMPLE_L1_ITEMS,
  ...CH06_PROBLEM_ITEMS,
];
