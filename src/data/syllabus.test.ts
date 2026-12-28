import assert from 'node:assert/strict';
import test from 'node:test';
import katex from 'katex';
import { renderKatexHtml, splitMathSegments } from '../components/MathText';
import {
  auditChapterVoice,
  checkHintQuality,
  checkProseVoiceText,
  computeContentWordJaccard,
  findProseExclamations,
} from '../../scripts/proseVoiceCheck';
import {
  CHAPTER_METAS,
  LIVE_PROOF_ITEMS,
  findExactProofItem,
  findProofItemById,
  findProofItemByContentId,
  resolveProofItem,
} from './catalogIndex';
import { getContentId, parseContentId } from './contentIdentity';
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

interface ChapterInventorySpec {
  chapter: number;
  items: typeof CH01_ITEMS;
  total: number;
  bridges: number;
  theory: number;
  we: number;
  l1: number;
  l2: number;
  l3: number;
  pyqs: number;
  liveLinks: Array<[string, string]>;
  extraAidIds?: string[];
  altIds?: string[];
  sourceChecks?: Array<[number, string, string]>;
  crossChapter?: { query: string; fallbackCh: number; expectedCh: number };
}

const CHAPTER_SPECS: ChapterInventorySpec[] = [
  {
    chapter: 1,
    items: CH01_ITEMS,
    total: 53,
    bridges: 2,
    theory: 21,
    we: 7,
    l1: 6,
    l2: 12,
    l3: 5,
    pyqs: 10,
    liveLinks: [
      ['thm-1.10', 'euclid-tiling'],
      ['thm-1.12', 'linear-diophantine'],
      ['thm-1.13', 'frobenius-lanes'],
      ['thm-1.15', 'ideal-ruler'],
      ['we-1.26', 'lattice-triangle'],
      ['l2.4', 'carrom-billiard'],
      ['l2.9', 'reachability-cone'],
      ['l3.4', 'harmonic-2adic'],
    ],
    altIds: ['thm-1.7', 'thm-1.11'],
  },
  {
    chapter: 2,
    items: CH02_ITEMS,
    total: 52,
    bridges: 2,
    theory: 15,
    we: 8,
    l1: 5,
    l2: 17,
    l3: 5,
    pyqs: 15,
    liveLinks: [
      ['thm-2.9', 'euclid-primorial'],
      ['thm-2.13', 'sieve-venn'],
      ['we-2.21', 'divisor-involution'],
      ['l2.9', 'mod30-wheel'],
      ['l3.4', 'chebyshev-primorial'],
      ['l3.5', 'divisor-telescope'],
    ],
    altIds: ['thm-2.7', 'thm-2.9', 'we-2.19', 'we-2.21', 'we-2.22', 'l2.15'],
    sourceChecks: [
      [1, 'l2.1', 'CMI 2015 Part A Q3'],
      [2, 'l2.1', 'CMI 2010 Part A Q11'],
    ],
    crossChapter: { query: 'ch1/l3.4', fallbackCh: 2, expectedCh: 1 },
  },
  {
    chapter: 3,
    items: CH03_ITEMS,
    total: 51,
    bridges: 2,
    theory: 14,
    we: 9,
    l1: 5,
    l2: 16,
    l3: 5,
    pyqs: 15,
    liveLinks: [
      ['thm-3.8', 'mod13-cycle'],
      ['thm-3.9', 'digit-sum-carry'],
      ['we-3.22', 'pandigital-repunit'],
      ['l2.13', 'josephus-circle'],
      ['l2.15', 'repeating-block-power'],
      ['l3.4', 'balanced-ternary-scale'],
      ['l3.5', 'greedy-ap-base'],
    ],
    altIds: ['we-3.17', 'l2.7'],
    sourceChecks: [[3, 'l2.1', 'ISI UGB 2021, Q3']],
    crossChapter: { query: 'ch3/l2.7', fallbackCh: 1, expectedCh: 3 },
  },
  {
    chapter: 4,
    items: CH04_ITEMS,
    total: 49,
    bridges: 2,
    theory: 16,
    we: 7,
    l1: 6,
    l2: 13,
    l3: 5,
    pyqs: 11,
    extraAidIds: ['l3.3'],
    liveLinks: [
      ['thm-4.7', 'crt-grid'],
      ['lem-4.9', 'equal-sets-map'],
      ['thm-4.16', 'hensel-lifting'],
      ['l3.3', 'crt-lattice-block'],
    ],
    altIds: ['thm-4.7', 'l2.2', 'l2.10'],
    sourceChecks: [[4, 'l2.1', 'CMI 2021, Problem A2']],
    crossChapter: { query: 'ch4/l2.2', fallbackCh: 1, expectedCh: 4 },
  },
  {
    chapter: 5,
    items: CH05_ITEMS,
    total: 49,
    bridges: 2,
    theory: 20,
    we: 7,
    l1: 5,
    l2: 10,
    l3: 5,
    pyqs: 7,
    extraAidIds: ['we-5.18'],
    liveLinks: [
      ['thm-5.3', 'korselt-filter'],
      ['thm-5.4', 'wilson-wheel'],
      ['thm-5.13', 'lucas-sierpinski'],
      ['lem-5.15', 'euler-lasso'],
      ['we-5.18', 'euler-power-tower'],
    ],
    altIds: ['thm-5.1', 'thm-5.4', 'thm-5.5', 'thm-5.8', 'thm-5.9', 'thm-5.10', 'thm-5.13', 'we-5.21'],
    sourceChecks: [[5, 'l2.1', 'CMI 2010, A5']],
    crossChapter: { query: 'ch5/l2.2', fallbackCh: 1, expectedCh: 5 },
  },
  {
    chapter: 6,
    items: CH06_ITEMS,
    total: 48,
    bridges: 2,
    theory: 20,
    we: 7,
    l1: 5,
    l2: 9,
    l3: 5,
    pyqs: 6,
    liveLinks: [
      ['thm-6.9', 'divisor-tensor'],
      ['thm-6.10', 'totient-buckets'],
      ['thm-6.15', 'hasse-divisors'],
    ],
    altIds: ['thm-6.3', 'thm-6.10', 'l1.3'],
    sourceChecks: [
      [6, 'l2.1', 'ISI UGB 2022, Q5'],
      [6, 'l2.6', 'CMI 2020, A8'],
    ],
    crossChapter: { query: 'ch6/l3.2', fallbackCh: 1, expectedCh: 6 },
  },
  {
    chapter: 7,
    items: CH07_ITEMS,
    total: 41,
    bridges: 2,
    theory: 12,
    we: 9,
    l1: 5,
    l2: 8,
    l3: 5,
    pyqs: 6,
    extraAidIds: ['l2.1'],
    liveLinks: [
      ['thm-7.5', 'hermite-jumps'],
      ['thm-7.7', 'gauss-hyperbola'],
      ['thm-7.9', 'dirichlet-hyperbola'],
      ['thm-7.10', 'beatty-partition'],
      ['l2.1', 'offset-floor-descent'],
    ],
    altIds: ['thm-7.5', 'thm-7.7', 'thm-7.8', 'thm-7.10', 'we-7.15'],
    sourceChecks: [
      [7, 'l2.1', 'CMI 2017 B4'],
      [7, 'l2.6', 'ISI UGA 2024 Q2'],
    ],
    crossChapter: { query: 'ch7/l3.4', fallbackCh: 1, expectedCh: 7 },
  },
  {
    chapter: 8,
    items: CH08_ITEMS,
    total: 37,
    bridges: 2,
    theory: 12,
    we: 7,
    l1: 5,
    l2: 6,
    l3: 5,
    pyqs: 4,
    liveLinks: [
      ['lem-8.4', 'ultrametric-lock'],
      ['thm-8.5', 'legendre-kummer'],
      ['thm-8.6', 'kummer-carries'],
      ['thm-8.9', 'lte-tower'],
      ['thm-8.11', 'zsigmondy-birth'],
    ],
    altIds: ['thm-8.5', 'thm-8.9', 'we-8.15', 'we-8.18', 'we-8.19'],
    sourceChecks: [
      [8, 'l2.1', 'CMI 2014, A6'],
      [8, 'l2.4', 'ISI 2016 Sample UGA, Q85'],
    ],
    crossChapter: { query: 'ch8/l3.3', fallbackCh: 1, expectedCh: 8 },
  },
  {
    chapter: 9,
    items: CH09_ITEMS,
    total: 48,
    bridges: 2,
    theory: 23,
    we: 8,
    l1: 5,
    l2: 5,
    l3: 5,
    pyqs: 5,
    liveLinks: [
      ['thm-9.8', 'primitive-root-cycle'],
      ['thm-9.12', 'qr-mirror-symmetry'],
      ['lem-9.13', 'gauss-qr-lemma'],
      ['thm-9.15', 'eisenstein-qr'],
      ['lem-9.17', 'thue-pigeonhole'],
    ],
    altIds: ['thm-9.15', 'thm-9.18', 'we-9.21'],
    sourceChecks: [
      [9, 'l2.1', 'ISI UGB 2026, Q4'],
      [9, 'l2.5', 'ISI 2016 Sample UGA, Q75'],
    ],
    crossChapter: { query: 'ch9/l3.3', fallbackCh: 1, expectedCh: 9 },
  },
  {
    chapter: 10,
    items: CH10_ITEMS,
    total: 52,
    bridges: 2,
    theory: 24,
    we: 8,
    l1: 5,
    l2: 8,
    l3: 5,
    pyqs: 8,
    liveLinks: [
      ['thm-10.5', 'poly-div-orbit'],
      ['thm-10.11', 'finite-diff'],
      ['thm-10.15', 'eisenstein-newton'],
    ],
    altIds: ['thm-10.12'],
    sourceChecks: [
      [10, 'l2.1', 'ISI UGB 2019, Q7'],
      [10, 'l2.2', 'CMI 2014, B2'],
      [10, 'l2.8', 'ISI UGA 2022, Q6'],
    ],
    crossChapter: { query: 'ch10/l3.1', fallbackCh: 1, expectedCh: 10 },
  },
  {
    chapter: 11,
    items: CH11_ITEMS,
    total: 67,
    bridges: 2,
    theory: 19,
    we: 8,
    l1: 5,
    l2: 29,
    l3: 4,
    pyqs: 29,
    liveLinks: [
      ['thm-11.4', 'square-squeezing'],
      ['thm-11.9', 'fermat-descent'],
      ['thm-11.11', 'vieta-jumping'],
      ['thm-11.15', 'pell-hyperbola'],
    ],
    altIds: ['thm-11.7', 'thm-11.9', 'we-11.19'],
    sourceChecks: [
      [11, 'l2.1', 'CMI 2018, A5'],
      [11, 'l2.5', 'ISI UGB 2026, Q8'],
      [11, 'l2.15', 'ISI UGA 2021, Q22'],
      [11, 'l2.24', 'ISI UGA 2024, Q25'],
      [11, 'l2.29', 'ISI 2016 Sample UGB, Q24'],
      [11, 'l3.4', 'IMO 1986 / Titu Adv 6'],
    ],
    crossChapter: { query: 'ch11/l3.1', fallbackCh: 1, expectedCh: 11 },
  },
];

for (const spec of CHAPTER_SPECS) {
  const { chapter, items } = spec;
  test(
    `Chapter ${chapter} complete inventory: ${spec.total}/${spec.total} verified items (${spec.bridges} ${spec.bridges === 1 ? 'Bridge' : 'Bridges'} + ${spec.theory} Def/Thm/Lem + ${spec.we} WE + ${spec.l1} L1 + ${spec.l2} L2 + ${spec.l3} L3)`,
    async () => {
      assert.equal(items.length, spec.total);
      assert.equal(ALL_PROOF_ITEMS.filter((it) => it.chapter === chapter).length, spec.total);

      assert.equal(items.filter((it) => it.kind === 'Bridge').length, spec.bridges);
      assert.equal(
        items.filter((it) => it.kind === 'Def' || it.kind === 'Thm' || it.kind === 'Lem').length,
        spec.theory
      );
      assert.equal(items.filter((it) => it.kind === 'WE').length, spec.we);
      assert.equal(items.filter((it) => it.kind === 'L1').length, spec.l1);
      assert.equal(items.filter((it) => it.kind === 'L2').length, spec.l2);
      assert.equal(items.filter((it) => it.kind === 'L3').length, spec.l3);
      assert.equal(items.filter((it) => it.isPyq).length, spec.pyqs);

      assert.equal(new Set(items.map((it) => it.id)).size, spec.total);

      for (const item of items) {
        assert.equal(item.chapter, chapter);
        const isReaderExercise =
          item.steps.length === 1 &&
          item.steps[0].note.trim() === 'The proofs are left as an exercise to the reader.';
        assert.ok(
          isReaderExercise || (item.steps.length >= 3 && item.steps.length <= 6),
          `Expected 3-6 steps on ch${chapter}/${item.id}, got ${item.steps.length}`
        );
        for (const st of item.steps) {
          assert.ok(
            !/[$\\]|_\{|_[a-zA-Z0-9\u0370-\u03ff]/.test(st.label),
            `Raw LaTeX or underscore in step label on ch${chapter}/${item.id}: "${st.label}"`
          );
          assert.ok(st.note.trim().length >= 40, `Thin step note on ch${chapter}/${item.id}: "${st.label}"`);
        }
        if (item.mode === 'live') {
          const mod = await loadRenderer(item);
          assert.ok(mod, `Missing live ProofModule on ch${chapter}/${item.id}`);
          assert.equal(
            item.steps.length,
            mod.steps.length,
            `Split-mode step count mismatch on ch${chapter}/${item.id}: canvas=${mod.steps.length}, alg=${item.steps.length}`
          );
          for (const mst of mod.steps) {
            assert.ok(
              !/[$\\]|_\{|_[a-zA-Z0-9\u0370-\u03ff]/.test(mst.label),
              `Bad canvas step label on ${mod.id}: "${mst.label}"`
            );
          }
        }
        if (
          item.kind === 'Def' ||
          item.kind === 'Thm' ||
          item.kind === 'Lem' ||
          spec.extraAidIds?.includes(item.id)
        ) {
          const { item: resolved } = await loadProof(item);
          assert.ok(
            resolved.whyItWorks && resolved.toyExample && resolved.quickCheck,
            `Missing LEARNING_AIDS fields on ch${chapter}/${item.id}`
          );
        } else if (item.kind === 'Bridge') {
          const { item: resolved } = await loadProof(item);
          assert.ok(resolved.whyItWorks, `Missing whyItWorks on ch${chapter}/${item.id}`);
        }
        for (const alt of item.altSolutions || []) {
          assert.ok(alt.title && alt.title.trim().length > 0, `Missing altSolutions title on ch${chapter}/${item.id}`);
        }
        assert.equal(
          Object.prototype.hasOwnProperty.call(item, 'refs'),
          false,
          `Unexpected legacy refs field on ch${chapter}/${item.id}`
        );
        for (const rel of item.relations || []) {
          const parsedTarget = parseContentId(rel.target);
          assert.ok(
            parsedTarget &&
              parsedTarget.contentId === rel.target &&
              findProofItemByContentId(rel.target),
            `Broken typed relation "${rel.kind} -> ${rel.target}" on ch${chapter}/${item.id}`
          );
        }
      }

      for (const [itemId, liveModuleId] of spec.liveLinks) {
        const it = items.find((entry) => entry.id === itemId);
        assert.ok(it && it.mode === 'live' && it.liveModuleId === liveModuleId, `Missing LIVE link ch${chapter}/${itemId}`);
        assert.ok(await loadRenderer(it), `Failed loading renderer ${liveModuleId}`);
        assert.equal(resolveProofItem(chapter, liveModuleId)?.id, itemId);
      }

      for (const altId of spec.altIds || []) {
        const it = items.find((x) => x.id === altId);
        assert.ok(it?.altSolutions && it.altSolutions.length >= 1, `Missing altSolutions on ch${chapter}/${altId}`);
      }

      for (const [targetCh, targetId, expectedSource] of spec.sourceChecks || []) {
        assert.equal(findExactProofItem(targetCh, targetId)?.source, expectedSource);
      }

      if (spec.crossChapter) {
        assert.equal(
          findProofItemById(spec.crossChapter.query, spec.crossChapter.fallbackCh)?.chapter,
          spec.crossChapter.expectedCh
        );
        assert.equal(findProofItemById('l1.1', chapter)?.chapter, chapter);
      }
    }
  );
}

test('Chapter 12 Exam Command Center: 11/11 formula cards, 42/42 signals, 101 ISI + 26 CMI PYQs, 4-week/28-day sprint, zero broken links & strict KaTeX', () => {
  assert.equal(CH12_ITEMS.length, 5);
  assert.equal(CH12_FORMULA_CARDS.length, 11);
  assert.equal(CH12_TRIAGE_PROTOCOL.length, 4);
  assert.equal(CH12_TRIGGER_SIGNALS.length, 42);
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
    const primaryTarget = findExactProofItem(
      card.primaryTarget.chapter,
      card.primaryTarget.targetId
    );
    assert.ok(
      primaryTarget &&
        primaryTarget.chapter === card.primaryTarget.chapter &&
        primaryTarget.id === card.primaryTarget.targetId,
      `Broken primaryTarget on formula card ${card.num}: ${card.primaryTarget.chapter}/${card.primaryTarget.targetId}`
    );
    for (const row of card.rows) {
      validateMixedText(`card.${card.num}.${row.concept}.concept`, row.concept);
      validateMixedText(`card.${card.num}.${row.concept}.formula`, row.formula);
      validateMixedText(`card.${card.num}.${row.concept}.traps`, row.traps);
      for (const ref of row.refs) {
        const refTarget = findExactProofItem(ref.chapter, ref.targetId);
        assert.ok(
          refTarget && refTarget.chapter === ref.chapter && refTarget.id === ref.targetId,
          `Broken ref #ch${ref.chapter}/${ref.targetId} on card ${card.num} (${row.concept})`
        );
      }
    }
  }

  const signalIds = new Set<number>();
  for (const tr of CH12_TRIGGER_SIGNALS) {
    signalIds.add(tr.id);
    const triggerTarget = findExactProofItem(tr.chapter, tr.targetId);
    assert.ok(
      triggerTarget && triggerTarget.chapter === tr.chapter && triggerTarget.id === tr.targetId,
      `Broken targetId on signal #${tr.id}: #ch${tr.chapter}/${tr.targetId}`
    );
    for (const ref of tr.refs) {
      const triggerRefTarget = findExactProofItem(ref.chapter, ref.targetId);
      assert.ok(
        triggerRefTarget &&
          triggerRefTarget.chapter === ref.chapter &&
          triggerRefTarget.id === ref.targetId,
        `Broken ref on signal #${tr.id}: #ch${ref.chapter}/${ref.targetId}`
      );
    }
    validateMixedText(`signal.${tr.id}.signal`, tr.signal);
    validateMixedText(`signal.${tr.id}.firstStrike`, tr.firstStrike);
    validateMixedText(`signal.${tr.id}.secondStrike`, tr.secondStrike);
  }
  assert.equal(signalIds.size, 42);

  const pyqIds = new Set<string>();
  for (const row of CH12_ALL_PYQ_ROWS) {
    pyqIds.add(row.id);
    const pyqTarget = findExactProofItem(row.chapter, row.targetId);
    assert.ok(
      pyqTarget && pyqTarget.chapter === row.chapter && pyqTarget.id === row.targetId,
      `Broken PYQ link on ${row.id}: #ch${row.chapter}/${row.targetId}`
    );
    validateMixedText(`pyq.${row.id}.keyIdea`, row.keyIdea);
  }
  assert.equal(pyqIds.size, 127);

  for (const wk of CH12_SPRINT_WEEKS) {
    validateMixedText(`sprint.wk${wk.week}.focus`, wk.focus);
    for (const lt of wk.liveTargets) {
      const liveTarget = findExactProofItem(lt.chapter, lt.targetId);
      assert.ok(
        liveTarget && liveTarget.chapter === lt.chapter && liveTarget.id === lt.targetId,
        `Broken sprint live target #ch${lt.chapter}/${lt.targetId}`
      );
    }
  }
  for (const day of CH12_SPRINT_DAYS) {
    validateMixedText(`sprint.${day.days}.coreTheory`, day.coreTheory);
    for (const t of day.targets) {
      const dayTarget = findExactProofItem(t.chapter, t.targetId);
      assert.ok(
        dayTarget && dayTarget.chapter === t.chapter && dayTarget.id === t.targetId,
        `Broken sprint day target ${t.label} -> #ch${t.chapter}/${t.targetId}`
      );
    }
  }
});

test('Upgraded 12-chapter catalogIndex: 63 LIVE proofs, 22 Bridges, 552 items, zero stubs, dotted + legacy deep-link resolution', async () => {
  assert.equal(CHAPTER_METAS.length, 12);
  assert.equal(ALL_PROOF_ITEMS.length, 552);
  const allBridges = ALL_PROOF_ITEMS.filter((it) => it.kind === 'Bridge');
  assert.equal(allBridges.length, 22);
  for (const b of allBridges) {
    assert.ok(b.whyItWorks && b.whyItWorks.trim().length > 40, `Expected whyItWorks on ${b.id}`);
  }
  const liveModules = await Promise.all(LIVE_PROOF_ITEMS.map(loadRenderer));
  assert.equal(new Set(liveModules.map((proof) => proof?.id)).size, 63);
  assert.equal(LIVE_PROOF_ITEMS.length, 63);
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
    [4, 'thm-4.5', 'linear-congruence-wheel'],
    [5, 'lem-5.15', 'euler-lasso'],
    [6, 'thm-6.5', 'euclid-euler-perfect'],
    [6, 'thm-6.12', 'dirichlet-convolution'],
    [7, 'thm-7.9', 'dirichlet-hyperbola'],
    [7, 'thm-7.10', 'beatty-partition'],
    [8, 'thm-8.6', 'kummer-carries'],
    [8, 'thm-8.9', 'lte-tower'],
    [9, 'thm-9.8', 'primitive-root-cycle'],
    [9, 'lem-9.17', 'thue-pigeonhole'],
    [10, 'thm-10.5', 'poly-div-orbit'],
    [10, 'thm-10.10', 'lagrange-interpolation'],
    [10, 'thm-10.11', 'finite-diff'],
    [10, 'thm-10.15', 'eisenstein-newton'],
    [10, 'thm-10.23', 'poly-bezout-resultant'],
    [10, 'thm-10.25', 'kronecker-unit-disk'],
    [11, 'thm-11.4', 'square-squeezing'],
    [11, 'thm-11.9', 'fermat-descent'],
    [11, 'thm-11.15', 'pell-hyperbola'],
    [11, 'thm-11.20', 'farey-mediant-tree'],
  ];
  for (const [ch, itemId, modId] of upgradedTargets) {
    const it = findExactProofItem(ch, itemId);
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
  assert.equal(filterProofItems(ALL_PROOF_ITEMS, '', 'LIVE', atlasSearch).length, 63);
  const bridgeFiltered = filterProofItems(ALL_PROOF_ITEMS, '', 'Bridge', atlasSearch);
  assert.equal(bridgeFiltered.length, 22);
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
    if (item.hint) validateMixedText(`${item.id}.hint`, item.hint);
    validateMixedText(`${item.id}.keyIdea`, item.keyIdea);
    validateMixedText(`${item.id}.takeaway`, item.takeaway);
    if (item.whyItWorks) validateMixedText(`${item.id}.whyItWorks`, item.whyItWorks);
    if (item.pitfall) validateMixedText(`${item.id}.pitfall`, item.pitfall);

    const allStepLists = [item.steps, ...(item.altSolutions?.map((a) => a.steps) || [])];
    for (const stepList of allStepLists) {
      for (const st of stepList) {
        validateMixedText(`${item.id}.${st.label}.note`, st.note);
        const isReaderExerciseNote =
          stepList === item.steps &&
          stepList.length === 1 &&
          st.note.trim() === 'The proofs are left as an exercise to the reader.';
        if (item.chapter <= 11 && !isReaderExerciseNote) {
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
      ['hint', item.hint],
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

test('Pedagogical LEARNING_AIDS registry: valid keys, all 22 Bridges covered, strict KaTeX, valid quiz answers, and clean prose', async () => {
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
    const aid = LEARNING_AIDS[getContentId(b)];
    assert.ok(aid, `Missing LEARNING_AIDS entry for bridge ${b.chapter}/${b.id}`);
    assert.ok(aid.toyExample, `Missing toyExample for bridge ${b.chapter}/${b.id}`);
    assert.ok(aid.quickCheck, `Missing quickCheck for bridge ${b.chapter}/${b.id}`);
  }

  for (const [key, aid] of Object.entries(LEARNING_AIDS)) {
    const parsedKey = parseContentId(key);
    assert.ok(
      parsedKey && parsedKey.contentId === key,
      `LEARNING_AIDS key "${key}" is not a canonical normalized ContentId`
    );
    const resolved = findProofItemByContentId(key);
    assert.ok(
      resolved &&
        resolved.chapter === parsedKey.chapter &&
        resolved.id === parsedKey.localId,
      `LEARNING_AIDS key "${key}" does not match an exact catalog item`
    );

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
    checkText(`${base}.hint`, item.hint);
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

test('Automated non-AI prose-voice linter: unit edge cases and zero violations across Ch.1-12', async () => {
  // Factorials and mathematical terms are allowed
  assert.deepEqual(findProseExclamations('Trailing Zeros of 100! via Legendre'), []);
  assert.deepEqual(findProseExclamations('Prove (mn)! / [m! (n!)^m] is an integer.'), []);
  assert.deepEqual(findProseExclamations('Check $18! \\equiv -1 \\pmod{19}$ and $\\exists! x$.'), []);
  assert.deepEqual(checkProseVoiceText('magic-square', 'Every 3x3 magic square has magic sum 3e.'), []);

  // Prose exclamations, shouting caps, hype metaphors, AI templates, and mid-sentence bold are caught
  assert.ok(findProseExclamations('Reduce mod 7!').length > 0);
  assert.ok(findProseExclamations('Therefore $x = 0$!').length > 0);
  assert.ok(checkProseVoiceText('caps', 'This ALWAYS fails.').some((v) => v.rule.startsWith('shouting-caps')));
  assert.ok(checkProseVoiceText('hype', 'This silver bullet unlocks the problem.').some((v) => v.rule.startsWith('hype-word')));
  assert.ok(checkProseVoiceText('tmpl', 'Think of the modulus as a clock.').some((v) => v.rule.startsWith('ai-template')));
  assert.ok(checkProseVoiceText('bold', 'Notice **every** step works.').some((v) => v.rule === 'mid-sentence-bold'));
  assert.deepEqual(checkProseVoiceText('stmt', 'Let $n$ be **positive**.', { allowBold: true }), []);

  // Pedagogical hint quality & overlap guards
  assert.ok(checkHintQuality('h1', 'Too short').some((v) => v.rule === 'hint-too-short'));
  assert.ok(
    checkHintQuality('h2', 'Compute the discriminant modulo 8 to conclude Option (A) directly.').some(
      (v) => v.rule.startsWith('hint-spoiler')
    )
  );
  assert.ok(
    computeContentWordJaccard(
      'Gauss Lemma forces any monic factor of a monic integer polynomial to stay inside.',
      'Gauss Lemma forces any monic factor of a monic integer polynomial to stay inside.'
    ) === 1
  );
  assert.deepEqual(
    checkHintQuality(
      'h3',
      'Compare the fixed coefficients of $X^2$ and $X$ via Vieta sums to bound the sum of squares of the integer roots.',
      'Vieta fixes $e_1 = 0, e_2 = -1$, so $r_1^2 + r_2^2 + r_3^2 = 2$ forces $\\{-1, 0, 1\\}$ and $n = 0$.'
    ),
    []
  );

  // Entire 12-chapter curriculum, bridges, learning aids, and Ch.12 tables must pass cleanly
  const violations = await auditChapterVoice();
  assert.deepEqual(violations, []);
});


