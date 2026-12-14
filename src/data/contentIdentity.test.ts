import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { atlasSearch } from './atlasSearch';
import {
  ALL_PROOF_ITEMS,
  CATALOG_IDENTITY_INDEX,
  findExactProofItem,
  findProofItemByContentId,
  findProofItemById,
  resolveLegacyProofRef,
  resolveProofItem,
} from './catalogIndex';
import {
  buildContentIdentityIndex,
  compareContentIds,
  findContentItemByContentId,
  findExactContentItem,
  getContentId,
  isValidChapterNumber,
  isValidLocalId,
  normalizeContentId,
  parseContentId,
  resolveLegacyRef,
  resolveLegacyRefIndex,
  toContentId,
  type ContentAliasRef,
} from './contentIdentity';
import { LEARNING_AIDS } from './learningAids';
import { filterProofItems, formatHash, parseHash } from '../engine/math/routing';
import { toSafeItemKey } from '../lib/studyValidation';

test('contentIdentity stays dependency-free without importing chapter data, KaTeX, or Firebase', () => {
  const sourcePath = path.resolve(process.cwd(), 'src', 'data', 'contentIdentity.ts');
  const sourceText = fs.readFileSync(sourcePath, 'utf8');
  assert.equal(/^\s*import\b/m.test(sourceText), false);
  assert.equal(/\bimport\s*\(/.test(sourceText), false);
});

test('ContentId formatting, parsing, normalization, and numeric chapter ordering handle valid and malformed inputs', () => {
  assert.equal(toContentId(1, 'Thm-1.10'), '1/thm-1.10');
  assert.equal(getContentId({ chapter: 11, id: 'Thm-11.4' }), '11/thm-11.4');

  assert.deepEqual(parseContentId('1/thm-1.10'), {
    chapter: 1,
    localId: 'thm-1.10',
    contentId: '1/thm-1.10',
  });
  assert.equal(normalizeContentId('  12/NT-Roadmap-DAG  '), '12/nt-roadmap-dag');

  assert.equal(parseContentId('ch1/thm-1.10'), null);
  assert.equal(parseContentId('0/thm-1.10'), null);
  assert.equal(parseContentId('13/thm-1.10'), null);
  assert.equal(parseContentId('01/thm-1.10'), null);
  assert.equal(parseContentId('1/bad/id'), null);
  assert.equal(parseContentId('1/thm 1.10'), null);
  assert.equal(parseContentId(' 1/thm-1.10 '), null);
  assert.equal(normalizeContentId('ch1/thm-1.10'), null);

  assert.equal(isValidChapterNumber(1), true);
  assert.equal(isValidChapterNumber(12), true);
  assert.equal(isValidChapterNumber(0), false);
  assert.equal(isValidChapterNumber(13), false);
  assert.equal(isValidChapterNumber(1.5), false);

  assert.equal(isValidLocalId('thm-1.10'), true);
  assert.equal(isValidLocalId('l2.9'), true);
  assert.equal(isValidLocalId(' bad '), false);
  assert.equal(isValidLocalId('ch1/thm-1.10'), false);
  assert.equal(isValidLocalId(''), false);

  const sorted = ['10/thm-10.1', '2/thm-2.1', '1/thm-1.10', '1/lem-1.9'].sort(compareContentIds);
  assert.deepEqual(sorted, ['1/lem-1.9', '1/thm-1.10', '2/thm-2.1', '10/thm-10.1']);
});

test('strict authoring lookup rejects aliases, wrong chapters, and missing IDs while public navigation preserves fallback', () => {
  const euclidExact = findExactProofItem(1, 'thm-1.10');
  assert.ok(euclidExact);
  assert.equal(getContentId(euclidExact), '1/thm-1.10');
  assert.equal(findProofItemByContentId('1/thm-1.10')?.id, 'thm-1.10');
  assert.equal(findProofItemByContentId('12/nt-roadmap-dag')?.id, 'nt-roadmap-dag');

  assert.equal(findExactProofItem(1, 'euclid-tiling'), null);
  assert.equal(findExactProofItem(8, 'legendre-kummer'), null);
  assert.equal(findExactProofItem(2, 'thm-1.10'), null);
  assert.equal(findExactProofItem(1, 'deliberately-nonexistent-id'), null);
  assert.equal(findExactProofItem(0, 'thm-1.10'), null);
  assert.equal(findExactProofItem(13, 'thm-1.10'), null);
  assert.equal(findProofItemByContentId('ch1/thm-1.10'), null);
  assert.equal(findProofItemByContentId('1/euclid-tiling'), null);
  assert.equal(findProofItemByContentId('2/thm-1.10'), null);

  const aliasNav = resolveProofItem(1, 'euclid-tiling');
  assert.ok(aliasNav);
  assert.equal(getContentId(aliasNav), '1/thm-1.10');

  const fallbackNav = resolveProofItem(1, 'deliberately-nonexistent-id');
  assert.ok(fallbackNav);
  assert.equal(getContentId(fallbackNav), '1/thm-1.10');
});

test('legacy ref resolution prefers same chapter, falls back only when unique, supports chN/id aliases, and never guesses ambiguous IDs', () => {
  const sameChapter = resolveLegacyProofRef('l2.9', 2);
  assert.equal(sameChapter.status, 'resolved');
  assert.equal(sameChapter.contentId, '2/l2.9');
  assert.equal(sameChapter.resolutionKind, 'same-chapter-canonical');
  assert.equal(findProofItemById('l2.9', 1)?.chapter, 1);
  assert.equal(findProofItemById('l2.9', 2)?.chapter, 2);
  assert.equal(findProofItemById('l2.9', 3)?.chapter, 3);

  const sameChapterAlias = resolveLegacyProofRef('euclid-tiling', 1);
  assert.equal(sameChapterAlias.status, 'resolved');
  assert.equal(sameChapterAlias.contentId, '1/thm-1.10');
  assert.equal(sameChapterAlias.resolutionKind, 'same-chapter-alias');

  const uniqueCrossChapter = resolveLegacyProofRef('thm-1.10', 4);
  assert.equal(uniqueCrossChapter.status, 'resolved');
  assert.equal(uniqueCrossChapter.contentId, '1/thm-1.10');
  assert.equal(uniqueCrossChapter.resolutionKind, 'bare-global-canonical');

  const uniqueCrossChapterAlias = resolveLegacyProofRef('euclid-tiling', 4);
  assert.equal(uniqueCrossChapterAlias.status, 'resolved');
  assert.equal(uniqueCrossChapterAlias.contentId, '1/thm-1.10');
  assert.equal(uniqueCrossChapterAlias.resolutionKind, 'bare-global-alias');

  const legacyQualifiedAlias = resolveLegacyProofRef('ch8/legendre-kummer', 3);
  assert.equal(legacyQualifiedAlias.status, 'resolved');
  assert.equal(legacyQualifiedAlias.contentId, '8/thm-8.5');
  assert.equal(legacyQualifiedAlias.resolutionKind, 'qualified-alias');
  assert.equal(findProofItemById('ch8/legendre-kummer', 3)?.id, 'thm-8.5');

  const canonicalQualified = resolveLegacyProofRef('1/thm-1.10', 9);
  assert.equal(canonicalQualified.status, 'resolved');
  assert.equal(canonicalQualified.contentId, '1/thm-1.10');
  assert.equal(canonicalQualified.resolutionKind, 'qualified-canonical');

  const wrongChapter = resolveLegacyProofRef('ch2/thm-1.10', 1);
  assert.equal(wrongChapter.status, 'unresolved');
  assert.equal(wrongChapter.reason, 'wrong-chapter');
  assert.deepEqual(wrongChapter.existingIds, ['1/thm-1.10']);
  assert.equal(findProofItemById('ch2/thm-1.10', 1), null);

  const ambiguousNoPreferred = resolveLegacyProofRef('l2.9');
  assert.equal(ambiguousNoPreferred.status, 'ambiguous');
  assert.ok(ambiguousNoPreferred.candidateIds.includes('1/l2.9'));
  assert.ok(ambiguousNoPreferred.candidateIds.includes('2/l2.9'));
  assert.ok(ambiguousNoPreferred.candidateIds.includes('3/l2.9'));
  assert.equal(findProofItemById('l2.9'), null);

  const ambiguousFromCh12 = resolveLegacyProofRef('l2.9', 12);
  assert.equal(ambiguousFromCh12.status, 'ambiguous');
  assert.equal(findProofItemById('l2.9', 12), null);
  assert.equal(resolveLegacyRefIndex(CATALOG_IDENTITY_INDEX, 'l2.9', 12), -1);
});

test('custom ContentIdentityIndex resolves strictly against supplied items and flags duplicate aliases', () => {
  const customItems: ContentAliasRef[] = [
    { chapter: 1, id: 'alpha', liveModuleId: 'shared-alias' },
    { chapter: 2, id: 'beta', liveModuleId: 'shared-alias' },
    { chapter: 2, id: 'gamma', liveModuleId: 'unique-alias' },
  ];
  const customIndex = buildContentIdentityIndex(customItems);

  assert.equal(findExactContentItem(customIndex, 1, 'thm-1.10'), null);
  assert.equal(findContentItemByContentId(customIndex, '1/alpha')?.id, 'alpha');
  assert.equal(findExactContentItem(customIndex, 2, 'unique-alias'), null);

  const uniqueAliasRes = resolveLegacyRef(customIndex, 'unique-alias', 1);
  assert.equal(uniqueAliasRes.status, 'resolved');
  assert.equal(uniqueAliasRes.contentId, '2/gamma');
  assert.equal(resolveLegacyRefIndex(customIndex, 'unique-alias', 1), 2);

  const ambiguousAliasRes = resolveLegacyRef(customIndex, 'shared-alias', 3);
  assert.equal(ambiguousAliasRes.status, 'ambiguous');
  assert.deepEqual(ambiguousAliasRes.candidateIds, ['1/alpha', '2/beta']);
  assert.equal(resolveLegacyRefIndex(customIndex, 'shared-alias', 3), -1);
});

test('Atlas accepts exact content IDs and public hashes, preserving tag filters and fraction searches', () => {
  const search = (query: string) => filterProofItems(ALL_PROOF_ITEMS, query, 'All', atlasSearch);
  for (const item of ALL_PROOF_ITEMS) {
    const key = getContentId(item);
    const hash = formatHash(item.chapter, item.liveModuleId ?? item.id, 2, 'split', 1);
    assert.deepEqual(search(key), [item], key);
    assert.deepEqual(search(hash), [item], hash);
  }

  assert.deepEqual(search('ch2/l2.9').map(getContentId), ['2/l2.9']);
  assert.deepEqual(search('#ch2/euclid-tiling'), []);
  assert.deepEqual(filterProofItems(ALL_PROOF_ITEMS, '1/thm-1.10', 'Algebraic', atlasSearch), []);
  const singleItem = [ALL_PROOF_ITEMS[0]];
  const formulas = { [getContentId(singleItem[0])]: '1/2 and 1/n' };
  assert.deepEqual(filterProofItems(singleItem, '1/2', 'All', formulas), singleItem);
  assert.deepEqual(filterProofItems(singleItem, '1/n', 'All', formulas), singleItem);
});

test('public hashes, storage keys, learning-aid keys, and search keys stay aligned with ContentId', () => {
  const formatted = formatHash(1, 'thm-1.10', 2, 'split', 1);
  assert.equal(formatted, '#ch1/thm-1.10@2?view=split&solution=1');
  assert.deepEqual(parseHash(formatted), {
    chapter: 1,
    id: 'thm-1.10',
    step: 2,
    view: 'split',
    solution: 1,
  });
  assert.equal(toSafeItemKey(1, 'thm-1.10'), 'ch1_thm-1_10');
  assert.equal(toSafeItemKey(1, 'l2.9'), 'ch1_l2_9');
  assert.equal(toSafeItemKey(2, 'l2.9'), 'ch2_l2_9');

  assert.equal(Object.keys(atlasSearch).length, ALL_PROOF_ITEMS.length);
  for (const item of ALL_PROOF_ITEMS) {
    const contentId = getContentId(item);
    assert.equal(Object.prototype.hasOwnProperty.call(atlasSearch, contentId), true);
    for (const query of [item.id, item.liveModuleId]) {
      if (!query) continue;
      const results = filterProofItems(ALL_PROOF_ITEMS, query, 'All', atlasSearch);
      assert.ok(results.includes(item), `Atlas lookup for "${query}" missed ${contentId}`);
    }
  }

  for (const aidKey of Object.keys(LEARNING_AIDS)) {
    const parsed = parseContentId(aidKey);
    assert.ok(parsed && parsed.contentId === aidKey);
    const matched = findProofItemByContentId(aidKey);
    assert.ok(matched && getContentId(matched) === aidKey);
  }
});
