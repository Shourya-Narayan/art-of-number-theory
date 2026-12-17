import assert from 'node:assert/strict';
import test from 'node:test';
import { ALL_PROOF_ITEMS, ITEMS_BY_CHAPTER } from '../data/catalogIndex';
import { getContentId } from '../data/contentIdentity';
import {
  CHAPTER_STUDY_ARCS,
  getChapterStudyGuidance,
  getOrderedCatalogItems,
  getOrderedChapterItems,
  groupChapterStudyArcs,
} from './studyArcs';

test('CHAPTER_STUDY_ARCS covers every core item in Chapters 1-11 exactly once with zero unknown IDs', () => {
  for (let ch = 1; ch <= 11; ch++) {
    const chItems = ITEMS_BY_CHAPTER[ch] || [];
    const validIds = new Set(chItems.map((it) => it.id));
    const seen = new Set<string>();
    const defs = CHAPTER_STUDY_ARCS[ch];
    assert.ok(defs && defs.length >= 3, `Chapter ${ch} should define at least 3 Study Arcs`);

    for (const def of defs) {
      assert.ok(def.title.length > 0 && def.subtitle.length > 0);
      assert.ok(def.itemIds.length > 0, `Arc ${def.id} must not be empty`);
      for (const id of def.itemIds) {
        assert.ok(validIds.has(id), `Unknown itemId ${id} in Chapter ${ch} arc ${def.id}`);
        assert.ok(!seen.has(id), `Duplicate itemId ${id} in Chapter ${ch}`);
        seen.add(id);
      }
    }

    const groups = groupChapterStudyArcs(ch, chItems);
    assert.ok(
      groups.every((g) => !g.id.endsWith('-additional')),
      `Chapter ${ch} should explicitly place every non-L2/L3 item in a Study Arc`
    );

    const flat = groups.flatMap((g) => g.items);
    assert.equal(flat.length, chItems.length, `Chapter ${ch} grouped item count mismatch`);
    assert.equal(
      new Set(flat.map((it) => it.id)).size,
      chItems.length,
      `Chapter ${ch} grouped items must be unique`
    );
  }
});

test('both Study Arcs and Book Order have zero intra-chapter forward-pointing requires edges', () => {
  for (const mode of ['arcs', 'book'] as const) {
    for (let ch = 1; ch <= 11; ch++) {
      const ordered = getOrderedChapterItems(ch, ITEMS_BY_CHAPTER[ch] || [], mode);
      const indexByContentId = new Map<string, number>();
      ordered.forEach((it, idx) => indexByContentId.set(getContentId(it), idx));

      for (const it of ordered) {
        const cid = getContentId(it);
        const idx = indexByContentId.get(cid)!;
        for (const rel of it.relations || []) {
          if (rel.kind !== 'requires') continue;
          const reqIdx = indexByContentId.get(rel.target);
          if (reqIdx !== undefined) {
            assert.ok(
              reqIdx < idx,
              `Forward requires in Ch.${ch} (${mode}): ${cid} (pos ${idx}) requires ${rel.target} (pos ${reqIdx})`
            );
          }
        }
      }
    }
  }
});

test('targeted theory reordering places sibling theorems together in Book Order and Study Arcs', () => {
  const expectBefore = (ch: number, earlierId: string, laterId: string) => {
    for (const mode of ['book', 'arcs'] as const) {
      const ids = getOrderedChapterItems(ch, ITEMS_BY_CHAPTER[ch] || [], mode).map((i) => i.id);
      const a = ids.indexOf(earlierId);
      const b = ids.indexOf(laterId);
      assert.ok(a >= 0 && b >= 0 && a < b, `Ch.${ch} (${mode}): expected ${earlierId} before ${laterId}`);
    }
  };

  expectBefore(5, 'thm-5.3', 'thm-5.20');
  expectBefore(5, 'thm-5.20', 'thm-5.4');
  expectBefore(5, 'thm-5.5', 'thm-5.18');
  expectBefore(5, 'thm-5.18', 'def-5.6');

  expectBefore(6, 'thm-6.5', 'thm-6.19');
  expectBefore(6, 'thm-6.19', 'lem-6.6');
  expectBefore(6, 'thm-6.7', 'thm-6.20');
  expectBefore(6, 'thm-6.20', 'def-6.8');

  expectBefore(9, 'def-9.10', 'thm-9.22');
  expectBefore(9, 'thm-9.22', 'def-9.11');
  expectBefore(9, 'thm-9.15', 'thm-9.20');
  expectBefore(9, 'thm-9.23', 'thm-9.16');

  expectBefore(10, 'thm-10.3', 'thm-10.23');
  expectBefore(10, 'thm-10.23', 'lem-10.20');
  expectBefore(10, 'thm-10.16', 'thm-10.24');

  expectBefore(11, 'thm-11.20', 'thm-11.19');
  expectBefore(11, 'thm-11.19', 'thm-11.16');
  expectBefore(11, 'thm-11.18', 'thm-11.17');
});

test('thematic Foundation Bridges sit inside their matching Study Arcs rather than only at top of chapter', () => {
  const findArc = (ch: number, id: string) =>
    groupChapterStudyArcs(ch, ITEMS_BY_CHAPTER[ch] || []).find((g) =>
      g.items.some((it) => it.id === id)
    );

  assert.equal(findArc(3, 'bridge-3.1')?.id, 'ch3-arc-3');
  assert.equal(findArc(4, 'bridge-4.1')?.id, 'ch4-arc-2');
  assert.equal(findArc(5, 'bridge-5.1')?.id, 'ch5-arc-2');
  assert.equal(findArc(6, 'bridge-6.1')?.id, 'ch6-arc-4');
  assert.equal(findArc(7, 'bridge-7.1')?.id, 'ch7-arc-2');
  assert.equal(findArc(8, 'bridge-8.1')?.id, 'ch8-arc-2');
  assert.equal(findArc(9, 'bridge-9.1')?.id, 'ch9-arc-3');
  assert.equal(findArc(10, 'bridge-10.1')?.id, 'ch10-arc-2');
  assert.equal(findArc(11, 'bridge-11.1')?.id, 'ch11-arc-4');
});

test('getOrderedCatalogItems preserves all 550 items and Chapter 3 study-track guidance points to Ch. 4', () => {
  const book = getOrderedCatalogItems(ALL_PROOF_ITEMS, 'book');
  const arcs = getOrderedCatalogItems(ALL_PROOF_ITEMS, 'arcs');
  assert.equal(book.length, ALL_PROOF_ITEMS.length);
  assert.equal(arcs.length, ALL_PROOF_ITEMS.length);
  assert.deepEqual(
    book.map((it) => getContentId(it)),
    ALL_PROOF_ITEMS.map((it) => getContentId(it))
  );
  assert.equal(new Set(arcs.map((it) => getContentId(it))).size, ALL_PROOF_ITEMS.length);

  // Chapter 12 falls back cleanly to its reference group
  const ch12Groups = groupChapterStudyArcs(12, ITEMS_BY_CHAPTER[12] || []);
  assert.equal(ch12Groups.length, 1);
  assert.equal(ch12Groups[0].kind, 'reference');

  const ch3Guidance = getChapterStudyGuidance(3);
  assert.ok(ch3Guidance);
  assert.equal(ch3Guidance.suggestedPrerequisiteChapter, 4);
  assert.equal(getChapterStudyGuidance(1), null);
});
