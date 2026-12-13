import assert from 'node:assert/strict';
import test from 'node:test';
import katex from 'katex';
import { renderKatexHtml, splitMathSegments } from '../components/MathText';
import {
  CHAPTER_METAS,
  LIVE_PROOF_ITEMS,
  findProofItemById,
  resolveProofItem,
} from './catalogIndex';
import { ALL_PROOF_ITEMS } from './chapterSources';
import { atlasSearch } from './atlasSearch';
import { LEARNING_AIDS } from './learningAids';
import { loadProof, loadRenderer } from './loadProof';
import { CH01_ITEMS } from './ch01';
import { CH02_ITEMS } from './ch02';
import { CH03_ITEMS } from './ch03';
import { CH04_ITEMS } from './ch04';
import { CH05_ITEMS } from './ch05';
import { CH06_ITEMS } from './ch06';
import { CH07_ITEMS } from './ch07';
import { CH08_ITEMS } from './ch08';
import { CH09_ITEMS } from './ch09';
import { CH10_ITEMS } from './ch10';
import { CH11_ITEMS } from './ch11';
import {
  CH12_ALL_PYQ_ROWS,
  CH12_CMI_PYQS,
  CH12_FORMULA_CARDS,
  CH12_ISI_PYQS,
  CH12_ITEMS,
  CH12_PYQ_SUMMARY,
  CH12_SPRINT_DAYS,
  CH12_SPRINT_WEEKS,
  CH12_TRIAGE_PROTOCOL,
  CH12_TRIGGER_SIGNALS,
  CMI_2015_B5_VERIFICATION_NOTE,
} from './ch12';
import { filterProofItems, formatHash, parseHash } from '../engine/mathUtils';

test('Chapter 1 complete inventory: 51/51 verified items (2 Bridges + 19 Def/Thm/Lem + 7 WE + 6 L1 + 12 L2 + 5 L3)', async () => {
  assert.equal(CH01_ITEMS.length, 51);

  const bridges = CH01_ITEMS.filter((it) => it.kind === 'Bridge');
  const theory = CH01_ITEMS.filter(
    (it) => it.kind === 'Def' || it.kind === 'Thm' || it.kind === 'Lem'
  );
  const we = CH01_ITEMS.filter((it) => it.kind === 'WE');
  const l1 = CH01_ITEMS.filter((it) => it.kind === 'L1');
  const l2 = CH01_ITEMS.filter((it) => it.kind === 'L2');
  const l3 = CH01_ITEMS.filter((it) => it.kind === 'L3');
  const ch1Pyqs = CH01_ITEMS.filter((it) => it.isPyq);

  assert.equal(bridges.length, 2);
  assert.equal(theory.length, 19);
  assert.equal(we.length, 7);
  assert.equal(l1.length, 6);
  assert.equal(l2.length, 12);
  assert.equal(l3.length, 5);
  assert.equal(ch1Pyqs.length, 10);

  // Verify unique IDs, 3-6 steps, clean step labels, and matching Split-mode step counts on all Ch.1 live proofs
  const ch1Ids = new Set(CH01_ITEMS.map((it) => it.id));
  assert.equal(ch1Ids.size, 51);
  for (const item of CH01_ITEMS) {
    assert.equal(item.chapter, 1);
    assert.ok(
      item.steps.length >= 3 && item.steps.length <= 6,
      `Expected 3-6 steps on ch1/${item.id}, got ${item.steps.length}`
    );
    for (const st of item.steps) {
      assert.ok(
        !/[$\\]|_\{|_[a-zA-Z0-9]/.test(st.label),
        `Raw LaTeX or underscore in step label on ${item.id}: "${st.label}"`
      );
    }
    if (item.mode === 'live') {
      const mod = await loadRenderer(item);
      assert.ok(mod, `Missing renderer for ch1/${item.id}`);
      assert.equal(
        mod.steps.length,
        item.steps.length,
        `Split-mode step count mismatch on ch1/${item.id}: canvas=${mod.steps.length}, alg=${item.steps.length}`
      );
    }
  }

  // Verify LIVE canvas links across Chapter 1 (8 modules)
  const thm110 = CH01_ITEMS.find((it) => it.id === 'thm-1.10');
  const thm113 = CH01_ITEMS.find((it) => it.id === 'thm-1.13');
  const thm115 = CH01_ITEMS.find((it) => it.id === 'thm-1.15');
  const l29 = CH01_ITEMS.find((it) => it.id === 'l2.9');
  const l34 = CH01_ITEMS.find((it) => it.id === 'l3.4');
  assert.ok(thm110 && thm110.mode === 'live' && thm110.liveModuleId === 'euclid-tiling');
  assert.ok(thm113 && thm113.mode === 'live' && thm113.liveModuleId === 'frobenius-lanes');
  assert.ok(thm115 && thm115.mode === 'live' && thm115.liveModuleId === 'ideal-ruler');
  assert.ok(l29 && l29.mode === 'live' && l29.liveModuleId === 'reachability-cone');
  assert.ok(l34 && l34.mode === 'live' && l34.liveModuleId === 'harmonic-2adic');
  assert.ok(await loadRenderer(thm110));
  assert.ok(await loadRenderer(thm113));
  assert.ok(await loadRenderer(thm115));
  assert.ok(await loadRenderer(l29));
  assert.ok(await loadRenderer(l34));
});

test('Chapter 2 complete inventory: 50/50 verified items (2 Bridges + 13 Def/Thm/Lem + 8 WE + 5 L1 + 17 L2 + 5 L3)', async () => {
  assert.equal(CH02_ITEMS.length, 50);

  const bridges = CH02_ITEMS.filter((it) => it.kind === 'Bridge');
  const theory = CH02_ITEMS.filter(
    (it) => it.kind === 'Def' || it.kind === 'Thm' || it.kind === 'Lem'
  );
  const we = CH02_ITEMS.filter((it) => it.kind === 'WE');
  const l1 = CH02_ITEMS.filter((it) => it.kind === 'L1');
  const l2 = CH02_ITEMS.filter((it) => it.kind === 'L2');
  const l3 = CH02_ITEMS.filter((it) => it.kind === 'L3');
  const ch2Pyqs = CH02_ITEMS.filter((it) => it.isPyq);

  assert.equal(bridges.length, 2);
  assert.equal(theory.length, 13);
  assert.equal(we.length, 8);
  assert.equal(l1.length, 5);
  assert.equal(l2.length, 17);
  assert.equal(l3.length, 5);
  assert.equal(ch2Pyqs.length, 15);

  // Verify unique IDs, 3-6 steps, clean step labels, and matching Split-mode step counts on all Ch.2 live proofs
  const ids = new Set(CH02_ITEMS.map((it) => it.id));
  assert.equal(ids.size, 50);
  for (const item of CH02_ITEMS) {
    assert.equal(item.chapter, 2);
    assert.ok(
      item.steps.length >= 3 && item.steps.length <= 6,
      `Expected 3-6 steps on ${item.id}, got ${item.steps.length}`
    );
    for (const st of item.steps) {
      assert.ok(
        !/[$\\]|_\{|_[a-zA-Z0-9]/.test(st.label),
        `Raw LaTeX or underscore in step label on ch2/${item.id}: "${st.label}"`
      );
    }
    if (item.mode === 'live') {
      const mod = await loadRenderer(item);
      assert.ok(mod, `Missing renderer for ch2/${item.id}`);
      assert.equal(
        mod.steps.length,
        item.steps.length,
        `Split-mode step count mismatch on ch2/${item.id}: canvas=${mod.steps.length}, alg=${item.steps.length}`
      );
    }
  }

  // Verify LIVE canvas links across Chapter 2 (6 modules)
  const thm29 = CH02_ITEMS.find((it) => it.id === 'thm-2.9');
  const thm213 = CH02_ITEMS.find((it) => it.id === 'thm-2.13');
  const we221 = CH02_ITEMS.find((it) => it.id === 'we-2.21');
  const l29ch2 = CH02_ITEMS.find((it) => it.id === 'l2.9');
  const l34ch2 = CH02_ITEMS.find((it) => it.id === 'l3.4');
  const l35ch2 = CH02_ITEMS.find((it) => it.id === 'l3.5');
  assert.ok(thm29 && thm29.mode === 'live' && thm29.liveModuleId === 'euclid-primorial');
  assert.ok(thm213 && thm213.mode === 'live' && thm213.liveModuleId === 'sieve-venn');
  assert.ok(we221 && we221.mode === 'live' && we221.liveModuleId === 'divisor-involution');
  assert.ok(l29ch2 && l29ch2.mode === 'live' && l29ch2.liveModuleId === 'mod30-wheel');
  assert.ok(l34ch2 && l34ch2.mode === 'live' && l34ch2.liveModuleId === 'chebyshev-primorial');
  assert.ok(l35ch2 && l35ch2.mode === 'live' && l35ch2.liveModuleId === 'divisor-telescope');
  assert.ok(await loadRenderer(thm29));
  assert.ok(await loadRenderer(thm213));
  assert.ok(await loadRenderer(we221));
  assert.ok(await loadRenderer(l29ch2));
  assert.ok(await loadRenderer(l34ch2));
  assert.ok(await loadRenderer(l35ch2));
  assert.equal(resolveProofItem(2, 'sieve-venn')?.id, 'thm-2.13');
  assert.equal(resolveProofItem(2, 'euclid-primorial')?.id, 'thm-2.9');

  // Verify Alternative Solutions present on WE 2.19, WE 2.21, WE 2.22, L2.15
  for (const altId of ['we-2.19', 'we-2.21', 'we-2.22', 'l2.15']) {
    const it = CH02_ITEMS.find((x) => x.id === altId);
    assert.ok(it?.altSolutions && it.altSolutions.length >= 1, `Missing altSolutions on ${altId}`);
  }

  // Verify cross-chapter disambiguation for shared problem IDs (l1.1, l2.1, l3.4)
  assert.equal(resolveProofItem(1, 'l2.1')?.source, 'CMI 2015 Part A Q3');
  assert.equal(resolveProofItem(2, 'l2.1')?.source, 'CMI 2010 Part A Q11');
  assert.equal(findProofItemById('ch1/l3.4', 2)?.chapter, 1);
  assert.equal(findProofItemById('l1.1', 2)?.chapter, 2);
});

test('Chapter 3 complete inventory: 50/50 verified items (2 Bridges + 13 Def/Thm/Lem + 9 WE + 5 L1 + 16 L2 + 5 L3)', async () => {
  assert.equal(CH03_ITEMS.length, 50);

  const bridges = CH03_ITEMS.filter((it) => it.kind === 'Bridge');
  const theory = CH03_ITEMS.filter(
    (it) => it.kind === 'Def' || it.kind === 'Thm' || it.kind === 'Lem'
  );
  const we = CH03_ITEMS.filter((it) => it.kind === 'WE');
  const l1 = CH03_ITEMS.filter((it) => it.kind === 'L1');
  const l2 = CH03_ITEMS.filter((it) => it.kind === 'L2');
  const l3 = CH03_ITEMS.filter((it) => it.kind === 'L3');
  const ch3Pyqs = CH03_ITEMS.filter((it) => it.isPyq);

  assert.equal(bridges.length, 2);
  assert.equal(theory.length, 13);
  assert.equal(we.length, 9);
  assert.equal(l1.length, 5);
  assert.equal(l2.length, 16);
  assert.equal(l3.length, 5);
  assert.equal(ch3Pyqs.length, 15);

  // Verify unique IDs, 3-6 steps, clean step labels, and matching Split-mode step counts on all Ch.3 live proofs
  const ids = new Set(CH03_ITEMS.map((it) => it.id));
  assert.equal(ids.size, 50);
  for (const item of CH03_ITEMS) {
    assert.equal(item.chapter, 3);
    assert.ok(
      item.steps.length >= 3 && item.steps.length <= 6,
      `Expected 3-6 steps on ${item.id}, got ${item.steps.length}`
    );
    for (const st of item.steps) {
      assert.ok(
        !/[$\\]|_\{|_[a-zA-Z0-9]/.test(st.label),
        `Raw LaTeX or underscore in step label on ch3/${item.id}: "${st.label}"`
      );
    }
    if (item.mode === 'live') {
      const mod = await loadRenderer(item);
      assert.ok(mod, `Missing renderer for ch3/${item.id}`);
      assert.equal(
        mod.steps.length,
        item.steps.length,
        `Split-mode step count mismatch on ch3/${item.id}: canvas=${mod.steps.length}, alg=${item.steps.length}`
      );
    }
  }

  // Verify LIVE canvas links across Chapter 3 (7 modules)
  const thm38 = CH03_ITEMS.find((it) => it.id === 'thm-3.8');
  const thm39 = CH03_ITEMS.find((it) => it.id === 'thm-3.9');
  const we322 = CH03_ITEMS.find((it) => it.id === 'we-3.22');
  const l213ch3 = CH03_ITEMS.find((it) => it.id === 'l2.13');
  const l215ch3 = CH03_ITEMS.find((it) => it.id === 'l2.15');
  const l34ch3 = CH03_ITEMS.find((it) => it.id === 'l3.4');
  const l35ch3 = CH03_ITEMS.find((it) => it.id === 'l3.5');
  assert.ok(thm38 && thm38.mode === 'live' && thm38.liveModuleId === 'mod13-cycle');
  assert.ok(thm39 && thm39.mode === 'live' && thm39.liveModuleId === 'digit-sum-carry');
  assert.ok(we322 && we322.mode === 'live' && we322.liveModuleId === 'pandigital-repunit');
  assert.ok(l213ch3 && l213ch3.mode === 'live' && l213ch3.liveModuleId === 'josephus-circle');
  assert.ok(l215ch3 && l215ch3.mode === 'live' && l215ch3.liveModuleId === 'repeating-block-power');
  assert.ok(l34ch3 && l34ch3.mode === 'live' && l34ch3.liveModuleId === 'balanced-ternary-scale');
  assert.ok(l35ch3 && l35ch3.mode === 'live' && l35ch3.liveModuleId === 'greedy-ap-base');
  assert.ok(await loadRenderer(thm38));
  assert.ok(await loadRenderer(thm39));
  assert.ok(await loadRenderer(we322));
  assert.ok(await loadRenderer(l213ch3));
  assert.ok(await loadRenderer(l215ch3));
  assert.ok(await loadRenderer(l34ch3));
  assert.ok(await loadRenderer(l35ch3));
  assert.equal(resolveProofItem(3, 'mod13-cycle')?.id, 'thm-3.8');
  assert.equal(resolveProofItem(3, 'digit-sum-carry')?.id, 'thm-3.9');

  // Verify Alternative Solutions present on WE 3.17 and L2.7
  for (const altId of ['we-3.17', 'l2.7']) {
    const it = CH03_ITEMS.find((x) => x.id === altId);
    assert.ok(it?.altSolutions && it.altSolutions.length >= 1, `Missing altSolutions on ${altId}`);
  }

  // Verify cross-chapter disambiguation for shared problem IDs across Ch.1, Ch.2, Ch.3
  assert.equal(resolveProofItem(3, 'l2.1')?.source, 'ISI UGB 2021, Q3');
  assert.equal(findProofItemById('ch3/l2.7', 1)?.chapter, 3);
  assert.equal(findProofItemById('l1.1', 3)?.chapter, 3);
});

test('Chapter 4 complete inventory: 49/49 verified items (2 Bridges + 16 Def/Thm/Lem + 7 WE + 6 L1 + 13 L2 + 5 L3)', async () => {
  assert.equal(CH04_ITEMS.length, 49);

  const bridges = CH04_ITEMS.filter((it) => it.kind === 'Bridge');
  const theory = CH04_ITEMS.filter(
    (it) => it.kind === 'Def' || it.kind === 'Thm' || it.kind === 'Lem'
  );
  const we = CH04_ITEMS.filter((it) => it.kind === 'WE');
  const l1 = CH04_ITEMS.filter((it) => it.kind === 'L1');
  const l2 = CH04_ITEMS.filter((it) => it.kind === 'L2');
  const l3 = CH04_ITEMS.filter((it) => it.kind === 'L3');
  const ch4Pyqs = CH04_ITEMS.filter((it) => it.isPyq);

  assert.equal(bridges.length, 2);
  assert.equal(theory.length, 16);
  assert.equal(we.length, 7);
  assert.equal(l1.length, 6);
  assert.equal(l2.length, 13);
  assert.equal(l3.length, 5);
  assert.equal(ch4Pyqs.length, 11);

  // Verify unique IDs within Chapter 4 and 3-6 steps on every item
  const ids = new Set(CH04_ITEMS.map((it) => it.id));
  assert.equal(ids.size, 49);
  for (const item of CH04_ITEMS) {
    assert.equal(item.chapter, 4);
    assert.ok(
      item.steps.length >= 3 && item.steps.length <= 6,
      `Expected 3-6 steps on ${item.id}, got ${item.steps.length}`
    );
    for (const st of item.steps) {
      assert.ok(!/[$\\]|_\{|_[a-zA-Z0-9]/.test(st.label), `Raw LaTeX or underscore in step label on ${item.id}: "${st.label}"`);
      assert.ok(st.note.trim().length >= 75, `Thin step note on ch4/${item.id}`);
    }
    if (item.mode === 'live' && item.liveModuleId) {
      const mod = await loadRenderer(item);
      assert.ok(mod, `Missing LIVE module for ch4/${item.id}`);
      assert.equal(mod.steps.length, item.steps.length, `Split-mode step count mismatch on ch4/${item.id}`);
      for (const mst of mod.steps) {
        assert.ok(!/[$\\]|_\{|_[a-zA-Z0-9]/.test(mst.label), `Bad canvas step label on ${mod.id}: "${mst.label}"`);
      }
    }
    if (item.kind === 'Def' || item.kind === 'Thm' || item.kind === 'Lem' || item.id === 'l3.3') {
      const { item: resolved } = await loadProof(item);
      assert.ok(resolved.whyItWorks && resolved.toyExample && resolved.quickCheck, `Missing LEARNING_AIDS fields on ch4/${item.id}`);
    } else if (item.kind === 'Bridge') {
      const { item: resolved } = await loadProof(item);
      assert.ok(resolved.whyItWorks, `Missing whyItWorks on ch4/${item.id}`);
    }
  }

  // Verify LIVE canvas links on Thm 4.7, Lem 4.9, Thm 4.16 (hensel-lifting), and L3.3 (crt-lattice-block)
  const thm47 = CH04_ITEMS.find((it) => it.id === 'thm-4.7');
  const lem49 = CH04_ITEMS.find((it) => it.id === 'lem-4.9');
  const thm416 = CH04_ITEMS.find((it) => it.id === 'thm-4.16');
  const l33ch4 = CH04_ITEMS.find((it) => it.id === 'l3.3');
  assert.ok(thm47 && thm47.mode === 'live' && thm47.liveModuleId === 'crt-grid');
  assert.ok(lem49 && lem49.mode === 'live' && lem49.liveModuleId === 'equal-sets-map');
  assert.ok(thm416 && thm416.mode === 'live' && thm416.liveModuleId === 'hensel-lifting');
  assert.ok(l33ch4 && l33ch4.mode === 'live' && l33ch4.liveModuleId === 'crt-lattice-block');
  assert.equal(resolveProofItem(4, 'crt-grid')?.id, 'thm-4.7');
  assert.equal(resolveProofItem(4, 'equal-sets-map')?.id, 'lem-4.9');
  assert.equal(resolveProofItem(4, 'hensel-lifting')?.id, 'thm-4.16');
  assert.equal(resolveProofItem(4, 'crt-lattice-block')?.id, 'l3.3');

  // Verify Alternative Solutions present on L2.2 and L2.10
  for (const altId of ['l2.2', 'l2.10']) {
    const it = CH04_ITEMS.find((x) => x.id === altId);
    assert.ok(it?.altSolutions && it.altSolutions.length >= 1, `Missing altSolutions on ${altId}`);
  }

  // Verify cross-chapter disambiguation for shared problem IDs across Ch.1-Ch.4
  assert.equal(resolveProofItem(4, 'l2.1')?.source, 'CMI 2021, Problem A2');
  assert.equal(findProofItemById('ch4/l2.2', 1)?.chapter, 4);
  assert.equal(findProofItemById('l1.1', 4)?.chapter, 4);
});

test('Chapter 5 complete inventory: 47/47 verified items (2 Bridges + 18 Def/Thm/Lem + 7 WE + 5 L1 + 10 L2 + 5 L3)', async () => {
  assert.equal(CH05_ITEMS.length, 47);

  const bridges = CH05_ITEMS.filter((it) => it.kind === 'Bridge');
  const theory = CH05_ITEMS.filter(
    (it) => it.kind === 'Def' || it.kind === 'Thm' || it.kind === 'Lem'
  );
  const we = CH05_ITEMS.filter((it) => it.kind === 'WE');
  const l1 = CH05_ITEMS.filter((it) => it.kind === 'L1');
  const l2 = CH05_ITEMS.filter((it) => it.kind === 'L2');
  const l3 = CH05_ITEMS.filter((it) => it.kind === 'L3');
  const ch5Pyqs = CH05_ITEMS.filter((it) => it.isPyq);

  assert.equal(bridges.length, 2);
  assert.equal(theory.length, 18);
  assert.equal(we.length, 7);
  assert.equal(l1.length, 5);
  assert.equal(l2.length, 10);
  assert.equal(l3.length, 5);
  assert.equal(ch5Pyqs.length, 7);

  // Verify unique IDs within Chapter 5, 3-6 steps on every item, and clean Unicode step labels
  const ids = new Set(CH05_ITEMS.map((it) => it.id));
  assert.equal(ids.size, 47);
  assert.ok(ids.has('thm-5.17'));
  assert.ok(ids.has('thm-5.18'));
  for (const item of CH05_ITEMS) {
    assert.equal(item.chapter, 5);
    assert.ok(
      item.steps.length >= 3 && item.steps.length <= 6,
      `Expected 3-6 steps on ${item.id}, got ${item.steps.length}`
    );
    for (const st of item.steps) {
      assert.ok(!/[$\\]|_\{|_[a-zA-Z0-9]/.test(st.label), `Raw LaTeX or underscore in step label on ${item.id}: "${st.label}"`);
      assert.ok(st.note.trim().length >= 75, `Thin step note on ch5/${item.id}`);
    }
    if (item.mode === 'live' && item.liveModuleId) {
      const mod = await loadRenderer(item);
      assert.ok(mod, `Missing LIVE module for ch5/${item.id}`);
      assert.equal(mod.steps.length, item.steps.length, `Split-mode step count mismatch on ch5/${item.id}`);
      for (const mst of mod.steps) {
        assert.ok(!/[$\\]|_\{|_[a-zA-Z0-9]/.test(mst.label), `Bad canvas step label on ${mod.id}: "${mst.label}"`);
      }
    }
    if (item.kind === 'Def' || item.kind === 'Thm' || item.kind === 'Lem' || item.id === 'we-5.18') {
      const { item: resolved } = await loadProof(item);
      assert.ok(resolved.whyItWorks && resolved.toyExample && resolved.quickCheck, `Missing LEARNING_AIDS fields on ch5/${item.id}`);
    } else if (item.kind === 'Bridge') {
      const { item: resolved } = await loadProof(item);
      assert.ok(resolved.whyItWorks, `Missing whyItWorks on ch5/${item.id}`);
    }
  }

  // Verify LIVE canvas links on Thm 5.3, Thm 5.4, Thm 5.13, Lem 5.15, and WE 5.18
  const thm53 = CH05_ITEMS.find((it) => it.id === 'thm-5.3');
  const thm54 = CH05_ITEMS.find((it) => it.id === 'thm-5.4');
  const thm513 = CH05_ITEMS.find((it) => it.id === 'thm-5.13');
  const we518 = CH05_ITEMS.find((it) => it.id === 'we-5.18');
  assert.ok(thm53 && thm53.mode === 'live' && thm53.liveModuleId === 'korselt-filter');
  assert.ok(thm54 && thm54.mode === 'live' && thm54.liveModuleId === 'wilson-wheel');
  assert.ok(thm513 && thm513.mode === 'live' && thm513.liveModuleId === 'lucas-sierpinski');
  assert.ok(we518 && we518.mode === 'live' && we518.liveModuleId === 'euler-power-tower');
  assert.equal(resolveProofItem(5, 'korselt-filter')?.id, 'thm-5.3');
  assert.equal(resolveProofItem(5, 'wilson-wheel')?.id, 'thm-5.4');
  assert.equal(resolveProofItem(5, 'lucas-sierpinski')?.id, 'thm-5.13');
  assert.equal(resolveProofItem(5, 'euler-power-tower')?.id, 'we-5.18');

  // Verify Alternative Solutions present on Thm 5.1, Thm 5.10, and WE 5.21
  for (const altId of ['thm-5.1', 'thm-5.10', 'we-5.21']) {
    const it = CH05_ITEMS.find((x) => x.id === altId);
    assert.ok(it?.altSolutions && it.altSolutions.length >= 1, `Missing altSolutions on ${altId}`);
  }

  // Verify cross-chapter disambiguation for shared problem IDs across Ch.1-Ch.5
  assert.equal(resolveProofItem(5, 'l2.1')?.source, 'CMI 2010, A5');
  assert.equal(findProofItemById('ch5/l2.2', 1)?.chapter, 5);
  assert.equal(findProofItemById('l1.1', 5)?.chapter, 5);
});

test('Chapter 6 complete inventory: 46/46 verified items (2 Bridges + 18 Def/Thm/Lem + 7 WE + 5 L1 + 9 L2 + 5 L3)', async () => {
  assert.equal(CH06_ITEMS.length, 46);
  assert.equal(ALL_PROOF_ITEMS.filter((it) => it.chapter === 6).length, 46);

  const bridges = CH06_ITEMS.filter((it) => it.kind === 'Bridge');
  const theory = CH06_ITEMS.filter(
    (it) => it.kind === 'Def' || it.kind === 'Thm' || it.kind === 'Lem'
  );
  const we = CH06_ITEMS.filter((it) => it.kind === 'WE');
  const l1 = CH06_ITEMS.filter((it) => it.kind === 'L1');
  const l2 = CH06_ITEMS.filter((it) => it.kind === 'L2');
  const l3 = CH06_ITEMS.filter((it) => it.kind === 'L3');
  const ch6Pyqs = CH06_ITEMS.filter((it) => it.isPyq);

  assert.equal(bridges.length, 2);
  assert.equal(theory.length, 18);
  assert.equal(we.length, 7);
  assert.equal(l1.length, 5);
  assert.equal(l2.length, 9);
  assert.equal(l3.length, 5);
  assert.equal(ch6Pyqs.length, 6);

  // Verify unique IDs within Chapter 6, 3-6 steps on every item, and clean Unicode step labels
  const ids = new Set(CH06_ITEMS.map((it) => it.id));
  assert.equal(ids.size, 46);
  assert.ok(ids.has('thm-6.17'));
  assert.ok(ids.has('thm-6.18'));
  for (const item of CH06_ITEMS) {
    assert.equal(item.chapter, 6);
    assert.ok(
      item.steps.length >= 3 && item.steps.length <= 6,
      `Expected 3-6 steps on ${item.id}, got ${item.steps.length}`
    );
    for (const st of item.steps) {
      assert.ok(!/[$\\]|_\{|_[a-zA-Z0-9]/.test(st.label), `Raw LaTeX or underscore in step label on ${item.id}: "${st.label}"`);
      assert.ok(st.note.trim().length >= 75, `Thin step note on ch6/${item.id}`);
    }
    if (item.mode === 'live' && item.liveModuleId) {
      const mod = await loadRenderer(item);
      assert.ok(mod, `Missing LIVE module for ch6/${item.id}`);
      assert.equal(mod.steps.length, item.steps.length, `Split-mode step count mismatch on ch6/${item.id}`);
      for (const mst of mod.steps) {
        assert.ok(!/[$\\]|_\{|_[a-zA-Z0-9]/.test(mst.label), `Bad canvas step label on ${mod.id}: "${mst.label}"`);
      }
    }
    if (item.kind === 'Def' || item.kind === 'Thm' || item.kind === 'Lem') {
      const { item: resolved } = await loadProof(item);
      assert.ok(resolved.whyItWorks && resolved.toyExample && resolved.quickCheck, `Missing LEARNING_AIDS fields on ch6/${item.id}`);
    } else if (item.kind === 'Bridge') {
      const { item: resolved } = await loadProof(item);
      assert.ok(resolved.whyItWorks, `Missing whyItWorks on ch6/${item.id}`);
    }
  }

  // Verify LIVE canvas links on Thm 6.9 (divisor-tensor), Thm 6.10 (totient-buckets), Thm 6.15 (hasse-divisors)
  const thm69 = CH06_ITEMS.find((it) => it.id === 'thm-6.9');
  const thm610 = CH06_ITEMS.find((it) => it.id === 'thm-6.10');
  const thm615 = CH06_ITEMS.find((it) => it.id === 'thm-6.15');
  assert.ok(thm69 && thm69.mode === 'live' && thm69.liveModuleId === 'divisor-tensor');
  assert.ok(thm610 && thm610.mode === 'live' && thm610.liveModuleId === 'totient-buckets');
  assert.ok(thm615 && thm615.mode === 'live' && thm615.liveModuleId === 'hasse-divisors');
  assert.equal(resolveProofItem(6, 'divisor-tensor')?.id, 'thm-6.9');
  assert.equal(resolveProofItem(6, 'totient-buckets')?.id, 'thm-6.10');
  assert.equal(resolveProofItem(6, 'hasse-divisors')?.id, 'thm-6.15');

  // Verify Alternative Solutions present on Thm 6.10 and L1.3
  for (const altId of ['thm-6.10', 'l1.3']) {
    const it = CH06_ITEMS.find((x) => x.id === altId);
    assert.ok(it?.altSolutions && it.altSolutions.length >= 1, `Missing altSolutions on ${altId}`);
  }

  // Verify cross-chapter disambiguation for shared problem IDs across Ch.1-Ch.6
  assert.equal(resolveProofItem(6, 'l2.1')?.source, 'ISI UGB 2022, Q5');
  assert.equal(resolveProofItem(6, 'l2.6')?.source, 'CMI 2020, A8');
  assert.equal(findProofItemById('ch6/l3.2', 1)?.chapter, 6);
  assert.equal(findProofItemById('l1.1', 6)?.chapter, 6);
});

test('Chapter 7 complete inventory: 40/40 verified items (1 Bridge + 12 Def/Thm/Lem + 9 WE + 5 L1 + 8 L2 + 5 L3)', async () => {
  assert.equal(CH07_ITEMS.length, 40);

  const bridges = CH07_ITEMS.filter((it) => it.kind === 'Bridge');
  const theory = CH07_ITEMS.filter(
    (it) => it.kind === 'Def' || it.kind === 'Thm' || it.kind === 'Lem'
  );
  const we = CH07_ITEMS.filter((it) => it.kind === 'WE');
  const l1 = CH07_ITEMS.filter((it) => it.kind === 'L1');
  const l2 = CH07_ITEMS.filter((it) => it.kind === 'L2');
  const l3 = CH07_ITEMS.filter((it) => it.kind === 'L3');
  const ch7Pyqs = CH07_ITEMS.filter((it) => it.isPyq);

  assert.equal(bridges.length, 1);
  assert.equal(theory.length, 12);
  assert.equal(we.length, 9);
  assert.equal(l1.length, 5);
  assert.equal(l2.length, 8);
  assert.equal(l3.length, 5);
  assert.equal(ch7Pyqs.length, 6);

  // Verify unique IDs within Chapter 7, 3-6 steps, and clean plain-text step labels
  const ids = new Set(CH07_ITEMS.map((it) => it.id));
  assert.equal(ids.size, 40);
  assert.ok(ids.has('thm-7.12'));
  for (const item of CH07_ITEMS) {
    assert.equal(item.chapter, 7);
    assert.ok(
      item.steps.length >= 3 && item.steps.length <= 6,
      `Expected 3-6 steps on ${item.id}, got ${item.steps.length}`
    );
    for (const st of item.steps) {
      assert.ok(
        !/[$\\]|_\{|_[a-zA-Z0-9]/.test(st.label),
        `Raw LaTeX or underscore in step label on ${item.id}: "${st.label}"`
      );
      assert.ok(st.note.trim().length >= 75, `Thin step note on ch7/${item.id}`);
    }
    if (item.mode === 'live' && item.liveModuleId) {
      const mod = await loadRenderer(item);
      assert.ok(mod, `Missing LIVE module for ch7/${item.id}`);
      assert.equal(mod.steps.length, item.steps.length, `Split-mode step count mismatch on ch7/${item.id}`);
      for (const mst of mod.steps) {
        assert.ok(!/[$\\]|_\{|_[a-zA-Z0-9]/.test(mst.label), `Bad canvas step label on ${mod.id}: "${mst.label}"`);
      }
    }
    if (item.kind === 'Def' || item.kind === 'Thm' || item.kind === 'Lem' || item.id === 'l2.1') {
      const { item: resolved } = await loadProof(item);
      assert.ok(resolved.whyItWorks && resolved.toyExample && resolved.quickCheck, `Missing LEARNING_AIDS fields on ch7/${item.id}`);
    } else if (item.kind === 'Bridge') {
      const { item: resolved } = await loadProof(item);
      assert.ok(resolved.whyItWorks, `Missing whyItWorks on ch7/${item.id}`);
    }
  }

  // Verify LIVE canvas links on Thm 7.5, Thm 7.7, Thm 7.9, Thm 7.10, and L2.1
  const thm75 = CH07_ITEMS.find((it) => it.id === 'thm-7.5');
  const thm77 = CH07_ITEMS.find((it) => it.id === 'thm-7.7');
  const thm79 = CH07_ITEMS.find((it) => it.id === 'thm-7.9');
  const thm710 = CH07_ITEMS.find((it) => it.id === 'thm-7.10');
  const l21ch7 = CH07_ITEMS.find((it) => it.id === 'l2.1');
  assert.ok(thm75 && thm75.mode === 'live' && thm75.liveModuleId === 'hermite-jumps');
  assert.ok(thm77 && thm77.mode === 'live' && thm77.liveModuleId === 'gauss-hyperbola');
  assert.ok(thm79 && thm79.mode === 'live' && thm79.liveModuleId === 'dirichlet-hyperbola');
  assert.ok(thm710 && thm710.mode === 'live' && thm710.liveModuleId === 'beatty-partition');
  assert.ok(l21ch7 && l21ch7.mode === 'live' && l21ch7.liveModuleId === 'offset-floor-descent');
  assert.equal(resolveProofItem(7, 'hermite-jumps')?.id, 'thm-7.5');
  assert.equal(resolveProofItem(7, 'gauss-hyperbola')?.id, 'thm-7.7');
  assert.equal(resolveProofItem(7, 'dirichlet-hyperbola')?.id, 'thm-7.9');
  assert.equal(resolveProofItem(7, 'beatty-partition')?.id, 'thm-7.10');
  assert.equal(resolveProofItem(7, 'offset-floor-descent')?.id, 'l2.1');

  // Verify Alternative Solutions present on Thm 7.5, Thm 7.7, Thm 7.10, and WE 7.15
  for (const altId of ['thm-7.5', 'thm-7.7', 'thm-7.10', 'we-7.15']) {
    const it = CH07_ITEMS.find((x) => x.id === altId);
    assert.ok(it?.altSolutions && it.altSolutions.length >= 1, `Missing altSolutions on ${altId}`);
  }

  // Verify cross-chapter disambiguation for shared problem IDs across Ch.1-Ch.7
  assert.equal(resolveProofItem(7, 'l2.1')?.source, 'CMI 2017 B4');
  assert.equal(resolveProofItem(7, 'l2.6')?.source, 'ISI UGA 2024 Q2');
  assert.equal(findProofItemById('ch7/l3.4', 1)?.chapter, 7);
  assert.equal(findProofItemById('l1.1', 7)?.chapter, 7);
});

test('Chapter 8 complete inventory: 36/36 verified items (1 Bridge + 12 Def/Thm/Lem + 7 WE + 5 L1 + 6 L2 + 5 L3)', async () => {
  assert.equal(CH08_ITEMS.length, 36);

  const bridges = CH08_ITEMS.filter((it) => it.kind === 'Bridge');
  const theory = CH08_ITEMS.filter(
    (it) => it.kind === 'Def' || it.kind === 'Thm' || it.kind === 'Lem'
  );
  const we = CH08_ITEMS.filter((it) => it.kind === 'WE');
  const l1 = CH08_ITEMS.filter((it) => it.kind === 'L1');
  const l2 = CH08_ITEMS.filter((it) => it.kind === 'L2');
  const l3 = CH08_ITEMS.filter((it) => it.kind === 'L3');
  const ch8Pyqs = CH08_ITEMS.filter((it) => it.isPyq);

  assert.equal(bridges.length, 1);
  assert.equal(theory.length, 12);
  assert.equal(we.length, 7);
  assert.equal(l1.length, 5);
  assert.equal(l2.length, 6);
  assert.equal(l3.length, 5);
  assert.equal(ch8Pyqs.length, 4);

  // Verify unique IDs within Chapter 8, 3-6 steps, and clean plain-text step labels
  const ids = new Set(CH08_ITEMS.map((it) => it.id));
  assert.equal(ids.size, 36);
  assert.ok(ids.has('thm-8.13'));
  for (const item of CH08_ITEMS) {
    assert.equal(item.chapter, 8);
    assert.ok(
      item.steps.length >= 3 && item.steps.length <= 6,
      `Expected 3-6 steps on ${item.id}, got ${item.steps.length}`
    );
    for (const st of item.steps) {
      assert.ok(
        !/[$\\]|_\{|_[a-zA-Z0-9]/.test(st.label),
        `Raw LaTeX or underscore in step label on ${item.id}: "${st.label}"`
      );
      assert.ok(st.note.trim().length >= 75, `Thin step note on ch8/${item.id}`);
    }
    if (item.mode === 'live' && item.liveModuleId) {
      const mod = await loadRenderer(item);
      assert.ok(mod, `Missing LIVE module for ch8/${item.id}`);
      assert.equal(mod.steps.length, item.steps.length, `Split-mode step count mismatch on ch8/${item.id}`);
      for (const mst of mod.steps) {
        assert.ok(!/[$\\]|_\{|_[a-zA-Z0-9]/.test(mst.label), `Bad canvas step label on ${mod.id}: "${mst.label}"`);
      }
    }
    if (item.kind === 'Def' || item.kind === 'Thm' || item.kind === 'Lem') {
      const { item: resolved } = await loadProof(item);
      assert.ok(resolved.whyItWorks && resolved.toyExample && resolved.quickCheck, `Missing LEARNING_AIDS fields on ch8/${item.id}`);
    } else if (item.kind === 'Bridge') {
      const { item: resolved } = await loadProof(item);
      assert.ok(resolved.whyItWorks, `Missing whyItWorks on ch8/${item.id}`);
    }
  }

  // Verify LIVE canvas links on Lem 8.4, Thm 8.5, Thm 8.6, Thm 8.9, and Thm 8.11
  const lem84 = CH08_ITEMS.find((it) => it.id === 'lem-8.4');
  const thm85 = CH08_ITEMS.find((it) => it.id === 'thm-8.5');
  const thm86 = CH08_ITEMS.find((it) => it.id === 'thm-8.6');
  const thm89 = CH08_ITEMS.find((it) => it.id === 'thm-8.9');
  const thm811 = CH08_ITEMS.find((it) => it.id === 'thm-8.11');
  assert.ok(lem84 && lem84.mode === 'live' && lem84.liveModuleId === 'ultrametric-lock');
  assert.ok(thm85 && thm85.mode === 'live' && thm85.liveModuleId === 'legendre-kummer');
  assert.ok(thm86 && thm86.mode === 'live' && thm86.liveModuleId === 'kummer-carries');
  assert.ok(thm89 && thm89.mode === 'live' && thm89.liveModuleId === 'lte-tower');
  assert.ok(thm811 && thm811.mode === 'live' && thm811.liveModuleId === 'zsigmondy-birth');
  assert.equal(resolveProofItem(8, 'ultrametric-lock')?.id, 'lem-8.4');
  assert.equal(resolveProofItem(8, 'legendre-kummer')?.id, 'thm-8.5');
  assert.equal(resolveProofItem(8, 'kummer-carries')?.id, 'thm-8.6');
  assert.equal(resolveProofItem(8, 'lte-tower')?.id, 'thm-8.9');
  assert.equal(resolveProofItem(8, 'zsigmondy-birth')?.id, 'thm-8.11');

  // Verify Alternative Solutions present on Thm 8.5, WE 8.15, WE 8.18, and WE 8.19
  for (const altId of ['thm-8.5', 'we-8.15', 'we-8.18', 'we-8.19']) {
    const it = CH08_ITEMS.find((x) => x.id === altId);
    assert.ok(it?.altSolutions && it.altSolutions.length >= 1, `Missing altSolutions on ${altId}`);
  }

  // Verify cross-chapter disambiguation for shared problem IDs across Ch.1-Ch.8
  assert.equal(resolveProofItem(8, 'l2.1')?.source, 'CMI 2014, A6');
  assert.equal(resolveProofItem(8, 'l2.4')?.source, 'ISI 2016 Sample UGA, Q85');
  assert.equal(findProofItemById('ch8/l3.3', 1)?.chapter, 8);
  assert.equal(findProofItemById('l1.1', 8)?.chapter, 8);
});

test('Chapter 9 complete inventory: 44/44 verified items (2 Bridges + 19 Def/Thm/Lem + 8 WE + 5 L1 + 5 L2 + 5 L3)', async () => {
  assert.equal(CH09_ITEMS.length, 44);

  const bridges = CH09_ITEMS.filter((it) => it.kind === 'Bridge');
  const theory = CH09_ITEMS.filter(
    (it) => it.kind === 'Def' || it.kind === 'Thm' || it.kind === 'Lem'
  );
  const we = CH09_ITEMS.filter((it) => it.kind === 'WE');
  const l1 = CH09_ITEMS.filter((it) => it.kind === 'L1');
  const l2 = CH09_ITEMS.filter((it) => it.kind === 'L2');
  const l3 = CH09_ITEMS.filter((it) => it.kind === 'L3');
  const ch9Pyqs = CH09_ITEMS.filter((it) => it.isPyq);

  assert.equal(bridges.length, 2);
  assert.equal(theory.length, 19);
  assert.equal(we.length, 8);
  assert.equal(l1.length, 5);
  assert.equal(l2.length, 5);
  assert.equal(l3.length, 5);
  assert.equal(ch9Pyqs.length, 5);

  // Verify unique IDs within Chapter 9, 3-6 steps, clean step labels, and valid altSolutions titles
  const ids = new Set(CH09_ITEMS.map((it) => it.id));
  assert.equal(ids.size, 44);
  assert.ok(ids.has('thm-9.20'));
  for (const item of CH09_ITEMS) {
    assert.equal(item.chapter, 9);
    assert.ok(
      item.steps.length >= 3 && item.steps.length <= 6,
      `Expected 3-6 steps on ${item.id}, got ${item.steps.length}`
    );
    for (const st of item.steps) {
      assert.ok(
        !/[$\\]|_\{|_[a-zA-Z0-9]/.test(st.label),
        `Raw LaTeX or underscore in step label on ${item.id}: "${st.label}"`
      );
      assert.ok(st.note.trim().length >= 75, `Thin step note on ch9/${item.id}`);
    }
    if (item.mode === 'live' && item.liveModuleId) {
      const mod = await loadRenderer(item);
      assert.ok(mod, `Missing LIVE module for ch9/${item.id}`);
      assert.equal(mod.steps.length, item.steps.length, `Split-mode step count mismatch on ch9/${item.id}`);
      for (const mst of mod.steps) {
        assert.ok(!/[$\\]|_\{|_[a-zA-Z0-9]/.test(mst.label), `Bad canvas step label on ${mod.id}: "${mst.label}"`);
      }
    }
    if (item.kind === 'Def' || item.kind === 'Thm' || item.kind === 'Lem') {
      const { item: resolved } = await loadProof(item);
      assert.ok(resolved.whyItWorks && resolved.toyExample && resolved.quickCheck, `Missing LEARNING_AIDS fields on ch9/${item.id}`);
    } else if (item.kind === 'Bridge') {
      const { item: resolved } = await loadProof(item);
      assert.ok(resolved.whyItWorks, `Missing whyItWorks on ch9/${item.id}`);
    }
    for (const alt of item.altSolutions || []) {
      assert.ok(alt.title && alt.title.trim().length > 0, `Missing altSolutions title on ${item.id}`);
    }
  }

  // Verify LIVE canvas links on Thm 9.8, Thm 9.12, Lem 9.13, Thm 9.15, and Lem 9.17
  const thm98 = CH09_ITEMS.find((it) => it.id === 'thm-9.8');
  const thm912 = CH09_ITEMS.find((it) => it.id === 'thm-9.12');
  const lem913 = CH09_ITEMS.find((it) => it.id === 'lem-9.13');
  const thm915 = CH09_ITEMS.find((it) => it.id === 'thm-9.15');
  const lem917 = CH09_ITEMS.find((it) => it.id === 'lem-9.17');
  assert.ok(thm98 && thm98.mode === 'live' && thm98.liveModuleId === 'primitive-root-cycle');
  assert.ok(thm912 && thm912.mode === 'live' && thm912.liveModuleId === 'qr-mirror-symmetry');
  assert.ok(lem913 && lem913.mode === 'live' && lem913.liveModuleId === 'gauss-qr-lemma');
  assert.ok(thm915 && thm915.mode === 'live' && thm915.liveModuleId === 'eisenstein-qr');
  assert.ok(lem917 && lem917.mode === 'live' && lem917.liveModuleId === 'thue-pigeonhole');
  assert.equal(resolveProofItem(9, 'primitive-root-cycle')?.id, 'thm-9.8');
  assert.equal(resolveProofItem(9, 'qr-mirror-symmetry')?.id, 'thm-9.12');
  assert.equal(resolveProofItem(9, 'gauss-qr-lemma')?.id, 'lem-9.13');
  assert.equal(resolveProofItem(9, 'eisenstein-qr')?.id, 'thm-9.15');
  assert.equal(resolveProofItem(9, 'thue-pigeonhole')?.id, 'lem-9.17');

  // Verify Alternative Solution present on WE 9.21
  const we921 = CH09_ITEMS.find((x) => x.id === 'we-9.21');
  assert.ok(we921?.altSolutions && we921.altSolutions.length >= 1, 'Missing altSolutions on we-9.21');

  // Verify cross-chapter disambiguation for shared problem IDs across Ch.1-Ch.9
  assert.equal(resolveProofItem(9, 'l2.1')?.source, 'ISI UGB 2026, Q4');
  assert.equal(resolveProofItem(9, 'l2.5')?.source, 'ISI 2016 Sample UGA, Q75');
  assert.equal(findProofItemById('ch9/l3.3', 1)?.chapter, 9);
  assert.equal(findProofItemById('l1.1', 9)?.chapter, 9);
});

test('Chapter 10 complete inventory: 49/49 verified items (2 Bridges + 21 Def/Thm/Lem + 8 WE + 5 L1 + 8 L2 + 5 L3)', async () => {
  assert.equal(CH10_ITEMS.length, 49);
  assert.equal(ALL_PROOF_ITEMS.filter((it) => it.chapter === 10).length, 49);

  const bridges = CH10_ITEMS.filter((it) => it.kind === 'Bridge');
  const theory = CH10_ITEMS.filter(
    (it) => it.kind === 'Def' || it.kind === 'Thm' || it.kind === 'Lem'
  );
  const we = CH10_ITEMS.filter((it) => it.kind === 'WE');
  const l1 = CH10_ITEMS.filter((it) => it.kind === 'L1');
  const l2 = CH10_ITEMS.filter((it) => it.kind === 'L2');
  const l3 = CH10_ITEMS.filter((it) => it.kind === 'L3');
  const ch10Pyqs = CH10_ITEMS.filter((it) => it.isPyq);

  assert.equal(bridges.length, 2);
  assert.equal(theory.length, 21);
  assert.equal(we.length, 8);
  assert.equal(l1.length, 5);
  assert.equal(l2.length, 8);
  assert.equal(l3.length, 5);
  assert.equal(ch10Pyqs.length, 8);

  // Verify unique IDs within Chapter 10, 3-6 steps, clean step labels, and valid altSolutions titles
  const ids = new Set(CH10_ITEMS.map((it) => it.id));
  assert.equal(ids.size, 49);
  for (const item of CH10_ITEMS) {
    assert.equal(item.chapter, 10);
    assert.ok(
      item.steps.length >= 3 && item.steps.length <= 6,
      `Expected 3-6 steps on ${item.id}, got ${item.steps.length}`
    );
    for (const st of item.steps) {
      assert.ok(
        !/[$\\]|_\{|_[a-zA-Z0-9\u0370-\u03ff]/.test(st.label),
        `Raw LaTeX or underscore in step label on ${item.id}: "${st.label}"`
      );
      assert.ok(st.note.trim().length >= 40, `Thin step note on ch10/${item.id}: "${st.label}"`);
    }
    if (item.mode === 'live') {
      const mod = await loadRenderer(item);
      assert.ok(mod, `Missing live ProofModule on ch10/${item.id}`);
      assert.equal(item.steps.length, mod.steps.length, `Split step mismatch on ch10/${item.id}`);
      for (const mst of mod.steps) {
        assert.ok(!/[$\\]|_\{|_[a-zA-Z0-9\u0370-\u03ff]/.test(mst.label), `Bad canvas step label on ${mod.id}: "${mst.label}"`);
      }
    }
    if (item.kind === 'Def' || item.kind === 'Thm' || item.kind === 'Lem') {
      const { item: resolved } = await loadProof(item);
      assert.ok(resolved.whyItWorks && resolved.toyExample && resolved.quickCheck, `Missing LEARNING_AIDS fields on ch10/${item.id}`);
    } else if (item.kind === 'Bridge') {
      const { item: resolved } = await loadProof(item);
      assert.ok(resolved.whyItWorks, `Missing whyItWorks on ch10/${item.id}`);
    }
    for (const alt of item.altSolutions || []) {
      assert.ok(alt.title && alt.title.trim().length > 0, `Missing altSolutions title on ${item.id}`);
    }
  }

  // Verify LIVE canvas links on Thm 10.5 (poly-div-orbit), Thm 10.11 (finite-diff), and Thm 10.15 (eisenstein-newton)
  const thm105 = CH10_ITEMS.find((it) => it.id === 'thm-10.5');
  const thm1011 = CH10_ITEMS.find((it) => it.id === 'thm-10.11');
  const thm1015 = CH10_ITEMS.find((it) => it.id === 'thm-10.15');
  assert.ok(thm105 && thm105.mode === 'live' && thm105.liveModuleId === 'poly-div-orbit');
  assert.ok(thm1011 && thm1011.mode === 'live' && thm1011.liveModuleId === 'finite-diff');
  assert.ok(thm1015 && thm1015.mode === 'live' && thm1015.liveModuleId === 'eisenstein-newton');
  assert.ok(await loadRenderer(thm105));
  assert.ok(await loadRenderer(thm1011));
  assert.ok(await loadRenderer(thm1015));
  assert.equal(resolveProofItem(10, 'poly-div-orbit')?.id, 'thm-10.5');
  assert.equal(resolveProofItem(10, 'finite-diff')?.id, 'thm-10.11');
  assert.equal(resolveProofItem(10, 'eisenstein-newton')?.id, 'thm-10.15');

  // Verify cross-chapter disambiguation for shared problem IDs across Ch.1-Ch.10
  assert.equal(resolveProofItem(10, 'l2.1')?.source, 'ISI UGB 2019, Q7');
  assert.equal(resolveProofItem(10, 'l2.2')?.source, 'CMI 2014, B2');
  assert.equal(resolveProofItem(10, 'l2.8')?.source, 'ISI UGA 2022, Q6');
  assert.equal(findProofItemById('ch10/l3.1', 1)?.chapter, 10);
  assert.equal(findProofItemById('l1.1', 10)?.chapter, 10);
});

test('Chapter 11 complete inventory: 64/64 verified items (2 Bridges + 16 Def/Thm/Lem + 8 WE + 5 L1 + 29 L2 + 4 L3)', async () => {
  assert.equal(CH11_ITEMS.length, 64);
  assert.equal(ALL_PROOF_ITEMS.filter((it) => it.chapter === 11).length, 64);

  const bridges = CH11_ITEMS.filter((it) => it.kind === 'Bridge');
  const theory = CH11_ITEMS.filter(
    (it) => it.kind === 'Def' || it.kind === 'Thm' || it.kind === 'Lem'
  );
  const we = CH11_ITEMS.filter((it) => it.kind === 'WE');
  const l1 = CH11_ITEMS.filter((it) => it.kind === 'L1');
  const l2 = CH11_ITEMS.filter((it) => it.kind === 'L2');
  const l3 = CH11_ITEMS.filter((it) => it.kind === 'L3');
  const ch11Pyqs = CH11_ITEMS.filter((it) => it.isPyq);

  assert.equal(bridges.length, 2);
  assert.equal(theory.length, 16);
  assert.equal(we.length, 8);
  assert.equal(l1.length, 5);
  assert.equal(l2.length, 29);
  assert.equal(l3.length, 4);
  assert.equal(ch11Pyqs.length, 29);

  // Verify unique IDs within Chapter 11, 3-6 steps, clean step labels, valid altSolutions titles, and valid refs
  const ids = new Set(CH11_ITEMS.map((it) => it.id));
  assert.equal(ids.size, 64);
  assert.ok(ids.has('thm-11.16'));
  assert.ok(ids.has('thm-11.17'));
  for (const item of CH11_ITEMS) {
    assert.equal(item.chapter, 11);
    assert.ok(
      item.steps.length >= 3 && item.steps.length <= 6,
      `Expected 3-6 steps on ${item.id}, got ${item.steps.length}`
    );
    for (const st of item.steps) {
      assert.ok(
        !/[$\\]|_\{|_[a-zA-Z0-9\u0370-\u03ff]/.test(st.label),
        `Raw LaTeX or underscore in step label on ${item.id}: "${st.label}"`
      );
      assert.ok(st.note.trim().length >= 40, `Thin step note on ch11/${item.id}: "${st.label}"`);
    }
    if (item.mode === 'live') {
      const mod = await loadRenderer(item);
      assert.ok(mod, `Missing live ProofModule on ch11/${item.id}`);
      assert.equal(item.steps.length, mod.steps.length, `Split step mismatch on ch11/${item.id}`);
      for (const mst of mod.steps) {
        assert.ok(!/[$\\]|_\{|_[a-zA-Z0-9\u0370-\u03ff]/.test(mst.label), `Bad canvas step label on ${mod.id}: "${mst.label}"`);
      }
    }
    if (item.kind === 'Def' || item.kind === 'Thm' || item.kind === 'Lem') {
      const { item: resolved } = await loadProof(item);
      assert.ok(resolved.whyItWorks && resolved.toyExample && resolved.quickCheck, `Missing LEARNING_AIDS fields on ch11/${item.id}`);
    } else if (item.kind === 'Bridge') {
      const { item: resolved } = await loadProof(item);
      assert.ok(resolved.whyItWorks, `Missing whyItWorks on ch11/${item.id}`);
    }
    for (const alt of item.altSolutions || []) {
      assert.ok(alt.title && alt.title.trim().length > 0, `Missing altSolutions title on ${item.id}`);
    }
    for (const ref of item.refs || []) {
      assert.ok(findProofItemById(ref, 11), `Broken ref "${ref}" on ${item.id}`);
    }
  }

  // Verify LIVE canvas links on Thm 11.4, Thm 11.9, Thm 11.11, and Thm 11.15
  const thm114 = CH11_ITEMS.find((it) => it.id === 'thm-11.4');
  const thm119 = CH11_ITEMS.find((it) => it.id === 'thm-11.9');
  const thm1111 = CH11_ITEMS.find((it) => it.id === 'thm-11.11');
  const thm1115 = CH11_ITEMS.find((it) => it.id === 'thm-11.15');
  assert.ok(thm114 && thm114.mode === 'live' && thm114.liveModuleId === 'square-squeezing');
  assert.ok(thm119 && thm119.mode === 'live' && thm119.liveModuleId === 'fermat-descent');
  assert.ok(thm1111 && thm1111.mode === 'live' && thm1111.liveModuleId === 'vieta-jumping');
  assert.ok(thm1115 && thm1115.mode === 'live' && thm1115.liveModuleId === 'pell-hyperbola');
  assert.ok(await loadRenderer(thm114));
  assert.ok(await loadRenderer(thm119));
  assert.ok(await loadRenderer(thm1111));
  assert.ok(await loadRenderer(thm1115));
  assert.equal(resolveProofItem(11, 'square-squeezing')?.id, 'thm-11.4');
  assert.equal(resolveProofItem(11, 'fermat-descent')?.id, 'thm-11.9');
  assert.equal(resolveProofItem(11, 'vieta-jumping')?.id, 'thm-11.11');
  assert.equal(resolveProofItem(11, 'pell-hyperbola')?.id, 'thm-11.15');

  // Verify Alternative Solution present on WE 11.19
  const we1119 = CH11_ITEMS.find((x) => x.id === 'we-11.19');
  assert.ok(we1119?.altSolutions && we1119.altSolutions.length >= 1, 'Missing altSolutions on we-11.19');

  // Verify cross-chapter disambiguation for Part A & Part B problem IDs across Ch.1-Ch.11
  assert.equal(resolveProofItem(11, 'l2.1')?.source, 'CMI 2018, A5');
  assert.equal(resolveProofItem(11, 'l2.5')?.source, 'ISI UGB 2026, Q8');
  assert.equal(resolveProofItem(11, 'l2.15')?.source, 'ISI UGA 2021, Q22');
  assert.equal(resolveProofItem(11, 'l2.24')?.source, 'ISI UGA 2024, Q25');
  assert.equal(resolveProofItem(11, 'l2.29')?.source, 'ISI 2016 Sample UGB, Q24');
  assert.equal(resolveProofItem(11, 'l3.4')?.source, 'IMO 1986 / Titu Adv 6');
  assert.equal(findProofItemById('ch11/l3.1', 1)?.chapter, 11);
  assert.equal(findProofItemById('l1.1', 11)?.chapter, 11);
});

test('Chapter 12 Exam Command Center: 10/10 formula cards, 36/36 signals, 101 ISI + 26 CMI PYQs, 4-week/28-day sprint, zero broken links & strict KaTeX', () => {
  assert.equal(CH12_ITEMS.length, 5);
  assert.equal(CH12_FORMULA_CARDS.length, 10);
  assert.equal(CH12_TRIAGE_PROTOCOL.length, 4);
  assert.equal(CH12_TRIGGER_SIGNALS.length, 36);
  assert.equal(CH12_ISI_PYQS.length, 101);
  assert.equal(CH12_CMI_PYQS.length, 26);
  assert.equal(CH12_ALL_PYQ_ROWS.length, 127);
  assert.equal(CH12_PYQ_SUMMARY.length, 11);
  assert.equal(CH12_SPRINT_WEEKS.length, 4);
  assert.equal(CH12_SPRINT_DAYS.length, 8);

  // Verify exact 90 unique ISI + 11 repeats = 101, and exact per-chapter match against Table 12.20
  const uniqueIsi = CH12_ISI_PYQS.filter((r) => !r.isRepeat);
  const repeatIsi = CH12_ISI_PYQS.filter((r) => r.isRepeat);
  assert.equal(uniqueIsi.length, 90);
  assert.equal(repeatIsi.length, 11);
  assert.equal(
    CH12_PYQ_SUMMARY.reduce((acc, r) => acc + r.uniqueIsi, 0),
    90
  );
  assert.equal(
    CH12_PYQ_SUMMARY.reduce((acc, r) => acc + r.repeatIsi, 0),
    11
  );
  assert.equal(
    CH12_PYQ_SUMMARY.reduce((acc, r) => acc + r.cmi, 0),
    26
  );
  assert.equal(
    CH12_PYQ_SUMMARY.reduce((acc, r) => acc + r.total, 0),
    116
  );

  for (const s of CH12_PYQ_SUMMARY) {
    assert.equal(
      uniqueIsi.filter((r) => r.chapter === s.chapter).length,
      s.uniqueIsi,
      `Unique ISI mismatch on Ch.${s.chapter}`
    );
    assert.equal(
      repeatIsi.filter((r) => r.chapter === s.chapter).length,
      s.repeatIsi,
      `Repeat ISI mismatch on Ch.${s.chapter}`
    );
    assert.equal(
      CH12_CMI_PYQS.filter((r) => r.chapter === s.chapter).length,
      s.cmi,
      `CMI count mismatch on Ch.${s.chapter}`
    );
    assert.equal(s.uniqueIsi + s.cmi, s.total);
  }

  // Verify every deep link in Formula Cards, Trigger Signals, PYQ Directory, and Sprint Plan resolves
  const validateMixedText = (field: string, text: string) => {
    const segs = splitMathSegments(text);
    for (const seg of segs) {
      if (seg.type === 'text') {
        assert.equal(/\$(?!\d)/.test(seg.content), false, `Unparsed $ in ${field}: "${seg.content}"`);
      } else {
        katex.renderToString(seg.content, {
          displayMode: seg.type === 'display',
          throwOnError: true,
          strict: false,
        });
      }
    }
  };

  validateMixedText('CMI_2015_B5_VERIFICATION_NOTE', CMI_2015_B5_VERIFICATION_NOTE);
  for (const step of CH12_TRIAGE_PROTOCOL) {
    validateMixedText(`triage.${step.num}`, step.body);
  }

  for (const card of CH12_FORMULA_CARDS) {
    assert.ok(
      resolveProofItem(card.primaryTarget.chapter, card.primaryTarget.targetId),
      `Broken primaryTarget on formula card ${card.num}`
    );
    for (const row of card.rows) {
      validateMixedText(`card.${card.num}.${row.concept}.concept`, row.concept);
      validateMixedText(`card.${card.num}.${row.concept}.formula`, row.formula);
      validateMixedText(`card.${card.num}.${row.concept}.traps`, row.traps);
      for (const ref of row.refs) {
        assert.ok(
          resolveProofItem(ref.chapter, ref.targetId),
          `Broken ref #ch${ref.chapter}/${ref.targetId} on card ${card.num} (${row.concept})`
        );
      }
    }
  }

  const signalIds = new Set<number>();
  for (const tr of CH12_TRIGGER_SIGNALS) {
    signalIds.add(tr.id);
    assert.ok(
      resolveProofItem(tr.chapter, tr.targetId),
      `Broken targetId on signal #${tr.id}: #ch${tr.chapter}/${tr.targetId}`
    );
    for (const ref of tr.refs) {
      assert.ok(
        resolveProofItem(ref.chapter, ref.targetId),
        `Broken ref on signal #${tr.id}: #ch${ref.chapter}/${ref.targetId}`
      );
    }
    validateMixedText(`signal.${tr.id}.signal`, tr.signal);
    validateMixedText(`signal.${tr.id}.firstStrike`, tr.firstStrike);
    validateMixedText(`signal.${tr.id}.secondStrike`, tr.secondStrike);
  }
  assert.equal(signalIds.size, 36);

  const pyqIds = new Set<string>();
  for (const row of CH12_ALL_PYQ_ROWS) {
    pyqIds.add(row.id);
    assert.ok(
      resolveProofItem(row.chapter, row.targetId),
      `Broken PYQ link on ${row.id}: #ch${row.chapter}/${row.targetId}`
    );
    validateMixedText(`pyq.${row.id}.keyIdea`, row.keyIdea);
  }
  assert.equal(pyqIds.size, 127);

  for (const wk of CH12_SPRINT_WEEKS) {
    validateMixedText(`sprint.wk${wk.week}.focus`, wk.focus);
    for (const lt of wk.liveTargets) {
      assert.ok(
        resolveProofItem(lt.chapter, lt.targetId),
        `Broken sprint live target #ch${lt.chapter}/${lt.targetId}`
      );
    }
  }
  for (const day of CH12_SPRINT_DAYS) {
    validateMixedText(`sprint.${day.days}.coreTheory`, day.coreTheory);
    for (const t of day.targets) {
      assert.ok(
        resolveProofItem(t.chapter, t.targetId),
        `Broken sprint day target ${t.label} -> #ch${t.chapter}/${t.targetId}`
      );
    }
  }
});

test('Upgraded 12-chapter catalogIndex: 56 LIVE proofs, 20 Bridges, 531 items, zero stubs, dotted + legacy deep-link resolution', async () => {
  assert.equal(CHAPTER_METAS.length, 12);
  assert.equal(ALL_PROOF_ITEMS.length, 531);
  const allBridges = ALL_PROOF_ITEMS.filter((it) => it.kind === 'Bridge');
  assert.equal(allBridges.length, 20);
  for (const b of allBridges) {
    assert.ok(b.whyItWorks && b.whyItWorks.trim().length > 40, `Expected whyItWorks on ${b.id}`);
  }
  const liveModules = await Promise.all(LIVE_PROOF_ITEMS.map(loadRenderer));
  assert.equal(new Set(liveModules.map((proof) => proof?.id)).size, 56);
  assert.equal(LIVE_PROOF_ITEMS.length, 56);
  for (const mod of liveModules) {
    assert.ok(mod && mod.title.length <= 38, `Live ProofModule title exceeds 38 chars on ${mod?.id}: "${mod?.title}"`);
  }

  for (const item of ALL_PROOF_ITEMS) {
    assert.ok(item.statement.trim().length > 10, `Empty statement on ${item.id}`);
    assert.ok(item.keyIdea.trim().length > 10, `Empty keyIdea on ${item.id}`);
    assert.ok(item.takeaway.trim().length > 10, `Empty takeaway on ${item.id}`);
    assert.ok(item.steps.length >= 1, `No steps on ${item.id}`);
    if (item.mode === 'live') {
      assert.ok(await loadRenderer(item), `Broken liveModuleId on ${item.id}`);
    }
  }

  // Verify all 16 upgraded & new LIVE figures resolve both canonical and module-alias deep links AND retain full algebraic steps
  const upgradedTargets: Array<[number, string, string]> = [
    [1, 'thm-1.12', 'linear-diophantine'],
    [1, 'thm-1.15', 'ideal-ruler'],
    [1, 'we-1.26', 'lattice-triangle'],
    [1, 'l2.4', 'carrom-billiard'],
    [1, 'l2.9', 'reachability-cone'],
    [1, 'l3.4', 'harmonic-2adic'],
    [2, 'thm-2.9', 'euclid-primorial'],
    [2, 'we-2.21', 'divisor-involution'],
    [2, 'l2.9', 'mod30-wheel'],
    [2, 'l3.4', 'chebyshev-primorial'],
    [2, 'l3.5', 'divisor-telescope'],
    [3, 'thm-3.8', 'mod13-cycle'],
    [3, 'thm-3.9', 'digit-sum-carry'],
    [3, 'we-3.22', 'pandigital-repunit'],
    [3, 'l2.13', 'josephus-circle'],
    [3, 'l2.15', 'repeating-block-power'],
    [3, 'l3.4', 'balanced-ternary-scale'],
    [3, 'l3.5', 'greedy-ap-base'],
    [4, 'lem-4.9', 'equal-sets-map'],
    [5, 'lem-5.15', 'euler-lasso'],
    [7, 'thm-7.9', 'dirichlet-hyperbola'],
    [7, 'thm-7.10', 'beatty-partition'],
    [8, 'thm-8.6', 'kummer-carries'],
    [8, 'thm-8.9', 'lte-tower'],
    [9, 'thm-9.8', 'primitive-root-cycle'],
    [9, 'lem-9.17', 'thue-pigeonhole'],
    [10, 'thm-10.5', 'poly-div-orbit'],
    [10, 'thm-10.11', 'finite-diff'],
    [10, 'thm-10.15', 'eisenstein-newton'],
    [11, 'thm-11.4', 'square-squeezing'],
    [11, 'thm-11.9', 'fermat-descent'],
    [11, 'thm-11.15', 'pell-hyperbola'],
  ];
  for (const [ch, itemId, modId] of upgradedTargets) {
    const it = resolveProofItem(ch, itemId);
    assert.ok(it && it.mode === 'live' && it.liveModuleId === modId, `Upgrade broken on ch${ch}/${itemId}`);
    assert.ok(await loadRenderer(it), `Live module missing for ${modId}`);
    assert.equal(resolveProofItem(ch, modId)?.id, itemId, `Alias #ch${ch}/${modId} mismatch`);
    assert.ok((await loadProof(it)).item.steps.length >= 3, `Algebraic steps lost on ch${ch}/${itemId}`);
  }

  // Dotted IDs & legacy aliases
  assert.deepEqual(parseHash('#ch1/we-1.26@2'), { chapter: 1, id: 'we-1.26', step: 2 });
  assert.deepEqual(parseHash('#ch1/l2.9'), { chapter: 1, id: 'l2.9', step: undefined });
  assert.equal(resolveProofItem(1, 'euclid-tiling')?.id, 'thm-1.10');
  assert.equal(resolveProofItem(1, 'frobenius-lanes')?.id, 'thm-1.13');
  assert.equal(resolveProofItem(1, 'we-1.20')?.badge, 'WE 1.20');
  assert.equal(resolveProofItem(12, 'exam-playbook')?.chapter, 12);
});

test('Upgraded 11-filter Atlas search indexes badge, title, source, statement, keyIdea, whyItWorks, and takeaway', () => {
  assert.equal(filterProofItems(ALL_PROOF_ITEMS, '', 'LIVE', atlasSearch).length, 56);
  const bridgeFiltered = filterProofItems(ALL_PROOF_ITEMS, '', 'Bridge', atlasSearch);
  assert.equal(bridgeFiltered.length, 20);
  assert.ok(bridgeFiltered.every((it) => it.kind === 'Bridge'));
  assert.equal(
    filterProofItems(ALL_PROOF_ITEMS, '', 'Thm', atlasSearch).some((it) => it.kind === 'Bridge'),
    false,
    'Thm filter should keep Bridges separated into their dedicated Bridge pill'
  );
  assert.ok(filterProofItems(ALL_PROOF_ITEMS, '', 'Algebraic', atlasSearch).length >= 80);
  assert.ok(filterProofItems(ALL_PROOF_ITEMS, '', 'PYQ', atlasSearch).length >= 11);
  assert.ok(filterProofItems(ALL_PROOF_ITEMS, '', '★', atlasSearch).length >= 30);

  // Search by source / exam cue
  const carrom = filterProofItems(ALL_PROOF_ITEMS, 'carrom', 'All', atlasSearch);
  assert.equal(carrom.length, 1);
  assert.equal(carrom[0].id, 'l2.4');

  // Search by statement / keyIdea content ("Swapped Check" / "199d")
  const smith = filterProofItems(ALL_PROOF_ITEMS, '199d', 'Ex', atlasSearch);
  assert.equal(smith.length, 1);
  assert.equal(smith[0].id, 'we-1.20');
});

test('Strict KaTeX validation: zero raw unparsed $ and zero KaTeX parse errors across all 12 chapters', () => {
  const validateMixedText = (field: string, text: string) => {
    const segs = splitMathSegments(text);
    for (const seg of segs) {
      if (seg.type === 'text') {
        // Ensure no stray unescaped $ remains (currency \$ becomes literal $ followed by digit, which is fine)
        const nonCurrencyDollar = /\$(?!\d)/.test(seg.content);
        assert.equal(
          nonCurrencyDollar,
          false,
          `Unparsed $ delimiter in ${field}: "${seg.content}"`
        );
      } else {
        katex.renderToString(seg.content, {
          displayMode: seg.type === 'display',
          throwOnError: true,
          strict: false,
        });
      }
    }
  };

  for (const item of ALL_PROOF_ITEMS) {
    validateMixedText(`${item.id}.statement`, item.statement);
    validateMixedText(`${item.id}.keyIdea`, item.keyIdea);
    validateMixedText(`${item.id}.takeaway`, item.takeaway);
    if (item.whyItWorks) validateMixedText(`${item.id}.whyItWorks`, item.whyItWorks);
    if (item.pitfall) validateMixedText(`${item.id}.pitfall`, item.pitfall);

    const allStepLists = [item.steps, ...(item.altSolutions?.map((a) => a.steps) || [])];
    for (const stepList of allStepLists) {
      for (const st of stepList) {
        validateMixedText(`${item.id}.${st.label}.note`, st.note);
        if (item.chapter <= 11) {
          assert.ok(
            st.note.trim().length >= 75,
            `Step note too terse (<75 chars) on ch${item.chapter}/${item.id} (${st.label}): "${st.note}"`
          );
        }
        for (const latex of st.math || []) {
          katex.renderToString(latex, {
            displayMode: true,
            throwOnError: true,
            strict: false,
          });
        }
        for (const chip of st.chips || []) {
          if (chip.text.includes('$')) {
            validateMixedText(`${item.id}.${st.label}.chip`, chip.text);
          }
        }
      }
    }
  }
});

test('live proof links restore the correct view and step while legacy links open visually', async () => {
  const entry = resolveProofItem(3, 'mod13-cycle')!;
  assert.equal(entry.id, 'thm-3.8');
  for (const view of ['algebraic', 'split', 'visual'] as const) {
    const step = view === 'visual' ? 2 : 3;
    const hash = formatHash(3, entry.id, step, view);
    const location = await loadProof(entry, parseHash(hash)!);
    assert.equal(location.view, view);
    assert.equal(location.stepIdx, step);
  }
  const oldLink = parseHash('#ch3/mod13-cycle@4')!;
  const legacy = await loadProof(resolveProofItem(oldLink.chapter, oldLink.id)!, oldLink);
  assert.equal(legacy.stepIdx, 3);
  assert.equal(legacy.view, 'visual');
  const example = ALL_PROOF_ITEMS.find(item => item.altSolutions?.[0]?.steps.length)!;
  const hash = formatHash(example.chapter, example.id, 1, 'algebraic', 1);
  assert.equal((await loadProof(example, parseHash(hash)!)).solution, 1);
});

test('Prose hygiene & performance regression: zero em-dashes, zero AI-slop buzzwords, and deterministic KaTeX cache', () => {
  const EM_DASH = '\u2014';
  const buzzRe = /\b(effortlessly|effortless|superpower|superpowers|crush|crushes|crushed|devastating|seamless|seamlessly)\b/i;
  const failures: string[] = [];

  for (const item of ALL_PROOF_ITEMS) {
    const fields: Array<[string, string | undefined]> = [
      ['title', item.title],
      ['statement', item.statement],
      ['keyIdea', item.keyIdea],
      ['whyItWorks', item.whyItWorks],
      ['takeaway', item.takeaway],
      ['pitfall', item.pitfall],
    ];
    for (const [k, v] of fields) {
      if (!v) continue;
      if (v.includes(EM_DASH)) failures.push(`${item.chapter}/${item.id}.${k}: em-dash`);
      if (buzzRe.test(v)) failures.push(`${item.chapter}/${item.id}.${k}: buzzword`);
    }
    for (let i = 0; i < item.steps.length; i++) {
      const s = item.steps[i];
      if (s.label.includes(EM_DASH) || s.note.includes(EM_DASH)) {
        failures.push(`${item.chapter}/${item.id}.steps[${i}]: em-dash`);
      }
      if (buzzRe.test(s.label) || buzzRe.test(s.note)) {
        failures.push(`${item.chapter}/${item.id}.steps[${i}]: buzzword`);
      }
    }
    for (const alt of item.altSolutions || []) {
      if (alt.title.includes(EM_DASH) || buzzRe.test(alt.title)) {
        failures.push(`${item.chapter}/${item.id}.alt.title`);
      }
      for (const s of alt.steps) {
        if (s.label.includes(EM_DASH) || s.note.includes(EM_DASH) || buzzRe.test(s.label) || buzzRe.test(s.note)) {
          failures.push(`${item.chapter}/${item.id}.alt.step`);
        }
      }
    }
  }

  assert.deepEqual(failures, []);

  // KaTeX cache returns identical HTML on repeated calls for inline and display modes
  const inline1 = renderKatexHtml('a \\mid b \\implies a \\mid bc', false);
  const inline2 = renderKatexHtml('a \\mid b \\implies a \\mid bc', false);
  const display1 = renderKatexHtml('a \\mid b \\implies a \\mid bc', true);
  assert.equal(inline1, inline2);
  assert.notEqual(inline1, display1);
  assert.ok(inline1.includes('katex'));
});

test('Pedagogical LEARNING_AIDS registry: valid keys, all 20 Bridges covered, strict KaTeX, valid quiz answers, and clean prose', async () => {
  const EM_DASH = '\u2014';
  const buzzRe = /\b(effortlessly|effortless|superpower|superpowers|crush|crushes|crushed|devastating|seamless|seamlessly)\b/i;

  const validateMixedText = (field: string, text: string) => {
    assert.equal(text.includes(EM_DASH), false, `Em-dash in ${field}`);
    assert.equal(buzzRe.test(text), false, `Banned buzzword in ${field}`);
    const segs = splitMathSegments(text);
    for (const seg of segs) {
      if (seg.type === 'text') {
        assert.equal(/\$(?!\d)/.test(seg.content), false, `Unparsed $ in ${field}: "${seg.content}"`);
      } else {
        katex.renderToString(seg.content, {
          displayMode: seg.type === 'display',
          throwOnError: true,
          strict: false,
        });
      }
    }
  };

  const keys = Object.keys(LEARNING_AIDS);
  assert.ok(keys.length >= 65, `Expected at least 65 learning aids, got ${keys.length}`);

  // Every Foundation Bridge must have both toyExample and quickCheck
  const allBridges = ALL_PROOF_ITEMS.filter((it) => it.kind === 'Bridge');
  for (const b of allBridges) {
    const aid = LEARNING_AIDS[`${b.chapter}/${b.id}`];
    assert.ok(aid, `Missing LEARNING_AIDS entry for bridge ${b.chapter}/${b.id}`);
    assert.ok(aid.toyExample, `Missing toyExample for bridge ${b.chapter}/${b.id}`);
    assert.ok(aid.quickCheck, `Missing quickCheck for bridge ${b.chapter}/${b.id}`);
  }

  for (const [key, aid] of Object.entries(LEARNING_AIDS)) {
    const [chStr, itemId] = key.split('/');
    const ch = Number(chStr);
    const resolved = resolveProofItem(ch, itemId);
    assert.ok(resolved, `LEARNING_AIDS key "${key}" does not match any catalog item`);

    if (aid.whyItWorks) {
      validateMixedText(`${key}.whyItWorks`, aid.whyItWorks);
    }
    if (aid.toyExample) {
      validateMixedText(`${key}.toyExample.title`, aid.toyExample.title);
      validateMixedText(`${key}.toyExample.setup`, aid.toyExample.setup);
      validateMixedText(`${key}.toyExample.result`, aid.toyExample.result);
      for (const latex of aid.toyExample.math) {
        katex.renderToString(latex, { displayMode: true, throwOnError: true, strict: false });
      }
    }
    if (aid.quickCheck) {
      validateMixedText(`${key}.quickCheck.question`, aid.quickCheck.question);
      validateMixedText(`${key}.quickCheck.explanation`, aid.quickCheck.explanation);
      assert.ok(aid.quickCheck.options.length >= 2, `Expected >=2 options on ${key}`);
      assert.ok(
        aid.quickCheck.answerIndex >= 0 && aid.quickCheck.answerIndex < aid.quickCheck.options.length,
        `Invalid answerIndex on ${key}`
      );
      aid.quickCheck.options.forEach((opt, i) =>
        validateMixedText(`${key}.quickCheck.options[${i}]`, opt)
      );
    }
  }

  // Verify loadProof merges LEARNING_AIDS lazily onto loaded items
  const loadedEuclid = await loadProof(resolveProofItem(1, 'thm-1.10')!);
  assert.ok(loadedEuclid.item.whyItWorks && loadedEuclid.item.whyItWorks.length > 30);
  assert.ok(loadedEuclid.item.toyExample);
  assert.ok(loadedEuclid.item.quickCheck);
});

test('Mathematical notation rigor: zero ill-defined symbols, composite valuations, box shorthand, or malformed modular sets', () => {
  const notationRules: Array<[string, RegExp]> = [
    ['nonstandard \\mathbb{P}', /\\mathbb\{P\}/],
    ['composite-base valuation v_k', /\bv_\{?(?:4|6|8|9|10|12|14|15|16|18|20)\}?\(/],
    ['informal \\square shorthand', /\\square\b/],
    ['Unicode box shorthand □', /□/],
    ['mixed set membership & \\pmod', /\\\}\s*\\pmod\b/],
    ['\\pmod followed by relation', /\\pmod\{[^}]+\}\s*(?:=|\\neq\b|\\ne\b|\\in\b)/],
    ['multi-modulus \\pmod{a, b}', /\\pmod\{\s*\d+\s*,/],
    ['bare Iverson bracket', /\[(?:n\s*=\s*1|k\s*\\mid|p\^k\s*\\mid|\\gcd\([^)]+\)\s*=\s*1)\]/],
  ];

  const failures: string[] = [];

  const checkText = (loc: string, text: string | undefined) => {
    if (!text) return;
    for (const [label, re] of notationRules) {
      if (re.test(text)) {
        failures.push(`${loc}: ${label} -> "${text.slice(0, 120)}"`);
      }
    }
    const segs = splitMathSegments(text);
    for (const seg of segs) {
      if (seg.type !== 'text' && /(?<![\\a-zA-Z])gcd\(/.test(seg.content)) {
        failures.push(`${loc}: bare gcd( in math -> "${seg.content.slice(0, 120)}"`);
      }
    }
  };

  const checkMath = (loc: string, latex: string) => {
    for (const [label, re] of notationRules) {
      if (re.test(latex)) {
        failures.push(`${loc}: ${label} -> "${latex.slice(0, 120)}"`);
      }
    }
    if (/(?<![\\a-zA-Z])gcd\(/.test(latex)) {
      failures.push(`${loc}: bare gcd( in math -> "${latex.slice(0, 120)}"`);
    }
  };

  for (const item of ALL_PROOF_ITEMS) {
    const base = `ch${item.chapter}/${item.id}`;
    checkText(`${base}.title`, item.title);
    checkText(`${base}.statement`, item.statement);
    checkText(`${base}.keyIdea`, item.keyIdea);
    checkText(`${base}.whyItWorks`, item.whyItWorks);
    checkText(`${base}.takeaway`, item.takeaway);
    checkText(`${base}.pitfall`, item.pitfall);

    const allStepLists = [
      ...item.steps.map((s, idx) => ({ loc: `${base}.steps[${idx}]`, step: s })),
      ...(item.altSolutions || []).flatMap((alt, aIdx) =>
        alt.steps.map((s, sIdx) => ({ loc: `${base}.alt[${aIdx}].steps[${sIdx}]`, step: s }))
      ),
    ];

    for (const { loc, step } of allStepLists) {
      checkText(`${loc}.label`, step.label);
      checkText(`${loc}.note`, step.note);
      for (const latex of step.math || []) {
        checkMath(`${loc}.math`, latex);
      }
      for (const chip of step.chips || []) {
        checkText(`${loc}.chip`, chip.text);
      }
    }
  }

  for (const [key, aid] of Object.entries(LEARNING_AIDS)) {
    checkText(`aid:${key}.whyItWorks`, aid.whyItWorks);
    if (aid.toyExample) {
      checkText(`aid:${key}.toyExample.title`, aid.toyExample.title);
      checkText(`aid:${key}.toyExample.setup`, aid.toyExample.setup);
      checkText(`aid:${key}.toyExample.result`, aid.toyExample.result);
      for (const latex of aid.toyExample.math) {
        checkMath(`aid:${key}.toyExample.math`, latex);
      }
    }
    if (aid.quickCheck) {
      checkText(`aid:${key}.quickCheck.question`, aid.quickCheck.question);
      checkText(`aid:${key}.quickCheck.explanation`, aid.quickCheck.explanation);
      aid.quickCheck.options.forEach((opt, i) =>
        checkText(`aid:${key}.quickCheck.options[${i}]`, opt)
      );
    }
  }

  for (const card of CH12_FORMULA_CARDS) {
    for (const row of card.rows) {
      checkText(`ch12.formula.${card.num}.${row.concept}`, row.formula);
      checkText(`ch12.traps.${card.num}.${row.concept}`, row.traps);
    }
  }
  for (const tr of CH12_TRIGGER_SIGNALS) {
    checkText(`ch12.trigger.${tr.id}.signal`, tr.signal);
    checkText(`ch12.trigger.${tr.id}.firstStrike`, tr.firstStrike);
    checkText(`ch12.trigger.${tr.id}.secondStrike`, tr.secondStrike);
  }
  for (const row of CH12_ALL_PYQ_ROWS) {
    checkText(`ch12.pyq.${row.id}.keyIdea`, row.keyIdea);
  }

  assert.deepEqual(failures, []);
});


