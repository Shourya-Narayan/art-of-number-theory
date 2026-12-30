import type { ContentId } from '../contentIdentity';
import type { ConceptBoardSpec } from './types';

/**
 * Interactive whiteboard concept boards for all 15 non-LIVE theory items in Chapter 6.
 * Each board provides a tailored visual decomposition, an independent non-circular example
 * (distinct from `src/data/aids/ch06.ts`), a 2-column chalkboard proof (`lines` + `whyMove`),
 * and chronologically ordered post-proof reflections.
 */
export const CH06_CONCEPT_BOARDS: Partial<Record<ContentId, ConceptBoardSpec>> = {
  '6/def-6.1': {
    intuition: {
      kind: 'basic',
      text: 'An arithmetic function reads the multiplicative anatomy of a positive integer $n$ rather than its size on the number line. Grouping the divisor count $\\tau$, divisor sum $\\sigma$, and reciprocal sum $\\sigma_{-1}$ inside one power-sum family $\\sigma_k(n) = \\sum_{d \\mid n} d^k$ reveals a shared structure alongside the prime-factor counters $\\omega$ and $\\Omega$.',
    },
    statementFlow: {
      label: 'Core Functions:',
      subtitle: 'defined on $\\mathbb{N} := \\mathbb{Z}_{>0}$ over positive divisors $d \\mid n$ (for any $k \\in \\mathbb{C}$)',
      rows: [
        {
          badge: '(1–3)',
          title: 'Divisor Power Sums',
          highlight: true,
          parts: [
            { type: 'pill', math: '\\sigma_k(n) = \\sum_{d \\mid n} d^k', tone: 'blue' },
            { type: 'connector', text: 'specializes to', tone: 'accent' },
            { type: 'pill', math: '\\tau(n) = \\sigma_0(n)', tone: 'green' },
            { type: 'connector', text: 'and' },
            { type: 'pill', math: '\\sigma(n) = \\sigma_1(n)', tone: 'gold' },
          ],
        },
        {
          badge: '(4–5)',
          title: 'Aliquot & Prime Counters',
          parts: [
            { type: 'pill', math: 's(n) = \\sigma(n) - n', tone: 'violet' },
            { type: 'connector', text: ',' },
            { type: 'pill', math: '\\omega(n) = \\sum_{p \\mid n} 1', tone: 'blue' },
            { type: 'connector', text: ',' },
            { type: 'pill', math: '\\Omega(n) = \\sum_{p^a \\parallel n} a', tone: 'gold' },
          ],
        },
      ],
      caption: 'Conventions: $d \\ge 1$ runs over positive divisors, $p$ runs over distinct primes dividing $n$, and at $n = 1$ the empty prime factorization fixes $\\omega(1) = \\Omega(1) = 0$ while $\\tau(1) = \\sigma_k(1) = 1$.',
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Comparing $\\tau, \\sigma, s, \\omega,$ and $\\Omega$ across five positive integers',
      caption: 'Notice how $\\omega(n)$ and $\\Omega(n)$ agree on squarefree integers ($1, 6, 30$) but separate as soon as a prime repeats ($18, 24$).',
      headers: ['$n$ (factorization)', 'Positive divisors', '$\\tau(n)$', '$\\sigma(n)$', '$s(n)$', '$(\\omega(n),\\, \\Omega(n))$'],
      rows: [
        { cells: ['$1$ (empty product)', '$\\{1\\}$', '$1$', '$1$', '$0$', '$(0,\\, 0)$'] },
        { cells: ['$6 = 2 \\cdot 3$', '$\\{1, 2, 3, 6\\}$', '$4$', '$12$', '$6$', '$(2,\\, 2)$'] },
        { cells: ['$18 = 2 \\cdot 3^2$', '$\\{1, 2, 3, 6, 9, 18\\}$', '$6$', '$39$', '$21$', '$(2,\\, 3)$'], highlight: true },
        { cells: ['$24 = 2^3 \\cdot 3$', '$\\{1, 2, 3, 4, 6, 8, 12, 24\\}$', '$8$', '$60$', '$36$', '$(2,\\, 4)$'] },
        { cells: ['$30 = 2 \\cdot 3 \\cdot 5$', '$\\{1, 2, 3, 5, 6, 10, 15, 30\\}$', '$8$', '$72$', '$42$', '$(3,\\, 3)$'] },
      ],
      footer: 'Both $24$ and $30$ have $\\tau(n) = 8$, yet $\\sigma(24) = 60$ while $\\sigma(30) = 72$ because $\\sigma$ weights divisors by their size.',
    },
    example: {
      heading: 'Compute all five classical functions directly on $n = 18$:',
      setupMath: 'n = 18 = 2^1 \\cdot 3^2 \\qquad (\\text{positive divisors: } 1, 2, 3, 6, 9, 18)',
      branches: [
        {
          pillMath: '\\tau(18) = 6, \\qquad \\sigma(18) = 1 + 2 + 3 + 6 + 9 + 18 = 39',
          pillTone: 'blue',
          label: 'count and sum all six positive divisors of $18$',
        },
        {
          pillMath: 's(18) = 39 - 18 = 21, \\qquad \\omega(18) = 2, \\qquad \\Omega(18) = 1 + 2 = 3',
          pillTone: 'gold',
          label: 'drop $18$ for the aliquot sum; count distinct primes vs total prime exponents',
        },
      ],
      conclusion: {
        connector: 'and',
        pillMath: '\\sigma_{-1}(18) = \\frac{\\sigma(18)}{18} = \\frac{13}{6}',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'For $n = 20$, the positive divisors are $\\{1, 2, 4, 5, 10, 20\\}$. Compute the aliquot sum $s(20) = \\sigma(20) - 20$ (sum of proper positive divisors):',
        inputPrefix: '$s(20) =$',
        acceptedAnswers: ['22'],
        correctFeedback: 'Correct: $1 + 2 + 4 + 5 + 10 = 22$, matching $\\sigma(20) - 20 = 42 - 20 = 22$.',
        wrongFeedback: 'Add only the proper positive divisors $\\{1, 2, 4, 5, 10\\}$, excluding $20$ itself.',
        revealAnswer: 'Answer: $22$. Since $\\sigma(20) = 1 + 2 + 4 + 5 + 10 + 20 = 42$, subtracting $20$ leaves $s(20) = 22$.',
      },
    },
    proof: {
      eyebrow: 'Direct Verification of Basic Identities from Definition 6.1',
      title: 'Boundary Values, Reciprocal Identity, and $\\omega(n) \\le \\Omega(n)$',
      tone: 'blue',
      steps: [
        {
          heading: '1. Verify the base-case values at $n = 1$',
          whyMove: 'Evaluate every definition on $n = 1$ explicitly so empty sums and single-divisor sums never get confused.',
          lines: [
            {
              math: '\\{d \\in \\mathbb{N} : d \\mid 1\\} = \\{1\\} \\implies \\sigma_k(1) = 1^k = 1 \\quad (\\forall\\, k \\in \\mathbb{C}), \\qquad \\tau(1) = \\sigma(1) = 1',
              reason: 'The integer $1$ has one positive divisor, namely $d = 1$, and $1^k = 1$ for every exponent $k$.',
            },
            {
              math: 's(1) = \\sigma(1) - 1 = 0, \\qquad \\omega(1) = 0, \\qquad \\Omega(1) = 0',
              reason: 'There are no proper positive divisors of $1$ and no primes dividing $1$, so all three sums are empty and equal $0$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Re-index $d \\leftrightarrow n/d$ to prove $\\sigma_{-k}(n) = n^{-k}\\sigma_k(n)$',
          whyMove: 'Swap each divisor $d$ with its complementary divisor $d\' = n/d$ so negative powers convert cleanly into positive powers.',
          lines: [
            {
              math: '\\sigma_{-k}(n) = \\sum_{d \\mid n} d^{-k} = \\sum_{d \\mid n} \\left(\\frac{n}{n/d}\\right)^{-k} = n^{-k} \\sum_{d \\mid n} \\left(\\frac{n}{d}\\right)^k',
              reason: 'Multiplying and dividing each summand by $n^k$ replaces $d^{-k}$ with $n^{-k}(n/d)^k$.',
            },
            {
              math: 'd\' := \\frac{n}{d} \\text{ permutes positive divisors of } n \\implies \\sigma_{-k}(n) = n^{-k} \\sum_{d\' \\mid n} (d\')^k = \\frac{\\sigma_k(n)}{n^k}',
              reason: 'As $d$ runs once over all positive divisors of $n$, $n/d$ runs over the same set; setting $k = 1$ yields $\\sigma_{-1}(n) = \\sigma(n)/n$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Compare $\\omega(n)$ and $\\Omega(n)$ via exact prime powers $p^a \\parallel n$',
          lines: [
            {
              math: 'p^a \\parallel n \\; (a \\ge 1) \\implies \\omega(n) = \\sum_{p \\mid n} 1 \\le \\sum_{p^a \\parallel n} a = \\Omega(n)',
              reason: 'Each distinct prime divisor $p \\mid n$ contributes $1$ to $\\omega(n)$ and its exact exponent $a \\ge 1$ to $\\Omega(n)$.',
            },
            {
              math: '\\omega(n) = \\Omega(n) \\iff \\sum_{p^a \\parallel n} (a - 1) = 0 \\iff a = 1 \\text{ for every } p^a \\parallel n \\iff n \\text{ is squarefree}',
              reason: 'Since every term $a - 1$ is nonnegative, the sum vanishes precisely when no prime square divides $n$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-def61-prime-bounds',
        label: 'Test on primes:',
        prompt: 'What are $\\tau(p), \\sigma(p), s(p), \\omega(p),$ and $\\Omega(p)$ for any prime $p$, and why does $s(n) = 1$ characterize primes?',
        answer: 'A prime $p$ has positive divisors $\\{1, p\\}$, so $\\tau(p) = 2$, $\\sigma(p) = p + 1$, $s(p) = 1$, and $\\omega(p) = \\Omega(p) = 1$. Conversely, $s(1) = 0$, and any composite $n$ has at least one proper divisor $d$ with $1 < d < n$, giving $s(n) \\ge 1 + d > 1$, so $s(n) = 1$ holds if and only if $n$ is prime.',
      },
    ],
    thinkPrompt: {
      question: 'Think: why must the divisor sums in Definition 6.1 exclude negative divisors of $n$?',
      answer: 'If negative divisors were included alongside positive ones, every divisor $d$ would pair with $-d$, forcing $\\sigma(n) = 0$ for every $n \\ge 1$ and doubling $\\tau(n)$ everywhere. Restricting to positive divisors $d \\ge 1$ keeps $\\sigma(n)$ informative and makes $\\tau(1) = \\sigma(1) = 1$.',
    },
  },

  '6/thm-6.2': {
    intuition: {
      kind: 'basic',
      text: 'Unique prime factorization turns the set of positive divisors of $n = p_1^{e_1} \\cdots p_r^{e_r}$ into an $r$-dimensional coordinate box: pick one integer exponent from $0$ to $e_i$ for each prime $p_i$ independently. Counting box points gives $\\tau(n) = \\prod_{i=1}^r (e_i + 1)$, and distributing a product of geometric sums visits the $k$-th power of every positive divisor once.',
    },
    statementFlow: {
      label: 'Prime-Power Formulas:',
      subtitle: 'for $n = p_1^{e_1} p_2^{e_2} \\cdots p_r^{e_r}$ ($p_i$ distinct primes, $e_i \\ge 1$)',
      rows: [
        {
          badge: '(1)',
          title: 'Divisor Count',
          parts: [
            { type: 'pill', math: '\\tau(n) = \\prod_{i=1}^r (e_i + 1)', tone: 'green' },
            { type: 'connector', text: 'in particular' },
            { type: 'pill', math: '\\tau(p^e) = e + 1', tone: 'blue' },
          ],
        },
        {
          badge: '(2)',
          title: 'Divisor Sum',
          highlight: true,
          parts: [
            { type: 'pill', math: '\\sigma(n) = \\prod_{i=1}^r \\frac{p_i^{e_i + 1} - 1}{p_i - 1}', tone: 'gold' },
            { type: 'connector', text: 'since' },
            { type: 'pill', math: '\\sigma(p^e) = 1 + p + \\cdots + p^e', tone: 'blue' },
          ],
        },
        {
          badge: '(3)',
          title: 'Power Sum ($p_i^k \\ne 1$)',
          parts: [
            { type: 'pill', math: '\\sigma_k(n) = \\prod_{i=1}^r \\frac{p_i^{k(e_i + 1)} - 1}{p_i^k - 1}', tone: 'violet' },
          ],
        },
      ],
      caption: 'For $n = 1$, each empty product equals $1$ (matching $\\tau(1) = \\sigma_k(1) = 1$); in (3), any factor with $p_i^k = 1$ (such as $k = 0$) evaluates to $e_i + 1$ rather than $0/0$.',
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'The $3 \\times 2$ divisor box for $n = 45 = 3^2 \\cdot 5^1$: expanding $(1 + 3 + 9)(1 + 5)$',
      caption: 'Each row fixes the exponent of $3$ ($a_1 \\in \\{0, 1, 2\\}$), each column fixes the exponent of $5$ ($a_2 \\in \\{0, 1\\}$), and the table contains every divisor of $45$ once.',
      headers: ['Power of $3$', '$5^0 = 1$', '$5^1 = 5$', 'Row sum ($\\sigma$)', 'Row sum of squares ($\\sigma_2$)'],
      rows: [
        { cells: ['$3^0 = 1$', '$1$', '$5$', '$1(1 + 5) = 6$', '$1(1 + 25) = 26$'] },
        { cells: ['$3^1 = 3$', '$3$', '$15$', '$3(1 + 5) = 18$', '$9(1 + 25) = 234$'] },
        { cells: ['$3^2 = 9$', '$9$', '$45$', '$9(1 + 5) = 54$', '$81(1 + 25) = 2106$'] },
        { cells: ['Totals ($\\tau = 3 \\cdot 2 = 6$)', '$1 + 3 + 9 = 13$', '$5(13) = 65$', '$13 \\cdot 6 = 78$', '$91 \\cdot 26 = 2366$'], highlight: true },
      ],
      footer: 'Closed forms match immediately: $\\sigma(45) = \\frac{3^3 - 1}{2} \\cdot \\frac{5^2 - 1}{4} = 13 \\cdot 6 = 78$ and $\\sigma_2(45) = \\frac{3^6 - 1}{8} \\cdot \\frac{5^4 - 1}{24} = 91 \\cdot 26 = 2366$.',
    },
    example: {
      heading: 'Evaluate $\\tau(200)$ and $\\sigma(200)$ directly from prime powers:',
      setupMath: 'n = 200 = 2^3 \\cdot 5^2 \\qquad (e_1 = 3,\\; e_2 = 2)',
      branches: [
        {
          pillMath: '\\tau(200) = (3 + 1)(2 + 1) = 4 \\cdot 3 = 12',
          pillTone: 'blue',
          label: 'four choices for the $2$-exponent and three choices for the $5$-exponent',
        },
        {
          pillMath: '\\sigma(200) = \\frac{2^4 - 1}{2 - 1} \\cdot \\frac{5^3 - 1}{5 - 1} = 15 \\cdot 31 = 465',
          pillTone: 'gold',
          label: 'expand $(1 + 2 + 4 + 8)(1 + 5 + 25) = 15 \\cdot 31$ instead of listing $12$ divisors',
        },
      ],
      conclusion: {
        connector: 'deliver',
        pillMath: '\\tau(200) = 12, \\qquad \\sigma(200) = 465',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'Factor $54 = 2^1 \\cdot 3^3$ and compute $\\sigma(54)$ using Theorem 6.2(2):',
        inputPrefix: '$\\sigma(54) =$',
        acceptedAnswers: ['120'],
        correctFeedback: 'Correct: $\\sigma(54) = (1 + 2)(1 + 3 + 9 + 27) = 3 \\cdot 40 = 120$ (matching $\\frac{2^2 - 1}{1} \\cdot \\frac{3^4 - 1}{2} = 3 \\cdot 40$).',
        wrongFeedback: 'Compute $\\sigma(2^1) = 1 + 2 = 3$ and $\\sigma(3^3) = \\frac{3^4 - 1}{3 - 1} = 40$, then multiply.',
        revealAnswer: 'Answer: $120$. Since $54 = 2^1 \\cdot 3^3$, Theorem 6.2 gives $\\sigma(54) = (1 + 2)(1 + 3 + 9 + 27) = 3 \\cdot 40 = 120$.',
      },
    },
    proof: {
      eyebrow: 'Fundamental Theorem of Arithmetic (Thm 2.7) + Finite Geometric Series',
      title: 'Proof of the Prime-Power Product Formulas for $\\tau, \\sigma,$ and $\\sigma_k$',
      tone: 'green',
      steps: [
        {
          heading: '1. Put positive divisors of $n$ in bijection with exponent tuples $(a_1, \\dots, a_r)$',
          whyMove: 'Translate divisibility into coordinate inequalities $0 \\le a_i \\le e_i$ using unique prime factorization so counting and summing decouple across primes.',
          lines: [
            {
              math: 'n = p_1^{e_1} p_2^{e_2} \\cdots p_r^{e_r} \\implies \\Bigl(\\text{positive divisors of } n\\text{ have the form } p_1^{a_1} p_2^{a_2} \\cdots p_r^{a_r} \\text{ with } 0 \\le a_i \\le e_i\\Bigr)',
              reason: 'By the Fundamental Theorem of Arithmetic (Thm 2.7), a positive divisor of $n$ can contain no primes outside $\\{p_1, \\dots, p_r\\}$ and each prime exponent cannot exceed $e_i$.',
            },
            {
              math: '(a_1, \\dots, a_r) \\longmapsto p_1^{a_1} \\cdots p_r^{a_r} \\text{ bijects } \\prod_{i=1}^r \\{0, 1, \\dots, e_i\\} \\xrightarrow{\\sim} \\{\\text{positive divisors of } n\\}',
              reason: 'Uniqueness of prime factorization ensures distinct exponent tuples produce distinct positive divisors.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Count the coordinate box to obtain $\\tau(n)$',
          lines: [
            {
              math: '\\tau(n) = \\prod_{i=1}^r \\bigl|\\{0, 1, \\dots, e_i\\}\\bigr| = \\prod_{i=1}^r (e_i + 1)',
              reason: 'Each coordinate $a_i$ has $e_i + 1$ independent integer values, proving part (1).',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Distribute the product of prime-power sums for $\\sigma_k(n)$',
          whyMove: 'Factor the multi-variable sum over the coordinate box into a product of $r$ single-prime sums, then collapse each finite geometric series.',
          lines: [
            {
              math: '\\prod_{i=1}^r \\left(\\sum_{a_i = 0}^{e_i} p_i^{k a_i}\\right) = \\sum_{a_1 = 0}^{e_1} \\cdots \\sum_{a_r = 0}^{e_r} \\left(p_1^{a_1} \\cdots p_r^{a_r}\\right)^k = \\sigma_k(n)',
              reason: 'By the distributive law and the exponent bijection from Step 1, the $k$-th power of every positive divisor appears once in the expansion.',
            },
            {
              math: 'p_i^k \\ne 1 \\implies \\sum_{a_i = 0}^{e_i} (p_i^k)^{a_i} = \\frac{p_i^{k(e_i + 1)} - 1}{p_i^k - 1}; \\qquad k = 1 \\implies \\sigma(n) = \\prod_{i=1}^r \\frac{p_i^{e_i + 1} - 1}{p_i - 1}',
              reason: 'Since $(p_i^k - 1)\\sum_{a_i = 0}^{e_i} (p_i^k)^{a_i} = p_i^{k(e_i + 1)} - 1$ telescopes for $p_i^k \\ne 1$, dividing by $p_i^k - 1$ proves parts (2) and (3).',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm62-min-n',
        label: 'Invert the formula:',
        prompt: 'What is the smallest positive integer $n$ with $\\tau(n) = 12$?',
        answer: 'Factor $12$ into integers $\\ge 2$: $12$, $6 \\cdot 2$, $4 \\cdot 3$, or $3 \\cdot 2 \\cdot 2$. Assigning larger exponents to smaller primes gives candidates $2^{11} = 2048$, $2^5 \\cdot 3 = 96$, $2^3 \\cdot 3^2 = 72$, and $2^2 \\cdot 3 \\cdot 5 = 60$. Thus $n = 60$ is the smallest integer with $12$ positive divisors.',
      },
    ],
    thinkPrompt: {
      question: 'Think: what goes wrong if you plug $k = 0$ directly into the geometric quotient $\\prod_{i=1}^r \\frac{p_i^{k(e_i + 1)} - 1}{p_i^k - 1}$?',
      answer: 'At $k = 0$, every base $p_i^0 = 1$ makes the denominator $p_i^0 - 1 = 0$, giving the indeterminate form $0/0$. You must evaluate the uncollapsed sum $\\sum_{a_i = 0}^{e_i} 1 = e_i + 1$ before applying the geometric-series quotient, which recovers $\\tau(n) = \\prod(e_i + 1)$.',
    },
  },

  '6/thm-6.3': {
    intuition: {
      kind: 'basic',
      text: 'The pairing map $d \\mapsto n/d$ folds the positive divisors of $n$ across the threshold $\\sqrt{n}$: every divisor below $\\sqrt{n}$ matches a unique partner above $\\sqrt{n}$ whose product is $n$. All four conclusions (divisor product, parity of $\\tau(n)$, reciprocal sum, and the upper bound $2\\sqrt{n}$) drop straight out of that single symmetry.',
    },
    statementFlow: {
      label: 'Four Pairing Laws:',
      subtitle: 'for every positive integer $n \\in \\mathbb{N}$ via the involution $d \\leftrightarrow n/d$',
      rows: [
        {
          badge: '(1)',
          title: 'Product of Divisors',
          highlight: true,
          parts: [
            { type: 'pill', math: '\\prod_{d \\mid n} d = n^{\\tau(n)/2}', tone: 'green' },
          ],
        },
        {
          badge: '(2)',
          title: 'Parity of $\\tau(n)$',
          parts: [
            { type: 'pill', math: '\\tau(n) \\text{ is odd}', tone: 'gold' },
            { type: 'connector', text: '⇔', tone: 'accent' },
            { type: 'pill', math: 'n \\text{ is a perfect square}', tone: 'blue' },
          ],
        },
        {
          badge: '(3–4)',
          title: 'Reciprocals & Upper Bound',
          parts: [
            { type: 'pill', math: '\\sum_{d \\mid n} \\frac{1}{d} = \\frac{\\sigma(n)}{n}', tone: 'violet' },
            { type: 'connector', text: 'and' },
            { type: 'pill', math: '\\tau(n) < 2\\sqrt{n}', tone: 'red' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Complementary pairing $d \\leftrightarrow n/d$ on non-squares ($20, 28$) vs a square ($36$)',
      caption: 'Every pair multiplies to $n$ and places one member strictly below $\\sqrt{n}$; only the perfect square $36$ leaves an unpaired midpoint $d = 6$.',
      headers: ['$n$', 'Complementary pairs $\\{d, n/d\\}$', '$\\tau(n)$ & parity', '$\\prod_{d \\mid n} d$', '$\\sum 1/d = \\sigma(n)/n$', '$\\tau(n)$ vs $2\\sqrt{n}$'],
      rows: [
        { cells: ['$20$', '$(1, 20),\\; (2, 10),\\; (4, 5)$', '$6$ (even)', '$20^3 = 8000$', '$42/20 = 21/10$', '$6 < 2\\sqrt{20} \\approx 8.94$'] },
        { cells: ['$28$', '$(1, 28),\\; (2, 14),\\; (4, 7)$', '$6$ (even)', '$28^3 = 21952$', '$56/28 = 2$', '$6 < 2\\sqrt{28} \\approx 10.58$'] },
        { cells: ['$36$', '$(1, 36),\\; (2, 18),\\; (3, 12),\\; (4, 9),\\; \\mathbf{6}$', '$9$ (odd)', '$36^{9/2} = 6^9$', '$91/36$', '$9 < 12 = 2\\sqrt{36}$'], highlight: true },
      ],
      footer: 'Notice $n = 36$: even though $\\tau(36) = 9$ is odd, $36^{9/2} = (\\sqrt{36})^9 = 6^9$ is still a positive integer because an odd divisor count guarantees $n$ is a square.',
    },
    example: {
      heading: 'Check all four parts of Theorem 6.3 on the perfect square $n = 36$:',
      setupMath: 'n = 36 = 2^2 \\cdot 3^2, \\qquad \\sqrt{36} = 6, \\qquad \\tau(36) = (2 + 1)(2 + 1) = 9',
      branches: [
        {
          pillMath: '\\prod_{d \\mid 36} d = (1 \\cdot 36)(2 \\cdot 18)(3 \\cdot 12)(4 \\cdot 9) \\cdot 6 = 36^4 \\cdot 6 = 6^9 = 36^{9/2}',
          pillTone: 'blue',
          label: 'four complementary pairs plus the lone fixed point $d = 6$ make $\\tau(36) = 9$ odd',
        },
        {
          pillMath: '\\sum_{d \\mid 36} \\frac{1}{d} = \\frac{\\sigma(36)}{36} = \\frac{7 \\cdot 13}{36} = \\frac{91}{36}, \\qquad \\tau(36) = 9 \\le 2\\sqrt{36} - 1 = 11',
          pillTone: 'gold',
          label: 'reciprocal sum simplifies via $\\sigma(36) = 91$, and $\\tau(36) = 9 < 12$',
        },
      ],
      conclusion: {
        connector: 'confirm',
        pillMath: '\\prod d = 6^9,\\; \\tau(36) = 9 < 12',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'Find the positive integer exponent $e$ such that $\\prod_{d \\mid 48} d = 48^e$ (hint: factor $48 = 2^4 \\cdot 3^1$ first):',
        inputPrefix: '$e =$',
        acceptedAnswers: ['5'],
        correctFeedback: 'Correct: since $48 = 2^4 \\cdot 3^1$, we have $\\tau(48) = 5 \\cdot 2 = 10$, so $\\prod_{d \\mid 48} d = 48^{10/2} = 48^5$.',
        wrongFeedback: 'Compute $\\tau(48)$ from $48 = 2^4 \\cdot 3^1$ using Theorem 6.2(1), then divide by $2$.',
        revealAnswer: 'Answer: $5$. Factoring $48 = 2^4 \\cdot 3^1$ yields $\\tau(48) = (4 + 1)(1 + 1) = 10$, and Theorem 6.3(1) gives $\\prod_{d \\mid 48} d = 48^{10/2} = 48^5$.',
      },
    },
    proof: {
      eyebrow: 'Complementary Involution $d \\leftrightarrow n/d$ + Threshold Counting at $\\sqrt{n}$',
      title: 'Proof of Divisor Pairing, Parity, Reciprocal Sum, and $\\tau(n) < 2\\sqrt{n}$',
      tone: 'blue',
      steps: [
        {
          heading: '1. Establish the involution $d \\mapsto n/d$ and prove $\\prod_{d \\mid n} d = n^{\\tau(n)/2}$',
          whyMove: 'Multiply the divisor product $\\prod_{d \\mid n} d$ by its reversed copy under $d \\mapsto n/d$ so every factor simplifies to $n$.',
          lines: [
            {
              math: 'd \\longmapsto \\frac{n}{d} \\text{ bijects positive divisors of } n \\text{ onto themselves}, \\qquad \\frac{n}{d} = d \\iff d^2 = n',
              reason: 'Applying $d \\mapsto n/d$ twice returns $d$, so it is an involution whose sole possible fixed point is $d = \\sqrt{n}$.',
            },
            {
              math: '\\left(\\prod_{d \\mid n} d\\right)^2 = \\left(\\prod_{d \\mid n} d\\right)\\left(\\prod_{d \\mid n} \\frac{n}{d}\\right) = \\prod_{d \\mid n} n = n^{\\tau(n)} \\implies \\prod_{d \\mid n} d = n^{\\tau(n)/2}',
              reason: 'Taking the positive square root of $\\left(\\prod_{d \\mid n} d\\right)^2 = n^{\\tau(n)}$ proves part (1) for every $n \\ge 1$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Prove $\\tau(n)$ is odd $\\iff n$ is a perfect square, and evaluate $\\sum_{d \\mid n} 1/d$',
          whyMove: 'Count orbits of $d \\mapsto n/d$ (size $2$ for non-fixed divisors, size $1$ for $\\sqrt{n}$) and apply the same bijection to the reciprocal sum.',
          lines: [
            {
              math: '\\text{Non-fixed divisors pair up in twos} \\implies \\tau(n) \\equiv \\bigl|\\{d \\mid n : d^2 = n\\}\\bigr| \\pmod{2}',
              reason: 'There is one fixed point ($d = \\sqrt{n}$) if $n$ is a perfect square and none otherwise, proving part (2) (matching Thm 6.2(1): every prime exponent of $n$ is even).',
            },
            {
              math: '\\sum_{d \\mid n} \\frac{1}{d} = \\frac{1}{n} \\sum_{d \\mid n} \\frac{n}{d} = \\frac{1}{n} \\sum_{d\' \\mid n} d\' = \\frac{\\sigma(n)}{n}',
              reason: 'Setting $d\' = n/d$ permutes all positive divisors of $n$ and proves part (3) immediately.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Bound divisors below $\\sqrt{n}$ to prove $\\tau(n) < 2\\sqrt{n}$',
          whyMove: 'Because every complementary pair $\\{d, n/d\\}$ places one element strictly below $\\sqrt{n}$, counting integers in $[1, \\sqrt{n})$ bounds $\\tau(n)$ immediately.',
          lines: [
            {
              math: '\\sqrt{n} \\in \\mathbb{N} \\implies \\bigl|\\{d \\mid n : d < \\sqrt{n}\\}\\bigr| \\le \\sqrt{n} - 1 \\implies \\tau(n) \\le 2(\\sqrt{n} - 1) + 1 = 2\\sqrt{n} - 1 < 2\\sqrt{n}',
              reason: 'When $n$ is a perfect square, at most $\\sqrt{n} - 1$ positive integers lie strictly below $\\sqrt{n}$, and adding the midpoint $\\sqrt{n}$ gives $\\tau(n) \\le 2\\sqrt{n} - 1$.',
            },
            {
              math: '\\sqrt{n} \\notin \\mathbb{N} \\implies \\bigl|\\{d \\mid n : d < \\sqrt{n}\\}\\bigr| \\le \\lfloor\\sqrt{n}\\rfloor < \\sqrt{n} \\implies \\tau(n) \\le 2\\lfloor\\sqrt{n}\\rfloor < 2\\sqrt{n}',
              reason: 'When $n$ is not a square, $\\sqrt{n}$ is not an integer so $\\lfloor\\sqrt{n}\\rfloor < \\sqrt{n}$, proving strict inequality $\\tau(n) < 2\\sqrt{n}$ for every $n \\ge 1$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm63-sharp',
        label: 'When is $\\tau(n) \\le 2\\sqrt{n} - 1$ tight?',
        prompt: 'For which perfect squares $n$ does equality $\\tau(n) = 2\\sqrt{n} - 1$ actually hold?',
        answer: 'Equality requires every integer $1, 2, \\dots, \\sqrt{n} - 1$ to divide $n$. That holds at $\\sqrt{n} = 1$ ($n = 1, \\tau = 1$) and $\\sqrt{n} = 2$ ($n = 4, \\tau = 3$), whereas $\\sqrt{n} = 3$ ($n = 9$: $2 \\nmid 9$) already drops to $\\tau(9) = 3 < 5$. Thus equality $\\tau(n) = 2\\sqrt{n} - 1$ holds only at $n = 1$ and $n = 4$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: why is $\\tau(n) \\le \\sqrt{n}$ false even though every divisor pair has one member at most $\\sqrt{n}$?',
      answer: 'There are up to $\\lfloor \\sqrt{n} \\rfloor$ divisors at most $\\sqrt{n}$, and each of them brings a partner above $\\sqrt{n}$, doubling the count up to $2\\sqrt{n}$. For example, $n = 12$ has divisors $1, 2, 3$ below $\\sqrt{12} \\approx 3.46$ and their three partners $12, 6, 4$ above, giving $\\tau(12) = 6 > \\sqrt{12}$.',
    },
  },

  '6/def-6.4': {
    intuition: {
      kind: 'key-tip',
      text: 'Comparing the abundancy index $\\sigma(n)/n$ against $2$ splits all positive integers into three regimes: deficient ($< 2$), perfect ($= 2$), and abundant ($> 2$). Every prime power is deficient, while $2^{n-1}$ sits just below $2$ with $\\sigma(2^{n-1})/2^{n-1} = (2^n - 1)/2^{n-1}$, linking perfect numbers directly to Mersenne numbers $M_n = 2^n - 1$ alongside the sister family of Fermat numbers $F_n = 2^{2^n} + 1$.',
    },
    statementFlow: {
      label: 'Classification & Special Families:',
      subtitle: 'comparing $\\sigma(n)$ against $2n$ (equivalently $s(n) = \\sigma(n) - n$ against $n$)',
      rows: [
        {
          badge: '(1–3)',
          title: 'Abundancy Trichotomy',
          highlight: true,
          parts: [
            { type: 'pill', math: '\\sigma(n) < 2n \\; (\\text{deficient})', tone: 'blue' },
            { type: 'connector', text: '|' },
            { type: 'pill', math: '\\sigma(n) = 2n \\; (\\text{perfect})', tone: 'green' },
            { type: 'connector', text: '|' },
            { type: 'pill', math: '\\sigma(n) > 2n \\; (\\text{abundant})', tone: 'gold' },
          ],
        },
        {
          badge: '(4–5)',
          title: 'Mersenne & Fermat Numbers',
          parts: [
            { type: 'pill', math: 'M_n = 2^n - 1 \\; (n \\ge 1)', tone: 'violet' },
            { type: 'connector', text: 'and' },
            { type: 'pill', math: 'F_n = 2^{2^n} + 1 \\; (n \\ge 0)', tone: 'red' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Abundancy spectrum and benchmark values of $M_n$ and $F_n$',
      caption: 'Primes and prime powers stay strictly below $\\sigma(n)/n = 2$; odd abundant numbers do not appear until $n = 945$.',
      headers: ['Number $n$', 'Factorization', '$\\sigma(n)$ vs $2n$', '$\\sigma(n)/n$', 'Category / Note'],
      rows: [
        { cells: ['$8$', '$2^3$', '$15 < 16$', '$1.875$', 'Deficient (every prime power $p^k$ is deficient)'] },
        { cells: ['$28$', '$2^2 \\cdot 7$', '$56 = 56$', '$2.000$', 'Perfect ($2^2(2^3 - 1) = 2^2 M_3$)'], highlight: true },
        { cells: ['$18$', '$2 \\cdot 3^2$', '$39 > 36$', '$2.167$', 'Abundant ($s(18) = 21 > 18$)'] },
        { cells: ['$945$', '$3^3 \\cdot 5 \\cdot 7$', '$1920 > 1890$', '$2.032$', 'Smallest odd abundant integer ($40 \\cdot 6 \\cdot 8 = 1920$)'] },
        { cells: ['$M_7 = 127,\\; F_3 = 257$', 'both prime', '$\\sigma(p) = p + 1$', '$1 + 1/p$', 'Benchmark Mersenne prime ($M_7$) and Fermat prime ($F_3$)'] },
      ],
      footer: 'Keep the two classic counterexamples ready: $M_{11} = 2047 = 23 \\cdot 89$ is composite despite $11$ being prime, and $F_5 = 2^{32} + 1 = 641 \\cdot 6700417$ is composite.',
    },
    example: {
      heading: 'Classify a prime power, a perfect number, and an abundant number side by side:',
      setupMath: 'n_1 = 27 = 3^3, \\qquad n_2 = 28 = 2^2 \\cdot 7, \\qquad n_3 = 24 = 2^3 \\cdot 3',
      branches: [
        {
          pillMath: '\\sigma(27) = 1 + 3 + 9 + 27 = 40 < 54 \\implies 27 \\text{ is deficient}',
          pillTone: 'blue',
          label: 'prime power $3^3$ has $\\sigma(3^3)/3^3 = 40/27 < 3/2 < 2$',
        },
        {
          pillMath: '\\sigma(28) = 7 \\cdot 8 = 56 = 2(28), \\qquad \\sigma(24) = 15 \\cdot 4 = 60 > 48',
          pillTone: 'gold',
          label: '$28$ hits exact perfection ($s(28) = 28$), while $24$ is abundant by $12$',
        },
      ],
      conclusion: {
        connector: 'classify',
        pillMath: '27\\text{ (def.)},\\; 28\\text{ (perf.)},\\; 24\\text{ (abund.)}',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'Compute the excess $\\sigma(20) - 2(20)$ to verify that $20 = 2^2 \\cdot 5$ is abundant:',
        inputPrefix: '$\\sigma(20) - 40 =$',
        acceptedAnswers: ['2'],
        correctFeedback: 'Correct: $\\sigma(20) = (1 + 2 + 4)(1 + 5) = 7 \\cdot 6 = 42$, exceeding $2(20) = 40$ by $2$.',
        wrongFeedback: 'Use Theorem 6.2 on $20 = 2^2 \\cdot 5^1$ to get $\\sigma(20) = 7 \\cdot 6 = 42$, then subtract $40$.',
        revealAnswer: 'Answer: $2$. Since $\\sigma(20) = 7 \\cdot 6 = 42$ and $2(20) = 40$, we get $\\sigma(20) - 40 = 2 > 0$, confirming $20$ is abundant.',
      },
    },
    proof: {
      eyebrow: 'Geometric-Series Upper Bound (Thm 6.2) + Abundancy Monotonicity',
      title: 'Every Prime Power Is Deficient, and Every Proper Multiple of a Perfect Number Is Abundant',
      tone: 'gold',
      steps: [
        {
          heading: '1. Prove that $n = 1$ and every prime power $p^k$ ($k \\ge 1$) are strictly deficient',
          whyMove: 'Drop the $-1$ from the numerator of $\\sigma(p^k)/p^k$ to get a strict universal ceiling $p/(p - 1) \\le 2$.',
          lines: [
            {
              math: '\\frac{\\sigma(1)}{1} = 1 < 2; \\qquad \\frac{\\sigma(p^k)}{p^k} = \\frac{p^{k+1} - 1}{p^k(p - 1)} = \\frac{p}{p - 1} - \\frac{1}{p^k(p - 1)}',
              reason: 'Theorem 6.2 evaluates $\\sigma(p^k) = (p^{k+1} - 1)/(p - 1)$, and dividing by $p^k$ exposes a negative remainder term.',
            },
            {
              math: 'p \\ge 2 \\implies \\frac{p}{p - 1} \\le 2 \\implies \\frac{\\sigma(p^k)}{p^k} < \\frac{p}{p - 1} \\le 2 \\implies \\sigma(p^k) < 2p^k',
              reason: 'Since $1/(p^k(p - 1)) > 0$, the inequality is strict even at $p = 2$, proving no prime power can be perfect or abundant.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Show that any proper multiple $mn$ ($m > 1$) of a perfect or abundant number $n$ is abundant',
          whyMove: 'Scale every positive divisor of $n$ by $m$ to collect $m\\sigma(n)$ inside $\\sigma(mn)$, and notice the extra divisor $1$ is missed.',
          lines: [
            {
              math: 'm > 1 \\implies \\text{scaling every positive divisor of } n \\text{ by } m \\text{ yields distinct divisors of } mn \\text{ that are all } \\ge m > 1',
              reason: 'Every scaled divisor is a multiple of $m$ and hence at least $m \\ge 2$, leaving $1$ as a genuine additional divisor of $mn$.',
            },
            {
              math: '\\sigma(mn) \\ge 1 + m\\sigma(n) \\ge 1 + 2mn > 2mn',
              reason: 'Summing $1$ together with the scaled divisors (whose sum is $m\\sigma(n)$) gives strict inequality $\\sigma(mn) > 2mn$ whenever $\\sigma(n) \\ge 2n$, forcing $mn$ to be abundant.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-def64-two-odd',
        label: 'Why is $945$ so large?',
        prompt: 'Using Step 1’s upper bound $\\sigma(p^k)/p^k < p/(p - 1)$, why can no odd integer with at most two distinct prime factors be abundant?',
        answer: 'For any odd prime powers $p^a q^b$ with $3 \\le p < q$, Theorem 6.2 gives $\\frac{\\sigma(p^a q^b)}{p^a q^b} < \\frac{p}{p - 1} \\cdot \\frac{q}{q - 1} \\le \\frac{3}{2} \\cdot \\frac{5}{4} = \\frac{15}{8} < 2$. Hence every odd abundant (or odd perfect) integer needs at least three distinct odd prime divisors.',
      },
    ],
    thinkPrompt: {
      question: 'Think: why can no proper divisor of a perfect number ever be perfect or abundant?',
      answer: 'By Step 2 of the proof above, if a proper divisor $d < n$ satisfied $\\sigma(d) \\ge 2d$, then its proper multiple $n = md$ ($m > 1$) would be strictly abundant ($\\sigma(n) > 2n$), contradicting $\\sigma(n) = 2n$. Therefore every proper divisor of a perfect number is strictly deficient.',
    },
  },

  '6/thm-6.19': {
    intuition: {
      kind: 'basic',
      text: 'For an odd perfect number $n$, the equation $\\sigma(n) = 2n$ shows that $2$ divides $\\sigma(n)$ once, never $4$ ($2 \\parallel \\sigma(n)$). Because the divisor sum of an odd prime power is odd precisely when its exponent is even, that single factor of $2$ can come from one prime power $p^\\alpha \\parallel n$ only, forcing every other prime exponent to be even (forming $m^2$) and locking both $p$ and $\\alpha$ to $1 \\pmod{4}$.',
    },
    statementFlow: {
      label: 'Euler’s Odd Perfect Form:',
      subtitle: 'necessary prime-power structure whenever $n$ is odd and $\\sigma(n) = 2n$',
      rows: [
        {
          badge: 'Form',
          title: 'Special Prime + Square',
          highlight: true,
          parts: [
            { type: 'pill', math: 'n \\text{ odd},\\; \\sigma(n) = 2n', tone: 'blue' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: 'n = p^\\alpha m^2 \\; (p \\text{ prime},\\; p \\nmid m)', tone: 'green' },
          ],
        },
        {
          badge: 'Mod 4',
          title: 'Two Mod-$4$ Locks',
          parts: [
            { type: 'pill', math: 'p \\equiv 1 \\pmod{4}', tone: 'gold' },
            { type: 'connector', text: 'and' },
            { type: 'pill', math: '\\alpha \\equiv 1 \\pmod{4}', tone: 'violet' },
            { type: 'connector', text: 'hence' },
            { type: 'pill', math: 'n \\equiv 1 \\pmod{4}', tone: 'blue' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'How $v_2(\\sigma(q^e))$ filters odd prime powers $q^e \\parallel n$',
      caption: 'Because $v_2(\\sigma(n)) = \\sum v_2(\\sigma(q^e)) = 1$, every prime power in $m^2$ must contribute $v_2 = 0$, while the lone special prime power $p^\\alpha$ must contribute $v_2 = 1$.',
      headers: ['Case for $(q, e)$', 'Concrete $q^e$', '$\\sigma(q^e)$', '$v_2(\\sigma(q^e))$', 'Role in $n = p^\\alpha m^2$'],
      rows: [
        { cells: ['$e$ even (any odd $q$)', '$7^2 = 49$', '$57$', '$0$ (odd)', 'Allowed in the square part $m^2$'] },
        { cells: ['$q \\equiv 3 \\pmod{4}$, $e$ odd', '$7^1 = 7$', '$8 = 2^3$', '$3 \\ge 2$', 'Forbidden: $4 \\mid (1 + q) \\mid \\sigma(q^e)$'] },
        { cells: ['$q \\equiv 1 \\pmod{4}$, $e \\equiv 3 \\pmod{4}$', '$13^3 = 2197$', '$2380 = 4 \\cdot 595$', '$2 \\ge 2$', 'Forbidden: $\\sigma(q^e) \\equiv e + 1 \\equiv 0 \\pmod{4}$'] },
        { cells: ['$q \\equiv 1 \\pmod{4}$, $e \\equiv 1 \\pmod{4}$', '$13^1,\\; 5^5$', '$14,\\; 3906 = 2 \\cdot 1953$', '$1$', 'Allowed as Euler’s special prime power $p^\\alpha$'], highlight: true },
      ],
      footer: 'Adding $v_2$ across all prime powers $q_i^{e_i} \\parallel n$ shows that having two odd exponents or violating $p \\equiv \\alpha \\equiv 1 \\pmod{4}$ immediately forces $v_2(\\sigma(n)) \\ge 2$, contradicting $v_2(2n) = 1$.',
    },
    example: {
      heading: 'Test odd candidates against Euler’s $2$-adic valuation screen:',
      setupMath: 'n_1 = 7 \\cdot 3^2 \\cdot 5^2, \\qquad n_2 = 13^3 \\cdot 3^2, \\qquad n_3 = 5 \\cdot 3^2 \\cdot 7^2 = 2205',
      branches: [
        {
          pillMath: 'v_2(\\sigma(n_1)) = v_2(8 \\cdot 13 \\cdot 31) = 3, \\qquad v_2(\\sigma(n_2)) = v_2(2380 \\cdot 13) = 2',
          pillTone: 'red',
          label: 'both $n_1$ ($p = 7 \\equiv 3$) and $n_2$ ($\\alpha = 3 \\equiv 3$) violate $v_2(\\sigma(n)) = 1$',
        },
        {
          pillMath: '\\sigma(2205) = 6 \\cdot 13 \\cdot 57 = 4446 \\implies v_2(\\sigma(2205)) = 1,\\; \\text{yet } 4446 \\ne 4410',
          pillTone: 'gold',
          label: '$n_3$ passes Euler’s necessary form ($5^1 \\cdot 21^2$) yet is abundant, not perfect',
        },
      ],
      conclusion: {
        connector: 'show',
        pillMath: 'v_2(\\sigma(n)) = 1 \\text{ is necessary, not sufficient}',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'For the odd integer $n = 11 \\cdot 3^2 \\cdot 5^2$, compute the exact $2$-adic valuation $v_2(\\sigma(n))$ (the exponent of $2$ dividing $\\sigma(n)$):',
        inputPrefix: '$v_2(\\sigma(n)) =$',
        acceptedAnswers: ['2'],
        correctFeedback: 'Correct: $\\sigma(11) = 12 = 2^2 \\cdot 3$, while $\\sigma(9) = 13$ and $\\sigma(25) = 31$ are odd, so $v_2(\\sigma(n)) = 2 + 0 + 0 = 2 > 1$, immediately disqualifying $n$.',
        wrongFeedback: 'Compute $\\sigma(11) = 12$, $\\sigma(9) = 13$, and $\\sigma(25) = 31$, then count factors of $2$ in their product.',
        revealAnswer: 'Answer: $2$. By Theorem 6.2, $\\sigma(11 \\cdot 3^2 \\cdot 5^2) = 12 \\cdot 13 \\cdot 31$, and since $13, 31$ are odd while $12 = 4 \\cdot 3$, we get $v_2(\\sigma(n)) = 2$.',
      },
    },
    proof: {
      eyebrow: 'Exact 2-Divisibility Accounting (Thm 2.13) + Prime-Power Formula (Thm 6.2)',
      title: 'Proof of Euler’s Odd Perfect Number Structure Theorem',
      tone: 'violet',
      steps: [
        {
          heading: '1. Pin exact $2$-divisibility $2 \\parallel \\sigma(n)$',
          whyMove: 'Compare powers of $2$ on both sides of $\\sigma(n) = 2n$ so the product formula for $\\sigma(n)$ leaves room for only a single even factor.',
          lines: [
            {
              math: 'n \\text{ odd}, \\quad \\sigma(n) = 2n \\implies n > 1 \\;\\land\\; \\sigma(n) = 2n \\equiv 2 \\pmod{4} \\quad (2 \\parallel \\sigma(n))',
              reason: 'Since $\\sigma(1) = 1 \\ne 2$ and $n$ is odd, $2$ divides $2n$ once and $4 \\nmid 2n$.',
            },
            {
              math: '\\sigma(n) = \\prod_{q^e \\parallel n} \\sigma(q^e) \\equiv 2 \\pmod{4} \\implies \\exists!\\, p^\\alpha \\parallel n:\\; 2 \\parallel \\sigma(p^\\alpha),\\quad \\forall\\, q^e \\parallel n \\;(q \\ne p):\\; 2 \\nmid \\sigma(q^e)',
              reason: 'A product of integers is divisible by $2$ but not by $4$ only when one factor is congruent to $2 \\pmod{4}$ and all other factors are odd (Thm 6.2).',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Use the parity of $\\sigma(q^e)$ to force $n = p^\\alpha m^2$',
          whyMove: 'Reduce $\\sigma(q^e) = 1 + q + \\cdots + q^e$ modulo $2$ so each summand becomes $1$, tying the parity of $\\sigma(q^e)$ directly to $e + 1$.',
          lines: [
            {
              math: 'q \\text{ odd} \\implies \\sigma(q^e) = 1 + q + q^2 + \\cdots + q^e \\equiv 1 + 1 + \\cdots + 1 = e + 1 \\pmod{2}',
              reason: 'Every power of an odd prime is odd, so $\\sigma(q^e)$ has the same parity as its count $e + 1$ of terms.',
            },
            {
              math: '2 \\nmid \\sigma(q^e) \\iff 2 \\mid e, \\qquad 2 \\parallel \\sigma(p^\\alpha) \\implies 2 \\nmid \\alpha \\implies n = p^\\alpha m^2 \\; (p \\nmid m)',
              reason: 'Every prime $q \\ne p$ dividing $n$ carries an even exponent, grouping into a square $m^2$ coprime to $p$, while $\\alpha$ is odd.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Rule out $p \\equiv 3 \\pmod{4}$ and $\\alpha \\equiv 3 \\pmod{4}$ modulo $4$',
          whyMove: 'Factor $(1 + p)$ out of $\\sigma(p^\\alpha)$ for odd $\\alpha$ to forbid $p \\equiv 3 \\pmod{4}$, then reduce $\\sigma(p^\\alpha)$ modulo $4$ with $p \\equiv 1 \\pmod{4}$.',
          lines: [
            {
              math: '\\alpha \\text{ odd} \\implies \\sigma(p^\\alpha) = (1 + p)\\bigl(1 + p^2 + \\cdots + p^{\\alpha - 1}\\bigr)',
              reason: 'Pairing consecutive terms $(1 + p) + p^2(1 + p) + \\cdots + p^{\\alpha - 1}(1 + p)$ extracts the factor $1 + p$.',
            },
            {
              math: 'p \\equiv 3 \\pmod{4} \\implies 4 \\mid (1 + p) \\mid \\sigma(p^\\alpha) \\;(\\text{contradicts } 2 \\parallel \\sigma(p^\\alpha)) \\implies p \\equiv 1 \\pmod{4}',
              reason: 'Since $p$ is odd and $4 \\nmid \\sigma(p^\\alpha)$, $4$ cannot divide $1 + p$, forcing $p \\equiv 1 \\pmod{4}$.',
            },
            {
              math: 'p \\equiv 1 \\pmod{4} \\implies \\sigma(p^\\alpha) = 1 + p + \\cdots + p^\\alpha \\equiv \\alpha + 1 \\pmod{4}; \\quad \\sigma(p^\\alpha) \\equiv 2 \\pmod{4} \\implies \\alpha \\equiv 1 \\pmod{4}',
              reason: 'With $2 \\parallel \\sigma(p^\\alpha)$ giving $\\sigma(p^\\alpha) \\equiv 2 \\pmod{4}$, we obtain $\\alpha + 1 \\equiv 2 \\pmod{4}$, so $\\alpha \\equiv 1 \\pmod{4}$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm619-nmod4',
        label: 'Check the global residue:',
        prompt: 'Why does Euler’s structure $n = p^\\alpha m^2$ ($p \\equiv \\alpha \\equiv 1 \\pmod{4}$, $m$ odd) immediately imply $n \\equiv 1 \\pmod{4}$?',
        answer: 'Since $m$ is odd, $m^2 \\equiv 1 \\pmod{4}$ (in fact $m^2 \\equiv 1 \\pmod{8}$). Combined with $p \\equiv 1 \\pmod{4}$, we get $n = p^\\alpha m^2 \\equiv 1^\\alpha \\cdot 1 = 1 \\pmod{4}$. Thus no integer congruent to $3 \\pmod{4}$ can be an odd perfect number.',
      },
    ],
    thinkPrompt: {
      question: 'Think: do the primes $q \\mid m$ in the square part $m^2$ also have to satisfy $q \\equiv 1 \\pmod{4}$?',
      answer: 'No. Any odd prime $q \\equiv 3 \\pmod{4}$ with an even exponent $e$ is completely compatible with odd $\\sigma(q^e)$ because $\\sigma(q^e) = 1 + q + \\cdots + q^e$ has an odd number $e + 1$ of odd terms and is therefore odd regardless of $q \\bmod 4$. Euler’s $1 \\pmod{4}$ lock restricts only the special prime $p$.',
    },
  },

  '6/lem-6.6': {
    intuition: {
      kind: 'key-tip',
      text: 'Mersenne numbers $M_n = 2^n - 1$ inherit algebraic divisibility straight from their exponents: composite $n$ factors $M_n$, $\\gcd$ pulls inside the exponent via Euclidean descent, and when $p$ is an odd prime, Bézout’s Identity and Fermat’s Little Theorem pin every prime divisor $q \\mid M_p$ to $q \\equiv 1 \\pmod{2p}$ while $2^{(p+1)/2}$ makes $2$ a square modulo $q$, severely pruning trial divisors.',
    },
    statementFlow: {
      label: 'Three Mersenne Laws:',
      subtitle: 'for $M_n = 2^n - 1$ ($n \\ge 1$)',
      rows: [
        {
          badge: '(1)',
          title: 'Necessary Primality',
          parts: [
            { type: 'pill', math: 'M_n = 2^n - 1 \\text{ prime}', tone: 'blue' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: 'n \\text{ prime}', tone: 'green' },
            { type: 'connector', text: '(converse false: $M_{11} = 23 \\cdot 89$)' },
          ],
        },
        {
          badge: '(2)',
          title: 'Exponent GCD Law',
          parts: [
            { type: 'pill', math: '\\gcd(M_a, M_b) = M_{\\gcd(a, b)}', tone: 'gold' },
            { type: 'connector', text: 'for all $a, b \\ge 1$' },
          ],
        },
        {
          badge: '(3)',
          title: 'Prime Divisor Form',
          highlight: true,
          parts: [
            { type: 'pill', math: 'p \\text{ odd prime},\\; q \\text{ prime},\\; q \\mid M_p', tone: 'blue' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: 'q \\equiv 1 \\pmod{2p} \\;\\land\\; q \\equiv \\pm 1 \\pmod{8}', tone: 'violet' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'step-ladder',
      heading: 'Pruning trial divisors of $M_{23} = 2^{23} - 1 = 8388607$ down to the very first candidate',
      caption: 'Naive trial division up to $\\sqrt{8388607} \\approx 2896$ tests $418$ primes; Lemma 6.6(3) hits a factor on the first surviving prime.',
      arrowLabel: 'filter',
      nodes: [
        { math: 'p = 23 \\text{ odd prime}', sublabel: 'start with $M_{23}$', tone: 'blue' },
        { math: 'q = 46k + 1', sublabel: 'forces $q \\in \\{47, 139, 277, \\dots\\}$', tone: 'gold' },
        { math: 'q \\equiv \\pm 1 \\pmod{8}', sublabel: '$47 \\equiv 7 \\pmod{8}$ passes', tone: 'violet' },
        { math: '47 \\mid M_{23}', sublabel: '$8388607 = 47 \\cdot 178481$', tone: 'green' },
      ],
      footer: 'Check $47 \\mid 2^{23} - 1$ directly: $2^6 = 64 \\equiv 17$, $2^{12} \\equiv 289 \\equiv 7$, $2^{24} \\equiv 49 \\equiv 2 \\pmod{47}$, and canceling $2$ leaves $2^{23} \\equiv 1 \\pmod{47}$.',
    },
    example: {
      heading: 'Apply both the GCD law and the prime-divisor filter on fresh indices:',
      setupMath: '\\gcd(M_{15}, M_{25}) \\qquad \\text{and} \\qquad M_{29} = 2^{29} - 1 = 536870911',
      branches: [
        {
          pillMath: '\\gcd(2^{15} - 1,\\; 2^{25} - 1) = 2^{\\gcd(15, 25)} - 1 = 2^5 - 1 = 31',
          pillTone: 'blue',
          label: 'Part (2) evaluates the $\\gcd$ of two large Mersenne numbers from $\\gcd(15, 25) = 5$',
        },
        {
          pillMath: 'q \\mid M_{29} \\implies q = 58k + 1 \\;\\land\\; q \\equiv \\pm 1 \\pmod{8} \\implies q = 233 \\mid M_{29}',
          pillTone: 'gold',
          label: '$k = 1, 2, 3$ give $59$ ($\\equiv 3 \\bmod 8$), $117$, $175$ (composite); $k = 4$ yields $233 \\mid M_{29}$',
        },
      ],
      conclusion: {
        connector: 'deliver',
        pillMath: '\\gcd(M_{15}, M_{25}) = 31, \\qquad 233 \\mid M_{29}',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'Compute $\\gcd(2^{16} - 1,\\; 2^{28} - 1)$ without expanding either number:',
        inputPrefix: '$\\gcd =$',
        acceptedAnswers: ['15'],
        correctFeedback: 'Correct: $\\gcd(16, 28) = 4$, so Lemma 6.6(2) gives $\\gcd(M_{16}, M_{28}) = M_4 = 2^4 - 1 = 15$.',
        wrongFeedback: 'Apply Lemma 6.6(2): compute $d = \\gcd(16, 28)$, then evaluate $2^d - 1$.',
        revealAnswer: 'Answer: $15$. Since $\\gcd(16, 28) = 4$, we have $\\gcd(2^{16} - 1, 2^{28} - 1) = 2^4 - 1 = 15$.',
      },
    },
    proof: {
      eyebrow: 'Geometric Factorization + Lem 1.17 + Bézout (Thm 1.7) & FLT (Thm 5.1)',
      title: 'Proof of the Three Mersenne Constraints',
      tone: 'blue',
      steps: [
        {
          heading: '1. Factor $M_{ab}$ for composite exponents and apply Lemma 1.17 for $\\gcd(M_a, M_b)$',
          whyMove: 'Treat $2^{ab} - 1$ as $(2^a)^b - 1$ so a nontrivial factor splits off immediately whenever $a, b > 1$.',
          lines: [
            {
              math: 'n = ab \\; (a, b > 1) \\implies 2^{ab} - 1 = (2^a - 1)\\bigl(2^{a(b-1)} + 2^{a(b-2)} + \\cdots + 1\\bigr)',
              reason: 'Because $a, b \\ge 2$, both factors satisfy $2^a - 1 \\ge 3$ and $2^{a(b-1)} + \\cdots + 1 > 2^a \\ge 4$, so $M_{ab}$ is composite (and $M_1 = 1$ is not prime).',
            },
            {
              math: '\\gcd(2^a - 1,\\; 2^b - 1) = 2^{\\gcd(a, b)} - 1 = M_{\\gcd(a, b)}',
              reason: 'This is the base-$2$ specialization of the index Euclidean descent identity in Lemma 1.17.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Pin $q \\equiv 1 \\pmod{2p}$ using Bézout’s Identity and Fermat’s Little Theorem',
          whyMove: 'Combine $2^p \\equiv 1 \\pmod{q}$ with $2^{q-1} \\equiv 1 \\pmod{q}$ via Bézout’s Identity (Thm 1.7) so assuming $p \\nmid (q - 1)$ would force $2 \\equiv 1 \\pmod{q}$.',
          lines: [
            {
              math: 'q \\mid (2^p - 1) \\implies q \\ge 3 \\text{ odd prime},\\; 2^p \\equiv 1 \\pmod{q},\\; \\text{and } 2^{q-1} \\equiv 1 \\pmod{q}',
              reason: 'Since $M_p$ is odd, $q \\ge 3$ is coprime to $2$ (so $2$ is invertible mod $q$, Def 4.11), and Fermat’s Little Theorem (Thm 5.1(a)) gives $2^{q-1} \\equiv 1 \\pmod{q}$.',
            },
            {
              math: 'p \\nmid (q - 1) \\implies \\gcd(p, q - 1) = 1 \\xrightarrow{\\text{Thm 1.7}} px + (q - 1)y = 1 \\implies 2 = (2^p)^x (2^{q-1})^y \\equiv 1 \\pmod{q}',
              reason: 'If $p \\nmid (q - 1)$, Bézout’s Identity yields $x, y \\in \\mathbb{Z}$ with $px + (q - 1)y = 1$, forcing $2 \\equiv 1 \\pmod{q}$ and contradicting $q \\ge 3$ (Part (2) gives the same contradiction via $q \\mid 2^{\\gcd(p, q - 1)} - 1$).',
            },
            {
              math: 'p \\mid (q - 1) \\;\\land\\; 2 \\mid (q - 1) \\;\\land\\; \\gcd(2, p) = 1 \\xrightarrow{\\text{Thm 1.8(c)}} 2p \\mid (q - 1) \\iff q \\equiv 1 \\pmod{2p}',
              reason: 'Since $p$ is an odd prime and $q - 1$ is even, $\\gcd(2, p) = 1$ merges $2 \\mid (q - 1)$ and $p \\mid (q - 1)$ into $q \\equiv 1 \\pmod{2p}$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Exhibit an explicit square root of $2 \\pmod{q}$ to obtain $q \\equiv \\pm 1 \\pmod{8}$',
          whyMove: 'Multiply $2^p \\equiv 1 \\pmod{q}$ by $2$ so the exponent $p + 1$ becomes even, displaying $2$ as a square modulo $q$.',
          lines: [
            {
              math: 'p \\text{ odd} \\implies \\frac{p + 1}{2} \\in \\mathbb{N} \\quad \\text{and} \\quad \\bigl(2^{(p + 1)/2}\\bigr)^2 = 2^{p + 1} = 2 \\cdot 2^p \\equiv 2 \\pmod{q}',
              reason: 'Thus $2$ is a square modulo $q$ with explicit square root $2^{(p + 1)/2}$.',
            },
            {
              math: '\\left(\\frac{2}{q}\\right) = 1 \\xrightarrow{\\text{proved independently in Ch. 9, Thm 9.14}} q \\equiv \\pm 1 \\pmod{8}',
              reason: 'By the Second Supplement to Quadratic Reciprocity (proved independently in Ch. 9, Thm 9.14), $2$ is a square modulo odd prime $q$ precisely when $q \\equiv 1$ or $7 \\pmod{8}$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-lem66-coprime',
        label: 'Consequence for prime indices:',
        prompt: 'Why does Lemma 6.6(2) imply that any two distinct prime-indexed Mersenne numbers $M_p$ and $M_q$ ($p \\ne q$) share no prime factor?',
        answer: 'For distinct primes $p \\ne q$, we have $\\gcd(p, q) = 1$, so Lemma 6.6(2) gives $\\gcd(M_p, M_q) = M_1 = 2^1 - 1 = 1$. Picking one prime divisor from each $M_p$ gives an alternate proof of infinitely many primes (and every prime factor of $M_p$ satisfies $q > 2p$).',
      },
    ],
    thinkPrompt: {
      question: 'Think: why did part (3) require $p$ to be an odd prime, and what fails when $p = 2$?',
      answer: 'At $p = 2$, $M_2 = 2^2 - 1 = 3$ is prime itself with divisor $q = 3$. While $3 \\not\\equiv 1 \\pmod{4}$ and $3 \\not\\equiv \\pm 1 \\pmod{8}$, both steps fail for clear reasons: $\\gcd(2, p) = 2$ breaks merging $p \\mid (q - 1)$ with $2 \\mid (q - 1)$ into $2p \\mid (q - 1)$, and $(p + 1)/2 = 3/2$ is not an integer.',
    },
  },

  '6/thm-6.7': {
    intuition: {
      kind: 'basic',
      text: 'Prepending the harmless factor $1 = 2 - 1$ turns the product $F_0 F_1 \\cdots F_{n-1}$ into a chain reaction of difference-of-squares steps $(2^{2^k} - 1)(2^{2^k} + 1) = 2^{2^{k+1}} - 1$ that telescopes straight to $F_n - 2$. That gap of $2$ between odd numbers makes all Fermat numbers pairwise coprime, while for $n \\ge 2$ an explicit square root of $2$ modulo $p \\mid F_n$ upgrades Euler’s divisor filter to $p \\equiv 1 \\pmod{2^{n+2}}$.',
    },
    statementFlow: {
      label: 'Three Fermat Laws:',
      subtitle: 'for $F_n = 2^{2^n} + 1$ ($n \\ge 0$)',
      rows: [
        {
          badge: '(1)',
          title: 'Goldbach Product',
          highlight: true,
          parts: [
            { type: 'pill', math: '\\prod_{k=0}^{n-1} F_k = F_n - 2', tone: 'blue' },
            { type: 'connector', text: 'for all $n \\ge 1$' },
          ],
        },
        {
          badge: '(2)',
          title: 'Pairwise Coprimality',
          parts: [
            { type: 'pill', math: '0 \\le m < n', tone: 'gold' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: '\\gcd(F_m, F_n) = 1', tone: 'green' },
          ],
        },
        {
          badge: '(3)',
          title: 'Euler–Lucas Divisor Form',
          parts: [
            { type: 'pill', math: 'n \\ge 2,\\; p \\text{ prime},\\; p \\mid F_n', tone: 'blue' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: 'p \\equiv 1 \\pmod{2^{n+2}}', tone: 'violet' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'step-ladder',
      heading: 'Goldbach’s difference-of-squares chain collapsing $F_0 F_1 F_2 F_3$ into $F_4 - 2$',
      caption: 'Multiplying by $1 = 2 - 1$ doubles the exponent of $2$ at every step until $2^{16} - 1 = 65535 = F_4 - 2$ emerges.',
      arrowLabel: '× next $F_k$',
      nodes: [
        { math: '(2 - 1)(2 + 1) = 2^2 - 1 = 3', sublabel: 'after $F_0 = 3$', tone: 'blue' },
        { math: '(2^2 - 1)(2^2 + 1) = 2^4 - 1 = 15', sublabel: 'after $F_1 = 5$', tone: 'gold' },
        { math: '(2^4 - 1)(2^4 + 1) = 2^8 - 1 = 255', sublabel: 'after $F_2 = 17$', tone: 'violet' },
        { math: '(2^8 - 1)(2^8 + 1) = 2^{16} - 1 = 65535', sublabel: '$= F_4 - 2$ ($F_4 = 65537$)', tone: 'green' },
      ],
      footer: 'Since $F_4 - F_0 F_1 F_2 F_3 = 2$, any common divisor of $F_4$ and an earlier $F_k$ divides $2$; because every $F_k$ is odd, that forces $\\gcd(F_k, F_4) = 1$.',
    },
    example: {
      heading: 'Verify Goldbach’s product at $n = 4$ and the Euler–Lucas form on $F_6 = 2^{64} + 1$:',
      setupMath: 'F_4 = 65537 \\qquad \\text{and} \\qquad F_6 = 2^{64} + 1',
      branches: [
        {
          pillMath: 'F_0 F_1 F_2 F_3 = 3 \\cdot 5 \\cdot 17 \\cdot 257 = 65535 = F_4 - 2',
          pillTone: 'blue',
          label: 'Goldbach’s product guarantees $F_4$ is coprime to $3, 5, 17,$ and $257$',
        },
        {
          pillMath: 'p \\mid F_6 \\implies p \\equiv 1 \\pmod{2^8 = 256}; \\qquad 274177 = 1071 \\cdot 256 + 1 \\mid F_6',
          pillTone: 'gold',
          label: 'Landry’s prime factor $274177$ of $F_6$ satisfies $274177 \\equiv 1 \\pmod{256}$',
        },
      ],
      conclusion: {
        connector: 'confirm',
        pillMath: '\\gcd(F_k, F_4) = 1 \\; (k < 4), \\qquad 256 \\mid (274177 - 1)',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'By Theorem 6.7(3), every prime divisor $p$ of $F_4 = 65537$ satisfies $p = 64k + 1$ ($2^{4+2} = 64$). Find the smallest prime of the form $64k + 1$ ($k \\ge 1$) to test below $\\sqrt{65537} \\approx 256.002$:',
        inputPrefix: '$p =$',
        acceptedAnswers: ['193'],
        correctFeedback: 'Correct: $k = 1$ gives $65 = 5 \\cdot 13$, $k = 2$ gives $129 = 3 \\cdot 43$, and $k = 3$ gives $193$ (prime). Checking $65537 = 339(193) + 110$ rules out $193$, and $k = 4$ gives $257 > \\sqrt{65537}$, so one division certifies $F_4 = 65537$ is prime.',
        wrongFeedback: 'Test $64k + 1$ for $k = 1, 2, 3$ and eliminate composite numbers ($5 \\mid 65$, $3 \\mid 129$).',
        revealAnswer: 'Answer: $193$. Testing $64k + 1$ yields $65 = 5 \\cdot 13$, $129 = 3 \\cdot 43$, and $193$ (prime), the lone candidate prime below $\\sqrt{65537}$.',
      },
    },
    proof: {
      eyebrow: 'Telescoping Product + FLT (Thm 5.1) + Elementary $\\sqrt{2} \\pmod{p}$',
      title: 'Proof of Goldbach’s Identity, Coprimality, and the Euler–Lucas Congruence',
      tone: 'green',
      steps: [
        {
          heading: '1. Telescope $\\prod_{k=0}^{n-1} F_k = F_n - 2$ and deduce pairwise coprimality',
          whyMove: 'Insert $1 = 2^{2^0} - 1$ at the front of the product so $(2^{2^k} - 1)(2^{2^k} + 1) = 2^{2^{k+1}} - 1$ cascades through all $n$ factors.',
          lines: [
            {
              math: '\\prod_{k=0}^{n-1} F_k = (2 - 1)(2 + 1)(2^2 + 1)\\cdots(2^{2^{n-1}} + 1) = 2^{2^n} - 1 = F_n - 2',
              reason: 'Inductively, $(2^{2^k} - 1)(2^{2^k} + 1) = 2^{2^{k+1}} - 1$ advances $k$ from $0$ to $n - 1$, proving part (1).',
            },
            {
              math: 'm < n \\implies \\gcd(F_m, F_n) \\mid F_m \\mid (F_n - 2) \\;\\land\\; \\gcd(F_m, F_n) \\mid F_n \\implies \\gcd(F_m, F_n) \\mid 2 \\implies \\gcd(F_m, F_n) = 1',
              reason: 'Since every $F_k = 2^{2^k} + 1$ is odd, the lone odd positive divisor of $2$ is $1$, proving part (2) (and Pólya’s infinitude of primes).',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Pin the multiplicative order of $2$ modulo $p \\mid F_n$ to $2^{n+1}$',
          whyMove: 'Square $2^{2^n} \\equiv -1 \\pmod{p}$ to reach $1$, then combine with Fermat’s Little Theorem via Lemma 6.6(2) so $2^{n+1} \\mid (p - 1)$.',
          lines: [
            {
              math: 'p \\mid (2^{2^n} + 1) \\implies p \\text{ odd},\\; 2^{2^n} \\equiv -1 \\not\\equiv 1 \\pmod{p},\\; 2^{2^{n+1}} \\equiv 1 \\pmod{p}',
              reason: 'Because $p$ is odd, $-1 \\not\\equiv 1 \\pmod{p}$ while squaring yields $2^{2^{n+1}} \\equiv (-1)^2 = 1 \\pmod{p}$.',
            },
            {
              math: 'p \\mid \\gcd(2^{2^{n+1}} - 1,\\; 2^{p - 1} - 1) \\xrightarrow{\\text{Thm 5.1, Lem 6.6(2)}} 2^{\\gcd(2^{n+1},\\, p - 1)} \\equiv 1 \\pmod{p} \\implies 2^{n+1} \\mid (p - 1)',
              reason: 'Every proper divisor of $2^{n+1}$ divides $2^n$, where $2^{2^n} \\equiv -1 \\pmod{p}$, forcing $\\gcd(2^{n+1}, p - 1) = 2^{n+1}$ (so $2^{n+1} \\mid (p - 1)$).',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Construct an elementary square root of $2 \\pmod{p}$ for $n \\ge 2$ to gain one more factor of $2$',
          whyMove: 'Set $a = 2^{2^{n-2}}$ (using $n \\ge 2$ so $a^4 = 2^{2^n} \\equiv -1$) and square $a(a^2 - 1)$ to obtain $2 \\pmod{p}$ without Quadratic Reciprocity.',
          lines: [
            {
              math: 'a := 2^{2^{n-2}}; \\qquad n \\ge 2 \\implies a \\in \\mathbb{N},\\; a^4 = 2^{2^n} \\equiv -1 \\pmod{p}',
              reason: 'The hypothesis $n \\ge 2$ ensures $2^{n-2} \\ge 1$ is an integer, giving a fourth root of $-1$ modulo $p$.',
            },
            {
              math: '\\bigl(a(a^2 - 1)\\bigr)^2 = a^2(a^4 - 2a^2 + 1) \\equiv a^2(-1 - 2a^2 + 1) = -2a^4 \\equiv 2 \\pmod{p}',
              reason: 'Substituting $a^4 \\equiv -1$ cancels $-1 + 1$ and turns $-2a^4$ into $+2$, also ensuring $p \\nmid a(a^2 - 1)$.',
            },
            {
              math: '2^{(p - 1)/2} \\equiv \\bigl(a(a^2 - 1)\\bigr)^{p - 1} \\equiv 1 \\pmod{p} \\xrightarrow{\\text{Lem 6.6(2)}} 2^{n+1} \\mid \\frac{p - 1}{2} \\implies 2^{n+2} \\mid (p - 1)',
              reason: 'Combining $2^{(p-1)/2} \\equiv 1$ with $2^{2^{n+1}} \\equiv 1$ via Lemma 6.6(2) (and $2^{2^n} \\equiv -1$) forces $2^{n+1}$ to divide $(p - 1)/2$, proving $p \\equiv 1 \\pmod{2^{n+2}}$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm67-polyapf',
        label: 'Connect to Chapter 2:',
        prompt: 'How does Theorem 6.7(2) give a two-line proof that there are infinitely many primes?',
        answer: 'Every Fermat number $F_n = 2^{2^n} + 1 \\ge 3$ has at least one prime divisor $p_n$ (Thm 2.7). Because $\\gcd(F_m, F_n) = 1$ for all $m < n$, the primes $p_0, p_1, p_2, \\dots$ are pairwise distinct, yielding an infinite sequence of primes.',
      },
    ],
    thinkPrompt: {
      question: 'Think: why does Theorem 6.7(3)’s congruence $p \\equiv 1 \\pmod{2^{n+2}}$ fail at $n = 0$ and $n = 1$?',
      answer: 'At $n = 0$, $F_0 = 3 \\not\\equiv 1 \\pmod{4}$, and at $n = 1$, $F_1 = 5 \\not\\equiv 1 \\pmod{8}$. In Step 3, constructing the integer $a = 2^{2^{n-2}}$ requires $n - 2 \\ge 0$ (namely $n \\ge 2$); for $n = 1$, $p = 5$ satisfies only $2^{1+1} = 4 \\mid (5 - 1)$, not $8 \\mid (5 - 1)$, because $2$ is not a square modulo $5$.',
    },
  },

  '6/thm-6.20': {
    intuition: {
      kind: 'key-tip',
      text: 'This capstone brings together the two sharpest prime-divisor screens of Chapter 6 (Euler–Fermat for $M_p$ and Euler–Lucas for $F_n$, exemplified by Euler’s two-identity proof of $641 \\mid F_5$) and crowns them with Pepin’s Test, which turns a single chain of $2^n - 1$ squarings of $3 \\pmod{F_n}$ into an exact primality criterion for every $F_n$ ($n \\ge 1$).',
    },
    statementFlow: {
      label: 'Three Primality & Divisor Tools:',
      subtitle: 'combining Mersenne/Fermat factor screens with Pepin’s if-and-only-if test',
      rows: [
        {
          badge: '(1)',
          title: 'Mersenne Screen',
          parts: [
            { type: 'pill', math: 'p \\text{ odd prime},\\; q \\text{ prime},\\; q \\mid M_p', tone: 'blue' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: 'q \\equiv 1 \\pmod{2p} \\;\\land\\; q \\equiv \\pm 1 \\pmod{8}', tone: 'gold' },
          ],
        },
        {
          badge: '(2)',
          title: 'Fermat Screen',
          parts: [
            { type: 'pill', math: 'n \\ge 2,\\; p \\text{ prime},\\; p \\mid F_n', tone: 'blue' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: 'p \\equiv 1 \\pmod{2^{n+2}}', tone: 'violet' },
          ],
        },
        {
          badge: '(3)',
          title: 'Pepin’s Test ($n \\ge 1$)',
          highlight: true,
          parts: [
            { type: 'pill', math: 'F_n = 2^{2^n} + 1 \\text{ prime}', tone: 'green' },
            { type: 'connector', text: '⇔', tone: 'accent' },
            { type: 'pill', math: '3^{(F_n - 1)/2} \\equiv -1 \\pmod{F_n}', tone: 'red' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'step-ladder',
      heading: 'Running Pepin’s squaring chain on $F_3 = 2^8 + 1 = 257$ ($(F_3 - 1)/2 = 128 = 2^7$)',
      caption: 'Seven repeated squarings modulo $257$ land directly on $256 \\equiv -1 \\pmod{257}$, certifying that $F_3 = 257$ is prime without trial division.',
      arrowLabel: 'sq mod $257$',
      nodes: [
        { math: '3^1 = 3', sublabel: '$j = 0$', tone: 'blue' },
        { math: '3^2 = 9,\\; 3^4 = 81', sublabel: '$j = 1, 2$', tone: 'blue' },
        { math: '3^8 \\equiv 136', sublabel: '$j = 3$: $6561 = 25(257) + 136$', tone: 'gold' },
        { math: '3^{16} \\equiv -8,\\; 3^{32} \\equiv 64', sublabel: '$j = 4, 5$: $136^2 = 72(257) - 8$', tone: 'violet' },
        { math: '3^{64} \\equiv -16,\\; 3^{128} \\equiv -1', sublabel: '$j = 6, 7$: $(-16)^2 = 256 \\equiv -1$', tone: 'green' },
      ],
      footer: 'Because $3^{128} \\equiv -1 \\pmod{257}$ forces $\\operatorname{ord}_p(3) = 256$ for every prime $p \\mid 257$, we get $256 \\mid (p - 1)$, forcing $p \\ge 257$ and proving $257$ prime.',
    },
    example: {
      heading: 'Apply Pepin’s test to $F_3 = 257$ and Euler’s $641$ trick in parallel:',
      setupMath: 'F_3 = 257 \\quad (\\text{prime}) \\qquad \\text{vs.} \\qquad F_5 = 2^{32} + 1 \\quad (\\text{composite})',
      branches: [
        {
          pillMath: '3^{(257 - 1)/2} = 3^{128} \\equiv (-16)^2 = 256 \\equiv -1 \\pmod{257}',
          pillTone: 'green',
          label: 'Pepin’s test certifies $F_3 = 257$ prime in $7$ modular squarings',
        },
        {
          pillMath: '641 = 5 \\cdot 2^7 + 1 = 5^4 + 2^4 \\implies 5^4 \\cdot 2^{28} \\equiv 1 \\;\\land\\; 5^4 \\equiv -2^4 \\implies 641 \\mid F_5',
          pillTone: 'gold',
          label: 'Euler–Lucas pins candidates to $128k + 1$; at $k = 5$, two decompositions prove $641 \\mid F_5$',
        },
      ],
      conclusion: {
        connector: 'certify',
        pillMath: 'F_3 \\text{ prime}, \\qquad 641 \\mid F_5',
        pillTone: 'blue',
      },
      interactiveCheck: {
        promptText: 'Run Pepin’s test on $F_1 = 2^2 + 1 = 5$: compute the least nonnegative residue of $3^{(F_1 - 1)/2} = 3^2$ modulo $5$:',
        inputPrefix: '$3^2 \\bmod 5 =$',
        acceptedAnswers: ['4'],
        correctFeedback: 'Correct: $3^2 = 9 \\equiv 4 \\equiv -1 \\pmod{5}$, satisfying Pepin’s criterion and confirming $F_1 = 5$ is prime.',
        wrongFeedback: 'Compute $(F_1 - 1)/2 = (5 - 1)/2 = 2$ and reduce $3^2 = 9$ modulo $5$.',
        revealAnswer: 'Answer: $4$. Since $(F_1 - 1)/2 = 2$, we obtain $3^2 = 9 \\equiv 4 \\equiv -1 \\pmod{5}$, certifying $F_1 = 5$ prime.',
      },
    },
    proof: {
      eyebrow: 'Lucas’s Converse (Thm 5.19) + Euler’s 641 Check + Ch. 9 Reciprocity',
      title: 'Proof of Euler’s $641 \\mid F_5$ Factorization and Pepin’s Primality Test',
      tone: 'red',
      steps: [
        {
          heading: '1. Combine Lemma 6.6(3) and Theorem 6.7(3), and prove $641 \\mid F_5$ algebraically',
          whyMove: 'Express $641$ in two ways, as $5 \\cdot 2^7 + 1$ and as $5^4 + 2^4$, so eliminating $5^4$ modulo $641$ yields $2^{32} \\equiv -1$ with no long division.',
          lines: [
            {
              math: 'q \\mid M_p \\xrightarrow{\\text{Lem 6.6(3)}} q \\equiv 1 \\pmod{2p},\\; q \\equiv \\pm 1 \\pmod{8}; \\qquad p \\mid F_n \\xrightarrow{\\text{Thm 6.7(3)}} p \\equiv 1 \\pmod{2^{n+2}}',
              reason: 'Parts (1) and (2) assemble the Mersenne and Fermat divisor filters already proved in Lemma 6.6 and Theorem 6.7.',
            },
            {
              math: '641 = 5 \\cdot 2^7 + 1 \\implies 5 \\cdot 2^7 \\equiv -1 \\pmod{641} \\implies 5^4 \\cdot 2^{28} \\equiv (-1)^4 = 1 \\pmod{641}',
              reason: 'Raising $5 \\cdot 2^7 \\equiv -1$ to the fourth power introduces $5^4$ alongside $2^{28}$.',
            },
            {
              math: '641 = 5^4 + 2^4 \\implies 5^4 \\equiv -2^4 \\pmod{641} \\implies -2^4 \\cdot 2^{28} = -2^{32} \\equiv 1 \\pmod{641} \\implies 641 \\mid F_5',
              reason: 'Substituting $5^4 \\equiv -2^4$ produces $2^{32} + 1 \\equiv 0 \\pmod{641}$, proving $F_5$ is composite.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Pepin’s Test Sufficiency ($\\Leftarrow$): $3^{(F_n - 1)/2} \\equiv -1 \\pmod{F_n}$ forces $F_n$ prime',
          whyMove: 'Because $F_n - 1 = 2^{2^n}$ has $2$ as its unique prime factor, Lucas’s Converse of FLT (Thm 5.19(1)) certifies $F_n$ prime immediately; reducing modulo any prime $p \\mid F_n$ confirms the same via Thm 5.1 and Lem 1.17.',
          lines: [
            {
              math: 'n \\ge 1 \\implies F_n \\ge 5; \\qquad 3^{(F_n - 1)/2} \\equiv -1 \\not\\equiv 1 \\pmod{F_n},\\quad 3^{F_n - 1} \\equiv (-1)^2 = 1 \\pmod{F_n}',
              reason: 'Since $2$ is the sole prime dividing $F_n - 1 = 2^{2^n}$, both hypotheses of Lucas’s Converse of FLT (Thm 5.19(1)) hold, proving $F_n$ prime directly.',
            },
            {
              math: 'p \\mid F_n \\implies p \\mid \\gcd(3^{2^{2^n}} - 1,\\; 3^{p - 1} - 1) \\xrightarrow{\\text{Thm 5.1(a), Lem 1.17}} 3^{\\gcd(2^{2^n},\\, p - 1)} \\equiv 1 \\pmod{p}',
              reason: 'Direct check without invoking Thm 5.19: any prime divisor $p \\mid F_n$ satisfies $p \\nmid 3$ and $3^{2^{2^n - 1}} \\equiv -1 \\not\\equiv 1 \\pmod{p}$.',
            },
            {
              math: '2^{2^n} = F_n - 1 \\mid (p - 1) \\;\\land\\; p \\mid F_n \\implies F_n - 1 \\le p - 1 \\implies p = F_n \\text{ is prime}',
              reason: 'Every proper divisor of $2^{2^n}$ divides $2^{2^n - 1}$, forcing $(F_n - 1) \\mid (p - 1)$ and hence $p = F_n$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Pepin’s Test Necessity ($\\Rightarrow$): $F_n$ prime ($n \\ge 1$) forces $3^{(F_n - 1)/2} \\equiv -1 \\pmod{F_n}$',
          whyMove: 'Pin down $F_n \\bmod 4$ and $F_n \\bmod 3$ for $n \\ge 1$ so Quadratic Reciprocity evaluates $\\left(\\frac{3}{F_n}\\right) = -1$ uniformly.',
          lines: [
            {
              math: 'n \\ge 1 \\implies 4 \\mid 2^{2^n} \\implies F_n \\equiv 1 \\pmod{4}; \\qquad 2^{2^n} = 4^{2^{n-1}} \\equiv 1 \\pmod{3} \\implies F_n \\equiv 2 \\pmod{3}',
              reason: 'In particular $F_n \\equiv 5 \\pmod{12}$, so $F_n \\ne 3$ and $3 \\nmid F_n$.',
            },
            {
              math: 'F_n \\text{ prime} \\xrightarrow{\\text{proved in Ch. 9, Thm 9.12, 9.15}} 3^{(F_n - 1)/2} \\equiv \\left(\\frac{3}{F_n}\\right) = \\left(\\frac{F_n}{3}\\right) = \\left(\\frac{2}{3}\\right) = -1 \\pmod{F_n}',
              reason: 'Euler’s Criterion and Quadratic Reciprocity (proved independently in Ch. 9, Thm 9.12, 9.15) flip $\\left(\\frac{3}{F_n}\\right)$ without sign change because $F_n \\equiv 1 \\pmod{4}$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm620-base5',
        label: 'Alternative bases for Pepin:',
        prompt: 'Does base $5$ also work in Pepin’s test for $n \\ge 2$? Check $F_n \\bmod 5$ for $n \\ge 2$.',
        answer: 'For $n \\ge 2$, $4 \\mid 2^n$, so $2^{2^n} = (2^4)^{2^{n-2}} = 16^{2^{n-2}} \\equiv 1 \\pmod{5}$, giving $F_n \\equiv 2 \\pmod{5}$. Since $F_n \\equiv 1 \\pmod{4}$, Quadratic Reciprocity gives $\\left(\\frac{5}{F_n}\\right) = \\left(\\frac{F_n}{5}\\right) = \\left(\\frac{2}{5}\\right) = -1$, so $5^{(F_n - 1)/2} \\equiv -1 \\pmod{F_n}$ also works for every $n \\ge 2$ (excluding $F_1 = 5$).',
      },
    ],
    thinkPrompt: {
      question: 'Think: why must Pepin’s test $3^{(F_n - 1)/2} \\equiv -1 \\pmod{F_n}$ explicitly exclude $n = 0$?',
      answer: 'At $n = 0$, $F_0 = 2^{2^0} + 1 = 3$ is prime, yet the test base $3$ divides $F_0$ itself, giving $3^{(3 - 1)/2} = 3^1 \\equiv 0 \\not\\equiv -1 \\pmod{3}$. For $n \\ge 1$, $F_n \\equiv 2 \\pmod{3}$ ensures $\\gcd(3, F_n) = 1$.',
    },
  },

  '6/def-6.8': {
    intuition: {
      kind: 'basic',
      text: 'A multiplicative function respects the prime-power decomposition of every integer: knowing $f(p^e)$ on single prime powers fixes $f(n)$ everywhere. Completely multiplicative functions go one step further and obey $f(p^e) = f(p)^e$ even on non-coprime inputs, so knowing $f(p)$ on primes alone determines the entire function.',
    },
    statementFlow: {
      label: 'Two Multiplicativity Levels:',
      subtitle: 'for a not-identically-zero arithmetic function $f : \\mathbb{N} \\to \\mathbb{C}$',
      rows: [
        {
          badge: '(1)',
          title: 'Multiplicative',
          highlight: true,
          parts: [
            { type: 'pill', math: '\\gcd(m, n) = 1', tone: 'blue' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: 'f(mn) = f(m)f(n)', tone: 'green' },
            { type: 'connector', text: 'uniquely fixed by' },
            { type: 'pill', math: 'f(p^e) \\; (e \\ge 1)', tone: 'gold' },
          ],
        },
        {
          badge: '(2)',
          title: 'Completely Multiplicative',
          parts: [
            { type: 'pill', math: '\\forall\\, m, n \\in \\mathbb{N}', tone: 'violet' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: 'f(mn) = f(m)f(n)', tone: 'green' },
            { type: 'connector', text: 'uniquely fixed by' },
            { type: 'pill', math: 'f(p)', tone: 'gold' },
          ],
        },
      ],
      caption: 'Every nonzero multiplicative function automatically satisfies $f(1) = 1$; because $f(p_1^{e_1} \\cdots p_r^{e_r}) = \\prod_{i=1}^r f(p_i^{e_i})$ for distinct primes $p_i$ and $e_i \\ge 1$, two multiplicative functions agree everywhere once they agree on every prime power $p^e$ ($e \\ge 1$).',
    },
    visualLab: {
      kind: 'property-grid',
      heading: 'Testing four functions on coprime ($36 = 4 \\cdot 9$) vs non-coprime ($9 = 3 \\cdot 3$) products',
      cards: [
        {
          math: '\\operatorname{id}_1(n) = n:\\quad 3 \\cdot 3 = 9',
          label: 'Completely multiplicative: splits across every pair $(m, n)$, coprime or not (also $\\mathbf{1}$, $\\operatorname{id}_k$, $\\varepsilon$).',
          tone: 'green',
        },
        {
          math: '\\lambda(n) = (-1)^{\\Omega(n)}:\\quad \\lambda(3)\\lambda(3) = (-1)(-1) = +1 = \\lambda(9)',
          label: 'Completely multiplicative: $\\Omega(mn) = \\Omega(m) + \\Omega(n)$ holds for all $m, n \\in \\mathbb{N}$.',
          tone: 'violet',
        },
        {
          math: '\\sigma(36) = 7 \\cdot 13 = 91,\\quad \\sigma(9) = 13 \\ne 16 = \\sigma(3)^2',
          label: 'Multiplicative only: splits across $\\gcd(4, 9) = 1$, fails on $3 \\cdot 3$ (same for $\\tau, \\sigma_k, \\varphi, 2^{\\omega}$).',
          tone: 'blue',
        },
        {
          math: 'h(n) = \\tau(n) + \\sigma(n):\\quad h(1) = 1 + 1 = 2 \\ne 1',
          label: 'Not multiplicative: the sum of two multiplicative functions fails normalization already at $n = 1$.',
          tone: 'red',
        },
      ],
    },
    example: {
      heading: 'Contrast $g(n) = 2^{\\omega(n)}$ (multiplicative only) with $\\lambda(n) = (-1)^{\\Omega(n)}$ (completely multiplicative):',
      setupMath: 'g(n) = 2^{\\omega(n)} \\qquad \\text{vs.} \\qquad \\lambda(n) = (-1)^{\\Omega(n)}',
      branches: [
        {
          pillMath: 'g(36) = g(4)g(9) = 2 \\cdot 2 = 4, \\qquad g(4) = 2 \\ne 4 = g(2)g(2)',
          pillTone: 'blue',
          label: '$\\omega(mn) = \\omega(m) + \\omega(n)$ only when $\\gcd(m, n) = 1$, so $g$ is multiplicative only',
        },
        {
          pillMath: '\\lambda(4) = (-1)^2 = +1 = (-1)(-1) = \\lambda(2)\\lambda(2), \\qquad \\lambda(12) = \\lambda(4)\\lambda(3) = -1',
          pillTone: 'gold',
          label: '$\\Omega(mn) = \\Omega(m) + \\Omega(n)$ unconditionally, making $\\lambda$ completely multiplicative',
        },
      ],
      conclusion: {
        connector: 'separate',
        pillMath: '2^{\\omega} \\text{ mult. only}, \\qquad (-1)^{\\Omega} \\text{ comp. mult.}',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'Suppose $f$ is multiplicative (not necessarily completely multiplicative) with $f(2) = 3$, $f(4) = 7$, and $f(3) = 5$. Compute $f(12)$:',
        inputPrefix: '$f(12) =$',
        acceptedAnswers: ['35'],
        correctFeedback: 'Correct: since $\\gcd(4, 3) = 1$, we split $12 = 4 \\cdot 3$ to get $f(12) = f(4)f(3) = 7 \\cdot 5 = 35$ (not $f(2)^2 f(3) = 45$, because $\\gcd(2, 2) = 2 > 1$).',
        wrongFeedback: 'Keep the prime power $2^2 = 4$ intact: split $12 = 4 \\cdot 3$ where $\\gcd(4, 3) = 1$, rather than $2 \\cdot 2 \\cdot 3$.',
        revealAnswer: 'Answer: $35$. Because $\\gcd(4, 3) = 1$, multiplicativity gives $f(12) = f(4)f(3) = 7 \\cdot 5 = 35$.',
      },
    },
    proof: {
      eyebrow: 'FTA (Thm 2.7) + Induction on Distinct Prime Factors',
      title: 'Forced Normalization $f(1) = 1$ and the Prime-Power Splitting Principle',
      tone: 'blue',
      steps: [
        {
          heading: '1. Prove that every not-identically-zero multiplicative function satisfies $f(1) = 1$',
          whyMove: 'Pick a single input $n_0$ where $f(n_0) \\ne 0$ and use $\\gcd(n_0, 1) = 1$ to cancel $f(n_0)$.',
          lines: [
            {
              math: '\\exists\\, n_0 \\in \\mathbb{N}:\\; f(n_0) \\ne 0, \\qquad \\gcd(n_0, 1) = 1',
              reason: 'Definition 6.8 excludes the zero function, supplying at least one nonzero value $f(n_0)$.',
            },
            {
              math: 'f(n_0) = f(n_0 \\cdot 1) = f(n_0)\\,f(1) \\implies f(n_0)\\bigl(f(1) - 1\\bigr) = 0 \\implies f(1) = 1',
              reason: 'Dividing by the nonzero complex number $f(n_0)$ forces $f(1) = 1$ automatically.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Induct on $r$ to prove $f(p_1^{e_1} \\cdots p_r^{e_r}) = \\prod_{i=1}^r f(p_i^{e_i})$',
          whyMove: 'Peel off the last prime power $p_r^{e_r}$, which shares no prime factor with $p_1^{e_1} \\cdots p_{r-1}^{e_{r-1}}$.',
          lines: [
            {
              math: 'r = 0 \\; (n = 1):\\; f(1) = 1 = \\prod_{\\emptyset}; \\qquad r = 1:\\; f(p_1^{e_1}) = f(p_1^{e_1})',
              reason: 'Both base cases hold immediately (with the standard empty-product convention equal to $1$).',
            },
            {
              math: '\\gcd\\!\\left(\\prod_{i=1}^{r-1} p_i^{e_i},\\; p_r^{e_r}\\right) = 1 \\implies f\\!\\left(\\prod_{i=1}^r p_i^{e_i}\\right) = f\\!\\left(\\prod_{i=1}^{r-1} p_i^{e_i}\\right) f(p_r^{e_r}) = \\prod_{i=1}^r f(p_i^{e_i})',
              reason: 'Distinct primes make the prefix coprime to $p_r^{e_r}$, completing the induction step.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Deduce prime-power uniqueness and the completely multiplicative specialization',
          lines: [
            {
              math: 'f_1, f_2 \\text{ mult.} \\implies \\Bigl(f_1(n) = f_2(n) \\;\\forall\\, n \\iff f_1(p^e) = f_2(p^e) \\;\\forall\\, p \\text{ prime},\\; e \\ge 1\\Bigr)',
              reason: 'Since $f_1(1) = f_2(1) = 1$, matching on every prime power forces equal products across every factorization (Thm 2.7).',
            },
            {
              math: 'f \\text{ comp. mult.} \\implies f(p^e) = f(p)f(p^{e-1}) = \\cdots = f(p)^e \\implies f(n) = \\prod_{i=1}^r f(p_i)^{e_i}',
              reason: 'Without a coprimality guard, induction on $e$ collapses every prime power to $f(p)^e$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-def68-closure',
        label: 'Which operations preserve multiplicativity?',
        prompt: 'If $f$ and $g$ are multiplicative, why is their pointwise product $(f \\cdot g)(n) = f(n)g(n)$ multiplicative, whereas their sum $(f + g)(n)$ is never multiplicative?',
        answer: 'For $\\gcd(m, n) = 1$, $(f \\cdot g)(mn) = f(mn)g(mn) = f(m)f(n)g(m)g(n) = (f \\cdot g)(m)(f \\cdot g)(n)$ and $(f \\cdot g)(1) = 1 \\cdot 1 = 1$. In contrast, $(f + g)(1) = f(1) + g(1) = 2 \\ne 1$, violating the forced normalization $h(1) = 1$ immediately.',
      },
    ],
    thinkPrompt: {
      question: 'Think: why must Definition 6.8 require $f$ not to be identically zero?',
      answer: 'The constant zero function $z(n) = 0$ satisfies $z(mn) = 0 = z(m)z(n)$ for all $m, n$, yet $z(1) = 0 \\ne 1$. Excluding the zero function guarantees $f(1) = 1$ for every multiplicative function and ensures all multiplicative functions behave consistently under product decompositions.',
    },
  },

  '6/def-6.11': {
    intuition: {
      kind: 'basic',
      text: 'Dirichlet convolution $(f * g)(n) = \\sum_{ab = n} f(a)g(b)$ pairs complementary factors $a$ and $b$ of $n$, exactly mimicking how coefficients multiply when two formal Dirichlet series are multiplied together. Convolving with $\\mathbf{1}$ sums over all divisors, whereas convolving with $\\varepsilon$ leaves a function untouched.',
    },
    statementFlow: {
      label: 'Convolution & Building Blocks:',
      subtitle: 'combining arithmetic functions $f, g : \\mathbb{N} \\to \\mathbb{C}$ over factorizations $ab = n$',
      rows: [
        {
          badge: 'Def',
          title: 'Dirichlet Convolution',
          highlight: true,
          parts: [
            { type: 'pill', math: '(f * g)(n) = \\sum_{d \\mid n} f(d)\\, g\\!\\left(\\frac{n}{d}\\right) = \\sum_{ab = n} f(a)\\, g(b)', tone: 'blue' },
          ],
        },
        {
          badge: 'Atoms',
          title: 'Identity & Elementary Generators',
          parts: [
            { type: 'pill', math: '\\varepsilon(1) = 1,\\; \\varepsilon(n) = 0 \\; (n > 1)', tone: 'gold' },
            { type: 'connector', text: ',' },
            { type: 'pill', math: '\\mathbf{1}(n) = 1', tone: 'green' },
            { type: 'connector', text: ',' },
            { type: 'pill', math: '\\operatorname{id}_k(n) = n^k', tone: 'violet' },
          ],
        },
        {
          badge: 'Dict',
          title: 'Immediate Dictionary',
          parts: [
            { type: 'pill', math: '\\tau = \\mathbf{1} * \\mathbf{1}', tone: 'green' },
            { type: 'connector', text: ',' },
            { type: 'pill', math: '\\sigma_k = \\operatorname{id}_k * \\mathbf{1}', tone: 'gold' },
            { type: 'connector', text: ',' },
            { type: 'pill', math: '\\varphi * \\mathbf{1} = \\operatorname{id}', tone: 'blue' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Evaluating three convolutions simultaneously across all $6$ factorizations $ab = 12$',
      caption: 'The same $6$ ordered factorizations $(a, b)$ of $12$ produce $\\tau(12) = 6$, $\\sigma(12) = 28$, and $(\\operatorname{id} * \\operatorname{id})(12) = 72$.',
      headers: ['Ordered pair $(a, b)$', '$\\mathbf{1}(a)\\mathbf{1}(b)$', '$\\operatorname{id}(a)\\mathbf{1}(b)$', '$\\operatorname{id}(a)\\operatorname{id}(b)$', '$\\operatorname{id}(a)\\varepsilon(b)$'],
      rows: [
        { cells: ['$(1, 12)$', '$1$', '$1$', '$12$', '$0$'] },
        { cells: ['$(2, 6)$', '$1$', '$2$', '$12$', '$0$'] },
        { cells: ['$(3, 4)$', '$1$', '$3$', '$12$', '$0$'] },
        { cells: ['$(4, 3)$', '$1$', '$4$', '$12$', '$0$'] },
        { cells: ['$(6, 2)$', '$1$', '$6$', '$12$', '$0$'] },
        { cells: ['$(12, 1)$', '$1$', '$12$', '$12$', '$12$'] },
        { cells: ['Column sum at $n = 12$', '$\\tau(12) = 6$', '$\\sigma(12) = 28$', '$12\\,\\tau(12) = 72$', '$\\operatorname{id}(12) = 12$'], highlight: true },
      ],
      footer: 'Notice the last two columns: $(\\operatorname{id} * \\operatorname{id})(12) = 72 = 12\\,\\tau(12)$ differs sharply from the pointwise square $12^2 = 144$, and $\\varepsilon$ selects only the $(12, 1)$ row.',
    },
    example: {
      heading: 'Contrast convolving $\\tau$ with $\\mathbf{1}$ versus convolving $\\tau$ with $\\varepsilon$ at $n = 12$:',
      setupMath: 'n = 12 \\qquad (\\text{divisors } d \\in \\{1, 2, 3, 4, 6, 12\\},\\; \\tau(d) = 1, 2, 2, 3, 4, 6)',
      branches: [
        {
          pillMath: '(\\tau * \\mathbf{1})(12) = \\sum_{d \\mid 12} \\tau(d) = 1 + 2 + 2 + 3 + 4 + 6 = 18',
          pillTone: 'blue',
          label: 'convolving with $\\mathbf{1}$ sums $\\tau$ across all six divisors (this equals $\\mathbf{1} * \\mathbf{1} * \\mathbf{1}$, counting ordered triples $abc = 12$)',
        },
        {
          pillMath: '(\\tau * \\varepsilon)(12) = \\tau(12)\\varepsilon(1) + 0 = 6 = \\tau(12)',
          pillTone: 'gold',
          label: 'convolving with $\\varepsilon$ zeros out every term $d < 12$ and returns $\\tau(12)$ unchanged',
        },
      ],
      conclusion: {
        connector: 'contrast',
        pillMath: '(\\tau * \\mathbf{1})(12) = 18 \\ne 6 = (\\tau * \\varepsilon)(12)',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'Evaluate $(\\operatorname{id} * \\mathbf{1})(8) = \\sum_{ab = 8} a \\cdot 1$ directly over all ordered factorizations $ab = 8$:',
        inputPrefix: '$(\\operatorname{id} * \\mathbf{1})(8) =$',
        acceptedAnswers: ['15'],
        correctFeedback: 'Correct: the ordered pairs $(1, 8), (2, 4), (4, 2), (8, 1)$ give $1 + 2 + 4 + 8 = 15 = \\sigma(8)$.',
        wrongFeedback: 'List the four divisors $d \\mid 8$ ($1, 2, 4, 8$) and sum $\\operatorname{id}(d)\\mathbf{1}(8/d) = d$.',
        revealAnswer: 'Answer: $15$. Summing $\\operatorname{id}(d)\\mathbf{1}(8/d) = d$ over $d \\in \\{1, 2, 4, 8\\}$ gives $1 + 2 + 4 + 8 = 15 = \\sigma(8)$.',
      },
    },
    proof: {
      eyebrow: 'Direct Evaluation from Definition 6.11 & Gauss’s Identity (Thm 6.10)',
      title: 'Verification of the Identity Law $f * \\varepsilon = f$ and the Classical Dictionary',
      tone: 'blue',
      steps: [
        {
          heading: '1. Verify that $\\varepsilon$ acts as the two-sided identity for $*$',
          whyMove: 'Isolate the unique ordered factorization $ab = n$ where the argument of $\\varepsilon$ equals $1$; every other term multiplies by $0$.',
          lines: [
            {
              math: '(f * \\varepsilon)(n) = \\sum_{d \\mid n} f(d)\\,\\varepsilon\\!\\left(\\frac{n}{d}\\right) = f(n)\\,\\varepsilon(1) + \\sum_{\\substack{d \\mid n \\\\ d < n}} f(d) \\cdot 0 = f(n)',
              reason: 'Because $n/d = 1$ holds only when $d = n$, every proper divisor $d < n$ has $\\varepsilon(n/d) = 0$.',
            },
            {
              math: '(\\varepsilon * f)(n) = \\sum_{d \\mid n} \\varepsilon(d)\\,f\\!\\left(\\frac{n}{d}\\right) = \\varepsilon(1)\\,f(n) = f(n)',
              reason: 'Similarly, only the $d = 1$ term survives on the left, confirming $f * \\varepsilon = \\varepsilon * f = f$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Verify that convolution with $\\mathbf{1}$ is divisor summation, yielding $\\tau, \\sigma_k,$ and $\\varphi * \\mathbf{1}$',
          whyMove: 'Substitute $g = \\mathbf{1}$ into Definition 6.11 so $g(n/d) = 1$ disappears and every classical divisor sum turns into a product with $\\mathbf{1}$.',
          lines: [
            {
              math: '(f * \\mathbf{1})(n) = \\sum_{d \\mid n} f(d)\\,\\mathbf{1}\\!\\left(\\frac{n}{d}\\right) = \\sum_{d \\mid n} f(d)',
              reason: 'The constant value $\\mathbf{1}(n/d) = 1$ reduces convolution with $\\mathbf{1}$ to the divisor summatory function.',
            },
            {
              math: '(\\mathbf{1} * \\mathbf{1})(n) = \\sum_{d \\mid n} 1 = \\tau(n), \\qquad (\\operatorname{id}_k * \\mathbf{1})(n) = \\sum_{d \\mid n} d^k = \\sigma_k(n)',
              reason: 'Taking $f = \\mathbf{1}$ and $f = \\operatorname{id}_k$ reproduces Definition 6.1 directly.',
            },
            {
              math: '(\\varphi * \\mathbf{1})(n) = \\sum_{d \\mid n} \\varphi(d) \\xrightarrow{\\text{Thm 6.10}} n = \\operatorname{id}(n)',
              reason: 'Gauss’s identity (Thm 6.10) translates straight into the convolution equation $\\varphi * \\mathbf{1} = \\operatorname{id}$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-def611-prime-power',
        label: 'Test on a prime power:',
        prompt: 'What does $(f * g)(p^k)$ look like for a prime power $n = p^k$, and why is that form so convenient?',
        answer: 'The divisors of $p^k$ are $p^0, p^1, \\dots, p^k$ with complementary divisors $p^k, p^{k-1}, \\dots, p^0$, so $(f * g)(p^k) = \\sum_{j=0}^k f(p^j)g(p^{k-j})$. That is an ordinary polynomial-style Cauchy product in one index $j$, which often telescopes or evaluates as a geometric series.',
      },
    ],
    thinkPrompt: {
      question: 'Think: why is $(f * g)(n)$ almost never equal to the pointwise product $f(n)g(n)$?',
      answer: 'Pointwise multiplication evaluates $f$ and $g$ at $n$ alone, whereas Dirichlet convolution sums $f(a)g(b)$ over all $\\tau(n)$ ordered factorizations $ab = n$. For example, $(\\mathbf{1} \\cdot \\mathbf{1})(12) = 1 \\cdot 1 = 1$, whereas $(\\mathbf{1} * \\mathbf{1})(12) = \\tau(12) = 6$.',
    },
  },

  '6/def-6.13': {
    intuition: {
      kind: 'key-tip',
      text: 'The Möbius function $\\mu(n)$ assigns inclusion-exclusion signs to squarefree products of primes: $+1$ for an even number of distinct primes, $-1$ for an odd number, and $0$ the instant any prime square $p^2$ divides $n$. Because $\\mu(p^e) = 0$ for every $e \\ge 2$, any Möbius-weighted divisor sum of a multiplicative function ignores repeated prime powers and depends only on the distinct primes $p \\mid n$.',
    },
    statementFlow: {
      label: 'Definition & Prime-Power Rule:',
      subtitle: 'mapping $\\mu : \\mathbb{N} \\to \\{-1, 0, 1\\}$ via squarefree distinct-prime counts',
      rows: [
        {
          badge: 'Def',
          title: 'Three Cases for $\\mu(n)$',
          highlight: true,
          parts: [
            { type: 'pill', math: '\\mu(1) = 1', tone: 'blue' },
            { type: 'connector', text: ',' },
            { type: 'pill', math: '\\mu(p_1 \\cdots p_r) = (-1)^r \\; (p_i \\text{ distinct primes})', tone: 'green' },
            { type: 'connector', text: ',' },
            { type: 'pill', math: 'p^2 \\mid n \\Rightarrow \\mu(n) = 0', tone: 'red' },
          ],
        },
        {
          badge: 'Prime $p^e$',
          title: 'Unique Multiplicative Spec',
          parts: [
            { type: 'pill', math: '\\mu(p) = -1', tone: 'gold' },
            { type: 'connector', text: 'and' },
            { type: 'pill', math: '\\mu(p^e) = 0 \\; (e \\ge 2)', tone: 'red' },
          ],
        },
        {
          badge: 'Sqfree',
          title: 'Squarefree Indicator',
          parts: [
            { type: 'pill', math: '\\mu(n)^2 = 1', tone: 'violet' },
            { type: 'connector', text: '⇔', tone: 'accent' },
            { type: 'pill', math: 'n \\text{ is squarefree } (p^2 \\nmid n \\; \\forall\\, \\text{prime } p)', tone: 'blue' },
          ],
        },
      ],
      caption: 'Equivalently, $\\mu$ is the unique multiplicative function with $\\mu(p) = -1$ and $\\mu(p^e) = 0$ for every prime $p$ and integer $e \\ge 2$.',
    },
    visualLab: {
      kind: 'factor-overlap',
      heading: 'How $\\mu(d)$ partitions all $12$ positive divisors of $n = 60 = 2^2 \\cdot 3 \\cdot 5$',
      caption: 'Only the $2^3 = 8$ divisors of $\\operatorname{rad}(60) = 30$ survive; the $4$ multiples of $2^2 = 4$ carry $\\mu(d) = 0$ and drop out.',
      rows: [
        {
          label: '$\\mu(d) = +1$ (even):',
          items: [
            { math: '1', tone: 'green', highlight: true },
            { math: '6 = 2 \\cdot 3', tone: 'green', highlight: true },
            { math: '10 = 2 \\cdot 5', tone: 'green', highlight: true },
            { math: '15 = 3 \\cdot 5', tone: 'green', highlight: true },
          ],
          note: '$0$ or $2$ distinct primes',
        },
        {
          label: '$\\mu(d) = -1$ (odd):',
          items: [
            { math: '2', tone: 'blue', highlight: true },
            { math: '3', tone: 'blue', highlight: true },
            { math: '5', tone: 'blue', highlight: true },
            { math: '30 = 2 \\cdot 3 \\cdot 5', tone: 'blue', highlight: true },
          ],
          note: '$1$ or $3$ distinct primes',
        },
        {
          label: '$\\mu(d) = 0$ ($4 \\mid d$):',
          items: [
            { math: '4', tone: 'red' },
            { math: '12', tone: 'red' },
            { math: '20', tone: 'red' },
            { math: '60', tone: 'red' },
          ],
          note: 'divisible by $2^2$, eliminated',
        },
      ],
      takeawayMath: '\\sum_{d \\mid 60} \\mu(d)\\, g(d) = \\sum_{d \\mid 30} \\mu(d)\\, g(d) = \\bigl(1 - g(2)\\bigr)\\bigl(1 - g(3)\\bigr)\\bigl(1 - g(5)\\bigr)',
      takeawayNote: 'Replacing $60 = 2^2 \\cdot 3 \\cdot 5$ by its squarefree radical $\\operatorname{rad}(60) = 30$ leaves every Möbius-weighted divisor sum unchanged.',
    },
    example: {
      heading: 'Collapse a Möbius-weighted divisor sum via squarefree truncation:',
      setupMath: 'n = 72 = 2^3 \\cdot 3^2, \\qquad \\operatorname{rad}(72) = 2 \\cdot 3 = 6, \\qquad g(d) = d',
      branches: [
        {
          pillMath: '\\sum_{d \\mid 72} \\mu(d)\\, d = \\prod_{p \\in \\{2, 3\\}} (1 - p) = (1 - 2)(1 - 3) = (-1)(-2) = 2',
          pillTone: 'blue',
          label: 'product formula ignores exponents $3$ and $2$, using only the distinct primes $2$ and $3$',
        },
        {
          pillMath: '\\mu(1)(1) + \\mu(2)(2) + \\mu(3)(3) + \\mu(6)(6) = 1 - 2 - 3 + 6 = 2',
          pillTone: 'gold',
          label: 'direct check: the other $8$ divisors of $72$ are divisible by $4$ or $9$ and contribute $0$',
        },
      ],
      conclusion: {
        connector: 'match',
        pillMath: '\\sum_{d \\mid 72} \\mu(d)\\, d = 2',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'Compute $\\sum_{d \\mid 45} \\mu(d)\\, d$ using $\\prod_{p \\mid n}(1 - p)$ (note $45 = 3^2 \\cdot 5$):',
        inputPrefix: 'sum $=$',
        acceptedAnswers: ['8'],
        correctFeedback: 'Correct: the distinct primes dividing $45$ are $3$ and $5$, so $(1 - 3)(1 - 5) = (-2)(-4) = 8$, matching $1 - 3 - 5 + 15 = 8$.',
        wrongFeedback: 'Find the distinct prime divisors of $45 = 3^2 \\cdot 5$ (ignoring the exponent $2$ on $3$) and evaluate $\\prod_{p \\mid 45}(1 - p)$.',
        revealAnswer: 'Answer: $8$. Since $\\operatorname{rad}(45) = 3 \\cdot 5 = 15$, the sum equals $(1 - 3)(1 - 5) = (-2)(-4) = 8$.',
      },
    },
    proof: {
      eyebrow: 'Prime-Disjointness + Theorem 6.9 (Sum-over-Divisors)',
      title: 'Proof of Multiplicativity of $\\mu$ and the Squarefree Product Formula',
      tone: 'green',
      steps: [
        {
          heading: '1. Prove $\\mu$ is multiplicative on coprime pairs $\\gcd(m, n) = 1$',
          whyMove: 'Split into two cases according to whether either factor contains a squared prime, since $\\gcd(m, n) = 1$ prevents two single primes from merging into a square.',
          lines: [
            {
              math: '\\exists\\, p:\\; p^2 \\mid m \\;\\text{or}\\; p^2 \\mid n \\implies p^2 \\mid mn \\implies \\mu(mn) = 0 = \\mu(m)\\mu(n)',
              reason: 'A repeated prime in $m$ or $n$ remains repeated in $mn$, making both sides $0$.',
            },
            {
              math: 'm, n \\text{ squarefree},\\; \\gcd(m, n) = 1 \\implies mn \\text{ squarefree} \\;\\land\\; \\omega(mn) = \\omega(m) + \\omega(n)',
              reason: 'Coprimality ensures $m$ and $n$ share no prime factor, so $mn$ is squarefree and its distinct prime count adds.',
            },
            {
              math: '\\mu(mn) = (-1)^{\\omega(mn)} = (-1)^{\\omega(m) + \\omega(n)} = (-1)^{\\omega(m)}(-1)^{\\omega(n)} = \\mu(m)\\mu(n)',
              reason: 'Combined with $\\mu(1) = 1$, this proves $\\mu$ is multiplicative with $\\mu(p) = -1$ and $\\mu(p^e) = 0$ ($e \\ge 2$).',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Prove $\\sum_{d \\mid n} \\mu(d) g(d) = \\prod_{p \\mid n}(1 - g(p))$ for multiplicative $g$',
          whyMove: 'Note that the pointwise product $\\mu \\cdot g$ is multiplicative and vanishes on $p^e$ ($e \\ge 2$), then let Theorem 6.9 collapse the divisor sum on each prime power.',
          lines: [
            {
              math: '\\mu \\cdot g \\text{ is multiplicative}, \\qquad (\\mu \\cdot g)(1) = 1,\\; (\\mu \\cdot g)(p) = -g(p),\\; (\\mu \\cdot g)(p^e) = 0 \\; (e \\ge 2)',
              reason: 'Pointwise products of multiplicative functions are multiplicative (Def 6.8), and $\\mu(p^e) = 0$ zeros out every exponent $e \\ge 2$.',
            },
            {
              math: '\\sum_{d \\mid n} \\mu(d)\\, g(d) \\xrightarrow{\\text{Thm 6.9}} \\prod_{p^e \\parallel n} \\bigl(1 + \\mu(p)g(p) + \\mu(p^2)g(p^2) + \\cdots + \\mu(p^e)g(p^e)\\bigr) = \\prod_{p \\mid n} \\bigl(1 - g(p)\\bigr)',
              reason: 'Every prime power $p^e \\parallel n$ contributes the same factor $1 - g(p)$ regardless of $e \\ge 1$, depending only on $\\operatorname{rad}(n) = \\prod_{p \\mid n} p$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-def613-mu-sq',
        label: 'Check $\\mu(n)^2$:',
        prompt: 'Why is $\\mu(n)^2$ multiplicative, and what does $\\sum_{d \\mid n} \\mu(d)^2$ equal?',
        answer: 'Since $\\mu$ is multiplicative, $\\mu^2$ is multiplicative with $\\mu(1)^2 = 1$, $\\mu(p)^2 = 1$, and $\\mu(p^e)^2 = 0$ ($e \\ge 2$). By Theorem 6.9, $\\sum_{d \\mid n} \\mu(d)^2 = \\prod_{p \\mid n}(1 + 1) = 2^{\\omega(n)}$, counting the squarefree divisors of $n$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: why is $\\mu(n) = (-1)^{\\omega(n)}$ wrong, and on which numbers does it disagree with $\\mu(n)$?',
      answer: 'The formula $(-1)^{\\omega(n)}$ never equals $0$, whereas $\\mu(n) = 0$ on every integer divisible by a prime square ($4, 8, 9, 12, 16, 18, \\dots$). For instance, $12 = 2^2 \\cdot 3$ has $\\omega(12) = 2$ giving $(-1)^2 = +1$, yet $\\mu(12) = 0$ because $2^2 \\mid 12$.',
    },
  },

  '6/lem-6.14': {
    intuition: {
      kind: 'basic',
      text: 'Because $\\mu$ erases every divisor containing a squared prime, summing $\\mu(d)$ over all positive divisors of $n > 1$ reduces to summing alternating signs over all subsets of the $\\omega(n) \\ge 1$ distinct prime factors of $n$. The Binomial Theorem collapses that sum to $(1 - 1)^{\\omega(n)} = 0$, proving $\\mu = \\mathbf{1}^{-1}$ in the Dirichlet ring and turning $\\sum_{d \\mid n} \\mu(d)$ evaluated at a greatest common divisor into an exact coprimality detector.',
    },
    statementFlow: {
      label: 'Fundamental Identity & Inverse:',
      subtitle: 'equivalently $\\mu * \\mathbf{1} = \\varepsilon$ (so $\\mu = \\mathbf{1}^{-1}$ in $(\\mathcal{A}, +, *)$)',
      rows: [
        {
          badge: 'Sum',
          title: 'Vanishing Divisor Sum',
          highlight: true,
          parts: [
            { type: 'pill', math: '\\sum_{d \\mid n} \\mu(d) = \\varepsilon(n) = \\begin{cases} 1 & (n = 1), \\\\ 0 & (n > 1) \\end{cases}', tone: 'green' },
          ],
        },
        {
          badge: 'Ring',
          title: 'Dirichlet Inverse of $\\mathbf{1}$',
          parts: [
            { type: 'pill', math: '\\mu * \\mathbf{1} = \\varepsilon', tone: 'blue' },
            { type: 'connector', text: 'so' },
            { type: 'pill', math: '\\mu = \\mathbf{1}^{-1}', tone: 'violet' },
          ],
        },
        {
          badge: 'Boundary',
          title: 'Lone Nonzero Input',
          parts: [
            { type: 'pill', math: '\\sum_{d \\mid 1} \\mu(d) = 1', tone: 'gold' },
            { type: 'connector', text: 'vs' },
            { type: 'pill', math: '\\sum_{d \\mid n} \\mu(d) = 0 \\; (n > 1)', tone: 'blue' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Binomial cancellation across all $12$ divisors of $n = 90 = 2 \\cdot 3^2 \\cdot 5$ ($r = 3$ primes)',
      caption: 'Grouping squarefree divisors by subset size $k$ of $\\{2, 3, 5\\}$ displays $(1 - 1)^3 = 1 - 3 + 3 - 1 = 0$ directly.',
      headers: ['Divisor shell', 'Divisors $d \\mid 90$', 'Count', 'Weight $\\mu(d)$', 'Shell subtotal'],
      rows: [
        { cells: ['$k = 0$ primes', '$\\{1\\}$', '$\\binom{3}{0} = 1$', '$+1$', '$+1$'] },
        { cells: ['$k = 1$ prime', '$\\{2, 3, 5\\}$', '$\\binom{3}{1} = 3$', '$-1$', '$-3$'] },
        { cells: ['$k = 2$ primes', '$\\{6, 10, 15\\}$', '$\\binom{3}{2} = 3$', '$+1$', '$+3$'] },
        { cells: ['$k = 3$ primes', '$\\{30\\}$', '$\\binom{3}{3} = 1$', '$-1$', '$-1$'] },
        { cells: ['Non-squarefree ($9 \\mid d$)', '$\\{9, 18, 45, 90\\}$', '$4$', '$0$', '$0$'] },
        { cells: ['Grand total $\\sum_{d \\mid 90} \\mu(d)$', 'All $12$ divisors', '$12$', 'mixed', '$1 - 3 + 3 - 1 + 0 = 0$'], highlight: true },
      ],
      footer: 'Only when $r = 0$ ($n = 1$) is the binomial expansion $(1 - 1)^0$ replaced by the single $k = 0$ term $\\mu(1) = 1$.',
    },
    example: {
      heading: 'Watch the coprimality detector $\\sum_{d \\mid \\gcd(a, b)} \\mu(d)$ separate coprime and non-coprime pairs:',
      setupMath: '(a_1, b_1) = (14, 15) \\qquad \\text{vs.} \\qquad (a_2, b_2) = (18, 30)',
      branches: [
        {
          pillMath: '\\gcd(14, 15) = 1 \\implies \\sum_{d \\mid 14,\\; d \\mid 15} \\mu(d) = \\mu(1) = 1',
          pillTone: 'green',
          label: 'common divisors form $\\{1\\}$, so the detector outputs $1$ (coprime)',
        },
        {
          pillMath: '\\gcd(18, 30) = 6 \\implies \\sum_{d \\mid 6} \\mu(d) = \\mu(1) + \\mu(2) + \\mu(3) + \\mu(6) = 1 - 1 - 1 + 1 = 0',
          pillTone: 'blue',
          label: 'common divisors $\\{1, 2, 3, 6\\}$ cancel to $0$ (not coprime)',
        },
      ],
      conclusion: {
        connector: 'output',
        pillMath: '\\varepsilon(\\gcd(14, 15)) = 1, \\qquad \\varepsilon(\\gcd(18, 30)) = 0',
        pillTone: 'gold',
      },
      interactiveCheck: {
        promptText: 'Evaluate the sum $\\displaystyle \\sum_{d \\mid 42} \\mu(d) + \\sum_{d \\mid 1} \\mu(d)$ carefully (mind the $n = 1$ boundary):',
        inputPrefix: 'value $=$',
        acceptedAnswers: ['1'],
        correctFeedback: 'Correct: $\\sum_{d \\mid 42} \\mu(d) = 0$ (since $42 > 1$) while $\\sum_{d \\mid 1} \\mu(d) = \\mu(1) = 1$, giving $0 + 1 = 1$.',
        wrongFeedback: 'Check each term separately: $42 > 1$ gives $0$, whereas $n = 1$ gives $\\mu(1) = 1$, not $0$.',
        revealAnswer: 'Answer: $1$. By Lemma 6.14, $\\sum_{d \\mid 42} \\mu(d) = \\varepsilon(42) = 0$ and $\\sum_{d \\mid 1} \\mu(d) = \\varepsilon(1) = 1$, so their sum is $1$.',
      },
    },
    proof: {
      eyebrow: 'Squarefree Subset Bijection + Binomial Theorem (or Def 6.13 Product)',
      title: 'Proof of $\\mu * \\mathbf{1} = \\varepsilon$ and the Coprimality Detector',
      tone: 'green',
      steps: [
        {
          heading: '1. Check the base case $n = 1$',
          whyMove: 'Separate $n = 1$ first so every remaining integer $n > 1$ has at least one prime divisor ($\\omega(n) \\ge 1$).',
          lines: [
            {
              math: 'n = 1 \\implies \\sum_{d \\mid 1} \\mu(d) = \\mu(1) = 1 = \\varepsilon(1)',
              reason: 'The sole positive divisor of $1$ is $d = 1$ itself, matching $\\varepsilon(1) = 1$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Collapse $\\sum_{d \\mid n} \\mu(d)$ to $(1 - 1)^{\\omega(n)} = 0$ for every $n > 1$',
          whyMove: 'Drop non-squarefree divisors (where $\\mu(d) = 0$) and group the surviving $2^{\\omega(n)}$ squarefree divisors by their number of prime factors $k$.',
          lines: [
            {
              math: 'n > 1 \\implies \\omega(n) \\ge 1 \\quad \\text{and} \\quad \\sum_{d \\mid n} \\mu(d) = \\sum_{d \\mid \\operatorname{rad}(n)} \\mu(d)',
              reason: 'Every divisor $d \\mid n$ divisible by a prime square satisfies $\\mu(d) = 0$ and drops out, leaving only divisors of the squarefree radical $\\operatorname{rad}(n)$.',
            },
            {
              math: '\\sum_{d \\mid \\operatorname{rad}(n)} \\mu(d) = \\sum_{k = 0}^{\\omega(n)} \\binom{\\omega(n)}{k} (-1)^k = (1 - 1)^{\\omega(n)} = 0 = \\varepsilon(n)',
              reason: 'There are $\\binom{\\omega(n)}{k}$ squarefree divisors with $k$ distinct primes, each weighted $(-1)^k$; alternatively, Def 6.13 collapses the product over distinct primes to factors of $(1 - 1) = 0$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Record the ring identity $\\mu = \\mathbf{1}^{-1}$ and the coprimality detector',
          lines: [
            {
              math: '(\\mu * \\mathbf{1})(n) = \\sum_{d \\mid n} \\mu(d) = \\varepsilon(n) \\quad (\\forall\\, n \\in \\mathbb{N}) \\implies \\mu = \\mathbf{1}^{-1}',
              reason: 'By uniqueness of Dirichlet inverses (Thm 6.12(5)), $\\mu$ is the exact inverse of $\\mathbf{1}$ in $(\\mathcal{A}, +, *)$.',
            },
            {
              math: '\\varepsilon\\bigl(\\gcd(a, b)\\bigr) = \\sum_{d \\mid \\gcd(a, b)} \\mu(d) = \\sum_{\\substack{d \\mid a \\\\ d \\mid b}} \\mu(d)',
              reason: 'A positive integer $d$ divides $\\gcd(a, b)$ if and only if $d \\mid a$ and $d \\mid b$, replacing $\\gcd(a, b) = 1$ with linear divisibility conditions.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-lem614-count-coprime',
        label: 'Apply the detector:',
        prompt: 'How does substituting $\\varepsilon(\\gcd(k, n)) = \\sum_{d \\mid \\gcd(k, n)} \\mu(d)$ into $\\varphi(n) = \\sum_{k=1}^n \\varepsilon(\\gcd(k, n))$ derive $\\varphi(n) = \\sum_{d \\mid n} \\mu(d)\\frac{n}{d}$ in two lines?',
        answer: 'Swapping the order of summation gives $\\varphi(n) = \\sum_{k=1}^n \\sum_{d \\mid k,\\, d \\mid n} \\mu(d) = \\sum_{d \\mid n} \\mu(d) \\sum_{\\substack{1 \\le k \\le n \\\\ d \\mid k}} 1 = \\sum_{d \\mid n} \\mu(d)\\frac{n}{d}$, because there are exactly $n/d$ multiples of $d$ in $\\{1, \\dots, n\\}$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: what error happens if you write $\\sum_{d \\mid n} \\mu(d) = 0$ inside a proof without separating the $n = 1$ case?',
      answer: 'Dropping the $n = 1$ term $\\sum_{d \\mid 1} \\mu(d) = 1$ would make every Möbius-inverted sum collapse identically to $0$ instead of isolating $f(n)$. That lone surviving $1$ at $n = 1$ is precisely what extracts the target term in every sifting and inversion argument.',
    },
  },

  '6/thm-6.16': {
    intuition: {
      kind: 'basic',
      text: 'Once $\\tau = \\mathbf{1} * \\mathbf{1}$, $\\sigma_k = \\operatorname{id}_k * \\mathbf{1}$, and $\\varphi = \\operatorname{id} * \\mu$ are written in terms of the generators $\\mathbf{1}, \\operatorname{id}_k,$ and $\\mu = \\mathbf{1}^{-1}$, every classical identity becomes one-line ring algebra. Associativity and commutativity of $*$ replace long double-sum rearrangements with simple cancellation of $\\mathbf{1} * \\mu = \\varepsilon$.',
    },
    statementFlow: {
      label: 'Generator Algebra Dictionary:',
      subtitle: 'inside the commutative Dirichlet ring $(\\mathcal{A}, +, *)$ with $\\mu = \\mathbf{1}^{-1}$',
      rows: [
        {
          badge: '(1–3)',
          title: 'Möbius Inversions of $\\tau, \\sigma, \\sigma_k$',
          parts: [
            { type: 'pill', math: '\\tau * \\mu = \\mathbf{1}', tone: 'blue' },
            { type: 'connector', text: ',' },
            { type: 'pill', math: '\\sigma * \\mu = \\operatorname{id}', tone: 'gold' },
            { type: 'connector', text: ',' },
            { type: 'pill', math: '\\sigma_k * \\mu = \\operatorname{id}_k', tone: 'violet' },
          ],
        },
        {
          badge: '(4)',
          title: 'Euler’s Product via $\\mu$',
          highlight: true,
          parts: [
            { type: 'pill', math: '\\varphi = \\operatorname{id} * \\mu', tone: 'green' },
            { type: 'connector', text: 'yields', tone: 'accent' },
            { type: 'pill', math: '\\varphi(n) = n \\prod_{p \\mid n} \\left(1 - \\frac{1}{p}\\right)', tone: 'blue' },
          ],
        },
        {
          badge: '(5)',
          title: 'Cross-Convolutions',
          parts: [
            { type: 'pill', math: '\\varphi * \\tau = \\sigma', tone: 'gold' },
            { type: 'connector', text: 'and' },
            { type: 'pill', math: '(\\varphi * \\sigma)(n) = n\\,\\tau(n)', tone: 'violet' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'property-grid',
      heading: 'Verifying four Dirichlet ring identities numerically at $n = 12$',
      cards: [
        {
          math: '(\\tau * \\mu)(12) = 6 - 4 - 3 + 2 = 1 = \\mathbf{1}(12)',
          label: 'Part (1): only squarefree $d \\in \\{1, 2, 3, 6\\}$ survive with $\\tau(12/d) = 6, 4, 3, 2$.',
          tone: 'blue',
        },
        {
          math: '(\\sigma * \\mu)(12) = 28 - 12 - 7 + 3 = 12 = \\operatorname{id}(12)',
          label: 'Part (2): alternating sum of $\\sigma(12), \\sigma(6), \\sigma(4), \\sigma(2)$ recovers $12$.',
          tone: 'gold',
        },
        {
          math: '(\\varphi * \\tau)(12) = 1(6) + 1(4) + 2(3) + 2(2) + 2(2) + 4(1) = 28 = \\sigma(12)',
          label: 'Part (5a): $(\\varphi * \\mathbf{1}) * \\mathbf{1} = \\operatorname{id} * \\mathbf{1} = \\sigma$ without prime factorizations.',
          tone: 'green',
        },
        {
          math: '(\\varphi * \\sigma)(12) = 1(28) + 1(12) + 2(7) + 2(4) + 2(3) + 4(1) = 72 = 12 \\cdot 6',
          label: 'Part (5b): $(\\varphi * \\mathbf{1}) * \\operatorname{id} = \\operatorname{id} * \\operatorname{id}$ equals pointwise $n\\,\\tau(n) = 12 \\cdot 6$.',
          tone: 'violet',
        },
      ],
    },
    example: {
      heading: 'Verify both $\\varphi = \\operatorname{id} * \\mu$ and $(\\varphi * \\sigma)(n) = n\\,\\tau(n)$ at $n = 15$:',
      setupMath: 'n = 15 = 3 \\cdot 5 \\qquad (\\text{positive divisors } d \\in \\{1, 3, 5, 15\\})',
      branches: [
        {
          pillMath: '\\varphi(15) = \\mu(1)(15) + \\mu(3)(5) + \\mu(5)(3) + \\mu(15)(1) = 15 - 5 - 3 + 1 = 8',
          pillTone: 'blue',
          label: 'matches Euler’s product $15(1 - \\tfrac{1}{3})(1 - \\tfrac{1}{5}) = 15 \\cdot \\tfrac{2}{3} \\cdot \\tfrac{4}{5} = 8$',
        },
        {
          pillMath: '(\\varphi * \\sigma)(15) = 1(24) + 2(6) + 4(4) + 8(1) = 24 + 12 + 16 + 8 = 60 = 15 \\cdot 4',
          pillTone: 'gold',
          label: 'matches $15\\,\\tau(15) = 15 \\cdot 4 = 60$ via $(\\varphi * \\mathbf{1}) * \\operatorname{id} = \\operatorname{id} * \\operatorname{id}$',
        },
      ],
      conclusion: {
        connector: 'confirm',
        pillMath: '\\varphi(15) = 8, \\qquad (\\varphi * \\sigma)(15) = 60',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'Using Theorem 6.16(5), compute $\\displaystyle (\\varphi * \\sigma)(10) = \\sum_{d \\mid 10} \\varphi(d)\\,\\sigma\\!\\left(\\frac{10}{d}\\right)$:',
        inputPrefix: '$(\\varphi * \\sigma)(10) =$',
        acceptedAnswers: ['40'],
        correctFeedback: 'Correct: by Theorem 6.16(5), $(\\varphi * \\sigma)(10) = 10\\,\\tau(10) = 10 \\cdot 4 = 40$ (directly: $1(18) + 1(6) + 4(3) + 4(1) = 40$).',
        wrongFeedback: 'Apply $(\\varphi * \\sigma)(n) = n\\,\\tau(n)$ at $n = 10 = 2 \\cdot 5$, where $\\tau(10) = 4$.',
        revealAnswer: 'Answer: $40$. Since $\\tau(10) = 4$, Theorem 6.16(5) gives $(\\varphi * \\sigma)(10) = 10 \\cdot 4 = 40$.',
      },
    },
    proof: {
      eyebrow: 'Dirichlet Ring Laws (Thm 6.12) + Möbius Inversion (Thm 6.15) + Def 6.13',
      title: 'One-Line Algebraic Proofs of All Five Convolution Identities',
      tone: 'violet',
      steps: [
        {
          heading: '1. Invert $\\tau = \\mathbf{1} * \\mathbf{1}$, $\\sigma = \\operatorname{id} * \\mathbf{1}$, and $\\sigma_k = \\operatorname{id}_k * \\mathbf{1}$ by convolving with $\\mu$',
          whyMove: 'Multiply each defining equation on the right by $\\mu = \\mathbf{1}^{-1}$ so associativity cancels $\\mathbf{1} * \\mu = \\varepsilon$.',
          lines: [
            {
              math: '\\tau * \\mu = (\\mathbf{1} * \\mathbf{1}) * \\mu = \\mathbf{1} * (\\mathbf{1} * \\mu) = \\mathbf{1} * \\varepsilon = \\mathbf{1}',
              reason: 'Associativity (Thm 6.12(2)) and $\\mathbf{1} * \\mu = \\varepsilon$ (Lem 6.14) prove part (1) in one line.',
            },
            {
              math: '\\sigma_k * \\mu = (\\operatorname{id}_k * \\mathbf{1}) * \\mu = \\operatorname{id}_k * (\\mathbf{1} * \\mu) = \\operatorname{id}_k \\quad (k = 1 \\implies \\sigma * \\mu = \\operatorname{id})',
              reason: 'The exact same cancellation establishes parts (2) and (3) simultaneously.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Invert Gauss’s identity $\\varphi * \\mathbf{1} = \\operatorname{id}$ to recover Euler’s product formula',
          whyMove: 'Factor $n$ out of $(\\operatorname{id} * \\mu)(n) = \\sum_{d \\mid n} \\mu(d)(n/d)$ so the remaining sum matches Def 6.13’s squarefree product for $d \\mapsto 1/d$.',
          lines: [
            {
              math: '\\varphi * \\mathbf{1} = \\operatorname{id} \\xrightarrow{\\text{Thm 6.15}} \\varphi = \\operatorname{id} * \\mu \\iff \\varphi(n) = \\sum_{d \\mid n} \\mu(d)\\,\\frac{n}{d}',
              reason: 'Applying Möbius inversion to Gauss’s identity (Thm 6.10) isolates $\\varphi$ directly.',
            },
            {
              math: '\\varphi(n) = n \\sum_{d \\mid n} \\frac{\\mu(d)}{d} \\xrightarrow{\\text{Def 6.13}} n \\prod_{p \\mid n} \\left(1 - \\frac{1}{p}\\right)',
              reason: 'Because $d \\mapsto 1/d$ is completely multiplicative, Definition 6.13 collapses $\\sum_{d \\mid n} \\mu(d)/d$ into $\\prod_{p \\mid n}(1 - 1/p)$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Regroup factors by associativity to prove $\\varphi * \\tau = \\sigma$ and $(\\varphi * \\sigma)(n) = n\\,\\tau(n)$',
          whyMove: 'Replace $\\tau$ by $\\mathbf{1} * \\mathbf{1}$ and $\\sigma$ by $\\mathbf{1} * \\operatorname{id}$ so $\\varphi$ pairs with $\\mathbf{1}$ into $\\operatorname{id}$.',
          lines: [
            {
              math: '\\varphi * \\tau = \\varphi * (\\mathbf{1} * \\mathbf{1}) = (\\varphi * \\mathbf{1}) * \\mathbf{1} = \\operatorname{id} * \\mathbf{1} = \\sigma',
              reason: 'Associativity collapses $\\varphi * \\mathbf{1} = \\operatorname{id}$ without touching a single divisor index.',
            },
            {
              math: '\\varphi * \\sigma = \\varphi * (\\mathbf{1} * \\operatorname{id}) = (\\varphi * \\mathbf{1}) * \\operatorname{id} = \\operatorname{id} * \\operatorname{id}',
              reason: 'Commutativity and associativity reduce $\\varphi * \\sigma$ cleanly to the self-convolution $\\operatorname{id} * \\operatorname{id}$.',
            },
            {
              math: '(\\operatorname{id} * \\operatorname{id})(n) = \\sum_{d \\mid n} d \\cdot \\frac{n}{d} = \\sum_{d \\mid n} n = n\\,\\tau(n) = (\\operatorname{id} \\cdot \\tau)(n)',
              reason: 'Every divisor term equals the constant $n$, summing over all $\\tau(n)$ divisors to $n\\,\\tau(n)$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm616-general',
        label: 'Test your generator fluency:',
        prompt: 'Using the same ring algebra, what single expression simplifies $\\sigma * \\mu * \\tau$?',
        answer: 'Since $\\sigma * \\mu = \\operatorname{id}$ (part 2) and $\\tau = \\mathbf{1} * \\mathbf{1}$, we get $\\sigma * \\mu * \\tau = \\operatorname{id} * \\tau = \\operatorname{id} * \\mathbf{1} * \\mathbf{1} = \\sigma * \\mathbf{1}$, whose value at $n$ is $\\sum_{d \\mid n} \\sigma(d)$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: why is $(\\operatorname{id} * \\operatorname{id})(n) = n\\,\\tau(n)$ instead of $n^2$?',
      answer: 'In $(\\operatorname{id} * \\operatorname{id})(n) = \\sum_{ab = n} ab$, each ordered factorization $ab = n$ contributes $ab = n$, and there are $\\tau(n)$ such factorizations, totaling $n\\,\\tau(n)$. By contrast, the pointwise product $(\\operatorname{id} \\cdot \\operatorname{id})(n) = \\operatorname{id}(n)\\operatorname{id}(n) = n^2$ evaluates at $n$ alone without summing over divisors.',
    },
  },

  '6/thm-6.17': {
    intuition: {
      kind: 'basic',
      text: 'Dividing the ordered circle-point count $r_2(n)$ by the four unit symmetries of the Gaussian integers yields a multiplicative function $r_2(n)/4$ that counts Gaussian integers of norm $n$ up to units. Meanwhile the Dirichlet convolution $\\chi_4 * \\mathbf{1} = d_1 - d_3$ is also multiplicative and matches $r_2(n)/4$ on every prime power across $2$, primes congruent to $1 \\pmod{4}$, and primes congruent to $3 \\pmod{4}$.',
    },
    statementFlow: {
      label: 'Jacobi’s Two-Square Theorem:',
      subtitle: 'for every positive integer $n \\ge 1$, counting ordered signed pairs $(x, y) \\in \\mathbb{Z}^2$ on $x^2 + y^2 = n$',
      rows: [
        {
          badge: 'Formula',
          title: 'Convolution Excess',
          highlight: true,
          parts: [
            { type: 'pill', math: 'r_2(n) = 4(\\chi_4 * \\mathbf{1})(n) = 4\\bigl(d_1(n) - d_3(n)\\bigr)', tone: 'gold' },
          ],
        },
        {
          badge: 'Character',
          title: 'Mod-$4$ Indicator $\\chi_4$',
          parts: [
            { type: 'pill', math: '\\chi_4(m) = \\begin{cases} +1 & m \\equiv 1 \\pmod{4}, \\\\ -1 & m \\equiv 3 \\pmod{4}, \\\\ 0 & 2 \\mid m \\end{cases}', tone: 'blue' },
          ],
        },
        {
          badge: 'Norm',
          title: 'Normalized Multiplicativity',
          parts: [
            { type: 'pill', math: '\\frac{r_2(n)}{4} = d_1(n) - d_3(n) \\text{ is multiplicative}', tone: 'green' },
            { type: 'connector', text: 'with' },
            { type: 'pill', math: 'r_2(1) = 4', tone: 'violet' },
          ],
        },
      ],
      caption: 'Requires $n \\ge 1$: at $n = 0$, $x^2 + y^2 = 0$ has $r_2(0) = 1$ solution $(0, 0)$, outside the domain $\\mathbb{N} = \\mathbb{Z}_{>0}$ of $d_1, d_3$.',
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Matching $4(d_1(n) - d_3(n))$ against actual integer points on $x^2 + y^2 = n$',
      caption: 'Notice how $n = 21 = 3 \\cdot 7$ has $d_1(21) = 2$ and $d_3(21) = 2$ canceling cleanly to $r_2(21) = 0$, whereas $n = 90$ carries $3^2$ (even exponent) and survives with $r_2(90) = 8$.',
      headers: ['$n$ (factorization)', 'Divisors $\\equiv 1 \\pmod{4}$ ($d_1$)', 'Divisors $\\equiv 3 \\pmod{4}$ ($d_3$)', '$4(d_1 - d_3)$', 'Exact $(x, y) \\in \\mathbb{Z}^2$'],
      rows: [
        { cells: ['$10 = 2 \\cdot 5$', '$\\{1, 5\\}$ ($2$)', '$\\emptyset$ ($0$)', '$8$', '$(\\pm 3, \\pm 1),\\; (\\pm 1, \\pm 3)$'] },
        { cells: ['$21 = 3 \\cdot 7$', '$\\{1, 21\\}$ ($2$)', '$\\{3, 7\\}$ ($2$)', '$0$', 'None (odd exponents on $3, 7$)'] },
        { cells: ['$25 = 5^2$', '$\\{1, 5, 25\\}$ ($3$)', '$\\emptyset$ ($0$)', '$12$', '$(\\pm 5, 0), (0, \\pm 5), (\\pm 3, \\pm 4), (\\pm 4, \\pm 3)$'] },
        { cells: ['$65 = 5 \\cdot 13$', '$\\{1, 5, 13, 65\\}$ ($4$)', '$\\emptyset$ ($0$)', '$16$', '$(\\pm 8, \\pm 1), (\\pm 7, \\pm 4)$ and swaps'], highlight: true },
        { cells: ['$90 = 2 \\cdot 3^2 \\cdot 5$', '$\\{1, 5, 9, 45\\}$ ($4$)', '$\\{3, 15\\}$ ($2$)', '$8$', '$(\\pm 9, \\pm 3),\\; (\\pm 3, \\pm 9)$'] },
      ],
      footer: 'Wait before dividing $r_2(n)$ by $8$ to count unordered nonnegative representations: axis points like $(5, 0)$ and diagonal points like $(5, 5)$ have only $4$ signed/swapped symmetries rather than $8$.',
    },
    example: {
      heading: 'Count solutions to $x^2 + y^2 = 130$ and contrast with $x^2 + y^2 = 30$:',
      setupMath: 'n_1 = 130 = 2 \\cdot 5 \\cdot 13 \\qquad \\text{vs.} \\qquad n_2 = 30 = 2 \\cdot 3 \\cdot 5',
      branches: [
        {
          pillMath: '130:\\; d_1 = |\\{1, 5, 13, 65\\}| = 4,\\; d_3 = 0 \\implies r_2(130) = 4(4 - 0) = 16',
          pillTone: 'green',
          label: 'matches $130 = 11^2 + 3^2 = 9^2 + 7^2$ ($8 + 8 = 16$ ordered signed pairs)',
        },
        {
          pillMath: '30:\\; d_1 = |\\{1, 5\\}| = 2,\\; d_3 = |\\{3, 15\\}| = 2 \\implies r_2(30) = 4(2 - 2) = 0',
          pillTone: 'red',
          label: 'the lone factor $3^1 \\equiv 3 \\pmod{4}$ pairs every $1 \\pmod{4}$ divisor with a $3 \\pmod{4}$ multiple',
        },
      ],
      conclusion: {
        connector: 'yield',
        pillMath: 'r_2(130) = 16, \\qquad r_2(30) = 0',
        pillTone: 'gold',
      },
      interactiveCheck: {
        promptText: 'Using Jacobi’s formula $r_2(n) = 4(d_1(n) - d_3(n))$, compute the number $r_2(20)$ of ordered integer pairs $(x, y) \\in \\mathbb{Z}^2$ satisfying $x^2 + y^2 = 20$:',
        inputPrefix: '$r_2(20) =$',
        acceptedAnswers: ['8'],
        correctFeedback: 'Correct: the odd divisors of $20 = 2^2 \\cdot 5$ are $\\{1, 5\\}$, giving $d_1(20) = 2$ and $d_3(20) = 0$, so $r_2(20) = 4(2 - 0) = 8$, namely $(\\pm 4, \\pm 2)$ and $(\\pm 2, \\pm 4)$.',
        wrongFeedback: 'List only the odd positive divisors of $20$ (ignore $2, 4, 10, 20$), classify them modulo $4$, and compute $4(d_1 - d_3)$.',
        revealAnswer: 'Answer: $8$. For $20 = 2^2 \\cdot 5$, we have $d_1(20) = |\\{1, 5\\}| = 2$ and $d_3(20) = 0$, so $r_2(20) = 4(2 - 0) = 8$.',
      },
    },
    proof: {
      eyebrow: 'Multiplicative Reduction (Thm 6.12) + Prime Splitting in $\\mathbb{Z}[i]$ (proved independently in Ch. 9, Thm 9.18)',
      title: 'Proof of Jacobi’s Two-Square Counting Formula $r_2(n) = 4(d_1(n) - d_3(n))$',
      tone: 'gold',
      steps: [
        {
          heading: '1. Show $\\chi_4 * \\mathbf{1} = d_1 - d_3$ is multiplicative and evaluate it on every prime power $p^e$',
          whyMove: 'Verify that $\\chi_4$ is completely multiplicative so Theorem 6.12 reduces the entire comparison to the three prime classes $p = 2$, $p \\equiv 1 \\pmod{4}$, and $p \\equiv 3 \\pmod{4}$.',
          lines: [
            {
              math: '\\chi_4 \\text{ completely multiplicative} \\xrightarrow{\\text{Thm 6.12(6)}} \\chi_4 * \\mathbf{1} = d_1 - d_3 \\text{ is multiplicative}',
              reason: 'Checking products of residue classes modulo $4$ confirms $\\chi_4$ is completely multiplicative, so its convolution with $\\mathbf{1}$ is multiplicative.',
            },
            {
              math: '(\\chi_4 * \\mathbf{1})(2^e) = \\chi_4(1) = 1; \\qquad p \\equiv 1 \\pmod{4} \\implies (\\chi_4 * \\mathbf{1})(p^e) = 1 + 1 + \\cdots + 1 = e + 1',
              reason: 'Every positive power of $2$ is even ($\\chi_4 = 0$), while every power of $p \\equiv 1 \\pmod{4}$ stays $1 \\pmod{4}$.',
            },
            {
              math: 'p \\equiv 3 \\pmod{4} \\implies (\\chi_4 * \\mathbf{1})(p^e) = 1 - 1 + 1 - \\cdots + (-1)^e = \\begin{cases} 1 & 2 \\mid e, \\\\ 0 & 2 \\nmid e \\end{cases}',
              reason: 'Powers of $p \\equiv 3 \\pmod{4}$ alternate between $+1$ and $-1$, canceling completely when $e$ is odd.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Count norm-$n$ Gaussian integers modulo the $4$ units $\\{\\pm 1, \\pm i\\}$',
          whyMove: 'Represent each integer pair solving the two-square equation as a Gaussian integer $\\alpha = x + iy \\in \\mathbb{Z}[i]$ of norm $|\\alpha|^2 = n$: nearest-lattice Euclidean division makes $\\mathbb{Z}[i]$ a UFD, and prime splitting for $p \\equiv 1 \\pmod{4}$ (proved independently in Ch. 9, Thm 9.18) lets coprime prime powers factor independently.',
          lines: [
            {
              math: 'r_2(n) = \\#\\{\\alpha \\in \\mathbb{Z}[i] : |\\alpha|^2 = n\\}, \\qquad \\mathbb{Z}[i]^{\\times} = \\{\\pm 1, \\pm i\\} \\implies \\frac{r_2(n)}{4} = \\#\\{\\text{norm-}n\\text{ ideals}\\}',
              reason: 'Multiplying any solution by the four units $\\{\\pm 1, \\pm i\\}$ groups solutions into exact orbits of size $4$ for every $n \\ge 1$, making $r_2(n)/4$ multiplicative by UFD splitting.',
            },
            {
              math: '2 = -i(1 + i)^2 \\implies \\text{unique ideal } (1 + i)^e \\; (1\\text{ choice})',
              reason: 'The prime $2$ ramifies as a unit times $(1 + i)^2$, yielding a single norm-$2^e$ ideal.',
            },
            {
              math: 'p = \\pi\\bar{\\pi} \\; (p \\equiv 1 \\pmod{4}) \\implies (\\pi^e),\\; (\\pi^{e-1}\\bar{\\pi}),\\; \\dots,\\; (\\bar{\\pi}^e) \\; (e + 1\\text{ choices})',
              reason: 'Because $p \\equiv 1 \\pmod{4}$ splits into conjugate primes $\\pi, \\bar{\\pi}$ (non-associate since $\\bar{\\pi} = u\\pi$ would force $p = a^2$ or $2a^2$), distributing $e$ gives $e + 1$ distinct ideals.',
            },
            {
              math: 'p \\equiv 3 \\pmod{4} \\text{ inert } (|p|^2 = p^2) \\implies |\\alpha|^2 = p^e \\text{ needs } 2 \\mid e \\text{ with unique ideal } (p^{e/2})',
              reason: 'No Gaussian integer has norm $p \\equiv 3 \\pmod{4}$ (since squares are $0, 1 \\pmod{4}$), leaving $1$ choice if $2 \\mid e$ and $0$ if $2 \\nmid e$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Match both multiplicative functions on all prime powers to conclude',
          lines: [
            {
              math: '\\forall\\, p \\text{ prime},\\; e \\ge 1:\\; \\frac{r_2(p^e)}{4} = (\\chi_4 * \\mathbf{1})(p^e) \\xrightarrow{\\text{Def 6.8}} \\frac{r_2(n)}{4} = d_1(n) - d_3(n)',
              reason: 'Two multiplicative functions agreeing on every prime power are equal everywhere, giving $r_2(n) = 4(d_1(n) - d_3(n))$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm617-d1-ge-d3',
        label: 'A hidden divisor inequality:',
        prompt: 'Why does Theorem 6.17 prove automatically that $d_1(n) \\ge d_3(n)$ for every positive integer $n$, even though $1 \\pmod{4}$ and $3 \\pmod{4}$ seem symmetric?',
        answer: 'Because $r_2(n) = 4(d_1(n) - d_3(n))$ counts points on a circle and is therefore nonnegative ($r_2(n) \\ge 0$), every positive integer satisfies $d_1(n) \\ge d_3(n)$. You can also see it directly from Step 1: every prime-power factor of $\\chi_4 * \\mathbf{1}$ is nonnegative ($1$ for $2^e$, $e + 1 > 0$ for $p \\equiv 1 \\pmod{4}$, and $0$ or $1$ for $p \\equiv 3 \\pmod{4}$).',
      },
    ],
    thinkPrompt: {
      question: 'Think: why is $r_2(n)$ itself not multiplicative, whereas $r_2(n)/4$ is multiplicative?',
      answer: 'At $n = 1$, $x^2 + y^2 = 1$ has four solutions $(\\pm 1, 0), (0, \\pm 1)$, so $r_2(1) = 4 \\ne 1$, violating the normalization $f(1) = 1$ of Definition 6.8 (indeed $r_2(5) = 8, r_2(13) = 8$, yet $r_2(65) = 16 \\ne 64$). Dividing out the $4$ units normalizes $r_2(1)/4 = 1$ and restores multiplicativity.',
    },
  },

  '6/thm-6.18': {
    intuition: {
      kind: 'basic',
      text: 'Subtracting $k$ from $n$ leaves $\\gcd(k, n)$ unchanged, so the integers in $\\{1, \\dots, n - 1\\}$ coprime to $n$ sit symmetrically around $n/2$. Pairing each coprime residue $k$ with its mirror image $n - k$ collapses every pair to $n$, turning the sum into $\\frac{1}{2} n\\varphi(n)$ and forcing $\\varphi(n)$ to be even for every $n \\ge 3$.',
    },
    statementFlow: {
      label: 'Coprime Residue Sum & Parity:',
      subtitle: 'for every integer $n > 1$',
      rows: [
        {
          badge: 'Sum',
          title: 'Exact Total',
          highlight: true,
          parts: [
            { type: 'pill', math: '\\sum_{\\substack{1 \\le k < n \\\\ \\gcd(k, n) = 1}} k = \\frac{1}{2}\\, n\\, \\varphi(n)', tone: 'gold' },
          ],
        },
        {
          badge: 'Cor',
          title: 'Evenness of $\\varphi(n)$',
          parts: [
            { type: 'pill', math: 'n \\ge 3', tone: 'blue' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: '2 \\mid \\varphi(n)', tone: 'green' },
            { type: 'connector', text: 'since $k = n - k$ has no coprime root' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'factor-overlap',
      heading: 'Mirror pairing $k \\leftrightarrow 18 - k$ on the $\\varphi(18) = 6$ coprime residues below $18$',
      caption: 'Reversing the list aligns every coprime residue $k$ directly above $18 - k$, making every column add to $18$.',
      rows: [
        {
          label: 'Increasing $k$:',
          items: [
            { math: '1', tone: 'blue', highlight: true },
            { math: '5', tone: 'blue', highlight: true },
            { math: '7', tone: 'blue', highlight: true },
            { math: '11', tone: 'blue', highlight: true },
            { math: '13', tone: 'blue', highlight: true },
            { math: '17', tone: 'blue', highlight: true },
          ],
          note: 'sum $= S$',
        },
        {
          label: 'Reversed $18 - k$:',
          items: [
            { math: '17', tone: 'violet', highlight: true },
            { math: '13', tone: 'violet', highlight: true },
            { math: '11', tone: 'violet', highlight: true },
            { math: '7', tone: 'violet', highlight: true },
            { math: '5', tone: 'violet', highlight: true },
            { math: '1', tone: 'violet', highlight: true },
          ],
          note: 'sum $= S$',
        },
        {
          label: 'Column sums:',
          items: [
            { math: '18', tone: 'green', highlight: true },
            { math: '18', tone: 'green', highlight: true },
            { math: '18', tone: 'green', highlight: true },
            { math: '18', tone: 'green', highlight: true },
            { math: '18', tone: 'green', highlight: true },
            { math: '18', tone: 'green', highlight: true },
          ],
          note: '$6$ copies of $18$',
        },
      ],
      takeawayMath: '2S = 6 \\cdot 18 = 108 \\implies S = 54 = \\frac{1}{2} \\cdot 18 \\cdot \\varphi(18)',
      takeawayNote: 'Notice that the midpoint $18/2 = 9$ satisfies $\\gcd(9, 18) = 9 > 1$, so it never appears in the list, forcing the $\\varphi(18)$ elements to come in disjoint pairs.',
    },
    example: {
      heading: 'Sum the coprime residues below $20$ and compute their average reduced fraction:',
      setupMath: 'n = 20 = 2^2 \\cdot 5, \\qquad \\varphi(20) = 2 \\cdot 4 = 8',
      branches: [
        {
          pillMath: '(1 + 19) + (3 + 17) + (7 + 13) + (9 + 11) = 4 \\cdot 20 = 80',
          pillTone: 'blue',
          label: 'four disjoint mirror pairs each sum to $20$, matching $\\frac{1}{2}(20)(8) = 80$',
        },
        {
          pillMath: '\\sum_{\\substack{1 \\le k < 20 \\\\ \\gcd(k, 20) = 1}} \\frac{k}{20} = \\frac{80}{20} = 4 = \\frac{\\varphi(20)}{2} \\implies \\text{average} = \\frac{1}{2}',
          pillTone: 'gold',
          label: 'dividing by $n$ shows the reduced fractions $k/n \\in (0, 1)$ always average to $1/2$',
        },
      ],
      conclusion: {
        connector: 'yield',
        pillMath: 'S(20) = 80, \\qquad \\sum \\frac{k}{20} = 4',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'Compute the sum of all positive integers less than $24$ that are coprime to $24$:',
        inputPrefix: '$S =$',
        acceptedAnswers: ['96'],
        correctFeedback: 'Correct: $\\varphi(24) = \\varphi(8)\\varphi(3) = 4 \\cdot 2 = 8$, so Theorem 6.18 gives $S = \\frac{1}{2}(24)(8) = 96$ (directly: $1 + 5 + 7 + 11 + 13 + 17 + 19 + 23 = 96$).',
        wrongFeedback: 'First compute $\\varphi(24) = \\varphi(2^3)\\varphi(3) = 4 \\cdot 2 = 8$, then evaluate $\\frac{1}{2} \\cdot 24 \\cdot \\varphi(24)$.',
        revealAnswer: 'Answer: $96$. Since $\\varphi(24) = 8$, Theorem 6.18 gives $S = \\frac{1}{2} \\cdot 24 \\cdot 8 = 96$.',
      },
    },
    proof: {
      eyebrow: 'Euclidean Reduction Invariance (Lem 1.9) + Reversed-Sum Pairing',
      title: 'Proof of $\\sum_{\\gcd(k, n) = 1} k = \\frac{1}{2}n\\varphi(n)$ and Evenness of $\\varphi(n)$',
      tone: 'blue',
      steps: [
        {
          heading: '1. Show that $k \\mapsto n - k$ permutes the coprime residues $1 \\le k < n$ with $\\gcd(k, n) = 1$',
          whyMove: 'Verify that reflecting across $n/2$ preserves both the interval $1 \\le k < n$ and coprimality to $n$, so summing over $n - k$ reorders the exact same set.',
          lines: [
            {
              math: '1 \\le k < n \\iff 1 \\le n - k < n',
              reason: 'Because $n > 1$, every integer strictly between $0$ and $n$ maps into the same open range $(0, n)$.',
            },
            {
              math: '\\gcd(n - k,\\; n) = \\gcd(-k,\\; n) = \\gcd(k,\\; n) \\implies \\bigl(\\gcd(k, n) = 1 \\iff \\gcd(n - k, n) = 1\\bigr)',
              reason: 'By Euclidean Reduction Invariance (Lem 1.9), subtracting a multiple of $n$ preserves the $\\gcd$ with $n$; applying $k \\mapsto n - k$ twice is the identity.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Add the sum $S$ to its reversed copy to solve for $S$',
          whyMove: 'Pair each summand $k$ with $n - k$ so the variable $k$ cancels term by term, leaving $\\varphi(n)$ identical copies of $n$.',
          lines: [
            {
              math: 'S := \\sum_{\\substack{1 \\le k < n \\\\ \\gcd(k, n) = 1}} k = \\sum_{\\substack{1 \\le k < n \\\\ \\gcd(k, n) = 1}} (n - k)',
              reason: 'Re-indexing by the bijection $k \\mapsto n - k$ preserves the sum $S$.',
            },
            {
              math: '2S = \\sum_{\\substack{1 \\le k < n \\\\ \\gcd(k, n) = 1}} \\bigl(k + (n - k)\\bigr) = \\sum_{\\substack{1 \\le k < n \\\\ \\gcd(k, n) = 1}} n',
              reason: 'Adding the two copies of $S$ termwise cancels $k$ and leaves constant summands $n$.',
            },
            {
              math: 'n > 1 \\implies \\#\\{1 \\le k < n : \\gcd(k, n) = 1\\} = \\varphi(n) \\implies 2S = n\\,\\varphi(n) \\implies S = \\frac{1}{2}\\, n\\, \\varphi(n)',
              reason: 'For $n > 1$, $k = n$ is never coprime to $n$, so there are $\\varphi(n)$ summands (Def 5.6); dividing by $2$ finishes the formula.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Deduce as a corollary that $\\varphi(n)$ is even for every $n \\ge 3$',
          lines: [
            {
              math: 'k = n - k \\iff n = 2k \\implies \\gcd(k, n) = \\gcd(k, 2k) = k',
              reason: 'A fixed point of the involution $k \\mapsto n - k$ forces $n$ even and $k = n/2$.',
            },
            {
              math: 'n \\ge 3 \\implies k = \\frac{n}{2} > 1 \\implies \\gcd(k, n) = k > 1',
              reason: 'For $n \\ge 3$, the only possible fixed point $k = n/2$ is never coprime to $n$.',
            },
            {
              math: '\\text{no fixed points of } k \\mapsto n - k \\implies 2 \\mid \\varphi(n)',
              reason: 'With no fixed points among the coprime residues, the involution partitions them into $\\varphi(n)/2$ two-element pairs.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm618-noncoprime',
        label: 'Complement sum:',
        prompt: 'What is the sum of all integers $k \\in \\{1, 2, \\dots, n\\}$ that are not coprime to $n$ (for $n > 1$)?',
        answer: 'Subtract Theorem 6.18 from the triangular total $\\sum_{k=1}^n k = \\frac{1}{2}n(n + 1)$: the non-coprime sum is $\\frac{1}{2}n(n + 1) - \\frac{1}{2}n\\varphi(n) = \\frac{1}{2}n\\bigl(n + 1 - \\varphi(n)\\bigr)$. For $n = 12$, that gives $6(13 - 4) = 54$, matching $2 + 3 + 4 + 6 + 8 + 9 + 10 + 12 = 54$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: why does $\\frac{1}{2} n\\varphi(n)$ fail at $n = 1$, and why is $n = 2$ the lone value with $n > 1$ where the involution $k \\mapsto n - k$ has a fixed point?',
      answer: 'At $n = 1$, $\\frac{1}{2}(1)\\varphi(1) = \\frac{1}{2}$ is not even an integer because the sole coprime integer $k = 1$ equals $n$ rather than lying in $1 \\le k < n$, so $1 - 1 = 0$ leaves the interval. At $n = 2$, the formula $\\frac{1}{2}(2)(1) = 1$ holds, yet $k = 1 = 2 - 1$ is a fixed point, allowing $\\varphi(2) = 1$ to be odd.',
    },
  },
};
