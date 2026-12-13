import assert from 'node:assert/strict';
import test from 'node:test';
import { ALL_PROOF_ITEMS } from '../data/chapterSources';
import {
  extractItemHeading,
  hasStructuredLayout,
  maskMathSpans,
  parseStructuredStatement,
} from './statementLayout';

test('maskMathSpans preserves length and newlines while masking inline and display math', () => {
  const input = 'Let $a = (1) + (2)$ and\n$$(a) + (b) = 0$$\nthen (1) holds.';
  const masked = maskMathSpans(input);
  assert.equal(masked.length, input.length);
  assert.equal(masked.includes('(1)'), true);
  assert.equal(masked.indexOf('(1)'), input.lastIndexOf('(1)'));
  assert.equal(masked.includes('(a)'), false);
  assert.equal(masked.split('\n').length, input.split('\n').length);
});

test('parses Thm 2.13 p-adic Valuation Dictionary into lead-in plus 5 headed items', () => {
  const thm = ALL_PROOF_ITEMS.find((i) => i.chapter === 2 && i.id === 'thm-2.13');
  assert.ok(thm, 'Expected ch2/thm-2.13 to exist');
  const blocks = parseStructuredStatement(thm.statement);
  assert.equal(blocks.length, 2);
  assert.equal(blocks[0].type, 'paragraph');
  assert.equal(blocks[1].type, 'list');
  if (blocks[1].type === 'list') {
    assert.equal(blocks[1].style, 'numeric');
    assert.equal(blocks[1].items.length, 5);
    assert.deepEqual(
      blocks[1].items.map((x) => x.marker),
      ['(1)', '(2)', '(3)', '(4)', '(5)']
    );
    assert.equal(blocks[1].items[0].heading, 'Product Rule');
    assert.equal(blocks[1].items[1].heading, 'Divisibility Criterion');
    assert.equal(blocks[1].items[2].heading, 'GCD and LCM Laws');
    assert.equal(blocks[1].items[3].heading, 'Product Identity');
    assert.equal(blocks[1].items[4].heading, 'Divisor Count and $k$-th Powers');
  }
});

test('parses Ch.1 L2.3 dual sequential lists: (1)-(3) then transition sentence then (i)-(iv)', () => {
  const item = ALL_PROOF_ITEMS.find((i) => i.chapter === 1 && i.id === 'l2.3');
  assert.ok(item, 'Expected ch1/l2.3 to exist');
  const blocks = parseStructuredStatement(item.statement);
  assert.deepEqual(
    blocks.map((b) => b.type),
    ['paragraph', 'list', 'paragraph', 'list']
  );
  if (blocks[1].type === 'list' && blocks[3].type === 'list') {
    assert.equal(blocks[1].style, 'numeric');
    assert.equal(blocks[1].items.length, 3);
    assert.equal(blocks[3].style, 'roman');
    assert.equal(blocks[3].items.length, 4);
  }
});

test('parses nested (a)/(b) containing (i)/(ii)/(iii) in Lem 1.19 and Thm 10.11', () => {
  const lem = ALL_PROOF_ITEMS.find((i) => i.chapter === 1 && i.id === 'lem-1.19');
  assert.ok(lem);
  const lemBlocks = parseStructuredStatement(lem.statement);
  assert.equal(lemBlocks.length, 1);
  assert.equal(lemBlocks[0].type, 'list');
  if (lemBlocks[0].type === 'list') {
    assert.equal(lemBlocks[0].items.length, 2);
    assert.equal(lemBlocks[0].items[0].heading, 'Linear Determinant Bound');
    assert.equal(lemBlocks[0].items[1].heading, 'Higher-Degree Elimination');
    assert.ok(lemBlocks[0].items[1].subBlocks);
    const subList = lemBlocks[0].items[1].subBlocks!.find((b) => b.type === 'list');
    assert.ok(subList && subList.type === 'list');
    assert.equal(subList.items.length, 3);
  }

  const polya = ALL_PROOF_ITEMS.find((i) => i.chapter === 10 && i.id === 'thm-10.11');
  assert.ok(polya);
  const polyaBlocks = parseStructuredStatement(polya.statement);
  const topList = polyaBlocks.find((b) => b.type === 'list');
  assert.ok(topList && topList.type === 'list');
  assert.equal(topList.items.length, 2);
  assert.equal(topList.items[0].heading, 'Newton Expansion');
  assert.equal(topList.items[1].heading, 'Pólya’s Criterion');
  const nested = topList.items[1].subBlocks;
  assert.ok(nested && nested.length >= 1);
  assert.equal(nested[0].type, 'list');
  // Trailing "In particular, ..." should be split cleanly as a follow-up paragraph
  assert.equal(nested[1]?.type, 'paragraph');
});

test('parses MCQ choices cleanly including bold **(A)** markers and compact vs wide layouts', () => {
  const shortMcq = ALL_PROOF_ITEMS.find((i) => i.chapter === 5 && i.id === 'l2.5');
  assert.ok(shortMcq);
  const shortBlocks = parseStructuredStatement(shortMcq.statement);
  assert.equal(shortBlocks.length, 2);
  assert.equal(shortBlocks[1].type, 'choices');
  if (shortBlocks[1].type === 'choices') {
    assert.equal(shortBlocks[1].layout, 'compact');
    assert.deepEqual(
      shortBlocks[1].items.map((c) => c.letter),
      ['A', 'B', 'C', 'D']
    );
    assert.equal(shortBlocks[1].items[3].text, '$2$');
  }

  const boldMcq = ALL_PROOF_ITEMS.find((i) => i.chapter === 6 && i.id === 'l2.4');
  assert.ok(boldMcq);
  const boldBlocks = parseStructuredStatement(boldMcq.statement);
  assert.equal(boldBlocks.length, 2);
  assert.equal(boldBlocks[1].type, 'choices');
  if (boldBlocks[1].type === 'choices') {
    assert.equal(boldBlocks[1].items.length, 4);
    assert.equal(boldBlocks[1].items[0].letter, 'A');
    assert.equal(boldBlocks[1].items[0].text.startsWith('**'), false);
    assert.equal(boldBlocks[1].layout, 'stacked');
  }
});

test('does NOT split inline prose references like "for (a) ... for (b)" or "Theorem 4.2 (1) and (2)"', () => {
  const prose1 =
    "Multiply Bézout equations for (a); apply Euclid's Lemma to split common divisors for (b) and (d).";
  assert.equal(hasStructuredLayout(parseStructuredStatement(prose1)), false);

  const prose2 =
    'By Theorem 4.2 (1) and (2), every polynomial preserves congruences modulo $m$.';
  assert.equal(hasStructuredLayout(parseStructuredStatement(prose2)), false);

  const prose3 = 'Let $a, b \\in \\mathbb{Z}$ with $f(a) = f(b) = 0$. Show $a = b$.';
  assert.equal(hasStructuredLayout(parseStructuredStatement(prose3)), false);
});

test('extractItemHeading avoids turning sentence lead-ins into headings', () => {
  assert.deepEqual(extractItemHeading('**Product Rule**: $v_p(ab) = v_p(a) + v_p(b)$.'), {
    heading: 'Product Rule',
    body: '$v_p(ab) = v_p(a) + v_p(b)$.',
  });
  assert.deepEqual(extractItemHeading('Prove that: $a^2 + b^2$ is even.'), {
    body: 'Prove that: $a^2 + b^2$ is even.',
  });
  assert.deepEqual(extractItemHeading('Scaling Law: For any nonzero integer $k$, ...'), {
    heading: 'Scaling Law',
    body: 'For any nonzero integer $k$, ...',
  });
});

test('handles bold-wrapped marker+heading (Thm 6.15), math after "step" (Thm 4.16), newline MCQ (Ch.11 L2.19), and non-heading verbs (Ch.10 L3.4)', () => {
  const hensel = ALL_PROOF_ITEMS.find((i) => i.chapter === 4 && i.id === 'thm-4.16');
  assert.ok(hensel);
  const henselBlocks = parseStructuredStatement(hensel.statement);
  const henselList = henselBlocks.find((b) => b.type === 'list');
  assert.ok(henselList && henselList.type === 'list');
  assert.equal(henselList.items.length, 3);

  const mobius = ALL_PROOF_ITEMS.find((i) => i.chapter === 6 && i.id === 'thm-6.15');
  assert.ok(mobius);
  const mobiusBlocks = parseStructuredStatement(mobius.statement);
  assert.equal(mobiusBlocks.length, 1);
  assert.equal(mobiusBlocks[0].type, 'list');
  if (mobiusBlocks[0].type === 'list') {
    assert.equal(mobiusBlocks[0].items[0].heading, 'Möbius Inversion Formula');
    assert.equal(mobiusBlocks[0].items[1].heading, 'Converse of Sum-over-Divisors');
    assert.equal(mobiusBlocks[0].items[0].heading?.includes('**'), false);
  }

  const niven = ALL_PROOF_ITEMS.find((i) => i.chapter === 10 && i.id === 'l3.4');
  assert.ok(niven);
  const nivenBlocks = parseStructuredStatement(niven.statement);
  const nivenList = nivenBlocks.find((b) => b.type === 'list');
  assert.ok(nivenList && nivenList.type === 'list');
  assert.equal(nivenList.items[1].heading, undefined);

  const egyptianMcq = ALL_PROOF_ITEMS.find((i) => i.chapter === 11 && i.id === 'l2.19');
  assert.ok(egyptianMcq);
  const eqBlocks = parseStructuredStatement(egyptianMcq.statement);
  assert.equal(eqBlocks[eqBlocks.length - 1]?.type, 'choices');
});

test('corpus invariant: every statement across all 531 items parses cleanly with zero missed multi-part statements', () => {
  let multiPartCount = 0;
  let mcqCount = 0;

  for (const item of ALL_PROOF_ITEMS) {
    const blocks = parseStructuredStatement(item.statement);
    assert.ok(blocks.length >= 1, `Empty parse for ch${item.chapter}/${item.id}`);

    const hasList = blocks.some((b) => b.type === 'list');
    const hasChoices = blocks.some((b) => b.type === 'choices');

    // Every statement with (1)...(2), (a)...(b), (A)...(B), or (i)...(ii) outside math must parse cleanly
    const masked = maskMathSpans(item.statement);
    if (!hasList && !hasChoices) {
      assert.equal(
        /\(1\)[\s\S]*?\(2\)|\(a\)[\s\S]*?\(b\)|\(A\)[\s\S]*?\(B\)|\(i\)[\s\S]*?\(ii\)/.test(masked),
        false,
        `Missed multi-part statement in ch${item.chapter}/${item.id}`
      );
    }

    for (const block of blocks) {
      if (block.type === 'paragraph') {
        assert.ok(block.text.trim().length > 0, `Empty paragraph in ch${item.chapter}/${item.id}`);
      } else if (block.type === 'list') {
        multiPartCount++;
        assert.ok(block.items.length >= 2, `List with <2 items in ch${item.chapter}/${item.id}`);
        for (const li of block.items) {
          assert.equal(
            Boolean(li.heading && li.heading.includes('**')),
            false,
            `Unbalanced bold stars in heading for ch${item.chapter}/${item.id} ${li.marker}: ${li.heading}`
          );
          assert.ok(
            li.body.trim().length > 0 || (li.subBlocks && li.subBlocks.length > 0),
            `Empty list item ${li.marker} in ch${item.chapter}/${item.id}`
          );
        }
      } else if (block.type === 'choices') {
        mcqCount++;
        assert.ok(block.items.length >= 2, `Choices with <2 options in ch${item.chapter}/${item.id}`);
        for (const ch of block.items) {
          assert.ok(ch.text.trim().length > 0, `Empty choice (${ch.letter}) in ch${item.chapter}/${item.id}`);
        }
      }
    }
  }

  assert.ok(multiPartCount >= 145, `Expected >=145 multi-part statement lists, got ${multiPartCount}`);
  assert.ok(mcqCount >= 55, `Expected >=55 MCQ choice blocks, got ${mcqCount}`);
});
