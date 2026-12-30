import type { ContentId } from '../contentIdentity';
import type { ConceptBoardSpec } from './types';

/**
 * Interactive whiteboard concept boards for all 12 non-LIVE theory items in Chapter 4.
 * Each board provides a tailored visual decomposition, an independent non-circular example
 * (distinct from `src/data/aids/ch04.ts`), a 2-column chalkboard proof (`lines` + `whyMove`),
 * and chronologically ordered post-proof reflections.
 */
export const CH04_CONCEPT_BOARDS: Partial<Record<ContentId, ConceptBoardSpec>> = {
  '4/def-4.1': {
    intuition: {
      kind: 'basic',
      text: 'Congruence modulo $m$ declares two integers equivalent whenever they differ by a multiple of $m$. That folds the infinite line $\\mathbb{Z}$ into $m$ residue classes $[0]_m, [1]_m, \\dots, [m - 1]_m$, turning divisibility $m \\mid (a - b)$ into simple equality of remainders.',
    },
    statementFlow: {
      label: 'Definition:',
      subtitle: 'for a modulus $m \\ge 1$ and integers $a, b$',
      rows: [
        {
          badge: 'Congruent',
          title: 'Shared Remainder',
          highlight: true,
          parts: [
            { type: 'pill', math: 'a \\equiv b \\pmod{m}', tone: 'green' },
            { type: 'connector', text: '⇔', tone: 'accent' },
            { type: 'pill', math: 'm \\mid (a - b)', tone: 'blue' },
            { type: 'connector', text: '⇔', tone: 'accent' },
            { type: 'pill', math: '\\exists\\, k \\in \\mathbb{Z}:\\; a = b + km', tone: 'gold' },
          ],
        },
        {
          badge: 'Incongruent',
          title: 'Distinct Classes',
          parts: [
            { type: 'pill', math: 'a \\not\\equiv b \\pmod{m}', tone: 'red' },
            { type: 'connector', text: '⇔', tone: 'accent' },
            { type: 'pill', math: 'm \\nmid (a - b)', tone: 'gold' },
          ],
        },
        {
          badge: 'Canonical',
          title: 'Least Nonnegative Residue',
          parts: [
            { type: 'pill', math: 'a = qm + r \\quad (0 \\le r \\le m - 1)', tone: 'blue' },
            { type: 'connector', text: 'gives unique', tone: 'accent' },
            { type: 'pill', math: 'a \\equiv r \\pmod{m}', tone: 'violet' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'How modulus $m = 5$ partitions all of $\\mathbb{Z}$ into $5$ disjoint classes',
      caption: 'Every integer sits in one row determined by its least nonnegative remainder $r \\in \\{0, 1, 2, 3, 4\\}$.',
      headers: ['Class $[r]_5$', 'Sample members (negative and positive)', 'Division form $5q + r$', 'Least nonnegative residue'],
      rows: [
        { cells: ['$[0]_5$', '$\\dots, -10, -5, 0, 5, 10, \\dots$', '$5q + 0$', '$r = 0$ (multiples of $5$)'] },
        { cells: ['$[1]_5$', '$\\dots, -9, -4, 1, 6, 11, \\dots$', '$5q + 1$', '$r = 1$'] },
        { cells: ['$[2]_5$', '$\\dots, -8, -3, 2, 7, 12, \\dots$', '$5q + 2$', '$r = 2$'] },
        { cells: ['$[3]_5$', '$\\dots, -7, -2, 3, 8, 13, \\dots$', '$5q + 3$', '$r = 3$'], highlight: true },
        { cells: ['$[4]_5$', '$\\dots, -6, -1, 4, 9, 14, \\dots$', '$5q + 4$', '$r = 4$ (notice $-1 \\equiv 4$)'] },
      ],
      footer: 'Two numbers in the same row always differ by a multiple of $5$; for negative inputs like $-7$, step upward by multiples of $5$ ($-7 + 10 = 3$) to land in $\\{0, 1, 2, 3, 4\\}$.',
    },
    example: {
      heading: 'Check congruence and least nonnegative residue on:',
      setupMath: 'a = -23, \\qquad b = 31, \\qquad m = 9',
      branches: [
        {
          pillMath: 'b - a = 31 - (-23) = 54 = 6 \\cdot 9',
          pillTone: 'blue',
          label: 'since $9 \\mid (b - a)$, the pair is congruent modulo $9$',
        },
        {
          pillMath: '-23 = (-3)\\cdot 9 + 4, \\qquad 31 = 3 \\cdot 9 + 4',
          pillTone: 'gold',
          label: 'both divide by $9$ with the same remainder $r = 4$',
        },
      ],
      conclusion: {
        connector: 'confirm',
        pillMath: '-23 \\equiv 31 \\equiv 4 \\pmod{9}',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'What is the least nonnegative residue $r \\in \\{0, 1, \\dots, 8\\}$ of $-47$ modulo $9$?',
        inputPrefix: '$r =$',
        acceptedAnswers: ['7'],
        correctFeedback: 'Correct: $-47 = (-6) \\cdot 9 + 7$ (equivalently $-47 + 54 = 7$), so $r = 7$ lies in $\\{0, \\dots, 8\\}$.',
        wrongFeedback: 'Add a multiple of $9$ to $-47$ until the result lands in $\\{0, 1, \\dots, 8\\}$ (check $-47 + 54$).',
        revealAnswer: 'Answer: $r = 7$. Writing $-47 = (-6)(9) + 7$ gives $0 \\le 7 \\le 8$ and $7 - (-47) = 54 = 6 \\cdot 9$.',
      },
    },
    proof: {
      eyebrow: 'Division Algorithm (Thm 1.3)',
      title: 'Remainder Characterization and Disjoint Partition of $\\mathbb{Z}$',
      tone: 'blue',
      steps: [
        {
          heading: '1. Show $a \\equiv b \\pmod{m}$ iff $a$ and $b$ leave the same remainder upon division by $m$',
          whyMove: 'Apply the Division Algorithm (Thm 1.3) to both $a$ and $b$, subtract the equations, and trap the difference of remainders strictly inside $(-m, m)$.',
          lines: [
            {
              math: 'a = q_1 m + r_1,\\; b = q_2 m + r_2 \\qquad (0 \\le r_1, r_2 \\le m - 1)',
              reason: 'Thm 1.3 writes $a$ and $b$ uniquely with remainders in $\\{0, 1, \\dots, m - 1\\}$.',
            },
            {
              math: 'a - b = (q_1 - q_2)m + (r_1 - r_2) \\implies m \\mid (a - b) \\iff m \\mid (r_1 - r_2)',
              reason: 'By Thm 1.5(g), subtracting the multiple $(q_1 - q_2)m$ does not change divisibility by $m$.',
            },
            {
              math: '-(m - 1) \\le r_1 - r_2 \\le m - 1 \\implies |r_1 - r_2| < m',
              reason: 'Both $r_1$ and $r_2$ lie in $[0, m - 1]$, so their difference cannot reach $\\pm m$.',
            },
            {
              math: 'm \\mid (r_1 - r_2) \\;\\land\\; |r_1 - r_2| < m \\iff r_1 - r_2 = 0 \\iff r_1 = r_2',
              reason: 'The only multiple of $m$ strictly between $-m$ and $m$ is $0$ (Thm 1.5(f)).',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Deduce the unique least nonnegative residue and partition $\\mathbb{Z} = \\bigsqcup_{r=0}^{m-1} [r]_m$',
          lines: [
            {
              math: 'a = qm + r \\; (0 \\le r \\le m - 1) \\implies a - r = qm \\implies a \\in [r]_m',
              reason: 'Every integer $a$ belongs to the residue class $[r]_m = r + m\\mathbb{Z}$ of its remainder $r$.',
            },
            {
              math: '0 \\le r_1 < r_2 \\le m - 1 \\implies 0 < r_2 - r_1 < m \\implies m \\nmid (r_2 - r_1) \\implies [r_1]_m \\cap [r_2]_m = \\varnothing',
              reason: 'If $x \\in [r_1]_m \\cap [r_2]_m$, then $r_1 \\equiv x \\equiv r_2 \\pmod{m}$ would force $r_1 = r_2$ by Step 1; hence the $m$ classes are pairwise disjoint.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-def41-neg-rem',
        label: 'Sign check:',
        prompt: 'Why is the least nonnegative residue of $-17$ modulo $6$ equal to $1$, rather than $-5$ or $5$?',
        answer: 'Division Algorithm (Thm 1.3) insists on $0 \\le r \\le 5$: $-17 = (-3)(6) + 1$, giving $r = 1$. Notice that $-17 - 1 = -18 = (-3)(6)$, whereas $-17 - 5 = -22$ is not divisible by $6$, and $-5$ fails $r \\ge 0$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: why does Definition 4.1 require $m \\ge 1$, and what happens at the boundary case $m = 1$?',
      answer: 'At $m = 1$, $1 \\mid (a - b)$ holds for all $a, b \\in \\mathbb{Z}$, so every integer is congruent to $0 \\pmod{1}$ and there is just one residue class $[0]_1 = \\mathbb{Z}$. Setting $m = 0$ would turn $0 \\mid (a - b)$ into ordinary equality $a = b$ with infinitely many classes and no Division Algorithm.',
    },
  },

  '4/thm-4.2': {
    intuition: {
      kind: 'key-tip',
      text: 'Once you replace integers by their remainders modulo $m$, addition, subtraction, multiplication, integer powers, and any polynomial with integer coefficients give the exact same residue whether you reduce before or after computing.',
    },
    statementFlow: {
      label: 'Three Laws:',
      subtitle: 'for $m \\ge 1$ and $a, b, c, d \\in \\mathbb{Z}$',
      rows: [
        {
          badge: '(1)',
          title: 'Equivalence Relation',
          parts: [
            { type: 'pill', math: 'a \\equiv a', tone: 'blue' },
            { type: 'connector', text: '·' },
            { type: 'pill', math: 'a \\equiv b \\Rightarrow b \\equiv a', tone: 'blue' },
            { type: 'connector', text: '·' },
            { type: 'pill', math: 'a \\equiv b,\\; b \\equiv c \\Rightarrow a \\equiv c \\pmod{m}', tone: 'blue' },
          ],
        },
        {
          badge: '(2)',
          title: 'Ring & Divisor Projection',
          parts: [
            { type: 'pill', math: 'a \\equiv b,\\; c \\equiv d \\pmod{m}', tone: 'gold' },
            { type: 'connector', text: 'imply', tone: 'accent' },
            { type: 'pill', math: 'a \\pm c \\equiv b \\pm d,\\; ac \\equiv bd,\\; a^k \\equiv b^k \\pmod{m} \\; (k \\ge 0)', tone: 'green' },
            { type: 'connector', text: '&' },
            { type: 'pill', math: 's \\mid m \\; (s \\ge 1) \\Rightarrow a \\equiv b \\pmod{s}', tone: 'violet' },
          ],
        },
        {
          badge: '(3)',
          title: 'Polynomial Invariance',
          highlight: true,
          parts: [
            { type: 'pill', math: 'P \\in \\mathbb{Z}[X],\\; a \\equiv b \\pmod{m}', tone: 'blue' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: 'P(a) \\equiv P(b) \\pmod{m}', tone: 'green' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'property-grid',
      heading: 'Four immediate applications of Theorem 4.2',
      cards: [
        {
          math: '(a - b) \\mid \\bigl(P(a) - P(b)\\bigr)',
          label: 'Take $m = |a - b|$ ($a \\neq b$) in (3): for $P(X) = X^3 + 2X$, $10 - 3 = 7$ divides $1020 - 33 = 987 = 7 \\cdot 141$.',
          tone: 'blue',
        },
        {
          math: '10 \\equiv 1 \\pmod{9} \\implies P(10) \\equiv P(1) \\pmod{9}',
          label: 'Writing an integer in base $10$ as $P(10)$ proves the digit-sum divisibility test for $9$ (and $3$) in one line.',
          tone: 'green',
        },
        {
          math: '10 \\equiv -1 \\pmod{11} \\implies P(10) \\equiv P(-1) \\pmod{11}',
          label: 'Replacing $10$ by $-1$ in $P(10) = \\sum d_j 10^j$ yields the alternating digit-sum test modulo $11$.',
          tone: 'gold',
        },
        {
          math: 'a \\equiv b \\pmod{24} \\implies a \\equiv b \\pmod{8}',
          label: 'Congruences project downward to divisors, but not upward: $11 \\equiv 3 \\pmod{8}$, yet $11 \\not\\equiv 3 \\pmod{24}$.',
          tone: 'red',
        },
      ],
    },
    example: {
      heading: 'Reduce before evaluating a cubic polynomial:',
      setupMath: 'P(X) = X^3 - 4X + 5 \\quad \\text{at } a = 2027 \\pmod{7}',
      branches: [
        {
          pillMath: '2027 = 7(289) + 4 \\implies 2027 \\equiv 4 \\equiv -3 \\pmod{7}',
          pillTone: 'blue',
          label: 'replace $2027$ by the tiny representative $-3$ first',
        },
        {
          pillMath: 'P(-3) = (-3)^3 - 4(-3) + 5 = -27 + 12 + 5 = -10 \\equiv 4 \\pmod{7}',
          pillTone: 'gold',
          label: 'cross-check with $4$: $P(4) = 64 - 16 + 5 = 53 = 7(7) + 4$',
        },
      ],
      conclusion: {
        connector: 'give',
        pillMath: 'P(2027) \\equiv 4 \\pmod{7}',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'Let $P(X) = X^3 + 2X + 4$. Using $46 \\equiv 2 \\pmod{11}$, what is the least nonnegative residue of $P(46)$ modulo $11$?',
        inputPrefix: '$r =$',
        acceptedAnswers: ['5'],
        correctFeedback: 'Correct: by Thm 4.2(3), $P(46) \\equiv P(2) = 8 + 4 + 4 = 16 \\equiv 5 \\pmod{11}$.',
        wrongFeedback: 'Compute $P(2) = 2^3 + 2(2) + 4$ and take its remainder upon division by $11$.',
        revealAnswer: 'Answer: $5$. Since $46 = 4(11) + 2$, Thm 4.2(3) gives $P(46) \\equiv P(2) = 8 + 4 + 4 = 16 \\equiv 5 \\pmod{11}$.',
      },
    },
    proof: {
      eyebrow: 'Divisibility Algebra + Induction',
      title: 'Proof of Equivalence, Ring Laws, and Polynomial Invariance',
      tone: 'green',
      steps: [
        {
          heading: '1. Equivalence relation axioms from Definition 4.1 and Theorem 1.5',
          whyMove: 'Unpack every congruence into $m \\mid (\\text{difference})$ so all three equivalence axioms reduce to one-line divisibility facts.',
          lines: [
            {
              math: 'a - a = 0 = 0 \\cdot m \\implies m \\mid (a - a) \\implies a \\equiv a \\pmod{m}',
              reason: 'Reflexivity holds because $0 = 0 \\cdot m$, so $m \\mid 0$ directly by the definition of divisibility.',
            },
            {
              math: 'm \\mid (a - b) \\implies m \\mid -(a - b) = b - a \\implies b \\equiv a \\pmod{m}',
              reason: 'Symmetry holds because multiplying by $-1$ preserves divisibility by $m$ (Thm 1.5(g)).',
            },
            {
              math: 'm \\mid (a - b) \\;\\land\\; m \\mid (b - c) \\xrightarrow{\\text{Thm 1.5(g)}} m \\mid \\bigl((a - b) + (b - c)\\bigr) = a - c',
              reason: 'Adding the two differences cancels $b$ and yields $a \\equiv c \\pmod{m}$ (transitivity).',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Sums, products, integer powers, and divisor projection',
          whyMove: 'Rewrite every difference directly as a linear combination of $(a - b)$ and $(c - d)$ so Theorem 1.5(g) applies without extra quotient letters.',
          lines: [
            {
              math: '(a \\pm c) - (b \\pm d) = (a - b) \\pm (c - d) \\xrightarrow{\\text{Thm 1.5(g)}} m \\mid \\bigl((a \\pm c) - (b \\pm d)\\bigr)',
              reason: 'Both $(a - b)$ and $(c - d)$ are multiples of $m$, so their sum and difference are multiples of $m$.',
            },
            {
              math: 'ac - bd = a(c - d) + d(a - b) \\xrightarrow{\\text{Thm 1.5(g)}} m \\mid (ac - bd) \\implies ac \\equiv bd \\pmod{m}',
              reason: 'Adding and subtracting $ad$ writes $ac - bd$ as a combination of $(c - d)$ and $(a - b)$ (setting $c = d = t$ gives $ta \\equiv tb \\pmod{m}$).',
              highlight: true,
            },
            {
              math: 'k = 0:\\; a^0 = 1 = b^0; \\qquad a^k \\equiv b^k \\;\\land\\; a \\equiv b \\implies a^{k+1} \\equiv b^{k+1} \\pmod{m}',
              reason: 'Induction on $k \\ge 0$ (with $0^0 := 1$ as in $\\mathbb{Z}[X]$) multiplies the induction hypothesis by $a \\equiv b \\pmod{m}$.',
            },
            {
              math: 's \\mid m \\;\\land\\; m \\mid (a - b) \\xrightarrow{\\text{Thm 1.5(d)}} s \\mid (a - b) \\implies a \\equiv b \\pmod{s}',
              reason: 'Transitivity of divisibility projects any congruence down to any positive divisor $s \\mid m$.',
            },
          ],
        },
        {
          heading: '3. Polynomial congruence invariance for $P(X) = c_0 + c_1 X + \\dots + c_n X^n \\in \\mathbb{Z}[X]$',
          whyMove: 'Assemble $P(a)$ from powers of $a$, integer scalings by each coefficient $c_0, c_1, \\dots, c_n$, and finite sums using Step 2 at every operation.',
          lines: [
            {
              math: 'a \\equiv b \\pmod{m} \\implies a^j \\equiv b^j \\pmod{m} \\implies c_j a^j \\equiv c_j b^j \\pmod{m} \\quad (0 \\le j \\le n)',
              reason: 'Step 2 preserves every nonnegative power $j$ and multiplication by each integer coefficient $c_j$.',
            },
            {
              math: 'P(a) = c_0 + c_1 a + \\dots + c_n a^n \\equiv c_0 + c_1 b + \\dots + c_n b^n = P(b) \\pmod{m}',
              reason: 'Applying addition compatibility across the $n + 1$ terms completes the proof.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm42-int-coeff',
        label: 'Hypothesis check:',
        prompt: 'Why must $P(X)$ have integer coefficients in $\\mathbb{Z}[X]$, even if $P(x)$ takes integer values for every $x \\in \\mathbb{Z}$?',
        answer: 'Consider $P(X) = \\frac{1}{2} X^2 + \\frac{1}{2} X = \\frac{X(X+1)}{2}$. Although $P(x) \\in \\mathbb{Z}$ for every integer $x$, we have $1 \\equiv 3 \\pmod{2}$ while $P(1) = 1$ and $P(3) = 6$, so $P(1) \\not\\equiv P(3) \\pmod{2}$. The denominator $2$ cancels a factor of the modulus $m = 2$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: why does $a \\equiv b \\pmod{m}$ imply $a^k \\equiv b^k \\pmod{m}$, yet $u \\equiv v \\pmod{m}$ does not imply $a^u \\equiv a^v \\pmod{m}$?',
      answer: 'Raising a base to a fixed exponent $k$ is repeated multiplication (which Step 2 preserves), whereas varying the exponent changes how many times you multiply. For example, $1 \\equiv 4 \\pmod{3}$, yet $2^1 = 2$ while $2^4 = 16 \\equiv 1 \\not\\equiv 2 \\pmod{3}$.',
    },
  },

  '4/thm-4.3': {
    intuition: {
      kind: 'key-tip',
      text: 'Canceling a common factor $c$ from $ca \\equiv cb \\pmod{m}$ keeps the modulus $m$ unchanged only when $\\gcd(c, m) = 1$. Whenever $c$ and $m$ share $d = \\gcd(c, m)$, the factor $c$ supplies $d$ toward divisibility by $m$, so $a - b$ is only forced to be divisible by $m/d$.',
    },
    statementFlow: {
      label: 'Cancellation Law:',
      subtitle: 'for $m \\ge 1$, $a, b, c \\in \\mathbb{Z}$, and $d = \\gcd(c, m)$',
      rows: [
        {
          badge: 'General',
          title: 'Exact Modulus Drop',
          highlight: true,
          parts: [
            { type: 'pill', math: 'ca \\equiv cb \\pmod{m}', tone: 'blue' },
            { type: 'connector', text: '⇔', tone: 'accent' },
            { type: 'pill', math: 'a \\equiv b \\pmod{\\dfrac{m}{\\gcd(c, m)}}', tone: 'green' },
          ],
        },
        {
          badge: 'Coprime',
          title: 'Free Cancellation',
          parts: [
            { type: 'pill', math: '\\gcd(c, m) = 1', tone: 'gold' },
            { type: 'connector', text: '&' },
            { type: 'pill', math: 'ca \\equiv cb \\pmod{m}', tone: 'blue' },
            { type: 'connector', text: '⇔', tone: 'accent' },
            { type: 'pill', math: 'a \\equiv b \\pmod{m}', tone: 'green' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'factor-overlap',
      heading: 'How much of modulus $m = 12$ survives when canceling $c = 4$, $c = 6$, or $c = 5$?',
      caption: 'Any divisor shared between $c$ and $12$ is absorbed by $c$ instead of constraining $a - b$.',
      rows: [
        {
          label: 'Cancel $c = 4$:',
          items: [
            { math: '4a \\equiv 4b \\pmod{12}', tone: 'blue' },
            { math: 'd = \\gcd(4, 12) = 4', tone: 'red', highlight: true },
            { math: 'a \\equiv b \\pmod{3}', tone: 'gold', highlight: true },
          ],
          note: 'Witness: $4(1) \\equiv 4(4) \\pmod{12}$, yet $1 \\not\\equiv 4 \\pmod{12}$.',
        },
        {
          label: 'Cancel $c = 6$:',
          items: [
            { math: '6a \\equiv 6b \\pmod{12}', tone: 'blue' },
            { math: 'd = \\gcd(6, 12) = 6', tone: 'red', highlight: true },
            { math: 'a \\equiv b \\pmod{2}', tone: 'gold', highlight: true },
          ],
          note: '$6$ supplies half of $12$, leaving only $2 \\mid (a - b)$.',
        },
        {
          label: 'Cancel $c = 5$:',
          items: [
            { math: '5a \\equiv 5b \\pmod{12}', tone: 'blue' },
            { math: 'd = \\gcd(5, 12) = 1', tone: 'green', highlight: true },
            { math: 'a \\equiv b \\pmod{12}', tone: 'green', highlight: true },
          ],
          note: 'No shared factor, so the full modulus $12$ survives.',
        },
      ],
      takeawayMath: 'm \\mid c(a - b) \\iff \\frac{m}{d} \\Bigm| \\frac{c}{d}(a - b) \\xrightarrow{\\gcd(c/d,\\; m/d) = 1} \\frac{m}{d} \\Bigm| (a - b)',
      takeawayNote: 'Dividing out $d = \\gcd(c, m)$ isolates the exact portion $m/d$ that has zero overlap with $c/d$, letting Euclid’s Lemma (Thm 1.8(d)) finish the cancellation.',
    },
    example: {
      heading: 'Cancel a shared factor cleanly on:',
      setupMath: '14x \\equiv 14 \\cdot 5 \\pmod{21}',
      branches: [
        {
          pillMath: 'd = \\gcd(14, 21) = 7 \\implies \\frac{21}{7} = 3',
          pillTone: 'blue',
          label: 'shrink the modulus from $21$ down to $3$',
        },
        {
          pillMath: 'x \\equiv 5 \\equiv 2 \\pmod{3}',
          pillTone: 'gold',
          label: 'recovers all $7$ classes $2, 5, 8, 11, 14, 17, 20 \\pmod{21}$',
        },
      ],
      conclusion: {
        connector: 'confirm',
        pillMath: '14x \\equiv 70 \\pmod{21} \\iff x \\equiv 2 \\pmod{3}',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'When canceling $c = 12$ from $12a \\equiv 12b \\pmod{20}$, what reduced modulus $m\'$ gives the equivalent congruence $a \\equiv b \\pmod{m\'}$?',
        inputPrefix: '$m\' =$',
        acceptedAnswers: ['5'],
        correctFeedback: 'Correct: $d = \\gcd(12, 20) = 4$, so dividing the modulus by $4$ gives $m\' = 20 / 4 = 5$.',
        wrongFeedback: 'Compute $d = \\gcd(12, 20)$ first, then divide the original modulus $20$ by $d$.',
        revealAnswer: 'Answer: $m\' = 5$. Since $d = \\gcd(12, 20) = 4$, Theorem 4.3 gives $12a \\equiv 12b \\pmod{20} \\iff a \\equiv b \\pmod{20/4}$, i.e., modulo $5$.',
      },
    },
    proof: {
      eyebrow: 'GCD Reduction + Euclid’s Lemma (Thm 1.8)',
      title: 'Proof of the Modular Cancellation Law',
      tone: 'gold',
      steps: [
        {
          heading: '1. Unpack into integer divisibility and strip $d = \\gcd(c, m)$',
          whyMove: 'Move back into $\\mathbb{Z}$ via Def 4.1 so we can divide out $d = \\gcd(c, m)$ and make the remaining factors coprime.',
          lines: [
            {
              math: 'ca \\equiv cb \\pmod{m} \\iff m \\mid c(a - b)',
              reason: 'Definition 4.1 converts the congruence directly into an integer divisibility.',
            },
            {
              math: 'd := \\gcd(c, m) \\ge 1 \\implies \\left(m \\mid c(a - b) \\iff \\frac{m}{d} \\Bigm| \\frac{c}{d}(a - b)\\right)',
              reason: 'Since $c(a - b) = qm \\iff \\frac{c}{d}(a - b) = q\\frac{m}{d}$ in $\\mathbb{Z}$, dividing both sides by $d \\ge 1$ is an exact equivalence.',
            },
            {
              math: '\\gcd\\!\\left(\\frac{c}{d},\\; \\frac{m}{d}\\right) = 1',
              reason: 'Stripping the greatest common divisor leaves coprime quotients by Thm 1.8(b).',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Cancel $c/d$ via Euclid’s Lemma and check the converse',
          whyMove: 'With coprimality in hand, Euclid’s Lemma (Thm 1.8(d)) drops $c/d$ in the forward direction, while multiplying back by $c$ gives the converse.',
          lines: [
            {
              math: '\\frac{m}{d} \\Bigm| \\frac{c}{d}(a - b) \\;\\land\\; \\gcd\\!\\left(\\frac{c}{d},\\; \\frac{m}{d}\\right) = 1 \\xrightarrow{\\text{Thm 1.8(d)}} \\frac{m}{d} \\Bigm| (a - b)',
              reason: 'Euclid’s Lemma forces $m/d$ to divide $a - b$, meaning $a \\equiv b \\pmod{m/d}$.',
              highlight: true,
            },
            {
              math: '\\frac{m}{d} \\Bigm| (a - b) \\implies \\left(d \\cdot \\frac{m}{d}\\right) \\Bigm| \\left(c \\cdot (a - b)\\right) \\implies m \\mid c(a - b)',
              reason: 'Conversely, multiplying $d \\mid c$ and $(m/d) \\mid (a - b)$ by Thm 1.5(c) restores $m \\mid c(a - b)$, i.e., $ca \\equiv cb \\pmod{m}$.',
            },
            {
              math: '\\gcd(c, m) = 1 \\implies d = 1 \\implies \\frac{m}{d} = m',
              reason: 'When $c$ and $m$ are coprime, the modulus stays $m$ unchanged.',
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm43-zero',
        label: 'Edge case $c = 0$:',
        prompt: 'Does Theorem 4.3 still hold if $c = 0$?',
        answer: 'Yes. Since $m \\ge 1$, we have $d = \\gcd(0, m) = m$, so $m/d = 1$. Both sides of the equivalence ($0 \\cdot a \\equiv 0 \\cdot b \\pmod{m}$ and $a \\equiv b \\pmod{1}$) hold for all integers $a$ and $b$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: if you know $3a \\equiv 3b \\pmod{12}$, you get $a \\equiv b \\pmod{4}$. Does that tell you whether $a \\equiv b \\pmod{6}$ holds?',
      answer: 'No. Because $6 \\nmid 4$ (and $4 \\nmid 6$), knowing $a \\equiv b \\pmod{4}$ gives parity ($a \\equiv b \\pmod{2}$) but says nothing about $a - b \\pmod{3}$. For instance, $a = 1, b = 5$ satisfy $3(1) \\equiv 3(5) \\pmod{12}$ yet $1 \\not\\equiv 5 \\pmod{6}$.',
    },
  },

  '4/def-4.4': {
    intuition: {
      kind: 'basic',
      text: 'You do not have to work with $\\{0, 1, \\dots, m - 1\\}$: any list of $m$ integers hitting every residue class modulo $m$ once is a complete residue system (CRS), and filtering to the $\\varphi(m)$ classes coprime to $m$ produces a reduced residue system (RRS) matching the invertible classes modulo $m$.',
    },
    statementFlow: {
      label: 'Two Systems:',
      subtitle: 'for a modulus $m \\ge 1$',
      rows: [
        {
          badge: 'CRS',
          title: 'All $m$ Classes',
          highlight: true,
          parts: [
            { type: 'pill', math: '|S| = m', tone: 'blue' },
            { type: 'connector', text: '&' },
            { type: 'pill', math: 'r_i \\not\\equiv r_j \\pmod{m} \\; (i \\neq j)', tone: 'gold' },
            { type: 'connector', text: '⇔', tone: 'accent' },
            { type: 'pill', math: '\\text{one pick per class of } \\mathbb{Z}/m\\mathbb{Z}', tone: 'green' },
          ],
        },
        {
          badge: 'RRS',
          title: 'Only Units ($\\varphi(m)$)',
          parts: [
            { type: 'pill', math: '|R| = \\varphi(m)', tone: 'violet' },
            { type: 'connector', text: '&' },
            { type: 'pill', math: '\\gcd(u_i, m) = 1,\\; u_i \\not\\equiv u_j \\pmod{m}', tone: 'gold' },
            { type: 'connector', text: '⇔', tone: 'accent' },
            { type: 'pill', math: '\\text{one pick per unit in } (\\mathbb{Z}/m\\mathbb{Z})^\\times', tone: 'green' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Canonical CRS, least-absolute CRS, and canonical RRS across four moduli',
      caption: 'Balanced representatives sit near $0$ to keep powers tiny, while the RRS isolates classes coprime to $m$.',
      headers: ['Modulus $m$', 'Least-absolute CRS', 'Canonical RRS', '$\\varphi(m)$'],
      rows: [
        { cells: ['$5$', '$\\{-2, -1, 0, 1, 2\\}$', '$\\{1, 2, 3, 4\\}$', '$4$'] },
        { cells: ['$8$', '$\\{-3, -2, -1, 0, 1, 2, 3, 4\\}$', '$\\{1, 3, 5, 7\\}$', '$4$'] },
        { cells: ['$9$', '$\\{-4, -3, -2, -1, 0, 1, 2, 3, 4\\}$', '$\\{1, 2, 4, 5, 7, 8\\}$', '$6$'] },
        { cells: ['$15$', '$\\{-7, -6, \\dots, 0, \\dots, 6, 7\\}$', '$\\{1, 2, 4, 7, 8, 11, 13, 14\\}$', '$8$'], highlight: true },
      ],
      footer: 'Whenever $p$ is prime, every nonzero class $\\{1, 2, \\dots, p - 1\\}$ is coprime to $p$, so $\\varphi(p) = p - 1$.',
    },
    example: {
      heading: 'Test a nonstandard set for CRS and extract its RRS:',
      setupMath: 'S = \\{-5,\\; 2,\\; 9,\\; 16,\\; 23,\\; 30\\} \\qquad (m = 6)',
      branches: [
        {
          pillMath: 'S \\text{ reduces mod } 6 \\text{ to } \\{1, 2, 3, 4, 5, 0\\}',
          pillTone: 'blue',
          label: 'six pairwise incongruent residues form a valid CRS modulo $6$',
        },
        {
          pillMath: '\\{r \\in S : \\gcd(r, 6) = 1\\} = \\{-5, 23\\}',
          pillTone: 'gold',
          label: 'reduces to $\\{1, 5\\}$, forming an RRS of size $\\varphi(6) = 2$',
        },
      ],
      conclusion: {
        connector: 'confirm',
        pillMath: 'S \\text{ is a CRS mod } 6, \\qquad \\{-5, 23\\} \\text{ is an RRS mod } 6',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'How many integers belong to a reduced residue system modulo $m = 18$, i.e. what is $\\varphi(18)$?',
        inputPrefix: '$\\varphi(18) =$',
        acceptedAnswers: ['6'],
        correctFeedback: 'Correct: the integers in $\\{1, \\dots, 18\\}$ coprime to $18 = 2 \\cdot 3^2$ are $\\{1, 5, 7, 11, 13, 17\\}$, so $\\varphi(18) = 6$.',
        wrongFeedback: 'List the integers from $1$ to $18$ that are divisible by neither $2$ nor $3$.',
        revealAnswer: 'Answer: $\\varphi(18) = 6$, coming from the canonical RRS $\\{1, 5, 7, 11, 13, 17\\}$.',
      },
    },
    proof: {
      eyebrow: 'Finite Injection + GCD Class Invariance',
      title: 'Why Pairwise Incongruence Suffices for CRS and RRS',
      tone: 'violet',
      steps: [
        {
          heading: '1. Any $m$ pairwise incongruent integers cover every class of $\\mathbb{Z}/m\\mathbb{Z}$',
          whyMove: 'Replace each element of $S$ by its least nonnegative residue in $\\{0, \\dots, m - 1\\}$ and invoke finite pigeonhole.',
          lines: [
            {
              math: 'r \\in S \\longmapsto (r \\bmod m) \\in \\{0, 1, \\dots, m - 1\\}',
              reason: 'Each element $r \\in S$ has a unique least nonnegative residue modulo $m$ by Def 4.1 (and Thm 1.3).',
            },
            {
              math: 'r, r\' \\in S,\\; r \\neq r\' \\implies r \\not\\equiv r\' \\pmod{m} \\implies (r \\bmod m) \\neq (r\' \\bmod m)',
              reason: 'Pairwise incongruent integers have distinct remainders modulo $m$, so the map is injective.',
            },
            {
              math: '|S| = m = |\\{0, 1, \\dots, m - 1\\}| \\implies \\{r \\bmod m : r \\in S\\} = \\{0, 1, \\dots, m - 1\\}',
              reason: 'An injective map between two finite sets of equal size $m$ hits every residue class once.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Coprimality to $m$ depends only on the residue class modulo $m$',
          whyMove: 'Check that shifting by a multiple of $m$ never changes $\\gcd(u, m)$, so any RRS has size $\\varphi(m)$ and covers every coprime class.',
          lines: [
            {
              math: 'u \\equiv u\' \\pmod{m} \\implies m \\mid (u - u\') \\implies \\gcd(u, m) = \\gcd(u\', m)',
              reason: 'Any common divisor of $u$ and $m$ divides $u\'$, and conversely, so coprimality depends only on the class mod $m$.',
              highlight: true,
            },
            {
              math: 'R_0 := \\{1 \\le k \\le m : \\gcd(k, m) = 1\\}, \\qquad |R_0| = \\varphi(m)',
              reason: 'Every integer coprime to $m$ is congruent modulo $m$ to a unique element of the canonical RRS $R_0$.',
            },
            {
              math: '|R| = \\varphi(m),\\; \\gcd(u, m) = 1,\\; u \\not\\equiv u\' \\pmod{m} \\; (u \\neq u\') \\implies R \\text{ bijects onto } R_0 \\text{ mod } m',
              reason: 'Injectivity between finite sets of equal size $\\varphi(m)$ ensures $R$ covers every coprime class once.',
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-def44-even-sym',
        label: 'Even vs. odd modulus:',
        prompt: 'Why can an even modulus $m = 2k$ not use the symmetric set $\\{-k, \\dots, -1, 0, 1, \\dots, k\\}$ as a CRS?',
        answer: 'That set has $2k + 1 = m + 1$ elements because $-k \\equiv k \\pmod{2k}$ represent the exact same residue class ($k - (-k) = 2k$). To form a CRS modulo $2k$, drop either $-k$ or $+k$, leaving $\\{-k + 1, \\dots, 0, \\dots, k\\}$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: for the degenerate modulus $m = 1$, what are the canonical CRS and RRS, and what value does that force for $\\varphi(1)$?',
      answer: 'The canonical CRS is $\\{0\\}$ (size $1$). Since $\\gcd(1, 1) = 1$, the set $\\{1 \\le k \\le 1 : \\gcd(k, 1) = 1\\}$ is $\\{1\\}$, giving $\\varphi(1) = 1$. Every integer is congruent to $1$ modulo $1$ and coprime to $1$.',
    },
  },

  '4/lem-4.6': {
    intuition: {
      kind: 'key-tip',
      text: 'Eliminating one variable from a $2 \\times 2$ linear congruence system multiplies by integer coefficients and produces $\\Delta x \\equiv dr - bs$ and $\\Delta y \\equiv as - cr \\pmod{m}$, where $\\Delta = ad - bc$. Whenever $\\gcd(\\Delta, m) = 1$, Theorem 4.5 supplies $\\Delta^{-1} \\pmod{m}$ to read off the unique solution $(x, y) \\pmod{m}$.',
    },
    statementFlow: {
      label: 'Modular Cramer’s Rule:',
      subtitle: 'for $ax + by \\equiv r$ and $cx + dy \\equiv s \\pmod{m}$',
      rows: [
        {
          badge: 'Condition',
          title: 'Invertible Determinant',
          parts: [
            { type: 'pill', math: '\\Delta := ad - bc', tone: 'blue' },
            { type: 'connector', text: 'with' },
            { type: 'pill', math: '\\gcd(\\Delta, m) = 1', tone: 'gold' },
          ],
        },
        {
          badge: 'Solution',
          title: 'Unique Pair mod $m$',
          highlight: true,
          parts: [
            { type: 'pill', math: 'x \\equiv \\Delta^{-1}(dr - bs) \\pmod{m}', tone: 'green' },
            { type: 'connector', text: '&' },
            { type: 'pill', math: 'y \\equiv \\Delta^{-1}(as - cr) \\pmod{m}', tone: 'green' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'How $\\gcd(\\Delta, 10)$ controls $2 \\times 2$ systems modulo $m = 10$',
      caption: 'Notice the third row: $\\Delta = 2 \\not\\equiv 0 \\pmod{10}$, yet $\\gcd(2, 10) = 2 > 1$ breaks uniqueness.',
      headers: ['System mod $10$', 'Determinant $\\Delta$', '$\\gcd(\\Delta, 10)$', 'Solution set mod $10$'],
      rows: [
        {
          cells: ['$3x + 2y \\equiv 1,\\; 2x + 5y \\equiv 4$', '$15 - 4 = 11 \\equiv 1$', '$1$', 'Unique: $(x, y) \\equiv (7, 0)$'],
          highlight: true,
        },
        {
          cells: ['$2x + 4y \\equiv 1,\\; x + 2y \\equiv 3$', '$4 - 4 = 0$', '$10$', 'None ($2x + 4y$ is even, cannot equal $1$)'],
        },
        {
          cells: ['$2x + 2y \\equiv 2,\\; x + 2y \\equiv 3$', '$4 - 2 = 2$', '$2$', 'Two solutions: $(9, 2)$ and $(9, 7)$'],
        },
      ],
      footer: 'Over a composite modulus, checking $\\Delta \\not\\equiv 0 \\pmod{m}$ is not enough: you need $\\gcd(\\Delta, m) = 1$ to guarantee a unique solution.',
    },
    example: {
      heading: 'Solve a $2 \\times 2$ system modulo $9$ by modular Cramer’s rule:',
      setupMath: '4x + 3y \\equiv 2 \\pmod{9}, \\qquad 5x + 2y \\equiv 6 \\pmod{9}',
      branches: [
        {
          pillMath: '\\Delta = 4(2) - 3(5) = -7 \\equiv 2 \\pmod{9}',
          pillTone: 'blue',
          label: '$\\gcd(2, 9) = 1$ with inverse $\\Delta^{-1} = 2^{-1} \\equiv 5 \\pmod{9}$',
        },
        {
          pillMath: 'x \\equiv 5(2\\cdot 2 - 3\\cdot 6) = -70 \\equiv 2, \\quad y \\equiv 5(4\\cdot 6 - 5\\cdot 2) = 70 \\equiv 7',
          pillTone: 'gold',
          label: 'verify: $4(2) + 3(7) = 29 \\equiv 2$ and $5(2) + 2(7) = 24 \\equiv 6 \\pmod{9}$',
        },
      ],
      conclusion: {
        connector: 'give',
        pillMath: '(x, y) \\equiv (2, 7) \\pmod{9}',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'Solve the system $3x + 2y \\equiv 5 \\pmod{11}$ and $4x + 3y \\equiv 6 \\pmod{11}$ (note $\\Delta = 3\\cdot 3 - 2\\cdot 4 = 1$). Enter the least nonnegative residue of $x$ modulo $11$:',
        inputPrefix: '$x =$',
        acceptedAnswers: ['3'],
        correctFeedback: 'Correct: $\\Delta = 1$ gives $x \\equiv 3(5) - 2(6) = 3 \\pmod{11}$ and $y \\equiv 3(6) - 4(5) = -2 \\equiv 9 \\pmod{11}$ ($3\\cdot 3 + 2\\cdot 9 = 27 \\equiv 5$).',
        wrongFeedback: 'Since $\\Delta = 1$, use $x \\equiv dr - bs = 3(5) - 2(6) \\pmod{11}$.',
        revealAnswer: 'Answer: $x = 3$. With $\\Delta = 9 - 8 = 1$, Lemma 4.6 gives $x \\equiv 3(5) - 2(6) = 3 \\pmod{11}$ and $y \\equiv 3(6) - 4(5) = -2 \\equiv 9 \\pmod{11}$.',
      },
    },
    proof: {
      eyebrow: 'Adjugate Elimination + Thm 4.5',
      title: 'Proof of Two-Variable Linear Congruence Systems',
      tone: 'blue',
      steps: [
        {
          heading: '1. Eliminate $y$ and $x$ using integer linear combinations',
          whyMove: 'Because $a, b, c,$ and $d$ need not be invertible modulo $m$, take integer linear combinations that cancel one variable and isolate $\\Delta = ad - bc$.',
          lines: [
            {
              math: 'd(ax + by) - b(cx + dy) \\equiv dr - bs \\implies (ad - bc)x \\equiv dr - bs \\pmod{m}',
              reason: 'The $y$-terms $bdy - bdy$ cancel identically in $\\mathbb{Z}$, leaving $\\Delta x \\equiv dr - bs \\pmod{m}$.',
            },
            {
              math: 'a(cx + dy) - c(ax + by) \\equiv as - cr \\implies (ad - bc)y \\equiv as - cr \\pmod{m}',
              reason: 'The $x$-terms $acx - acx$ cancel identically, leaving $\\Delta y \\equiv as - cr \\pmod{m}$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Invert $\\Delta$ modulo $m$ via Theorem 4.5 (necessity and uniqueness)',
          whyMove: 'Because $\\gcd(\\Delta, m) = 1$, multiplying by $\\Delta^{-1}$ pins down the only possible residue classes for $x$ and $y$.',
          lines: [
            {
              math: '\\gcd(\\Delta, m) = 1 \\xrightarrow{\\text{Thm 4.5}} \\exists!\\, \\Delta^{-1} \\pmod{m}:\\; \\Delta \\Delta^{-1} \\equiv 1 \\pmod{m}',
              reason: 'Theorem 4.5 guarantees a unique modular inverse for any integer coprime to $m$.',
            },
            {
              math: 'x \\equiv \\Delta^{-1}(dr - bs) \\pmod{m}, \\qquad y \\equiv \\Delta^{-1}(as - cr) \\pmod{m}',
              reason: 'Multiplying Step 1 by $\\Delta^{-1}$ proves every solution must equal this pair modulo $m$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Verify sufficiency by back-substitution into both congruences',
          lines: [
            {
              math: 'ax + by \\equiv \\Delta^{-1}\\bigl(a(dr - bs) + b(as - cr)\\bigr) = \\Delta^{-1}(ad - bc)r = \\Delta^{-1}\\Delta r \\equiv r \\pmod{m}',
              reason: 'The $abs$ and $-abs$ terms cancel, leaving $\\Delta^{-1}\\Delta r \\equiv r \\pmod{m}$.',
            },
            {
              math: 'cx + dy \\equiv \\Delta^{-1}\\bigl(c(dr - bs) + d(as - cr)\\bigr) = \\Delta^{-1}(ad - bc)s = \\Delta^{-1}\\Delta s \\equiv s \\pmod{m}',
              reason: 'The $cdr$ and $-cdr$ terms cancel likewise, confirming the pair solves both congruences.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-lem46-backsub',
        label: 'Logic check:',
        prompt: 'Why was Step 3 (back-substitution) required after Steps 1 and 2 already derived formulas for $x$ and $y$?',
        answer: 'Steps 1 and 2 only proved the forward implication: if $(x, y)$ solves the system, then $(x, y)$ must match the Cramer pair (uniqueness). Taking linear combinations can lose information when multipliers share factors with $m$, so Step 3 is needed to prove existence.',
      },
    ],
    thinkPrompt: {
      question: 'Think: if $m = 12$ and $\\Delta = ad - bc = 4$, could the system ever have a unique solution modulo $12$?',
      answer: 'No. If $(x_0, y_0)$ is one solution, then adding either $(3d, -3c)$ or $(3b, -3a)$ preserves both congruences because $3\\Delta = 12 \\equiv 0 \\pmod{12}$. Those two shift vectors cannot both vanish modulo $12$ (otherwise $4$ would divide all of $a, b, c, d$, forcing $16 \\mid \\Delta$, impossible for $\\Delta = 4$), so every solvable case has multiple solutions.',
    },
  },

  '4/thm-4.8': {
    intuition: {
      kind: 'key-tip',
      text: 'When two moduli share a common divisor $\\gcd(m_i, m_j)$, both congruences constrain $x$ modulo $\\gcd(m_i, m_j)$ and must agree there. Once every pair agrees on its overlap, splitting every modulus into prime powers and keeping only the single highest power of each prime reduces the system straight back to coprime CRT (Thm 4.7).',
    },
    statementFlow: {
      label: 'Generalized CRT:',
      subtitle: 'for arbitrary moduli $m_1, \\dots, m_r \\ge 1$',
      rows: [
        {
          badge: 'Solvable',
          title: 'Pairwise Compatibility',
          highlight: true,
          parts: [
            { type: 'pill', math: 'x \\equiv a_i \\pmod{m_i} \\; (1 \\le i \\le r) \\text{ solvable}', tone: 'blue' },
            { type: 'connector', text: '⇔', tone: 'accent' },
            { type: 'pill', math: '\\forall\\, i < j:\\; a_i \\equiv a_j \\pmod{\\gcd(m_i, m_j)}', tone: 'green' },
          ],
        },
        {
          badge: 'Uniqueness',
          title: 'Period is the LCM',
          parts: [
            { type: 'pill', math: '\\text{when compatible, } x \\text{ is unique modulo } L = \\operatorname{lcm}(m_1, \\dots, m_r)', tone: 'gold' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'factor-overlap',
      heading: 'Prime-power reduction on $x \\equiv 5 \\pmod{12}$, $x \\equiv 17 \\pmod{18}$, $x \\equiv 14 \\pmod{15}$',
      caption: 'Highlighted green blocks carry the maximal power of each prime ($2^2, 3^2, 5^1$); every lower power agrees with it and drops out.',
      rows: [
        {
          label: 'Mod $12 = 2^2 \\cdot 3$:',
          items: [
            { math: 'x \\equiv 1 \\pmod{4}', tone: 'green', highlight: true },
            { math: 'x \\equiv 2 \\pmod{3}', tone: 'blue' },
          ],
          note: 'Keeps $2^2 = 4$; mod $3$ is covered by mod $9$ below.',
        },
        {
          label: 'Mod $18 = 2 \\cdot 3^2$:',
          items: [
            { math: 'x \\equiv 1 \\pmod{2}', tone: 'blue' },
            { math: 'x \\equiv 8 \\pmod{9}', tone: 'green', highlight: true },
          ],
          note: 'Checks $1 \\equiv 1 \\pmod{2}$ and $8 \\equiv 2 \\pmod{3}$; keeps $3^2 = 9$.',
        },
        {
          label: 'Mod $15 = 3 \\cdot 5$:',
          items: [
            { math: 'x \\equiv 2 \\pmod{3}', tone: 'blue' },
            { math: 'x \\equiv 4 \\pmod{5}', tone: 'green', highlight: true },
          ],
          note: 'Checks $2 \\equiv 8 \\pmod{3}$; keeps $5^1 = 5$.',
        },
      ],
      takeawayMath: 'x \\equiv 1 \\pmod{4},\\; x \\equiv 8 \\pmod{9},\\; x \\equiv 4 \\pmod{5} \\xrightarrow{\\text{Thm 4.7}} x \\equiv 89 \\pmod{180}',
      takeawayNote: 'Notice $L = \\operatorname{lcm}(12, 18, 15) = 4 \\cdot 9 \\cdot 5 = 180$ (far smaller than $12 \\cdot 18 \\cdot 15 = 3240$), and $89$ hits $5 \\pmod{12}$, $17 \\pmod{18}$, and $14 \\pmod{15}$.',
    },
    example: {
      heading: 'Check compatibility and merge modulo $\\operatorname{lcm}(10, 15) = 30$:',
      setupMath: 'x \\equiv 8 \\pmod{10}, \\qquad x \\equiv 13 \\pmod{15}',
      branches: [
        {
          pillMath: '\\gcd(10, 15) = 5 \\mid (13 - 8) = 5 \\quad (8 \\equiv 13 \\equiv 3 \\pmod{5})',
          pillTone: 'blue',
          label: 'overlap modulo $5$ agrees, so a unique solution exists mod $30$',
        },
        {
          pillMath: 'x \\equiv 0 \\pmod{2},\\; x \\equiv 1 \\pmod{3},\\; x \\equiv 3 \\pmod{5}',
          pillTone: 'gold',
          label: 'coprime prime powers assemble to $x \\equiv 28 \\pmod{30}$ ($28 = 2\\cdot 10 + 8 = 1\\cdot 15 + 13$)',
        },
      ],
      conclusion: {
        connector: 'give',
        pillMath: 'x \\equiv 28 \\pmod{30}',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'Solve the compatible system $x \\equiv 5 \\pmod{14}$ and $x \\equiv 12 \\pmod{21}$ ($\\gcd(14, 21) = 7 \\mid 7$). Enter the least nonnegative solution modulo $\\operatorname{lcm}(14, 21) = 42$:',
        inputPrefix: '$x =$',
        acceptedAnswers: ['33'],
        correctFeedback: 'Correct: writing $x = 21t + 12 \\equiv 5 \\pmod{14}$ gives $7t \\equiv -7 \\equiv 7 \\pmod{14}$, so $t \\equiv 1 \\pmod{2}$ and $x = 21(1) + 12 = 33 \\pmod{42}$.',
        wrongFeedback: 'Substitute $x = 21t + 12$ into $x \\equiv 5 \\pmod{14}$ (or test $12$ and $12 + 21 = 33$ modulo $14$).',
        revealAnswer: 'Answer: $x = 33$. Checking the two classes of $12 \\pmod{21}$ inside $\\{0, \\dots, 41\\}$: $12 \\equiv 12 \\pmod{14}$ fails, while $33 = 2(14) + 5 \\equiv 5 \\pmod{14}$ succeeds.',
      },
    },
    proof: {
      eyebrow: 'Prime-Power Splitting + Coprime CRT (Thm 4.7)',
      title: 'Proof of the Generalized Non-Coprime CRT Criterion',
      tone: 'green',
      steps: [
        {
          heading: '1. Necessity of pairwise compatibility and uniqueness modulo $L$',
          whyMove: 'Any common solution must project consistently onto every pairwise GCD, while two solutions differ by a common multiple of all moduli.',
          lines: [
            {
              math: 'x \\equiv a_i \\pmod{m_i} \\;\\land\\; x \\equiv a_j \\pmod{m_j} \\xrightarrow{\\text{Thm 4.2(2)}} a_i \\equiv x \\equiv a_j \\pmod{\\gcd(m_i, m_j)}',
              reason: 'Since $\\gcd(m_i, m_j)$ divides both $m_i$ and $m_j$, any solution forces compatibility on every pair $(i, j)$.',
            },
            {
              math: 'x \\equiv x\' \\pmod{m_i} \\; (\\forall\\, i) \\iff m_i \\mid (x - x\') \\; (\\forall\\, i) \\iff L = \\operatorname{lcm}(m_1, \\dots, m_r) \\mid (x - x\')',
              reason: 'By definition of the least common multiple, two solutions agree modulo every $m_i$ iff they agree modulo $L$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Split every congruence into prime powers dividing $L$',
          whyMove: 'Examine one prime $p \\mid L$ at a time (Thm 2.7) and apply coprime CRT (Thm 4.7) in reverse to each individual modulus $m_i$.',
          lines: [
            {
              math: 'L = 1 \\implies m_1 = \\dots = m_r = 1 \\implies x = 0 \\text{ solves every } x \\equiv a_i \\pmod{1}',
              reason: 'Handle the degenerate case $L = 1$ first (since $1 \\mid (0 - a_i)$ for all $i$); otherwise $L > 1$ factors into prime powers.',
            },
            {
              math: '\\forall\\, \\text{prime } p \\mid L:\\quad p^{e_i} \\parallel m_i \\; (1 \\le i \\le r), \\qquad e := \\max_{1 \\le i \\le r} e_i \\implies p^e \\parallel L',
              reason: 'Let $p^{e_i}$ be the highest power of $p$ dividing $m_i$; by Thm 2.13(3), the exponent of $p$ in $L$ is the maximum $e$.',
            },
            {
              math: 'x \\equiv a_i \\pmod{m_i} \\iff \\forall\\, \\text{prime } p \\mid L,\\; x \\equiv a_i \\pmod{p^{e_i}}',
              reason: 'Distinct prime-power factors of $m_i$ are pairwise coprime, so Thm 4.7 splits each congruence equivalently.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Keep the maximal power $p^e$ for each prime $p \\mid L$ and recombine via Thm 4.7',
          whyMove: 'For each prime $p \\mid L$, pick an index $j$ attaining the peak exponent $e$, and use pairwise compatibility to absorb every lower power of $p$.',
          lines: [
            {
              math: '\\forall\\, \\text{prime } p \\mid L,\\; \\text{pick } j \\text{ with } e_j = e; \\qquad \\text{solve } x \\equiv a_j \\pmod{p^e} \\; (\\forall\\, p \\mid L)',
              reason: 'Maximal prime powers $p^e \\parallel L$ across distinct primes $p \\mid L$ are pairwise coprime with product $L$, so Thm 4.7 yields a unique $x \\pmod{L}$.',
            },
            {
              math: 'e_i \\le e = e_j \\implies p^{e_i} \\mid m_i \\;\\land\\; p^{e_i} \\mid m_j \\implies p^{e_i} \\mid \\gcd(m_i, m_j)',
              reason: 'For every $1 \\le i \\le r$, the smaller power $p^{e_i}$ divides the overlap $\\gcd(m_i, m_j)$.',
            },
            {
              math: 'x \\equiv a_j \\equiv a_i \\pmod{p^{e_i}} \\; (\\forall\\, i,\\; \\forall\\, p \\mid L) \\implies x \\equiv a_i \\pmod{m_i} \\; (1 \\le i \\le r)',
              reason: 'Pairwise compatibility supplies $a_j \\equiv a_i$ on the overlap, so Step 2 reconstructs every original congruence.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm48-adjacent',
        label: 'Pairwise vs. adjacent:',
        prompt: 'For three congruences, is it enough to check compatibility only between adjacent pairs $(m_1, m_2)$ and $(m_2, m_3)$?',
        answer: 'No. Consider $x \\equiv 0 \\pmod{6}$, $x \\equiv 1 \\pmod{5}$, and $x \\equiv 1 \\pmod{10}$. Both adjacent pairs pass ($\\gcd(6, 5) = 1$, and $\\gcd(5, 10) = 5$ agrees since $1 \\equiv 1 \\pmod{5}$), yet the non-adjacent pair $(6, 10)$ clashes modulo $2$ because $0 \\not\\equiv 1 \\pmod{2}$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: why does $x \\equiv 1 \\pmod{6}$, $x \\equiv 3 \\pmod{10}$, $x \\equiv 8 \\pmod{15}$ have no solution even though $\\gcd(6, 10, 15) = 1$?',
      answer: 'Having overall GCD $1$ does not make the moduli pairwise coprime. Although $(6, 10)$ agrees modulo $2$ ($1 \\equiv 3$) and $(10, 15)$ agrees modulo $5$ ($3 \\equiv 8$), the pair $(6, 15)$ shares $\\gcd(6, 15) = 3$ and clashes because $1 \\not\\equiv 8 \\equiv 2 \\pmod{3}$.',
    },
  },

  '4/lem-4.10': {
    intuition: {
      kind: 'basic',
      text: 'Modulo a prime $p$, every nonzero residue $a$ pairs with its unique modular inverse $a^{-1}$, and the only elements equal to their own inverse are $1$ and $p - 1 \\equiv -1$. Multiplying all of $\\{1, 2, \\dots, p - 1\\}$ cancels every interior pair to $1 \\pmod{p}$, leaving only $1 \\cdot (-1) = -1$.',
    },
    statementFlow: {
      label: 'Wilson’s Criterion:',
      rows: [
        {
          badge: 'Inverses',
          title: 'Unique Inverse',
          parts: [
            { type: 'pill', math: 'p \\text{ prime},\\; 1 \\le a \\le p - 1', tone: 'blue' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: '\\exists!\\, a^{-1} \\in \\{1, \\dots, p - 1\\}:\\; a a^{-1} \\equiv 1 \\pmod{p}', tone: 'gold' },
          ],
        },
        {
          badge: 'Prime $p$',
          title: 'Inverse Pairing',
          highlight: true,
          parts: [
            { type: 'pill', math: 'a \\equiv a^{-1} \\pmod{p} \\iff a \\in \\{1, p - 1\\}', tone: 'blue' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: '(p - 1)! \\equiv -1 \\pmod{p}', tone: 'green' },
          ],
        },
        {
          badge: 'Converse',
          title: 'Primality Test',
          parts: [
            { type: 'pill', math: 'n \\ge 2', tone: 'blue' },
            { type: 'connector', text: '&' },
            { type: 'pill', math: '(n - 1)! \\equiv -1 \\pmod{n}', tone: 'gold' },
            { type: 'connector', text: 'imply', tone: 'accent' },
            { type: 'pill', math: 'n \\text{ is prime}', tone: 'green' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'factor-overlap',
      heading: 'Pairing $\\{1, 2, \\dots, 10\\}$ modulo $p = 11$ to evaluate $10! \\pmod{11}$',
      caption: 'Every residue except $1$ and $10 \\equiv -1$ finds a distinct partner whose product equals $1 \\pmod{11}$.',
      rows: [
        {
          label: 'Self-inverses:',
          items: [
            { math: '1 \\cdot 1 \\equiv 1', tone: 'blue', highlight: true },
            { math: '10 \\cdot 10 \\equiv (-1)^2 = 1', tone: 'red', highlight: true },
          ],
          note: 'Only solutions to $a^2 \\equiv 1 \\pmod{11}$.',
        },
        {
          label: '$4$ inverse pairs:',
          items: [
            { math: '2 \\cdot 6 = 12 \\equiv 1', tone: 'green', highlight: true },
            { math: '3 \\cdot 4 = 12 \\equiv 1', tone: 'green', highlight: true },
            { math: '5 \\cdot 9 = 45 \\equiv 1', tone: 'green', highlight: true },
            { math: '7 \\cdot 8 = 56 \\equiv 1', tone: 'green', highlight: true },
          ],
          note: 'Four disjoint pairs inside $\\{2, \\dots, 9\\}$.',
        },
      ],
      takeawayMath: '10! = 1 \\cdot (2 \\cdot 6)(3 \\cdot 4)(5 \\cdot 9)(7 \\cdot 8) \\cdot 10 \\equiv 1 \\cdot 1^4 \\cdot (-1) = -1 \\pmod{11}',
      takeawayNote: 'For any odd prime $p$, the exact same partition creates $(p - 3)/2$ disjoint pairs multiplying to $1 \\pmod{p}$, leaving only $1 \\cdot (p - 1) \\equiv -1 \\pmod{p}$.',
    },
    example: {
      heading: 'Step backward from Wilson’s congruence modulo $13$:',
      setupMath: '12! \\equiv -1 \\pmod{13} \\implies \\text{evaluate } 11! \\pmod{13}',
      branches: [
        {
          pillMath: '12! = 12 \\cdot 11! \\equiv (-1) \\cdot 11! \\pmod{13}',
          pillTone: 'blue',
          label: 'replace the top factor $12$ by $-1 \\pmod{13}$',
        },
        {
          pillMath: '(-1) \\cdot 11! \\equiv -1 \\pmod{13} \\implies 11! \\equiv 1 \\pmod{13}',
          pillTone: 'gold',
          label: 'cancel $-1$ since $\\gcd(-1, 13) = 1$ (Thm 4.3)',
        },
      ],
      conclusion: {
        connector: 'yield',
        pillMath: '11! \\equiv 1 \\pmod{13}',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'Take one more step backward from $11! = 11 \\cdot 10! \\equiv 1 \\pmod{13}$. What is the least nonnegative residue of $10!$ modulo $13$?',
        inputPrefix: '$10! \\equiv$',
        acceptedAnswers: ['6'],
        correctFeedback: 'Correct: $11 \\equiv -2 \\pmod{13}$ and $(-2)(6) = -12 \\equiv 1 \\pmod{13}$, so $10! \\equiv 11^{-1} \\equiv 6 \\pmod{13}$ ($11 \\cdot 6 = 66 = 5\\cdot 13 + 1$).',
        wrongFeedback: 'Solve $11 \\cdot x \\equiv 1 \\pmod{13}$ (equivalently $-2x \\equiv 1 \\equiv -12 \\pmod{13}$).',
        revealAnswer: 'Answer: $6$. Since $11 \\cdot 10! = 11! \\equiv 1 \\pmod{13}$ and $11 \\cdot 6 = 66 = 5(13) + 1$, we obtain $10! \\equiv 6 \\pmod{13}$.',
      },
    },
    proof: {
      eyebrow: 'Thm 4.5 + Euclid’s Lemma (Lem 2.6)',
      title: 'Proof of Inverse-Pairing and Wilson’s Criterion',
      tone: 'gold',
      steps: [
        {
          heading: '1. Existence of unique inverses and classification of self-inverses',
          whyMove: 'Use Theorem 4.5 to invert every nonzero class modulo $p$, then factor $a^2 - 1$ via Lemma 2.6 to see which elements pair with themselves.',
          lines: [
            {
              math: '1 \\le a \\le p - 1 \\implies \\gcd(a, p) = 1 \\xrightarrow{\\text{Thm 4.5}} \\exists!\\, a^{-1} \\in \\{1, \\dots, p - 1\\}:\\; a a^{-1} \\equiv 1 \\pmod{p}',
              reason: 'Every nonzero residue modulo prime $p$ has a unique inverse in $\\{1, \\dots, p - 1\\}$.',
            },
            {
              math: 'a \\equiv a^{-1} \\pmod{p} \\iff a^2 \\equiv 1 \\pmod{p} \\iff p \\mid (a - 1)(a + 1)',
              reason: 'Multiply $a \\equiv a^{-1}$ by $a$ and rearrange into a factored divisibility.',
            },
            {
              math: 'p \\text{ prime} \\xrightarrow{\\text{Lem 2.6}} p \\mid (a - 1) \\;\\text{ or }\\; p \\mid (a + 1) \\iff a \\in \\{1, p - 1\\}',
              reason: 'Inside $\\{1, \\dots, p - 1\\}$, the only solutions are $a = 1$ and $a = p - 1$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Pair $\\{2, \\dots, p - 2\\}$ into $(p - 3)/2$ disjoint inverse pairs',
          whyMove: 'Check $p = 2$ separately (where $1 = p - 1$), then multiply every interior pair to $1 \\pmod{p}$ for odd primes $p \\ge 3$.',
          lines: [
            {
              math: 'p = 2:\\; (2 - 1)! = 1 \\equiv -1 \\pmod{2}; \\qquad p = 3:\\; (3 - 1)! = 2 \\equiv -1 \\pmod{3}',
              reason: 'Small primes hold by direct inspection (the interior set is empty for $p = 3$).',
            },
            {
              math: 'p \\ge 5:\\; \\{2, \\dots, p - 2\\} \\text{ partitions into } \\frac{p - 3}{2} \\text{ disjoint inverse pairs } \\{a, a^{-1}\\} \\; (a \\neq a^{-1})',
              reason: 'Since $a \\in \\{2, \\dots, p - 2\\}$ forces $a^{-1} \\notin \\{1, p - 1\\}$, $(a^{-1})^{-1} = a$, and Step 1 rules out $a = a^{-1}$, the set splits into disjoint pairs.',
            },
            {
              math: '(p - 1)! = 1 \\cdot (p - 1) \\prod_{\\text{pairs}} (a a^{-1}) \\equiv 1 \\cdot (-1) \\cdot 1^{(p-3)/2} = -1 \\pmod{p}',
              reason: 'Each pair contributes $1 \\pmod{p}$, leaving $(p - 1)! \\equiv -1 \\pmod{p}$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Converse: composite $n$ contradicts $(n - 1)! \\equiv -1 \\pmod{n}$',
          lines: [
            {
              math: 'n \\text{ composite} \\implies \\exists\\, d \\mid n \\text{ with } 1 < d < n \\implies d \\mid (n - 1)!',
              reason: 'Any proper divisor $d$ appears explicitly as a factor in $(n - 1)! = 1 \\cdot 2 \\cdots d \\cdots (n - 1)$.',
            },
            {
              math: 'n \\mid \\bigl((n - 1)! + 1\\bigr) \\;\\land\\; d \\mid n \\implies d \\mid \\bigl((n - 1)! + 1\\bigr) \\implies d \\mid 1 \\; (\\bot)',
              reason: 'Subtracting $(n - 1)!$ forces $d \\mid 1$, contradicting $d > 1$. Hence $n$ must be prime.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-lem410-p2',
        label: 'Small prime check:',
        prompt: 'Why did Step 2 check $p = 2$ before talking about two distinct self-inverses $1$ and $p - 1$?',
        answer: 'For $p = 2$, $1$ and $p - 1 = 1$ are the exact same element, so there is only one self-inverse rather than two. Still, $(2 - 1)! = 1 \\equiv -1 \\pmod{2}$ holds directly.',
      },
    ],
    thinkPrompt: {
      question: 'Think: for composite $n = 4$, $(4 - 1)! = 6 \\equiv 2 \\pmod{4}$ is neither $-1$ nor $0$. Why is $n = 4$ the only composite integer with $(n - 1)! \\not\\equiv 0 \\pmod{n}$?',
      answer: 'If $n > 4$ is composite, either $n = ab$ with $1 < a < b < n$ (so both $a$ and $b$ sit distinctly inside $(n - 1)!$, giving $n \\mid (n - 1)!$) or $n = p^2$ with prime $p \\ge 3$ (so both $p$ and $2p < p^2$ sit distinctly inside $(n - 1)!$, giving $p^2 \\mid (n - 1)!$). Only $n = 4 = 2^2$ has $2p = 4$ failing to stay below $n$.',
    },
  },

  '4/def-4.11': {
    intuition: {
      kind: 'basic',
      text: 'Whenever a denominator $a$ is coprime to $m$, dividing by $a$ modulo $m$ has a single exact meaning: multiplying by $a^{-1} \\pmod{m}$. Writing $r/a \\pmod{m}$ lets you carry fractions cleanly and shift the numerator by multiples of $m$ until $a$ divides it in $\\mathbb{Z}$.',
    },
    statementFlow: {
      label: 'Modular Fraction:',
      subtitle: 'for $m \\ge 1$ and $a, r \\in \\mathbb{Z}$ with $a \\neq 0$',
      rows: [
        {
          badge: 'Defined',
          title: 'Coprime Denominator',
          highlight: true,
          parts: [
            { type: 'pill', math: '\\gcd(a, m) = 1', tone: 'green' },
            { type: 'connector', text: 'defines', tone: 'accent' },
            { type: 'pill', math: '\\dfrac{r}{a} \\equiv r \\cdot a^{-1} \\pmod{m}', tone: 'blue' },
            { type: 'connector', text: '⇔', tone: 'accent' },
            { type: 'pill', math: '\\text{unique } x \\pmod{m}:\\; ax \\equiv r \\pmod{m}', tone: 'gold' },
          ],
        },
        {
          badge: 'Forbidden',
          title: 'Shared Factor',
          parts: [
            { type: 'pill', math: '\\gcd(a, m) > 1', tone: 'red' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: '\\dfrac{r}{a} \\pmod{m} \\text{ is undefined}', tone: 'red' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'step-ladder',
      heading: 'Fast numerator-shifting ladder for $\\dfrac{3}{5} \\pmod{11}$',
      caption: 'Because adding $11$ leaves the numerator in the same congruence class mod $11$, shift by $+11$ until $5$ divides the top evenly.',
      arrowLabel: '+11',
      nodes: [
        { math: '\\dfrac{3}{5} \\pmod{11}', sublabel: '$\\gcd(5, 11) = 1$; $5 \\nmid 3$', tone: 'blue' },
        { math: '\\dfrac{14}{5} \\pmod{11}', sublabel: '$3 + 11 = 14$; $5 \\nmid 14$', tone: 'gold' },
        { math: '\\dfrac{25}{5} \\pmod{11}', sublabel: '$14 + 11 = 25$; $5 \\mid 25$', tone: 'violet' },
        { math: '5 \\pmod{11}', sublabel: 'check: $5 \\cdot 5 = 25 \\equiv 3$', tone: 'green' },
      ],
      footer: 'Whenever $a \\mid (r + km)$, the ordinary integer quotient $(r + km)/a$ satisfies $ax = r + km \\equiv r \\pmod{m}$, avoiding a separate inverse computation.',
    },
    example: {
      heading: 'Compare a valid modular fraction against an invalid one:',
      setupMath: '\\dfrac{5}{6} \\pmod{17} \\qquad \\text{vs.} \\qquad \\dfrac{5}{6} \\pmod{15}',
      branches: [
        {
          pillMath: '\\gcd(6, 17) = 1:\\; 5 - 17 = -12 = 6(-2) \\implies \\dfrac{5}{6} \\equiv -2 \\equiv 15 \\pmod{17}',
          pillTone: 'green',
          label: 'check: $6 \\cdot 15 = 90 = 5(17) + 5 \\equiv 5 \\pmod{17}$',
        },
        {
          pillMath: '\\gcd(6, 15) = 3 > 1 \\implies 6x \\equiv 5 \\pmod{15} \\text{ has no solution}',
          pillTone: 'red',
          label: 'denominator $6$ is not invertible mod $15$, so $5/6 \\pmod{15}$ is undefined',
        },
      ],
      conclusion: {
        connector: 'show',
        pillMath: '\\dfrac{5}{6} \\equiv 15 \\pmod{17}, \\qquad \\dfrac{5}{6} \\pmod{15} \\text{ undefined}',
        pillTone: 'blue',
      },
      interactiveCheck: {
        promptText: 'Find the least nonnegative residue in $\\{0, 1, \\dots, 12\\}$ equal to the modular fraction $\\dfrac{4}{5} \\pmod{13}$:',
        inputPrefix: '$x =$',
        acceptedAnswers: ['6'],
        correctFeedback: 'Correct: adding $2(13) = 26$ to the numerator gives $(4 + 26)/5 = 30/5 = 6$, and indeed $5 \\cdot 6 = 30 = 2(13) + 4 \\equiv 4 \\pmod{13}$.',
        wrongFeedback: 'Shift the numerator $4$ by multiples of $13$ ($4, 17, 30, \\dots$) until it becomes divisible by $5$.',
        revealAnswer: 'Answer: $6$. Since $\\gcd(5, 13) = 1$ and $4 + 2(13) = 30 = 5 \\cdot 6$, the unique solution to $5x \\equiv 4 \\pmod{13}$ is $x \\equiv 6 \\pmod{13}$.',
      },
    },
    proof: {
      eyebrow: 'From Linear Congruences (Thm 4.5)',
      title: 'Uniqueness, Numerator Shifting, and the Coprime Guard',
      tone: 'blue',
      steps: [
        {
          heading: '1. Existence and uniqueness of $r/a \\pmod{m}$ when $\\gcd(a, m) = 1$',
          whyMove: 'Theorem 4.5 solves both $a a^{-1} \\equiv 1$ and $a x \\equiv r \\pmod{m}$ uniquely, tying the notation $r/a$ to one residue class.',
          lines: [
            {
              math: '\\gcd(a, m) = 1 \\xrightarrow{\\text{Thm 4.5}} \\exists!\\, a^{-1} \\pmod{m}:\\; a \\cdot a^{-1} \\equiv 1 \\pmod{m}',
              reason: 'Coprimality guarantees a unique inverse class $a^{-1}$ modulo $m$.',
            },
            {
              math: 'x := r a^{-1} \\implies ax = a(r a^{-1}) = r(a a^{-1}) \\equiv r \\pmod{m}',
              reason: 'Moreover, any $x\'$ with $ax\' \\equiv r \\equiv a(r a^{-1}) \\pmod{m}$ satisfies $x\' \\equiv r a^{-1} \\pmod{m}$ by Thm 4.3 since $\\gcd(a, m) = 1$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Why shifting the numerator by $km$ gives the exact modular fraction',
          whyMove: 'Verify that whenever $a$ divides $r + km$ in $\\mathbb{Z}$, the integer quotient automatically satisfies the defining congruence $ax \\equiv r \\pmod{m}$.',
          lines: [
            {
              math: 'a \\mid (r + km) \\implies x = \\frac{r + km}{a} \\in \\mathbb{Z} \\implies ax = r + km \\equiv r \\pmod{m}',
              reason: 'Setting $x = (r + km)/a$ yields an integer solving $ax \\equiv r \\pmod{m}$, which uniqueness from Step 1 forces to equal $r/a \\pmod{m}$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Why $\\gcd(a, m) > 1$ breaks the definition',
          lines: [
            {
              math: 'd = \\gcd(a, m) > 1 \\xrightarrow{\\text{Thm 4.5}} ax \\equiv r \\pmod{m} \\text{ has } 0 \\text{ solutions } (d \\nmid r) \\text{ or } d \\ge 2 \\text{ solutions } (d \\mid r)',
              reason: 'Either no class exists or multiple classes compete, so no unique residue class can be assigned.',
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-def411-6over3',
        label: 'Even when $a \\mid r$:',
        prompt: 'Why is $6/3 \\pmod{9}$ still undefined as a modular fraction $6 \\cdot 3^{-1} \\pmod{9}$ even though $3$ divides $6$?',
        answer: 'The linear congruence $3x \\equiv 6 \\pmod{9}$ reduces to $x \\equiv 2 \\pmod{3}$, which has three incongruent solutions modulo $9$: $2, 5,$ and $8$. Because $3$ is not invertible modulo $9$, $6 \\cdot 3^{-1} \\pmod{9}$ has no single residue class; you must reduce the rational number $6/3 = 2$ in $\\mathbb{Q}$ first.',
      },
    ],
    thinkPrompt: {
      question: 'Think: if $\\gcd(a, m) = 1$ and $r \\equiv 0 \\pmod{m}$, what must $r/a \\pmod{m}$ equal?',
      answer: 'It must equal $0 \\pmod{m}$. Since $a \\cdot 0 = 0 \\equiv r \\pmod{m}$ and Theorem 4.5 guarantees uniqueness when $\\gcd(a, m) = 1$, no nonzero residue can satisfy $ax \\equiv 0 \\pmod{m}$.',
    },
  },

  '4/lem-4.12': {
    intuition: {
      kind: 'key-tip',
      text: 'Every rational identity whose denominators stay coprime to $m$ remains valid after reducing modulo $m$. Combining fractions over a common denominator in $\\mathbb{Q}$ and applying the homomorphism $\\pi_m : \\mathbb{Z}_{(m)} \\to \\mathbb{Z}/m\\mathbb{Z}$ once at the end avoids computing separate inverses.',
    },
    statementFlow: {
      label: 'Fraction Calculus:',
      subtitle: 'for nonzero $a, b, k, a_1, a_2$ coprime to $m$',
      rows: [
        {
          badge: '(1)',
          title: 'Scaling & Congruence',
          parts: [
            { type: 'pill', math: '\\dfrac{kr}{ka} \\equiv \\dfrac{r}{a} \\pmod{m}', tone: 'blue' },
            { type: 'connector', text: '&' },
            { type: 'pill', math: 'r_1 \\equiv r_2,\\; a_1 \\equiv a_2 \\implies \\dfrac{r_1}{a_1} \\equiv \\dfrac{r_2}{a_2} \\pmod{m}', tone: 'gold' },
          ],
        },
        {
          badge: '(2)',
          title: 'Sum & Product',
          highlight: true,
          parts: [
            { type: 'pill', math: '\\dfrac{r}{a} + \\dfrac{s}{b} \\equiv \\dfrac{rb + sa}{ab} \\pmod{m}', tone: 'green' },
            { type: 'connector', text: '&' },
            { type: 'pill', math: '\\dfrac{r}{a} \\cdot \\dfrac{s}{b} \\equiv \\dfrac{rs}{ab} \\pmod{m}', tone: 'green' },
          ],
        },
        {
          badge: '(3)',
          title: 'Localization Map $\\pi_m$',
          parts: [
            { type: 'pill', math: '\\pi_m : \\mathbb{Z}_{(m)} \\longrightarrow \\mathbb{Z}/m\\mathbb{Z}', tone: 'violet' },
            { type: 'connector', text: 'via' },
            { type: 'pill', math: '\\pi_m\\!\\left(\\dfrac{r}{a}\\right) = r a^{-1} \\bmod m \\quad (\\gcd(a, m) = 1)', tone: 'blue' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Membership in the localization ring $\\mathbb{Z}_{(10)}$ and evaluation of $\\pi_{10}$',
      caption: 'A rational number lies in $\\mathbb{Z}_{(10)}$ precisely when its lowest-terms denominator is coprime to $10$.',
      headers: ['Rational $r/a \\in \\mathbb{Q}$', 'Lowest-terms form', 'In $\\mathbb{Z}_{(10)}$?', 'Value $\\pi_{10}(r/a) \\bmod 10$'],
      rows: [
        { cells: ['$3/7$', '$3/7$ ($\\gcd(7, 10) = 1$)', 'Yes', '$3 \\cdot 7^{-1} \\equiv 3 \\cdot 3 = 9$'] },
        { cells: ['$10/6$', '$5/3$ ($\\gcd(3, 10) = 1$)', 'Yes (after canceling $2$)', '$5 \\cdot 3^{-1} \\equiv 5 \\cdot 7 \\equiv 5$'], highlight: true },
        { cells: ['$7/15$', '$7/15$ ($\\gcd(15, 10) = 5$)', 'No', 'Undefined (factor $5$ in denominator)'] },
        { cells: ['$1/3 + 1/9$', '$4/9$ ($\\gcd(9, 10) = 1$)', 'Yes', '$4/(-1) = -4 \\equiv 6$ (check: $7 + 9 \\equiv 6$)'] },
      ],
      footer: 'Look at row 2: always cancel shared factors with $m$ in $\\mathbb{Q}$ before applying $\\pi_m$, because $10/6 = 5/3 \\in \\mathbb{Z}_{(10)}$ even though $6$ itself is not coprime to $10$.',
    },
    example: {
      heading: 'Combine rational fractions before reducing modulo $11$:',
      setupMath: '\\dfrac{1}{2} + \\dfrac{1}{3} + \\dfrac{1}{4} \\pmod{11}',
      branches: [
        {
          pillMath: '\\dfrac{1}{2} + \\dfrac{1}{3} + \\dfrac{1}{4} = \\dfrac{6 + 4 + 3}{12} = \\dfrac{13}{12} \\in \\mathbb{Z}_{(11)}',
          pillTone: 'blue',
          label: 'combine in $\\mathbb{Q}$ first; $\\gcd(12, 11) = 1$',
        },
        {
          pillMath: '\\dfrac{13}{12} \\equiv \\dfrac{2}{1} = 2 \\pmod{11}',
          pillTone: 'gold',
          label: 'cross-check termwise ($2^{-1}=6,\\; 3^{-1}=4,\\; 4^{-1}=3$): $6 + 4 + 3 = 13 \\equiv 2$',
        },
      ],
      conclusion: {
        connector: 'confirm',
        pillMath: '\\pi_{11}\\!\\left(\\dfrac{13}{12}\\right) = 2 \\pmod{11}',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'Use Lemma 4.12 to evaluate $\\dfrac{2}{3} + \\dfrac{3}{4} \\pmod{11}$ (hint: add in $\\mathbb{Q}$ over denominator $12 \\equiv 1 \\pmod{11}$). Enter the least nonnegative residue modulo $11$:',
        inputPrefix: '$r =$',
        acceptedAnswers: ['6'],
        correctFeedback: 'Correct: $\\frac{2}{3} + \\frac{3}{4} = \\frac{8 + 9}{12} = \\frac{17}{12} \\equiv \\frac{6}{1} = 6 \\pmod{11}$ (and termwise $2\\cdot 4 + 3\\cdot 3 = 17 \\equiv 6$).',
        wrongFeedback: 'Combine $\\frac{2}{3} + \\frac{3}{4} = \\frac{17}{12}$, then replace $17 \\equiv 6$ and $12 \\equiv 1 \\pmod{11}$.',
        revealAnswer: 'Answer: $6$. Adding in $\\mathbb{Q}$ gives $\\frac{17}{12} \\in \\mathbb{Z}_{(11)}$, and since $17 \\equiv 6$ and $12 \\equiv 1 \\pmod{11}$, Lemma 4.12(1) yields $6/1 = 6 \\pmod{11}$.',
      },
    },
    proof: {
      eyebrow: 'Clearing Coprime Denominators',
      title: 'Proof of Modular Fraction Arithmetic and the Homomorphism $\\pi_m$',
      tone: 'green',
      steps: [
        {
          heading: '1. Scaling invariance and representative congruence',
          whyMove: 'Clear the denominator by multiplying through so we only check the defining linear congruence of Def 4.11 via Theorem 4.5.',
          lines: [
            {
              math: '(ka)(r a^{-1}) = k r (a a^{-1}) \\equiv kr \\pmod{m} \\implies \\frac{kr}{ka} \\equiv r a^{-1} \\equiv \\frac{r}{a} \\pmod{m}',
              reason: 'Since $\\gcd(k, m) = \\gcd(a, m) = 1$, Lem 1.16(a) gives $\\gcd(ka, m) = 1$, so Def 4.11 identifies $r a^{-1}$ uniquely as $(kr)/(ka)$.',
            },
            {
              math: 'r_1 \\equiv r_2,\\; a_1 \\equiv a_2 \\pmod{m} \\implies \\gcd(a_2, m) = \\gcd(a_1, m) = 1 \\;\\land\\; a_2(r_1 a_1^{-1}) \\equiv a_1(r_1 a_1^{-1}) \\equiv r_1 \\equiv r_2 \\pmod{m}',
              reason: 'Thus $r_1 a_1^{-1}$ also solves the defining congruence for $r_2/a_2$, forcing $r_1/a_1 \\equiv r_2/a_2 \\pmod{m}$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Cross-multiplied sum and product laws',
          whyMove: 'Multiply $r a^{-1} + s b^{-1}$ and $(r a^{-1})(s b^{-1})$ by the common denominator $ab$ (coprime to $m$ by Lem 1.16(a)) so both inverses cancel directly.',
          lines: [
            {
              math: '(ab)(r a^{-1} + s b^{-1}) = b r (a a^{-1}) + a s (b b^{-1}) \\equiv rb + sa \\pmod{m} \\implies \\frac{r}{a} + \\frac{s}{b} \\equiv \\frac{rb + sa}{ab} \\pmod{m}',
              reason: 'Since $\\gcd(ab, m) = 1$ (Lem 1.16(a)), Def 4.11 identifies the unique class $(rb + sa)/(ab) \\pmod{m}$.',
              highlight: true,
            },
            {
              math: '(ab)(r a^{-1} \\cdot s b^{-1}) = (r a a^{-1})(s b b^{-1}) \\equiv rs \\pmod{m} \\implies \\frac{r}{a} \\cdot \\frac{s}{b} \\equiv \\frac{rs}{ab} \\pmod{m}',
              reason: 'Again $\\gcd(ab, m) = 1$ identifies the product with the modular fraction $rs/(ab) \\pmod{m}$.',
            },
          ],
        },
        {
          heading: '3. Subring $\\mathbb{Z}_{(m)}$ and well-defined ring homomorphism $\\pi_m$',
          whyMove: 'Verify closure of $\\mathbb{Z}_{(m)}$ under subtraction and multiplication, prove $\\pi_m(r/a)$ does not depend on the chosen fraction representation, and read off ring preservation from Step 2.',
          lines: [
            {
              math: '1 = \\frac{1}{1} \\in \\mathbb{Z}_{(m)}; \\qquad \\frac{r}{a} - \\frac{s}{b} = \\frac{rb - sa}{ab},\\; \\frac{r}{a}\\cdot\\frac{s}{b} = \\frac{rs}{ab} \\in \\mathbb{Z}_{(m)}',
              reason: 'Lem 1.16(a) keeps $\\gcd(ab, m) = 1$, proving $\\mathbb{Z}_{(m)}$ is a subring of $\\mathbb{Q}$.',
            },
            {
              math: '\\frac{r}{a} = \\frac{s}{b} \\implies rb = sa \\xrightarrow{\\times a^{-1} b^{-1}} r a^{-1} \\equiv s b^{-1} \\pmod{m}',
              reason: 'For $\\gcd(a, m) = \\gcd(b, m) = 1$, both denominators are invertible modulo $m$, so $\\pi_m$ is independent of representation.',
              highlight: true,
            },
            {
              math: '\\begin{aligned} \\pi_m(1) = 1, \\qquad \\pi_m\\!\\left(\\frac{r}{a} + \\frac{s}{b}\\right) &= \\pi_m\\!\\left(\\frac{r}{a}\\right) + \\pi_m\\!\\left(\\frac{s}{b}\\right), \\\\ \\pi_m\\!\\left(\\frac{r}{a}\\cdot\\frac{s}{b}\\right) &= \\pi_m\\!\\left(\\frac{r}{a}\\right)\\pi_m\\!\\left(\\frac{s}{b}\\right) \\end{aligned}',
              reason: 'Step 2 shows $\\pi_m$ preserves addition and multiplication, making it a ring homomorphism.',
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-lem412-cancel-first',
        label: 'Lowest-terms subtlety:',
        prompt: 'Why does $\\frac{10}{6}$ belong to $\\mathbb{Z}_{(10)}$ even though $\\gcd(6, 10) = 2 > 1$?',
        answer: 'The set $\\mathbb{Z}_{(10)}$ consists of rationals expressible as $r/a$ with $\\gcd(a, 10) = 1$. Since $10/6 = 5/3$ and $\\gcd(3, 10) = 1$, the number lies in $\\mathbb{Z}_{(10)}$ and $\\pi_{10}(10/6) = \\pi_{10}(5/3) = 5 \\cdot 3^{-1} \\equiv 5 \\pmod{10}$. You must cancel the shared factor $2$ in $\\mathbb{Q}$ before applying $\\pi_{10}$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: when $m = p$ is prime, does $\\pi_p$ extend to a ring homomorphism on all of $\\mathbb{Q}$?',
      answer: 'No. Even for a prime modulus $p$, the fraction $1/p$ cannot be written with a denominator coprime to $p$, and no element $x \\in \\mathbb{Z}/p\\mathbb{Z}$ satisfies $px \\equiv 1 \\pmod{p}$. The domain $\\mathbb{Z}_{(p)}$ is the largest subring of $\\mathbb{Q}$ admitting reduction modulo $p$.',
    },
  },

  '4/lem-4.13': {
    intuition: {
      kind: 'basic',
      text: 'Because $\\mathbb{Z}/m\\mathbb{Z}$ has only $m$ classes, any list of more than $m$ residues, or more than $m^k$ state tuples, must repeat. Picking the right pigeons ($n + 1$ prefix sums including the empty sum $0$, $m^k + 1$ recurrence tuples, or $9$ vectors in $(\\mathbb{Z}/3\\mathbb{Z})^2$) turns finiteness into exact divisibility and periodicity laws.',
    },
    statementFlow: {
      label: 'Three Principles:',
      rows: [
        {
          badge: '(1)',
          title: 'Prefix-Sum Subarray',
          highlight: true,
          parts: [
            { type: 'pill', math: 'n \\ge 1,\\; a_1, \\dots, a_n \\in \\mathbb{Z}', tone: 'blue' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: '\\exists\\, 1 \\le i \\le j \\le n:\\; n \\mid (a_i + \\dots + a_j)', tone: 'green' },
          ],
        },
        {
          badge: '(2)',
          title: 'Recurrence Periodicity',
          parts: [
            { type: 'pill', math: 'x_{n+k} \\equiv f(x_{n+k-1}, \\dots, x_n) \\pmod{m}', tone: 'blue' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: '\\text{period } \\le m^k', tone: 'gold' },
            { type: 'connector', text: '&' },
            { type: 'pill', math: '\\tau \\text{ injective (linear: } \\gcd(c_0, m) = 1\\text{)} \\Rightarrow \\text{pure}', tone: 'violet' },
          ],
        },
        {
          badge: '(3)',
          title: 'Zero-Sum Triple in $(\\mathbb{Z}/3\\mathbb{Z})^2$',
          parts: [
            { type: 'pill', math: '\\mathbf{v}_1, \\dots, \\mathbf{v}_9 \\in (\\mathbb{Z}/3\\mathbb{Z})^2', tone: 'violet' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: '\\exists\\, i < j < k:\\; \\mathbf{v}_i + \\mathbf{v}_j + \\mathbf{v}_k \\equiv (0, 0) \\pmod{3}', tone: 'green' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Pigeons, holes, and exact sharpness across all three principles',
      caption: 'Every threshold in Lemma 4.13 is tight: dropping the count by $1$ (or losing transition injectivity) breaks the claim.',
      headers: ['Principle', 'Pigeons', 'Holes', 'Why the bound is sharp'],
      rows: [
        {
          cells: [
            '(1) Contiguous subarray mod $n$',
            '$n + 1$ prefix sums $0, a_1, \\dots, a_1 + \\dots + a_n$',
            '$n$ classes in $\\mathbb{Z}/n\\mathbb{Z}$',
            '$n - 1$ copies of $1$ have every subarray sum in $\\{1, \\dots, n - 1\\}$',
          ],
        },
        {
          cells: [
            '(2) $k$-th order recurrence mod $m$',
            '$m^k + 1$ state tuples $\\sigma_0, \\dots, \\sigma_{m^k}$',
            '$m^k$ states in $(\\mathbb{Z}/m\\mathbb{Z})^k$',
            '$x_{n+1} \\equiv 2x_n \\pmod{4}$ ($x_0 = 1$) gives $1, 2, 0, 0, \\dots$ (preperiod)',
          ],
        },
        {
          cells: [
            '(3) Zero-sum triple mod $3$',
            '$9$ vectors (or $4$ opposite pairs)',
            '$4$ distinct vectors twice ($= 8$)',
            'Two copies each of $(0,0), (1,0), (0,1), (1,1)$ avoid any zero-sum triple',
          ],
          highlight: true,
        },
      ],
      footer: 'Check the $8$-vector extremal witness in row 3: every coordinate lies in $\\{0, 1\\}$, so three coordinates sum to $0 \\pmod{3}$ only if all three are $0$ or all three are $1$, forcing three identical vectors (unavailable when each appears twice).',
    },
    example: {
      heading: 'Trace state-tuple periodicity on the Fibonacci sequence modulo $3$:',
      setupMath: 'F_0 = 0,\\; F_1 = 1,\\; F_{n+2} \\equiv F_{n+1} + F_n \\pmod{3}',
      branches: [
        {
          pillMath: '\\sigma_n = (F_n, F_{n+1}) \\in (\\mathbb{Z}/3\\mathbb{Z})^2 \\quad (3^2 = 9 \\text{ states})',
          pillTone: 'blue',
          label: 'here $c_0 = 1$ with $\\gcd(1, 3) = 1$, so transition $\\tau$ is invertible',
        },
        {
          pillMath: 'F_n \\bmod 3:\\; 0, 1, 1, 2, 0, 2, 2, 1,\\; 0, 1, \\dots',
          pillTone: 'gold',
          label: 'state $\\sigma_8 = (0, 1) = \\sigma_0$ repeats with pure period $8 \\le 9$',
        },
      ],
      conclusion: {
        connector: 'confirm',
        pillMath: '\\text{purely periodic mod } 3 \\text{ with period } 8',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'Apply Part (1) to the $5$ integers $(a_1, a_2, a_3, a_4, a_5) = (1, 2, 1, 3, 2)$ by listing the $6$ prefix sums $0, a_1, a_1 + a_2, \\dots, a_1 + \\dots + a_5$ modulo $5$. Which residue in $\\{0, 1, 2, 3, 4\\}$ repeats?',
        inputPrefix: 'residue $=$',
        acceptedAnswers: ['4'],
        correctFeedback: 'Correct: the prefix sums $(0, 1, 3, 4, 7, 9)$ reduce modulo $5$ to $(0, 1, 3, 4, 2, 4)$, repeating $4$ after $3$ terms and $5$ terms (giving $a_4 + a_5 = 3 + 2 = 5$).',
        wrongFeedback: 'Compute the prefix sums $0, 1, 3, 4, 7, 9$ and reduce each modulo $5$.',
        revealAnswer: 'Answer: $4$. Modulo $5$, the prefix sums $(0, 1, 3, 4, 7, 9)$ reduce to $(0, 1, 3, 4, 2, 4)$, so $4$ repeats and $5 \\mid (a_4 + a_5) = 5$.',
      },
    },
    proof: {
      eyebrow: 'Pigeonhole + Bijective Pullback + Four Opposite Pairs',
      title: 'Proof of All Three Modular Pigeonhole Principles',
      tone: 'violet',
      steps: [
        {
          heading: '1. Contiguous prefix-sum principle',
          whyMove: 'Adjoin the empty sum $0$ so that $n$ integers generate $n + 1$ prefix sums, one more than the $n$ residue classes modulo $n$.',
          lines: [
            {
              math: '0,\\quad a_1,\\quad a_1 + a_2,\\quad \\dots,\\quad a_1 + a_2 + \\dots + a_n',
              reason: 'Produces $n + 1$ prefix sums placed into the $n$ residue classes of $\\mathbb{Z}/n\\mathbb{Z}$.',
            },
            {
              math: '\\exists\\, 1 \\le i \\le j \\le n:\\; (a_1 + \\dots + a_{i-1}) \\equiv (a_1 + \\dots + a_j) \\pmod{n} \\implies n \\mid (a_i + a_{i+1} + \\dots + a_j)',
              reason: 'By Pigeonhole, two distinct prefix sums agree modulo $n$ (taking $a_1 + \\dots + a_0 := 0$), and subtracting them leaves $a_i + \\dots + a_j$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. State-tuple periodicity and bijective pullback to $n = 0$',
          whyMove: 'Track length-$k$ sliding windows $\\sigma_n \\in (\\mathbb{Z}/m\\mathbb{Z})^k$ so each state uniquely determines the next; if the transition is injective, reverse it $i$ times to eliminate the preperiod.',
          lines: [
            {
              math: '\\sigma_n := (x_n, \\dots, x_{n+k-1}) \\bmod m \\in (\\mathbb{Z}/m\\mathbb{Z})^k, \\qquad \\tau(z_0, \\dots, z_{k-1}) := (z_1, \\dots, z_{k-1}, f(z_{k-1}, \\dots, z_0))',
              reason: 'There are $m^k$ states in $(\\mathbb{Z}/m\\mathbb{Z})^k$, so among $\\sigma_0, \\dots, \\sigma_{m^k}$, Pigeonhole forces $\\sigma_i = \\sigma_j$ for some $0 \\le i < j \\le m^k$.',
            },
            {
              math: '\\sigma_{n+1} = \\tau(\\sigma_n) \\implies \\sigma_{n+(j-i)} = \\sigma_n \\; (\\forall\\, n \\ge i) \\implies x_{n+(j-i)} \\equiv x_n \\pmod{m} \\; (\\forall\\, n \\ge i)',
              reason: 'Deterministic recursion propagates equality forward forever with period $j - i \\le m^k$.',
            },
            {
              math: '\\tau \\text{ injective on finite } (\\mathbb{Z}/m\\mathbb{Z})^k \\implies \\tau \\text{ bijective} \\implies \\sigma_0 = \\tau^{-i}(\\sigma_i) = \\tau^{-i}(\\sigma_j) = \\sigma_{j-i}',
              reason: 'Applying $\\tau^{-1}$ exactly $i$ times pulls $\\sigma_i = \\sigma_j$ back to $n = 0$, proving pure periodicity (for linear recurrences with $\\gcd(c_0, m) = 1$, Thm 4.5 solves $x_n$ uniquely from $x_{n+1}, \\dots, x_{n+k}$).',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Zero-sum triples in $(\\mathbb{Z}/3\\mathbb{Z})^2$: multiplicity and translation to $(0, 0)$',
          whyMove: 'Rule out triple repeats first to guarantee at least $5$ distinct vectors, then translate one of them to $(0, 0)$ without changing zero-sum triples.',
          lines: [
            {
              math: '\\text{If some } \\mathbf{v} \\text{ occurs } \\ge 3 \\text{ times: } \\mathbf{v} + \\mathbf{v} + \\mathbf{v} = 3\\mathbf{v} \\equiv (0, 0) \\pmod{3}',
              reason: 'Three copies of the same vector immediately give a zero-sum triple.',
            },
            {
              math: '\\text{Else each vector occurs } \\le 2 \\text{ times} \\implies \\ge \\lceil 9/2 \\rceil = 5 \\text{ distinct vectors}',
              reason: 'Pick one present vector $\\mathbf{v}_0$ and shift every vector by $-\\mathbf{v}_0$: subtracting $3\\mathbf{v}_0 \\equiv (0, 0) \\pmod{3}$ preserves three-term zero sums and places $(0, 0)$ among the distinct vectors.',
              highlight: true,
            },
          ],
        },
        {
          heading: '4. Partition the $8$ nonzero vectors into four opposite pairs $L_1, L_2, L_3, L_4$',
          whyMove: 'Any pair holding both $\\mathbf{w}$ and $-\\mathbf{w}$ immediately pairs with $(0, 0)$; otherwise one representative lands in each of the four pairs.',
          lines: [
            {
              math: 'L_1 = \\{\\pm(1, 0)\\},\\; L_2 = \\{\\pm(0, 1)\\},\\; L_3 = \\{\\pm(1, 1)\\},\\; L_4 = \\{\\pm(1, -1)\\}',
              reason: 'If any of $L_1, L_2, L_3, L_4$ contains two present vectors (forced whenever there are $> 5$ distinct vectors), then $(0, 0) + \\mathbf{w} + (-\\mathbf{w}) \\equiv (0, 0) \\pmod{3}$.',
            },
            {
              math: '\\mathbf{u}_1 = (\\varepsilon_1, 0),\\; \\mathbf{u}_2 = (0, \\varepsilon_2),\\; \\mathbf{u}_3 = (\\varepsilon_3, \\varepsilon_3),\\; \\mathbf{u}_4 = (\\varepsilon_4, -\\varepsilon_4) \\quad (\\varepsilon_1, \\varepsilon_2, \\varepsilon_3, \\varepsilon_4 \\in \\{\\pm 1\\})',
              reason: 'Otherwise there are $5$ distinct vectors: $(0, 0)$ plus one vector $\\mathbf{u}_1, \\mathbf{u}_2, \\mathbf{u}_3, \\mathbf{u}_4$ from $L_1, L_2, L_3, L_4$.',
            },
            {
              math: '\\begin{aligned} \\varepsilon_4 = \\varepsilon_3:\\quad &\\varepsilon_1 = \\varepsilon_3 \\implies \\mathbf{u}_1 + \\mathbf{u}_3 + \\mathbf{u}_4 \\equiv (0, 0) \\pmod{3}, \\\\ &\\varepsilon_1 = -\\varepsilon_3 \\implies \\mathbf{u}_1 + \\mathbf{u}_2 + \\mathbf{u}_j \\equiv (0, 0) \\pmod{3} \\; (j \\in \\{3, 4\\}) \\end{aligned}',
              reason: 'When $\\varepsilon_1 = -\\varepsilon_3$, both $\\mathbf{u}_3$ and $\\mathbf{u}_4$ cancel $\\varepsilon_1$ in coordinate $1$ and offer $\\pm \\varepsilon_3$ in coordinate $2$, so one cancels $\\varepsilon_2$; swapping coordinates handles $\\varepsilon_4 = -\\varepsilon_3$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-lem413-translate',
        label: 'Check the shift in Step 3:',
        prompt: 'Why did translating every vector by $-\\mathbf{v}_0$ preserve zero-sum triples modulo $3$?',
        answer: 'For any three vectors, $(\\mathbf{v}_i - \\mathbf{v}_0) + (\\mathbf{v}_j - \\mathbf{v}_0) + (\\mathbf{v}_k - \\mathbf{v}_0) = \\mathbf{v}_i + \\mathbf{v}_j + \\mathbf{v}_k - 3\\mathbf{v}_0 \\equiv \\mathbf{v}_i + \\mathbf{v}_j + \\mathbf{v}_k \\pmod{3}$. Because the shift count $3$ matches the modulus $3$, $3\\mathbf{v}_0$ vanishes modulo $3$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: why can the number $9$ in Part (3) not be reduced to $8$?',
      answer: 'Place two copies each of $(0, 0)$, $(1, 0)$, $(0, 1)$, and $(1, 1)$ ($8$ vectors total). Because every coordinate belongs to $\\{0, 1\\}$, three coordinates sum to a multiple of $3$ only if they are all $0$ or all $1$, which would force all three chosen vectors to be identical, impossible since each vector occurs only twice.',
    },
  },

  '4/lem-4.14': {
    intuition: {
      kind: 'key-tip',
      text: 'When $a$ and $b$ already match modulo $m^k$, raising both sides to the $m$-th power forces every error term beyond $b^m$ to pick up at least one additional factor of $m$: the linear term gets $m$ from $\\binom{m}{1} = m$, while every quadratic or higher term carries at least $(m^k)^2 = m^{2k}$, which is already divisible by $m^{k+1}$ since $k \\ge 1$. This works for every modulus $m \\ge 1$, composite or prime.',
    },
    statementFlow: {
      label: 'Binomial Lifting:',
      subtitle: 'for integers $a, b$ and any $m \\ge 1$, $k \\ge 1$',
      rows: [
        {
          badge: '$k = 1$',
          title: 'First Exponent Boost',
          parts: [
            { type: 'pill', math: 'a \\equiv b \\pmod{m}', tone: 'blue' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: 'a^m \\equiv b^m \\pmod{m^2}', tone: 'green' },
          ],
        },
        {
          badge: 'General $k$',
          title: 'Inductive Step',
          highlight: true,
          parts: [
            { type: 'pill', math: 'a \\equiv b \\pmod{m^k}', tone: 'blue' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: 'a^m \\equiv b^m \\pmod{m^{k+1}}', tone: 'green' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'step-ladder',
      heading: 'Climbing powers of composite modulus $m = 6$ starting from $7 \\equiv 1 \\pmod{6}$',
      caption: 'Even though $6$ is composite, raising to the $6$-th power boosts the modulus by at least one power of $6$ at every step.',
      arrowLabel: '$(\\cdot)^6$',
      nodes: [
        { math: '7 \\equiv 1 \\pmod{6}', sublabel: '$k = 1$: $7 - 1 = 6$', tone: 'blue' },
        { math: '7^6 \\equiv 1 \\pmod{36}', sublabel: '$k = 2$: $117648 = 36 \\cdot 3268$', tone: 'gold' },
        { math: '7^{36} \\equiv 1 \\pmod{216}', sublabel: '$k = 3$: $6^3 \\mid (7^{36} - 1)$', tone: 'violet' },
        { math: '7^{216} \\equiv 1 \\pmod{1296}', sublabel: '$k = 4$: $6^4 \\mid (7^{216} - 1)$', tone: 'green' },
      ],
      footer: 'Repeating $r$ times builds the full tower $7^{6^r} \\equiv 1 \\pmod{6^{r+1}}$: unlike prime-only lifting tools, Lemma 4.14 needs zero primality assumptions on $m$ and no derivatives.',
    },
    example: {
      heading: 'Verify every binomial term explicitly on:',
      setupMath: 'a = 11,\\; b = 6,\\; m = 5,\\; k = 1 \\qquad (11 \\equiv 6 \\pmod{5})',
      branches: [
        {
          pillMath: '11^5 = (6 + 5)^5 = 6^5 + \\binom{5}{1} 6^4 \\cdot 5 + \\sum_{j=2}^{5} \\binom{5}{j} 6^{5-j} 5^j',
          pillTone: 'blue',
          label: 'the $j = 1$ term has $5 \\cdot 5 = 25$, and every $j \\ge 2$ term has $5^j \\ge 25$',
        },
        {
          pillMath: '11^5 - 6^5 = 161051 - 7776 = 153275 = 25 \\cdot 6131',
          pillTone: 'gold',
          label: 'direct subtraction confirms $5^2 = 25$ divides $11^5 - 6^5$',
        },
      ],
      conclusion: {
        connector: 'confirm',
        pillMath: '11^5 \\equiv 6^5 \\pmod{25}',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'Suppose $a \\equiv b \\pmod{27}$ (here $m = 3$ and $k = 3$). By Lemma 4.14, $a^3 \\equiv b^3$ is guaranteed to hold modulo which power of $3$?',
        inputPrefix: 'mod',
        acceptedAnswers: ['81', '3^4'],
        correctFeedback: 'Correct: applying Lemma 4.14 with $m = 3$ and $k = 3$ lifts $a \\equiv b \\pmod{3^3}$ to $a^3 \\equiv b^3 \\pmod{3^4 = 81}$.',
        wrongFeedback: 'Since $27 = 3^3$, raising both sides to the $3$-rd power raises the modulus exponent from $k = 3$ to $k + 1 = 4$.',
        revealAnswer: 'Answer: $81$ ($= 3^4$). With $m = 3$ and $k = 3$, Lemma 4.14 lifts $a \\equiv b \\pmod{3^3}$ to $a^3 \\equiv b^3 \\pmod{3^4}$.',
      },
    },
    proof: {
      eyebrow: 'Binomial Theorem Expansion',
      title: 'Proof of the Binomial Lifting Lemma',
      tone: 'gold',
      steps: [
        {
          heading: '1. Parametrize $a = b + q m^k$ and expand $a^m$',
          whyMove: 'Replace the congruence by an exact integer shift $q m^k$ so the Binomial Theorem displays the exact power of $m$ in every single term.',
          lines: [
            {
              math: 'a \\equiv b \\pmod{m^k} \\implies a = b + q m^k \\qquad (q \\in \\mathbb{Z},\\; k \\ge 1)',
              reason: 'Definition 4.1 writes $a - b$ as an integer multiple of $m^k$.',
            },
            {
              math: 'a^m = (b + q m^k)^m = b^m + \\binom{m}{1} b^{m-1} (q m^k) + \\sum_{j=2}^{m} \\binom{m}{j} b^{m-j} q^j m^{jk}',
              reason: 'Separate $j = 0$, $j = 1$, and $j \\ge 2$ (for $m = 1$, the $j \\ge 2$ sum is empty and $a^1 \\equiv b^1 \\pmod{1^{k+1}}$ holds automatically modulo $1$).',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Verify that every term past $b^m$ is divisible by $m^{k+1}$',
          whyMove: 'Track the two distinct sources of the extra factor of $m$: the binomial coefficient $\\binom{m}{1} = m$ at $j = 1$, and the exponent bound $jk \\ge 2k \\ge k + 1$ for $j \\ge 2$.',
          lines: [
            {
              math: 'j = 1:\\quad \\binom{m}{1} b^{m-1} q m^k = q b^{m-1} m^{k+1} \\equiv 0 \\pmod{m^{k+1}}',
              reason: 'The coefficient $\\binom{m}{1} = m$ combines with $m^k$ to supply $m^{k+1}$ directly.',
            },
            {
              math: 'j \\ge 2 \\;\\land\\; k \\ge 1 \\implies jk \\ge 2k = k + k \\ge k + 1 \\implies m^{k+1} \\mid m^{jk}',
              reason: 'Every integer binomial coefficient $\\binom{m}{j}$ multiplies $m^{jk}$, which is already a multiple of $m^{k+1}$.',
            },
            {
              math: 'a^m - b^m = m^{k+1} \\left(q b^{m-1} + \\sum_{j=2}^{m} \\binom{m}{j} b^{m-j} q^j m^{jk - k - 1}\\right) \\implies a^m \\equiv b^m \\pmod{m^{k+1}}',
              reason: 'Every summand inside the parentheses is an integer, establishing $m^{k+1} \\mid (a^m - b^m)$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-lem414-kge1',
        label: 'Why $k \\ge 1$ matters:',
        prompt: 'Where in the proof did we rely on the hypothesis $k \\ge 1$?',
        answer: 'In the inequality $jk \\ge 2k \\ge k + 1$ for $j \\ge 2$, which requires $k \\ge 1$ (since $2k - (k + 1) = k - 1 \\ge 0$). If $k = 0$, the premise $a \\equiv b \\pmod{1}$ holds for every $a, b$, yet $a^m \\equiv b^m \\pmod{m}$ fails (e.g., $2^3 = 8 \\not\\equiv 1^3 = 1 \\pmod{3}$).',
      },
    ],
    thinkPrompt: {
      question: 'Think: does Lemma 4.14 say $m^{k+1}$ is the exact highest power of $m$ dividing $a^m - b^m$, or only a lower bound?',
      answer: 'Only a lower bound. For example, $3 \\equiv 1 \\pmod{2}$ ($m = 2, k = 1$) guarantees $2^2 = 4 \\mid (3^2 - 1)$, whereas in fact $3^2 - 1 = 8 = 2^3$ gains two factors of $2$. Chapter 8 (Lifting the Exponent) determines the exact $p$-adic valuation for prime bases.',
    },
  },

  '4/lem-4.15': {
    intuition: {
      kind: 'basic',
      text: 'Modulo a prime $p$, a product vanishes only when one of its factors vanishes, so peeling off one linear factor for each root caps any degree-$d$ congruence $P(x) \\equiv 0 \\pmod{p}$ at $d$ roots. Modulo a composite $n$, nontrivial zero divisors break that cap and CRT multiplies local root counts across distinct prime powers.',
    },
    statementFlow: {
      label: 'Prime vs. Composite Root Behavior:',
      subtitle: 'for modulus $m \\ge 2$ and integer $n \\ge 1$, where $\\omega(n)$ counts the distinct prime divisors of $n$',
      rows: [
        {
          badge: 'Dichotomy',
          title: 'Zero-Product Law',
          highlight: true,
          parts: [
            { type: 'pill', math: 'm \\ge 2:\\; \\bigl(ab \\equiv 0 \\Rightarrow a \\equiv 0 \\text{ or } b \\equiv 0 \\pmod{m}\\bigr)', tone: 'blue' },
            { type: 'connector', text: '⇔', tone: 'accent' },
            { type: 'pill', math: 'm \\text{ is prime}', tone: 'green' },
          ],
        },
        {
          badge: 'Prime $p$',
          title: 'Degree Root Cap',
          parts: [
            { type: 'pill', math: 'P(x) \\equiv 0 \\pmod{p},\\; p \\nmid \\operatorname{lc}(P)', tone: 'blue' },
            { type: 'connector', text: 'has at most', tone: 'accent' },
            { type: 'pill', math: 'd = \\deg P \\text{ roots mod } p', tone: 'green' },
          ],
        },
        {
          badge: 'Composite $n$',
          title: 'CRT Root Multiplication',
          parts: [
            { type: 'pill', math: 'x^2 \\equiv x \\pmod{n}', tone: 'gold' },
            { type: 'connector', text: 'has', tone: 'accent' },
            { type: 'pill', math: '2^{\\omega(n)} \\text{ incongruent roots mod } n', tone: 'violet' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Counting solutions to the quadratic $x^2 \\equiv x \\pmod{n}$ across prime and composite moduli',
      caption: 'Since $\\gcd(x, x - 1) = 1$, each maximal prime power $p^k \\parallel n$ contributes $2$ choices ($0$ or $1$), multiplying to $2^{\\omega(n)}$.',
      headers: ['Modulus $n$', 'Prime factorization', '$\\omega(n)$', 'All roots of $x^2 \\equiv x \\pmod{n}$', 'Count $2^{\\omega(n)}$'],
      rows: [
        { cells: ['$7$', '$7$', '$1$', '$\\{0, 1\\}$', '$2$'] },
        { cells: ['$9$', '$3^2$', '$1$', '$\\{0, 1\\}$ (coprime factors prevent splitting $3^2$)', '$2$'] },
        { cells: ['$12$', '$2^2 \\cdot 3$', '$2$', '$\\{0, 1, 4, 9\\}$', '$4$'] },
        { cells: ['$30$', '$2 \\cdot 3 \\cdot 5$', '$3$', '$\\{0, 1, 6, 10, 15, 16, 21, 25\\}$', '$8$'], highlight: true },
      ],
      footer: 'Notice $n = 9 = 3^2$: even though $9$ is composite, $x$ and $x - 1$ cannot both be divisible by $3$, so $x^2 \\equiv x \\pmod{9}$ still has only $2$ roots, whereas $x^2 \\equiv 0 \\pmod{9}$ has $3$ roots ($0, 3, 6$).',
    },
    example: {
      heading: 'Trace CRT multiplying quadratic roots modulo $21 = 3 \\cdot 7$:',
      setupMath: 'x^2 - 1 \\equiv 0 \\pmod{21} \\qquad (21 = 3 \\cdot 7)',
      branches: [
        {
          pillMath: '\\bmod 3:\\; x \\equiv 1, 2; \\qquad \\bmod 7:\\; x \\equiv 1, 6',
          pillTone: 'blue',
          label: 'each prime modulus allows at most $2$ roots by Part (1)',
        },
        {
          pillMath: '(1, 1) \\mapsto 1,\\; (1, 6) \\mapsto 13,\\; (2, 1) \\mapsto 8,\\; (2, 6) \\mapsto 20',
          pillTone: 'gold',
          label: 'check: $8^2 = 64 = 3(21) + 1$ and $13^2 = 169 = 8(21) + 1$',
        },
      ],
      conclusion: {
        connector: 'produce',
        pillMath: '4 \\text{ roots mod } 21:\\; x \\equiv 1, 8, 13, 20 \\pmod{21}',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'How many incongruent solutions does the quadratic congruence $x^2 \\equiv x \\pmod{210}$ have modulo $210$? (Note $210 = 2 \\cdot 3 \\cdot 5 \\cdot 7$.)',
        inputPrefix: 'roots $=$',
        acceptedAnswers: ['16'],
        correctFeedback: 'Correct: $210 = 2 \\cdot 3 \\cdot 5 \\cdot 7$ has $\\omega(210) = 4$ distinct prime factors, so Theorem 4.7 yields $2^4 = 16$ incongruent idempotent roots modulo $210$.',
        wrongFeedback: 'Count the distinct prime factors $\\omega(210)$ of $210 = 2 \\cdot 3 \\cdot 5 \\cdot 7$, then compute $2^{\\omega(210)}$.',
        revealAnswer: 'Answer: $16$. Since $210 = 2 \\cdot 3 \\cdot 5 \\cdot 7$ has $\\omega(210) = 4$ distinct prime divisors, $x^2 \\equiv x \\pmod{210}$ has $2^4 = 16$ solutions.',
      },
    },
    proof: {
      eyebrow: 'Euclid’s Lemma (Lem 2.6) + Factor Induction + CRT (Thm 4.7)',
      title: 'Proof of Zero-Product Dichotomy and Polynomial Root Bounds',
      tone: 'red',
      steps: [
        {
          heading: '1. Zero-product dichotomy for $m \\ge 2$',
          whyMove: 'Split into composite vs. prime: a composite factorization $m = ab$ hands us an immediate zero-divisor pair, while Euclid’s Lemma forbids zero divisors for primes.',
          lines: [
            {
              math: 'm \\text{ composite} \\implies m = ab \\; (1 < a, b < m) \\implies ab \\equiv 0 \\pmod{m},\\; a \\not\\equiv 0,\\; b \\not\\equiv 0 \\pmod{m}',
              reason: 'Proper factors $a$ and $b$ are nonzero modulo $m$ yet multiply to $0 \\pmod{m}$.',
            },
            {
              math: 'm = p \\text{ prime}:\\; ab \\equiv 0 \\pmod{p} \\iff p \\mid ab \\xrightarrow{\\text{Lem 2.6}} p \\mid a \\;\\text{ or }\\; p \\mid b',
              reason: 'Euclid’s Lemma for primes shows $\\mathbb{Z}/p\\mathbb{Z}$ has no zero divisors.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Degree-$d$ root bound modulo prime $p$ by induction on $d = \\deg P$',
          whyMove: 'Factor out $(x - a)$ from $P(x) - P(a)$ inside $\\mathbb{Z}[x]$, then use Step 1 to push every other root into the degree-$(d - 1)$ quotient $Q(x)$.',
          lines: [
            {
              math: 'd = 0:\\; P(x) = c,\\; p \\nmid c \\implies 0 \\le 0 \\text{ roots}; \\qquad \\text{if } d \\ge 1 \\text{ has no root, } 0 \\le d \\text{ holds}',
              reason: 'Base case and root-free polynomials satisfy the bound immediately.',
            },
            {
              math: 'P(a) \\equiv 0 \\pmod{p}:\\quad P(x) - P(a) = (x - a)\\,Q(x) \\in \\mathbb{Z}[x], \\qquad \\deg Q = d - 1,\\; \\operatorname{lc}(Q) = \\operatorname{lc}(P)',
              reason: 'Factoring $(x - a)$ out of each difference of powers in $P(x) - P(a)$ yields $Q \\in \\mathbb{Z}[x]$ with $p \\nmid \\operatorname{lc}(Q)$ and degree $d - 1$.',
            },
            {
              math: 'P(x) \\equiv 0,\\; x \\not\\equiv a \\pmod{p} \\implies (x - a)\\,Q(x) = P(x) - P(a) \\equiv 0 \\pmod{p} \\xrightarrow{\\text{Step 1}} Q(x) \\equiv 0 \\pmod{p}',
              reason: 'Since $P(a) \\equiv 0 \\pmod{p}$, $x - a \\not\\equiv 0 \\pmod{p}$, and $\\mathbb{Z}/p\\mathbb{Z}$ has no zero divisors, every root $x \\not\\equiv a$ is a root of $Q$.',
              highlight: true,
            },
            {
              math: '\\text{By IH, } Q \\text{ has } \\le d - 1 \\text{ roots mod } p \\implies P \\text{ has } \\le 1 + (d - 1) = d \\text{ roots mod } p',
              reason: 'Closes the induction (and specializes to $\\le 2$ roots for $x^2 - c \\equiv 0 \\pmod{p}$).',
            },
          ],
        },
        {
          heading: '3. Composite root count $2^{\\omega(n)}$ for $x^2 \\equiv x \\pmod{n}$ via CRT',
          whyMove: 'Break $n$ into coprime maximal prime powers $p^k \\parallel n$ by Theorem 4.7 and exploit $\\gcd(x, x - 1) = 1$ at each prime power.',
          lines: [
            {
              math: 'x(x - 1) \\equiv 0 \\pmod{n} \\xrightarrow{\\text{Thm 4.7}} \\forall\\, p^k \\parallel n,\\; p^k \\mid x(x - 1)',
              reason: 'CRT decouples the congruence into $\\omega(n)$ independent congruences across the maximal prime powers dividing $n$.',
            },
            {
              math: '\\gcd(x, x - 1) = 1 \\implies \\bigl(p^k \\mid x(x - 1) \\iff x \\equiv 0 \\text{ or } x \\equiv 1 \\pmod{p^k}\\bigr)',
              reason: 'No prime $p$ can divide both $x$ and $x - 1$, so the entire prime power $p^k$ divides one of them.',
              highlight: true,
            },
            {
              math: '\\prod_{p^k \\parallel n} 2 = 2^{\\omega(n)} \\text{ incongruent solutions modulo } n',
              reason: 'Two independent choices across $\\omega(n)$ maximal prime powers combine via Thm 4.7 into $2^{\\omega(n)}$ distinct classes mod $n$ (with $n = 1$ giving $2^0 = 1$ class modulo $1$).',
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-lem415-lc',
        label: 'Watch the leading coefficient:',
        prompt: 'Why does the quadratic $P(x) = 5x^2 + 5x \\equiv 0 \\pmod{5}$ have $5$ roots modulo $5$ even though $5$ is prime?',
        answer: 'Because $5 \\mid \\operatorname{lc}(P) = 5$, violating the hypothesis $p \\nmid \\operatorname{lc}(P)$. Modulo $5$, $P(x)$ is identically the zero polynomial and vanishes at all $5$ residue classes.',
      },
    ],
    thinkPrompt: {
      question: 'Think: why does $x^2 \\equiv x \\pmod{8}$ have only $2$ solutions ($0$ and $1$), whereas $x^2 \\equiv 1 \\pmod{8}$ has $4$ solutions ($1, 3, 5, 7$)?',
      answer: 'In $x(x - 1) \\equiv 0 \\pmod{8}$, consecutive integers $x$ and $x - 1$ are coprime, so all three factors of $2$ must stay together in one factor ($8 \\mid x$ or $8 \\mid (x - 1)$). By contrast, in $(x - 1)(x + 1) \\equiv 0 \\pmod{8}$, every odd $x$ makes both $x - 1$ and $x + 1$ even, splitting $8 = 2 \\cdot 4$ across the two factors.',
    },
  },
};
