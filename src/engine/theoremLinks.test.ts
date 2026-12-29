import assert from 'node:assert/strict';
import test from 'node:test';
import { ALL_PROOF_ITEMS } from '../data/chapterSources';
import {
  getTheoremItemKey,
  resolveNumberedReference,
  tokenizeTheoremLinks,
} from './theoremLinks';

test('resolveNumberedReference resolves Theorems, Lemmas, Definitions, Worked Examples, and Bridges', () => {
  assert.equal(resolveNumberedReference('Theorem', '5.1')?.id, 'thm-5.1');
  assert.equal(resolveNumberedReference('Theorem', '1.2a')?.id, 'thm-1.2a');
  assert.equal(resolveNumberedReference('Thm', '1.2b')?.id, 'thm-1.2b');
  assert.equal(resolveNumberedReference('Thm.', '9.15')?.id, 'thm-9.15');
  assert.equal(resolveNumberedReference('Lemma', '2.6')?.id, 'lem-2.6');
  assert.equal(resolveNumberedReference('Lem', '4.9')?.id, 'lem-4.9');
  assert.equal(resolveNumberedReference('Definition', '9.1')?.id, 'def-9.1');
  assert.equal(resolveNumberedReference('Def.', '1.1')?.id, 'def-1.1');
  assert.equal(resolveNumberedReference('Worked Example', '1.26')?.id, 'we-1.26');
  assert.equal(resolveNumberedReference('WE', '9.21')?.id, 'we-9.21');
  assert.equal(resolveNumberedReference('Bridge', '1.1')?.id, 'bridge-1.1');
  // Prefix fallback if someone writes Theorem 2.6 when catalog stores lem-2.6
  assert.equal(resolveNumberedReference('Theorem', '2.6')?.id, 'lem-2.6');
  // Unknown numbers (both valid chapter and out-of-range chapter) return undefined
  assert.equal(resolveNumberedReference('Theorem', '2.99'), undefined);
  assert.equal(resolveNumberedReference('Theorem', '99.9'), undefined);
});

test('tokenizeTheoremLinks links alphanumeric IDs accurately and ignores external textbook numbers', () => {
  const input =
    'Apply Thm 1.2a and Thm 1.2b (not Burton Thm 2.4, Burton Thm 14.5, MONT Lem 7.4.1, or MONT §8.7 Thm 8.7.1).';
  const segs = tokenizeTheoremLinks(input);
  assert.equal(segs.map((s) => s.text).join(''), input);
  const links = segs.filter((s) => s.type === 'link');
  assert.deepEqual(
    links.map((l) => [l.text, `${l.item.chapter}/${l.item.id}`]),
    [
      ['Thm 1.2a', '1/thm-1.2a'],
      ['Thm 1.2b', '1/thm-1.2b'],
    ]
  );
});

test('numbered links preserve every exact prefix and never guess among shared numbers', () => {
  for (const item of ALL_PROOF_ITEMS) {
    const numbered = /^(thm|lem|def|we|bridge)-(\d+\.\d+)$/.exec(item.id);
    if (!numbered) continue;
    const target = resolveNumberedReference(numbered[1], numbered[2]);
    assert.ok(target, item.id);
    assert.equal(getTheoremItemKey(target), getTheoremItemKey(item));
  }
  assert.equal(resolveNumberedReference('Lemma', '1.20'), undefined);
  assert.equal(resolveNumberedReference('Theorem', '1.1'), undefined);
  assert.deepEqual(tokenizeTheoremLinks('Lemma 1.20'), [{ type: 'text', text: 'Lemma 1.20' }]);
});

test('tokenizeTheoremLinks parses single and compound numbered references losslessly', () => {
  const input = 'Combine Theorems 1.7 and 1.8 with Lemma 2.6, Thm. 4.7, and WE 1.26.';
  const segs = tokenizeTheoremLinks(input);
  assert.equal(segs.map((s) => s.text).join(''), input);

  const links = segs.filter((s) => s.type === 'link');
  assert.deepEqual(
    links.map((l) => [l.text, `${l.item.chapter}/${l.item.id}`]),
    [
      ['Theorems 1.7', '1/thm-1.7'],
      ['1.8', '1/thm-1.8'],
      ['Lemma 2.6', '2/lem-2.6'],
      ['Thm. 4.7', '4/thm-4.7'],
      ['WE 1.26', '1/we-1.26'],
    ]
  );
});

test('tokenizeTheoremLinks matches named theorems, acronyms, curly apostrophes, and chapter-aware disambiguation', () => {
  const s1 =
    "Apply Fermat's Little Theorem, CRT, Bézout’s Identity, Hensel’s Lemma, and LTE.";
  const links1 = tokenizeTheoremLinks(s1).filter((s) => s.type === 'link');
  assert.deepEqual(
    links1.map((l) => [l.text, `${l.item.chapter}/${l.item.id}`]),
    [
      ["Fermat's Little Theorem", '5/thm-5.1'],
      ['CRT', '4/thm-4.7'],
      ['Bézout’s Identity', '1/thm-1.7'],
      ['Hensel’s Lemma', '4/thm-4.16'],
      ['LTE', '8/thm-8.9'],
    ]
  );

  // Lowercase acronyms should NOT match
  assert.equal(
    tokenizeTheoremLinks('Use flt or crt in prose only when capitalized.').filter(
      (s) => s.type === 'link'
    ).length,
    0
  );

  // Context-aware disambiguation: Gauss's Lemma in Ch.9 vs Ch.10
  const gCh9 = tokenizeTheoremLinks("By Gauss's Lemma, count negative residues.", {
    currentChapter: 9,
  }).find((s) => s.type === 'link');
  const gCh10 = tokenizeTheoremLinks("By Gauss's Lemma, primitive products stay primitive.", {
    currentChapter: 10,
  }).find((s) => s.type === 'link');
  assert.equal(gCh9 && getTheoremItemKey(gCh9.item), '9/lem-9.13');
  assert.equal(gCh10 && getTheoremItemKey(gCh10.item), '10/lem-10.14');
});

test('tokenizeTheoremLinks suppresses self-links for the currently open item', () => {
  const text = "Theorem 5.1 (Fermat's Little Theorem) implies Theorem 5.10.";
  const links = tokenizeTheoremLinks(text, {
    currentItemKey: '5/thm-5.1',
    currentChapter: 5,
  }).filter((s) => s.type === 'link');

  assert.deepEqual(
    links.map((l) => [l.text, `${l.item.chapter}/${l.item.id}`]),
    [['Theorem 5.10', '5/thm-5.10']]
  );
});

test('tokenizeTheoremLinks is 100% lossless across every text field in the 531-item curriculum', () => {
  let totalLinks = 0;
  for (const item of ALL_PROOF_ITEMS) {
    const opts = {
      currentItemKey: getTheoremItemKey(item),
      currentChapter: item.chapter,
    };
    const texts = [
      item.statement,
      item.hint ?? '',
      item.keyIdea,
      item.whyItWorks ?? '',
      item.takeaway,
      item.pitfall ?? '',
      ...item.steps.map((s) => s.note),
    ];
    for (const t of texts) {
      const segs = tokenizeTheoremLinks(t, opts);
      assert.equal(segs.map((s) => s.text).join(''), t, `Lossy tokenization on ${item.id}`);
      for (const s of segs) {
        if (s.type === 'link') {
          totalLinks++;
          assert.notEqual(
            getTheoremItemKey(s.item),
            opts.currentItemKey,
            `Unexpected self-link on ${item.id}`
          );
        }
      }
    }
  }
  assert.ok(totalLinks >= 900, `Expected >= 900 clickable theorem links, found ${totalLinks}`);
});
