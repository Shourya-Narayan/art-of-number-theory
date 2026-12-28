import type { ContentId } from '../contentIdentity';
import { CH01_CONCEPT_BOARDS } from './ch01Boards';
import { CH02_CONCEPT_BOARDS } from './ch02Boards';
import { CH03_CONCEPT_BOARDS } from './ch03Boards';
import { CH04_CONCEPT_BOARDS } from './ch04Boards';
import { CH05_CONCEPT_BOARDS } from './ch05Boards';
import { CH06_CONCEPT_BOARDS } from './ch06Boards';
import { CH07_CONCEPT_BOARDS } from './ch07Boards';
import { CH08_CONCEPT_BOARDS } from './ch08Boards';
import { CH09_CONCEPT_BOARDS } from './ch09Boards';
import { CH10_CONCEPT_BOARDS } from './ch10Boards';
import { CH11_CONCEPT_BOARDS } from './ch11Boards';
import type { ConceptBoardSpec } from './types';

export const CONCEPT_BOARDS: Partial<Record<ContentId, ConceptBoardSpec>> = {
  ...CH01_CONCEPT_BOARDS,
  ...CH02_CONCEPT_BOARDS,
  ...CH03_CONCEPT_BOARDS,
  ...CH04_CONCEPT_BOARDS,
  ...CH05_CONCEPT_BOARDS,
  ...CH06_CONCEPT_BOARDS,
  ...CH07_CONCEPT_BOARDS,
  ...CH08_CONCEPT_BOARDS,
  ...CH09_CONCEPT_BOARDS,
  ...CH10_CONCEPT_BOARDS,
  ...CH11_CONCEPT_BOARDS,
};

export function getConceptBoardSpec(contentId: ContentId): ConceptBoardSpec | null {
  return CONCEPT_BOARDS[contentId] ?? null;
}
