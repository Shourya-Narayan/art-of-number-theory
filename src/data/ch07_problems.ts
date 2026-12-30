import type { ProofItemData } from './types';

/**
 * Chapter 7: Complete Problem Bank (18/18 items, zero stubs):
 * - Level 1: 5 problems (l1.1–l1.5)
 * - Level 2 (ISI/CMI PYQs & Contests): 8 problems (l2.1–l2.8, with 6 official ISI/CMI PYQs)
 * - Level 3 (Olympiad): 5 problems (l3.1–l3.5)
 */
export const CH07_PROBLEM_ITEMS: ProofItemData[] = [
  // =========================================================================
  // LEVEL 1: FOUNDATIONAL DRILLS (5)
  // =========================================================================
  {
    id: 'l1.1',
    chapter: 7,
    badge: 'L1.1',
    title: 'Superadditivity & Floor Linear Equation',
    kind: 'L1',
    stage: 'L1',
    mode: 'algebraic',
    source: 'Burton 6.3 Warm-Up',
    page: 268,
    statement:
      '(a) Prove that $\\lfloor nx \\rfloor \\ge n\\lfloor x \\rfloor$ for all $x \\in \\mathbb{R}$ and $n \\in \\mathbb{Z}_{>0}$, and exhibit an example of strict inequality. (b) Solve $\\lfloor 3x \\rfloor = 2x + 1$ for all $x \\in \\mathbb{R}$.',
    hint:
      'In (a), split $x = \\lfloor x \\rfloor + \\{x\\}$ and drop $n\\{x\\} \\ge 0$. In (b), observe that $2x + 1$ must equal an integer $m$, solve for $x$ in terms of $m$, and impose the double inequality $m \\le 3x < m + 1$.',
    keyIdea:
      'For (a), substitute $x = \\lfloor x \\rfloor + \\{x\\}$ and use $\\{x\\} \\ge 0$; for (b), note that $m = 2x + 1$ must be an integer, rewrite $x = (m-1)/2$, and apply the fundamental floor sandwich $m \\le 3x < m + 1$.',
    steps: [
      {
        label: '1. Part (a): Split x = ⌊x⌋ + {x} and pull out the integer n⌊x⌋',
        whyMove:
          'Separate $x$ into its integer and fractional parts via Def 7.1 so the integer $n\\lfloor x \\rfloor$ exits the floor and the inequality reduces to the nonnegativity of $n\\{x\\}$.',
        lines: [
          {
            math: 'x = \\lfloor x \\rfloor + \\{x\\} \\implies nx = n\\lfloor x \\rfloor + n\\{x\\}',
            reason: 'Multiply the canonical split (Def 7.1) by the positive integer $n$.',
          },
          {
            math: '\\lfloor nx \\rfloor = n\\lfloor x \\rfloor + \\lfloor n\\{x\\} \\rfloor',
            reason: 'Pull the integer $n\\lfloor x \\rfloor$ outside the floor by integer-shift invariance (Thm 7.2(1)).',
          },
          {
            math: 'n > 0,\\; \\{x\\} \\ge 0 \\implies \\lfloor n\\{x\\} \\rfloor \\ge 0 \\implies \\lfloor nx \\rfloor \\ge n\\lfloor x \\rfloor',
            reason: 'Strict inequality occurs whenever $\\{x\\} \\ge 1/n$ (e.g., $x = 1/2, n = 2$ gives $\\lfloor 1 \\rfloor = 1 > 0 = 2\\lfloor 1/2 \\rfloor$).',
            highlight: true,
          },
        ],
        math: ['nx = n\\lfloor x \\rfloor + n\\{x\\} \\ge n\\lfloor x \\rfloor \\implies \\lfloor nx \\rfloor = n\\lfloor x \\rfloor + \\lfloor n\\{x\\} \\rfloor \\ge n\\lfloor x \\rfloor'],
        note: 'Since $\\{x\\} \\ge 0$ and $n > 0$, we have $n\\{x\\} \\ge 0$, so $\\lfloor n\\{x\\} \\rfloor \\ge 0$. Strict inequality occurs whenever $\\{x\\} \\ge 1/n$; for example, $x = 1/2, n = 2$ gives $\\lfloor 1 \\rfloor = 1 > 0 = 2\\lfloor 1/2 \\rfloor$.',
        isKeyManipulation: true,
        tag: 'superadd-n',
        chips: [{ text: '$\\lfloor nx \\rfloor = n\\lfloor x \\rfloor + \\lfloor n\\{x\\} \\rfloor$', tone: 'blue', tag: 'superadd-n' }],
      },
      {
        label: '2. Part (b): Enforce integrality m = 2x + 1 ∈ ℤ',
        whyMove:
          'Because the left-hand side $\\lfloor 3x \\rfloor$ is an integer, set $m = 2x + 1 \\in \\mathbb{Z}$ first to convert the continuous real unknown $x$ into a single integer parameter $m$.',
        lines: [
          {
            math: 'm := \\lfloor 3x \\rfloor = 2x + 1 \\implies m \\in \\mathbb{Z}',
            reason: 'Every floor value is an integer, forcing $2x + 1$ to equal an integer $m$.',
          },
          {
            math: 'x = \\frac{m - 1}{2} \\implies 3x = \\frac{3m - 3}{2}',
            reason: 'Solve $2x + 1 = m$ for $x$ and rewrite the inner floor argument $3x$ purely in terms of $m$.',
            highlight: true,
          },
        ],
        math: ['m := \\lfloor 3x \\rfloor = 2x + 1 \\in \\mathbb{Z} \\implies x = \\frac{m - 1}{2}'],
        note: 'The left-hand side $\\lfloor 3x \\rfloor$ is an integer, forcing $2x + 1$ to be an integer $m$, which discretizes $x$ to half-integers.',
        tag: 'int-m',
        chips: [{ text: '$m = 2x + 1 \\in \\mathbb{Z}$', tone: 'green', tag: 'int-m' }],
      },
      {
        label: '3. Solve the floor sandwich m ≤ (3m − 3)/2 < m + 1',
        whyMove:
          'Substitute $3x = (3m - 3)/2$ into the defining floor sandwich $m \\le 3x < m + 1$ so strictness on the upper bound filters out all extraneous integer candidates cleanly.',
        lines: [
          {
            math: '\\lfloor 3x \\rfloor = m \\iff m \\le \\frac{3m - 3}{2} < m + 1',
            reason: 'Apply the defining floor equivalence (Def 7.1) to $3x = (3m - 3)/2$.',
          },
          {
            math: '2m \\le 3m - 3 < 2m + 2 \\iff 3 \\le m < 5 \\iff m \\in \\{3, 4\\}',
            reason: 'Multiply through by $2$ and subtract $2m$; strictness on $m < 5$ excludes $m = 5$.',
          },
          {
            math: 'm = 3 \\implies x = 1; \\qquad m = 4 \\implies x = \\frac{3}{2} \\implies x \\in \\left\\{1,\\; \\frac{3}{2}\\right\\}',
            reason: 'Verify both roots directly: $\\lfloor 3 \\rfloor = 3 = 2(1) + 1$ and $\\lfloor 4.5 \\rfloor = 4 = 2(3/2) + 1$.',
            highlight: true,
          },
        ],
        math: [
          'm \\le \\frac{3m - 3}{2} < m + 1 \\iff 2m \\le 3m - 3 < 2m + 2 \\iff 3 \\le m < 5',
          'm \\in \\{3, 4\\} \\implies x = \\frac{m - 1}{2} \\in \\left\\{1,\\; \\frac{3}{2}\\right\\}',
        ],
        note: 'Solving $m \\le (3m - 3)/2 < m + 1$ gives $3 \\le m < 5$, so $m \\in \\{3, 4\\}$ and $x \\in \\{1, 3/2\\}$. Substituting back confirms both solutions: $x = 1$ gives $\\lfloor 3 \\rfloor = 3 = 2(1) + 1$, and $x = 3/2$ gives $\\lfloor 4.5 \\rfloor = 4 = 2(3/2) + 1$.',
        isKeyManipulation: true,
        tag: 'solve-m34',
        chips: [{ text: '$x \\in \\{1,\\; 3/2\\}$', tone: 'gold', tag: 'solve-m34' }],
      },
    ],
    takeaway:
      'Whenever an equation equates a floor $\\lfloor f(x) \\rfloor$ to a linear expression $g(x)$, immediately set $m = g(x) \\in \\mathbb{Z}$, solve for $x$ in terms of $m$, and trap $m$ with $m \\le f(x) < m + 1$.',
    pitfall:
      'In Part (a), remember that $n$ must be positive: for $n = -2$ and $x = 0.5$, we get $\\lfloor -1 \\rfloor = -1 < 0 = (-2)\\lfloor 0.5 \\rfloor$.\n\nIn Part (b), forgetting $2x + 1 \\in \\mathbb{Z}$ or writing the upper floor bound as non-strict $\\le m + 1$ admits the extraneous candidate $m = 5$ and $x = 2$, where $\\lfloor 6 \\rfloor = 6 \\neq 5$.',
    relations: [
      { kind: 'requires', target: '7/def-7.1' },
      { kind: 'requires', target: '7/thm-7.2' },
      { kind: 'motivates', target: '7/l2.7' },
    ],
  },
  {
    id: 'l1.2',
    chapter: 7,
    badge: 'L1.2',
    title: 'Inclusion–Exclusion via Multiples',
    kind: 'L1',
    stage: 'L1',
    mode: 'algebraic',
    priority: 'essential',
    page: 269,
    statement:
      'Find the number of positive integers in $\\{1, 2, \\dots, 1000\\}$ that are divisible by $4$, but divisible by neither $6$ nor $10$.',
    hint:
      'Convert "divisible by $4$ and $6$" and "divisible by $4$ and $10$" into multiples of their least common multiples, then count each set in $\\{1, \\dots, 1000\\}$ with Lemma 7.3(2) and apply Inclusion-Exclusion.',
    keyIdea:
      'Translate each divisibility condition into a least common multiple ($\\operatorname{lcm}(4, 6) = 12$, $\\operatorname{lcm}(4, 10) = 20$, and $\\operatorname{lcm}(4, 6, 10) = 60$), then apply Lem 7.3(2) with Inclusion–Exclusion.',
    steps: [
      {
        label: '1. Identify the three lcm intersections inside multiples of 4',
        whyMove:
          'Convert every simultaneous divisibility condition into a single divisor via least common multiples so each set becomes a pure multiple set $A_d$ ready for floor counting.',
        lines: [
          {
            math: 'A_d := \\bigl\\{k \\in \\{1, \\dots, 1000\\} : d \\mid k\\bigr\\}',
            reason: 'Define the set of multiples of $d$ inside $\\{1, \\dots, 1000\\}$.',
          },
          {
            math: 'A_4 \\cap A_6 = A_{\\operatorname{lcm}(4, 6)} = A_{12}, \\qquad A_4 \\cap A_{10} = A_{\\operatorname{lcm}(4, 10)} = A_{20}',
            reason: 'Since $\\gcd(4, 6) = 2$ and $\\gcd(4, 10) = 2$, intersections use $\\operatorname{lcm}$ rather than products $24$ or $40$.',
          },
          {
            math: 'A_4 \\cap A_6 \\cap A_{10} = A_{\\operatorname{lcm}(12, 20)} = A_{60}',
            reason: 'The triple intersection consists of multiples of $\\operatorname{lcm}(4, 6, 10) = 60$.',
            highlight: true,
          },
        ],
        math: ['A_d := \\{k \\in \\{1, \\dots, 1000\\} : d \\mid k\\}, \\quad A_4 \\cap A_6 = A_{12}, \\quad A_4 \\cap A_{10} = A_{20}, \\quad A_4 \\cap A_6 \\cap A_{10} = A_{60}'],
        note: 'Being divisible by both $4$ and $6$ means being divisible by $\\operatorname{lcm}(4, 6) = 12$, not $24$; similarly $\\operatorname{lcm}(4, 10) = 20$ and $\\operatorname{lcm}(12, 20) = 60$.',
        isKeyManipulation: true,
        tag: 'lcm-sets',
        chips: [{ text: '$\\operatorname{lcm}(4,6)=12,\\; (4,10)=20,\\; (4,6,10)=60$', tone: 'blue', tag: 'lcm-sets' }],
      },
      {
        label: '2. Count each multiple set with ⌊1000/d⌋',
        whyMove:
          'Use Lemma 7.3(2) to evaluate the exact size of each multiple set $A_d$ by integer division of $1000$ by $d$.',
        lines: [
          {
            math: '|A_4| = \\left\\lfloor \\frac{1000}{4} \\right\\rfloor = 250, \\qquad |A_{12}| = \\left\\lfloor \\frac{1000}{12} \\right\\rfloor = 83',
            reason: 'Apply Lem 7.3(2): $1000 = 4 \\cdot 250$ and $1000 = 12 \\cdot 83 + 4$.',
          },
          {
            math: '|A_{20}| = \\left\\lfloor \\frac{1000}{20} \\right\\rfloor = 50, \\qquad |A_{60}| = \\left\\lfloor \\frac{1000}{60} \\right\\rfloor = 16',
            reason: 'Similarly $1000 = 20 \\cdot 50$ and $1000 = 60 \\cdot 16 + 40$.',
            highlight: true,
          },
        ],
        math: ['\\left\\lfloor \\frac{1000}{4} \\right\\rfloor = 250, \\quad \\left\\lfloor \\frac{1000}{12} \\right\\rfloor = 83, \\quad \\left\\lfloor \\frac{1000}{20} \\right\\rfloor = 50, \\quad \\left\\lfloor \\frac{1000}{60} \\right\\rfloor = 16'],
        note: 'Each count follows directly from Lem 7.3(2): $|A_d \\cap \\{1, \\dots, 1000\\}| = \\lfloor 1000/d \\rfloor$.',
        tag: 'floor-counts',
        chips: [{ text: '$250,\\; 83,\\; 50,\\; 16$', tone: 'green', tag: 'floor-counts' }],
      },
      {
        label: '3. Apply Inclusion–Exclusion to get 133',
        whyMove:
          'Apply Inclusion–Exclusion inside $A_4$ so the multiples of $60$ subtracted twice (in both $A_{12}$ and $A_{20}$) are restored once.',
        lines: [
          {
            math: '|A_4 \\setminus (A_6 \\cup A_{10})| = |A_4| - |A_4 \\cap A_6| - |A_4 \\cap A_{10}| + |A_4 \\cap A_6 \\cap A_{10}|',
            reason: 'Write two-set Inclusion–Exclusion relative to the ambient set $A_4$.',
          },
          {
            math: '|A_4 \\setminus (A_6 \\cup A_{10})| = 250 - 83 - 50 + 16 = 133',
            reason: 'Substitute the four floor counts from Step 2 to obtain the exact count $133$.',
            highlight: true,
          },
        ],
        math: ['|A_4 \\setminus (A_6 \\cup A_{10})| = 250 - 83 - 50 + 16 = 133'],
        note: 'Multiples of $60$ were subtracted twice (once inside $A_{12}$ and once inside $A_{20}$), so adding back $16$ restores the exact count $133$.',
        isKeyManipulation: true,
        tag: 'pie-133',
        chips: [{ text: 'Answer $= 133$', tone: 'gold', tag: 'pie-133' }],
      },
    ],
    pitfall:
      'Do not multiply $4 \\times 6 = 24$ or $4 \\times 10 = 40$ when intersecting divisibility conditions (always use $\\operatorname{lcm}(4, 6) = 12$ and $\\operatorname{lcm}(4, 10) = 20$), and do not forget to add back the double-subtracted multiples of $\\operatorname{lcm}(4, 6, 10) = 60$.',
    takeaway:
      'Divisibility Inclusion–Exclusion reduces directly to $\\lfloor N/d \\rfloor$ sums once every intersection is replaced by $\\operatorname{lcm}$.',
    relations: [
      { kind: 'requires', target: '7/lem-7.3' },
      { kind: 'motivates', target: '7/l2.6' },
    ],
  },
  {
    id: 'l1.3',
    chapter: 7,
    badge: 'L1.3',
    title: 'Square Sandwich Identity',
    kind: 'L1',
    stage: 'L1',
    mode: 'algebraic',
    page: 269,
    statement:
      'Prove that for every positive integer $n \\in \\mathbb{Z}_{>0}$, $\\left\\lfloor \\sqrt{n} + \\sqrt{n + 1} \\right\\rfloor = \\left\\lfloor \\sqrt{4n + 2} \\right\\rfloor$.',
    hint:
      'Square $\\sqrt{n} + \\sqrt{n + 1}$ and compare it with $4n + 1$ and $4n + 2$ using $n^2 < n^2 + n < (n + \\frac{1}{2})^2$. Check modulo $4$ whether any integer square can lie between them.',
    keyIdea:
      'Square both expressions: $(\\sqrt{n} + \\sqrt{n+1})^2 = 2n + 1 + 2\\sqrt{n^2 + n}$ lies strictly between $4n + 1$ and $4n + 2$, and because $4n + 2 \\equiv 2 \\pmod{4}$ cannot be a perfect square, no square $m^2$ can separate them.',
    steps: [
      {
        label: '1. Square √n + √(n + 1) and trap it inside (4n + 1, 4n + 2)',
        whyMove:
          'Two positive real numbers share the same floor iff no integer separates them, equivalently no perfect square separates their squares; square $\\sqrt{n} + \\sqrt{n + 1}$ to compare it against $4n + 2$.',
        lines: [
          {
            math: '(\\sqrt{n} + \\sqrt{n + 1})^2 = 2n + 1 + 2\\sqrt{n^2 + n}',
            reason: 'Expand the square to isolate the single cross radical $2\\sqrt{n(n + 1)}$.',
          },
          {
            math: 'n^2 < n^2 + n < n^2 + n + \\frac{1}{4} = \\left(n + \\frac{1}{2}\\right)^2 \\implies n < \\sqrt{n^2 + n} < n + \\frac{1}{2}',
            reason: 'Complete the square under the radical using $n \\ge 1$ to trap $\\sqrt{n^2 + n}$ within width $1/2$.',
          },
          {
            math: '2n < 2\\sqrt{n^2 + n} < 2n + 1 \\implies 4n + 1 < (\\sqrt{n} + \\sqrt{n + 1})^2 < 4n + 2',
            reason: 'Double the strict bounds and add $2n + 1$ across to trap the square inside $(4n + 1, 4n + 2)$.',
            highlight: true,
          },
        ],
        math: [
          '(\\sqrt{n} + \\sqrt{n+1})^2 = 2n + 1 + 2\\sqrt{n^2 + n}',
          'n^2 < n^2 + n < \\left(n + \\frac{1}{2}\\right)^2 = n^2 + n + \\frac{1}{4} \\implies 4n + 1 < (\\sqrt{n} + \\sqrt{n+1})^2 < 4n + 2',
        ],
        note: 'Completing the square under the radical immediately sandwiches $2\\sqrt{n^2 + n}$ strictly between $2n$ and $2n + 1$.',
        isKeyManipulation: true,
        tag: 'trap-4n',
        chips: [{ text: '$4n+1 < (\\sqrt{n}+\\sqrt{n+1})^2 < 4n+2$', tone: 'blue', tag: 'trap-4n' }],
      },
      {
        label: '2. Rule out any perfect square in (4n + 1, 4n + 2] via mod 4',
        whyMove:
          'Being less than $1$ apart does not yet guarantee equal floors; rule out any perfect square $m^2$ inside $(4n + 1, 4n + 2]$ by testing the sole integer candidate $4n + 2$ modulo $4$.',
        lines: [
          {
            math: '\\mathbb{Z} \\cap (4n + 1,\\; 4n + 2] = \\{4n + 2\\}',
            reason: 'Because $4n + 1$ and $4n + 2$ are consecutive integers, $4n + 2$ is the only integer in $(4n + 1, 4n + 2]$.',
          },
          {
            math: 'm \\in \\mathbb{Z} \\implies m^2 \\equiv 0 \\text{ or } 1 \\pmod{4}, \\qquad 4n + 2 \\equiv 2 \\pmod{4} \\implies 4n + 2 \\neq m^2',
            reason: 'No perfect square is congruent to $2 \\pmod{4}$, so $(4n + 1, 4n + 2]$ contains zero perfect squares.',
            highlight: true,
          },
        ],
        math: ['m^2 \\equiv 0 \\text{ or } 1 \\pmod{4} \\implies 4n + 2 \\text{ is not a perfect square}'],
        note: 'Every integer square is congruent to $0$ or $1 \\pmod{4}$, so $4n + 2 \\equiv 2 \\pmod{4}$ cannot be a perfect square, and no integer lies strictly between $4n + 1$ and $4n + 2$.',
        isKeyManipulation: true,
        tag: 'mod4-gap',
        chips: [{ text: '$4n+2 \\equiv 2 \\pmod 4 \\implies$ not a square', tone: 'red', tag: 'mod4-gap' }],
      },
      {
        label: '3. Same consecutive squares bracket both quantities',
        whyMove:
          'Anchor $m = \\lfloor \\sqrt{4n + 1} \\rfloor$ so Step 2 pushes the next square $(m + 1)^2$ strictly past $4n + 2$, placing both radicals inside the same unit interval $[m, m + 1)$.',
        lines: [
          {
            math: 'm := \\lfloor \\sqrt{4n + 1} \\rfloor \\implies m^2 \\le 4n + 1 < (\\sqrt{n} + \\sqrt{n + 1})^2 < 4n + 2 < (m + 1)^2',
            reason: 'Since $(m + 1)^2 > 4n + 1$ is a square and $4n + 2$ is not a square (Step 2), $(m + 1)^2$ must exceed $4n + 2$.',
          },
          {
            math: 'm \\le \\sqrt{4n + 1} < \\sqrt{n} + \\sqrt{n + 1} < \\sqrt{4n + 2} < m + 1',
            reason: 'Taking positive square roots traps all three quantities inside $[m, m + 1)$.',
          },
          {
            math: '\\left\\lfloor \\sqrt{n} + \\sqrt{n + 1} \\right\\rfloor = m = \\left\\lfloor \\sqrt{4n + 2} \\right\\rfloor',
            reason: 'By Def 7.1, every real number in $[m, m + 1)$ shares the floor $m$ (so both equal $m = \\lfloor \\sqrt{4n + 1} \\rfloor$ as well).',
            highlight: true,
          },
        ],
        math: ['m := \\lfloor \\sqrt{4n + 1} \\rfloor \\implies m^2 \\le 4n + 1 < (\\sqrt{n} + \\sqrt{n+1})^2 < 4n + 2 < (m + 1)^2 \\implies \\lfloor \\sqrt{n} + \\sqrt{n+1} \\rfloor = m = \\lfloor \\sqrt{4n + 2} \\rfloor'],
        note: 'Taking square roots places both $\\sqrt{n} + \\sqrt{n+1}$ and $\\sqrt{4n+2}$ in $[m, m + 1)$, proving equality of their floors (and both equal $\\lfloor \\sqrt{4n+1} \\rfloor$ as well).',
        tag: 'same-floor',
        chips: [{ text: '$\\lfloor \\sqrt{n}+\\sqrt{n+1} \\rfloor = \\lfloor \\sqrt{4n+2} \\rfloor$', tone: 'gold', tag: 'same-floor' }],
      },
    ],
    takeaway:
      'To prove $\\lfloor \\sqrt{A} \\rfloor = \\lfloor \\sqrt{B} \\rfloor$ for $A < B$, check that no perfect square $m^2$ lies in $(A, B]$; residue obstructions modulo $4$ often eliminate the only integer candidate.',
    pitfall:
      'Stopping at $4n + 1 < (\\sqrt{n} + \\sqrt{n + 1})^2 < 4n + 2$ does not by itself prove equal floors: two real numbers less than $1$ apart can still have different floors if a square $m^2$ sits at the upper endpoint.\n\nFor instance, replacing $4n + 2$ by $4n + 4$ fails at $n = 3$, where $\\lfloor \\sqrt{14} \\rfloor = 3 \\neq 4 = \\lfloor \\sqrt{16} \\rfloor$. You must explicitly rule out $4n + 2 = m^2$ modulo $4$.',
    relations: [
      { kind: 'requires', target: '7/def-7.1' },
    ],
  },
  {
    id: 'l1.4',
    chapter: 7,
    badge: 'L1.4',
    title: 'Gauss Rational Sums: Coprime & Non-Coprime',
    kind: 'L1',
    stage: 'L1',
    mode: 'algebraic',
    priority: 'essential',
    page: 270,
    statement:
      'Evaluate both floor sums in closed form using Gauss’s Lattice-Point Identity (Thm 7.7): (a) $\\displaystyle \\sum_{k=1}^{22} \\left\\lfloor \\frac{13k}{23} \\right\\rfloor$; (b) $\\displaystyle \\sum_{k=1}^{20} \\left\\lfloor \\frac{6k}{21} \\right\\rfloor$.',
    hint:
      'Compute $d = \\gcd(p, q)$ for each sum first, then plug into the general Gauss Lattice-Point Identity (Theorem 7.7), keeping the diagonal correction $(d - 1)/2$ in part (b).',
    keyIdea:
      'Apply the general diagonal-count formula $\\sum_{k=1}^{q-1} \\lfloor pk/q \\rfloor = \\frac{(p-1)(q-1) + (d-1)}{2}$ with $d = \\gcd(p, q)$. Part (a) has $d = 1$ with no interior diagonal points, while Part (b) has $d = 3$, adding $(3 - 1)/2 = 1$ for the diagonal.',
    steps: [
      {
        label: '1. Part (a): Coprime case p = 13, q = 23 with d = 1',
        whyMove:
          'Compute $d = \\gcd(p, q)$ before applying Gauss’s identity; for Part (a), $d = 1$ means zero interior diagonal lattice points, so the pure coprime formula applies.',
        lines: [
          {
            math: 'p = 13, \\quad q = 23 \\implies d = \\gcd(13, 23) = 1',
            reason: 'Since $13$ and $23$ are distinct primes, no lattice point lies on the open diagonal of $(0, 23) \\times (0, 13)$.',
          },
          {
            math: '\\sum_{k=1}^{22} \\left\\lfloor \\frac{13k}{23} \\right\\rfloor = \\frac{(13 - 1)(23 - 1) + (1 - 1)}{2} = \\frac{12 \\cdot 22}{2} = 132',
            reason: 'Apply Gauss’s Lattice-Point Identity (Thm 7.7) with $d = 1$ to obtain $132$.',
            highlight: true,
          },
        ],
        math: ['\\gcd(13, 23) = 1 \\implies \\sum_{k=1}^{22} \\left\\lfloor \\frac{13k}{23} \\right\\rfloor = \\frac{(13 - 1)(23 - 1)}{2} = \\frac{12 \\cdot 22}{2} = 132'],
        note: 'No lattice point lies on the open diagonal from $(0, 0)$ to $(23, 13)$, so exactly half of the $12 \\times 22 = 264$ interior lattice points lie below it.',
        isKeyManipulation: true,
        tag: 'gauss-coprime',
        chips: [{ text: 'Part (a) $= 132$', tone: 'blue', tag: 'gauss-coprime' }],
      },
      {
        label: '2. Part (b): Non-coprime case p = 6, q = 21 with d = 3',
        whyMove:
          'For Part (b), evaluate $d = \\gcd(6, 21) = 3$ first so you retain the diagonal correction $(d - 1)/2 = 1$ instead of undercounting with the coprime formula.',
        lines: [
          {
            math: 'p = 6, \\quad q = 21 \\implies d = \\gcd(6, 21) = 3 \\implies d - 1 = 2 \\text{ diagonal points } (7, 2),\\; (14, 4)',
            reason: 'Because $d = 3 > 1$, two interior lattice points sit on the diagonal $y = (6/21)x$ and are included by the floors.',
          },
          {
            math: '\\sum_{k=1}^{20} \\left\\lfloor \\frac{6k}{21} \\right\\rfloor = \\frac{(6 - 1)(21 - 1) + (3 - 1)}{2} = \\frac{5 \\cdot 20 + 2}{2} = 51',
            reason: 'Apply the general Gauss formula (Thm 7.7), adding $(d - 1)/2 = 1$ above the naive value $50$.',
            highlight: true,
          },
        ],
        math: ['d = \\gcd(6, 21) = 3 \\implies \\sum_{k=1}^{20} \\left\\lfloor \\frac{6k}{21} \\right\\rfloor = \\frac{(6 - 1)(21 - 1) + (3 - 1)}{2} = \\frac{100 + 2}{2} = 51'],
        note: 'The open diagonal passes through $d - 1 = 2$ interior lattice points $(7, 2)$ and $(14, 4)$, which are included in the floor sum $\\lfloor 6k/21 \\rfloor$, adding $(d-1)/2 = 1$ to the naive coprime formula $50$.',
        isKeyManipulation: true,
        tag: 'gauss-noncoprime',
        chips: [{ text: 'Part (b) $= 51$ (includes $d-1=2$ diag pts)', tone: 'green', tag: 'gauss-noncoprime' }],
      },
      {
        label: '3. Independent sanity check on Part (b) by reducing 6/21 = 2/7',
        whyMove:
          'Verify the non-coprime diagonal correction independently by reducing $6k/21 = 2k/7$ and summing the three period blocks of length $7$ directly.',
        lines: [
          {
            math: '\\sum_{k=1}^{7} \\left\\lfloor \\frac{2k}{7} \\right\\rfloor = 0 + 0 + 0 + 1 + 1 + 1 + 2 = 5',
            reason: 'Sum the first period $k = 1, \\dots, 7$ directly (noting $k = 7$ lands on the diagonal point $2$).',
          },
          {
            math: '\\sum_{k=8}^{14} \\left\\lfloor \\frac{2k}{7} \\right\\rfloor = 5 + 7 \\cdot 2 = 19, \\qquad \\sum_{k=15}^{20} \\left\\lfloor \\frac{2k}{7} \\right\\rfloor = (5 - 2) + 6 \\cdot 4 = 27',
            reason: 'By Thm 7.2(1), shifting $k$ by $+7$ raises each floor by $+2$, and $k = 21$ is excluded from the third block.',
          },
          {
            math: '\\sum_{k=1}^{20} \\left\\lfloor \\frac{6k}{21} \\right\\rfloor = 5 + 19 + 27 = 51',
            reason: 'Direct block summation confirms $51$ and validates the $+(d - 1)/2$ diagonal term.',
            highlight: true,
          },
        ],
        math: ['\\frac{6k}{21} = \\frac{2k}{7} \\implies \\sum_{k=1}^{20} \\left\\lfloor \\frac{2k}{7} \\right\\rfloor = 0+0+0+1+1+1+2 + \\underbrace{2+2+2+3+3+3+4}_{k=8..14} + \\underbrace{4+4+4+5+5+5}_{k=15..20} = 5 + 19 + 27 = 51'],
        note: 'Direct verification confirms $51$, avoiding the common error of omitting the $+(d - 1)/2$ diagonal correction.',
        tag: 'sanity-51',
        chips: [{ text: 'Direct check: $5+19+27=51$ ✓', tone: 'gold', tag: 'sanity-51' }],
      },
    ],
    pitfall:
      'Forgetting to check $d = \\gcd(p, q) > 1$ drops $(d - 1)/2 = 1$ on Part (b) and gives $50$ instead of $51$, and reducing $6/21 = 2/7$ does not shrink the summation range $k = 1, \\dots, 20$ down to $k = 1, \\dots, 6$. Compute $\\gcd(p, q)$ first and keep the original upper limit $q - 1$.',
    takeaway:
      'Every rational floor sum $\\sum_{k=1}^{q-1} \\lfloor pk/q \\rfloor$ evaluates in one line to $\\frac{(p-1)(q-1) + (\\gcd(p,q) - 1)}{2}$.',
    relations: [
      { kind: 'requires', target: '7/thm-7.7' },
    ],
  },
  {
    id: 'l1.5',
    chapter: 7,
    badge: 'L1.5',
    title: 'Dirichlet Hyperbola Computation',
    kind: 'L1',
    stage: 'L1',
    mode: 'algebraic',
    priority: 'essential',
    page: 271,
    statement:
      'Use Dirichlet’s Hyperbola Method (Thm 7.9) to compute $\\displaystyle \\sum_{k=1}^{50} \\tau(k)$ in $O(\\sqrt{50})$ arithmetic operations, and verify the parity of your answer using the number of perfect squares up to $50$.',
    hint:
      'Set $s = \\lfloor \\sqrt{50} \\rfloor = 7$ and evaluate $2\\sum_{d=1}^7 \\lfloor 50/d \\rfloor - s^2$ via Theorem 7.9. Check that the parity of your final total matches the parity of $s$.',
    keyIdea:
      'With $s = \\lfloor \\sqrt{50} \\rfloor = 7$, Dirichlet’s formula compresses $50$ divisor counts into just $7$ integer divisions: $2\\sum_{d=1}^7 \\lfloor 50/d \\rfloor - 7^2$.',
    steps: [
      {
        label: '1. Set s = ⌊√50⌋ = 7 and evaluate the 7 floor quotients',
        whyMove:
          'Set the hyperbola cutoff at $s = \\lfloor \\sqrt{50} \\rfloor = 7$ so we evaluate just $7$ integer quotients $\\lfloor 50/d \\rfloor$ instead of factoring all $50$ integers.',
        lines: [
          {
            math: '7^2 = 49 \\le 50 < 64 = 8^2 \\implies s = \\lfloor \\sqrt{50} \\rfloor = 7',
            reason: 'Pin the hyperbola cutoff $s$ to the floor (not ceiling) of $\\sqrt{50}$.',
          },
          {
            math: '\\left\\lfloor \\frac{50}{1} \\right\\rfloor = 50,\\; \\left\\lfloor \\frac{50}{2} \\right\\rfloor = 25,\\; \\left\\lfloor \\frac{50}{3} \\right\\rfloor = 16,\\; \\left\\lfloor \\frac{50}{4} \\right\\rfloor = 12,\\; \\left\\lfloor \\frac{50}{5} \\right\\rfloor = 10,\\; \\left\\lfloor \\frac{50}{6} \\right\\rfloor = 8,\\; \\left\\lfloor \\frac{50}{7} \\right\\rfloor = 7',
            reason: 'Evaluate each vertical column height $d = 1, \\dots, 7$ under the hyperbola $dq \\le 50$.',
          },
          {
            math: '\\sum_{d=1}^{7} \\left\\lfloor \\frac{50}{d} \\right\\rfloor = 50 + 25 + 16 + 12 + 10 + 8 + 7 = 128',
            reason: 'Sum the $7$ column heights to find the lattice count in one symmetric wing.',
            highlight: true,
          },
        ],
        math: ['s = \\lfloor \\sqrt{50} \\rfloor = 7, \\qquad \\sum_{d=1}^7 \\left\\lfloor \\frac{50}{d} \\right\\rfloor = 50 + 25 + 16 + 12 + 10 + 8 + 7 = 128'],
        note: 'Dirichlet’s Hyperbola Method reduces a $50$-term divisor sum to $7$ integer divisions: $50 + 25 + 16 + 12 + 10 + 8 + 7 = 128$.',
        isKeyManipulation: true,
        tag: 'sum-7',
        chips: [{ text: '$\\sum_{d=1}^7 \\lfloor 50/d \\rfloor = 128$', tone: 'blue', tag: 'sum-7' }],
      },
      {
        label: '2. Double and subtract the 7 × 7 overlap square',
        whyMove:
          'Double the vertical wing count to cover both symmetric strips of $dq \\le 50$, then subtract the double-counted $7 \\times 7$ corner square via Theorem 7.9.',
        lines: [
          {
            math: '\\sum_{k=1}^{50} \\tau(k) = 2\\sum_{d=1}^{7} \\left\\lfloor \\frac{50}{d} \\right\\rfloor - 7^2',
            reason: 'Apply Dirichlet’s Hyperbola Method (Thm 7.9) at $50$ with $s = 7$.',
          },
          {
            math: '\\sum_{k=1}^{50} \\tau(k) = 2(128) - 49 = 256 - 49 = 207',
            reason: 'Remove the $49$ overlap pairs in $\\{1, \\dots, 7\\}^2$ to obtain $207$.',
            highlight: true,
          },
        ],
        math: ['\\sum_{k=1}^{50} \\tau(k) = 2 \\sum_{d=1}^7 \\left\\lfloor \\frac{50}{d} \\right\\rfloor - 7^2 = 2(128) - 49 = 256 - 49 = 207'],
        note: 'By Thm 7.9, the two symmetric wings of $dq \\le 50$ ($d \\le 7$ and $q \\le 7$) overlap on the square $\\{1, \\dots, 7\\}^2$ of size $49$, yielding $207$.',
        isKeyManipulation: true,
        tag: 'dir-207',
        chips: [{ text: '$\\sum_{k=1}^{50} \\tau(k) = 207$', tone: 'gold', tag: 'dir-207' }],
      },
      {
        label: '3. Parity check via Thm 6.3(2) (squares have odd τ)',
        whyMove:
          'Cross-check the arithmetic with Theorem 6.3(2): only perfect squares have odd $\\tau(k)$, so the total sum must match the parity of the count of squares up to $50$.',
        lines: [
          {
            math: '\\tau(k) \\equiv 1 \\pmod{2} \\iff k \\text{ is a perfect square} \\quad (\\text{Thm 6.3(2)})',
            reason: 'Non-square integers pair distinct divisors $d \\neq k/d$, contributing $0 \\pmod{2}$.',
          },
          {
            math: '\\sum_{k=1}^{50} \\tau(k) \\equiv \\#\\{1^2, 2^2, \\dots, 7^2\\} = 7 \\equiv 1 \\pmod{2}, \\qquad 207 \\equiv 1 \\pmod{2}',
            reason: 'Both sides are odd, confirming that the overlap square $7^2 = 49$ was properly subtracted.',
            highlight: true,
          },
        ],
        math: ['\\sum_{k=1}^{50} \\tau(k) \\equiv \\#\\{\\text{squares } \\le 50\\} = \\lfloor \\sqrt{50} \\rfloor = 7 \\equiv 1 \\pmod{2}, \\qquad 207 \\equiv 1 \\pmod{2} \\; \\checkmark'],
        note: 'Because $\\tau(k)$ is odd if and only if $k$ is a perfect square, the sum shares parity with $s = \\lfloor \\sqrt{50} \\rfloor = 7$, matching $2\\sum - s^2 \\equiv s^2 \\equiv s \\pmod{2}$.',
        tag: 'parity-check',
        chips: [{ text: '$207 \\equiv 7 \\equiv 1 \\pmod 2$ ✓', tone: 'green', tag: 'parity-check' }],
      },
    ],
    takeaway:
      'Dirichlet’s identity $\\sum_{k=1}^n \\tau(k) = 2\\sum_{d=1}^s \\lfloor n/d \\rfloor - s^2$ includes a built-in parity check: the total must have the same parity as $s = \\lfloor \\sqrt{n} \\rfloor$.',
    pitfall:
      'Forgetting to subtract the $7 \\times 7$ overlap square gives $256$, which is even and immediately fails the parity check $\\lfloor \\sqrt{50} \\rfloor = 7 \\equiv 1 \\pmod{2}$.\n\nLikewise, summing up to $\\lceil \\sqrt{50} \\rceil = 8$ instead of $\\lfloor \\sqrt{50} \\rfloor = 7$ yields $2(128 + 6) - 64 = 204$, because the $8 \\times 8$ square over-subtracts pairs with $dq > 50$.',
    relations: [
      { kind: 'requires', target: '6/thm-6.3' },
      { kind: 'requires', target: '7/thm-7.9' },
    ],
  },

  // =========================================================================
  // LEVEL 2: ISI / CMI ENTRANCE PYQs & CONTESTS (8: 6 Official PYQs + 2 Contests)
  // =========================================================================
  {
    id: 'l2.1',
    chapter: 7,
    badge: 'L2.1',
    title: 'Iterated Floor–Square-Root Map Hits a Square',
    kind: 'L2',
    stage: 'L2',
    mode: 'live',
    liveModuleId: 'offset-floor-descent',
    isPyq: true,
    priority: 'essential',
    source: 'CMI 2017 B4',
    bookFigure: 'Fig 7.7 · Two-Step Offset Descent of f(n) = n + ⌊√n⌋ from n = 15',
    page: 271,
    statement:
      'Define $f : \\mathbb{Z}_{>0} \\to \\mathbb{Z}_{>0}$ by $f(n) = n + \\lfloor \\sqrt{n} \\rfloor$. Prove that for every starting integer $n \\in \\mathbb{Z}_{>0}$, repeatedly applying $f$ eventually reaches a perfect square.',
    hint:
      'Write $n$ relative to the squares $k^2 \\le n < (k + 1)^2$ by splitting the interval into $[k^2, k^2 + k]$ and $[k^2 + k + 1, (k + 1)^2 - 1]$. Track how the distance above $k^2 + k$ changes after one or two applications of $f$.',
    keyIdea:
      'Since $\\lfloor \\sqrt{n} \\rfloor = k$ is constant on $[k^2, (k + 1)^2 - 1]$, split that block into its lower half $k^2 + r$ ($0 \\le r \\le k$) and upper half $k^2 + k + t$ ($1 \\le t \\le k$).\n\nFrom the upper half, $f$ sends $n$ to $(k + 1)^2 + (t - 1)$, landing on a square when $t = 1$ and otherwise returning to the next upper half in two steps with $t$ reduced by $1$.',
    steps: [
      {
        label: '1. Decompose [k², (k + 1)² − 1] into lower and upper halves',
        whyMove:
          'Because $\\lfloor \\sqrt{n} \\rfloor = k$ stays constant across $[k^2, (k + 1)^2 - 1]$, splitting that block at its midpoint $k^2 + k$ separates points that stay inside the $k$-block from points that cross $(k + 1)^2$.',
        lines: [
          {
            math: 'k := \\lfloor \\sqrt{n} \\rfloor \\iff k^2 \\le n \\le (k + 1)^2 - 1 = k^2 + 2k',
            reason: 'Def 7.1 places every positive integer $n$ inside a unique square block $[k^2, k^2 + 2k]$ of size $2k + 1$.',
          },
          {
            math: '[k^2,\\; k^2 + 2k] = \\underbrace{\\{k^2 + r : 0 \\le r \\le k\\}}_{\\text{lower half}} \\sqcup \\underbrace{\\{k^2 + k + t : 1 \\le t \\le k\\}}_{\\text{upper half}}',
            reason: 'Adding $k$ keeps the lower half within $[k^2, k^2 + 2k]$, whereas it sends the upper half past $(k + 1)^2$.',
            highlight: true,
          },
        ],
        math: ['k := \\lfloor \\sqrt{n} \\rfloor \\implies n \\in [k^2,\\; k^2 + 2k] = \\underbrace{\\{k^2 + r : 0 \\le r \\le k\\}}_{\\text{lower half}} \\sqcup \\underbrace{\\{k^2 + k + t : 1 \\le t \\le k\\}}_{\\text{upper half}}'],
        note: 'On the entire block $[k^2, k^2 + 2k]$, the step size $\\lfloor \\sqrt{n} \\rfloor = k$ is constant, cleanly splitting the block at $k^2 + k$.',
        tag: 'split',
        chips: [{ text: 'Lower $k^2+r$ vs. Upper $k^2+k+t$', tone: 'blue', tag: 'split' }],
      },
      {
        label: '2. Lower half either is a square or enters the upper half in 1 step',
        whyMove:
          'Clear the lower half in one step: either $r = 0$ is already a square, or adding $k$ moves $k^2 + r$ straight into the upper half of the same block.',
        lines: [
          {
            math: 'r = 0 \\implies n = k^2 \\quad (\\text{already a perfect square})',
            reason: 'Zero offset means the iterate is already on a square, finishing immediately.',
          },
          {
            math: '1 \\le r \\le k \\implies f(k^2 + r) = (k^2 + r) + k = k^2 + k + r \\quad (t = r \\in \\{1, \\dots, k\\})',
            reason: 'Since $\\lfloor \\sqrt{k^2 + r} \\rfloor = k$, one application of $f$ enters the upper half with offset $t = r$, reducing the problem without loss of generality to an upper-half iterate $n = k^2 + k + t$ ($1 \\le t \\le k$).',
            highlight: true,
          },
        ],
        math: ['r = 0 \\implies n = k^2 \\; (\\text{done}); \\qquad 1 \\le r \\le k \\implies f(k^2 + r) = k^2 + k + r \\; (\\text{upper half with } t = r)'],
        note: 'Thus without loss of generality we may assume our iterate lies in the upper half $n = k^2 + k + t$ with offset $1 \\le t \\le k$.',
        tag: 'enter',
        chips: [{ text: '$f(k^2+r) = k^2+k+r$', tone: 'green', tag: 'enter' }],
      },
      {
        label: '3. Upper half drops offset t by 1 every two steps (monovariant)',
        whyMove:
          'Track an upper-half point $k^2 + k + t$ across two applications of $f$: crossing $(k + 1)^2$ absorbs $2k + 1$ instead of $2k$, shaving $1$ off the offset $t$ to create a strict positive-integer monovariant.',
        lines: [
          {
            math: 'f(k^2 + k + t) = (k^2 + k + t) + k = k^2 + 2k + t = (k + 1)^2 + (t - 1)',
            reason: 'Rewrite $k^2 + 2k + 1 = (k + 1)^2$ to measure the exact overshoot past the next square.',
          },
          {
            math: 't = 1 \\implies f(n) = (k + 1)^2 \\quad (\\text{hits a perfect square})',
            reason: 'When the upper-half offset reaches $1$, one step lands on $(k + 1)^2$.',
          },
          {
            math: '2 \\le t \\le k \\implies 1 \\le t - 1 < k + 1 \\implies \\lfloor \\sqrt{f(n)} \\rfloor = k + 1',
            reason: 'For $t \\ge 2$, the iterate $f(n)$ sits in the lower half of the $(k + 1)$-block.',
          },
          {
            math: 'f^2(n) = (k + 1)^2 + (t - 1) + (k + 1) = (k + 1)^2 + (k + 1) + (t - 1)',
            reason: 'Applying $f$ once more returns to the next upper half with $(k, t) \\mapsto (k + 1, t - 1)$.',
            highlight: true,
          },
        ],
        math: [
          'f(k^2 + k + t) = k^2 + 2k + t = (k + 1)^2 + (t - 1)',
          't = 1 \\implies f(n) = (k + 1)^2 \\; (\\text{perfect square}); \\qquad 2 \\le t \\le k \\implies \\lfloor \\sqrt{f(n)} \\rfloor = k + 1 \\implies f^2(n) = (k + 1)^2 + (k + 1) + (t - 1)',
        ],
        note: 'When $t \\ge 2$, we have $1 \\le t - 1 < k + 1$, so $f(n)$ sits in the lower half of the $(k+1)$-block, and applying $f$ once more lands in the $(k+1)$-upper half with offset $t - 1$.',
        isKeyManipulation: true,
        tag: 'mono',
        chips: [{ text: 'Offset $t \\mapsto t - 1$ every 2 steps', tone: 'red', tag: 'mono' }],
      },
      {
        label: '4. Well-Ordering finishes in exactly 2t − 1 steps',
        whyMove:
          'Iterate the two-step descent $(k, t) \\mapsto (k + 1, t - 1)$ until $t$ drops to $1$, then take one final step to read off the exact destination square and total step count.',
        lines: [
          {
            math: 'f^{2(t - 1)}(k^2 + k + t) = (k + t - 1)^2 + (k + t - 1) + 1',
            reason: 'Since the positive integer offset $t$ decreases by $1$ every two iterations, repeating Step 3 a total of $t - 1$ times ($0$ cycles if $t = 1$) raises the block index to $k + t - 1$ and lowers the offset to $1$.',
          },
          {
            math: 'f^{2t - 1}(k^2 + k + t) = \\bigl((k + t - 1) + 1\\bigr)^2 = (k + t)^2',
            reason: 'One final step from offset $1$ lands on $(k + t)^2$ (e.g., $15 = 3^2 + 3 + 3 \\xrightarrow{5 \\text{ steps}} 36 = 6^2$).',
            highlight: true,
          },
        ],
        math: ['f^{2t - 1}(k^2 + k + t) = (k + t)^2 \\qquad (\\text{e.g. } 15 \\to 18 \\to 22 \\to 26 \\to 31 \\to 36 = 6^2)'],
        note: 'Since the positive integer offset $t$ decreases by $1$ every two iterations, after $t - 1$ two-step cycles it reaches $t = 1$ at block $k + t - 1$, and one final step hits $(k + t)^2$.',
        isKeyManipulation: true,
        tag: 'hit',
        chips: [{ text: '$f^{2t-1}(k^2+k+t) = (k+t)^2$', tone: 'gold', tag: 'hit' }],
      },
    ],
    takeaway:
      'To analyze dynamics involving $\\lfloor \\sqrt{n} \\rfloor$, track $(k, \\text{offset})$ relative to consecutive squares $k^2$ and $(k+1)^2$: once the offset decreases strictly as a positive integer, termination is guaranteed.',
    pitfall:
      'Tracking only the raw distance $n - k^2$ fails to give a monovariant because $n - k^2$ jumps up by $k$ whenever $n$ crosses from the lower half into the upper half; for instance, $18 = 4^2 + 2 \\to 22 = 4^2 + 6$ raises $n - k^2$ from $2$ to $6$.\n\nYou must split $[k^2, k^2 + 2k]$ at $k^2 + k$ and track the upper-half offset $t$ across two-step cycles.',
    relations: [
      { kind: 'requires', target: '7/def-7.1' },
    ],
  },
  {
    id: 'l2.2',
    chapter: 7,
    badge: 'L2.2',
    title: 'Integral Part of (9 + √80)²⁰',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    isPyq: true,
    source: 'ISI UGA 2023 Q20',
    page: 272,
    statement:
      'What is the integral part $[(9 + \\sqrt{80})^{20}]$ (where $[x] = \\lfloor x \\rfloor$)?\n(A) $(9 + \\sqrt{80})^{20} + (9 - \\sqrt{80})^{20}$  (B) $(9 + \\sqrt{80})^{20} - (9 - \\sqrt{80})^{20}$  (C) $(9 + \\sqrt{80})^{20} + (9 - \\sqrt{80})^{20} - 1$  (D) $(9 + \\sqrt{80})^{20} - (9 - \\sqrt{80})^{20} - 1$.',
    hint:
      'Let $\\alpha = 9 + \\sqrt{80}$ and check the size of its conjugate $\\beta = 9 - \\sqrt{80}$. Combine the fact that $\\alpha^{20} + \\beta^{20}$ is an integer with $0 < \\beta^{20} < 1$ via Theorem 7.11.',
    keyIdea:
      'Pair $\\alpha = 9 + \\sqrt{80}$ with its conjugate $\\beta = 9 - \\sqrt{80} = \\frac{1}{9 + \\sqrt{80}} \\in (0, 1)$. Because $\\alpha^{20} + \\beta^{20}$ is an integer and $0 < \\beta^{20} < 1$, Thm 7.11(1) gives $[\\alpha^{20}] = \\alpha^{20} + \\beta^{20} - 1$.',
    steps: [
      {
        label: '1. Form the Pell-unit conjugate β = 9 − √80 ∈ (0, 1)',
        whyMove:
          'Spot $9^2 - 80 = 1$: this is a Pell unit, so the algebraic conjugate $\\beta = 9 - \\sqrt{80}$ equals the reciprocal $1/\\alpha$ and lies strictly inside $(0, 1)$.',
        lines: [
          {
            math: '\\alpha := 9 + \\sqrt{80}, \\qquad \\beta := 9 - \\sqrt{80}',
            reason: 'Introduce the conjugate pair around the quadratic irrational $\\sqrt{80}$.',
          },
          {
            math: '\\alpha\\beta = 9^2 - 80 = 1 \\implies \\beta = \\frac{1}{9 + \\sqrt{80}} \\in (0, 1) \\implies 0 < \\beta^{20} < 1',
            reason: 'Since $\\alpha > 17$, its reciprocal $\\beta$ sits strictly in $(0, 1)$, so $0 < \\beta^{20} < 1$.',
            highlight: true,
          },
        ],
        math: ['\\alpha = 9 + \\sqrt{80}, \\qquad \\beta = 9 - \\sqrt{80} = \\frac{81 - 80}{9 + \\sqrt{80}} = \\frac{1}{9 + \\sqrt{80}} \\in (0, 1)'],
        note: 'Because $9^2 - 80 = 1$, $\\beta$ is the reciprocal of $\\alpha > 17$, so $0 < \\beta^{20} < 1$.',
        tag: 'beta-01',
        chips: [{ text: '$0 < \\beta = 9 - \\sqrt{80} < 1$', tone: 'blue', tag: 'beta-01' }],
      },
      {
        label: '2. Binomial cancellation forces S₂₀ = α²⁰ + β²⁰ ∈ ℤ',
        whyMove:
          'Add $\\alpha^{20}$ and $\\beta^{20}$ rather than subtracting them so every odd power of $\\sqrt{80}$ cancels out and leaves an exact integer $S_{20}$.',
        lines: [
          {
            math: 'S_{20} := \\alpha^{20} + \\beta^{20} = \\sum_{k=0}^{20} \\binom{20}{k} 9^{20-k} (\\sqrt{80})^k \\bigl(1 + (-1)^k\\bigr)',
            reason: 'Apply the Binomial Theorem to both $(9 + \\sqrt{80})^{20}$ and $(9 - \\sqrt{80})^{20}$.',
          },
          {
            math: 'S_{20} = 2\\sum_{j=0}^{10} \\binom{20}{2j} 9^{20-2j} 80^j \\in 2\\mathbb{Z} \\subset \\mathbb{Z}',
            reason: 'Odd-$k$ terms vanish ($1 + (-1)^k = 0$), while even-$k$ terms turn $(\\sqrt{80})^{2j}$ into $80^j$ (Thm 7.11).',
            highlight: true,
          },
        ],
        math: ['S_{20} = (9 + \\sqrt{80})^{20} + (9 - \\sqrt{80})^{20} = 2\\sum_{j=0}^{10} \\binom{20}{2j} 9^{20-2j} 80^j \\in \\mathbb{Z}'],
        note: 'Pairing $\\alpha = 9 + \\sqrt{80}$ with its conjugate $\\beta = 9 - \\sqrt{80}$ cancels every odd power of $\\sqrt{80}$, leaving an even integer $S_{20} = \\alpha^{20} + \\beta^{20}$.',
        isKeyManipulation: true,
        tag: 'sum-int',
        chips: [{ text: '$S_{20} = \\alpha^{20} + \\beta^{20} \\in \\mathbb{Z}$', tone: 'green', tag: 'sum-int' }],
      },
      {
        label: '3. Subtract β²⁰ ∈ (0, 1) to lock the floor: Option (C)',
        whyMove:
          'Rewrite $\\alpha^{20} = S_{20} - \\beta^{20}$ and use $0 < \\beta^{20} < 1$ to trap $\\alpha^{20}$ strictly between the consecutive integers $S_{20} - 1$ and $S_{20}$.',
        lines: [
          {
            math: '0 < \\beta^{20} < 1 \\implies S_{20} - 1 < S_{20} - \\beta^{20} = \\alpha^{20} < S_{20}',
            reason: 'Subtracting a quantity in $(0, 1)$ from the integer $S_{20}$ lands inside $(S_{20} - 1, S_{20})$.',
          },
          {
            math: '\\left[(9 + \\sqrt{80})^{20}\\right] = S_{20} - 1 = (9 + \\sqrt{80})^{20} + (9 - \\sqrt{80})^{20} - 1 \\quad \\text{(Option C)}',
            reason: 'By Thm 7.11(1) and Def 7.1, the integral part equals $S_{20} - 1$, selecting Option (C).',
            highlight: true,
          },
        ],
        math: ['S_{20} - 1 < \\alpha^{20} = S_{20} - \\beta^{20} < S_{20} \\implies \\left[(9 + \\sqrt{80})^{20}\\right] = (9 + \\sqrt{80})^{20} + (9 - \\sqrt{80})^{20} - 1'],
        note: 'Because $0 < \\beta^{20} < 1$, subtracting $\\beta^{20}$ from the integer $S_{20}$ lands just below $S_{20}$, fixing the floor at $S_{20} - 1 = (9 + \\sqrt{80})^{20} + (9 - \\sqrt{80})^{20} - 1$, option (C).',
        isKeyManipulation: true,
        tag: 'opt-c',
        chips: [{ text: 'Answer: (C)', tone: 'gold', tag: 'opt-c' }],
      },
    ],
    takeaway:
      'Whenever $a^2 - d = 1$, the conjugate $\\beta = a - \\sqrt{d} = 1/(a + \\sqrt{d})$ lies in $(0, 1)$, so $\\lfloor (a + \\sqrt{d})^n \\rfloor = (a + \\sqrt{d})^n + (a - \\sqrt{d})^n - 1$ for every $n \\ge 1$.',
    pitfall:
      'Choosing Option (A), $(9 + \\sqrt{80})^{20} + (9 - \\sqrt{80})^{20}$, overlooks that adding $\\beta^{20} \\in (0, 1)$ rounds upward to the ceiling $\\lceil \\alpha^{20} \\rceil = S_{20}$ rather than the floor $S_{20} - 1$.\n\nMeanwhile, Option (B), $(9 + \\sqrt{80})^{20} - (9 - \\sqrt{80})^{20}$, is not even an integer: it cancels the rational terms and leaves an irrational multiple of $\\sqrt{80}$.',
    relations: [
      { kind: 'requires', target: '7/thm-7.11' },
      { kind: 'motivates', target: '7/l2.3' },
    ],
  },
  {
    id: 'l2.3',
    chapter: 7,
    badge: 'L2.3',
    title: 'Limit of Fractional Parts {(3 + 2√2)ⁿ}',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    isPyq: true,
    priority: 'essential',
    source: 'ISI UGA 2021 Q29',
    page: 273,
    statement:
      'Find $\\displaystyle \\lim_{n \\to \\infty} \\left\\{ (3 + 2\\sqrt{2})^n \\right\\}$, where $\\{x\\} = x - \\lfloor x \\rfloor$ denotes the fractional part of $x$.\n(A) $0$  (B) $1$  (C) $1/2$  (D) The limit does not exist.',
    hint:
      'Rewrite $2\\sqrt{2} = \\sqrt{8}$ and pair $\\alpha = 3 + \\sqrt{8}$ with its conjugate $\\beta = 3 - \\sqrt{8} \\in (0, 1)$. Express $\\{\\alpha^n\\}$ in terms of $\\beta^n$ using $\\alpha^n + \\beta^n \\in \\mathbb{Z}$, then let $n \\to \\infty$.',
    keyIdea:
      'Write $\\alpha = 3 + 2\\sqrt{2} = 3 + \\sqrt{8}$ and $\\beta = 3 - \\sqrt{8} \\in (0, 1)$. Then $\\alpha^n + \\beta^n \\in \\mathbb{Z}$ gives $\\{\\alpha^n\\} = 1 - \\beta^n \\to 1$ as $n \\to \\infty$.',
    steps: [
      {
        label: '1. Pair α = 3 + √8 with its conjugate β = 3 − √8 ∈ (0, 1)',
        whyMove:
          'Fold $2$ under the radical as $2\\sqrt{2} = \\sqrt{8}$ so $3^2 - 8 = 1$ reveals a positive tiny conjugate $\\beta = 3 - \\sqrt{8} \\in (0, 1)$ whose powers decay to $0$.',
        lines: [
          {
            math: '\\alpha := 3 + 2\\sqrt{2} = 3 + \\sqrt{8}, \\qquad \\beta := 3 - 2\\sqrt{2} = 3 - \\sqrt{8}',
            reason: 'Rewrite $2\\sqrt{2} = \\sqrt{8}$ to match the $a \\pm \\sqrt{b}$ template of Thm 7.11.',
          },
          {
            math: '\\alpha\\beta = 3^2 - 8 = 1 \\implies 0 < \\beta = \\frac{1}{3 + 2\\sqrt{2}} < 1 \\implies 0 < \\beta^n < 1',
            reason: 'Since $\\alpha > 5$, its reciprocal $\\beta$ sits strictly in $(0, 1)$, so $0 < \\beta^n < 1$ for every $n \\ge 1$.',
            highlight: true,
          },
        ],
        math: ['\\alpha = 3 + 2\\sqrt{2} = 3 + \\sqrt{8}, \\qquad \\beta = 3 - \\sqrt{8} = \\frac{1}{3 + 2\\sqrt{2}} \\in (0, 1)'],
        note: 'Since $3^2 - 8 = 1$, the conjugate $\\beta = 3 - \\sqrt{8} = 1/(3 + \\sqrt{8}) \\approx 0.1716$ lies strictly in $(0, 1)$, so $\\beta^n$ decays exponentially to $0$.',
        tag: 'pell-pair',
        chips: [{ text: '$0 < \\beta = 3 - 2\\sqrt{2} < 1$', tone: 'blue', tag: 'pell-pair' }],
      },
      {
        label: '2. Express {αⁿ} = 1 − βⁿ via Thm 7.11(1)',
        whyMove:
          'Use the integer power sum $S_n = \\alpha^n + \\beta^n$ to decompose $\\alpha^n$ into an integer plus a number in $(0, 1)$, exposing the exact closed form for $\\{\\alpha^n\\}$.',
        lines: [
          {
            math: 'S_n := \\alpha^n + \\beta^n \\in 2\\mathbb{Z} \\implies \\alpha^n = (S_n - 1) + (1 - \\beta^n)',
            reason: 'By Thm 7.11, $S_n$ is an integer; rewrite $S_n - \\beta^n$ so the residual sits inside $(0, 1)$.',
          },
          {
            math: '0 < \\beta^n < 1 \\implies 0 < 1 - \\beta^n < 1 \\implies \\{\\alpha^n\\} = 1 - \\beta^n',
            reason: 'Uniqueness of the floor–fractional split (Def 7.1) identifies $\\{\\alpha^n\\} = 1 - \\beta^n$ (Thm 7.11(1)), showing $\\alpha^n$ approaches the integer $S_n$ strictly from below.',
            highlight: true,
          },
        ],
        math: ['\\alpha^n + \\beta^n \\in \\mathbb{Z},\\; 0 < \\beta^n < 1 \\implies \\alpha^n = (\\alpha^n + \\beta^n - 1) + (1 - \\beta^n) \\implies \\{\\alpha^n\\} = 1 - \\beta^n'],
        note: 'Because $0 < 1 - \\beta^n < 1$, the exact fractional part is $1 - \\beta^n$, approaching an integer strictly from below.',
        isKeyManipulation: true,
        tag: 'frac-exact',
        chips: [{ text: '$\\{\\alpha^n\\} = 1 - \\beta^n$', tone: 'green', tag: 'frac-exact' }],
      },
      {
        label: '3. Take the limit as n → ∞: Option (B)',
        whyMove:
          'Send $n \\to \\infty$ in $1 - \\beta^n$: because $\\alpha^n$ approaches an integer strictly from below, the fractional part converges to $1$ rather than $0$.',
        lines: [
          {
            math: '0 < \\beta < 1 \\implies \\lim_{n \\to \\infty} \\beta^n = 0',
            reason: 'Geometric powers of a fixed constant in $(0, 1)$ decay to $0$.',
          },
          {
            math: '\\lim_{n \\to \\infty} \\left\\{(3 + 2\\sqrt{2})^n\\right\\} = \\lim_{n \\to \\infty} (1 - \\beta^n) = 1 - 0 = 1 \\quad \\text{(Option B)}',
            reason: 'Subtracting the vanishing tail from $1$ yields the exact limit $1$, selecting Option (B).',
            highlight: true,
          },
        ],
        math: ['0 < \\beta < 1 \\implies \\lim_{n \\to \\infty} \\beta^n = 0 \\implies \\lim_{n \\to \\infty} \\left\\{ (3 + 2\\sqrt{2})^n \\right\\} = 1 - 0 = 1'],
        note: 'Do not guess $0$ merely because $\\alpha^n$ gets close to an integer: approaching an integer from below sends the fractional part to $1$, which is Option (B).',
        isKeyManipulation: true,
        tag: 'lim-one',
        chips: [{ text: 'Answer: (B) $1$ (not $0$)', tone: 'gold', tag: 'lim-one' }],
      },
    ],
    pitfall:
      'When $\\alpha^n$ approaches an integer $N$ from below as $N - \\varepsilon$, its fractional part is $1 - \\varepsilon \\to 1$, not $0$.\n\nWhen $\\beta < 0$, the fractional part alternates between $1 - |\\beta|^n \\to 1$ for even $n$ and $|\\beta|^n \\to 0$ for odd $n$, so the limit does not exist.',
    takeaway:
      'For any Pisot unit $\\alpha = a + \\sqrt{d}$ with conjugate $\\beta = a - \\sqrt{d} \\in (0, 1)$, $\\{\\alpha^n\\} = 1 - \\beta^n \\to 1$ monotonically as $n \\to \\infty$.',
    relations: [
      { kind: 'requires', target: '7/thm-7.11' },
    ],
  },
  {
    id: 'l2.4',
    chapter: 7,
    badge: 'L2.4',
    title: 'Real Solutions of |2x − [x]| = 4',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    isPyq: true,
    source: 'ISI UGA 2020 Q12 / 2016 Model UGA Q7',
    page: 273,
    statement:
      'How many real solutions $x \\in \\mathbb{R}$ does the equation $|2x - [x]| = 4$ have (where $[x] = \\lfloor x \\rfloor$)?\n(A) $4$  (B) $2$  (C) $3$  (D) $0$.',
    hint:
      'Decompose $x = n + f$ with $n \\in \\mathbb{Z}$ and $f \\in [0, 1)$ so $2x - \\lfloor x \\rfloor$ simplifies to $n + 2f$. Solve $n + 2f = 4$ and $n + 2f = -4$ separately under the constraint $0 \\le 2f < 2$.',
    keyIdea:
      'Write $x = n + f$ with $n \\in \\mathbb{Z}$ and $f \\in [0, 1)$. Then $2x - [x] = n + 2f$, so $|n + 2f| = 4$ splits into two intervals $4 - n \\in [0, 2)$ and $-4 - n \\in [0, 2)$, giving two integer values of $n$ in each case.',
    steps: [
      {
        label: '1. Substitute x = n + f (n ∈ ℤ, 0 ≤ f < 1)',
        whyMove:
          'Decompose $x = n + f$ ($n \\in \\mathbb{Z}, 0 \\le f < 1$) instead of doing sign casework on $[x]$: this handles negative floors without error and reduces $2x - [x]$ to $n + 2f$.',
        lines: [
          {
            math: 'x = n + f \\qquad (n := [x] \\in \\mathbb{Z},\\; f := \\{x\\} \\in [0, 1))',
            reason: 'Use the canonical split (Def 7.1), which holds identically for positive and negative $x$.',
          },
          {
            math: '2x - [x] = 2(n + f) - n = n + 2f \\implies |n + 2f| = 4 \\iff n + 2f = \\pm 4',
            reason: 'Substitute $x = n + f$ and split the absolute value into $+4$ and $-4$, keeping $0 \\le 2f < 2$ to restrict $n$ to just two integers per sign.',
            highlight: true,
          },
        ],
        math: ['2x - [x] = 2(n + f) - n = n + 2f \\implies |n + 2f| = 4 \\iff n + 2f = \\pm 4'],
        note: 'Splitting $x = n + f$ separates the integer part $n$ from the fractional part $f \\in [0, 1)$, so $2f \\in [0, 2)$ restricts $n$ to just two integers per sign.',
        tag: 'sub-nf',
        chips: [{ text: '$n + 2f = \\pm 4,\\; 0 \\le 2f < 2$', tone: 'blue', tag: 'sub-nf' }],
      },
      {
        label: '2. Case 1: n + 2f = +4 gives 2 solutions',
        whyMove:
          'Isolate $2f = 4 - n$ inside the half-open interval $[0, 2)$ so every valid integer $n$ produces a unique fractional part $f = (4 - n)/2 \\in [0, 1)$.',
        lines: [
          {
            math: '2f = 4 - n \\in [0, 2) \\iff 0 \\le 4 - n < 2 \\iff 2 < n \\le 4',
            reason: 'Enforce $0 \\le 2f < 2$ to isolate the permissible integers $n$.',
          },
          {
            math: 'n \\in \\{3, 4\\} \\implies (n, f) \\in \\{(3, 0.5),\\; (4, 0)\\} \\implies x \\in \\{3.5,\\; 4\\}',
            reason: 'Each integer $n = 3, 4$ recovers a valid root $x = n + f$ (check: $|7 - 3| = 4$ and $|8 - 4| = 4$).',
            highlight: true,
          },
        ],
        math: [
          '0 \\le 4 - n < 2 \\iff 2 < n \\le 4 \\implies n \\in \\{3, 4\\}',
          '(n, f) \\in \\{(3, 0.5),\\; (4, 0)\\} \\implies x = n + f \\in \\{3.5,\\; 4\\}',
        ],
        note: 'Only $n = 3$ ($2f = 1 \\implies x = 3.5$) and $n = 4$ ($2f = 0 \\implies x = 4$) keep $2f = 4 - n$ inside $[0, 2)$, and plugging both back in confirms $|7 - 3| = 4$ and $|8 - 4| = 4$.',
        isKeyManipulation: true,
        tag: 'case-pos',
        chips: [{ text: 'Case $+4$: $x \\in \\{3.5, 4\\}$', tone: 'green', tag: 'case-pos' }],
      },
      {
        label: '3. Case 2: n + 2f = −4 gives 2 negative solutions: Option (A)',
        whyMove:
          'Apply the same half-open bound $0 \\le 2f < 2$ to $2f = -4 - n$, letting the algebra locate the asymmetric negative root $x = -4.5$ cleanly.',
        lines: [
          {
            math: '2f = -4 - n \\in [0, 2) \\iff 0 \\le -4 - n < 2 \\iff -6 < n \\le -4',
            reason: 'Strictness on $2f < 2$ excludes $n = -6$, leaving $n \\in \\{-5, -4\\}$.',
          },
          {
            math: 'n = -5 \\implies f = 0.5,\\; x = -4.5; \\qquad n = -4 \\implies f = 0,\\; x = -4',
            reason: 'Verify negative floors: $[-4.5] = -5$ gives $|2(-4.5) - (-5)| = 4$ and $[-4] = -4$ gives $|-8 + 4| = 4$.',
          },
          {
            math: 'x \\in \\{-4.5,\\; -4,\\; 3.5,\\; 4\\} \\implies 4 \\text{ real solutions (Option A)}',
            reason: 'Combining both cases yields $4$ distinct real solutions, matching Option (A).',
            highlight: true,
          },
        ],
        math: [
          '0 \\le -4 - n < 2 \\iff -6 < n \\le -4 \\implies n \\in \\{-5, -4\\}',
          '(n, f) \\in \\{(-5, 0.5),\\; (-4, 0)\\} \\implies x = n + f \\in \\{-4.5,\\; -4\\}',
        ],
        note: 'Check the negative floor carefully: $[-4.5] = -5$, so $|2(-4.5) - (-5)| = |-9 + 5| = 4$; $[-4] = -4$, so $|-8 + 4| = 4$. That gives $4$ solutions in total, Option (A).',
        isKeyManipulation: true,
        tag: 'case-neg',
        chips: [{ text: 'Case $-4$: $x \\in \\{-4.5, -4\\} \\implies 4$ total (A)', tone: 'gold', tag: 'case-neg' }],
      },
    ],
    pitfall:
      'For negative $x$, do not write $[-4.5] = -4$ or assume the solution set is symmetric under $x \\mapsto -x$: floor rounds leftward toward $-\\infty$, so $[-4.5] = -5$ ($f = 0.5 \\ge 0$) gives a valid root, whereas $x = -3.5$ gives $|2(-3.5) - (-4)| = 3 \\neq 4$.',
    takeaway:
      'Replacing $x$ with $n + f$ ($n \\in \\mathbb{Z}, f \\in [0, 1)$) automatically respects negative floors without sign errors and turns any linear equation in $x$ and $\\lfloor x \\rfloor$ into a 2-line integer count.',
    relations: [
      { kind: 'requires', target: '7/def-7.1' },
    ],
  },
  {
    id: 'l2.5',
    chapter: 7,
    badge: 'L2.5',
    title: '2020th Term of the Self-Repeating Sequence',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    isPyq: true,
    priority: 'essential',
    source: 'ISI UGA 2020 Q14',
    page: 274,
    statement:
      'Consider the sequence $1, 2, 2, 3, 3, 3, 4, 4, 4, 4, \\dots$, where every positive integer $k$ appears exactly $k$ consecutive times. What is the $2020$-th term of this sequence?\n(A) $62$  (B) $63$  (C) $64$  (D) $65$.',
    hint:
      'Compute the cumulative index at the end of block $k$ as the triangular number $T_k = \\frac{k(k + 1)}{2}$. Find the unique integer $k$ satisfying $T_{k-1} < 2020 \\le T_k$.',
    keyIdea:
      'The cumulative length of blocks $1$ through $k$ is the triangular number $T_k = \\frac{k(k+1)}{2}$, so the $n$-th term equals $k$ if and only if $T_{k-1} < n \\le T_k$. Checking near $\\sqrt{4040}$ gives $T_{63} = 2016 < 2020 \\le 2080 = T_{64}$.',
    steps: [
      {
        label: '1. Locate block k via triangular numbers Tₖ = k(k + 1)/2',
        whyMove:
          'Because block $k$ has length $k$, cumulative block lengths are triangular numbers $T_k = k(k + 1)/2$, translating the $n$-th term directly into the block-index inequality $T_{k-1} < n \\le T_k$.',
        lines: [
          {
            math: 'T_k := 1 + 2 + \\dots + k = \\frac{k(k + 1)}{2} \\qquad (T_0 := 0)',
            reason: 'The first $k$ blocks together occupy the first $T_k$ positions of the sequence.',
          },
          {
            math: 'a_n = k \\iff T_{k-1} < n \\le T_k',
            reason: 'Position $n$ lies inside block $k$ iff it exceeds the end of block $k - 1$ and does not exceed $T_k$.',
            highlight: true,
          },
        ],
        math: ['T_k = 1 + 2 + \\dots + k = \\frac{k(k + 1)}{2}, \\qquad a_n = k \\iff T_{k-1} < n \\le T_k'],
        note: 'Because the number $k$ repeats $k$ times, the first $k$ blocks end at the $k$-th triangular number $T_k = k(k+1)/2$, so block $k$ spans indices $T_{k-1} + 1$ through $T_k$.',
        tag: 'tri-block',
        chips: [{ text: '$T_{k-1} < n \\le T_k \\iff a_n = k$', tone: 'blue', tag: 'tri-block' }],
      },
      {
        label: '2. Estimate k ≈ √(2n) = √4040 ≈ 63.56',
        whyMove:
          'Double $k(k + 1)/2 \\approx 2020$ and compare $4040$ against adjacent squares so we only need to test two neighboring triangular numbers.',
        lines: [
          {
            math: '\\frac{k(k + 1)}{2} \\approx 2020 \\iff k(k + 1) \\approx 4040',
            reason: 'Clear the denominator $2$ to compare $k(k + 1)$ against nearby perfect squares.',
          },
          {
            math: '63^2 = 3969 < 4040 < 4096 = 64^2 \\implies \\sqrt{4040} \\approx 63.56',
            reason: 'Bracketing $4040$ between $63^2$ and $64^2$ narrows the boundary check to $k = 63$ and $k = 64$.',
            highlight: true,
          },
        ],
        math: ['\\frac{k(k+1)}{2} \\approx 2020 \\implies k^2 + k \\approx 4040 \\implies k \\approx \\sqrt{4040} \\approx 63.56'],
        note: 'Doubling $n = 2020$ gives $k(k+1) \\approx 4040$; since $63^2 = 3969$ and $64^2 = 4096$, the index $2020$ sits right on the boundary between blocks $63$ and $64$.',
        tag: 'est-63',
        chips: [{ text: '$\\sqrt{4040} \\approx 63.56$', tone: 'green', tag: 'est-63' }],
      },
      {
        label: '3. Verify T₆₃ < 2020 ≤ T₆₄: Option (C)',
        whyMove:
          'Evaluate $T_{63}$ and $T_{64}$ explicitly so there is zero chance of an off-by-one boundary error between blocks $63$ and $64$.',
        lines: [
          {
            math: 'T_{63} = \\frac{63 \\cdot 64}{2} = 63 \\cdot 32 = 2016',
            reason: 'Block $63$ ends at index $2016$, which is strictly smaller than $2020$.',
          },
          {
            math: 'T_{64} = T_{63} + 64 = 2016 + 64 = 2080 \\implies T_{63} = 2016 < 2020 \\le 2080 = T_{64}',
            reason: 'Index $2020$ sits $4$ positions into block $64$.',
          },
          {
            math: 'a_{2020} = 64 \\quad \\text{(Option C)}',
            reason: 'By Step 1, $a_{2020} = 64$ (matching $\\lfloor \\sqrt{4040} + 1/2 \\rfloor = 64$), selecting Option (C).',
            highlight: true,
          },
        ],
        math: ['T_{63} = \\frac{63 \\cdot 64}{2} = 63 \\cdot 32 = 2016 < 2020 \\le 2016 + 64 = 2080 = T_{64} \\implies a_{2020} = 64'],
        note: 'Thus $2020$ is the $4$-th occurrence of $64$, matching Option (C). Equivalently, the exact closed form is $a_n = \\left\\lceil \\frac{-1 + \\sqrt{1 + 8n}}{2} \\right\\rceil = \\left\\lfloor \\sqrt{2n} + \\frac{1}{2} \\right\\rfloor$.',
        isKeyManipulation: true,
        tag: 'ans-64',
        chips: [{ text: '$T_{63}=2016 < 2020 \\le 2080 \\implies 64$ (C)', tone: 'gold', tag: 'ans-64' }],
      },
    ],
    takeaway:
      'Whenever block $k$ has length $k$, the block index of position $n$ is $k = \\left\\lfloor \\sqrt{2n} + \\frac{1}{2} \\right\\rfloor$, checked directly via $T_{k-1} < n \\le T_k$ (reused in L3.1).',
    pitfall:
      'Taking $\\lfloor \\sqrt{2 \\cdot 2020} \\rfloor = \\lfloor \\sqrt{4040} \\rfloor = 63$ (Option B) drops the $+\\frac{1}{2}$ shift in $\\lfloor \\sqrt{2n} + \\frac{1}{2} \\rfloor$ and misses that $T_{63} = 2016$ already ends block $63$, putting index $2020$ in block $64$.\n\nLikewise, confusing $T_{k-1} < n \\le T_k$ with $T_{k-1} \\le n < T_k$ misplaces every exact triangular index $n = T_k$.',
    relations: [
      { kind: 'requires', target: '7/def-7.1' },
      { kind: 'motivates', target: '7/l3.1' },
    ],
  },
  {
    id: 'l2.6',
    chapter: 7,
    badge: 'L2.6',
    title: 'Divisibility by Both 9 and 15 in {1,…,2024}',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    isPyq: true,
    priority: 'essential',
    source: 'ISI UGA 2024 Q2',
    page: 275,
    statement:
      'An integer $j$ is chosen uniformly at random from $\\{1, 2, \\dots, 2024\\}$. What is the probability that $j$ is divisible by both $9$ and $15$?\n(A) $\\frac{1}{45}$  (B) $\\frac{1}{46}$  (C) $\\frac{45}{2024}$  (D) $\\frac{1}{135}$.',
    hint:
      'A number divisible by both $9$ and $15$ is a multiple of $\\operatorname{lcm}(9, 15) = 45$. Count multiples of $45$ up to $2024$ (notice $2024 = 45^2 - 1$) and divide by $2024$.',
    keyIdea:
      'Divisible by both $9$ and $15$ means divisible by $\\operatorname{lcm}(9, 15) = 45$. Factoring $2024 = 45^2 - 1 = 44 \\cdot 46$ gives $\\lfloor 2024/45 \\rfloor = 44$ and probability $44/(44 \\cdot 46) = 1/46$.',
    steps: [
      {
        label: '1. Combine 9 | j and 15 | j via lcm(9, 15) = 45',
        whyMove:
          'Merge the two simultaneous divisibility conditions into a single divisor via $\\operatorname{lcm}(9, 15)$ so the count reduces to one floor $\\lfloor 2024/45 \\rfloor$.',
        lines: [
          {
            math: '9 = 3^2, \\quad 15 = 3 \\cdot 5 \\implies \\operatorname{lcm}(9, 15) = 3^2 \\cdot 5 = 45',
            reason: 'Use prime factorizations to avoid $9 \\times 15 = 135$, which double-counts the shared factor $3$.',
          },
          {
            math: '9 \\mid j \\;\\land\\; 15 \\mid j \\iff 45 \\mid j',
            reason: 'An integer is divisible by both $9$ and $15$ iff it is a multiple of $\\operatorname{lcm}(9, 15) = 45$.',
            highlight: true,
          },
        ],
        math: ['9 \\mid j \\text{ and } 15 \\mid j \\iff \\operatorname{lcm}(9, 15) \\mid j \\iff 45 \\mid j'],
        note: 'Being divisible by both $9$ and $15$ means being a multiple of $\\operatorname{lcm}(9, 15) = 45$; do not multiply $9 \\times 15 = 135$ (distractor D), since $\\gcd(9, 15) = 3$.',
        tag: 'lcm-45',
        chips: [{ text: '$\\operatorname{lcm}(9, 15) = 45$', tone: 'blue', tag: 'lcm-45' }],
      },
      {
        label: '2. Factor 2024 = 45² − 1 = 44 · 46 to evaluate ⌊2024/45⌋',
        whyMove:
          'Recognize $2024 = 45^2 - 1$: factoring it as a difference of squares evaluates $\\lfloor 2024/45 \\rfloor$ mentally and exposes the common factor $44$ for cancellation.',
        lines: [
          {
            math: '2024 = 2025 - 1 = 45^2 - 1 = (45 - 1)(45 + 1) = 44 \\cdot 46',
            reason: 'Use $45^2 = 2025$ to factor $2024$ as $44 \\cdot 46$ without long division.',
          },
          {
            math: '\\left\\lfloor \\frac{2024}{45} \\right\\rfloor = \\left\\lfloor 45 - \\frac{1}{45} \\right\\rfloor = 44',
            reason: 'By Lem 7.3(2), since $2025 = 45^2$ is $1$ above $2024$, there are $44$ multiples of $45$ in $\\{1, \\dots, 2024\\}$, not $45$ (ruling out distractor C).',
            highlight: true,
          },
        ],
        math: ['2024 = 2025 - 1 = 45^2 - 1 = 44 \\cdot 46 \\implies \\left\\lfloor \\frac{2024}{45} \\right\\rfloor = \\left\\lfloor 45 - \\frac{1}{45} \\right\\rfloor = 44'],
        note: 'Because $2025 = 45^2$ is $1$ above $2024$, the count of multiples is $44$, not $45$ (ruling out distractor C).',
        isKeyManipulation: true,
        tag: 'diff-sq',
        chips: [{ text: '$2024 = 45^2 - 1 = 44 \\cdot 46$', tone: 'green', tag: 'diff-sq' }],
      },
      {
        label: '3. Cancel 44 to obtain 1/46: Option (B)',
        whyMove:
          'Divide the favorable count by the factored denominator $2024 = 44 \\cdot 46$ so the factor $44$ cancels in one step.',
        lines: [
          {
            math: 'P(45 \\mid j) = \\frac{\\lfloor 2024 / 45 \\rfloor}{2024} = \\frac{44}{44 \\cdot 46}',
            reason: 'Uniform probability on $\\{1, \\dots, 2024\\}$ divides the multiple count from Step 2 by $2024$.',
          },
          {
            math: 'P(45 \\mid j) = \\frac{1}{46} \\quad \\text{(Option B)}',
            reason: 'Canceling $44$ from numerator and denominator leaves $1/46$, selecting Option (B).',
            highlight: true,
          },
        ],
        math: ['P(45 \\mid j) = \\frac{\\lfloor 2024 / 45 \\rfloor}{2024} = \\frac{44}{44 \\cdot 46} = \\frac{1}{46}'],
        note: 'Dividing the $44$ valid multiples by $2024 = 44 \\cdot 46$ cancels the factor $44$ cleanly in both numerator and denominator, yielding the exact probability $\\frac{1}{46}$, option (B).',
        isKeyManipulation: true,
        tag: 'ans-46',
        chips: [{ text: 'Answer: (B) $1/46$', tone: 'gold', tag: 'ans-46' }],
      },
    ],
    takeaway:
      'Factoring $2024 = 45^2 - 1 = 44 \\cdot 46$ evaluates $\\lfloor 2024/45 \\rfloor = 44$ and cancels $44$ from the denominator without long division.',
    pitfall:
      'Multiplying $9 \\times 15 = 135$ instead of taking $\\operatorname{lcm}(9, 15) = 45$ leads to distractor (D), $1/135$.\n\nAssuming the asymptotic density $1/45$ (Option A) holds on $\\{1, \\dots, 2024\\}$ overlooks that $2024 = 45^2 - 1$ stops one short of the $45$-th multiple $2025$, which also rules out Option C.',
    relations: [
      { kind: 'requires', target: '7/lem-7.3' },
    ],
  },
  {
    id: 'l2.7',
    chapter: 7,
    badge: 'L2.7',
    title: 'Quadratic Floor Equation 4x² − 40⌊x⌋ + 51 = 0',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'Titu 1.62',
    page: 275,
    statement:
      'Find all real numbers $x \\in \\mathbb{R}$ satisfying $4x^2 - 40\\lfloor x \\rfloor + 51 = 0$.',
    hint:
      'Put $n = \\lfloor x \\rfloor$ so $4x^2 = 40n - 51$, which tells you the sign and minimum value of $n$ immediately. Rewrite $n \\le x < n + 1$ as $4n^2 \\le 4x^2 < 4(n + 1)^2$ to isolate all valid integers $n$.',
    keyIdea:
      'Set $n = \\lfloor x \\rfloor$; then $4x^2 = 40n - 51 \\ge 0$ forces $n \\ge 2$ (and $x > 0$). Squaring $n \\le x < n + 1$ produces two quadratic inequalities in $n$ whose intersection isolates all valid values of $n$.',
    steps: [
      {
        label: '1. Express 4x² = 40n − 51 and deduce n ≥ 2',
        whyMove:
          'Freeze the discontinuous part by setting $n = \\lfloor x \\rfloor$ and verifying positivity first: proving $x > 0$ makes squaring $n \\le x < n + 1$ an exact equivalence with no sign reversals.',
        lines: [
          {
            math: 'n := \\lfloor x \\rfloor \\implies 4x^2 = 40n - 51',
            reason: 'Isolate $4x^2$ as a linear expression in the integer parameter $n$.',
          },
          {
            math: '4x^2 \\ge 0 \\implies 40n \\ge 51 \\implies n \\ge \\left\\lceil \\frac{51}{40} \\right\\rceil = 2',
            reason: 'Nonnegativity of $4x^2$ forces the integer $n$ to be at least $2$.',
          },
          {
            math: 'x \\ge n \\ge 2 > 0 \\implies \\bigl(n \\le x < n + 1 \\iff 4n^2 \\le 4x^2 < 4(n + 1)^2\\bigr)',
            reason: 'Because $n, x, n + 1$ are strictly positive, squaring and scaling by $4$ preserves equivalence.',
            highlight: true,
          },
        ],
        math: ['n := \\lfloor x \\rfloor \\implies 4x^2 = 40n - 51 \\ge 0 \\implies n \\ge 2 \\implies x \\ge n \\ge 2 > 0'],
        note: 'Since $x$ is strictly positive, squaring $n \\le x < n + 1$ is completely equivalent to $4n^2 \\le 4x^2 < 4(n + 1)^2$.',
        tag: 'n-ge-2',
        chips: [{ text: '$4x^2 = 40n - 51,\\; n \\ge 2$', tone: 'blue', tag: 'n-ge-2' }],
      },
      {
        label: '2. Factor both sides of 4n² ≤ 40n − 51 < 4(n + 1)²',
        whyMove:
          'Substitute $4x^2 = 40n - 51$ into both inequalities of $4n^2 \\le 4x^2 < 4(n + 1)^2$ and factor each quadratic over $\\mathbb{Z}$ to carve out all valid integers $n$.',
        lines: [
          {
            math: '4n^2 \\le 40n - 51 \\iff 4n^2 - 40n + 51 \\le 0 \\iff (2n - 3)(2n - 17) \\le 0 \\iff \\frac{3}{2} \\le n \\le \\frac{17}{2}',
            reason: 'The lower floor bound restricts the integer $n$ to the range $2 \\le n \\le 8$.',
          },
          {
            math: '40n - 51 < 4n^2 + 8n + 4 \\iff 4n^2 - 32n + 55 > 0 \\iff (2n - 5)(2n - 11) > 0',
            reason: 'Rearrange the strict upper bound into a factored quadratic with roots $5/2$ and $11/2$.',
          },
          {
            math: '\\left(n < \\frac{5}{2} \\text{ or } n > \\frac{11}{2}\\right) \\cap \\{2, \\dots, 8\\} \\iff n \\in \\{2,\\; 6,\\; 7,\\; 8\\}',
            reason: 'The upper bound removes $n \\in \\{3, 4, 5\\}$, leaving the four exact integers $n \\in \\{2, 6, 7, 8\\}$.',
            highlight: true,
          },
        ],
        math: [
          '4n^2 - 40n + 51 \\le 0 \\iff (2n - 3)(2n - 17) \\le 0 \\iff \\frac{3}{2} \\le n \\le \\frac{17}{2} \\iff 2 \\le n \\le 8',
          '4n^2 - 32n + 55 > 0 \\iff (2n - 5)(2n - 11) > 0 \\iff n < \\frac{5}{2} \\text{ or } n > \\frac{11}{2} \\iff n \\le 2 \\text{ or } n \\ge 6',
        ],
        note: 'Both quadratics factor cleanly over $\\mathbb{Z}$, carving out the middle values $n \\in \\{3, 4, 5\\}$ where $40n - 51$ exceeds $4(n+1)^2$.',
        isKeyManipulation: true,
        tag: 'factor-quads',
        chips: [{ text: '$n \\in [2,8] \\cap (\\{n \\le 2\\} \\cup \\{n \\ge 6\\})$', tone: 'green', tag: 'factor-quads' }],
      },
      {
        label: '3. Recover all 4 exact radical solutions from n ∈ {2, 6, 7, 8}',
        whyMove:
          'Because $x > 0$ was fixed in Step 1, each surviving integer $n$ yields a unique positive root $x = \\sqrt{40n - 51}/2$, and we verify every floor bracket explicitly.',
        lines: [
          {
            math: 'x = \\frac{\\sqrt{40n - 51}}{2} \\; (x > 0): \\quad n = 2 \\mapsto \\frac{\\sqrt{29}}{2}, \\quad n = 6 \\mapsto \\frac{\\sqrt{189}}{2} = \\frac{3\\sqrt{21}}{2}',
            reason: 'Check brackets: $16 \\le 29 < 36$ gives $\\lfloor \\sqrt{29}/2 \\rfloor = 2$, and $144 \\le 189 < 196$ gives $\\lfloor 3\\sqrt{21}/2 \\rfloor = 6$.',
          },
          {
            math: 'n = 7 \\mapsto \\frac{\\sqrt{229}}{2}, \\qquad n = 8 \\mapsto \\frac{\\sqrt{269}}{2}',
            reason: 'Check brackets: $196 \\le 229 < 256$ gives $\\lfloor \\sqrt{229}/2 \\rfloor = 7$, and $256 \\le 269 < 324$ gives $\\lfloor \\sqrt{269}/2 \\rfloor = 8$.',
          },
          {
            math: 'x \\in \\left\\{\\frac{\\sqrt{29}}{2},\\; \\frac{3\\sqrt{21}}{2},\\; \\frac{\\sqrt{229}}{2},\\; \\frac{\\sqrt{269}}{2}\\right\\}',
            reason: 'All four roots satisfy $4n^2 \\le 40n - 51 < 4(n + 1)^2$, giving the complete solution set.',
            highlight: true,
          },
        ],
        math: ['n \\in \\{2, 6, 7, 8\\} \\implies x = \\frac{\\sqrt{40n - 51}}{2} \\in \\left\\{\\frac{\\sqrt{29}}{2},\\; \\frac{3\\sqrt{21}}{2},\\; \\frac{\\sqrt{229}}{2},\\; \\frac{\\sqrt{269}}{2}\\right\\}'],
        note: 'Every surviving $n$ satisfies $4n^2 \\le 40n - 51 < 4(n+1)^2$ ($n=2$: $16 \\le 29 < 36$; $n=6$: $144 \\le 189 < 196$; $n=7$: $196 \\le 229 < 256$; $n=8$: $256 \\le 269 < 324$), so all $4$ roots are valid.',
        isKeyManipulation: true,
        tag: 'four-roots',
        chips: [{ text: '$n \\in \\{2,6,7,8\\} \\implies 4$ real roots', tone: 'gold', tag: 'four-roots' }],
      },
    ],
    takeaway:
      'For equations mixing $x^2$ and $\\lfloor x \\rfloor$, set $n = \\lfloor x \\rfloor$ and determine the sign of $x$. When $x \\ge 0$, rewrite $n \\le x < n + 1$ directly as $n^2 \\le x^2 < (n + 1)^2$, whereas squaring reverses the bounds when $x < 0$.\n\nBecause this reformulation is an equivalence, it introduces no extraneous roots.',
    pitfall:
      'Checking only the lower bound $4n^2 \\le 40n - 51$, or replacing $\\lfloor x \\rfloor$ by $x$, admits the invalid integers $n \\in \\{3, 4, 5\\}$, where $\\sqrt{40n - 51}/2 \\ge n + 1$ overshoots $[n, n + 1)$.\n\nAlso remember that squaring $n \\le x < n + 1$ preserves the direction of inequalities only after proving $x \\ge 0$, which follows here from $40n - 51 \\ge 0 \\implies n \\ge 2$.',
    relations: [
      { kind: 'requires', target: '7/def-7.1' },
      { kind: 'motivates', target: '7/l3.4' },
    ],
  },
  {
    id: 'l2.8',
    chapter: 7,
    badge: 'L2.8',
    title: 'Range of Weighted Floor Sums ⌊2x⌋ + ⌊4x⌋ + ⌊6x⌋ + ⌊8x⌋',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    priority: 'essential',
    source: 'Titu 1.65 / AIME 1985',
    page: 276,
    statement:
      'How many integers $k \\in \\{1, 2, \\dots, 1000\\}$ can be expressed in the form $k = \\lfloor 2x \\rfloor + \\lfloor 4x \\rfloor + \\lfloor 6x \\rfloor + \\lfloor 8x \\rfloor$ for some real number $x \\in \\mathbb{R}$?',
    hint:
      'Check how $g(x) = \\lfloor 2x \\rfloor + \\lfloor 4x \\rfloor + \\lfloor 6x \\rfloor + \\lfloor 8x \\rfloor$ changes when $x$ increases by $\\frac{1}{2}$. Track every jump of $g(x)$ on $[0, \\frac{1}{2})$ to find which residues modulo $10$ occur.',
    keyIdea:
      'Since all four coefficients $2, 4, 6, 8$ are even, $g(x + \\frac{1}{2}) = g(x) + 10$. The full range of $g$ is therefore determined by the residue classes modulo $10$ attained on the single half-period $[0, \\frac{1}{2})$.',
    steps: [
      {
        label: '1. Discover quasi-period 1/2 with vertical shift +10',
        whyMove:
          'Check $\\gcd(2, 4, 6, 8) = 2$: shifting $x$ by $1/2$ adds integers to every term at once, reducing the range over $\\mathbb{R}$ to repeating height-$10$ blocks generated by $[0, 1/2)$.',
        lines: [
          {
            math: 'g(x) := \\lfloor 2x \\rfloor + \\lfloor 4x \\rfloor + \\lfloor 6x \\rfloor + \\lfloor 8x \\rfloor',
            reason: 'Define the non-decreasing step function whose attainable integer values we want to count.',
          },
          {
            math: 'g\\!\\left(x + \\frac{1}{2}\\right) = \\lfloor 2x + 1 \\rfloor + \\lfloor 4x + 2 \\rfloor + \\lfloor 6x + 3 \\rfloor + \\lfloor 8x + 4 \\rfloor',
            reason: 'Because all four coefficients are even, adding $1/2$ to $x$ adds integers $1, 2, 3, 4$ inside the floors.',
          },
          {
            math: 'g\\!\\left(x + \\frac{1}{2}\\right) = g(x) + (1 + 2 + 3 + 4) = g(x) + 10',
            reason: 'Integer-shift invariance (Thm 7.2(1)) pulls out $+10$, reducing the range to residue classes mod $10$ on $[0, 1/2)$.',
            highlight: true,
          },
        ],
        math: ['g(x) := \\lfloor 2x \\rfloor + \\lfloor 4x \\rfloor + \\lfloor 6x \\rfloor + \\lfloor 8x \\rfloor \\implies g\\!\\left(x + \\frac{1}{2}\\right) = g(x) + (1 + 2 + 3 + 4) = g(x) + 10'],
        note: 'Because $2, 4, 6, 8$ are all even, shifting $x$ by $\\frac{1}{2}$ adds integers $1, 2, 3, 4$ to the four terms respectively, lifting $g(x)$ by exactly $10$.',
        isKeyManipulation: true,
        tag: 'qperiod',
        chips: [{ text: '$g(x + 1/2) = g(x) + 10$', tone: 'blue', tag: 'qperiod' }],
      },
      {
        label: '2. Track every jump point of g(x) on [0, 1/2)',
        whyMove:
          'Sort all multiples of $1/2, 1/4, 1/6, 1/8$ inside $[0, 1/2)$ and merge equal fractions so simultaneous multi-unit jumps are never overlooked.',
        lines: [
          {
            math: '\\text{Jump points in } \\left[0, \\frac{1}{2}\\right): \\quad 0 < \\frac{1}{8} < \\frac{1}{6} < \\frac{1}{4} = \\frac{2}{8} < \\frac{1}{3} = \\frac{2}{6} < \\frac{3}{8}',
            reason: 'Each floor term jumps by $+1$ whenever its argument hits an integer; note $1/4$ triggers both $\\lfloor 4x \\rfloor$ and $\\lfloor 8x \\rfloor$.',
          },
          {
            math: 'g(0) = 0 \\xrightarrow{1/8} 1 \\xrightarrow{1/6} 2 \\xrightarrow{1/4\\;(+2)} 4 \\xrightarrow{1/3} 5 \\xrightarrow{3/8} 6 \\xrightarrow{1/2\\;(+4)} 10',
            reason: 'Track every jump: $+2$ at $1/4$ skips $3$, and $+4$ at $1/2$ skips $7, 8, 9$ before repeating modulo $10$.',
          },
          {
            math: 'g\\!\\left(\\left[0, \\frac{1}{2}\\right)\\right) = \\{0,\\; 1,\\; 2,\\; 4,\\; 5,\\; 6\\}',
            reason: 'Six distinct integer values occur on one half-period, giving six attainable residue classes modulo $10$.',
            highlight: true,
          },
        ],
        math: [
          '\\text{Jumps at } x \\in \\left\\{0,\\; \\frac{1}{8},\\; \\frac{1}{6},\\; \\frac{1}{4},\\; \\frac{1}{3},\\; \\frac{3}{8}\\right\\}',
          'g(x) = \\begin{cases} 0 & [0, \\frac{1}{8}) \\\\ 1 & [\\frac{1}{8}, \\frac{1}{6}) \\\\ 2 & [\\frac{1}{6}, \\frac{1}{4}) \\\\ 4 & [\\frac{1}{4}, \\frac{1}{3}) \\\\ 5 & [\\frac{1}{3}, \\frac{3}{8}) \\\\ 6 & [\\frac{3}{8}, \\frac{1}{2}) \\end{cases}',
        ],
        note: 'At $x = \\frac{1}{4}$, both $\\lfloor 4x \\rfloor$ and $\\lfloor 8x \\rfloor$ jump simultaneously ($+2$), skipping $3$; and at $x = \\frac{1}{2}$, all four terms jump simultaneously ($+4$), skipping $7, 8, 9$.',
        isKeyManipulation: true,
        tag: 'jump-table',
        chips: [{ text: 'Values on $[0,1/2)$: $\\{0, 1, 2, 4, 5, 6\\}$', tone: 'green', tag: 'jump-table' }],
      },
      {
        label: '3. Scale 6 residue classes across 100 decade blocks',
        whyMove:
          'Partition $\\{1, \\dots, 1000\\}$ into $100$ complete decade blocks $\\{10m + 1, \\dots, 10m + 10\\}$ so each block inherits the same $6$ attainable residues modulo $10$.',
        lines: [
          {
            math: 'g(\\mathbb{R}) = \\bigl\\{10m + r : m \\in \\mathbb{Z},\\; r \\in \\{0, 1, 2, 4, 5, 6\\}\\bigr\\}',
            reason: 'By Step 1, shifting $x$ by $m/2$ translates the six base values from Step 2 by $10m$ for every $m \\in \\mathbb{Z}$.',
          },
          {
            math: '\\{1, \\dots, 1000\\} = \\bigsqcup_{m=0}^{99} \\{10m + 1, \\dots, 10m + 10\\}, \\quad 6 \\text{ hits per block } (r \\in \\{1, 2, 4, 5, 6, 10\\})',
            reason: 'While $0$ is excluded, $1000 \\equiv 0 \\pmod{10}$ is included, preserving $6$ hits in every decade.',
          },
          {
            math: '\\#\\bigl(g(\\mathbb{R}) \\cap \\{1, \\dots, 1000\\}\\bigr) = 100 \\times 6 = 600',
            reason: 'Multiplying $100$ complete blocks by $6$ hits per block yields the exact count $600$.',
            highlight: true,
          },
        ],
        math: ['g(\\mathbb{R}) = \\{k \\in \\mathbb{Z} : k \\bmod 10 \\in \\{0, 1, 2, 4, 5, 6\\}\\} \\implies \\#\\bigl(g(\\mathbb{R}) \\cap \\{1, \\dots, 1000\\}\\bigr) = 100 \\times 6 = 600'],
        note: 'Every decade block $\\{10m+1, \\dots, 10m+10\\}$ contains exactly $6$ representable integers ($10m + 1, 2, 4, 5, 6, 10$), giving $100 \\times 6 = 600$.',
        isKeyManipulation: true,
        tag: 'count-600',
        chips: [{ text: 'Answer $= 600$', tone: 'gold', tag: 'count-600' }],
      },
    ],
    takeaway:
      'For any non-decreasing weighted floor sum $g(x) = \\sum \\lfloor c_i x \\rfloor$, setting $L = \\gcd(c_i)$ gives $g(x + 1/L) = g(x) + \\sum (c_i/L)$, reducing range counting to tracking jumps on $[0, 1/L)$.',
    pitfall:
      'Counting jump fractions without merging coincidences misses simultaneous jumps. At $x = 1/4 = 2/8$, both $\\lfloor 4x \\rfloor$ and $\\lfloor 8x \\rfloor$ step up by $+2$ together, skipping $3 \\bmod 10$.\n\nAt $x = 1/2$, all four terms jump by $+4$ together, skipping $7, 8, 9 \\bmod 10$. Also check the endpoint shift from $k = 0$, which is excluded, to $k = 1000$, which is included.',
    relations: [
      { kind: 'requires', target: '7/def-7.1' },
      { kind: 'requires', target: '7/thm-7.2' },
    ],
  },

  // =========================================================================
  // LEVEL 3: OLYMPIAD SYNTHESIS (5)
  // =========================================================================
  {
    id: 'l3.1',
    chapter: 7,
    badge: 'L3.1',
    title: 'Closed Form for the Parity-Block Sequence',
    kind: 'L3',
    stage: 'L3',
    mode: 'algebraic',
    source: 'Titu Adv 27 / USAMO 1999 Proposal',
    page: 277,
    statement:
      'Consider the strictly increasing sequence $a_1, a_2, \\dots = 1, 2, 4, 5, 7, 9, 10, 12, 14, 16, 17, \\dots$ formed by taking the first $1$ odd positive integer, then the next $2$ even integers, then the next $3$ odd integers, then the next $4$ even integers, and so on. Prove that for every $n \\in \\mathbb{Z}_{>0}$, $a_n = 2n - \\left\\lfloor \\sqrt{2n} + \\frac{1}{2} \\right\\rfloor$.',
    hint:
      'Inspect the step $a_{j+1} - a_j$ inside a constant-parity block versus across a boundary between consecutive blocks. Express $a_n$ in terms of $n$ and the block number $k$, then solve $T_{k-1} < n \\le T_k$ for $k$.',
    keyIdea:
      'Look at the first differences $a_{j+1} - a_j$: within a block of constant parity the step is $+2$, while across each of the $k - 1$ block boundaries before block $k$ the step is $+1$. Hence $a_n = 2n - k$, and inverting $T_{k-1} < n \\le T_k$ yields $k = \\lfloor \\sqrt{2n} + \\frac{1}{2} \\rfloor$.',
    steps: [
      {
        label: '1. Locate index n in block k via triangular bounds Tₖ₋₁ < n ≤ Tₖ',
        whyMove:
          'Because Block $k$ contains $k$ integers of constant parity, index $n$ sits in Block $k$ precisely when $n$ falls between consecutive triangular numbers $T_{k-1}$ and $T_k$.',
        lines: [
          {
            math: '\\text{Block } 1 = \\{1\\},\\; \\text{Block } 2 = \\{2, 4\\},\\; \\text{Block } 3 = \\{5, 7, 9\\},\\; \\text{Block } 4 = \\{10, 12, 14, 16\\}, \\dots',
            reason: 'Odd-indexed blocks list consecutive odd integers and even-indexed blocks list consecutive even integers.',
          },
          {
            math: 'T_k := \\frac{k(k + 1)}{2} \\; (T_0 = 0) \\implies \\bigl(a_n \\text{ lies in Block } k \\iff T_{k-1} < n \\le T_k\\bigr)',
            reason: 'The first $k$ blocks consume $1 + 2 + \\dots + k = T_k$ indices, locating the unique block index $k$ of $a_n$.',
            highlight: true,
          },
        ],
        math: ['T_k = \\frac{k(k + 1)}{2}, \\qquad T_{k-1} < n \\le T_k \\iff a_n \\text{ lies in Block } k'],
        note: 'Block $1 = \\{1\\}$, Block $2 = \\{2, 4\\}$, Block $3 = \\{5, 7, 9\\}$, Block $4 = \\{10, 12, 14, 16\\}$, with Block $k$ containing $k$ consecutive integers of the same parity.',
        tag: 'block-k',
        chips: [{ text: 'Block $k$: $T_{k-1} < n \\le T_k$', tone: 'blue', tag: 'block-k' }],
      },
      {
        label: '2. Count boundary drops to prove aₙ = 2n − k',
        whyMove:
          'Inspect consecutive differences $a_{j+1} - a_j$ instead of guessing $a_n$ directly: every step is $+2$ except across block boundaries where parity flips, making the step $+1$ and yielding $a_n = 2n - k$.',
        lines: [
          {
            math: 'a_1 = 1, \\qquad a_{j+1} - a_j = \\begin{cases} 1 & \\text{if } j = T_m \\text{ (parity flips at block boundary)}, \\\\ 2 & \\text{otherwise (same parity inside block)} \\end{cases}',
            reason: 'Within a block the next integer of equal parity adds $+2$; across a boundary the next integer of opposite parity adds $+1$.',
          },
          {
            math: '\\#\\{m \\ge 1 : T_m < n\\} = k - 1 \\qquad (\\text{since } T_{k-1} < n \\le T_k)',
            reason: 'Out of the $n - 1$ transitions from $a_1$ to $a_n$, there are $k - 1$ boundary steps of $+1$ and the rest are $+2$.',
          },
          {
            math: 'a_n = a_1 + \\sum_{j=1}^{n-1} (a_{j+1} - a_j) = 1 + 2(n - 1) - (k - 1) = 2n - k',
            reason: 'Deducting $1$ from the baseline $+2$ step at each of the $k - 1$ boundaries collapses $a_n$ to $2n - k$.',
            highlight: true,
          },
        ],
        math: ['a_1 = 1, \\quad a_{j+1} - a_j = \\begin{cases} 1 & \\text{if } j = T_m \\; (\\text{block boundary}) \\\\ 2 & \\text{otherwise} \\end{cases} \\implies a_n = 1 + 2(n - 1) - (k - 1) = 2n - k'],
        note: 'Within each block, consecutive terms share the same parity and increase by $+2$. Across a block boundary $j = T_m$, parity flips between odd and even, so the next integer of the opposite parity is simply $a_{T_m} + 1$.\n\nOut of the $n - 1$ steps from $a_1$ to $a_n$, exactly $k - 1$ cross a block boundary, giving $a_n = 1 + 2(n - 1) - (k - 1) = 2n - k$.',
        isKeyManipulation: true,
        tag: 'an-2nk',
        chips: [{ text: '$a_n = 2n - k$', tone: 'green', tag: 'an-2nk' }],
      },
      {
        label: '3. Invert Tₖ₋₁ < n ≤ Tₖ to prove k = ⌊√(2n) + 1/2⌋',
        whyMove:
          'Invert $T_{k-1} < n \\le T_k$ into an explicit floor formula for $k$ by doubling, completing the square to $(k \\pm \\frac{1}{2})^2$, and using integrality of $2n$ to justify the $\\frac{1}{4}$ shift.',
        lines: [
          {
            math: '\\frac{k(k - 1)}{2} < n \\le \\frac{k(k + 1)}{2} \\iff k^2 - k < 2n \\le k^2 + k',
            reason: 'Multiply the triangular bounds by $2$ so both outer expressions are integers.',
          },
          {
            math: '2n \\in \\mathbb{Z} \\implies \\left(k^2 - k < 2n \\le k^2 + k \\iff k^2 - k + \\frac{1}{4} < 2n < k^2 + k + \\frac{1}{4}\\right)',
            reason: 'Since $k^2 \\pm k$ and $2n$ are integers, adding $1/4$ crosses no integer values and preserves equivalence.',
          },
          {
            math: '\\left(k - \\frac{1}{2}\\right)^2 < 2n < \\left(k + \\frac{1}{2}\\right)^2 \\iff k - \\frac{1}{2} < \\sqrt{2n} < k + \\frac{1}{2} \\iff k = \\left\\lfloor \\sqrt{2n} + \\frac{1}{2} \\right\\rfloor',
            reason: 'Taking positive square roots and adding $1/2$ matches Def 7.1, proving $a_n = 2n - \\lfloor \\sqrt{2n} + 1/2 \\rfloor$.',
            highlight: true,
          },
        ],
        math: [
          '\\frac{(k-1)k}{2} < n \\le \\frac{k(k+1)}{2} \\iff k^2 - k < 2n \\le k^2 + k',
          'k^2 - k + \\frac{1}{4} < 2n < k^2 + k + \\frac{1}{4} \\iff \\left(k - \\frac{1}{2}\\right)^2 < 2n < \\left(k + \\frac{1}{2}\\right)^2',
          'k - \\frac{1}{2} < \\sqrt{2n} < k + \\frac{1}{2} \\iff k \\le \\sqrt{2n} + \\frac{1}{2} < k + 1 \\iff k = \\left\\lfloor \\sqrt{2n} + \\frac{1}{2} \\right\\rfloor',
        ],
        note: 'Because $2n$ is an integer, $k^2 - k < 2n \\le k^2 + k$ is equivalent to $k^2 - k + \\frac{1}{4} < 2n < k^2 + k + \\frac{1}{4}$, and $\\sqrt{2n} = k - \\frac{1}{2}$ is impossible since $(k - \\frac{1}{2})^2 \\notin \\mathbb{Z}$. Substituting into $a_n = 2n - k$ completes the proof.',
        isKeyManipulation: true,
        tag: 'invert-k',
        chips: [{ text: '$k = \\lfloor \\sqrt{2n} + \\frac{1}{2} \\rfloor$', tone: 'gold', tag: 'invert-k' }],
      },
    ],
    takeaway:
      'When a sequence increases by $+2$ inside blocks and $+1$ across boundaries, express it as $a_n = 2n - k$ and use the triangular-block inverse $k = \\lfloor \\sqrt{2n} + \\frac{1}{2} \\rfloor$.',
    pitfall:
      'Counting $k$ boundary steps before index $n$ instead of $k - 1$ shifts the formula to $2n - k - 1$, which already fails at $a_1 = 1$.\n\nWhen inverting $T_{k-1} < n \\le T_k$, be sure to justify why the endpoints tighten to $(k - \\frac{1}{2})^2 < 2n < (k + \\frac{1}{2})^2$: $2n$ is an integer, whereas $(k \\pm \\frac{1}{2})^2$ lies in $\\mathbb{Z} + \\frac{1}{4}$.',
  },
  {
    id: 'l3.2',
    chapter: 7,
    badge: 'L3.2',
    title: 'Recursive Conjugate Floor Modulo 1998',
    kind: 'L3',
    stage: 'L3',
    mode: 'algebraic',
    source: 'Titu Adv 36 / Iberoamerican 1998',
    page: 278,
    statement:
      'Let $\\lambda > 0$ be the positive root of $t^2 - 1998t - 1 = 0$. Define the sequence $x_0 = 1$ and $x_{n+1} = \\lfloor \\lambda x_n \\rfloor$ for all $n \\ge 0$. Find the remainder when $x_{1998}$ is divided by $1998$.',
    hint:
      'Use $\\lambda^2 - 1998\\lambda - 1 = 0$ to rewrite $\\lambda = 1998 + \\frac{1}{\\lambda}$ and pull $1998x_n$ outside the floor. Bound $x_n / \\lambda$ using $x_n < \\lambda x_{n-1} < x_n + 1$ to turn the floor recursion into a linear recurrence.',
    keyIdea:
      'Use the quadratic equation for $\\lambda$ to write $\\lambda = 1998 + \\frac{1}{\\lambda}$, which gives $x_{n+1} = 1998x_n + \\lfloor x_n / \\lambda \\rfloor$.\n\nDividing $x_n < \\lambda x_{n-1} < x_n + 1$ by $\\lambda$ then traps $x_n / \\lambda$ inside $(x_{n-1} - 1, x_{n-1})$, turning the floor recursion into the linear recurrence $x_{n+1} = 1998x_n + x_{n-1} - 1$.',
    steps: [
      {
        label: '1. Split λ = 1998 + 1/λ inside xₙ₊₁ = ⌊λxₙ⌋',
        whyMove:
          'Use the defining quadratic $\\lambda^2 - 1998\\lambda - 1 = 0$ to split $\\lambda = 1998 + 1/\\lambda$: pulling out the integer $1998x_n$ reduces the floor argument to the small ratio $x_n / \\lambda$.',
        lines: [
          {
            math: '\\lambda^2 - 1998\\lambda - 1 = 0 \\; (\\lambda > 0) \\xrightarrow{\\div\\, \\lambda} \\lambda = 1998 + \\frac{1}{\\lambda}',
            reason: 'Divide the quadratic by $\\lambda > 0$ to separate the integer $1998$ from the tiny reciprocal $1/\\lambda$.',
          },
          {
            math: 'x_{n+1} = \\lfloor \\lambda x_n \\rfloor = \\left\\lfloor 1998x_n + \\frac{x_n}{\\lambda} \\right\\rfloor = 1998x_n + \\left\\lfloor \\frac{x_n}{\\lambda} \\right\\rfloor',
            reason: 'Integer-shift invariance (Thm 7.2(1)) pulls $1998x_n \\in \\mathbb{Z}$ outside the floor.',
            highlight: true,
          },
        ],
        math: ['\\lambda^2 - 1998\\lambda - 1 = 0 \\implies \\lambda = 1998 + \\frac{1}{\\lambda} \\implies x_{n+1} = \\left\\lfloor 1998x_n + \\frac{x_n}{\\lambda} \\right\\rfloor = 1998x_n + \\left\\lfloor \\frac{x_n}{\\lambda} \\right\\rfloor'],
        note: 'Because $1998x_n$ is an integer, it pulls outside the floor, leaving only $\\lfloor x_n / \\lambda \\rfloor$ to evaluate.',
        isKeyManipulation: true,
        tag: 'split-lambda',
        chips: [{ text: '$x_{n+1} = 1998x_n + \\lfloor x_n/\\lambda \\rfloor$', tone: 'blue', tag: 'split-lambda' }],
      },
      {
        label: '2. Divide xₙ < λxₙ₋₁ < xₙ + 1 by λ to lock ⌊xₙ/λ⌋ = xₙ₋₁ − 1',
        whyMove:
          'Relate $x_n / \\lambda$ back to $x_{n-1}$ by dividing the previous floor sandwich $x_n < \\lambda x_{n-1} < x_n + 1$ by $\\lambda$: irrationality sharpens the left bound and traps $x_n / \\lambda$ strictly inside $(x_{n-1} - 1, x_{n-1})$.',
        lines: [
          {
            math: '\\lambda = 999 + \\sqrt{999^2 + 1} \\notin \\mathbb{Q}, \\quad \\lambda > 1998 \\implies x_{n-1} \\ge 1 \\; (\\forall\\, n \\ge 1) \\implies \\lambda x_{n-1} \\notin \\mathbb{Z}',
            reason: 'Because $999^2 < 999^2 + 1 < 1000^2$, $\\lambda$ is irrational, and induction keeps $x_{n-1} \\ge 1$.',
          },
          {
            math: 'x_n = \\lfloor \\lambda x_{n-1} \\rfloor \\implies x_n < \\lambda x_{n-1} < x_n + 1 \\xrightarrow{\\div\\, \\lambda} \\frac{x_n}{\\lambda} < x_{n-1} < \\frac{x_n}{\\lambda} + \\frac{1}{\\lambda}',
            reason: 'Irrationality makes $x_n < \\lambda x_{n-1}$ strict (Def 7.1); divide all sides by $\\lambda > 1998 > 1$.',
          },
          {
            math: 'x_{n-1} - 1 < x_{n-1} - \\frac{1}{\\lambda} < \\frac{x_n}{\\lambda} < x_{n-1} \\implies \\left\\lfloor \\frac{x_n}{\\lambda} \\right\\rfloor = x_{n-1} - 1',
            reason: 'Since $0 < 1/\\lambda < 1$, $x_n / \\lambda$ sits strictly between consecutive integers $x_{n-1} - 1$ and $x_{n-1}$.',
            highlight: true,
          },
        ],
        math: ['x_n < \\lambda x_{n-1} < x_n + 1 \\implies x_{n-1} - 1 < x_{n-1} - \\frac{1}{\\lambda} < \\frac{x_n}{\\lambda} < x_{n-1} \\implies \\left\\lfloor \\frac{x_n}{\\lambda} \\right\\rfloor = x_{n-1} - 1'],
        note: 'Since $x_0 = 1$ and $\\lambda = 999 + \\sqrt{999^2 + 1} > 1998$ is irrational, induction gives $x_{n-1} \\ge 1$ for every $n \\ge 1$, so $\\lambda x_{n-1} \\notin \\mathbb{Z}$ and $x_n < \\lambda x_{n-1}$ is strict. Since $0 < 1/\\lambda < 1$, $x_n / \\lambda$ lies strictly between $x_{n-1} - 1$ and $x_{n-1}$.',
        isKeyManipulation: true,
        tag: 'lock-prev',
        chips: [{ text: '$\\lfloor x_n/\\lambda \\rfloor = x_{n-1} - 1$', tone: 'green', tag: 'lock-prev' }],
      },
      {
        label: '3. Reduce the exact recurrence mod 1998 and step by 2',
        whyMove:
          'Substitute $\\lfloor x_n/\\lambda \\rfloor = x_{n-1} - 1$ into Step 1 and reduce modulo $1998$: the $1998x_n$ term disappears, leaving a step-by-$2$ arithmetic progression anchored at $x_0 = 1$.',
        lines: [
          {
            math: 'x_{n+1} = 1998x_n + x_{n-1} - 1 \\equiv x_{n-1} - 1 \\pmod{1998} \\qquad (\\forall\\, n \\ge 1)',
            reason: 'The nonlinear floor recursion collapses to an exact linear recurrence whose $1998x_n$ term vanishes mod $1998$.',
          },
          {
            math: 'x_{2k} \\equiv x_{2(k-1)} - 1 \\equiv \\dots \\equiv x_0 - k = 1 - k \\pmod{1998}',
            reason: 'Because $1998$ is even, stepping downward by $2$ in the index $k$ times lands directly at $x_0 = 1$ (without ever needing $x_1$) and subtracts $k$.',
          },
          {
            math: 'x_{1998} = x_{2 \\cdot 999} \\equiv 1 - 999 = -998 \\equiv 1000 \\pmod{1998}',
            reason: 'Evaluating at $k = 999$ and adding $1998$ yields the canonical remainder $1000$.',
            highlight: true,
          },
        ],
        math: [
          'x_{n+1} = 1998x_n + x_{n-1} - 1 \\equiv x_{n-1} - 1 \\pmod{1998} \\qquad (n \\ge 1)',
          'x_{2k} \\equiv x_0 - k = 1 - k \\pmod{1998} \\implies x_{1998} = x_{2 \\cdot 999} \\equiv 1 - 999 = -998 \\equiv 1000 \\pmod{1998}',
        ],
        note: 'Because $1998$ is even, we do not even need $x_1$; stepping down by $2$ from $1998$ to $0$ takes $999$ steps from $x_0 = 1$, giving remainder $1000$.',
        isKeyManipulation: true,
        tag: 'mod-1998',
        chips: [{ text: '$x_{1998} \\equiv 1000 \\pmod{1998}$', tone: 'gold', tag: 'mod-1998' }],
      },
    ],
    takeaway:
      'For any floor recursion $x_{n+1} = \\lfloor \\lambda x_n \\rfloor$ where $\\lambda = M + \\frac{1}{\\lambda}$, dividing $x_n < \\lambda x_{n-1} < x_n + 1$ by $\\lambda$ converts the floor recursion into the exact linear recurrence $x_{n+1} = Mx_n + x_{n-1} - 1$.',
    pitfall:
      'Failing to justify $\\lambda \\notin \\mathbb{Q}$ and $x_{n-1} \\ge 1$ leaves $x_n \\le \\lambda x_{n-1}$ non-strict, which would allow $x_n / \\lambda = x_{n-1}$ and floor $x_{n-1}$ instead of $x_{n-1} - 1$.\n\nAlso remember that the congruence steps by $2$ in the index rather than $1$, and reduce $-998 \\pmod{1998}$ to the canonical nonnegative remainder $1000$.',
    relations: [
      { kind: 'requires', target: '7/def-7.1' },
    ],
  },
  {
    id: 'l3.3',
    chapter: 7,
    badge: 'L3.3',
    title: 'Harmonic Floor Inequality',
    kind: 'L3',
    stage: 'L3',
    mode: 'algebraic',
    source: 'Titu 1.68a / USAMO 1981',
    page: 279,
    statement:
      'Prove that for every real number $x \\in \\mathbb{R}$ and every positive integer $n \\in \\mathbb{Z}_{>0}$, $\\displaystyle \\lfloor nx \\rfloor \\ge \\sum_{k=1}^n \\frac{\\lfloor kx \\rfloor}{k}$.',
    hint:
      'Let $y_k = \\lfloor kx \\rfloor$ and $T_k = \\sum_{i=1}^k y_i$. Pair terms $y_i + y_{k-i} \\le y_k$ to prove $2T_{k-1} \\le (k - 1)y_k$, deduce that $\\frac{T_k}{k(k + 1)}$ is non-decreasing, and rewrite the target sum by Abel summation.',
    keyIdea:
      'Set $y_k = \\lfloor kx \\rfloor$ and $T_k = \\sum_{i=1}^k y_i$. Pairwise superadditivity $y_i + y_{k-i} \\le y_k$ gives $2T_{k-1} \\le (k-1)y_k$, which makes $\\frac{T_k}{k(k+1)}$ non-decreasing; Abel summation then bounds the weighted sum directly by $y_n$.',
    steps: [
      {
        label: '1. Pair superadditivity yᵢ + yₖ₋ᵢ ≤ yₖ to bound 2Tₖ₋₁',
        whyMove:
          'Termwise comparison $\\lfloor kx \\rfloor / k \\le \\lfloor nx \\rfloor / n$ fails, so set $y_k = \\lfloor kx \\rfloor$ and $T_k = \\sum_{i=1}^k y_i$, then sum symmetric pairs $y_i + y_{k-i} \\le y_k$ via superadditivity to bound $T_{k-1}$.',
        lines: [
          {
            math: 'y_k := \\lfloor kx \\rfloor, \\qquad T_k := \\sum_{i=1}^{k} y_i \\quad (T_0 := 0)',
            reason: 'Introduce compact notation for the floor sequence and its partial sums $T_k$.',
          },
          {
            math: 'y_i + y_{k-i} = \\lfloor ix \\rfloor + \\lfloor (k - i)x \\rfloor \\le \\lfloor kx \\rfloor = y_k \\qquad (1 \\le i \\le k - 1)',
            reason: 'Superadditivity of the floor (Thm 7.2(4)) holds for every real $x$, positive or negative.',
          },
          {
            math: '\\sum_{i=1}^{k-1} (y_i + y_{k-i}) = 2T_{k-1} \\le \\sum_{i=1}^{k-1} y_k = (k - 1)y_k',
            reason: 'Both $\\sum_{i=1}^{k-1} y_i$ and $\\sum_{i=1}^{k-1} y_{k-i}$ equal $T_{k-1}$, giving $2T_{k-1} \\le (k - 1)y_k$.',
            highlight: true,
          },
        ],
        math: ['y_k := \\lfloor kx \\rfloor, \\quad T_k := \\sum_{i=1}^k y_i \\; (T_0 = 0); \\qquad \\sum_{i=1}^{k-1} (y_i + y_{k-i}) \\le \\sum_{i=1}^{k-1} y_k \\implies 2T_{k-1} \\le (k - 1)y_k'],
        note: 'By Thm 7.2(4), $\\lfloor ix \\rfloor + \\lfloor (k-i)x \\rfloor \\le \\lfloor kx \\rfloor$ for every $1 \\le i \\le k - 1$, valid for all real $x$ (positive or negative).',
        isKeyManipulation: true,
        tag: 'super-pair',
        chips: [{ text: '$2T_{k-1} \\le (k-1)y_k$', tone: 'blue', tag: 'super-pair' }],
      },
      {
        label: '2. Prove monotonicity of the normalized ratio Tₖ / [k(k + 1)]',
        whyMove:
          'Substitute $y_k = T_k - T_{k-1}$ into $2T_{k-1} \\le (k - 1)y_k$ to uncover monotonicity of the exact Abel-summation weights $T_k / [k(k + 1)]$.',
        lines: [
          {
            math: '2T_{k-1} \\le (k - 1)(T_k - T_{k-1}) \\iff (k + 1)T_{k-1} \\le (k - 1)T_k \\qquad (k \\ge 2)',
            reason: 'Replace $y_k$ by $T_k - T_{k-1}$ and collect the $T_{k-1}$ terms on the left.',
          },
          {
            math: '\\frac{T_{k-1}}{(k - 1)k} \\le \\frac{T_k}{k(k + 1)} \\qquad (k \\ge 2)',
            reason: 'Divide by $(k - 1)k(k + 1) > 0$ to show $T_k / [k(k + 1)]$ is non-decreasing for $k = 1, \\dots, n - 1$.',
            highlight: true,
          },
        ],
        math: ['2T_{k-1} \\le (k - 1)(T_k - T_{k-1}) \\iff (k + 1)T_{k-1} \\le (k - 1)T_k \\iff \\frac{T_{k-1}}{(k - 1)k} \\le \\frac{T_k}{k(k + 1)} \\quad (k \\ge 2)'],
        note: 'Rewriting $y_k = T_k - T_{k-1}$ and dividing by $(k-1)k(k+1) > 0$ shows that the ratio $\\frac{T_k}{k(k+1)}$ is non-decreasing for $k = 1, 2, \\dots, n - 1$.',
        isKeyManipulation: true,
        tag: 'mono-ratio',
        chips: [{ text: '$\\frac{T_{k-1}}{(k-1)k} \\le \\frac{T_k}{k(k+1)}$', tone: 'green', tag: 'mono-ratio' }],
      },
      {
        label: '3. Apply Abel summation and replace every ratio by its maximum',
        whyMove:
          'Rewrite $\\sum y_k / k$ by Abel summation so the telescoping differences $1/k - 1/(k + 1) = 1/[k(k + 1)]$ produce $\\sum T_k / [k(k + 1)]$, then bound every ratio by its maximum at $k = n - 1$.',
        lines: [
          {
            math: '\\sum_{k=1}^{n} \\frac{y_k}{k} = \\sum_{k=1}^{n} \\frac{T_k - T_{k-1}}{k} = \\frac{T_n}{n} + \\sum_{k=1}^{n-1} T_k\\left(\\frac{1}{k} - \\frac{1}{k + 1}\\right) = \\frac{T_n}{n} + \\sum_{k=1}^{n-1} \\frac{T_k}{k(k + 1)}',
            reason: 'Abel summation (summation by parts) converts the sum into $T_n/n + \\sum_{k=1}^{n-1} T_k/[k(k + 1)]$ (at $n = 1$, LHS $= y_1$).',
          },
          {
            math: 'n \\ge 2:\\; \\sum_{k=1}^{n} \\frac{y_k}{k} \\le \\frac{T_n}{n} + (n - 1)\\cdot\\frac{T_{n-1}}{(n - 1)n} = \\frac{T_n + T_{n-1}}{n}',
            reason: 'By Step 2, $T_k/[k(k + 1)] \\le T_{n-1}/[(n - 1)n]$ for all $1 \\le k \\le n - 1$, and $(n - 1)$ cancels cleanly.',
          },
          {
            math: '\\frac{T_n + T_{n-1}}{n} = \\frac{y_n + 2T_{n-1}}{n} \\le \\frac{y_n + (n - 1)y_n}{n} = y_n = \\lfloor nx \\rfloor',
            reason: 'Write $T_n = y_n + T_{n-1}$ and invoke Step 1 ($2T_{n-1} \\le (n - 1)y_n$) to conclude the proof.',
            highlight: true,
          },
        ],
        math: [
          '\\sum_{k=1}^n \\frac{y_k}{k} = \\sum_{k=1}^n \\frac{T_k - T_{k-1}}{k} = \\frac{T_n}{n} + \\sum_{k=1}^{n-1} \\frac{T_k}{k(k + 1)}',
          'n = 1:\\; \\frac{y_1}{1} = y_1; \\qquad n \\ge 2:\\; \\text{LHS} \\le \\frac{T_n}{n} + (n - 1)\\cdot \\frac{T_{n-1}}{(n - 1)n} = \\frac{T_n + T_{n-1}}{n} = \\frac{y_n + 2T_{n-1}}{n} \\le \\frac{y_n + (n - 1)y_n}{n} = y_n = \\lfloor nx \\rfloor',
        ],
        note: 'For $n = 1$, both sides equal $\\lfloor x \\rfloor$. For $n \\ge 2$, bounding $\\frac{T_k}{k(k+1)} \\le \\frac{T_{n-1}}{(n-1)n}$ for all $1 \\le k \\le n - 1$ cancels $(n - 1)$, leaving $\\frac{y_n + 2T_{n-1}}{n} \\le y_n$ by Step 1 at $k = n$.',
        isKeyManipulation: true,
        tag: 'abel-finish',
        chips: [{ text: '$\\sum y_k/k \\le (y_n + 2T_{n-1})/n \\le y_n$', tone: 'gold', tag: 'abel-finish' }],
      },
    ],
    takeaway:
      'For weighted sums of a superadditive sequence ($y_i + y_j \\le y_{i+j}$), form partial sums $T_k$, deduce $2T_{k-1} \\le (k-1)y_k$ to establish monotonicity of $T_k/[k(k+1)]$, and finish by Abel summation.',
    pitfall:
      'A term-by-term bound $\\lfloor kx \\rfloor / k \\le \\lfloor nx \\rfloor / n$ fails: at $x = 1/2, n = 3$, $\\lfloor 2x \\rfloor / 2 = 1/2 > 1/3 = \\lfloor 3x \\rfloor / 3$, though the full sum $\\frac{5}{6} \\le 1 = \\lfloor 3/2 \\rfloor$ holds.\n\nAlso treat $n = 1$ separately before dividing by $(k - 1)k(k + 1)$ for $k \\ge 2$.',
    relations: [
      { kind: 'requires', target: '7/thm-7.2' },
    ],
  },
  {
    id: 'l3.4',
    chapter: 7,
    badge: 'L3.4',
    title: 'Iterated Floor Tower Equation',
    kind: 'L3',
    stage: 'L3',
    mode: 'algebraic',
    priority: 'essential',
    source: 'Titu Adv 25 / Czech–Slovak Match 1998',
    page: 280,
    statement:
      'Find all real numbers $x \\in \\mathbb{R}$ satisfying $x\\Bigl\\lfloor x\\bigl\\lfloor x\\lfloor x \\rfloor \\bigr\\rfloor \\Bigr\\rfloor = 88$.',
    hint:
      'Rule out negative $x$ by size first, then bound $\\lfloor x \\rfloor$ using $x^4 \\approx 88$. Once $\\lfloor x \\rfloor = 3$ is fixed, introduce $k = \\lfloor 3x \\rfloor \\in \\{9, 10, 11\\}$ and $m = \\lfloor kx \\rfloor$ so $x = 88/m$ leaves a short integer check.',
    keyIdea:
      'First use size bounds (checking both positive and negative $x$) to narrow $x$ to $(3, 4)$, so $\\lfloor x \\rfloor = 3$. Setting $k = \\lfloor 3x \\rfloor \\in \\{9, 10, 11\\}$ and $m = \\lfloor kx \\rfloor$ yields $x = 88/m$ with $m^2 \\le 88k < m(m + 1)$, and checking $k = 9, 10, 11$ uniquely selects $x = 22/7$.',
    steps: [
      {
        label: '1. Eliminate all x outside (3, 4), including negative x',
        whyMove:
          'Because four factors of $x$ yield a positive product for both signs of $x$, bound the nested tower across positive and negative intervals first so $\\lfloor x \\rfloor = 3$ is forced with zero gaps.',
        lines: [
          {
            math: '0 \\le x \\le 3 \\implies \\text{LHS} \\le 3 \\cdot 27 = 81 < 88; \\qquad x \\ge 4 \\implies \\text{LHS} \\ge 4 \\cdot 64 = 256 > 88',
            reason: 'On $x \\ge 0$, the tower is non-decreasing in $x$, eliminating $[0, 3]$ and $[4, \\infty)$ immediately.',
          },
          {
            math: '-1 < x < 0 \\implies \\text{LHS} = 0; \\qquad -3 \\le x \\le -1 \\implies \\text{LHS} \\le (-3)\\lfloor (-3) \\cdot 9 \\rfloor = 81 < 88',
            reason: 'On $[-3, -2)$, $\\lfloor x \\rfloor = -3$ gives $6 < -3x \\le 9$, so $\\lfloor -3x \\rfloor \\le 9$ and $\\lfloor x\\lfloor -3x \\rfloor \\rfloor \\ge -27$, capping LHS at $(-3)(-27) = 81$ (and at $(-2)(-8) = 16$ on $[-2, -1]$).',
          },
          {
            math: 'x < -3 \\implies \\lfloor x \\rfloor \\le -4,\\; \\bigl\\lfloor x\\lfloor x \\rfloor \\bigr\\rfloor \\ge 12 \\implies x\\bigl\\lfloor x\\lfloor x \\rfloor \\bigr\\rfloor < -36 \\implies \\text{LHS} > (-3)(-37) = 111',
            reason: 'For $x < -3$, $x\\lfloor x \\rfloor > 12$ forces $\\lfloor x\\lfloor x \\rfloor \\rfloor \\ge 12$, so the outer floor is at most $-37$ and the product exceeds $111 > 88$.',
          },
          {
            math: '3 < x < 4 \\implies \\lfloor x \\rfloor = 3',
            reason: 'Every interval outside $(3, 4)$ is ruled out, locking the innermost floor at $\\lfloor x \\rfloor = 3$.',
            highlight: true,
          },
        ],
        math: [
          '0 \\le x \\le 3 \\implies \\text{LHS} \\le 3 \\cdot 27 = 81 < 88; \\qquad x \\ge 4 \\implies \\text{LHS} \\ge 4 \\cdot 64 = 256 > 88',
          '-1 < x < 0 \\implies \\text{LHS} = 0; \\qquad -3 \\le x \\le -1 \\implies \\text{LHS} \\le 81 < 88',
          'x < -3 \\implies \\lfloor x \\rfloor \\le -4,\\; \\bigl\\lfloor x\\lfloor x \\rfloor \\bigr\\rfloor \\ge 12 \\implies \\Bigl\\lfloor x\\bigl\\lfloor x\\lfloor x \\rfloor \\bigr\\rfloor \\Bigr\\rfloor \\le -37 \\implies \\text{LHS} > (-3)(-37) = 111',
        ],
        note: 'Now check negative intervals carefully. On $-3 \\le x < -2$, we have $\\lfloor x \\rfloor = -3$ and $6 < -3x \\le 9$, so $\\lfloor -3x \\rfloor \\in \\{6, 7, 8, 9\\}$.\n\nHence $\\lfloor x \\lfloor -3x \\rfloor \\rfloor \\ge \\lfloor (-3)(9) \\rfloor = -27$, making the left-hand side at most $(-3)(-27) = 81$, and similarly at most $16$ on $[-2, -1]$.\n\nFor $x < -3$, $\\lfloor x \\rfloor \\le -4$ gives $\\lfloor x\\lfloor x \\rfloor \\rfloor \\ge 12$ and $x\\lfloor x\\lfloor x \\rfloor \\rfloor < -36$. The outer floor is at most $-37$, so the left-hand side exceeds $(-3)(-37) = 111 > 88$, forcing $3 < x < 4$.',
        isKeyManipulation: true,
        tag: 'trap-34',
        chips: [{ text: 'Forced: $3 < x < 4 \\implies \\lfloor x \\rfloor = 3$', tone: 'blue', tag: 'trap-34' }],
      },
      {
        label: '2. Parameterize k = ⌊3x⌋ ∈ {9, 10, 11} and m = ⌊kx⌋',
        whyMove:
          'Peel off the remaining two floor layers as integers $k = \\lfloor 3x \\rfloor$ and $m = \\lfloor kx \\rfloor$: then $x = 88/m$ turns the entire nested equation into one quadratic inequality in $(k, m)$.',
        lines: [
          {
            math: 'k := \\lfloor 3x \\rfloor; \\qquad 3 < x < 4 \\implies 9 < 3x < 12 \\implies k \\in \\{9,\\; 10,\\; 11\\}',
            reason: 'Only three integer values are possible for the middle floor $k = \\lfloor 3x \\rfloor$.',
          },
          {
            math: 'm := \\lfloor kx \\rfloor \\in \\mathbb{Z}_{>0} \\implies xm = 88 \\implies x = \\frac{88}{m} \\in (3, 4) \\implies 23 \\le m \\le 29',
            reason: 'Solving $88/m \\in (3, 4)$ gives $22 < m < 88/3 \\approx 29.33$, bounding $m$ to $\\{23, \\dots, 29\\}$.',
          },
          {
            math: 'm \\le kx < m + 1 \\iff m \\le \\frac{88k}{m} < m + 1 \\iff m^2 \\le 88k < m(m + 1)',
            reason: 'Substituting $x = 88/m$ into Def 7.1 turns $m = \\lfloor kx \\rfloor$ into one Diophantine sandwich.',
            highlight: true,
          },
        ],
        math: ['k := \\lfloor 3x \\rfloor \\in \\{9, 10, 11\\}, \\quad m := \\lfloor kx \\rfloor \\in \\mathbb{Z}_{>0} \\implies x = \\frac{88}{m} \\in (3, 4) \\implies 23 \\le m \\le 29'],
        note: 'Substituting $x = 88/m$ into $m \\le kx < m + 1$ turns the tower into the single Diophantine inequality $m^2 \\le 88k < m(m + 1)$.',
        isKeyManipulation: true,
        tag: 'dioph-km',
        chips: [{ text: '$m^2 \\le 88k < m(m+1),\\; 23 \\le m \\le 29$', tone: 'green', tag: 'dioph-km' }],
      },
      {
        label: '3. Test k = 9, 10, 11 to isolate the unique solution x = 22/7',
        whyMove:
          'Test the three candidates $k = 9, 10, 11$ inside $m^2 \\le 88k < m(m + 1)$ and back-check every floor layer so out-of-range pairs like $m = 31$ are caught and rejected.',
        lines: [
          {
            math: 'k = 9:\\; 88 \\cdot 9 = 792,\\; 28^2 = 784 \\le 792 < 812 = 28 \\cdot 29 \\implies m = 28,\\; x = \\frac{88}{28} = \\frac{22}{7}',
            reason: 'Verify all layers: $\\lfloor 22/7 \\rfloor = 3$, $\\lfloor 66/7 \\rfloor = 9 = k$, $\\lfloor 198/7 \\rfloor = 28 = m$, and $(22/7) \\cdot 28 = 88$.',
          },
          {
            math: 'k = 10:\\; 29 \\cdot 30 = 870 < 880 < 900 = 30^2 \\quad (\\text{no } m \\text{ satisfies } m^2 \\le 880 < m(m + 1))',
            reason: 'Since $880$ lies in the forbidden gap $(29 \\cdot 30, 30^2)$, $k = 10$ produces no integer $m$.',
          },
          {
            math: 'k = 11:\\; 31^2 = 961 \\le 968 < 992 = 31 \\cdot 32 \\implies m = 31 > 29 \\; (\\text{fails } x = 88/31 > 3)',
            reason: 'Here $x = 88/31 < 3$ violates $\\lfloor x \\rfloor = 3$, leaving $x = 22/7$ as the unique solution.',
            highlight: true,
          },
        ],
        math: [
          'k = 9: \\; 88 \\cdot 9 = 792,\\; 28^2 = 784 \\le 792 < 812 = 28 \\cdot 29 \\implies m = 28,\\; x = \\frac{88}{28} = \\frac{22}{7} \\; (\\lfloor 66/7 \\rfloor = 9 \\; \\checkmark)',
          'k = 10: \\; 880 \\in (29 \\cdot 30, 30^2) \\; (\\text{no } m); \\qquad k = 11: \\; 968 \\in [31^2, 31 \\cdot 32) \\implies m = 31 > 29 \\; (\\times)',
        ],
        note: 'Verifying $x = \\frac{22}{7}$ directly: $\\lfloor 22/7 \\rfloor = 3 \\to \\lfloor 66/7 \\rfloor = 9 \\to \\lfloor 198/7 \\rfloor = 28 \\to \\frac{22}{7} \\cdot 28 = 88$. Hence $x = \\frac{22}{7}$ is the unique real solution.',
        isKeyManipulation: true,
        tag: 'ans-22-7',
        chips: [{ text: 'Unique solution $x = 22/7$', tone: 'gold', tag: 'ans-22-7' }],
      },
    ],
    pitfall:
      'Do not skip $x < 0$ (four factors of $x$ yield a positive product, so negative $x$ must be ruled out explicitly), and always verify the outer floor conditions back on candidate pairs $(k, m)$: here $k = 11, m = 31$ satisfies $m^2 \\le 88k < m(m + 1)$ yet gives $x = 88/31 < 3$, violating $\\lfloor x \\rfloor = 3$.',
    takeaway:
      'In nested floor equations $x\\lfloor x\\lfloor \\cdots \\rfloor \\rfloor = C$, bound $\\lfloor x \\rfloor$ first (checking both signs), then peel off one integer layer at a time via $x = C/m$ until only a few integer cases remain.',
    relations: [
      { kind: 'requires', target: '7/def-7.1' },
    ],
  },
  {
    id: 'l3.5',
    chapter: 7,
    badge: 'L3.5',
    title: 'Remainder Sum Fixed Points',
    kind: 'L3',
    stage: 'L3',
    mode: 'algebraic',
    source: 'Titu Adv 43',
    page: 280,
    statement:
      'For each positive integer $n$, let $r(n) = \\sum_{k=1}^n (n \\bmod k)$ be the sum of the remainders when $n$ is divided by $1, 2, \\dots, n$. Prove that there exist infinitely many integers $n \\ge 2$ such that $r(n) = r(n - 1)$.',
    hint:
      'Replace $n \\bmod k$ by $n - k\\lfloor n/k \\rfloor$ and compute the difference $r(n) - r(n - 1)$. Simplify $\\lfloor n/k \\rfloor - \\lfloor (n - 1)/k \\rfloor$ for $k \\mid n$ versus $k \\nmid n$ to express $r(n) - r(n - 1)$ in terms of $\\sigma(n)$.',
    keyIdea:
      'Write $n \\bmod k = n - k\\lfloor n/k \\rfloor$ and take the first difference $r(n) - r(n - 1)$. Since $\\lfloor n/k \\rfloor - \\lfloor (n-1)/k \\rfloor$ equals $1$ when $k \\mid n$ and $0$ otherwise, the difference simplifies to $2n - 1 - \\sigma(n)$, which vanishes for every power of two $n = 2^m$.',
    steps: [
      {
        label: '1. Express each remainder step via the divisor indicator',
        whyMove:
          'Rewrite $n \\bmod k = n - k\\lfloor n/k \\rfloor$ and take the discrete step from $n - 1$ to $n$: the divisor indicator $\\lfloor n/k \\rfloor - \\lfloor (n - 1)/k \\rfloor = \\mathbf{1}_{k \\mid n}$ from WE 7.16 drops out cleanly.',
        lines: [
          {
            math: 'n \\bmod k = n - k\\left\\lfloor \\frac{n}{k} \\right\\rfloor, \\qquad \\mathbf{1}_{k \\mid n} := \\left\\lfloor \\frac{n}{k} \\right\\rfloor - \\left\\lfloor \\frac{n - 1}{k} \\right\\rfloor',
            reason: 'Express the remainder via the division algorithm and recall the divisor indicator from WE 7.16.',
          },
          {
            math: '(n \\bmod k) - \\bigl((n - 1) \\bmod k\\bigr) = 1 - k\\left(\\left\\lfloor \\frac{n}{k} \\right\\rfloor - \\left\\lfloor \\frac{n - 1}{k} \\right\\rfloor\\right) = 1 - k\\mathbf{1}_{k \\mid n}',
            reason: 'For $1 \\le k \\le n - 1$, the remainder rises by $+1$ when $k \\nmid n$ and drops from $k - 1$ to $0$ (net $1 - k$) when $k \\mid n$.',
            highlight: true,
          },
        ],
        math: [
          '\\mathbf{1}_{k \\mid n} := \\begin{cases} 1 & \\text{if } k \\mid n, \\\\ 0 & \\text{if } k \\nmid n \\end{cases}',
          '(n \\bmod k) - \\bigl((n - 1) \\bmod k\\bigr) = 1 - k\\left(\\left\\lfloor \\frac{n}{k} \\right\\rfloor - \\left\\lfloor \\frac{n - 1}{k} \\right\\rfloor\\right) = 1 - k\\mathbf{1}_{k \\mid n} \\qquad (1 \\le k \\le n - 1)',
        ],
        note: 'Define the indicator $\\mathbf{1}_{k \\mid n}$ to be $1$ when $k \\mid n$ and $0$ otherwise. When $k \\nmid n$, the remainder increments by $+1$; when $k \\mid n$, the remainder wraps around from $k - 1$ to $0$ (a drop of $-(k-1) = 1 - k$).',
        isKeyManipulation: true,
        tag: 'rem-diff',
        chips: [{ text: '$\\Delta(n \\bmod k) = 1 - k\\mathbf{1}_{k \\mid n}$', tone: 'blue', tag: 'rem-diff' }],
      },
      {
        label: '2. Sum over k = 1..n − 1 to obtain r(n) − r(n − 1) = 2n − 1 − σ(n)',
        whyMove:
          'Sum the step identity over $k = 1, \\dots, n - 1$ (noting $n \\bmod n = 0$) so the divisor-weighted indicators collapse directly to the proper-divisor sum $\\sigma(n) - n$.',
        lines: [
          {
            math: 'r(n) - r(n - 1) = (n \\bmod n) + \\sum_{k=1}^{n-1} \\Bigl((n \\bmod k) - \\bigl((n - 1) \\bmod k\\bigr)\\Bigr)',
            reason: 'Peel off the new $k = n$ term ($n \\bmod n = 0$) and align the remaining $n - 1$ indices.',
          },
          {
            math: 'r(n) - r(n - 1) = 0 + \\sum_{k=1}^{n-1} \\bigl(1 - k\\mathbf{1}_{k \\mid n}\\bigr) = (n - 1) - \\sum_{\\substack{k \\mid n \\\\ k < n}} k',
            reason: 'Summing $1$ yields $n - 1$, while summing $k\\mathbf{1}_{k \\mid n}$ over $k < n$ gives the sum of proper divisors of $n$.',
          },
          {
            math: '\\sum_{\\substack{k \\mid n \\\\ k < n}} k = \\sigma(n) - n \\implies r(n) - r(n - 1) = (n - 1) - \\bigl(\\sigma(n) - n\\bigr) = 2n - 1 - \\sigma(n)',
            reason: 'By Def 6.1(4), removing the divisor $k = n$ from $\\sigma(n)$ converts $r(n) = r(n - 1)$ into $\\sigma(n) = 2n - 1$.',
            highlight: true,
          },
        ],
        math: ['r(n) - r(n - 1) = (n \\bmod n) + \\sum_{k=1}^{n-1} \\bigl(1 - k\\mathbf{1}_{k \\mid n}\\bigr) = (n - 1) - \\sum_{\\substack{k \\mid n \\\\ k < n}} k = (n - 1) - \\bigl(\\sigma(n) - n\\bigr) = 2n - 1 - \\sigma(n)'],
        note: 'The $k = n$ term is $n \\bmod n = 0$, while summing $k\\mathbf{1}_{k \\mid n}$ over $1 \\le k \\le n - 1$ yields the sum of proper divisors of $n$, which equals $\\sigma(n) - n$.',
        isKeyManipulation: true,
        tag: 'sigma-bridge',
        chips: [{ text: '$r(n) - r(n-1) = 2n - 1 - \\sigma(n)$', tone: 'green', tag: 'sigma-bridge' }],
      },
      {
        label: '3. Every power of two n = 2ᵐ solves σ(n) = 2n − 1',
        whyMove:
          'To exhibit infinitely many solutions of $\\sigma(n) = 2n - 1$, test powers of two $n = 2^m$ ($m \\ge 1$), whose geometric divisor sum evaluates immediately to $2^{m+1} - 1$.',
        lines: [
          {
            math: 'r(n) = r(n - 1) \\iff 2n - 1 - \\sigma(n) = 0 \\iff \\sigma(n) = 2n - 1',
            reason: 'Set the difference formula from Step 2 equal to $0$.',
          },
          {
            math: 'n = 2^m \\; (m \\in \\mathbb{Z}_{>0}) \\implies \\sigma(2^m) = 1 + 2 + 2^2 + \\dots + 2^m = 2^{m+1} - 1 = 2(2^m) - 1 = 2n - 1',
            reason: 'Every positive power of $2$ solves $\\sigma(n) = 2n - 1$ (e.g., $r(2)=r(1)=0$, $r(4)=r(3)=1$, $r(8)=r(7)=8$), giving infinitely many $n \\ge 2$.',
            highlight: true,
          },
        ],
        math: ['r(n) = r(n - 1) \\iff \\sigma(n) = 2n - 1; \\qquad n = 2^m \\; (m \\ge 1) \\implies \\sigma(2^m) = 2^{m+1} - 1 = 2n - 1 \\; \\checkmark'],
        note: 'Thus $r(2^m) = r(2^m - 1)$ holds for all $m = 1, 2, 3, \\dots$ (for instance, $r(2) = r(1) = 0$, $r(4) = r(3) = 1$, $r(8) = r(7) = 8$), giving infinitely many solutions.',
        isKeyManipulation: true,
        tag: 'pow2-inf',
        chips: [{ text: '$n = 2^m \\implies \\sigma(2^m) = 2n - 1$', tone: 'gold', tag: 'pow2-inf' }],
      },
    ],
    takeaway:
      'The discrete difference $\\lfloor n/k \\rfloor - \\lfloor (n-1)/k \\rfloor = \\mathbf{1}_{k \\mid n}$ links floor sums directly to multiplicative divisor functions ($\\tau$ in WE 7.16, $\\sigma$ here), turning remainder sums into $\\sigma(n) = 2n - 1$.',
    pitfall:
      'Summing $k\\mathbf{1}_{k \\mid n}$ over $1 \\le k \\le n - 1$ yields the sum of proper divisors $\\sigma(n) - n$, not $\\sigma(n)$. Dropping $-n$ leads to the impossible condition $\\sigma(n) = n - 1$ for $n \\ge 2$.\n\nAlso do not claim that powers of two $n = 2^m$ are the only solutions to $\\sigma(n) = 2n - 1$: whether odd almost-perfect numbers exist is an open problem, and the question only asks for infinitely many $n$.',
    relations: [
      { kind: 'requires', target: '6/def-6.1' },
    ],
  },
];
