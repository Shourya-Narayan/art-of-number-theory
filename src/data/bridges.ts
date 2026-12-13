import type { ProofItemData } from './types';
import { CH01_BRIDGES } from './bridges/ch01';
import { CH02_BRIDGES } from './bridges/ch02';
import { CH03_BRIDGES } from './bridges/ch03';
import { CH04_BRIDGES } from './bridges/ch04';
import { CH05_BRIDGES } from './bridges/ch05';
import { CH06_BRIDGES } from './bridges/ch06';
import { CH07_BRIDGES } from './bridges/ch07';
import { CH08_BRIDGES } from './bridges/ch08';
import { CH09_BRIDGES } from './bridges/ch09';
import { CH10_BRIDGES } from './bridges/ch10';
import { CH11_BRIDGES } from './bridges/ch11';

export {
  CH01_BRIDGES,
  CH02_BRIDGES,
  CH03_BRIDGES,
  CH04_BRIDGES,
  CH05_BRIDGES,
  CH06_BRIDGES,
  CH07_BRIDGES,
  CH08_BRIDGES,
  CH09_BRIDGES,
  CH10_BRIDGES,
  CH11_BRIDGES,
};

export const ALL_BRIDGES: ProofItemData[] = [
  ...CH01_BRIDGES,
  ...CH02_BRIDGES,
  ...CH03_BRIDGES,
  ...CH04_BRIDGES,
  ...CH05_BRIDGES,
  ...CH06_BRIDGES,
  ...CH07_BRIDGES,
  ...CH08_BRIDGES,
  ...CH09_BRIDGES,
  ...CH10_BRIDGES,
  ...CH11_BRIDGES,
];
