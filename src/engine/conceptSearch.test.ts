import assert from 'node:assert/strict';
import test from 'node:test';
import { atlasEntries } from '../data/atlasEntries';
import { atlasSearch } from '../data/atlasSearch';
import { CH12_TRIGGER_SIGNALS } from '../data/ch12_triggers';
import { getContentId, isValidChapterNumber } from '../data/contentIdentity';
import { pyqMeta } from '../data/pyqMeta';
import {
  CONCEPT_TAXONOMY,
  detectMatchingConcepts,
  matchesTriggerByConcept,
  normalizeConceptText,
  searchCatalogByConcept,
} from './conceptSearch';

test('normalizeConceptText normalizes diacritics, math Greek symbols, and v_p notation', () => {
  assert.equal(normalizeConceptText('Bézout'), 'bezout');
  assert.equal(normalizeConceptText('Möbius μ(n)'), 'mobius mu mobius (n)');
  assert.match(normalizeConceptText('Euler φ(n)'), /phi totient/);
  assert.match(normalizeConceptText('v_p(x^n - y^n)'), /vp valuation/);
});

test('detectMatchingConcepts resolves exam abbreviations and theorem aliases', () => {
  assert.equal(detectMatchingConcepts('lte')[0]?.id, 'lte-zsigmondy');
  assert.equal(detectMatchingConcepts('CRT')[0]?.id, 'crt-congruence');
  assert.equal(detectMatchingConcepts('Vieta jumping')[0]?.id, 'vieta-jumping');
  assert.equal(detectMatchingConcepts('quadratic reciprocity')[0]?.id, 'quadratic-reciprocity');
  assert.equal(detectMatchingConcepts('two squares')[0]?.id, 'two-squares');
});

test('searchCatalogByConcept surfaces LTE, CRT, and Bezout foundations and exam triggers cleanly', () => {
  const lteRes = searchCatalogByConcept({
    items: atlasEntries,
    query: 'lte',
    filterTag: 'All',
    searchText: atlasSearch,
    triggerRows: CH12_TRIGGER_SIGNALS,
    pyqRows: pyqMeta,
  });
  assert.ok(lteRes.matchedConcepts.some((c) => c.id === 'lte-zsigmondy'));
  assert.ok(lteRes.hits.some((h) => h.contentId === '8/thm-8.9'));
  assert.ok(lteRes.hits.slice(0, 5).some((h) => h.item.chapter === 8));
  assert.ok(lteRes.matchedTriggers.length >= 1);

  const crtRes = searchCatalogByConcept({
    items: atlasEntries,
    query: 'crt',
    filterTag: 'All',
    searchText: atlasSearch,
    triggerRows: CH12_TRIGGER_SIGNALS,
    pyqRows: pyqMeta,
  });
  assert.ok(crtRes.hits.slice(0, 5).some((h) => h.contentId === '4/thm-4.7'));

  const bezoutRes = searchCatalogByConcept({
    items: atlasEntries,
    query: 'Bézout',
    filterTag: 'LIVE',
    searchText: atlasSearch,
    triggerRows: CH12_TRIGGER_SIGNALS,
    pyqRows: pyqMeta,
  });
  assert.ok(bezoutRes.hits.length >= 1);
  assert.ok(bezoutRes.hits.every((h) => h.item.mode === 'live'));
});

test('searchCatalogByConcept supports browsing by selectedConceptId chip and preserves exact hashes & empty queries', () => {
  const baseline = searchCatalogByConcept({
    items: atlasEntries,
    query: '',
    filterTag: 'All',
    searchText: atlasSearch,
  });
  assert.equal(baseline.hits.length, atlasEntries.length);
  assert.equal(baseline.usedConceptExpansion, false);

  const byChip = searchCatalogByConcept({
    items: atlasEntries,
    query: '',
    filterTag: 'PYQ',
    searchText: atlasSearch,
    selectedConceptId: 'vieta-jumping',
    triggerRows: CH12_TRIGGER_SIGNALS,
    pyqRows: pyqMeta,
  });
  assert.ok(byChip.hits.length >= 1);
  assert.ok(byChip.hits.every((h) => h.item.isPyq));
  assert.ok(byChip.hits.some((h) => h.item.chapter === 11));

  const exactHash = searchCatalogByConcept({
    items: atlasEntries,
    query: '#ch1/thm-1.10',
    filterTag: 'All',
    searchText: atlasSearch,
  });
  assert.equal(exactHash.hits.length, 1);
  assert.equal(exactHash.hits[0].contentId, '1/thm-1.10');

  const trigMatch = CH12_TRIGGER_SIGNALS.filter((tr) =>
    matchesTriggerByConcept(tr, 'chinese remainder')
  );
  assert.ok(trigMatch.length >= 1);
  assert.ok(CONCEPT_TAXONOMY.length >= 18);
});

test('CONCEPT_TAXONOMY entries use unique trimmed ids, valid chapters, and canonical in-chapter starterIds', () => {
  const catalogById = new Map(atlasEntries.map((item) => [getContentId(item), item]));
  const seenIds = new Set<string>();

  for (const concept of CONCEPT_TAXONOMY) {
    assert.ok(concept.id.length > 0, 'Expected non-empty concept id');
    assert.equal(concept.id, concept.id.trim(), `Expected trimmed id for "${concept.id}"`);
    assert.equal(seenIds.has(concept.id), false, `Duplicate concept id "${concept.id}"`);
    seenIds.add(concept.id);

    assert.ok(concept.chapters.length > 0, `Expected non-empty chapters for "${concept.id}"`);
    for (const chapter of concept.chapters) {
      assert.equal(
        isValidChapterNumber(chapter),
        true,
        `Invalid chapter ${String(chapter)} on concept "${concept.id}"`
      );
    }

    assert.ok(concept.starterIds.length > 0, `Expected non-empty starterIds for "${concept.id}"`);
    const seenStarters = new Set<string>();
    for (const starterId of concept.starterIds) {
      assert.equal(
        seenStarters.has(starterId),
        false,
        `Duplicate starterId "${starterId}" on concept "${concept.id}"`
      );
      seenStarters.add(starterId);

      const entry = catalogById.get(starterId);
      assert.ok(entry, `Missing atlas entry "${starterId}" referenced by concept "${concept.id}"`);
      assert.equal(
        getContentId(entry),
        starterId,
        `Non-canonical starterId "${starterId}" on concept "${concept.id}"`
      );
      assert.equal(
        concept.chapters.includes(entry.chapter),
        true,
        `starterId "${starterId}" (chapter ${entry.chapter}) outside concept "${concept.id}" chapters [${concept.chapters.join(', ')}]`
      );
    }
  }
});

test('repaired concept searches and chip selections surface every repaired starter item', () => {
  const cases: ReadonlyArray<{
    conceptId: string;
    query: string;
    expectedStarterIds: readonly string[];
  }> = [
    {
      conceptId: 'frobenius-coin',
      query: 'frobenius',
      expectedStarterIds: ['1/we-1.26'],
    },
    {
      conceptId: 'crt-congruence',
      query: 'crt',
      expectedStarterIds: ['4/thm-4.8', '4/thm-4.16'],
    },
    {
      conceptId: 'fermat-euler',
      query: 'euler theorem',
      expectedStarterIds: ['5/thm-5.1', '5/thm-5.3', '5/thm-5.10', '5/thm-5.17'],
    },
    {
      conceptId: 'mobius-dirichlet',
      query: 'dirichlet convolution',
      expectedStarterIds: ['6/def-6.11'],
    },
    {
      conceptId: 'quadratic-reciprocity',
      query: 'quadratic reciprocity',
      expectedStarterIds: ['9/lem-9.13', '9/lem-9.17'],
    },
    {
      conceptId: 'olympiad-constructions',
      query: 'dirichlet',
      expectedStarterIds: ['2/thm-2.17', '9/thm-9.24'],
    },
    {
      conceptId: 'continued-fractions-farey',
      query: 'farey',
      expectedStarterIds: ['11/thm-11.19', '11/thm-11.20'],
    },
    {
      conceptId: 'algebraic-integers-kronecker',
      query: 'kronecker',
      expectedStarterIds: ['10/thm-10.19', '10/thm-10.23', '10/thm-10.24', '10/thm-10.25'],
    },
    {
      conceptId: 'primality-special-numbers',
      query: 'miller rabin',
      expectedStarterIds: ['5/thm-5.19', '5/thm-5.20', '6/thm-6.19', '6/thm-6.20'],
    },
  ];

  for (const testCase of cases) {
    const queryRes = searchCatalogByConcept({
      items: atlasEntries,
      query: testCase.query,
      filterTag: 'All',
      searchText: atlasSearch,
      triggerRows: CH12_TRIGGER_SIGNALS,
      pyqRows: pyqMeta,
    });
    assert.ok(
      queryRes.matchedConcepts.some((c) => c.id === testCase.conceptId),
      `Expected query "${testCase.query}" to match concept "${testCase.conceptId}"`
    );
    const queryHitIds = new Set(queryRes.hits.map((h) => h.contentId));
    for (const starterId of testCase.expectedStarterIds) {
      assert.ok(
        queryHitIds.has(starterId as `${number}/${string}`),
        `Expected query "${testCase.query}" to surface starter "${starterId}"`
      );
    }

    const chipRes = searchCatalogByConcept({
      items: atlasEntries,
      query: '',
      filterTag: 'All',
      searchText: atlasSearch,
      selectedConceptId: testCase.conceptId,
      triggerRows: CH12_TRIGGER_SIGNALS,
      pyqRows: pyqMeta,
    });
    const chipHitIds = new Set(chipRes.hits.map((h) => h.contentId));
    for (const starterId of testCase.expectedStarterIds) {
      assert.ok(
        chipHitIds.has(starterId as `${number}/${string}`),
        `Expected concept chip "${testCase.conceptId}" to surface starter "${starterId}"`
      );
    }
  }
});
