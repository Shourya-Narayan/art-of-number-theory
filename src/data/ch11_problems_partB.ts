import type { ProofItemData } from './types';

/**
 * Chapter 11 (Part B): Remaining Level 2 ISI PYQs & Level 3 Olympiad Challenges (19 items)
 * - Level 2 (Official ISI PYQs, Part B): l2.15-l2.29 (15 items)
 * - Level 3 (Olympiad Challenges): l3.1-l3.4 (4 items)
 */
export const CH11_PROBLEM_ITEMS_PART_B: ProofItemData[] = [
  // =========================================================================
  // LEVEL 2 (PART B): OFFICIAL ISI PAST YEAR QUESTIONS (15 items)
  // =========================================================================
  {
    id: 'l2.15',
    chapter: 11,
    badge: 'L2.15',
    title: 'Difference of Two Squares Criterion (ISI UGA 2021)',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGA 2021, Q22',
    isPyq: true,
    page: 433,
    statement:
      'For a positive integer $n$, the equation $x^2 = n + y^2$, $x, y$ integers, does not have a solution if and only if\n(A) $n = 2$.\n(B) $n$ is a prime number.\n(C) $n$ is an odd number.\n(D) $n$ is an even number not divisible by $4$.',
    hint:
      'Rewrite $x^2 - y^2 = n$ as $(x - y)(x + y) = n$ and observe that $x - y$ and $x + y$ have the same parity. Which positive integers $n$ fail to factor into two integers of matching parity (Theorem 11.1)?',
    keyIdea:
      'Moving $y^2$ to the left turns $x^2 = n + y^2$ into $(x - y)(x + y) = n$ over $\\mathbb{Z}$. Because the two factors differ by $2y$, they must share the same parity, immediately pointing to $n \\equiv 2 \\pmod{4}$ as the exact obstruction of Theorem 11.1(a).',
    steps: [
      {
        label: '1. Construct Explicit Solutions for Odd n and Multiples of 4',
        whyMove:
          'Before hunting for a modular obstruction, check which positive integers $n$ definitely work over $\\mathbb{Z}$: consecutive squares cover every odd integer, and squares two apart cover every multiple of $4$, immediately narrowing any impossible values to $n \\equiv 2 \\pmod{4}$.',
        lines: [
          {
            math: 'x^2 = n + y^2 \\iff x^2 - y^2 = n \\qquad (x, y \\in \\mathbb{Z})',
            reason: 'Move $y^2$ to the left to put the equation in the standard difference-of-squares form of Theorem 11.1(a).',
          },
          {
            math: 'n = 2k + 1 \\implies (k + 1)^2 - k^2 = 2k + 1 = n \\qquad (k \\ge 0)',
            reason: 'Consecutive squares differ by $2k + 1$, realizing every odd positive integer (including $n = 1$ via $1^2 - 0^2$).',
          },
          {
            math: 'n = 4m \\implies (m + 1)^2 - (m - 1)^2 = 4m = n \\qquad (m \\ge 1)',
            reason: 'Squares two units apart differ by $4m$, realizing every positive multiple of $4$ (including $n = 4$ via $2^2 - 0^2$).',
            highlight: true,
          },
        ],
        math: [
          'n = 2k + 1 \\implies (k + 1)^2 - k^2 = n',
          'n = 4m \\implies (m + 1)^2 - (m - 1)^2 = n',
        ],
        note: 'By Theorem 11.1(a), every odd integer $n = 2k + 1$ and every multiple of $4$, $n = 4m$, is explicitly represented as a difference of two integer squares.',
        tag: 'l2.15-exist',
        chips: [{ text: 'Odd & 4m always solvable', tone: 'green', tag: 'l2.15-exist' }],
      },
      {
        label: '2. Prove Same-Parity Obstruction for n ≡ 2 (mod 4)',
        whyMove:
          'To prove that every remaining residue $n \\equiv 2 \\pmod{4}$ is impossible, factor $x^2 - y^2 = (x - y)(x + y)$ and compare the two factors modulo $2$ so that any single factor of $2$ brings a second factor of $2$ with it.',
        lines: [
          {
            math: 'x^2 - y^2 = (x - y)(x + y) = n',
            reason: 'Factor the difference of squares over $\\mathbb{Z}$ into two integer factors.',
          },
          {
            math: '(x + y) - (x - y) = 2y \\equiv 0 \\pmod{2} \\implies x + y \\equiv x - y \\pmod{2}',
            reason: 'Their difference $2y$ is even, so $x - y$ and $x + y$ must share the same parity.',
          },
          {
            math: '\\text{both odd} \\implies 2 \\nmid n; \\qquad \\text{both even} \\implies 4 \\mid n \\implies n \\not\\equiv 2 \\pmod{4}',
            reason: 'Two odd factors yield an odd product, while two even factors yield a multiple of $4$, ruling out $n \\equiv 2 \\pmod{4}$.',
            highlight: true,
          },
        ],
        math: [
          'x^2 - y^2 = (x - y)(x + y) = n',
          '(x + y) - (x - y) = 2y \\equiv 0 \\pmod{2} \\implies n \\not\\equiv 2 \\pmod{4}',
        ],
        note: 'Because $x - y$ and $x + y$ have the same parity, their product is either odd (when both are odd) or divisible by $4$ (when both are even), never singly even.',
        isKeyManipulation: true,
        tag: 'l2.15-mod4',
        chips: [{ text: 'x − y ≡ x + y (mod 2)', tone: 'blue', tag: 'l2.15-mod4' }],
      },
      {
        label: '3. Conclude Exact Failure Condition: Option (D)',
        whyMove:
          'Combine the constructive existence families from Step 1 with the parity obstruction from Step 2 to match the exact wording of the answer choices.',
        lines: [
          {
            math: '\\exists\\, x, y \\in \\mathbb{Z}:\\; x^2 = n + y^2 \\iff n \\not\\equiv 2 \\pmod{4}',
            reason: 'Combine the explicit constructions in Step 1 with the parity obstruction in Step 2 into an exact equivalence.',
          },
          {
            math: '\\text{No integer solution} \\iff n \\equiv 2 \\pmod{4} \\iff (2 \\mid n \\text{ and } 4 \\nmid n) \\implies \\text{Option (D)}',
            reason: 'Translate $n \\equiv 2 \\pmod{4}$ into words: an even integer not divisible by $4$, confirming Option (D).',
            highlight: true,
          },
        ],
        math: ['x^2 = n + y^2 \\text{ has no integer solution} \\iff n \\equiv 2 \\pmod{4}'],
        note: 'Since every odd integer and every multiple of $4$ can be written as $x^2 - y^2$, the only impossible values are $n \\equiv 2 \\pmod{4}$ (even numbers not divisible by $4$), confirming Option (D).',
        tag: 'l2.15-ans',
        chips: [{ text: 'Option (D): even, 4 ∤ n', tone: 'gold', tag: 'l2.15-ans' }],
      },
    ],
    takeaway:
      'Over $\\mathbb{Z}$, $x^2 - y^2 = n$ is solvable if and only if $n \\not\\equiv 2 \\pmod{4}$ (note that $n = 1$ and $n = 4$ are allowed here because $y = 0$ is permitted).',
    pitfall:
      'Confusing this $\\mathbb{Z}$-domain problem with CMI 2018 A5 (L2.1, over $\\mathbb{Z}_{>0}$) leads people to wrongly reject $n = 1$ and $n = 4$; here $y = 0$ is allowed, so $1^2 = 1 + 0^2$ and $2^2 = 4 + 0^2$ are valid and Option (D) holds cleanly.',
    relations: [
      { kind: 'requires', target: '11/thm-11.1' },
      { kind: 'motivates', target: '11/l3.4' },
    ],
  },
  {
    id: 'l2.16',
    chapter: 11,
    badge: 'L2.16',
    title: 'Triple-Factor Parity Trap xy(x+y+1) = 5²⁰¹⁸ + 1',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGA 2018, Q17',
    isPyq: true,
    priority: 'essential',
    page: 434,
    statement:
      'The number of pairs of integers $(x, y)$ satisfying the equation $xy(x + y + 1) = 5^{2018} + 1$ is:\n(A) $0$  (B) $2$  (C) $1009$  (D) $2018$',
    hint:
      'Check the parity of the three factors $x$, $y$, and $x + y + 1$ by summing them: an odd sum forces either zero or two of them to be even. Compare $xy(x + y + 1) \\pmod{4}$ against $5^{2018} + 1 \\pmod{4}$.',
    keyIdea:
      'A huge right-hand side $5^{2018} + 1$ with answer choice $0$ signals a small-modulus obstruction. Notice that $5^{2018} + 1 \\equiv 2 \\pmod{4}$, while the three factors $x, y, x + y + 1$ sum to $2(x + y) + 1$ (odd), so either zero or two of them are even.',
    steps: [
      {
        label: '1. Sum the Three Integer Factors Modulo 2',
        whyMove:
          'With an astronomical right-hand side $5^{2018} + 1$ and $0$ among the answer choices, test a small modulus before attempting any factorization; adding the three left-hand factors $x$, $y$, and $x + y + 1$ immediately exposes a parity constraint.',
        lines: [
          {
            math: 'x + y + (x + y + 1) = 2(x + y) + 1 \\equiv 1 \\pmod{2}',
            reason: 'Add the three factors on the left-hand side; the $x$ and $y$ terms double, leaving an odd sum.',
          },
          {
            math: '\\text{Count of even factors among } \\{x,\\, y,\\, x + y + 1\\} \\in \\{0, 2\\}',
            reason: 'Three integers with an odd sum must have an odd number of odd entries, so either zero or two of them are even.',
            highlight: true,
          },
        ],
        math: ['x + y + (x + y + 1) = 2(x + y) + 1 \\equiv 1 \\pmod{2}'],
        note: 'Because the sum of the three integer factors $x$, $y$, and $x + y + 1$ is odd, either all three factors are odd or exactly two are even and one is odd.',
        isKeyManipulation: true,
        tag: 'l2.16-sum',
        chips: [{ text: 'Sum of 3 factors is odd', tone: 'blue', tag: 'l2.16-sum' }],
      },
      {
        label: '2. Deduce LHS Can Never Be Singly Even (Mod 4)',
        whyMove:
          'Because modulo $2$ allows the product to be even, lift the parity count from Step 1 to modulo $4$: zero even factors make the product odd, whereas two even factors supply at least $2 \\cdot 2 = 4$.',
        lines: [
          {
            math: '\\text{0 even factors (all 3 odd)} \\implies xy(x + y + 1) \\equiv 1 \\text{ or } 3 \\pmod{4}',
            reason: 'A product of three odd integers is odd and therefore cannot be congruent to $2 \\pmod{4}$.',
          },
          {
            math: '\\text{2 even factors, 1 odd factor} \\implies 2 \\cdot 2 = 4 \\mid xy(x + y + 1) \\implies xy(x + y + 1) \\equiv 0 \\pmod{4}',
            reason: 'Two even factors contribute at least two powers of $2$, forcing the product to vanish modulo $4$.',
          },
          {
            math: '\\therefore\\; xy(x + y + 1) \\not\\equiv 2 \\pmod{4} \\qquad (\\forall\\, x, y \\in \\mathbb{Z})',
            reason: 'Combine both cases: the left-hand side can never be singly even modulo $4$.',
            highlight: true,
          },
        ],
        math: [
          '\\text{3 odd} \\implies xy(x + y + 1) \\text{ odd}; \\qquad \\text{2 even, 1 odd} \\implies 4 \\mid xy(x + y + 1)',
          '\\therefore\\; xy(x + y + 1) \\not\\equiv 2 \\pmod{4}',
        ],
        note: 'In the first case the product $xy(x + y + 1)$ is odd; in the second case it is divisible by $4$. In neither case can the left-hand side be congruent to $2 \\pmod{4}$.',
        isKeyManipulation: true,
        tag: 'l2.16-lhs',
        chips: [{ text: 'LHS ≢ 2 (mod 4)', tone: 'violet', tag: 'l2.16-lhs' }],
      },
      {
        label: '3. Evaluate RHS Modulo 4 and Conclude 0 Solutions: Option (A)',
        whyMove:
          'Compare the excluded residue $2 \\pmod{4}$ against $5^{2018} + 1 \\pmod{4}$; since $5 \\equiv 1 \\pmod{4}$, the huge exponent $2018$ reduces at once.',
        lines: [
          {
            math: '5 \\equiv 1 \\pmod{4} \\implies 5^{2018} + 1 \\equiv 1^{2018} + 1 = 2 \\pmod{4}',
            reason: 'Reduce the base $5$ modulo $4$ first so the $2018$-th power collapses to $1$.',
          },
          {
            math: 'xy(x + y + 1) \\not\\equiv 2 \\equiv 5^{2018} + 1 \\pmod{4} \\implies 0 \\text{ solutions} \\implies \\text{Option (A)}',
            reason: 'The left-hand and right-hand sides cannot match modulo $4$, ruling out all integer pairs and confirming Option (A).',
            highlight: true,
          },
        ],
        math: ['5^{2018} + 1 \\equiv 1^{2018} + 1 = 2 \\pmod{4} \\implies \\text{0 solutions}'],
        note: 'Since $5 \\equiv 1 \\pmod{4}$, the right-hand side satisfies $5^{2018} + 1 \\equiv 2 \\pmod{4}$, contradicting Step 2. Hence there are $0$ integer solutions, Option (A).',
        tag: 'l2.16-rhs',
        chips: [{ text: 'Option (A): 0 solutions', tone: 'red', tag: 'l2.16-rhs' }],
      },
    ],
    takeaway:
      'Whenever three integer factors have an odd sum (such as $x, y, x + y + 1$), their product is either odd or a multiple of $4$, and can never equal $2 \\pmod{4}$.',
    pitfall:
      'Checking only modulo $2$ catches nothing because both $xy(x + y + 1)$ and $5^{2018} + 1$ can be even; you must check modulo $4$, where $x, y, x + y + 1$ having an odd sum prevents a single factor of $2$, while $5^{2018} + 1 \\equiv 2 \\pmod{4}$ has $v_2 = 1$.',
    relations: [
      { kind: 'requires', target: '11/thm-11.1' },
    ],
  },
  {
    id: 'l2.17',
    chapter: 11,
    badge: 'L2.17',
    title: 'Completing the Square on a² − 16a + 67 = k² (ISI UGA 2018)',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGA 2018, Q25',
    isPyq: true,
    page: 434,
    statement:
      'The sum of all natural numbers $a$ such that $a^2 - 16a + 67$ is a perfect square is:\n(A) $10$  (B) $12$  (C) $16$  (D) $22$',
    hint:
      'Complete the square directly on $a^2 - 16a + 67 = k^2$ to obtain $(a - 8)^2 + 3 = k^2$, then rewrite it as $(k - (a - 8))(k + (a - 8)) = 3$ and solve over natural numbers $a$.',
    keyIdea:
      'Because the linear coefficient $-16$ is even, we can complete the square directly without scaling by $4$: $(a - 8)^2 + 3 = k^2$ turns into a difference of squares equal to the prime $3$, leaving only two positive factorizations.',
    steps: [
      {
        label: '1. Complete the Square Directly and Factor',
        whyMove:
          'Whenever a monic quadratic in $a$ equals $k^2$ and its linear coefficient is even, complete the square directly without multiplying by $4$; moving $(a - 8)^2$ across turns the condition into a difference of squares equal to a small constant.',
        lines: [
          {
            math: 'a^2 - 16a + 67 = (a - 8)^2 - 64 + 67 = (a - 8)^2 + 3',
            reason: 'Group $a^2 - 16a = (a - 8)^2 - 64$ and combine $-64 + 67 = 3$.',
          },
          {
            math: 'k^2 - (a - 8)^2 = 3 \\iff \\bigl(k - (a - 8)\\bigr)\\bigl(k + (a - 8)\\bigr) = 3',
            reason: 'Subtract $(a - 8)^2$ from $k^2$ and factor the difference of squares over $\\mathbb{Z}$ (Thm 11.1).',
          },
          {
            math: 'k \\ge 0 \\implies \\bigl(k - (a - 8)\\bigr) + \\bigl(k + (a - 8)\\bigr) = 2k \\ge 0 \\implies \\text{both factors are positive}',
            reason: 'Fix $k \\ge 0$ without loss of generality; positive product $3$ and nonnegative sum $2k$ rule out negative factor pairs.',
            highlight: true,
          },
        ],
        math: [
          'a^2 - 16a + 67 = k^2 \\iff (a - 8)^2 + 3 = k^2',
          '\\bigl(k - (a - 8)\\bigr)\\bigl(k + (a - 8)\\bigr) = 3 \\qquad (k \\in \\mathbb{Z}_{\\ge 0})',
        ],
        note: 'Taking $k \\ge 0$ without loss of generality, the sum of the two integer factors is $2k \\ge 0$, so both factors must be positive divisors of the prime $3$.',
        isKeyManipulation: true,
        tag: 'l2.17-factor',
        chips: [{ text: 'Positive factor sum = 2k ≥ 0', tone: 'blue', tag: 'l2.17-factor' }],
      },
      {
        label: '2. Enumerate Both Positive Factor Pairs of 3',
        whyMove:
          'Because $a - 8$ can be positive or negative, either factor $k - (a - 8)$ or $k + (a - 8)$ can be the larger one, so both ordered positive factorizations $(1, 3)$ and $(3, 1)$ of the prime $3$ yield valid solutions.',
        lines: [
          {
            math: '\\bigl(k + (a - 8)\\bigr) - \\bigl(k - (a - 8)\\bigr) = 2(a - 8)',
            reason: 'Subtract the first factor from the second to eliminate $k$ and isolate $a - 8$ directly.',
          },
          {
            math: '\\bigl(k - (a - 8),\\, k + (a - 8)\\bigr) = (1, 3) \\implies 2(a - 8) = 2 \\implies a = 9,\\; k = 2',
            reason: 'Solve the first ordered pair and check $9^2 - 16(9) + 67 = 4 = 2^2$.',
          },
          {
            math: '\\bigl(k - (a - 8),\\, k + (a - 8)\\bigr) = (3, 1) \\implies 2(a - 8) = -2 \\implies a = 7,\\; k = 2',
            reason: 'Solve the reversed ordered pair and check $7^2 - 16(7) + 67 = 4 = 2^2$, giving $a \\in \\{7, 9\\}$.',
            highlight: true,
          },
        ],
        math: [
          'k - (a - 8) = 1,\\; k + (a - 8) = 3 \\implies 2(a - 8) = 2 \\implies a = 9 \\quad (9^2 - 144 + 67 = 4 = 2^2)',
          'k - (a - 8) = 3,\\; k + (a - 8) = 1 \\implies 2(a - 8) = -2 \\implies a = 7 \\quad (7^2 - 112 + 67 = 4 = 2^2)',
        ],
        note: 'Subtracting the first factor from the second isolates $2(a - 8) = \\pm 2$, which gives $a = 9$ and $a = 7$ as the complete integer solution set.',
        tag: 'l2.17-cases',
        chips: [{ text: 'a ∈ {7, 9}', tone: 'green', tag: 'l2.17-cases' }],
      },
      {
        label: '3. Sum the Valid Natural Numbers: Option (C)',
        whyMove:
          'Verify that every integer solution recovered in Step 2 satisfies the natural-number restriction $a \\in \\mathbb{N}$ before adding them.',
        lines: [
          {
            math: '7,\\; 9 \\in \\mathbb{Z}_{>0} \\implies \\text{both solutions belong to } \\mathbb{N}',
            reason: 'Verify that neither integer candidate falls at or below $0$ before computing the requested sum.',
          },
          {
            math: '7 + 9 = 16 \\implies \\text{Option (C)}',
            reason: 'Add the two natural solutions to obtain $16$, confirming Option (C).',
            highlight: true,
          },
        ],
        math: ['7 + 9 = 16'],
        note: 'Both $a = 7$ and $a = 9$ are positive natural numbers, so summing all valid values gives $7 + 9 = 16$, confirming Option (C).',
        tag: 'l2.17-sum',
        chips: [{ text: 'Option (C): sum = 16', tone: 'gold', tag: 'l2.17-sum' }],
      },
    ],
    takeaway:
      'When $(x - h)^2 + D = k^2$ has all its solutions symmetric around $h$ ($h \\pm \\delta > 0$), each pair sums to $2h$ (here $2 \\cdot 8 = 16$).',
    pitfall:
      'Assuming $k - (a - 8) \\le k + (a - 8)$ (which secretly forces $a \\ge 8$) misses the second positive solution $a = 7$ coming from $(k - (a - 8), k + (a - 8)) = (3, 1)$, and forgets to verify that every integer solution found is indeed a natural number $a > 0$.',
    relations: [
      { kind: 'requires', target: '11/thm-11.1' },
    ],
  },
  {
    id: 'l2.18',
    chapter: 11,
    badge: 'L2.18',
    title: 'Perturbed Egyptian Fraction 1/a + 1/b + 1/c = 1 + 2/(abc)',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGA 2022, Q23',
    isPyq: true,
    priority: 'essential',
    page: 435,
    statement:
      'The number of triples $(a, b, c)$ of positive integers satisfying the equation $\\frac{1}{a} + \\frac{1}{b} + \\frac{1}{c} = 1 + \\frac{2}{abc}$ and such that $a < b < c$, equals:\n(A) $3$  (B) $2$  (C) $1$  (D) $0$',
    hint:
      'Use the strict ordering $a < b < c$ to bound the smallest denominator $a$: check whether $a \\ge 3$ can reach $1$, test $a = 1$, and once $a = 2$ is forced, clear denominators to solve the remaining SFFT equation in $b$ and $c$.',
    keyIdea:
      'The strict ordering $a < b < c$ lets us bound the smallest denominator $a$ immediately by comparing against $1$: $a \\ge 3$ makes the left-hand side strictly smaller than $1$, while $a = 1$ collapses to $b + c = 2$, forcing $a = 2$ and leaving a two-variable SFFT in $(b, c)$.',
    steps: [
      {
        label: '1. Rule Out a ≥ 3 and a = 1 via Strict Ordering',
        whyMove:
          'With three ordered positive denominators $a < b < c$, trap the smallest variable $a$ first by comparing the left-hand reciprocal sum against $1$: because the perturbation $2/(abc)$ is positive, the sum must strictly exceed $1$.',
        lines: [
          {
            math: 'a \\ge 3 \\implies b \\ge 4,\\; c \\ge 5 \\implies \\frac{1}{a} + \\frac{1}{b} + \\frac{1}{c} \\le \\frac{1}{3} + \\frac{1}{4} + \\frac{1}{5} = \\frac{47}{60} < 1 < 1 + \\frac{2}{abc}',
            reason: 'Use the strict ordering $a < b < c$ (Lemma 11.3) to bound the left side below $1$ whenever $a \\ge 3$.',
          },
          {
            math: 'a = 1 \\implies 1 + \\frac{1}{b} + \\frac{1}{c} = 1 + \\frac{2}{bc} \\implies b + c = 2',
            reason: 'Substitute $a = 1$, cancel $1$ from both sides, and multiply through by $bc$.',
          },
          {
            math: 'b \\ge 2,\\; c \\ge 3 \\implies b + c \\ge 5 > 2 \\; (\\bot) \\implies a = 2',
            reason: 'The strict ordering $1 < b < c$ makes $b + c = 2$ impossible, forcing $a = 2$ uniquely.',
            highlight: true,
          },
        ],
        math: [
          'a \\ge 3 \\implies \\frac{1}{a} + \\frac{1}{b} + \\frac{1}{c} \\le \\frac{1}{3} + \\frac{1}{4} + \\frac{1}{5} = \\frac{47}{60} < 1 < 1 + \\frac{2}{abc}',
          'a = 1 \\implies 1 + \\frac{1}{b} + \\frac{1}{c} = 1 + \\frac{2}{bc} \\implies b + c = 2 \\quad (\\bot \\text{ since } b \\ge 2, c \\ge 3)',
        ],
        note: 'Using $1 \\le a < b < c$, any choice $a \\ge 3$ bounds the left side below $1$, whereas $a = 1$ yields $b + c = 2$, contradicting $b \\ge 2$ and $c \\ge 3$. Thus $a = 2$ is forced.',
        isKeyManipulation: true,
        tag: 'l2.18-bound',
        chips: [{ text: 'a = 2 uniquely forced', tone: 'blue', tag: 'l2.18-bound' }],
      },
      {
        label: '2. Substitute a = 2 and Factor via SFFT',
        whyMove:
          'Fixing $a = 2$ leaves a bilinear equation in two variables $(b, c)$; clear denominators and apply Simon’s Favorite Factoring Trick (SFFT) by adding the constant product of the linear coefficients to both sides.',
        lines: [
          {
            math: '\\frac{1}{2} + \\frac{1}{b} + \\frac{1}{c} = 1 + \\frac{2}{2bc} = 1 + \\frac{1}{bc}',
            reason: 'Substitute $a = 2$ and simplify the perturbation term $2/(2bc)$ to $1/(bc)$.',
          },
          {
            math: 'bc + 2c + 2b = 2bc + 2 \\iff bc - 2b - 2c + 2 = 0',
            reason: 'Multiply through by $2bc$ and gather every term on one side.',
          },
          {
            math: 'bc - 2b - 2c + 4 = 2 \\iff (b - 2)(c - 2) = 2',
            reason: 'Add $2$ to both sides to complete the SFFT factorization $(b - 2)(c - 2) = 2$ (Thm 11.1).',
            highlight: true,
          },
        ],
        math: [
          'bc + 2c + 2b = 2bc + 2 \\iff bc - 2b - 2c + 2 = 0 \\iff (b - 2)(c - 2) = 2',
        ],
        note: 'Substituting $a = 2$ into $\\frac{1}{2} + \\frac{1}{b} + \\frac{1}{c} = 1 + \\frac{1}{bc}$ and clearing denominators by $2bc$ gives $bc - 2b - 2c + 2 = 0$, which factors via SFFT as $(b - 2)(c - 2) = 2$.',
        isKeyManipulation: true,
        tag: 'l2.18-sfft',
        chips: [{ text: '(b − 2)(c − 2) = 2', tone: 'violet', tag: 'l2.18-sfft' }],
      },
      {
        label: '3. Solve Using 0 < b − 2 < c − 2: Option (C)',
        whyMove:
          'Filter the factor pairs of $2$ through the strict inequality $2 = a < b < c$ and substitute the resulting triple back into the original equation to rule out extraneous roots.',
        lines: [
          {
            math: '2 = a < b < c \\implies 0 < b - 2 < c - 2 \\implies (b - 2, c - 2) = (1, 2) \\implies (a, b, c) = (2, 3, 4)',
            reason: 'Because both factors are positive with $b - 2 < c - 2$, the prime $2$ admits only the ordered pair $(1, 2)$.',
          },
          {
            math: '\\frac{1}{2} + \\frac{1}{3} + \\frac{1}{4} = \\frac{13}{12} = 1 + \\frac{2}{2 \\cdot 3 \\cdot 4} \\implies 1 \\text{ triple} \\implies \\text{Option (C)}',
            reason: 'Verify $(2, 3, 4)$ directly in the original equation and confirm Option (C).',
            highlight: true,
          },
        ],
        math: [
          '0 < b - 2 < c - 2 \\implies (b - 2, c - 2) = (1, 2) \\implies (a, b, c) = (2, 3, 4)',
          '\\text{Check: } \\frac{1}{2} + \\frac{1}{3} + \\frac{1}{4} = \\frac{13}{12} = 1 + \\frac{2}{24}',
        ],
        note: 'Since $2 < b < c$ implies $0 < b - 2 < c - 2$, only $(1, 2)$ fits, yielding $(a, b, c) = (2, 3, 4)$. Direct check confirms $13/12 = 1 + 2/24$, so there is $1$ triple, Option (C).',
        tag: 'l2.18-ans',
        chips: [{ text: 'Option (C): 1 triple (2, 3, 4)', tone: 'green', tag: 'l2.18-ans' }],
      },
    ],
    takeaway:
      'In a perturbed Egyptian-fraction equation with $a < b < c$, bound $a$ first using the strict tail $\\frac{1}{a} + \\frac{1}{a+1} + \\frac{1}{a+2}$ to reduce to a two-variable SFFT.',
    pitfall:
      'Jumping straight to $(b - 2)(c - 2) = 2$ without ruling out $a = 1$ leaves the argument incomplete (at $a = 1$ the perturbation $2/(abc)$ still cancels $1$ on both sides, requiring $b + c = 2$ to reject it); also remember $a < b < c$ forbids reversing $(b, c) = (3, 4)$ into $(4, 3)$.',
    relations: [
      { kind: 'requires', target: '11/lem-11.3' },
      { kind: 'requires', target: '11/thm-11.1' },
      { kind: 'motivates', target: '11/l2.19' },
    ],
  },
  {
    id: 'l2.19',
    chapter: 11,
    badge: 'L2.19',
    title: 'Four-Term Egyptian Fraction Sum 11/6 (ISI UGA 2019)',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGA 2019, Q17',
    isPyq: true,
    page: 435,
    statement:
      'Let $a_1 < a_2 < a_3 < a_4$ be positive integers such that $\\sum_{i=1}^{4} \\frac{1}{a_i} = \\frac{11}{6}$. Then, $a_4 - a_2$ equals\n(A) $11$  (B) $10$  (C) $9$  (D) $8$',
    hint:
      'Bound the smallest denominator $a_1$ using $a_1 < a_2 < a_3 < a_4$ by comparing $\\frac{1}{a_1} + \\frac{1}{a_1+1} + \\frac{1}{a_1+2} + \\frac{1}{a_1+3}$ with $\\frac{11}{6}$. Repeat the same upper bound on $a_2$, then finish $(a_3, a_4)$ via SFFT.',
    keyIdea:
      'Because $11/6 > 1$ is large for a sum of four distinct unit fractions, sequential bounding on $a_1 < a_2 < a_3 < a_4$ pins down the smallest denominators one by one: $a_1 \\ge 2$ falls short of $11/6$, then $a_2 \\ge 3$ falls short of $5/6$, leaving a two-term SFFT for $(a_3, a_4)$.',
    steps: [
      {
        label: '1. Squeeze a₁ = 1 via Strict Ordering',
        whyMove:
          'A four-term unit-fraction sum equal to $11/6$ is very large, so peel off the denominators from smallest to largest using the strict tail bound $\\frac{1}{a_1} + \\frac{1}{a_1+1} + \\frac{1}{a_1+2} + \\frac{1}{a_1+3}$ (Lemma 11.3).',
        lines: [
          {
            math: 'a_1 \\ge 2 \\implies (a_1, a_2, a_3, a_4) \\ge (2, 3, 4, 5)',
            reason: 'Strict ordering $a_1 < a_2 < a_3 < a_4$ forces each successive denominator to rise by at least $1$.',
          },
          {
            math: '\\sum_{i=1}^{4} \\frac{1}{a_i} \\le \\frac{1}{2} + \\frac{1}{3} + \\frac{1}{4} + \\frac{1}{5} = \\frac{77}{60} < \\frac{110}{60} = \\frac{11}{6}',
            reason: 'Compare the maximal tail sum $77/60$ against the target $11/6 = 110/60$ to eliminate every $a_1 \\ge 2$.',
          },
          {
            math: 'a_1 = 1 \\implies \\frac{1}{a_2} + \\frac{1}{a_3} + \\frac{1}{a_4} = \\frac{11}{6} - 1 = \\frac{5}{6}',
            reason: 'Subtract $1/a_1 = 1$ from $11/6$ to reduce the problem to three denominators $2 \\le a_2 < a_3 < a_4$.',
            highlight: true,
          },
        ],
        math: [
          'a_1 \\ge 2 \\implies \\sum_{i=1}^{4} \\frac{1}{a_i} \\le \\frac{1}{2} + \\frac{1}{3} + \\frac{1}{4} + \\frac{1}{5} = \\frac{77}{60} < \\frac{110}{60} = \\frac{11}{6}',
          '\\implies a_1 = 1, \\qquad \\frac{1}{a_2} + \\frac{1}{a_3} + \\frac{1}{a_4} = \\frac{5}{6}',
        ],
        note: 'Because the four denominators are strictly increasing, $a_1 \\ge 2$ gives at most $77/60 < 11/6$. Therefore $a_1 = 1$, leaving $2 \\le a_2 < a_3 < a_4$ with reciprocal sum $5/6$.',
        isKeyManipulation: true,
        tag: 'l2.19-a1',
        chips: [{ text: 'a₁ = 1 forced', tone: 'blue', tag: 'l2.19-a1' }],
      },
      {
        label: '2. Squeeze a₂ = 2 by Eliminating a₂ ≥ 4 and a₂ = 3',
        whyMove:
          'Repeat the strict tail bound on $a_2$: a first pass rules out $a_2 \\ge 4$, and testing the boundary candidate $a_2 = 3$ directly eliminates it as well, leaving only a two-variable equation.',
        lines: [
          {
            math: 'a_2 \\ge 4 \\implies \\frac{1}{a_2} + \\frac{1}{a_3} + \\frac{1}{a_4} \\le \\frac{1}{4} + \\frac{1}{5} + \\frac{1}{6} = \\frac{37}{60} < \\frac{50}{60} = \\frac{5}{6}',
            reason: 'Any choice $a_2 \\ge 4$ falls strictly short of $5/6$, capping the remaining candidates at $a_2 \\in \\{2, 3\\}$.',
          },
          {
            math: 'a_2 = 3 \\implies \\frac{1}{a_3} + \\frac{1}{a_4} = \\frac{1}{2}, \\quad \\text{but } \\frac{1}{a_3} + \\frac{1}{a_4} \\le \\frac{1}{4} + \\frac{1}{5} = \\frac{9}{20} < \\frac{1}{2}',
            reason: 'Since $a_3 \\ge 4$ and $a_4 \\ge 5$, the remaining two reciprocals cannot reach $1/2$, ruling out $a_2 = 3$.',
          },
          {
            math: 'a_2 = 2 \\implies \\frac{1}{a_3} + \\frac{1}{a_4} = \\frac{5}{6} - \\frac{1}{2} = \\frac{1}{3}',
            reason: 'Fix $a_2 = 2$ and subtract $1/2$ from $5/6$ to isolate the final pair $(a_3, a_4)$.',
            highlight: true,
          },
        ],
        math: [
          'a_2 \\ge 4 \\implies \\frac{1}{a_2} + \\frac{1}{a_3} + \\frac{1}{a_4} \\le \\frac{1}{4} + \\frac{1}{5} + \\frac{1}{6} = \\frac{37}{60} < \\frac{50}{60} = \\frac{5}{6}',
          'a_2 = 3 \\implies \\frac{1}{a_3} + \\frac{1}{a_4} \\le \\frac{1}{4} + \\frac{1}{5} = \\frac{9}{20} < \\frac{1}{2} = \\frac{5}{6} - \\frac{1}{3}',
        ],
        note: 'Both $a_2 \\ge 4$ and $a_2 = 3$ fail to reach $5/6$, forcing $a_2 = 2$ and reducing the remaining two terms to $\\frac{1}{a_3} + \\frac{1}{a_4} = \\frac{5}{6} - \\frac{1}{2} = \\frac{1}{3}$.',
        isKeyManipulation: true,
        tag: 'l2.19-a2',
        chips: [{ text: 'a₂ = 2 forced', tone: 'violet', tag: 'l2.19-a2' }],
      },
      {
        label: '3. Solve Remaining 2-Variable SFFT and Compute a₄ − a₂',
        whyMove:
          'Clear denominators on $\\frac{1}{a_3} + \\frac{1}{a_4} = \\frac{1}{3}$ and factor via SFFT, then filter the divisors of $9$ by the strict inequality $a_3 < a_4$ before computing $a_4 - a_2$.',
        lines: [
          {
            math: '3a_3 + 3a_4 = a_3 a_4 \\iff a_3 a_4 - 3a_3 - 3a_4 + 9 = 9 \\iff (a_3 - 3)(a_4 - 3) = 9',
            reason: 'Multiply through by $3a_3 a_4$ and add $9$ to both sides to factor via SFFT.',
          },
          {
            math: '\\frac{1}{a_3} < \\frac{1}{3} \\implies 3 < a_3 < a_4 \\implies (a_3 - 3, a_4 - 3) = (1, 9) \\implies (a_3, a_4) = (4, 12)',
            reason: 'Strict positivity and ordering $0 < a_3 - 3 < a_4 - 3$ reject $(3, 3)$, leaving only $(1, 9)$.',
          },
          {
            math: '\\text{Check: } 1 + \\frac{1}{2} + \\frac{1}{4} + \\frac{1}{12} = \\frac{22}{12} = \\frac{11}{6}; \\qquad a_4 - a_2 = 12 - 2 = 10 \\implies \\text{Option (B)}',
            reason: 'Verify the tuple $(1, 2, 4, 12)$ directly and compute $a_4 - a_2 = 10$, confirming Option (B).',
            highlight: true,
          },
        ],
        math: [
          '3a_3 + 3a_4 = a_3 a_4 \\iff (a_3 - 3)(a_4 - 3) = 9',
          '0 < a_3 - 3 < a_4 - 3 \\implies (a_3, a_4) = (4, 12), \\qquad a_4 - a_2 = 12 - 2 = 10',
        ],
        note: 'Strict ordering $3 < a_3 < a_4$ selects the factor pair $(1, 9)$, giving $(1, 2, 4, 12)$ (check: $1 + 1/2 + 1/4 + 1/12 = 11/6$). Thus $a_4 - a_2 = 10$, Option (B).',
        tag: 'l2.19-ans',
        chips: [{ text: 'Option (B): a₄ − a₂ = 10', tone: 'green', tag: 'l2.19-ans' }],
      },
    ],
    takeaway:
      'With strict inequality $a_1 < a_2 < \\dots < a_n$, bounding the tail by $\\frac{1}{k} + \\frac{1}{k+1} + \\cdots$ is much sharper than $\\frac{n-k+1}{k}$ and prunes candidates rapidly.',
    pitfall:
      'In $(a_3 - 3)(a_4 - 3) = 9$, accidentally keeping the equal factor pair $(3, 3) \\mapsto (a_3, a_4) = (6, 6)$ violates the strict ordering $a_3 < a_4$; likewise, using the weaker non-strict bound $3/a_2 \\ge 5/6$ leaves $a_2 = 3$ alive until you tighten with $\\frac{1}{4} + \\frac{1}{5} < \\frac{1}{2}$.',
    relations: [
      { kind: 'requires', target: '11/lem-11.3' },
    ],
  },
  {
    id: 'l2.20',
    chapter: 11,
    badge: 'L2.20',
    title: 'Adjacent Binomial Product Square (ISI UGA 2019)',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGA 2019, Q26',
    isPyq: true,
    page: 436,
    statement:
      'The number of integers $n \\ge 10$ such that the product $\\binom{n}{10} \\cdot \\binom{n+1}{10}$ is a perfect square is\n(A) $0$  (B) $1$  (C) $2$  (D) $3$',
    hint:
      'Write out the ratio of $\\binom{n + 1}{10}$ to $\\binom{n}{10}$ (or factor out the shared square block from their product) to reduce the square condition directly to $(n + 1)(n - 9) = k^2$, then complete the square around $n - 4$.',
    keyIdea:
      'In the product of two consecutive binomial coefficients $\\binom{n}{10}$ and $\\binom{n+1}{10}$, nine of the ten numerator factors and the entire denominator $10!$ appear twice. Pulling out that rational square $R^2$ leaves only $(n + 1)(n - 9) = k^2$, which factors cleanly after centering at $n - 4$.',
    steps: [
      {
        label: '1. Factor Out the Squared Overlap R²',
        whyMove:
          'Consecutive binomial coefficients $\\binom{n}{10}$ and $\\binom{n+1}{10}$ share nine of their ten numerator factors and the full denominator $10!$, so factoring out their shared rational square $R^2$ immediately collapses a degree-$20$ product into a quadratic.',
        lines: [
          {
            math: '\\binom{n}{10}\\binom{n+1}{10} = \\frac{n(n-1)\\cdots(n-9)}{10!} \\cdot \\frac{(n+1)n\\cdots(n-8)}{10!}',
            reason: 'Expand both binomial coefficients into falling products of length $10$ over $10!$.',
          },
          {
            math: '\\binom{n}{10}\\binom{n+1}{10} = \\left(\\frac{n(n-1)\\cdots(n-8)}{10!}\\right)^2 (n + 1)(n - 9) = R^2 \\cdot (n + 1)(n - 9)',
            reason: 'Group the nine repeated factors $n, n - 1, \\dots, n - 8$ and both copies of $10!$ into the positive rational square $R^2$ (since $n \\ge 10 \\implies n - 8 \\ge 2 > 0$, we have $R > 0$).',
          },
          {
            math: 'N = R^2(n + 1)(n - 9) \\text{ is a square} \\iff \\sqrt{(n + 1)(n - 9)} = \\frac{\\sqrt{N}}{R} \\in \\mathbb{Q} \\iff (n + 1)(n - 9) = k^2',
            reason: 'Since $R > 0$, dividing by $R$ is valid, and an integer with a rational square root is itself an integer square, reducing the degree-$20$ condition to a quadratic.',
            highlight: true,
          },
        ],
        math: [
          '\\binom{n}{10}\\binom{n+1}{10} = \\frac{n(n-1)\\cdots(n-9)}{10!} \\cdot \\frac{(n+1)n\\cdots(n-8)}{10!} = R^2 \\cdot (n + 1)(n - 9)',
          'R = \\frac{n(n-1)\\cdots(n-8)}{10!} \\in \\mathbb{Q}_{>0}',
        ],
        note: 'Since $N = \\binom{n}{10}\\binom{n+1}{10}$ is a positive integer, $N$ is a square if and only if $\\sqrt{(n + 1)(n - 9)} = \\sqrt{N}/R$ is rational. For an integer, that holds precisely when $(n + 1)(n - 9) = k^2$ for some $k \\in \\mathbb{Z}_{\\ge 0}$.',
        isKeyManipulation: true,
        tag: 'l2.20-overlap',
        chips: [{ text: 'Pull out R² first', tone: 'blue', tag: 'l2.20-overlap' }],
      },
      {
        label: '2. Center Around the Midpoint n − 4',
        whyMove:
          'Because the two factors $n + 1$ and $n - 9$ differ by the even number $10$, shift to their midpoint $n - 4$ so their product becomes $(n - 4)^2 - 25$ without introducing fractions.',
        lines: [
          {
            math: '(n + 1)(n - 9) = \\bigl((n - 4) + 5\\bigr)\\bigl((n - 4) - 5\\bigr) = (n - 4)^2 - 25',
            reason: 'Rewrite $n + 1$ and $n - 9$ symmetrically around their average $n - 4$.',
          },
          {
            math: '(n - 4)^2 - 25 = k^2 \\iff (n - 4)^2 - k^2 = 25 \\iff (n - 4 - k)(n - 4 + k) = 25',
            reason: 'Move $k^2$ left and $25$ right to factor into two integer divisors of $25$ (Thm 11.1).',
          },
          {
            math: 'n \\ge 10,\\; k \\ge 0 \\implies n - 4 + k \\ge 6 > 0 \\text{ and } 0 < n - 4 - k \\le n - 4 + k',
            reason: 'Taking $k \\ge 0$ makes the larger factor positive, so both factors are positive with the smaller one first.',
            highlight: true,
          },
        ],
        math: [
          '(n - 4 + 5)(n - 4 - 5) = k^2 \\iff (n - 4)^2 - k^2 = 25 \\iff (n - 4 - k)(n - 4 + k) = 25',
        ],
        note: 'Because $n \\ge 10$ and $k \\ge 0$, we have $n - 4 + k \\ge 6 > 0$ and $n - 4 - k \\le n - 4 + k$, so only positive factorizations of $25$ with the smaller factor first can occur.',
        isKeyManipulation: true,
        tag: 'l2.20-diff',
        chips: [{ text: '(n − 4)² − k² = 25', tone: 'violet', tag: 'l2.20-diff' }],
      },
      {
        label: '3. Test Positive Factor Pairs of 25 and Enforce n ≥ 10',
        lines: [
          {
            math: '(n - 4 - k,\\, n - 4 + k) = (1, 25) \\implies 2(n - 4) = 26 \\implies n = 17,\\; k = 12',
            reason: 'Add the two factors to get $2(n - 4) = 26$; check $(17 + 1)(17 - 9) = 18 \\cdot 8 = 144 = 12^2$.',
          },
          {
            math: '(n - 4 - k,\\, n - 4 + k) = (5, 5) \\implies 2(n - 4) = 10 \\implies n = 9 \\quad (\\text{rejected since } n \\ge 10)',
            reason: 'The equal factor pair $(5, 5)$ produces $n = 9$, violating the domain restriction $n \\ge 10$.',
          },
          {
            math: '\\text{Valid solutions: } \\{17\\} \\implies 1 \\text{ solution} \\implies \\text{Option (B)}',
            reason: 'Exactly one integer $n \\ge 10$ survives, confirming Option (B).',
            highlight: true,
          },
        ],
        math: [
          '(1, 25) \\implies 2(n - 4) = 26 \\implies n = 17 \\quad (k = 12,\\; 18 \\cdot 8 = 144 = 12^2)',
          '(5, 5) \\implies 2(n - 4) = 10 \\implies n = 9 \\quad (\\text{violates } n \\ge 10)',
        ],
        note: 'The factor pair $(5, 5)$ produces $n = 9$, which violates $n \\ge 10$. That leaves $n = 17$ as the sole valid integer, giving $1$ solution and confirming Option (B).',
        tag: 'l2.20-ans',
        chips: [{ text: 'Option (B): 1 solution (n = 17)', tone: 'green', tag: 'l2.20-ans' }],
      },
    ],
    takeaway:
      'Whenever adjacent binomial coefficients $\\binom{n}{r}\\binom{n+1}{r}$ must form a square, factor out the common block $R^2$ to reduce immediately to $(n + 1)(n - r + 1) = k^2$.',
    pitfall:
      'Forgetting the domain constraint $n \\ge 10$ counts the degenerate factorization $(5, 5) \\mapsto n = 9$, where $(n + 1)(n - 9) = 0^2$ and $\\binom{9}{10} = 0$. That slip leads to Option (C) $2$ instead of the true answer Option (B) $1$.',
    relations: [
      { kind: 'requires', target: '11/thm-11.1' },
    ],
  },
  {
    id: 'l2.21',
    chapter: 11,
    badge: 'L2.21',
    title: 'Hadamard Matrix Order Divisibility 4 | n (ISI UGB 2018)',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGB 2018, Q8',
    isPyq: true,
    priority: 'essential',
    page: 437,
    statement:
      'Let $n \\ge 3$. Let $A = ((a_{ij}))_{1 \\le i, j \\le n}$ be an $n \\times n$ matrix such that $a_{ij} \\in \\{1, -1\\}$ for all $1 \\le i, j \\le n$. Suppose that $a_{k1} = 1$ for all $1 \\le k \\le n$ and $\\sum_{k=1}^{n} a_{ki} a_{kj} = 0$ for all $i \\ne j$. Show that $n$ is a multiple of $4$.',
    hint:
      'Pick columns $2$ and $3$ alongside the all-$1$ first column, and sum the nonnegative quantity $(1 + a_{k2})(1 + a_{k3})$ over $k = 1, \\dots, n$. Check what values each summand can take and what the expanded sum evaluates to by orthogonality.',
    keyIdea:
      'With $n \\ge 3$, we have three mutually orthogonal columns: the all-$1$ column plus columns $2$ and $3$. To convert pairwise zero dot products into a divisibility by $4$, construct an indicator sum $(1 + a_{k2})(1 + a_{k3})$ whose individual terms lie in $\\{0, 4\\}$ while its expanded sum evaluates to $n$.',
    steps: [
      {
        label: '1. Specialize Orthogonality to Columns 1, 2, and 3',
        whyMove:
          'The hypothesis $n \\ge 3$ is a structural clue: two orthogonal $\\pm 1$ columns only force $2 \\mid n$, so isolate columns $1$, $2$, and $3$ and extract their three pairwise dot-product identities.',
        lines: [
          {
            math: '\\sum_{k=1}^{n} a_{k1} a_{k2} = 0, \\qquad \\sum_{k=1}^{n} a_{k1} a_{k3} = 0, \\qquad \\sum_{k=1}^{n} a_{k2} a_{k3} = 0',
            reason: 'Apply the column orthogonality hypothesis $\\sum_{k=1}^{n} a_{ki} a_{kj} = 0$ to the pairs $(1, 2)$, $(1, 3)$, and $(2, 3)$.',
          },
          {
            math: 'a_{k1} = 1 \\; (\\forall k) \\implies \\sum_{k=1}^{n} a_{k2} = 0, \\qquad \\sum_{k=1}^{n} a_{k3} = 0, \\qquad \\sum_{k=1}^{n} a_{k2} a_{k3} = 0',
            reason: 'Substitute $a_{k1} = 1$ into the first two equations to obtain three vanishing column sums.',
            highlight: true,
          },
        ],
        math: [
          '\\sum_{k=1}^{n} a_{k2} = 0, \\qquad \\sum_{k=1}^{n} a_{k3} = 0, \\qquad \\sum_{k=1}^{n} a_{k2} a_{k3} = 0',
        ],
        note: 'Since $n \\ge 3$, columns $1, 2, 3$ all exist. Because $a_{k1} = 1$ for every $k$, orthogonality of the three pairs $(1, 2)$, $(1, 3)$, and $(2, 3)$ yields these three zero sums.',
        tag: 'l2.21-ortho',
        chips: [{ text: 'Use columns 1, 2, 3 (n ≥ 3)', tone: 'blue', tag: 'l2.21-ortho' }],
      },
      {
        label: '2. Expand the Indicator Sum ∑(1 + aₖ₂)(1 + aₖ₃)',
        whyMove:
          'To turn three zero sums into a divisibility by $4$, form the row-by-row product $(1 + a_{k2})(1 + a_{k3})$ whose expansion uses precisely $1$, $a_{k2}$, $a_{k3}$, and $a_{k2}a_{k3}$ so that the entire sum collapses to $n$.',
        lines: [
          {
            math: '\\sum_{k=1}^{n} (1 + a_{k2})(1 + a_{k3}) = \\sum_{k=1}^{n} (1 + a_{k2} + a_{k3} + a_{k2} a_{k3})',
            reason: 'Expand the binomial product inside the summation for every row index $k$.',
          },
          {
            math: '= \\sum_{k=1}^{n} 1 + \\sum_{k=1}^{n} a_{k2} + \\sum_{k=1}^{n} a_{k3} + \\sum_{k=1}^{n} a_{k2} a_{k3} = n + 0 + 0 + 0 = n',
            reason: 'Split the sum linearly and substitute the three vanishing sums from Step 1.',
            highlight: true,
          },
        ],
        math: [
          '\\sum_{k=1}^{n} (1 + a_{k2})(1 + a_{k3}) = \\sum_{k=1}^{n} 1 + \\sum_{k=1}^{n} a_{k2} + \\sum_{k=1}^{n} a_{k3} + \\sum_{k=1}^{n} a_{k2} a_{k3} = n + 0 + 0 + 0 = n',
        ],
        note: 'Expanding the product turns the sum into $n$ plus the three vanishing sums from Step 1, so the entire expression evaluates exactly to $n$.',
        isKeyManipulation: true,
        tag: 'l2.21-expand',
        chips: [{ text: 'Sum collapses to n', tone: 'violet', tag: 'l2.21-expand' }],
      },
      {
        label: '3. Evaluate Each Term Pointwise in {0, 4} to Force 4 | n',
        whyMove:
          'Now evaluate the same sum row by row: because every matrix entry lies in $\\{-1, 1\\}$, each factor $1 + a_{kj}$ belongs to $\\{0, 2\\}$, forcing every individual summand $(1 + a_{k2})(1 + a_{k3})$ to lie in $\\{0, 4\\}$.',
        lines: [
          {
            math: 'a_{k2}, a_{k3} \\in \\{-1, 1\\} \\implies 1 + a_{k2} \\in \\{0, 2\\}, \\qquad 1 + a_{k3} \\in \\{0, 2\\}',
            reason: 'Each factor equals $0$ when the matrix entry is $-1$ and equals $2$ when the entry is $+1$.',
          },
          {
            math: '(1 + a_{k2})(1 + a_{k3}) = \\begin{cases} 4 & \\text{if } a_{k2} = a_{k3} = 1, \\\\ 0 & \\text{otherwise} \\end{cases}',
            reason: 'The product equals $4$ precisely on rows where columns $2$ and $3$ both hold $+1$, and $0$ otherwise.',
          },
          {
            math: 'c := \\left|\\{k : a_{k2} = a_{k3} = 1\\}\\right| \\in \\mathbb{Z}_{\\ge 0} \\implies n = \\sum_{k=1}^{n} (1 + a_{k2})(1 + a_{k3}) = 4c \\implies 4 \\mid n',
            reason: 'Equate the pointwise count $4c$ with the expanded value $n$ from Step 2 to prove $4 \\mid n$.',
            highlight: true,
          },
        ],
        math: [
          '(1 + a_{k2})(1 + a_{k3}) = \\begin{cases} 4 & \\text{if } a_{k2} = a_{k3} = 1, \\\\ 0 & \\text{otherwise} \\end{cases} \\implies n = 4c \\implies 4 \\mid n',
        ],
        note: 'Because $a_{k2}, a_{k3} \\in \\{-1, 1\\}$, each summand equals $4$ when $a_{k2} = a_{k3} = 1$ and $0$ otherwise. Letting $c$ count the rows with $a_{k2} = a_{k3} = 1$ yields $n = 4c$, so $4 \\mid n$.',
        isKeyManipulation: true,
        tag: 'l2.21-div4',
        chips: [{ text: '(1 + uₖ)(1 + vₖ) ∈ {0, 4} ⇒ 4 | n', tone: 'green', tag: 'l2.21-div4' }],
      },
    ],
    takeaway:
      'This is Hadamard’s divisibility theorem: for $\\pm 1$ orthogonal columns, summing $(1 + u_k)(1 + v_k) \\in \\{0, 4\\}$ turns orthogonality directly into $4 \\mid n$.',
    pitfall:
      'Using only two columns (columns $1$ and $2$) gives merely $2 \\mid n$ (which holds for the $2 \\times 2$ Hadamard matrix $\\begin{pmatrix} 1 & 1 \\\\ 1 & -1 \\end{pmatrix}$); the hypothesis $n \\ge 3$ is indispensable so a third mutually orthogonal column exists to force $4 \\mid n$.',
  },
  {
    id: 'l2.22',
    chapter: 11,
    badge: 'L2.22',
    title: '3×3 Magic Square Invariant S = 3e (ISI UGA 2022)',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGA 2022, Q20',
    isPyq: true,
    page: 437,
    statement:
      'For the incomplete $3 \\times 3$ positive-integer magic square below, what is the column sum?\n$$\\begin{pmatrix} 27 & 36 & \\cdot \\\\ \\cdot & \\cdot & \\cdot \\\\ 31 & \\cdot & \\cdot \\end{pmatrix}$$\n(A) $90$  (B) $96$  (C) $94$  (D) $99$',
    hint:
      'Sum all four lines passing through the center cell $e$ (middle row, middle column, and both diagonals) to prove the magic sum satisfies $S = 3e$. Then express the missing top-right corner in two ways using Row $1$ and the anti-diagonal.',
    keyIdea:
      'Notice the three given numbers $27, 36, 31$ all lie on the two lines meeting at the unknown top-right corner $c$: Row $1$ and the anti-diagonal. Once we recall (or derive) $S = 3e$ for the center entry $e$, computing $c$ along both lines gives a single linear equation for $e$.',
    steps: [
      {
        label: '1. Derive the Center-Entry Law S = 3e',
        whyMove:
          'The four lines passing through the center cell $e$ cover the eight outer cells once each while hitting $e$ four times, so adding those four lines immediately links the magic sum $S$ to $3e$.',
        lines: [
          {
            math: '\\text{Sum of all } 9 \\text{ grid entries} = (\\text{Row } 1) + (\\text{Row } 2) + (\\text{Row } 3) = 3S',
            reason: 'Name only the center entry $e$ and top-right corner $c$; adding the three rows gives a grid total of $3S$.',
          },
          {
            math: '(\\text{Row } 2) + (\\text{Col } 2) + (\\text{Main diag}) + (\\text{Anti-diag}) = 4S',
            reason: 'Sum the four lines passing through the center cell $e$, each equal to the magic sum $S$.',
          },
          {
            math: '4S = (\\text{sum of all } 9 \\text{ entries}) + 3e = 3S + 3e \\implies S = 3e',
            reason: 'Every outer cell appears once while $e$ appears four times, cancelling $3S$ to give $S = 3e$.',
            highlight: true,
          },
        ],
        math: [
          '\\begin{pmatrix} 27 & 36 & c \\\\ \\cdot & e & \\cdot \\\\ 31 & \\cdot & \\cdot \\end{pmatrix}',
          '4S = (\\text{Row } 2) + (\\text{Col } 2) + (\\text{Main diag}) + (\\text{Anti-diag}) = 3S + 3e \\implies S = 3e',
        ],
        note: 'The sum of all $9$ entries equals $3S$ (summing the three rows), while summing the four lines passing through the center covers the other $8$ cells once and $e$ four times, giving $4S = 3S + 3e$.',
        isKeyManipulation: true,
        tag: 'l2.22-center',
        chips: [{ text: 'Magic sum S = 3e', tone: 'blue', tag: 'l2.22-center' }],
      },
      {
        label: '2. Express the Top-Right Corner c in Two Ways',
        whyMove:
          'Look at where the three given entries $27, 36, 31$ sit: Row $1$ holds $27$ and $36$, while the anti-diagonal holds $31$ and $e$, and both lines meet at the top-right corner $c$, so double-counting $c$ isolates $e$ directly.',
        lines: [
          {
            math: '\\text{Row 1: } 27 + 36 + c = S = 3e \\implies c = 3e - 63',
            reason: 'Use Row $1$ together with $S = 3e$ to express the shared top-right corner $c$ in terms of $e$.',
          },
          {
            math: '\\text{Anti-diagonal: } 31 + e + c = S = 3e \\implies c = 2e - 31',
            reason: 'Use the anti-diagonal through $31, e, c$ to obtain a second independent formula for $c$.',
            highlight: true,
          },
        ],
        math: [
          '\\text{Row 1: } 27 + 36 + c = 3e \\implies c = 3e - 63',
          '\\text{Anti-diagonal: } 31 + e + c = 3e \\implies c = 2e - 31',
        ],
        note: 'Both Row $1$ and the anti-diagonal pass through the unknown top-right entry $c$ and sum to $S = 3e$, expressing $c$ in terms of $e$ in two independent ways.',
        isKeyManipulation: true,
        tag: 'l2.22-corner',
        chips: [{ text: 'Double-count corner c', tone: 'violet', tag: 'l2.22-corner' }],
      },
      {
        label: '3. Solve for e, Compute S = 96, and Verify Full Grid: Option (B)',
        whyMove:
          'Solve the linear equation from Step 2 for $e$ and $S = 3e$, then fill in all nine entries to confirm a valid positive-integer magic square exists.',
        lines: [
          {
            math: '3e - 63 = 2e - 31 \\implies e = 32 \\implies S = 3(32) = 96',
            reason: 'Equate the two formulas for $c$ to find $e = 32$, then multiply by $3$ to obtain the magic sum $S = 96$.',
          },
          {
            math: 'c = 33 \\implies \\begin{pmatrix} 27 & 36 & 33 \\\\ 38 & 32 & 26 \\\\ 31 & 28 & 37 \\end{pmatrix}',
            reason: 'Complete the remaining cells from $S = 96$ to verify all $9$ entries are distinct positive integers.',
          },
          {
            math: '\\text{Every row, column, and diagonal sums to } 96 \\implies \\text{Option (B)}',
            reason: 'Confirm all eight line sums equal $96$ and conclude Option (B).',
            highlight: true,
          },
        ],
        math: [
          '3e - 63 = 2e - 31 \\implies e = 32 \\implies S = 3(32) = 96',
          '\\text{Completion: } \\begin{pmatrix} 27 & 36 & 33 \\\\ 38 & 32 & 26 \\\\ 31 & 28 & 37 \\end{pmatrix}',
        ],
        note: 'Equating the two expressions for $c$ gives $e = 32$ and $S = 96$. Filling in the grid verifies all $9$ entries are distinct positive integers with every line summing to $96$, Option (B).',
        tag: 'l2.22-ans',
        chips: [{ text: 'Option (B): S = 96', tone: 'green', tag: 'l2.22-ans' }],
      },
    ],
    takeaway:
      'In every $3 \\times 3$ magic square, summing all four lines through the center yields $S = 3e$; then double-counting any shared corner entry determines $e$ immediately.',
    pitfall:
      'Assuming a $3 \\times 3$ magic square must use consecutive numbers (or guessing $S$ from row $1$ alone) fails here because the entries are arbitrary positive integers; and always verify that the resulting completion has positive entries (no negative or zero cells).',
    relations: [
      { kind: 'motivates', target: '11/l2.28' },
    ],
  },
  {
    id: 'l2.23',
    chapter: 11,
    badge: 'L2.23',
    title: 'Lattice Points (n, nᵏ) Inside Circle of Radius 10 (ISI UGA 2024)',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGA 2024, Q21',
    isPyq: true,
    page: 438,
    statement:
      'How many points $(n, n^k)$ with integers $n \\ge 0$, $k \\ge 1$ lie strictly inside the circle of radius $10$ centred at the origin?\n(A) $11$  (B) $12$  (C) $15$  (D) $17$',
    hint:
      'Write the condition as $n^2 + n^{2k} < 100$ to cap $n \\le 7$, then count valid $k \\ge 1$ for each $n$. Be careful at $n = 0$ and $n = 1$, where every exponent $k \\ge 1$ collapses onto the same geometric point.',
    keyIdea:
      'The condition $n^2 + n^{2k} < 100$ bounds $n \\le 7$ immediately since $8^2 + 8^2 = 128 > 100$, so a direct case-by-case count in $n$ is tiny. The only subtlety is counting distinct geometric points rather than pairs $(n, k)$, because $n = 0$ and $n = 1$ collapse all $k \\ge 1$ onto $(0, 0)$ and $(1, 1)$.',
    steps: [
      {
        label: '1. Handle Fixed Points n = 0 and n = 1 Without Double-Counting',
        whyMove:
          'Since the problem counts distinct geometric points $(n, n^k)$ in the plane, separate the fixed-power bases $n = 0$ and $n = 1$ first: for each of them, all exponents $k \\ge 1$ collapse onto a single point.',
        lines: [
          {
            math: 'x^2 + y^2 < 10^2 \\iff n^2 + n^{2k} < 100 \\qquad (n \\in \\mathbb{Z}_{\\ge 0},\\; k \\in \\mathbb{Z}_{\\ge 1})',
            reason: 'Translate "strictly inside the circle of radius $10$" into the strict inequality $n^2 + n^{2k} < 100$.',
          },
          {
            math: 'n = 0 \\implies (0, 0^k) = (0, 0) \\; (\\forall k \\ge 1), \\qquad 0^2 + 0^2 = 0 < 100 \\implies 1 \\text{ point}',
            reason: 'Every positive exponent $k$ gives the single origin point $(0, 0)$, which lies strictly inside the circle.',
          },
          {
            math: 'n = 1 \\implies (1, 1^k) = (1, 1) \\; (\\forall k \\ge 1), \\qquad 1^2 + 1^2 = 2 < 100 \\implies 1 \\text{ point}',
            reason: 'Similarly, all $k \\ge 1$ collapse onto the single point $(1, 1)$, contributing $1$ more point.',
            highlight: true,
          },
        ],
        math: [
          'n = 0:\\; (0, 0^k) = (0, 0) \\text{ for all } k \\ge 1 \\quad (0 < 100) \\implies 1\\text{ point}',
          'n = 1:\\; (1, 1^k) = (1, 1) \\text{ for all } k \\ge 1 \\quad (2 < 100) \\implies 1\\text{ point}',
        ],
        note: 'Because $0^k = 0$ and $1^k = 1$ for every $k \\ge 1$, all exponents collapse to the single point $(0, 0)$ when $n = 0$ and the single point $(1, 1)$ when $n = 1$.',
        isKeyManipulation: true,
        tag: 'l2.23-fixed',
        chips: [{ text: 'n = 0, 1 give 1 point each', tone: 'gold', tag: 'l2.23-fixed' }],
      },
      {
        label: '2. Count Multi-Power Cases n = 2 and n = 3',
        whyMove:
          'For every base $n \\ge 2$, the map $k \\mapsto n^k$ is strictly increasing, so distinct exponents yield distinct points; count the bases $n = 2, 3$ that still allow $k \\ge 2$ before $n^{2k}$ exceeds $100$.',
        lines: [
          {
            math: 'n = 2:\\; 4 + 4^k < 100 \\iff 4^k < 96 \\iff k \\in \\{1, 2, 3\\} \\implies (2, 2), (2, 4), (2, 8) \\; (3 \\text{ points})',
            reason: 'Check powers of $4$: $4^3 = 64 < 96 < 256 = 4^4$, yielding $3$ distinct interior points.',
          },
          {
            math: 'n = 3:\\; 9 + 9^k < 100 \\iff 9^k < 91 \\iff k \\in \\{1, 2\\} \\implies (3, 3), (3, 9) \\; (2 \\text{ points})',
            reason: 'Check powers of $9$: $9^2 = 81 < 91 < 729 = 9^3$, yielding $2$ distinct interior points.',
            highlight: true,
          },
        ],
        math: [
          'n = 2:\\; 4 + 4^k < 100 \\iff 4^k < 96 \\iff k \\in \\{1, 2, 3\\} \\implies (2, 2), (2, 4), (2, 8) \\; (3\\text{ pts})',
          'n = 3:\\; 9 + 9^k < 100 \\iff 9^k < 91 \\iff k \\in \\{1, 2\\} \\implies (3, 3), (3, 9) \\; (2\\text{ pts})',
        ],
        note: 'For $n = 2$, $4^3 = 64 < 96 < 4^4$ yields $3$ distinct points; for $n = 3$, $9^2 = 81 < 91 < 9^3$ yields $2$ distinct points strictly inside $x^2 + y^2 < 100$.',
        tag: 'l2.23-23',
        chips: [{ text: 'n = 2: 3 pts, n = 3: 2 pts', tone: 'blue', tag: 'l2.23-23' }],
      },
      {
        label: '3. Count n = 4, 5, 6, 7 and Rule Out n ≥ 8: Option (A)',
        lines: [
          {
            math: 'n \\in \\{4, 5, 6, 7\\}:\\; k \\ge 2 \\implies n^{2k} \\ge 4^4 = 256 > 100; \\quad k = 1 \\implies 2n^2 \\le 2(49) = 98 < 100',
            reason: 'For $4 \\le n \\le 7$, only $k = 1$ fits inside the circle, giving $(4,4), (5,5), (6,6), (7,7)$ ($4$ points).',
          },
          {
            math: 'n \\ge 8 \\implies n^2 + n^{2k} \\ge 2n^2 \\ge 2(64) = 128 > 100 \\implies 0 \\text{ points}',
            reason: 'Even at the minimal exponent $k = 1$, every $n \\ge 8$ lies outside the circle of radius $10$ (Lem 11.3).',
          },
          {
            math: '\\text{Total distinct points} = 1 + 1 + 3 + 2 + 4 = 11 \\implies \\text{Option (A)}',
            reason: 'Add the disjoint counts across all bases $n \\ge 0$ to obtain $11$ points, confirming Option (A).',
            highlight: true,
          },
        ],
        math: [
          'n \\in \\{4, 5, 6, 7\\}:\\; n^2 + n^{2k} < 100 \\iff k = 1 \\implies (4,4),(5,5),(6,6),(7,7) \\; (4\\text{ pts})',
          'n \\ge 8 \\implies n^2 + n^{2k} \\ge 2n^2 \\ge 128 > 100 \\; (0\\text{ pts})',
          '\\text{Total} = 1 + 1 + 3 + 2 + 1 + 1 + 1 + 1 = 11',
        ],
        note: 'For $n \\in \\{4, 5, 6, 7\\}$, $k \\ge 2$ gives $n^4 \\ge 256 > 100$ while $k = 1$ satisfies $2n^2 \\le 98 < 100$. Since $n \\ge 8$ gives $2n^2 \\ge 128 > 100$, the total is $11$ points, Option (A).',
        tag: 'l2.23-ans',
        chips: [{ text: 'Option (A): 11 points', tone: 'green', tag: 'l2.23-ans' }],
      },
    ],
    takeaway:
      'When counting geometric points parametrized by $(n, n^k)$, separate the fixed bases $n = 0$ and $n = 1$ first so distinct exponents $k \\ge 1$ are not counted as distinct points.',
    pitfall:
      'Two traps sit side by side: forgetting that $n = 0$ and $n = 1$ collapse infinitely many $k \\ge 1$ onto just two distinct points $(0, 0)$ and $(1, 1)$, and misreading “strictly inside” as $x^2 + y^2 \\le 100$ (or forgetting $n = 0$ since the prompt says $n \\ge 0$, not $n \\ge 1$).',
    relations: [
      { kind: 'requires', target: '11/lem-11.3' },
    ],
  },
  {
    id: 'l2.24',
    chapter: 11,
    badge: 'L2.24',
    title: 'Real Preimages of Integers Under 3²¹⁻ˣ² (ISI UGA 2024)',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGA 2024, Q25',
    isPyq: true,
    priority: 'essential',
    page: 439,
    statement:
      'The set of all real numbers $x$ for which $3^{21 - x^2}$ is an integer has\n(A) $3$ elements  (B) $15$ elements  (C) $24$ elements  (D) infinitely many elements',
    hint:
      'Read the domain carefully: $x$ is any real number, not only an integer. Determine the full continuous range of $f(x) = 3^{21 - x^2}$ on $\\mathbb{R}$ and check how many real solutions $x$ exist for each integer $m$ inside that range.',
    keyIdea:
      'Because $x$ ranges over all of $\\mathbb{R}$ rather than $\\mathbb{Z}$, $3^{21 - x^2}$ does not need $21 - x^2$ to be an integer: by the Intermediate Value Theorem, $f(x) = 3^{21 - x^2}$ attains every value in $(0, 3^{21}]$, so we count real preimages for every integer $1 \\le m \\le 3^{21}$.',
    steps: [
      {
        label: '1. Find the Exact Image of f(x) = 3²¹⁻ˣ² over ℝ',
        whyMove:
          'Because $x$ ranges over all real numbers $\\mathbb{R}$, the continuous function $f(x) = 3^{21 - x^2}$ attains every value in its interval image $(0, 3^{21}]$, so every integer in that interval contributes real preimages.',
        lines: [
          {
            math: 'x \\in \\mathbb{R} \\implies x^2 \\ge 0 \\implies 21 - x^2 \\in (-\\infty, 21]',
            reason: 'As $x$ varies over $\\mathbb{R}$, the exponent $21 - x^2$ attains every real value up to its peak $21$.',
          },
          {
            math: 'f(-x) = f(x), \\qquad f(x) = 3^{21 - x^2} \\downarrow 0^+ \\text{ strictly on } [0, \\infty)',
            reason: 'Because $t \\mapsto 3^t$ is continuous and strictly increasing, $f(x) = 3^{21 - x^2}$ is continuous, even, and strictly decreasing from $3^{21}$ toward $0^+$ on $[0, \\infty)$.',
          },
          {
            math: 'f(\\mathbb{R}) = (0, 3^{21}] \\implies \\text{integer outputs of } f \\text{ are } m \\in \\{1, 2, \\dots, 3^{21}\\}',
            reason: 'By the Intermediate Value Theorem, $f(x)$ attains every positive integer up to $3^{21}$ and no integer outside that interval.',
            highlight: true,
          },
        ],
        math: [
          'x \\in \\mathbb{R} \\implies 21 - x^2 \\le 21 \\implies f(x) = 3^{21 - x^2} \\in (0, 3^{21}]',
        ],
        note: 'The continuous function $f(x) = 3^{21 - x^2}$ attains its unique maximum $3^{21}$ at $x = 0$ and decreases strictly to $0^+$ as $|x| \\to \\infty$, so its image is $(0, 3^{21}]$.',
        tag: 'l2.24-img',
        chips: [{ text: 'Image = (0, 3²¹]', tone: 'blue', tag: 'l2.24-img' }],
      },
      {
        label: '2. Count Real Preimages for Every Integer m ∈ {1, …, 3²¹}',
        whyMove:
          'Solve $3^{21 - x^2} = m$ explicitly for $x \\in \\mathbb{R}$ using base-$3$ logarithms so each integer $m$ in $(0, 3^{21}]$ is paired with its exact count of real preimages.',
        lines: [
          {
            math: '3^{21 - x^2} = m \\iff 21 - x^2 = \\log_3 m \\iff x^2 = 21 - \\log_3 m',
            reason: 'Take $\\log_3$ of both sides and isolate $x^2$ for each integer $1 \\le m \\le 3^{21}$.',
          },
          {
            math: 'm = 3^{21} \\implies x^2 = 0 \\implies x = 0 \\qquad (1 \\text{ real solution})',
            reason: 'At the unique maximum $m = 3^{21}$, the two symmetric roots merge into the single solution $x = 0$.',
          },
          {
            math: '1 \\le m \\le 3^{21} - 1 \\implies 21 - \\log_3 m > 0 \\implies x = \\pm\\sqrt{21 - \\log_3 m} \\qquad (2 \\text{ real solutions each})',
            reason: 'Every strictly smaller positive integer $m$ produces two distinct real preimages, symmetric about $0$.',
            highlight: true,
          },
        ],
        math: [
          'm = 3^{21 - x^2} \\iff x^2 = 21 - \\log_3 m \\qquad (1 \\le m \\le 3^{21})',
          'm = 3^{21} \\implies x = 0 \\; (1\\text{ sol}); \\qquad 1 \\le m \\le 3^{21} - 1 \\implies x = \\pm\\sqrt{21 - \\log_3 m} \\; (2\\text{ sols each})',
        ],
        note: 'Because $x \\in \\mathbb{R}$ can be irrational, every positive integer $m \\le 3^{21}$ has preimages $x = \\pm\\sqrt{21 - \\log_3 m}$ (two for $m < 3^{21}$, and one at $x = 0$ for $m = 3^{21}$).',
        isKeyManipulation: true,
        tag: 'l2.24-pre',
        chips: [{ text: 'All integers 1 ≤ m ≤ 3²¹ hit', tone: 'violet', tag: 'l2.24-pre' }],
      },
      {
        label: '3. Sum Cardinality & Note Printed Exam-Choice Discrepancy',
        whyMove:
          'Sum the real preimages across all $3^{21}$ positive integer outputs and compare the exact finite count against the printed exam choices.',
        lines: [
          {
            math: '\\left|\\{x \\in \\mathbb{R} : 3^{21 - x^2} \\in \\mathbb{Z}\\}\\right| = 1 + 2(3^{21} - 1) = 2 \\cdot 3^{21} - 1 = 20{,}920{,}706{,}405',
            reason: 'Add the single root at $m = 3^{21}$ to the two roots for each of the $3^{21} - 1$ smaller positive integers.',
            highlight: true,
          },
          {
            math: '2 \\cdot 3^{21} - 1 \\notin \\{3, 15, 24, \\infty\\} \\qquad (\\text{contrast } 2^{1 - x^2} \\in \\mathbb{Z} \\iff x \\in \\{-1, 0, 1\\})',
            reason: 'Compare the verbatim count $2 \\cdot 3^{21} - 1$ against options (A)-(D): it is finite yet far larger than $24$, whereas a misprinted expression such as $2^{1 - x^2} \\in \\mathbb{Z}$ yields the $3$ solutions $\\{-1, 0, 1\\}$.',
          },
        ],
        math: [
          '\\left|\\{x \\in \\mathbb{R} : 3^{21 - x^2} \\in \\mathbb{Z}\\}\\right| = 1 + 2(3^{21} - 1) = 2 \\cdot 3^{21} - 1 = 20{,}920{,}706{,}405',
        ],
        note: 'Under the verbatim wording with $x \\in \\mathbb{R}$ and $3^{21 - x^2} \\in \\mathbb{Z}$, the exact cardinality is $2 \\cdot 3^{21} - 1$, which is finite and far larger than $24$.\n\nHence none of options (A)-(D) matches verbatim. By contrast, a misprinted expression such as $2^{1 - x^2} \\in \\mathbb{Z}$ would give the $3$ solutions $\\{-1, 0, 1\\}$.',
        tag: 'l2.24-remark',
        chips: [{ text: 'Exact count = 2·3²¹ − 1 (finite)', tone: 'gold', tag: 'l2.24-remark' }],
      },
    ],
    takeaway:
      'When solving $a^{M - x^2} \\in \\mathbb{Z}$ over $x \\in \\mathbb{R}$, every integer $1 \\le m \\le a^M$ contributes preimages $x = \\pm\\sqrt{M - \\log_a m}$ ($2a^M - 1$ solutions in total), not only integer values of $M - x^2$.',
    pitfall:
      'Restricting $21 - x^2$ to nonnegative integers ($0, 1, \\dots, 21$) forgets that $x \\in \\mathbb{R}$ can be irrational: e.g. $x = \\pm\\sqrt{21 - \\log_3 2}$ still satisfies $3^{21 - x^2} = 2 \\in \\mathbb{Z}$, yielding $2 \\cdot 3^{21} - 1$ real solutions rather than $43$ (or $9$ if $x \\in \\mathbb{Z}$).',
    relations: [
      { kind: 'requires', target: '11/lem-11.3' },
    ],
  },
  {
    id: 'l2.25',
    chapter: 11,
    badge: 'L2.25',
    title: 'Pair-Partitions of {2, …, 9} Avoiding gcd = 2',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI 2016 Sample UGB, Q47',
    isPyq: true,
    page: 439,
    statement:
      'In how many ways can you divide the set of eight numbers $\\{2, 3, \\dots, 9\\}$ into $4$ pairs such that no pair of numbers has g.c.d. equal to $2$?',
    hint:
      'Split $\\{2, 3, \\dots, 9\\}$ into evens $\\{2, 4, 6, 8\\}$ and odds $\\{3, 5, 7, 9\\}$: any pair containing an odd number avoids $\\gcd = 2$. Which pairs inside $\\{2, 4, 6, 8\\}$ are still allowed, and how many valid matchings arise in each case?',
    keyIdea:
      'A pair can have $\\gcd = 2$ only if both entries are even. Splitting $\\{2, \\dots, 9\\}$ into evens $E = \\{2, 4, 6, 8\\}$ and odds $O = \\{3, 5, 7, 9\\}$ isolates the forbidden edges inside $E$, where $\\{4, 8\\}$ is the sole legal even-even pair.',
    steps: [
      {
        label: '1. Split S into Evens E and Odds O and Inspect Even-Even Pairs',
        whyMove:
          'Because $\\gcd(a, b) = 2$ requires both $a$ and $b$ to be even, split $\\{2, \\dots, 9\\}$ into its even and odd halves first: every odd-containing pair is automatically legal, reducing the constraint purely to pairs inside the $4$-element even set $E$.',
        lines: [
          {
            math: 'E = \\{2, 4, 6, 8\\}, \\qquad O = \\{3, 5, 7, 9\\}, \\qquad |E| = |O| = 4',
            reason: 'Partition the eight-element set into its four even and four odd elements.',
          },
          {
            math: 'a \\in O \\text{ or } b \\in O \\implies 2 \\nmid \\gcd(a, b) \\implies \\gcd(a, b) \\ne 2',
            reason: 'Any pair containing at least one odd integer has an odd $\\gcd$ (Def 1.6) and avoids $\\gcd = 2$.',
          },
          {
            math: '\\gcd(4, 8) = 4 \\ne 2, \\qquad \\gcd(2,4)=\\gcd(2,6)=\\gcd(2,8)=\\gcd(4,6)=\\gcd(6,8)=2',
            reason: 'Check all $\\binom{4}{2} = 6$ even-even pairs: only $\\{4, 8\\}$ is permissible inside $E$.',
            highlight: true,
          },
        ],
        math: [
          'E = \\{2, 4, 6, 8\\}, \\qquad O = \\{3, 5, 7, 9\\}',
          '\\gcd(4, 8) = 4 \\ne 2; \\qquad \\text{all other 5 pairs in } E \\text{ have } \\gcd = 2',
        ],
        note: 'Any pair containing at least one odd integer has an odd $\\gcd$ (never $2$). Inside $E$, only $\\{4, 8\\}$ avoids $\\gcd = 2$, so a valid partition uses either $0$ or $1$ even-even pair.',
        isKeyManipulation: true,
        tag: 'l2.25-split',
        chips: [{ text: 'Only {4, 8} survives inside E', tone: 'blue', tag: 'l2.25-split' }],
      },
      {
        label: '2. Count Case 1 (0 Even-Even Pairs) and Case 2 (1 Even-Even Pair)',
        whyMove:
          'Since $\\{4, 8\\}$ is the sole legal pair inside $E$, branch cleanly on whether $\\{4, 8\\}$ is used or not; each branch reduces to counting straightforward one-to-one matchings between remaining evens and odds.',
        lines: [
          {
            math: '\\text{Case 1 (0 even-even pairs): bijection } E \\leftrightarrow O \\implies 4! = 24',
            reason: 'When no even-even pair is used, each of the $4$ evens matches a distinct odd in $4! = 24$ ways.',
          },
          {
            math: '\\text{Case 2 (use } \\{4, 8\\}\\text{): pair } 2 \\text{ with } O \\text{ (4 ways), pair } 6 \\text{ with remaining } O \\text{ (3 ways)}',
            reason: 'After fixing $\\{4, 8\\}$, assign distinct odd partners to $2$ and $6$ in $4 \\times 3 = 12$ ways.',
          },
          {
            math: '\\text{Remaining } 2 \\text{ odds form the 4th pair uniquely} \\implies 4 \\times 3 \\times 1 = 12',
            reason: 'The last two unmatched elements of $O$ pair together in $1$ way, yielding $12$ partitions in Case 2.',
            highlight: true,
          },
        ],
        math: [
          '\\text{Case 1 (bijection } E \\leftrightarrow O\\text{): } 4! = 24',
          '\\text{Case 2 (use } \\{4, 8\\}\\text{): } 4 \\times 3 \\times 1 = 12',
        ],
        note: 'In Case 1, each of the $4$ evens matches a distinct odd ($4! = 24$ ways). In Case 2, after fixing $\\{4, 8\\}$, the remaining evens $\\{2, 6\\}$ pair with two distinct odds ($4 \\times 3 = 12$ ways), and the last two odds pair uniquely.',
        isKeyManipulation: true,
        tag: 'l2.25-cases',
        chips: [
          { text: 'Case 1: 4! = 24', tone: 'violet', tag: 'l2.25-cases' },
          { text: 'Case 2: 4 × 3 = 12', tone: 'gold', tag: 'l2.25-cases' },
        ],
      },
      {
        label: '3. Sum Both Disjoint Cases',
        lines: [
          {
            math: '\\text{Total valid pair-partitions} = 24 + 12 = 36',
            reason: 'The two cases are mutually exclusive and exhaustive, yielding $36$ valid $4$-pair partitions.',
            highlight: true,
          },
        ],
        math: ['24 + 12 = 36 \\text{ valid partitions}'],
        note: 'Because the two cases are disjoint and exhaust all permissible pairings of $E$, adding $24 + 12$ gives the exact total of $36$ valid partitions.',
        tag: 'l2.25-ans',
        chips: [{ text: 'Answer: 36 ways', tone: 'green', tag: 'l2.25-ans' }],
      },
    ],
    takeaway:
      'For forbidden-gcd pairing problems, partition the set by parity first: odd-containing pairs automatically avoid even gcds, reducing the count to the surviving pairs inside the even subset.',
    pitfall:
      'Forbidding all even-even pairs drops the valid pair $\\{4, 8\\}$ (since $\\gcd(4, 8) = 4 \\neq 2$) and undercounts the answer as $4! = 24$ instead of $36$; conversely, forgetting that the four pairs are unordered can overcount by $4!$ or by $2$ when pairing the last two odds.',
    relations: [
      { kind: 'requires', target: '1/def-1.6' },
    ],
  },
  {
    id: 'l2.26',
    chapter: 11,
    badge: 'L2.26',
    title: 'Place-Value Symmetry Sum of 4-Digit Permutations',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI 2016 Sample UGB Q1 / 2015 Sample UGB Q1 / 2016 Sample UGA Q2',
    isPyq: true,
    priority: 'essential',
    page: 440,
    statement:
      'Find the sum of all distinct $4$-digit numbers formed from $\\{1, 2, 3, 4, 5\\}$ without repetition.',
    hint:
      'Rather than adding $120$ numbers directly, sum each decimal place separately: by symmetry among the five nonzero digits $\\{1, 2, 3, 4, 5\\}$, count how many times each digit occupies the units, tens, hundreds, and thousands places.',
    keyIdea:
      'Instead of listing $120$ four-digit numbers, sum column by column: because $0$ is not in the digit set, symmetry among $\\{1, 2, 3, 4, 5\\}$ ensures each digit appears the same number of times ($120/5 = 24$) in every decimal position.',
    steps: [
      {
        label: '1. Count All 4-Digit Permutations and Per-Column Frequency',
        whyMove:
          'Because $0$ is absent from $\\{1, 2, 3, 4, 5\\}$, all five digits play completely symmetric roles in every decimal column, so summing place by place reduces all $120$ four-digit numbers to one uniform per-place count.',
        lines: [
          {
            math: 'P(5, 4) = 5 \\times 4 \\times 3 \\times 2 = 120',
            reason: 'Choose four distinct digits in order from the five available digits to count all valid numbers.',
          },
          {
            math: '\\text{Fix digit } d \\text{ in a chosen place} \\implies P(4, 3) = 4 \\times 3 \\times 2 = 24 = \\frac{120}{5} \\text{ numbers}',
            reason: 'Equivalently, divide the $120$ permutations equally among the $5$ digits to get $24$ appearances per digit per column.',
            highlight: true,
          },
        ],
        math: [
          'P(5, 4) = 5 \\times 4 \\times 3 \\times 2 = 120',
          '\\text{Frequency of each digit } d \\in \\{1, 2, 3, 4, 5\\} \\text{ in each place} = \\frac{120}{5} = 24',
        ],
        note: 'There are $P(5, 4) = 120$ valid numbers. By symmetry among the five nonzero digits, each digit occupies each of the four places $10^3, 10^2, 10^1, 10^0$ equally often, namely $120/5 = 24$ times.',
        isKeyManipulation: true,
        tag: 'l2.26-freq',
        chips: [{ text: '24 times per digit per place', tone: 'blue', tag: 'l2.26-freq' }],
      },
      {
        label: '2. Compute the Digit Sum in Any Fixed Decimal Column',
        lines: [
          {
            math: '1 + 2 + 3 + 4 + 5 = 15',
            reason: 'Sum the five available digits once.',
          },
          {
            math: '\\text{Column digit sum} = 24(1 + 2 + 3 + 4 + 5) = 24 \\times 15 = 360',
            reason: 'Multiply by the uniform frequency $24$ to get the sum of all $120$ digits in any single decimal column.',
            highlight: true,
          },
        ],
        math: ['24(1 + 2 + 3 + 4 + 5) = 24 \\times 15 = 360'],
        note: 'Because each of the five digits appears $24$ times in any fixed column, the sum of the digits in each of the four decimal columns equals $24(1 + 2 + 3 + 4 + 5) = 360$.',
        tag: 'l2.26-col',
        chips: [{ text: 'Column digit sum = 360', tone: 'violet', tag: 'l2.26-col' }],
      },
      {
        label: '3. Multiply by the Repunit 1111 to Obtain the Total Sum',
        lines: [
          {
            math: '\\text{Total} = 360 \\cdot 10^3 + 360 \\cdot 10^2 + 360 \\cdot 10^1 + 360 \\cdot 10^0',
            reason: 'Weight the column sum $360$ by each decimal place value from thousands down to units (Def 3.2).',
          },
          {
            math: '= 360 \\times (1000 + 100 + 10 + 1) = 360 \\times 1111 = 399{,}960',
            reason: 'Factor out $360$ and multiply by the four-digit repunit $1111$ (Def 3.10) to obtain $399{,}960$.',
            highlight: true,
          },
        ],
        math: ['360 \\times (1000 + 100 + 10 + 1) = 360 \\times 1111 = 399{,}960'],
        note: 'Weighting each column sum $360$ by its place value $10^3, 10^2, 10^1, 10^0$ factors out $360$ and gives $360 \\times 1111 = 399{,}960$.',
        tag: 'l2.26-ans',
        chips: [{ text: 'Total = 399,960', tone: 'green', tag: 'l2.26-ans' }],
      },
    ],
    takeaway:
      'For $k$-digit permutations of $n$ nonzero digits without repetition, each digit appears $P(n, k)/n$ times per column, giving total sum $\\frac{P(n, k)}{n}(\\sum d_i) \\cdot \\frac{10^k - 1}{9}$.',
    pitfall:
      'Dividing $P(5, 4) = 120$ by the number of places $4$ instead of the number of digits $5$ gives a false per-column frequency of $30$ instead of $24$; also note that this symmetry formula would break if $0$ belonged to the digit set because $0$ cannot occupy the leading place.',
    relations: [
      { kind: 'requires', target: '3/def-3.10' },
      { kind: 'requires', target: '3/def-3.2' },
    ],
  },
  {
    id: 'l2.27',
    chapter: 11,
    badge: 'L2.27',
    title: 'Natural Numbers < 10⁸ with Digit Sum 7 (Stars & Bars)',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI 2016 Sample UGB, Q2',
    isPyq: true,
    page: 440,
    statement: 'How many natural numbers $< 10^8$ have sum of digits equal to $7$?',
    hint:
      'Pad every nonnegative integer below $10^8$ with leading zeros into an $8$-digit tuple $(d_7, \\dots, d_0)$. Because the target digit sum is $7 \\le 9$, no upper-bound constraint $d_i \\le 9$ can be violated, letting Stars and Bars count directly.',
    keyIdea:
      'Pad every integer in $[0, 10^8 - 1]$ with leading zeros to an $8$-digit string $d_7 \\dots d_0$. Because the target sum $7$ is at most $9$, no single digit can exceed $9$, so the count reduces directly to unrestricted Stars and Bars on $d_0 + \\dots + d_7 = 7$.',
    steps: [
      {
        label: '1. Encode Every Integer in [0, 10⁸ − 1] as an 8-Digit String',
        whyMove:
          'Padding every integer in $[0, 10^8 - 1]$ with leading zeros into an $8$-digit tuple preserves its digit sum while unifying all $1$- through $8$-digit numbers into a single linear equation $d_0 + \\dots + d_7 = 7$.',
        lines: [
          {
            math: 'n = \\sum_{i=0}^{7} d_i 10^i \\longleftrightarrow (d_7, d_6, \\dots, d_0) \\in \\{0, 1, \\dots, 9\\}^8',
            reason: 'Leading-zero padding bijects integers $0 \\le n < 10^8$ with $8$-tuples of base-$10$ digits (Def 3.2) without changing the digit sum.',
          },
          {
            math: 'd_0 + d_1 + d_2 + d_3 + d_4 + d_5 + d_6 + d_7 = 7, \\qquad 0 \\le d_i \\le 9',
            reason: 'Translate the digit-sum target directly into an $8$-variable nonnegative integer equation.',
            highlight: true,
          },
        ],
        math: ['d_0 + d_1 + d_2 + d_3 + d_4 + d_5 + d_6 + d_7 = 7, \\qquad d_i \\in \\mathbb{Z}_{\\ge 0}'],
        note: 'Allowing leading zeros puts integers $0 \\le n < 10^8$ in one-to-one correspondence with $8$-tuples $(d_7, \\dots, d_0) \\in \\{0, \\dots, 9\\}^8$ having the same digit sum.',
        isKeyManipulation: true,
        tag: 'l2.27-pad',
        chips: [{ text: 'Pad to 8 digits d₇…d₀', tone: 'blue', tag: 'l2.27-pad' }],
      },
      {
        label: '2. Verify Automatic Upper-Bound and Positivity Simplifications',
        whyMove:
          'Before applying unrestricted Stars and Bars, check the two boundary hazards: whether any digit can exceed $9$ (which would force Inclusion-Exclusion) and whether $n = 0$ sneaks into the count of natural numbers.',
        lines: [
          {
            math: 'd_i \\ge 0 \\text{ and } \\sum_{j=0}^{7} d_j = 7 \\implies 0 \\le d_i \\le 7 \\le 9 \\qquad (\\forall i)',
            reason: 'Because the target sum is $7 \\le 9$, no nonnegative solution can ever breach the upper bound $d_i \\le 9$.',
          },
          {
            math: 'n = 0 \\iff (d_7, \\dots, d_0) = (0, \\dots, 0) \\implies \\sum_{j=0}^{7} d_j = 0 \\ne 7',
            reason: 'Zero has digit sum $0 \\ne 7$, so every solution automatically represents a positive integer below $10^8$.',
            highlight: true,
          },
        ],
        math: ['0 \\le d_i \\le \\sum d_j = 7 \\le 9, \\qquad n = 0 \\text{ has digit sum } 0 \\ne 7'],
        note: 'Because $7 \\le 9$, no nonnegative solution violates $d_i \\le 9$ (so no inclusion-exclusion is needed), and $n = 0$ has digit sum $0 \\ne 7$, so every solution represents a positive natural number $< 10^8$.',
        tag: 'l2.27-auto',
        chips: [{ text: '7 ≤ 9 ⇒ zero upper-bound clash', tone: 'gold', tag: 'l2.27-auto' }],
      },
      {
        label: '3. Evaluate Unrestricted Stars and Bars',
        whyMove:
          'With upper bounds and positivity cleared in Step 2, count nonnegative solutions of $d_0 + \\dots + d_7 = 7$ directly by Stars and Bars.',
        lines: [
          {
            math: '\\text{Count} = \\binom{7 + 8 - 1}{8 - 1} = \\binom{14}{7}',
            reason: 'Distribute $7$ identical units across $8$ ordered digit slots via Stars and Bars ($7$ dividers among $14$ positions).',
          },
          {
            math: '\\binom{14}{7} = \\frac{14 \\cdot 13 \\cdot 12 \\cdot 11 \\cdot 10 \\cdot 9 \\cdot 8}{7 \\cdot 6 \\cdot 5 \\cdot 4 \\cdot 3 \\cdot 2 \\cdot 1} = 13 \\cdot 11 \\cdot 24 = 3432',
            reason: 'Cancel $14/7 = 2$, $12/6 = 2$, $10/5 = 2$, $9/3 = 3$, and $8/(4 \\cdot 2) = 1$ to obtain $13 \\cdot 11 \\cdot 24 = 3432$.',
            highlight: true,
          },
        ],
        math: [
          '\\binom{7 + 8 - 1}{8 - 1} = \\binom{14}{7} = \\frac{14 \\cdot 13 \\cdot 12 \\cdot 11 \\cdot 10 \\cdot 9 \\cdot 8}{7!} = 3432',
        ],
        note: 'The number of nonnegative integer solutions to $d_0 + \\dots + d_7 = 7$ is $\\binom{7 + 8 - 1}{7} = \\binom{14}{7} = 3432$, giving the exact count of natural numbers $< 10^8$ with digit sum $7$.',
        tag: 'l2.27-ans',
        chips: [{ text: 'C(14, 7) = 3432', tone: 'green', tag: 'l2.27-ans' }],
      },
    ],
    takeaway:
      'When counting integers below $10^k$ with digit sum $S \\le 9$, leading-zero padding converts the problem directly to unrestricted Stars and Bars $\\binom{S + k - 1}{k - 1}$.',
    pitfall:
      'Unrestricted Stars and Bars works cleanly here only because the target digit sum $7$ satisfies $7 \\le 9$; if the digit sum were $10$ or larger, solutions with some $d_i \\ge 10$ would have to be subtracted via Inclusion-Exclusion, and if $10^8$ itself were included ($\\le 10^8$), its digit sum is $1 \\neq 7$.',
    relations: [
      { kind: 'requires', target: '3/def-3.2' },
    ],
  },
  {
    id: 'l2.28',
    chapter: 11,
    badge: 'L2.28',
    title: 'Rook-Placement Sum Invariance on 8×8 Grid (Sum = 260)',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI 2016 Sample UGB Q3 / 2015 Sample UGB Q2',
    isPyq: true,
    priority: 'essential',
    page: 441,
    statement:
      'An $8 \\times 8$ chessboard has its squares filled row-wise with the numbers $1, 2, \\dots, 64$. Show that choosing one entry from each row and each column always gives a sum equal to $260$.',
    hint:
      'Write the number in row $i$ and column $j$ ($1 \\le i, j \\le 8$) explicitly as $a_{ij} = 8(i - 1) + j$. Sum $a_{i,\\sigma(i)}$ over any permutation $\\sigma$ of $\\{1, \\dots, 8\\}$ by splitting the $i$-sum and the $\\sigma(i)$-sum.',
    keyIdea:
      'Writing the entry in row $i$, column $j$ in linear coordinates as $a_{ij} = 8(i - 1) + j$ separates the row and column contributions. Summing over any permutation $(i, \\sigma(i))$ adds every row index once and every column index once, making the total independent of $\\sigma$.',
    steps: [
      {
        label: '1. Parametrize Cell (i, j) Linearly in Row and Column Indices',
        whyMove:
          'Row-wise numbering puts $8(i - 1) + j$ in row $i$, column $j$, splitting every entry additively into a pure row term and a pure column term so any rook placement sum can be evaluated for all permutations $\\sigma \\in S_8$ at once.',
        lines: [
          {
            math: 'a_{ij} = 8(i - 1) + j \\qquad (1 \\le i, j \\le 8)',
            reason: 'Row $i$ follows $i - 1$ completed rows of $8$ entries, so column $j$ holds $8(i - 1) + j$ (check $a_{11} = 1$, $a_{88} = 64$).',
          },
          {
            math: '\\text{One entry per row and per column} \\iff \\bigl\\{(i,\\, \\sigma(i)) : 1 \\le i \\le 8\\bigr\\} \\text{ for a permutation } \\sigma \\in S_8',
            reason: 'Encode any valid rook placement as a bijection $\\sigma$ assigning a distinct column $\\sigma(i)$ to each row $i$.',
            highlight: true,
          },
        ],
        math: ['a_{ij} = 8(i - 1) + j \\qquad (1 \\le i, j \\le 8)'],
        note: 'Selecting one entry from each row and each column means choosing cells $(i, \\sigma(i))$ for some bijection $\\sigma : \\{1, \\dots, 8\\} \\to \\{1, \\dots, 8\\}$.',
        isKeyManipulation: true,
        tag: 'l2.28-param',
        chips: [{ text: 'aᵢⱼ = 8(i − 1) + j', tone: 'blue', tag: 'l2.28-param' }],
      },
      {
        label: '2. Split the Rook Sum into Row-Part + Column-Part',
        whyMove:
          'Because $a_{ij}$ is an additive sum of a pure row term and a pure column term, split the rook sum into two separate sums so the permutation $\\sigma$ merely reorders the column indices without changing their total.',
        lines: [
          {
            math: '\\sum_{i=1}^{8} a_{i,\\sigma(i)} = \\sum_{i=1}^{8} \\bigl(8(i - 1) + \\sigma(i)\\bigr) = 8\\sum_{i=1}^{8} (i - 1) + \\sum_{i=1}^{8} \\sigma(i)',
            reason: 'Separate the sum linearly into the row-offset contribution and the column-index contribution.',
          },
          {
            math: '\\sigma : \\{1, \\dots, 8\\} \\xrightarrow{\\sim} \\{1, \\dots, 8\\} \\implies \\sum_{i=1}^{8} \\sigma(i) = \\sum_{j=1}^{8} j',
            reason: 'Because $\\sigma$ permutes $\\{1, \\dots, 8\\}$, every column index $1, \\dots, 8$ appears once, eliminating $\\sigma$ completely.',
            highlight: true,
          },
        ],
        math: [
          '\\sum_{i=1}^{8} a_{i, \\sigma(i)} = \\sum_{i=1}^{8} \\bigl(8(i - 1) + \\sigma(i)\\bigr) = 8\\sum_{i=1}^{8} (i - 1) + \\sum_{i=1}^{8} \\sigma(i)',
        ],
        note: 'Because $\\sigma$ permutes $\\{1, \\dots, 8\\}$, the column sum $\\sum_{i=1}^{8} \\sigma(i)$ equals $1 + 2 + \\dots + 8$ regardless of which permutation $\\sigma$ was chosen.',
        isKeyManipulation: true,
        tag: 'l2.28-split',
        chips: [{ text: 'Row part + col part decouple', tone: 'violet', tag: 'l2.28-split' }],
      },
      {
        label: '3. Evaluate Both Sums to Confirm Invariant Value 260',
        lines: [
          {
            math: '8\\sum_{i=1}^{8} (i - 1) = 8 \\cdot \\frac{7 \\cdot 8}{2} = 8 \\cdot 28 = 224, \\qquad \\sum_{j=1}^{8} j = \\frac{8 \\cdot 9}{2} = 36',
            reason: 'Evaluate both arithmetic progressions via $1 + 2 + \\dots + m = m(m + 1)/2$.',
          },
          {
            math: '\\sum_{i=1}^{8} a_{i,\\sigma(i)} = 224 + 36 = 260 \\qquad (\\forall\\, \\sigma \\in S_8)',
            reason: 'Add the row and column totals to prove the invariant sum $260$ for every rook placement.',
            highlight: true,
          },
        ],
        math: [
          '8(0 + 1 + \\dots + 7) + (1 + 2 + \\dots + 8) = 8 \\cdot \\frac{7 \\cdot 8}{2} + \\frac{8 \\cdot 9}{2} = 224 + 36 = 260',
        ],
        note: 'Evaluating both arithmetic progressions yields $224 + 36 = 260$, proving that every rook placement has the exact same sum $260$ independently of $\\sigma$.',
        tag: 'l2.28-ans',
        chips: [{ text: 'Invariant sum = 260', tone: 'green', tag: 'l2.28-ans' }],
      },
    ],
    takeaway:
      'Whenever an $n \\times n$ grid has additive entries $a_{ij} = f(i) + g(j)$ (such as $n(i - 1) + j$), every rook placement sums to the invariant $\\sum f(i) + \\sum g(j) = \\frac{n(n^2 + 1)}{2}$.',
    pitfall:
      'Writing $a_{ij} = 8i + j$ instead of $8(i - 1) + j$ shifts every row up by $8$ and yields $324$ instead of $260$; check $(i, j) = (1, 1) \\mapsto 1$ and $(8, 8) \\mapsto 64$ before summing, and note that this invariance fails if rows alternate direction (snake numbering), where $a_{ij}$ is no longer $f(i) + g(j)$.',
  },
  {
    id: 'l2.29',
    chapter: 11,
    badge: 'L2.29',
    title: 'Triangular Array Row & Column of 20096',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI 2016 Sample UGB, Q24',
    isPyq: true,
    priority: 'essential',
    page: 442,
    statement:
      'Consider the triangular array of natural numbers (row $1$ consists of $1$, row $2$ consists of $2, 3$, row $3$ consists of $4, 5, 6$, and row $r$ contains the next $r$ consecutive natural numbers). Find the row and column of $20096$.',
    hint:
      'Row $r$ finishes at the triangular number $T_r = r(r + 1)/2$. Estimate $r$ from $\\sqrt{2 \\cdot 20096} \\approx 200$, find the unique $r$ with $T_{r-1} < 20096 \\le T_r$, and compute the column as $20096 - T_{r-1}$.',
    keyIdea:
      'Since row $r$ ends at the $r$-th triangular number $T_r = r(r + 1)/2$, we locate $20096$ by approximating $r \\approx \\sqrt{2 \\cdot 20096} \\approx 200$ and bracketing $T_{r-1} < 20096 \\le T_r$.',
    steps: [
      {
        label: '1. Express Row Membership via Consecutive Triangular Numbers',
        whyMove:
          'Because row $k$ holds exactly $k$ consecutive integers, row $r$ finishes at the $r$-th triangular number $T_r = r(r + 1)/2$, reducing row lookup to bracketing $20096$ between consecutive triangular numbers.',
        lines: [
          {
            math: 'T_r = 1 + 2 + \\dots + r = \\frac{r(r + 1)}{2}',
            reason: 'Sum the row lengths $1, 2, \\dots, r$ (Thm 1.2) to find the last entry placed in row $r$.',
          },
          {
            math: 'N \\text{ lies in row } r \\iff T_{r-1} < N \\le T_r \\qquad (\\text{here } N = 20096)',
            reason: 'Row $r$ spans the integers strictly after $T_{r-1}$ up to and including $T_r$.',
            highlight: true,
          },
        ],
        math: ['T_r = \\frac{r(r + 1)}{2}, \\qquad T_{r-1} < 20096 \\le T_r'],
        note: 'Because row $k$ contains $k$ integers, the first $r$ rows together contain $1 + 2 + \\dots + r = T_r$ numbers, so $N = 20096$ lies in row $r$ if and only if $T_{r-1} < N \\le T_r$.',
        tag: 'l2.29-tri',
        chips: [{ text: 'Row r ends at Tᵣ = r(r+1)/2', tone: 'blue', tag: 'l2.29-tri' }],
      },
      {
        label: '2. Bracket 20096 Around r ≈ √(2 · 20096) ≈ 200',
        whyMove:
          'Because $T_r = r(r + 1)/2 \\approx r^2/2$, estimating $r \\approx \\sqrt{2N}$ points immediately to the exact row index $r = 200$, which we certify by evaluating $T_{199}$ and $T_{200}$.',
        lines: [
          {
            math: 'r(r + 1) \\approx 2 \\cdot 20096 = 40192 \\implies r \\approx \\sqrt{40192} \\approx 200.48',
            reason: 'Double $20096$ and take an approximate square root to pinpoint $r = 200$ as the natural test value.',
          },
          {
            math: 'T_{199} = \\frac{199 \\cdot 200}{2} = 19900, \\qquad T_{200} = \\frac{200 \\cdot 201}{2} = 20100',
            reason: 'Evaluate the two consecutive triangular numbers bracketing $20096$ directly.',
          },
          {
            math: '19900 < 20096 \\le 20100 \\iff T_{199} < 20096 \\le T_{200} \\implies r = 200',
            reason: 'Verify both the strict lower and non-strict upper inequalities to lock in row $r = 200$.',
            highlight: true,
          },
        ],
        math: [
          'T_{199} = \\frac{199 \\cdot 200}{2} = 19900, \\qquad T_{200} = \\frac{200 \\cdot 201}{2} = 20100',
          '19900 < 20096 \\le 20100 \\implies r = 200',
        ],
        note: 'Checking $r = 200$ gives $T_{199} = 19900$ and $T_{200} = 20100$. Because $19900 < 20096 \\le 20100$, the entry $20096$ belongs to row $200$.',
        isKeyManipulation: true,
        tag: 'l2.29-row',
        chips: [{ text: 'Row = 200', tone: 'violet', tag: 'l2.29-row' }],
      },
      {
        label: '3. Subtract T₁₉₉ to Read Off the Column Position',
        lines: [
          {
            math: '\\text{Row 200 entries: } T_{199} + 1,\\; T_{199} + 2,\\; \\dots,\\; T_{199} + 200 = 19901, \\dots, 20100',
            reason: 'Entry $T_{199} + c$ occupies $1$-indexed column $c$ of row $200$.',
          },
          {
            math: '\\text{Column} = 20096 - T_{199} = 20096 - 19900 = 196 \\implies \\text{Row } 200,\\; \\text{Column } 196',
            reason: 'Subtract $T_{199} = 19900$ from $20096$ to read off column $196$ in row $200$.',
            highlight: true,
          },
        ],
        math: ['\\text{Column} = 20096 - T_{199} = 20096 - 19900 = 196'],
        note: 'Subtracting the $T_{199} = 19900$ numbers placed in rows $1$ through $199$ leaves $20096 - 19900 = 196$, placing $20096$ in row $200$, column $196$.',
        tag: 'l2.29-col',
        chips: [{ text: 'Row 200, Column 196', tone: 'green', tag: 'l2.29-col' }],
      },
    ],
    takeaway:
      'To locate $N$ in a triangular array, estimate $r \\approx \\sqrt{2N}$ to bracket $T_{r-1} < N \\le T_r$, and read the column directly as $N - T_{r-1}$.',
    pitfall:
      'Watch off-by-one boundaries when $N = T_r$ exactly: $T_{r-1} < N \\le T_r$ places $T_r$ in row $r$, column $r$ (not row $r + 1$, column $0$), and subtracting $T_r$ instead of $T_{r-1}$ gives a negative offset instead of the 1-indexed column $N - T_{r-1}$.',
    relations: [
      { kind: 'requires', target: '1/thm-1.2' },
    ],
  },

  // =========================================================================
  // LEVEL 3: OLYMPIAD CHALLENGES (4 items)
  // =========================================================================
  {
    id: 'l3.1',
    chapter: 11,
    badge: 'L3.1',
    title: 'Non-Standard Vieta Jumping: Play 5',
    kind: 'L3',
    stage: 'L3',
    mode: 'algebraic',
    source: 'Chapter 11 · Olympiad Play 5',
    page: 442,
    statement:
      'Let $a$ and $b$ be positive integers with $ab > 1$ such that $ab - 1$ divides $a^2 + b^2$. Prove that\n$$\\frac{a^2 + b^2}{ab - 1} = 5.$$',
    hint:
      'Rewrite $a^2 + b^2 = k(ab - 1)$ as $f(t) = t^2 - kyt + (y^2 + k) = 0$ for a minimal positive solution $(x, y)$ with $x \\ge y \\ge 1$ and $ab > 1$. Rule out $k \\le 2$ first, then check the signs of $f(0)$ and $f(y)$ to force $y = 1$.',
    keyIdea:
      'Rewriting $a^2 + b^2 = k(ab - 1)$ as $x^2 - kyx + (y^2 + k) = 0$ invites Vieta jumping, with the twist that $ab > 1$ excludes $(1, 1)$ and forces $x\' > 0$.\n\nRuling out $k = 1, 2$ first lets us evaluate $f(t)$ at $t = 0$ and $t = y$: any minimal solution with $y \\ge 2$ descends to $1 \\le x\' < y$, forcing $y = 1$.',
    steps: [
      {
        label: '1. Rule Out k = 1, 2 and Pick Minimal-(x + y) Pair',
        whyMove:
          'Symmetric degree-$2$ divisibility $(ab - 1) \\mid (a^2 + b^2)$ points to Vieta jumping (Thm 11.11), yet the descent inequality will need $k \\ge 3$; eliminate $k = 1$ and $k = 2$ upfront before taking a minimal positive solution with $xy > 1$.',
        lines: [
          {
            math: 'k := \\frac{a^2 + b^2}{ab - 1} \\in \\mathbb{Z}_{>0} \\qquad (\\text{since } a^2 + b^2 > 0 \\text{ and } ab - 1 > 0)',
            reason: 'Name the integer quotient $k$, which is strictly positive because $ab > 1$.',
          },
          {
            math: 'k = 1 \\implies (a - b)^2 + a^2 + b^2 + 2 = 0 \\; (\\bot); \\qquad k = 2 \\implies (a - b)^2 = -2 \\; (\\bot)',
            reason: 'Complete squares for $k = 1$ and $k = 2$: both force a sum of squares to be negative, so $k \\ge 3$.',
          },
          {
            math: '\\text{Choose } (x, y) \\in \\mathbb{Z}_{>0}^2 \\text{ with } xy > 1,\\; x \\ge y,\\; x^2 + y^2 = k(xy - 1) \\text{ minimizing } x + y',
            reason: 'By Well-Ordering (Def 1.1), fix a solution pair of minimum sum $x + y$, ordered with $x \\ge y \\ge 1$.',
            highlight: true,
          },
        ],
        math: [
          'k = 1 \\implies a^2 + b^2 = ab - 1 \\iff (a - b)^2 + a^2 + b^2 + 2 = 0 \\; (\\bot)',
          'k = 2 \\implies a^2 + b^2 = 2ab - 2 \\iff (a - b)^2 = -2 \\; (\\bot)',
        ],
        note: 'Set $k = (a^2 + b^2)/(ab - 1) \\in \\mathbb{Z}_{>0}$, so $k \\ge 3$. Among all positive pairs $(x, y)$ with $xy > 1$ and $x^2 + y^2 = k(xy - 1)$, choose one minimizing $x + y$ with $x \\ge y \\ge 1$.',
        tag: 'l3.1-k3',
        chips: [{ text: 'k ≥ 3 forced immediately', tone: 'blue', tag: 'l3.1-k3' }],
      },
      {
        label: '2. Suppose y ≥ 2 and Form the Vieta Quadratic f(t)',
        whyMove:
          'We want to prove that minimality forces $y = 1$ (since $y = 0$ flips the sign of $ab - 1$); assume $y \\ge 2$ for contradiction and view $x$ as one root of a monic quadratic in $t$ with $y$ and $k$ frozen.',
        lines: [
          {
            math: 'f(t) := t^2 - (ky)t + (y^2 + k) = 0, \\qquad f(x) = x^2 - kxy + y^2 + k = 0',
            reason: 'Rewrite $x^2 + y^2 = k(xy - 1)$ as a monic quadratic equation $f(x) = 0$ in the larger variable $x$.',
          },
          {
            math: 'x\' := ky - x = \\frac{y^2 + k}{x} \\in \\mathbb{Z}, \\qquad f(t) = (t - x)(t - x\')',
            reason: 'By Vieta’s formulas, the second root $x\' = ky - x$ is an integer satisfying $x + x\' = ky$ and $xx\' = y^2 + k$.',
            highlight: true,
          },
        ],
        math: [
          'f(t) = t^2 - (ky)t + (y^2 + k) = (t - x)(t - x\')',
          'x\' = ky - x = \\frac{y^2 + k}{x} \\in \\mathbb{Z}',
        ],
        note: 'Fix $y \\ge 2$ and view $x$ as a root of the monic quadratic $f(t) = 0$. Vieta’s formulas show that the second root $x\' = ky - x$ is an integer satisfying $xx\' = y^2 + k$.',
        tag: 'l3.1-vieta',
        chips: [{ text: 'f(t) = t² − kyt + (y² + k)', tone: 'violet', tag: 'l3.1-vieta' }],
      },
      {
        label: '3. Sign-Check f(0) > 0 > f(y) to Trap 1 ≤ x′ < y',
        whyMove:
          'Evaluating the upward-opening quadratic $f(t)$ at the two landmarks $t = 0$ and $t = y$ exposes opposite signs $f(0) > 0 > f(y)$, which simultaneously forces the companion root $x\'$ to be positive, strictly below $y$, and strictly distinct from $x$.',
        lines: [
          {
            math: 'xx\' = f(0) = y^2 + k > 0 \\text{ and } x > 0 \\implies x\' \\in \\mathbb{Z}_{>0}',
            reason: 'Because the root product $y^2 + k$ is positive and $x > 0$, the integer root $x\'$ must be at least $1$.',
          },
          {
            math: 'f(y) = 2y^2 - k(y^2 - 1) \\le 2y^2 - 3(y^2 - 1) = 3 - y^2 \\le 3 - 4 = -1 < 0',
            reason: 'Use $k \\ge 3$ and $y \\ge 2$ (so $y^2 - 1 > 0$) to certify that $f(y)$ is strictly negative.',
          },
          {
            math: '(y - x)(y - x\') = f(y) < 0 \\text{ and } x \\ge y \\implies y - x < 0 \\text{ and } y - x\' > 0 \\implies 1 \\le x\' < y',
            reason: 'Negative $f(y)$ rules out $x = y$ and forces $x\' < y < x$, trapping $x\'$ strictly inside $[1, y - 1]$.',
          },
          {
            math: 'x\'y \\ge 1 \\cdot 2 = 2 > 1 \\text{ and } x\' + y < x + y \\implies \\text{contradicts minimality of } (x, y)',
            reason: 'Verify that $(y, x\')$ still satisfies $x\'y > 1$ (avoiding $(1, 1)$) with strictly smaller sum.',
            highlight: true,
          },
        ],
        math: [
          'xx\' = f(0) = y^2 + k > 0 \\implies x\' \\in \\mathbb{Z}_{>0}',
          '(y - x)(y - x\') = f(y) = 2y^2 - k(y^2 - 1) \\le 3 - y^2 \\le -1 < 0',
        ],
        note: 'Because $f(y) < 0$ and $x \\ge y$, we have $y - x < 0$, which forces $y - x\' > 0$ and hence $1 \\le x\' < y$. Then $x\'y \\ge 2 > 1$ and $x\' + y < x + y$, contradicting minimality.',
        isKeyManipulation: true,
        tag: 'l3.1-sign',
        chips: [{ text: 'f(0) > 0 > f(y) ⇒ 1 ≤ x′ < y', tone: 'red', tag: 'l3.1-sign' }],
      },
      {
        label: '4. Force y = 1 at the Minimum and Solve (x − 1) | 2',
        whyMove:
          'Since every minimal solution with $y \\ge 2$ descends to a smaller valid pair, the minimum must sit on the boundary $y = 1$; substitute $y = 1$ and perform polynomial long division to expose a finite divisibility condition on $x - 1$.',
        lines: [
          {
            math: 'y = 1,\\; xy > 1 \\implies x \\ge 2',
            reason: 'Setting $y = 1$ together with $xy > 1$ forces $x > 1$.',
          },
          {
            math: 'k = \\frac{x^2 + 1}{x - 1} = \\frac{(x^2 - 1) + 2}{x - 1} = x + 1 + \\frac{2}{x - 1} \\in \\mathbb{Z} \\implies (x - 1) \\mid 2',
            reason: 'Divide $x^2 + 1$ by $x - 1$ to leave the constant remainder $2$, restricting $x - 1$ to positive divisors of $2$.',
          },
          {
            math: 'x - 1 \\in \\{1, 2\\} \\implies x \\in \\{2, 3\\} \\implies k = \\frac{2^2 + 1}{2 - 1} = 5 \\text{ and } k = \\frac{3^2 + 1}{3 - 1} = 5',
            reason: 'Evaluate both boundary solutions $(2, 1)$ and $(3, 1)$: each yields the exact quotient $k = 5$.',
            highlight: true,
          },
        ],
        math: [
          'y = 1,\\; x > 1 \\implies k = \\frac{x^2 + 1}{x - 1} = x + 1 + \\frac{2}{x - 1} \\in \\mathbb{Z} \\implies (x - 1) \\mid 2',
          'x \\in \\{2, 3\\} \\implies k = \\frac{2^2 + 1}{2 - 1} = 5 \\quad \\text{and} \\quad k = \\frac{3^2 + 1}{3 - 1} = 5',
        ],
        note: 'Since $y \\ge 2$ is impossible at the minimum, we must have $y = 1$ and $x > 1$. Divisibility $(x - 1) \\mid 2$ gives $x \\in \\{2, 3\\}$, and both values yield $k = 5$.',
        isKeyManipulation: true,
        tag: 'l3.1-y1',
        chips: [{ text: 'y = 1 ⇒ x ∈ {2, 3} ⇒ k = 5', tone: 'green', tag: 'l3.1-y1' }],
      },
    ],
    takeaway:
      'Evaluating the Vieta quadratic $f(t)$ at $t = 0$ and $t = y$ is often cleaner than bounding $x\' = C(y)/x$ directly: $f(0) > 0 > f(y)$ simultaneously proves $x\' \\in \\mathbb{Z}_{>0}$, $x\' < y < x$, and rules out $x = y$.',
    pitfall:
      'First, you cannot enlarge the domain to $y = 0$ here because $ab - 1 = -1$ flips the sign of $k$ to $-a^2$. As a result, the Vieta descent must stop at $y = 1$ rather than $y = 0$.\n\nSecond, rule out $k = 1, 2$ before evaluating $f(y) \\le 3 - y^2 < 0$, and explicitly check $x\'y > 1$ at the descended pair so the forbidden point $(1, 1)$ is never admitted.',
    relations: [
      { kind: 'requires', target: '1/def-1.1' },
      { kind: 'requires', target: '11/thm-11.11' },
    ],
  },
  {
    id: 'l3.2',
    chapter: 11,
    badge: 'L3.2',
    title: 'Negative Pell & Consecutive-Leg Pythagorean Triples',
    kind: 'L3',
    stage: 'L3',
    mode: 'algebraic',
    source: 'Burton 12.1 #12',
    page: 443,
    statement:
      'Prove that there exist infinitely many primitive Pythagorean triples $(x, x + 1, z)$ whose legs are consecutive positive integers, characterize all such triples via Pell’s equation, and compute the first four triples explicitly.',
    hint:
      'Expand $x^2 + (x + 1)^2 = z^2$ to $2x^2 + 2x + 1 = z^2$, multiply by $2$, and complete the square in $x$ to obtain the negative Pell equation $(2x + 1)^2 - 2z^2 = -1$. Apply Theorem 11.15 using odd powers of $1 + \\sqrt{2}$.',
    keyIdea:
      'Expanding $x^2 + (x + 1)^2 = z^2$ gives $2x^2 + 2x + 1 = z^2$, which is quadratic in $x$ and $z$. Multiplying by $2$ completes the square into the negative Pell equation $(2x + 1)^2 - 2z^2 = -1$, whose complete positive solution set is given by the odd powers of $1 + \\sqrt{2}$ in Theorem 11.15.',
    steps: [
      {
        label: '1. Complete the Square into Negative Pell u² − 2z² = −1',
        whyMove:
          'Expanding $x^2 + (x + 1)^2 = z^2$ gives $2x^2 + 2x + 1 = z^2$, which still has a linear $2x$ term; multiply by $2$ to make the leading term $4x^2 = (2x)^2$ and complete the square into a canonical negative Pell equation.',
        lines: [
          {
            math: '\\gcd(x, x + 1) = 1 \\implies \\text{every positive triple } (x, x + 1, z) \\text{ is automatically primitive}',
            reason: 'Consecutive integers are always coprime, so no common factor greater than $1$ divides $x, x + 1,$ and $z$ (Def 11.5).',
          },
          {
            math: 'x^2 + (x + 1)^2 = z^2 \\iff 2x^2 + 2x + 1 = z^2 \\iff 4x^2 + 4x + 2 = 2z^2',
            reason: 'Expand the left-hand side and multiply through by $2$ to prepare the integer square $(2x + 1)^2$.',
          },
          {
            math: '(2x + 1)^2 - 2z^2 = -1 \\xLeftrightarrow{u = 2x + 1} u^2 - 2z^2 = -1 \\qquad (u \\ge 3 \\text{ odd})',
            reason: 'Set $u = 2x + 1$: every solution to $u^2 - 2z^2 = -1$ forces $u$ odd, and $u > 1$ bijects with $x = (u - 1)/2 \\ge 1$.',
            highlight: true,
          },
        ],
        math: [
          'x^2 + (x + 1)^2 = z^2 \\iff 4x^2 + 4x + 2 = 2z^2 \\iff (2x + 1)^2 - 2z^2 = -1',
        ],
        note: 'Every triple $(x, x + 1, z)$ is automatically primitive because $\\gcd(x, x + 1) = 1$. Setting $u = 2x + 1$, every positive solution to $u^2 - 2z^2 = -1$ has $u$ odd; excluding $(1, 1)$ ($x = 0$) gives $x = (u - 1)/2 \\ge 1$.',
        isKeyManipulation: true,
        tag: 'l3.2-pell',
        chips: [{ text: '(2x + 1)² − 2z² = −1', tone: 'blue', tag: 'l3.2-pell' }],
      },
      {
        label: '2. Generate All Positive Solutions via Odd Powers of 1 + √2',
        whyMove:
          'Because $u^2 - 2z^2 = -1$ asks for norm $-1$ elements in $\\mathbb{Z}[\\sqrt{2}]$, apply Theorem 11.15(b) with the fundamental unit $1 + \\sqrt{2}$ (norm $-1$): odd powers preserve norm $-1$ and exhaust all positive solutions, while even powers land on $+1$.',
        lines: [
          {
            math: 'N(1 + \\sqrt{2}) = 1^2 - 2(1)^2 = -1 \\implies (u_0, z_0) = (1, 1) \\text{ is the minimal positive solution}',
            reason: 'Identify the minimal positive solution $(1, 1)$ of the negative Pell equation $u^2 - 2z^2 = -1$ (Def 11.12 / Thm 11.15).',
          },
          {
            math: 'u_n + z_n\\sqrt{2} = (1 + \\sqrt{2})^{2n + 1} \\qquad (n = 0, 1, 2, \\dots)',
            reason: 'By Theorem 11.15(b), odd powers of $1 + \\sqrt{2}$ exhaust all positive integer solutions of $u^2 - 2z^2 = -1$.',
          },
          {
            math: 'n = 0 \\mapsto (1, 1) \\; (x = 0,\\text{ degenerate}); \\qquad n \\ge 1 \\implies x_n = \\frac{u_n - 1}{2} \\ge 1',
            reason: 'Exclude $n = 0$ (which gives $x = 0$); every $n \\ge 1$ generates a distinct consecutive-leg triple $(x_n, x_n + 1, z_n)$.',
            highlight: true,
          },
        ],
        math: ['u_n + z_n\\sqrt{2} = (1 + \\sqrt{2})^{2n+1} \\qquad (n = 0, 1, 2, \\dots)'],
        note: 'Since $(u_0, z_0) = (1, 1)$ is the minimal positive solution of $u^2 - 2z^2 = -1$, Theorem 11.15(b) shows that the odd powers $(1 + \\sqrt{2})^{2n+1}$ exhaust all positive solutions, yielding $x_n = (u_n - 1)/2 \\ge 1$ for every $n \\ge 1$.',
        isKeyManipulation: true,
        tag: 'l3.2-pow',
        chips: [{ text: 'All solutions $= (1 + \\sqrt{2})^{2n+1}$', tone: 'violet', tag: 'l3.2-pow' }],
      },
      {
        label: '3. Derive the Trace-6 Recurrence and Compute the First Four Triples',
        whyMove:
          'Advancing from one odd power $(1 + \\sqrt{2})^{2n+1}$ to the next multiplies by $(1 + \\sqrt{2})^2 = 3 + 2\\sqrt{2}$; extract its characteristic polynomial to get a linear recurrence that generates $(u_n, z_n)$ cleanly without expanding high powers.',
        lines: [
          {
            math: '\\alpha := (1 + \\sqrt{2})^2 = 3 + 2\\sqrt{2}, \\quad \\bar{\\alpha} = 3 - 2\\sqrt{2} \\implies \\alpha + \\bar{\\alpha} = 6,\\; \\alpha\\bar{\\alpha} = 1',
            reason: 'Compute the trace $6$ and norm $1$ of the even-step multiplier $(1 + \\sqrt{2})^2$.',
          },
          {
            math: '\\alpha^2 - 6\\alpha + 1 = 0 \\implies u_{n+1} = 6u_n - u_{n-1}, \\qquad z_{n+1} = 6z_n - z_{n-1}',
            reason: 'Both sequences are linear combinations of $\\alpha^n$ and $\\bar{\\alpha}^n$, so each satisfies the trace-$6$ recurrence.',
          },
          {
            math: 'n = 1:\\; (7, 5) \\Rightarrow (3, 4, 5); \\qquad n = 2:\\; (41, 29) \\Rightarrow (20, 21, 29)',
            reason: 'Start from $(1, 1)$ and $(1 + \\sqrt{2})^3 = 7 + 5\\sqrt{2}$, then step $6(7) - 1 = 41$, $6(5) - 1 = 29$ and set $x_n = (u_n - 1)/2$.',
          },
          {
            math: 'n = 3:\\; (239, 169) \\Rightarrow (119, 120, 169); \\qquad n = 4:\\; (1393, 985) \\Rightarrow (696, 697, 985)',
            reason: 'Iterate twice more ($6 \\cdot 41 - 7 = 239$, $6 \\cdot 239 - 41 = 1393$) to list the first four triples explicitly.',
            highlight: true,
          },
        ],
        math: [
          'u_{n+1} = 6u_n - u_{n-1}, \\qquad z_{n+1} = 6z_n - z_{n-1}',
          'n=1:\\; (7, 5) \\Rightarrow (3, 4, 5), \\qquad n=2:\\; (41, 29) \\Rightarrow (20, 21, 29)',
          'n=3:\\; (239, 169) \\Rightarrow (119, 120, 169), \\qquad n=4:\\; (1393, 985) \\Rightarrow (696, 697, 985)',
        ],
        note: 'Multiplying each term by $(1 + \\sqrt{2})^2 = 3 + 2\\sqrt{2}$ (trace $6$, norm $1$) gives the recurrence $t^2 - 6t + 1 = 0$. Iterating from $(1, 1)$ and $(7, 5)$ generates infinitely many triples.',
        tag: 'l3.2-triples',
        chips: [{ text: 'Trace 6: (3,4,5), (20,21,29), …', tone: 'green', tag: 'l3.2-triples' }],
      },
    ],
    takeaway:
      'Consecutive-leg Pythagorean triples $x^2 + (x + 1)^2 = z^2$ correspond bijectively to the odd powers $(1 + \\sqrt{2})^{2n+1}$ ($n \\ge 1$) solving the negative Pell equation $u^2 - 2z^2 = -1$.',
    pitfall:
      'Watch the starting index: $(u_0, z_0) = (1, 1)$ solves $u^2 - 2z^2 = -1$ yet yields the degenerate triple $(0, 1, 1)$ with $x = 0$, so positive triples begin at $n = 1$, where $(7, 5)$ gives $(3, 4, 5)$.\n\nIn the recurrence, multiply by $(1 + \\sqrt{2})^2 = 3 + 2\\sqrt{2}$ rather than $1 + \\sqrt{2}$, which would jump onto the $+1$ branch $u^2 - 2z^2 = +1$. Finally, note that $u_n^2 = 2z_n^2 - 1$ makes $u_n$ odd, ensuring $x_n = (u_n - 1)/2$ is an integer.',
    relations: [
      { kind: 'requires', target: '11/def-11.5' },
      { kind: 'requires', target: '11/thm-11.14' },
      { kind: 'requires', target: '11/thm-11.15' },
    ],
  },
  {
    id: 'l3.3',
    chapter: 11,
    badge: 'L3.3',
    title: 'Infinite Descent on Nested Pythagorean Triangles',
    kind: 'L3',
    stage: 'L3',
    mode: 'algebraic',
    source: 'Burton 12.2 #6',
    page: 444,
    statement:
      'Prove that there exists no Pythagorean triangle whose hypotenuse and one leg form the legs of another Pythagorean triangle; equivalently, show that the simultaneous system\n$$x^2 + y^2 = z^2 \\qquad \\text{and} \\qquad x^2 + z^2 = w^2$$\nhas no solutions in positive integers $x, y, z, w$.',
    hint:
      'Divide out $\\gcd(x, y)$ so $\\gcd(x, y) = 1$, check $w^2 = x^2 + z^2$ modulo $4$ to determine which of $x, y$ is even, then add and subtract $w^2 - x^2 = z^2$ and $z^2 - x^2 = y^2$ to set up a primitive triple leading back to WE 11.20.',
    keyIdea:
      'Rewriting the system as $w^2 + y^2 = 2z^2$ and $w^2 - y^2 = 2x^2$ mirrors Worked Example 11.20. Dividing out $\\gcd(x, y)$ forces $x$ to be even while $y, z,$ and $w$ are odd.\n\nTaking $(w + y)/2$ and $(w - y)/2$ then builds a primitive triple with hypotenuse $z$ and leg product $2(x/2)^2$, which reduces straight to $x_1^2 + y_1^2$ and $x_1^2 - y_1^2$ both being squares.',
    steps: [
      {
        label: '1. Strip gcd(x, y) and Lock Parity: x Even, y, z, w Odd',
        whyMove:
          'Because both equations are homogeneous of degree $2$, divide out $\\gcd(x, y)$ first to obtain a primitive base triple; then check $w^2 = x^2 + z^2$ modulo $4$ to pin down which leg of $(x, y, z)$ must be even.',
        lines: [
          {
            math: 'd := \\gcd(x, y) \\implies d \\mid z,\\; d \\mid w; \\qquad \\text{dividing } (x, y, z, w) \\text{ by } d \\text{ lets us assume } \\gcd(x, y) = 1',
            reason: 'Homogeneity lets us strip $d = \\gcd(x, y)$, making $(x, y, z)$ a primitive Pythagorean triple with $z$ odd.',
          },
          {
            math: 'x \\text{ odd} \\implies w^2 = x^2 + z^2 \\equiv 1 + 1 = 2 \\pmod{4} \\; (\\bot) \\implies 2 \\mid x,\\; y, z, w \\text{ odd}',
            reason: 'Squares are $0$ or $1 \\pmod{4}$, so $x$ cannot share odd parity with $z$; hence $x$ is even and $y, z, w$ are odd.',
          },
          {
            math: '\\gcd(w, y) \\text{ odd and } \\gcd(w, y)^2 \\mid (w^2 \\pm y^2) \\in \\{2z^2, 2x^2\\} \\implies \\gcd(w, y) \\mid \\gcd(x, z) = 1',
            reason: 'Any common prime divisor of $w$ and $y$ is odd and divides $2z^2$ and $2x^2$, hence divides $\\gcd(x, z) = 1$ (by Def 11.5), certifying $\\gcd(w, y) = 1$.',
            highlight: true,
          },
        ],
        math: [
          '\\gcd(x, y) = 1 \\implies \\text{one of } x, y \\text{ even, } z \\text{ odd}',
          'x \\text{ odd} \\implies w^2 = x^2 + z^2 \\equiv 2 \\pmod{4} \\; (\\bot) \\implies x \\text{ even},\\; y, z, w \\text{ odd}',
        ],
        note: 'Dividing all four variables by $\\gcd(x, y)$ gives $\\gcd(x, y) = 1$, and checking modulo $4$ forces $x$ even. Any common prime divisor of $w$ and $y$ is odd and divides $w^2 \\pm y^2 \\in \\{2z^2, 2x^2\\}$, so $\\gcd(w, y) = 1$.',
        tag: 'l3.3-parity',
        chips: [{ text: 'x even; gcd(w, y) = 1', tone: 'blue', tag: 'l3.3-parity' }],
      },
      {
        label: '2. Use Midpoint Halves (w ± y)/2 to Build a Primitive Triple',
        whyMove:
          'Adding and subtracting $w^2 - z^2 = x^2$ and $z^2 - y^2 = x^2$ yields $w^2 - y^2 = 2x^2$ and $w^2 + y^2 = 2z^2$; because $w$ and $y$ are both odd, switching to their integer half-sum and half-difference builds a fresh primitive triple with leg product $2(x/2)^2$.',
        lines: [
          {
            math: 'w^2 + y^2 = 2z^2, \\qquad w^2 - y^2 = 2x^2 = 8\\left(\\frac{x}{2}\\right)^2',
            reason: 'Add and subtract $w^2 - z^2 = x^2$ and $z^2 - y^2 = x^2$, using $2 \\mid x$.',
          },
          {
            math: '\\frac{w + y}{2},\\; \\frac{w - y}{2} \\in \\mathbb{Z}_{>0}, \\qquad \\gcd\\!\\left(\\frac{w + y}{2},\\; \\frac{w - y}{2}\\right) \\mid \\gcd(w, y) = 1',
            reason: 'Because $w > y$ are odd, both halves are positive integers, and any common divisor of $(w + y)/2$ and $(w - y)/2$ divides both their sum $w$ and difference $y$, hence divides $\\gcd(w, y) = 1$.',
          },
          {
            math: '\\left(\\frac{w + y}{2}\\right)^2 + \\left(\\frac{w - y}{2}\\right)^2 = \\frac{w^2 + y^2}{2} = z^2, \\qquad \\left(\\frac{w + y}{2}\\right)\\left(\\frac{w - y}{2}\\right) = \\frac{w^2 - y^2}{4} = 2\\left(\\frac{x}{2}\\right)^2',
            reason: 'Apply the parallelogram identity to rewrite $w^2 + y^2 = 2z^2$ and $w^2 - y^2 = 2x^2$ in terms of $(w \\pm y)/2$.',
          },
          {
            math: '\\left\\{\\frac{w + y}{2},\\; \\frac{w - y}{2}\\right\\} \\xRightarrow{\\text{Lem 11.6}} \\{u^2,\\, 2v^2\\} \\qquad (\\gcd(u, 2v) = 1)',
            reason: 'Apply Lemma 11.6 to the coprime product $2(x/2)^2$: the factor $2$ sits wholly in the even half $2v^2$ while the odd half is $u^2$ for coprime positive integers $u, v$ with $u$ odd.',
            highlight: true,
          },
        ],
        math: [
          '\\frac{w + y}{2},\\; \\frac{w - y}{2} \\in \\mathbb{Z}_{>0}, \\qquad \\gcd\\!\\left(\\frac{w + y}{2},\\; \\frac{w - y}{2}\\right) = 1',
          '\\left(\\frac{w + y}{2}\\right)^2 + \\left(\\frac{w - y}{2}\\right)^2 = z^2, \\qquad \\left(\\frac{w + y}{2}\\right)\\left(\\frac{w - y}{2}\\right) = 2\\left(\\frac{x}{2}\\right)^2',
        ],
        note: 'Since any common divisor of $(w + y)/2$ and $(w - y)/2$ divides both $w$ and $y$, the two halves are coprime. Applying Lemma 11.6 to their product $2(x/2)^2$ forces one half to be $2v^2$ and the other to be $u^2$.',
        isKeyManipulation: true,
        tag: 'l3.3-ab',
        chips: [{ text: '{(w±y)/2} = {u², 2v²} via Lem 11.6', tone: 'violet', tag: 'l3.3-ab' }],
      },
      {
        label: '3. Parametrize Primitive Triple (2v², u², z) and Extract Fourth Powers',
        whyMove:
          'Now $(2v^2, u^2, z)$ is a primitive Pythagorean triple whose legs are a double square and a square; parametrize it via Theorem 11.7 so $2v^2 = 2st$ forces both parameters $s$ and $t$ to be squares, exposing $u^2 = x_1^4 - y_1^4$.',
        lines: [
          {
            math: '2v^2 = 2st, \\quad u^2 = s^2 - t^2, \\quad z = s^2 + t^2 \\qquad (s > t \\ge 1,\\; \\gcd(s, t) = 1,\\; s \\not\\equiv t \\pmod{2})',
            reason: 'Apply the Primitive Pythagorean Triple Parametrization (Thm 11.7) to $(2v^2, u^2, z)$.',
          },
          {
            math: 'st = v^2,\\; \\gcd(s, t) = 1 \\xRightarrow{\\text{Lem 11.6}} s = x_1^2,\\; t = y_1^2 \\qquad (x_1 > y_1 \\ge 1,\\; \\gcd(x_1, y_1) = 1,\\; x_1 \\not\\equiv y_1 \\pmod{2})',
            reason: 'Apply Lemma 11.6 to $st = v^2$; coprimality and opposite parity pass from $s, t$ down to $x_1, y_1$.',
          },
          {
            math: 'u^2 = s^2 - t^2 = x_1^4 - y_1^4 = (x_1^2 + y_1^2)(x_1^2 - y_1^2)',
            reason: 'Substitute $s = x_1^2$ and $t = y_1^2$ into $u^2 = s^2 - t^2$ and factor as a difference of squares.',
            highlight: true,
          },
        ],
        math: [
          '2v^2 = 2st,\\; u^2 = s^2 - t^2,\\; z = s^2 + t^2 \\qquad (\\gcd(s, t) = 1,\\; s > t \\ge 1)',
          'st = v^2 \\implies s = x_1^2,\\; t = y_1^2 \\implies u^2 = x_1^4 - y_1^4 = (x_1^2 + y_1^2)(x_1^2 - y_1^2)',
        ],
        note: 'Theorem 11.7 parametrizes the primitive triple $(2v^2, u^2, z)$, and Lemma 11.6 applied to $st = v^2$ yields coprime opposite-parity integers $x_1 > y_1 \\ge 1$ with $s = x_1^2$ and $t = y_1^2$.',
        isKeyManipulation: true,
        tag: 'l3.3-p4q4',
        chips: [{ text: 'u² = (x₁² + y₁²)(x₁² − y₁²)', tone: 'gold', tag: 'l3.3-p4q4' }],
      },
      {
        label: '4. Collapse Directly into Worked Example 11.20 for Contradiction',
        whyMove:
          'Check coprimality of the two factors $x_1^2 + y_1^2$ and $x_1^2 - y_1^2$ inside $u^2 = (x_1^2 + y_1^2)(x_1^2 - y_1^2)$ so Lemma 11.6 turns both into squares, landing directly on the impossible system of Worked Example 11.20.',
        lines: [
          {
            math: 'x_1 \\not\\equiv y_1 \\pmod{2} \\implies x_1^2 \\pm y_1^2 \\text{ are both odd}',
            reason: 'Opposite parity of $x_1$ and $y_1$ ensures neither $x_1^2 + y_1^2$ nor $x_1^2 - y_1^2$ is divisible by $2$.',
          },
          {
            math: '\\gcd(x_1^2 + y_1^2,\\, x_1^2 - y_1^2) \\mid \\gcd(2x_1^2, 2y_1^2) = 2 \\implies \\gcd(x_1^2 + y_1^2,\\, x_1^2 - y_1^2) = 1',
            reason: 'Any common divisor divides both $2x_1^2$ and $2y_1^2$ while being odd, forcing the two factors to be coprime.',
          },
          {
            math: '(x_1^2 + y_1^2)(x_1^2 - y_1^2) = u^2 \\xRightarrow{\\text{Lem 11.6}} x_1^2 + y_1^2 = z_1^2,\\; x_1^2 - y_1^2 = w_1^2 \\implies \\bot \\text{ (WE 11.20)}',
            reason: 'By Lemma 11.6 both factors are squares, contradicting Worked Example 11.20 (no positive solution exists).',
            highlight: true,
          },
        ],
        math: [
          '\\gcd(x_1^2 + y_1^2, x_1^2 - y_1^2) = 1 \\implies x_1^2 + y_1^2 = z_1^2 \\;\\text{ and }\\; x_1^2 - y_1^2 = w_1^2',
        ],
        note: 'Since $x_1, y_1$ are coprime of opposite parity, $x_1^2 \\pm y_1^2$ are odd and coprime, so Lemma 11.6 makes both squares. By Worked Example 11.20, $x_1^2 + y_1^2 = z_1^2$ and $x_1^2 - y_1^2 = w_1^2$ admit no positive solutions, giving a contradiction.',
        tag: 'l3.3-contra',
        chips: [{ text: 'Contradicts WE 11.20 (both x₁² ± y₁² squares)', tone: 'red', tag: 'l3.3-contra' }],
      },
    ],
    takeaway:
      'One descent step links the nested Pythagorean system ($x^2 + y^2 = z^2, x^2 + z^2 = w^2$) directly to Worked Example 11.20 ($x_1^2 + y_1^2 = z_1^2, x_1^2 - y_1^2 = w_1^2$), showing both systems are equivalent faces of Fermat’s congruent-number obstruction.',
    pitfall:
      'Do not leave $x$ and $y$ symmetric after assuming $\\gcd(x, y) = 1$: $x$ appears in both equations, so you must explicitly use $w^2 = x^2 + z^2$ modulo $4$ to force $x$ even and $y$ odd; otherwise $w^2 - y^2 = 2x^2$ would not yield coprime halves multiplying to $2(x/2)^2$.',
    relations: [
      { kind: 'requires', target: '11/lem-11.6' },
      { kind: 'requires', target: '11/thm-11.7' },
      { kind: 'requires', target: '11/we-11.20' },
    ],
  },
  {
    id: 'l3.4',
    chapter: 11,
    badge: 'L3.4',
    title: 'Square-Difference Obstruction: IMO 1986 / Titu Adv 6',
    kind: 'L3',
    stage: 'L3',
    mode: 'algebraic',
    source: 'IMO 1986 / Titu Adv 6',
    priority: 'essential',
    page: 445,
    statement:
      'Let $d$ be any positive integer not equal to $2$, $5$, or $13$. Show that one can find distinct $a, b$ in the set $\\{2, 5, 13, d\\}$ such that $ab - 1$ is not a perfect square.',
    hint:
      'Assume $2d - 1 = x^2$, $5d - 1 = y^2$, and $13d - 1 = z^2$ all hold. Use the first equation modulo $4$ to fix the parity of $d$ (and hence of $y$ and $z$), then subtract $5d - 1$ from $13d - 1$ and divide by $4$ to inspect modulo $4$.',
    keyIdea:
      'Assuming all three products with $d$ are squares gives $2d - 1 = x^2$, $5d - 1 = y^2$, and $13d - 1 = z^2$. The first equation modulo $4$ forces $d$ to be odd, which makes both $y$ and $z$ even.\n\nBecause the coefficients $13$ and $5$ differ by $8$, subtracting $(13d - 1) - (5d - 1) = 8d$ and dividing by $4$ exposes the impossible difference of integer squares $(z/2)^2 - (y/2)^2 = 2d \\equiv 2 \\pmod{4}$.',
    steps: [
      {
        label: '1. Assume All Three Pairs with d Produce Perfect Squares',
        whyMove:
          'The three fixed pairs inside $\\{2, 5, 13\\}$ already give $ab - 1 \\in \\{9, 25, 64\\}$, so any counterexample $d$ must make all three products $2d - 1$, $5d - 1$, and $13d - 1$ squares simultaneously; write all three as a system and look for a small-modulus clash.',
        lines: [
          {
            math: '2 \\cdot 5 - 1 = 3^2, \\qquad 2 \\cdot 13 - 1 = 5^2, \\qquad 5 \\cdot 13 - 1 = 8^2',
            reason: 'Check that all three fixed pairs from $\\{2, 5, 13\\}$ already satisfy the square condition, so the failure must involve $d$.',
          },
          {
            math: '\\text{Assume for contradiction: } 2d - 1 = x^2, \\quad 5d - 1 = y^2, \\quad 13d - 1 = z^2 \\qquad (x, y, z \\in \\mathbb{Z}_{>0})',
            reason: 'Introduce positive integers $x, y, z$ for the three remaining pairs $\\{2, d\\}$, $\\{5, d\\}$, and $\\{13, d\\}$.',
            highlight: true,
          },
        ],
        math: ['2d - 1 = x^2, \\qquad 5d - 1 = y^2, \\qquad 13d - 1 = z^2 \\qquad (x, y, z \\in \\mathbb{Z}_{>0})'],
        note: 'Suppose for contradiction that every pair from $\\{2, 5, 13, d\\}$ makes $ab - 1$ a square (note that $2 \\cdot 5 - 1 = 3^2$, $2 \\cdot 13 - 1 = 5^2$, and $5 \\cdot 13 - 1 = 8^2$ already hold).',
        tag: 'l3.4-setup',
        chips: [{ text: '2d−1, 5d−1, 13d−1 all squares', tone: 'blue', tag: 'l3.4-setup' }],
      },
      {
        label: '2. Force d Odd Modulo 4 from 2d − 1 = x²',
        whyMove:
          'Use the simplest equation $2d - 1 = x^2$ modulo $4$ first: because $2d - 1$ is odd, $x^2 \\equiv 1 \\pmod{4}$ pins down the parity of $d$ immediately, which in turn forces both $y$ and $z$ to be even.',
        lines: [
          {
            math: '2d - 1 \\text{ odd} \\implies x \\text{ odd} \\implies x^2 \\equiv 1 \\pmod{4}',
            reason: 'Every odd integer squares to $1 \\pmod{4}$, pinning down $2d - 1 \\pmod{4}$.',
          },
          {
            math: '2d = x^2 + 1 \\equiv 1 + 1 = 2 \\pmod{4} \\implies d \\equiv 1 \\pmod{2}',
            reason: 'Divide $2d \\equiv 2 \\pmod{4}$ by $2$ to deduce that $d$ must be odd.',
          },
          {
            math: 'd \\text{ odd} \\implies 5d - 1,\\; 13d - 1 \\text{ both even} \\implies 2 \\mid y,\\; 2 \\mid z \\implies \\frac{y}{2},\\; \\frac{z}{2} \\in \\mathbb{Z}_{>0}',
            reason: 'An even square has an even root, ensuring both $y/2$ and $z/2$ are positive integers.',
            highlight: true,
          },
        ],
        math: [
          '2d - 1 \\text{ odd} \\implies x \\text{ odd} \\implies x^2 \\equiv 1 \\pmod{4}',
          '2d = x^2 + 1 \\equiv 2 \\pmod{4} \\implies d \\text{ is odd}',
        ],
        note: 'Because $d$ is odd, both $5d - 1$ and $13d - 1$ are even, so $y$ and $z$ are even and $y/2, z/2 \\in \\mathbb{Z}_{>0}$.',
        isKeyManipulation: true,
        tag: 'l3.4-odd',
        chips: [{ text: 'd odd ⇒ y, z both even', tone: 'violet', tag: 'l3.4-odd' }],
      },
      {
        label: '3. Subtract 5d − 1 from 13d − 1 and Divide by 4',
        whyMove:
          'Notice that the coefficients $13$ and $5$ differ by $8 = 4 \\cdot 2$: subtracting $5d - 1 = y^2$ from $13d - 1 = z^2$ cancels the $-1$ and leaves $z^2 - y^2 = 8d$, so dividing by $4$ exposes the forbidden singly even difference of integer squares $(z/2)^2 - (y/2)^2 = 2d$.',
        lines: [
          {
            math: 'z^2 - y^2 = (13d - 1) - (5d - 1) = 8d',
            reason: 'Subtract the second square equation from the third to cancel the $-1$ constants.',
          },
          {
            math: '\\left(\\frac{z}{2}\\right)^2 - \\left(\\frac{y}{2}\\right)^2 = 2d, \\qquad d \\text{ odd} \\implies 2d \\equiv 2 \\pmod{4}',
            reason: 'Divide both sides by $4$ and apply the oddness of $d$ from Step 2 to evaluate the right-hand side modulo $4$.',
          },
          {
            math: '\\left(\\frac{z}{2}\\right)^2 - \\left(\\frac{y}{2}\\right)^2 \\equiv 2 \\pmod{4} \\implies \\bot \\text{ by Theorem 11.1(a)} \\implies \\exists\\, a, b \\in \\{2, 5, 13, d\\}:\\; ab - 1 \\text{ not a square}',
            reason: 'Theorem 11.1(a) forbids any difference of integer squares from being $2 \\pmod{4}$, completing the contradiction.',
            highlight: true,
          },
        ],
        math: [
          'z^2 - y^2 = (13d - 1) - (5d - 1) = 8d \\implies \\left(\\frac{z}{2}\\right)^2 - \\left(\\frac{y}{2}\\right)^2 = 2d',
          'd \\text{ odd} \\implies 2d \\equiv 2 \\pmod{4} \\implies \\text{contradiction by Theorem 11.1(a)}',
        ],
        note: 'By Theorem 11.1(a), no integers $z/2, y/2$ satisfy $(z/2)^2 - (y/2)^2 = 2d \\equiv 2 \\pmod{4}$. Therefore at least one pair $\\{a, b\\} \\subset \\{2, 5, 13, d\\}$ fails to make $ab - 1$ a perfect square.',
        isKeyManipulation: true,
        tag: 'l3.4-contra',
        chips: [{ text: '(z/2)² − (y/2)² = 2d ≡ 2 (mod 4) ⇒ ⊥', tone: 'red', tag: 'l3.4-contra' }],
      },
    ],
    takeaway:
      'In a system of linear-in-$d$ square conditions $ad - 1 = x^2$, look for two coefficients whose difference is $8$ ($13 - 5 = 8$): once parity makes both roots even, dividing their difference by $4$ exposes $(z/2)^2 - (y/2)^2 = 2d \\equiv 2 \\pmod{4}$.',
    pitfall:
      'Trying to eliminate $d$ from $2d - 1 = x^2$ and $5d - 1 = y^2$ leads to the generalized Pell equation $2y^2 - 5x^2 = 3$, which actually has infinitely many integer solutions and produces no contradiction by itself; the winning move is pairing $5d - 1$ with $13d - 1$ after using $2d - 1 = x^2$ solely to force $d$ odd.',
    relations: [
      { kind: 'requires', target: '11/thm-11.1' },
    ],
  },
];
