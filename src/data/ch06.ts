import type { ProofItemData } from './types';
import { CH06_BRIDGES } from './bridges/ch06';
import { CH06_THEORY_ITEMS } from './ch06_theory';
import { CH06_EXAMPLE_L1_ITEMS } from './ch06_examples';
import { CH06_PROBLEM_ITEMS } from './ch06_problems';

/**
 * Chapter 6: Multiplicative Functions, Divisor Sums, Dirichlet Convolution & Möbius Inversion
 * Complete verified syllabus (46 items: 2 Bridges + 44 core items):
 * - 2 Foundation Bridges (bridge-6.0..bridge-6.1)
 * - 18 Def / Thm / Lem (Thm 6.9 -> `divisor-tensor`, Thm 6.10 -> `totient-buckets`, Thm 6.15 -> `hasse-divisors`)
 * - 7 Worked Examples (we-6.19..we-6.25)
 * - 5 Level 1 Problems (l1.1..l1.5)
 * - 9 Level 2 Problems (l2.1..l2.9, including 6 official ISI/CMI PYQs)
 * - 5 Level 3 Olympiad Problems (l3.1..l3.5)
 */
export const CH06_ITEMS: ProofItemData[] = [
  ...CH06_BRIDGES,
  ...CH06_THEORY_ITEMS,
  ...CH06_EXAMPLE_L1_ITEMS,
  ...CH06_PROBLEM_ITEMS,
];
