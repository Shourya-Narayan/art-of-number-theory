import type { QuickCheckData, ToyExampleData } from './types';
import { CH01_LEARNING_AIDS } from './aids/ch01';
import { CH02_LEARNING_AIDS } from './aids/ch02';
import { CH03_LEARNING_AIDS } from './aids/ch03';
import { CH04_LEARNING_AIDS } from './aids/ch04';
import { CH05_LEARNING_AIDS } from './aids/ch05';
import { CH06_LEARNING_AIDS } from './aids/ch06';
import { CH07_LEARNING_AIDS } from './aids/ch07';
import { CH08_LEARNING_AIDS } from './aids/ch08';
import { CH09_LEARNING_AIDS } from './aids/ch09';
import { CH10_LEARNING_AIDS } from './aids/ch10';
import { CH11_LEARNING_AIDS } from './aids/ch11';

export interface LearningAidEntry {
  whyItWorks?: string;
  toyExample?: ToyExampleData;
  quickCheck?: QuickCheckData;
}

/**
 * Full learning-aids map (used by tests and inspection tools).
 * Runtime proof loading uses per-chapter dynamic imports via `loadChapterLearningAids`.
 */
export const LEARNING_AIDS: Record<string, LearningAidEntry> = {
  ...CH01_LEARNING_AIDS,
  ...CH02_LEARNING_AIDS,
  ...CH03_LEARNING_AIDS,
  ...CH04_LEARNING_AIDS,
  ...CH05_LEARNING_AIDS,
  ...CH06_LEARNING_AIDS,
  ...CH07_LEARNING_AIDS,
  ...CH08_LEARNING_AIDS,
  ...CH09_LEARNING_AIDS,
  ...CH10_LEARNING_AIDS,
  ...CH11_LEARNING_AIDS,
};
