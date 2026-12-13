import type { ProofItemData } from './types';
import { CH11_BRIDGES } from './bridges/ch11';
import { CH11_THEORY_ITEMS } from './ch11_theory';
import { CH11_EXAMPLE_ITEMS } from './ch11_examples';
import { CH11_PROBLEM_ITEMS_PART_A } from './ch11_problems_partA';
import { CH11_PROBLEM_ITEMS_PART_B } from './ch11_problems_partB';

export const CH11_ITEMS: ProofItemData[] = [
  ...CH11_BRIDGES,
  ...CH11_THEORY_ITEMS,
  ...CH11_EXAMPLE_ITEMS,
  ...CH11_PROBLEM_ITEMS_PART_A,
  ...CH11_PROBLEM_ITEMS_PART_B,
];
