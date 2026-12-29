import assert from 'node:assert/strict';
import test from 'node:test';
import { shouldShowStepNote, stripLeadingStepNumber } from './stepNarrative';

test('shouldShowStepNote always shows prose when a step has no derivation lines', () => {
  assert.equal(
    shouldShowStepNote({
      note: 'Combine both congruences directly by CRT.',
      whyMove: 'Split into coprime moduli.',
      lines: [],
    }),
    true
  );
  assert.equal(
    shouldShowStepNote({
      note: 'Combine both congruences directly by CRT.',
    }),
    true
  );
  assert.equal(shouldShowStepNote({ note: '   ' }), false);
});

test('shouldShowStepNote suppresses notes that echo whyMove and lines.reason', () => {
  assert.equal(
    shouldShowStepNote({
      label: '3. Sum the five largest valuations to obtain 24: Option (C)',
      whyMove:
        'Take the single element from tier $6$, both elements from tier $5$, and any two elements from tier $4$: this proves both the upper bound $24$ and its attainability in $P$.',
      lines: [
        {
          math: '\\sum_{i=1}^5 v_2(x_i) \\le 6 + 5 + 5 + 4 + 4 = 24',
          reason:
            'At most $1$ element has $v_2 = 6$, at most $2$ have $v_2 = 5$, and all remaining elements satisfy $v_2 \\le 4$.',
        },
        {
          math: 'v_2(64 \\cdot 32 \\cdot 96 \\cdot 16 \\cdot 48) = 24 \\implies \\text{Option (C)}',
          reason:
            'The explicit five-element product attains the upper bound $24$, matching Option (C).',
          highlight: true,
        },
      ],
      note: 'No five distinct elements can exceed $6 + 5 + 5 + 4 + 4 = 24$, and the explicit product attains $24$, matching Option (C).',
    }),
    false
  );

  assert.equal(
    shouldShowStepNote({
      label: '1. Rearrange and factor via SFFT',
      whyMove:
        'Move $xy$ and both linear terms onto one side and add $(-8)(-11) = 88$ (Thm 2.15(1)) to convert the equation into a product equal to a constant.',
      lines: [
        {
          math: '11x + 8y + 17 = xy \\iff xy - 11x - 8y = 17',
          reason: 'Collect all variable terms on one side.',
        },
        {
          math: 'xy - 11x - 8y + 88 = 17 + 88 \\iff (x - 8)(y - 11) = 105',
          reason: 'Check by expanding: $(x - 8)(y - 11) = xy - 11x - 8y + 88$.',
          highlight: true,
        },
      ],
      note: 'Rearranging and adding $88$ factors the equation cleanly into $(x - 8)(y - 11) = 105$, turning solution counting into a divisor count.',
    }),
    false
  );
});

test('shouldShowStepNote preserves sanity checks, generalizations, and genuinely new remarks', () => {
  assert.equal(
    shouldShowStepNote({
      whyMove: 'Solve $3d = 98k - 68$ for $k \\in \\{1, 2, 3\\}$.',
      lines: [
        {
          math: 'k = 1 \\implies d = 10,\\; c = 21',
          reason: 'Only $k = 1$ makes $k - 1$ divisible by $3$, giving original check $\\$10.21$.',
        },
      ],
      note: 'Sanity check: the teller pays $\\$21.10$, and after spending $68$ cents Mr. Smith holds $\\$21.10 - \\$0.68 = \\$20.42 = 2 \\times \\$10.21$, with both $10$ and $21$ in $[0, 99]$.',
    }),
    true
  );

  assert.equal(
    shouldShowStepNote({
      whyMove: 'Make $2n + 9 = 35$ directly.',
      lines: [
        {
          math: 'n = 13 \\implies \\gcd(35, 1155) = 35',
          reason: 'Direct substitution confirms the exact maximum is $35$.',
        },
      ],
      note: 'More generally, every positive integer $n = 13 + 35k$ ($k \\ge 0$) makes $2n + 9 = 35(2k + 1)$ a multiple of $35$ and attains the maximum value $35$.',
    }),
    true
  );

  assert.equal(
    shouldShowStepNote({
      whyMove: 'Enumerate the valuation tiers $k = 6, 5, 4$ from the top down.',
      lines: [
        {
          math: 'v_2(x) = 5 \\implies \\{32, 96\\}',
          reason: 'Both $1 \\cdot 32 = 32$ and $3 \\cdot 32 = 96$ lie in $[1, 100]$.',
        },
      ],
      note: 'Do not overlook $96 = 3 \\cdot 32$ in the $v_2 = 5$ tier: odd multiples of $32$ continue past $64$.',
    }),
    true
  );
});

test('stripLeadingStepNumber strips numeric step prefixes cleanly without touching titles', () => {
  assert.equal(stripLeadingStepNumber('1. Eliminating the n² term'), 'Eliminating the n² term');
  assert.equal(stripLeadingStepNumber('12. Final verification'), 'Final verification');
  assert.equal(stripLeadingStepNumber('Base case'), 'Base case');
});
