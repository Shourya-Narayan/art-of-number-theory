import type { ContentId } from '../contentIdentity';
import type { ConceptBoardSpec } from './types';

/**
 * Interactive whiteboard concept boards for all 13 non-LIVE theory items in Chapter 2.
 * Each board uses a tailored visual decomposition, an independent non-circular example
 * (distinct from `src/data/aids/ch02.ts`), a 2-column chalkboard proof (`lines` + `whyMove`),
 * and chronologically ordered post-proof reflections.
 */
export const CH02_CONCEPT_BOARDS: Partial<Record<ContentId, ConceptBoardSpec>> = {
  '2/def-2.1': {
    intuition: {
      kind: 'basic',
      text: 'Every positive integer falls into one of three disjoint buckets: the single unit $1$, the primes (which cannot be split into two smaller integers $> 1$), and the composites (which do split as $n = ab$ with $1 < a \\le b < n$).',
    },
    statementFlow: {
      label: 'Definition:',
      rows: [
        {
          badge: 'Prime',
          title: 'Only trivial divisors',
          highlight: true,
          parts: [
            { type: 'pill', math: 'p \\in \\mathbb{Z},\\; p > 1', tone: 'blue' },
            { type: 'connector', text: '&' },
            { type: 'pill', math: 'a > 0,\\; a \\mid p \\implies a \\in \\{1, p\\}', tone: 'green' },
          ],
        },
        {
          badge: 'Composite',
          title: 'Nontrivial split',
          parts: [
            { type: 'pill', math: 'n > 1 \\text{ not prime}', tone: 'gold' },
            { type: 'connector', text: '⇔', tone: 'accent' },
            { type: 'pill', math: 'n = ab \\quad (1 < a \\le b < n)', tone: 'violet' },
          ],
        },
        {
          badge: 'Unit',
          title: 'Neither prime nor composite',
          parts: [
            { type: 'pill', math: '1 \\text{ is a unit}', tone: 'red' },
            { type: 'connector', text: 'excluded so factorizations are unique', tone: 'accent' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'property-grid',
      heading: 'Four immediate consequences of Definition 2.1',
      cards: [
        {
          math: '2 \\text{ is the unique even prime}',
          label: 'Any even $n > 2$ writes $n = 2(n/2)$ with $1 < 2 < n$, hence composite.',
          tone: 'blue',
        },
        {
          math: 'p = ab \\; (a, b > 0) \\implies \\min(a, b) = 1',
          label: 'If a factored expression is prime, its smaller positive factor must collapse to $1$.',
          tone: 'green',
        },
        {
          math: 'n^2 - 1 = (n - 1)(n + 1)',
          label: 'For $n > 1$, this is prime only when $n - 1 = 1$, i.e. $n = 2$ (giving $3$).',
          tone: 'gold',
        },
        {
          math: '1 \\notin \\{\\text{primes}\\}',
          label: 'Calling $1$ prime would give $6 = 2 \\cdot 3 = 1 \\cdot 2 \\cdot 3 = 1^2 \\cdot 2 \\cdot 3$.',
          tone: 'red',
        },
      ],
    },
    example: {
      heading: 'Check a factored expression for primality:',
      setupMath: 'n^2 - 4 = (n - 2)(n + 2) \\qquad (n \\in \\mathbb{Z}_{>0})',
      branches: [
        {
          pillMath: 'n - 2 = 1 \\implies n = 3',
          pillTone: 'green',
          label: 'gives $(1)(5) = 5$, which is prime ($n = 1, 2$ give $-3, 0$, not prime)',
        },
        {
          pillMath: 'n \\ge 4 \\implies 1 < n - 2 < n + 2',
          pillTone: 'gold',
          label: 'product of two integers $> 1$, so always composite',
        },
      ],
      conclusion: {
        connector: 'give',
        pillMath: 'n^2 - 4 \\text{ prime } \\iff n = 3',
        pillTone: 'blue',
      },
      interactiveCheck: {
        promptText: 'For which single positive integer $n$ is $n^2 - 9 = (n - 3)(n + 3)$ a prime number?',
        inputPrefix: '$n =$',
        acceptedAnswers: ['4'],
        correctFeedback: 'Correct: $n - 3 = 1$ gives $n = 4$ and $(1)(7) = 7$ (prime). For $n \\le 3$ the value is $\\le 0$, and for $n \\ge 5$ both factors exceed $1$.',
        wrongFeedback: 'Set the smaller positive factor $n - 3$ equal to $1$, then check that $n + 3$ is prime.',
        revealAnswer: 'Answer: $n = 4$. Setting $n - 3 = 1$ yields $n = 4$ and $4^2 - 9 = 7$ (prime); for $n \\le 3$ we get $n^2 - 9 \\le 0$, and for $n \\ge 5$ both $n - 3 \\ge 2$ and $n + 3 \\ge 8$ exceed $1$.',
      },
    },
    proof: {
      eyebrow: 'Direct From Definition 2.1',
      title: 'Checking Composite Splits and the Unique Even Prime',
      tone: 'blue',
      steps: [
        {
          heading: '1. Equivalence of composite and nontrivial product $n = ab$',
          lines: [
            {
              math: 'n > 1 \\text{ not prime} \\implies \\exists\\, a \\mid n \\text{ with } a > 0,\\; a \\notin \\{1, n\\}, \\quad b := \\frac{n}{a} \\in \\mathbb{Z}_{>0}',
              reason: 'By Def 2.1, $n$ has a positive divisor $a$ other than $1$ and $n$, giving positive cofactor $b = n/a$ with $n = ab$.',
            },
            {
              math: 'n = ab \\implies 1 < a < n \\;\\land\\; 1 < b < n',
              reason: 'By Thm 1.5(f), $a \\le n$, so $1 < a < n$; likewise $b = n/a$ satisfies $1 < b < n$. Swap $a, b$ if needed so $1 < a \\le b < n$.',
              highlight: true,
            },
            {
              math: 'n = ab \\; (1 < a \\le b < n) \\implies a \\mid n,\\; a > 0,\\; a \\notin \\{1, n\\} \\implies n \\text{ is composite}',
              reason: 'Conversely, any nontrivial split $n = ab$ exhibits a positive divisor $a \\notin \\{1, n\\}$, proving $n$ is not prime.',
            },
          ],
        },
        {
          heading: '2. Why $2$ is the unique even prime and how $p = ab$ forces $\\min(a, b) = 1$',
          lines: [
            {
              math: 'p > 2 \\text{ even} \\implies p = 2 \\cdot \\frac{p}{2} \\quad \\left(1 < 2 < p \\;\\land\\; \\frac{p}{2} > 1\\right)',
              reason: 'So every even integer $> 2$ splits nontrivially and is composite.',
            },
            {
              math: 'p = ab \\; (a, b \\in \\mathbb{Z}_{>0}) \\;\\land\\; p \\text{ prime} \\implies a \\in \\{1, p\\}',
              reason: 'Since $a \\mid p$ and $a > 0$, Def 2.1 forces either $(a, b) = (1, p)$ or $(a, b) = (p, 1)$, so $\\min(a, b) = 1$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-def21-neg',
        label: 'Sign check:',
        prompt: 'What if an expression factors as $P(n) = A(n)B(n)$ where $A(n)$ and $B(n)$ can be negative integers?',
        answer: 'Then primality of $P(n) > 1$ allows either $(A, B) = (1, p)$, $(p, 1)$, $(-1, -p)$, or $(-p, -1)$. Always check both $+1$ and $-1$ unless you already know $A(n), B(n) > 0$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: why does factoring $n^4 + 4 = ((n - 1)^2 + 1)((n + 1)^2 + 1)$ not prove $n^4 + 4$ is composite for every positive integer $n$?',
      answer: 'At $n = 1$, the smaller factor $(1 - 1)^2 + 1$ equals $1$, leaving $1 \\cdot 5 = 5$, which is prime. A factorization proves compositeness only after verifying both factors strictly exceed $1$ (here $n \\ge 2$).',
    },
  },

  '2/thm-2.4': {
    intuition: {
      kind: 'basic',
      text: 'Every nontrivial divisor of a composite integer $n$ pairs with its complementary factor across $\\sqrt{n}$. Both members of a pair cannot strictly exceed $\\sqrt{n}$ at once, so $n$ must have a divisor $> 1$ at most $\\sqrt{n}$, and the smallest such divisor is automatically prime.',
    },
    statementFlow: {
      label: 'Statement:',
      rows: [
        {
          badge: 'Direct',
          title: 'Composite Bound',
          highlight: true,
          parts: [
            { type: 'pill', math: 'n > 1 \\text{ composite}', tone: 'blue' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: '\\exists\\text{ prime } p \\mid n \\text{ with } p \\le \\sqrt{n}', tone: 'green' },
          ],
        },
        {
          badge: 'Contrapositive',
          title: 'Primality Test',
          parts: [
            { type: 'pill', math: 'n > 1', tone: 'blue' },
            { type: 'connector', text: '&' },
            { type: 'pill', math: '\\text{no prime } p \\le \\sqrt{n} \\text{ divides } n', tone: 'gold' },
            { type: 'connector', text: 'imply', tone: 'accent' },
            { type: 'pill', math: 'n \\text{ is prime}', tone: 'green' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Divisor pairs $(d, n/d)$ of $n = 36$ mirror across $\\sqrt{36} = 6$',
      caption: 'As $d$ climbs past $6$, its partner $36/d$ drops below $6$ and repeats pairs already seen.',
      headers: ['Divisor $d$', 'Partner $36/d$', 'Comparison with $\\sqrt{36} = 6$'],
      rows: [
        { cells: ['$2$', '$18$', '$2 < 6 < 18$ (smaller divisor $\\le 6$, and $2$ is prime)'] },
        { cells: ['$3$', '$12$', '$3 < 6 < 12$ (smaller divisor $\\le 6$)'] },
        { cells: ['$4$', '$9$', '$4 < 6 < 9$ (smaller divisor $\\le 6$)'] },
        { cells: ['$6$', '$6$', '$6 = \\sqrt{36}$ (midpoint: notice why $\\le$ cannot be strict $<$)'], highlight: true },
        { cells: ['$9, 12, 18$', '$4, 3, 2$', 'Already found above with $d$ and $36/d$ swapped'] },
      ],
      footer: 'Because every nontrivial pair $(d, n/d)$ has $\\min(d, n/d) \\le \\sqrt{n}$, checking primes up to $\\lfloor\\sqrt{n}\\rfloor$ catches every composite number.',
    },
    example: {
      heading: 'Certify primality of',
      setupMath: 'n = 157 \\qquad (12^2 = 144 < 157 < 169 = 13^2)',
      branches: [
        {
          pillMath: '\\text{primes } \\le 12:\\; 2, 3, 5, 7, 11',
          pillTone: 'blue',
          label: 'only five primes satisfy $p^2 \\le 157$',
        },
        {
          pillMath: '157 = 7(22) + 3 = 11(14) + 3',
          pillTone: 'gold',
          label: '$2, 3, 5$ fail by sight ($1+5+7=13$), and $7, 11$ leave remainder $3$',
        },
      ],
      conclusion: {
        connector: 'imply',
        pillMath: '157 \\text{ is prime}',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'Use Theorem 2.4 to test $n = 247$ ($15^2 = 225 < 247 < 256 = 16^2$). What is the smallest prime divisor of $247$?',
        inputPrefix: '$p =$',
        acceptedAnswers: ['13'],
        correctFeedback: 'Correct: $2, 3, 5, 7, 11 \\nmid 247$, and $247 = 13 \\cdot 19$, so the smallest prime divisor is $13 \\le \\sqrt{247}$.',
        wrongFeedback: 'Test the primes $\\{2, 3, 5, 7, 11, 13\\}$ in order ($247 = 260 - 13$).',
        revealAnswer: 'Answer: $p = 13$, because $247 = 260 - 13 = 13 \\cdot 19$ and none of $2, 3, 5, 7, 11$ divides $247$.',
      },
    },
    proof: {
      eyebrow: 'Well-Ordering Principle',
      title: 'Proof of the Smallest Prime Divisor Bound',
      tone: 'green',
      steps: [
        {
          heading: '1. Select the smallest divisor $p > 1$ of $n$',
          whyMove: 'Picking the very smallest divisor $> 1$ does two jobs at once: it forces $p$ to be prime and forces $p \\le n/p$.',
          lines: [
            {
              math: 'S := \\{d \\in \\mathbb{Z}_{>0} : d > 1 \\text{ and } d \\mid n\\}',
              reason: 'Collect all divisors of $n$ strictly greater than $1$.',
            },
            {
              math: 'n \\text{ composite} \\implies \\exists\\, d \\mid n \\text{ with } 1 < d < n \\implies d \\in S \\implies S \\neq \\varnothing',
              reason: 'Def 2.1 supplies a proper divisor $d \\in S$.',
            },
            {
              math: 'p := \\min S \\implies 1 < p \\le d < n',
              reason: 'Well-Ordering (Def 1.1) selects a least element $p \\in S$, and $p \\le d < n$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Prove $p$ must be prime',
          lines: [
            {
              math: '\\text{Suppose } p \\text{ has a proper divisor } c \\text{ with } 1 < c < p',
              reason: 'Assume for contradiction that $p$ is composite (Def 2.1).',
            },
            {
              math: 'c \\mid p \\;\\land\\; p \\mid n \\xrightarrow{\\text{Thm 1.5(d)}} c \\mid n \\implies c \\in S \\text{ with } c < p \\; (\\bot)',
              reason: 'Contradicts $p = \\min S$, so $p$ is prime.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Compare $p$ with its cofactor $n/p$',
          lines: [
            {
              math: 'p \\mid n \\;\\land\\; 1 < p < n \\implies \\frac{n}{p} \\in \\mathbb{Z}_{>0},\\; \\frac{n}{p} > 1,\\; \\frac{n}{p} \\mid n \\implies \\frac{n}{p} \\in S',
              reason: 'Because $p < n$, the complementary divisor $n/p$ also belongs to $S$.',
            },
            {
              math: 'p = \\min S \\implies p \\le \\frac{n}{p} \\implies p^2 \\le n \\implies p \\le \\sqrt{n}',
              reason: 'Multiplying $p \\le n/p$ by $p > 0$ gives $p^2 \\le n$, hence $p \\le \\sqrt{n}$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm24-largest',
        label: 'Check the converse trap:',
        prompt: 'Does Theorem 2.4 mean every prime factor of a composite number $n$ is at most $\\sqrt{n}$?',
        answer: 'No. Only the smallest prime factor is guaranteed to satisfy $p \\le \\sqrt{n}$. For example, $247 = 13 \\cdot 19$ has $13 < \\sqrt{247} < 19$, and $26 = 2 \\cdot 13$ has $13 > \\sqrt{26}$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: why must trial division test $p \\le \\sqrt{n}$ (inclusive) rather than $p < \\sqrt{n}$ (strict)?',
      answer: 'For any prime square $n = p^2$ (such as $289 = 17^2$), the unique prime divisor is $p = \\sqrt{n}$ itself. Stopping strictly below $\\sqrt{n}$ misses $p$ and falsely calls $p^2$ prime.',
    },
  },

  '2/lem-2.6': {
    intuition: {
      kind: 'key-tip',
      text: 'A composite divisor like $6$ can split its factors across a product ($6 \\mid 4 \\cdot 9$, with $2 \\mid 4$ and $3 \\mid 9$). A prime $p$ has no smaller factors to split: if $p \\nmid a$, then $\\gcd(p, a) = 1$, and Chapter 1’s Euclid’s Lemma (Thm 1.8(d)) forces $p \\mid b$.',
    },
    statementFlow: {
      label: 'Statement:',
      subtitle: 'for a prime $p$ and integers $a, b, a_1, \\dots, a_k$',
      rows: [
        {
          badge: '2 Factors',
          title: 'Prime Divisibility',
          highlight: true,
          parts: [
            { type: 'pill', math: 'p \\text{ prime}', tone: 'gold' },
            { type: 'connector', text: '&' },
            { type: 'pill', math: 'p \\mid ab', tone: 'blue' },
            { type: 'connector', text: 'imply', tone: 'accent' },
            { type: 'pill', math: 'p \\mid a \\;\\text{ or }\\; p \\mid b', tone: 'green' },
          ],
        },
        {
          badge: '$k$ Factors',
          title: 'Finite Products',
          parts: [
            { type: 'pill', math: 'p \\mid a_1 a_2 \\cdots a_k', tone: 'blue' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: '\\exists\\, i:\\; p \\mid a_i', tone: 'green' },
          ],
        },
        {
          badge: 'All Prime',
          title: 'Exact Match',
          parts: [
            { type: 'pill', math: 'p \\mid a_1 \\cdots a_k \\; (a_i \\text{ prime})', tone: 'violet' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: '\\exists\\, i:\\; p = a_i', tone: 'green' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'factor-overlap',
      heading: 'Why primality matters: $5 \\mid 15 \\cdot 8$ vs. $6 \\mid 4 \\cdot 9$',
      caption: 'A prime is indivisible, so it cannot break into pieces between the two factors.',
      rows: [
        {
          label: 'Prime $p = 5$:',
          items: [
            { math: '5 \\mid (15 \\cdot 8)', tone: 'blue' },
            { math: '5 \\nmid 8 \\implies \\gcd(5, 8) = 1', tone: 'gold', highlight: true },
            { math: '5 \\mid 15', tone: 'green', highlight: true },
          ],
          note: 'All of $5$ must land inside one factor.',
        },
        {
          label: 'Composite $6$:',
          items: [
            { math: '6 \\mid (4 \\cdot 9) = 36', tone: 'blue' },
            { math: '2 \\mid 4 \\;\\land\\; 3 \\mid 9', tone: 'red', highlight: true },
            { math: '6 \\nmid 4,\\; 6 \\nmid 9', tone: 'red' },
          ],
          note: 'Composite $6 = 2 \\cdot 3$ splits across both factors.',
        },
      ],
      takeawayMath: 'p \\mid ab,\\; p \\nmid a \\implies \\gcd(p, a) = 1 \\implies \\exists\\, x, y:\\; p(bx) + (ab)y = b \\implies p \\mid b',
      takeawayNote: 'Bézout’s Identity (Thm 1.7) is the exact algebraic link turning "indivisible" (Def 2.1) into "cannot split across products".',
    },
    example: {
      heading: 'Test the $k$-factor prime match on:',
      setupMath: 'p \\mid (3 \\cdot 5 \\cdot 11 \\cdot 13) \\qquad (p \\text{ prime})',
      branches: [
        {
          pillMath: '\\exists\\, i:\\; p \\mid a_i \\in \\{3, 5, 11, 13\\}',
          pillTone: 'blue',
          label: 'by the $k$-factor induction',
        },
        {
          pillMath: 'p > 1 \\;\\land\\; a_i \\text{ prime} \\implies p = a_i',
          pillTone: 'gold',
          label: 'since the only positive divisors of $a_i$ are $1$ and $a_i$',
        },
      ],
      conclusion: {
        connector: 'imply',
        pillMath: 'p \\in \\{3, 5, 11, 13\\}',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'Suppose a prime $p$ divides $14 \\cdot 25 = 350$, and $p$ is odd and $p \\neq 5$. What must $p$ equal?',
        inputPrefix: '$p =$',
        acceptedAnswers: ['7'],
        correctFeedback: 'Correct: $14 \\cdot 25 = 2 \\cdot 7 \\cdot 5 \\cdot 5$. By Lemma 2.6, $p \\in \\{2, 5, 7\\}$; ruling out $2$ and $5$ forces $p = 7$.',
        wrongFeedback: 'Write $14 \\cdot 25 = 2 \\cdot 7 \\cdot 5 \\cdot 5$ and apply the prime-match part of Lemma 2.6.',
        revealAnswer: 'Answer: $p = 7$, because $14 \\cdot 25 = 2 \\cdot 5 \\cdot 5 \\cdot 7$ forces $p \\in \\{2, 5, 7\\}$, and $p$ is odd with $p \\neq 5$.',
      },
    },
    proof: {
      eyebrow: 'Bézout + Induction',
      title: 'Proof of Euclid’s Lemma for Primes',
      tone: 'gold',
      steps: [
        {
          heading: '1. Two-factor case: $p \\mid ab \\implies p \\mid a$ or $p \\mid b$',
          whyMove: 'Assume $p \\nmid a$; use Def 2.1 to force $\\gcd(p, a) = 1$, then apply Chapter 1’s Euclid’s Lemma (Thm 1.8(d)).',
          lines: [
            {
              math: '\\text{If } p \\mid a,\\text{ done (including } a = 0 \\text{ since } p \\mid 0\\text{)}',
              reason: 'We only need to handle the remaining case $p \\nmid a$.',
            },
            {
              math: '\\gcd(p, a) > 0 \\;\\land\\; \\gcd(p, a) \\mid p \\implies \\gcd(p, a) \\in \\{1, p\\}',
              reason: 'Def 2.1 lists all positive divisors of the prime $p$.',
            },
            {
              math: 'p \\nmid a \\implies \\gcd(p, a) \\neq p \\implies \\gcd(p, a) = 1',
              reason: 'Eliminating $p$ as a common divisor leaves $\\gcd(p, a) = 1$.',
              highlight: true,
            },
            {
              math: 'p \\mid ab \\;\\land\\; \\gcd(p, a) = 1 \\xrightarrow{\\text{Thm 1.8(d)}} p \\mid b',
              reason: 'Chapter 1’s Euclid’s Lemma (proved directly from Bézout’s Identity, Thm 1.7) forces $p \\mid b$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Induction to $k$ factors and exact match for primes',
          lines: [
            {
              math: 'k = 1:\\; p \\mid a_1 \\implies p \\mid a_1; \\qquad k \\to k + 1:\\; p \\mid a_1(a_2 \\cdots a_{k+1})',
              reason: 'Group the last $k$ factors as a single integer product $a_2 \\cdots a_{k+1}$.',
            },
            {
              math: 'p \\mid a_1 \\;\\text{ or }\\; p \\mid (a_2 \\cdots a_{k+1}) \\xrightarrow{\\text{IH}} \\exists\\, i \\in \\{1, \\dots, k + 1\\}:\\; p \\mid a_i',
              reason: 'Step 1 splits off $a_1$, and the induction hypothesis handles the $k$-factor product.',
            },
            {
              math: 'a_i \\text{ prime},\\; p \\mid a_i,\\; p > 1 \\implies p \\in \\{1, a_i\\} \\implies p = a_i',
              reason: 'A prime divisor of a prime must equal that prime (Def 2.1).',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-lem26-p2',
        label: 'Watch the exponent:',
        prompt: 'If $p$ is prime and $p^2 \\mid ab$, must $p^2 \\mid a$ or $p^2 \\mid b$?',
        answer: 'No. Take $p = 2$: $2^2 = 4$ divides $2 \\cdot 6 = 12$, yet $4 \\nmid 2$ and $4 \\nmid 6$. Lemma 2.6 guarantees one copy of $p$ in $a$ or $b$, then after dividing out that $p$, the second copy of $p$ can land in the other factor.',
      },
    ],
    thinkPrompt: {
      question: 'Think: why did we need Chapter 1’s Bézout’s Identity (Thm 1.7) to prove Lemma 2.6, instead of getting it directly from Definition 2.1?',
      answer: 'Definition 2.1 only says $p$ cannot be written as $ab$ with $1 < a, b < p$ (irreducibility). In other number systems (such as $\\mathbb{Z}[\\sqrt{-5}]$, where $2 \\mid 6 = (1 + \\sqrt{-5})(1 - \\sqrt{-5})$ yet $2$ divides neither factor), Bézout fails and irreducibility does not imply Lemma 2.6.',
    },
  },

  '2/thm-2.7': {
    intuition: {
      kind: 'basic',
      text: 'Splitting any composite number $n$ into two smaller factors strictly inside $\\mathbb{Z}_{>1}$ ensures the factor tree must stop at primes (existence). To prove two factor trees for $n$ produce the exact same primes, Lemma 2.6 matches the first prime on the left to a prime on the right so we can cancel it and shrink $n$.',
    },
    statementFlow: {
      label: 'Statement:',
      caption: 'Every integer $n > 1$ admits a prime factorization, unique up to the ordering of its prime factors.',
      rows: [
        {
          badge: 'Existence',
          title: 'Factorization into Primes',
          parts: [
            { type: 'pill', math: 'n \\in \\mathbb{Z},\\; n > 1', tone: 'blue' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: 'n = p_1 p_2 \\cdots p_r \\; (r \\ge 1,\\; p_i \\text{ prime})', tone: 'green' },
          ],
        },
        {
          badge: 'Uniqueness',
          title: 'Unique Up to Order',
          highlight: true,
          parts: [
            { type: 'pill', math: 'p_1 \\cdots p_r = q_1 \\cdots q_s \\; (p_i, q_j \\text{ prime})', tone: 'gold' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: 'r = s', tone: 'green' },
            { type: 'connector', text: '&' },
            { type: 'pill', math: '(p_1, \\dots, p_r) \\text{ permutes } (q_1, \\dots, q_s)', tone: 'green' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Two different factor trees for $120$ land on the exact same primes',
      caption: 'No matter how you split $120$ first, Lemma 2.6 forces the final multiset of prime leaves to agree.',
      headers: ['Splitting path', 'Step 1', 'Step 2', 'Sorted prime leaves'],
      rows: [
        { cells: ['Split $12 \\cdot 10$', '$(4 \\cdot 3)(2 \\cdot 5)$', '$(2 \\cdot 2 \\cdot 3)(2 \\cdot 5)$', '$2 \\cdot 2 \\cdot 2 \\cdot 3 \\cdot 5$'] },
        { cells: ['Split $15 \\cdot 8$', '$(3 \\cdot 5)(2 \\cdot 4)$', '$(3 \\cdot 5)(2 \\cdot 2 \\cdot 2)$', '$2 \\cdot 2 \\cdot 2 \\cdot 3 \\cdot 5$'], highlight: true },
      ],
      footer: 'Theorem 2.7 proves this convergence happens for every integer $n > 1$, not just small examples.',
    },
    example: {
      heading: 'Watch the uniqueness cancellation step on:',
      setupMath: '2 \\cdot 2 \\cdot 3 \\cdot 5 = 5 \\cdot 2 \\cdot 3 \\cdot 2 \\quad (= 60)',
      branches: [
        {
          pillMath: 'p_1 = 2 \\mid (5 \\cdot 2 \\cdot 3 \\cdot 2)',
          pillTone: 'blue',
          label: 'by Lemma 2.6, $2$ must match one of the primes on the right',
        },
        {
          pillMath: '\\text{cancel } 2 \\implies 2 \\cdot 3 \\cdot 5 = 5 \\cdot 3 \\cdot 2 \\; (= 30 < 60)',
          pillTone: 'gold',
          label: 'dividing by $2$ drops to a strictly smaller integer $60/2 = 30$',
        },
      ],
      conclusion: {
        connector: 'imply',
        pillMath: '\\text{same primes up to order}',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'In the unique prime factorization of $240 = 2^a \\cdot 3^b \\cdot 5^c$, what is the exponent $a$ on the prime $2$?',
        inputPrefix: '$a =$',
        acceptedAnswers: ['4'],
        correctFeedback: 'Correct: $240 = 16 \\cdot 15 = 2^4 \\cdot 3^1 \\cdot 5^1$, so $a = 4$.',
        wrongFeedback: 'Keep halving $240$: $240 \\to 120 \\to 60 \\to 30 \\to 15$ (odd). How many halvings?',
        revealAnswer: 'Answer: $a = 4$, since $240 = 16 \\cdot 15 = 2^4 \\cdot 3 \\cdot 5$.',
      },
    },
    proof: {
      eyebrow: 'Well-Ordering Twice + Euclid’s Lemma',
      title: 'Proof of the Fundamental Theorem of Arithmetic',
      tone: 'blue',
      steps: [
        {
          heading: '1. Existence: assume a least counterexample $n > 1$',
          whyMove: 'Any composite $n$ splits into strictly smaller pieces $d$ and $n/d$ in $(1, n)$ that already factor into primes.',
          lines: [
            {
              math: 'C := \\{m > 1 : m \\text{ not a prime product}\\}, \\qquad n := \\min C',
              reason: 'Assume for contradiction that a counterexample exists, and pick the least one by Well-Ordering (Def 1.1).',
            },
            {
              math: 'n \\text{ not prime (1-factor product)} \\implies \\exists\\, d \\mid n \\; (1 < d < n)',
              reason: 'By Def 2.1, $n$ is composite and has a proper divisor $d$, so $1 < d < n$ and $1 < n/d < n$.',
            },
            {
              math: 'd,\\; \\frac{n}{d} \\notin C \\implies n = d \\cdot \\frac{n}{d} \\text{ is a prime product } (\\bot)',
              reason: 'By minimality of $n$, both $d$ and $n/d$ factor into primes; multiplying their factorizations factors $n$, contradiction.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Uniqueness: take the least integer $n > 1$ with two distinct factorizations',
          whyMove: 'Match one prime across both sides with Lemma 2.6, divide it out, and contradict minimality of $n$.',
          lines: [
            {
              math: 'U := \\{m > 1 : m \\text{ has } \\ge 2 \\text{ prime factorizations}\\}, \\qquad n := \\min U = p_1 \\cdots p_r = q_1 \\cdots q_s',
              reason: 'Assume for contradiction that an ambiguous integer $> 1$ exists, and pick the least one (Def 1.1).',
            },
            {
              math: 'r = 1 \\implies p_1 = q_1 \\cdots q_s \\implies s = 1 \\;\\land\\; p_1 = q_1 \\; (\\bot); \\quad \\text{symmetrically } s \\neq 1 \\implies r, s \\ge 2',
              reason: 'A prime cannot equal a product of $\\ge 2$ primes (Def 2.1), ruling out $r = 1$ and symmetrically $s = 1$; thus both sides have at least $2$ factors.',
            },
            {
              math: 'p_1 \\mid q_1 q_2 \\cdots q_s \\xrightarrow{\\text{Lem 2.6}} p_1 = q_j \\text{ for some } 1 \\le j \\le s',
              reason: 'Euclid’s Lemma for primes matches $p_1$ to some prime $q_j$ on the right.',
              highlight: true,
            },
            {
              math: '\\frac{n}{p_1} = p_2 \\cdots p_r = q_1 \\cdots \\widehat{q_j} \\cdots q_s \\qquad \\left(1 < \\frac{n}{p_1} < n\\right)',
              reason: 'Here $\\widehat{q_j}$ denotes omitting $q_j$. Because $r \\ge 2$, we have $n/p_1 \\ge p_2 > 1$ and $n/p_1 < n$; by minimality of $n$, both factorizations of $n/p_1$ agree up to order.',
            },
            {
              math: '\\text{Re-inserting } p_1 = q_j \\text{ matches both factorizations of } n \\; (\\bot)',
              reason: 'Contradicts distinctness at $n$, proving unique prime factorization for every integer $> 1$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-fta-why-r2',
        label: 'Check on Step 2:',
        prompt: 'Why did we check $r, s \\ge 2$ before dividing by $p_1$ to inspect $n/p_1$?',
        answer: 'To apply minimality of $n$ among integers $> 1$, we needed $n/p_1 > 1$. If $r = 1$, then $n/p_1 = 1$ would fall outside the domain $> 1$. Checking $r, s \\ge 2$ first guarantees $n/p_1 = p_2 \\cdots p_r \\ge 2$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: is unique factorization an automatic logical truth in every number system, or special to $\\mathbb{Z}$?',
      answer: 'It is special to $\\mathbb{Z}$ (and other rings with a Division Algorithm). In the ring $\\mathbb{Z}[\\sqrt{-5}] = \\{a + b\\sqrt{-5} : a, b \\in \\mathbb{Z}\\}$, the number $6$ has two genuinely different irreducible factorizations: $6 = 2 \\cdot 3 = (1 + \\sqrt{-5})(1 - \\sqrt{-5})$.',
    },
  },

  '2/def-2.8': {
    intuition: {
      kind: 'basic',
      text: 'Theorem 2.7 leaves primes unsorted ($2 \\cdot 3 \\cdot 2 = 3 \\cdot 2 \\cdot 2$). Grouping equal primes into positive powers and sorting the prime bases strictly ($p_1 < p_2 < \\cdots < p_k$) gives every positive integer one exact written address, with $1$ as the empty product.',
    },
    statementFlow: {
      label: 'Canonical Form:',
      subtitle: 'for every integer $n > 1$, there is a unique representation:',
      rows: [
        {
          badge: '$n > 1$',
          title: 'Canonical Form',
          highlight: true,
          parts: [
            { type: 'pill', math: 'n = p_1^{a_1} p_2^{a_2} \\cdots p_k^{a_k}', tone: 'green' },
            { type: 'connector', text: 'with primes' },
            { type: 'pill', math: 'p_1 < p_2 < \\cdots < p_k', tone: 'blue' },
            { type: 'connector', text: '&' },
            { type: 'pill', math: 'a_1, \\dots, a_k \\in \\mathbb{Z}_{>0}', tone: 'gold' },
          ],
        },
        {
          badge: '$n = 1$',
          title: 'Empty Product',
          parts: [
            { type: 'pill', math: '1 = \\prod_{i \\in \\varnothing} p_i^{a_i} \\quad (k = 0)', tone: 'violet' },
            { type: 'connector', text: '(unique empty product)', tone: 'accent' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'property-grid',
      heading: 'What canonical form gives you immediately',
      cards: [
        {
          math: '360 = 2^3 \\cdot 3^2 \\cdot 5^1',
          label: 'Sorted bases $2 < 3 < 5$ with strictly positive exponents $3, 2, 1$.',
          tone: 'blue',
        },
        {
          math: 'd \\mid n \\iff d = \\prod_{i=1}^k p_i^{b_i} \\; (0 \\le b_i \\le a_i)',
          label: 'Every positive divisor lives inside the exponent box $[0, a_1] \\times \\cdots \\times [0, a_k]$.',
          tone: 'green',
        },
        {
          math: '\\#\\{\\text{divisors of } n\\} = (a_1 + 1)\\cdots(a_k + 1)',
          label: 'Each exponent $b_i$ has $a_i + 1$ independent choices ($0, 1, \\dots, a_i$).',
          tone: 'gold',
        },
        {
          math: 'k = 0 \\iff n = 1',
          label: 'Empty product convention makes every formula work at $n = 1$ with zero special cases.',
          tone: 'violet',
        },
      ],
    },
    example: {
      heading: 'Read every divisor straight from the canonical form of',
      setupMath: 'n = 60 = 2^2 \\cdot 3^1 \\cdot 5^1',
      branches: [
        {
          pillMath: '0 \\le b_1 \\le 2,\\; 0 \\le b_2 \\le 1,\\; 0 \\le b_3 \\le 1',
          pillTone: 'blue',
          label: 'independent choices: $3$ for $2$, $2$ for $3$, $2$ for $5$',
        },
        {
          pillMath: '3 \\cdot 2 \\cdot 2 = 12 \\text{ divisors}',
          pillTone: 'gold',
          label: 'explicit list: $1, 2, 3, 4, 5, 6, 10, 12, 15, 20, 30, 60$',
        },
      ],
      conclusion: {
        connector: 'confirm',
        pillMath: 'd \\mid 60 \\iff d = 2^{b_1} 3^{b_2} 5^{b_3}',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'Write $n = 72 = 2^3 \\cdot 3^2$ in canonical form. How many positive divisors does $72$ have?',
        inputPrefix: 'divisors $=$',
        acceptedAnswers: ['12'],
        correctFeedback: 'Correct: $b_1 \\in \\{0, 1, 2, 3\\}$ ($4$ choices) and $b_2 \\in \\{0, 1, 2\\}$ ($3$ choices), giving $4 \\cdot 3 = 12$ positive divisors.',
        wrongFeedback: 'Multiply $(a_1 + 1)(a_2 + 1)$ for $72 = 2^3 \\cdot 3^2$.',
        revealAnswer: 'Answer: $12$, since $72 = 2^3 \\cdot 3^2$ gives $(3 + 1)(2 + 1) = 4 \\cdot 3 = 12$ positive divisors.',
      },
    },
    proof: {
      eyebrow: 'From FTA (Thm 2.7)',
      title: 'Uniqueness of Canonical Form and the Divisor Exponent Box',
      tone: 'green',
      steps: [
        {
          heading: '1. Existence and uniqueness of canonical form',
          lines: [
            {
              math: 'n > 1 \\xrightarrow{\\text{Thm 2.7}} n = p_1^{a_1} \\cdots p_k^{a_k} \\quad (p_1 < \\cdots < p_k,\\; a_i \\in \\mathbb{Z}_{>0})',
              reason: 'Group equal primes from Thm 2.7 into positive powers and sort the distinct prime bases in strict ascending order; strict order and $a_i > 0$ eliminate all permutation and zero-exponent ambiguity (and $n = 1$ is the unique empty product $k = 0$).',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Every $d = \\prod p_i^{b_i}$ with $0 \\le b_i \\le a_i$ divides $n$',
          lines: [
            {
              math: '\\prod_{i=1}^k p_i^{a_i - b_i} \\in \\mathbb{Z}_{>0} \\implies d \\cdot \\prod_{i=1}^k p_i^{a_i - b_i} = \\prod_{i=1}^k p_i^{b_i + (a_i - b_i)} = n',
              reason: 'Since $a_i - b_i \\ge 0$ for each $i$, the complementary product is a positive integer multiplying $d$ to $n$, so $d \\mid n$.',
            },
          ],
        },
        {
          heading: '3. Conversely, any positive divisor $d \\mid n$ has only primes $p_i$ with $b_i \\le a_i$',
          whyMove: 'Prime-factor both $d$ and its integer cofactor $n/d$, then compare multiplicities against $n = \\prod p_i^{a_i}$ using uniqueness in Thm 2.7.',
          lines: [
            {
              math: 'd \\mid n \\implies \\frac{n}{d} \\in \\mathbb{Z}_{>0} \\;\\land\\; d \\cdot \\frac{n}{d} = n',
              reason: 'Definition of divisibility.',
            },
            {
              math: '\\text{Prime-factor } d \\text{ and } \\frac{n}{d} \\xrightarrow{\\text{Thm 2.7}} \\text{every prime factor of } d \\text{ lies in } \\{p_1, \\dots, p_k\\}',
              reason: 'Multiplying the prime factorizations of $d$ and $n/d$ yields a prime factorization of $n$, which by Thm 2.7 uses only $p_1, \\dots, p_k$.',
              highlight: true,
            },
            {
              math: 'd = \\prod_{i=1}^k p_i^{b_i}, \\qquad b_i + (\\text{exponent of } p_i \\text{ in } n/d) = a_i \\implies 0 \\le b_i \\le a_i',
              reason: 'Because $n/d$ has a nonnegative exponent at every $p_i$, each $b_i$ satisfies $0 \\le b_i \\le a_i$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-canon-zero-exp',
        label: 'Why $a_i > 0$ matters:',
        prompt: 'What breaks if we allow zero exponents $a_i = 0$ in the canonical factorization of $n$?',
        answer: 'Uniqueness of the written list breaks: $12$ could be written as $2^2 \\cdot 3^1$, or $2^2 \\cdot 3^1 \\cdot 5^0$, or $2^2 \\cdot 3^1 \\cdot 7^0$. Requiring $a_i \\in \\mathbb{Z}_{>0}$ and $p_1 < \\cdots < p_k$ fixes one unique expression.',
      },
    ],
    thinkPrompt: {
      question: 'Think: why can two distinct exponent tuples $(b_1, \\dots, b_k) \\neq (b_1\', \\dots, b_k\')$ never produce the same divisor $d$?',
      answer: 'By uniqueness in Theorem 2.7, if $\\prod p_i^{b_i} = \\prod p_i^{b_i\'}$, then each prime $p_i$ must appear the exact same number of times on both sides, forcing $b_i = b_i\'$ for every $i$.',
    },
  },

  '2/thm-2.10': {
    intuition: {
      kind: 'key-tip',
      text: 'Multiplying any integers that leave remainder $1$ upon division by $4$ always keeps remainder $1$ (and likewise for division by $6$). So multiplying any finite list of $4k + 3$ primes by $4$ and subtracting $1$ builds an odd integer of the form $4k + 3$ that cannot factor solely into $4k + 1$ primes, forcing a new $4k + 3$ prime outside the list.',
    },
    statementFlow: {
      label: 'Statement:',
      rows: [
        {
          badge: '(a)',
          title: 'Form $4k + 3$',
          highlight: true,
          parts: [
            { type: 'pill', math: '\\{3, 7, 11, 19, 23, 31, \\dots\\}', tone: 'blue' },
            { type: 'connector', text: 'is', tone: 'accent' },
            { type: 'pill', math: '\\text{infinite}', tone: 'green' },
          ],
        },
        {
          badge: '(b)',
          title: 'Form $6k + 5$',
          parts: [
            { type: 'pill', math: '\\{5, 11, 17, 23, 29, 41, \\dots\\}', tone: 'gold' },
            { type: 'connector', text: 'is', tone: 'accent' },
            { type: 'pill', math: '\\text{infinite}', tone: 'green' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Why $4P - 1$ works while $4P + 1$ fails: multiplication of odd remainders by $4$',
      caption: 'Every odd integer has the form $4k + 1$ or $4k + 3$. Notice what happens when you multiply two of them.',
      headers: ['Product', 'Expanded algebra', 'Remainder upon division by $4$'],
      rows: [
        { cells: ['$(4k + 1)(4k\' + 1)$', '$4(4kk\' + k + k\') + 1$', 'Stays $4k + 1$ form (closed under multiplication)'], highlight: true },
        { cells: ['$(4k + 1)(4k\' + 3)$', '$4(4kk\' + 3k + k\') + 3$', 'Gives $4k + 3$ form'] },
        { cells: ['$(4k + 3)(4k\' + 3)$', '$4(4kk\' + 3k + 3k\' + 2) + 1$', 'Flips back to $4k + 1$ form ($3 \\cdot 7 = 21 = 4(5) + 1$)'] },
      ],
      footer: 'Because the $4k + 1$ class is closed under multiplication, an integer of the form $4k + 3$ can never factor solely into $4k + 1$ primes. By contrast, a $4k + 1$ integer can factor purely into $4k + 3$ primes (like $21 = 3 \\cdot 7$).',
    },
    example: {
      heading: 'Check the $6k + 5$ construction generating a fresh prime from $\\{5, 11\\}$:',
      setupMath: 'P = 5 \\cdot 11 = 55 \\implies 6P - 1 = 329 = 7 \\cdot 47',
      branches: [
        {
          pillMath: '7 = 6(1) + 1 \\; (\\text{form } 6k + 1)',
          pillTone: 'blue',
          label: 'one factor has form $6k + 1$, so the other cannot also be $6k + 1$',
        },
        {
          pillMath: '47 = 6(7) + 5 \\; (\\text{form } 6k + 5)',
          pillTone: 'gold',
          label: 'guaranteed new $6k + 5$ prime outside $\\{5, 11\\}$',
        },
      ],
      conclusion: {
        connector: 'confirm',
        pillMath: '47 \\notin \\{5, 11\\} \\;\\land\\; 47 = 6(7) + 5',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'Try the $4k + 3$ construction on the finite set $\\{3, 7\\}$ ($P = 21$). What integer $4P - 1$ does it build?',
        inputPrefix: '$4P - 1 =$',
        acceptedAnswers: ['83'],
        correctFeedback: 'Correct: $4(21) - 1 = 83$, which is itself a new prime of the form $4(20) + 3$ outside $\\{3, 7\\}$.',
        wrongFeedback: 'Compute $4 \\cdot (3 \\cdot 7) - 1 = 4 \\cdot 21 - 1$.',
        revealAnswer: 'Answer: $83 = 4(21) - 1$, a new prime of the form $4k + 3$ not in $\\{3, 7\\}$.',
      },
    },
    proof: {
      eyebrow: 'Closure of $dk + 1$ + Euclid Descent',
      title: 'Proof for Both $4k + 3$ and $6k + 5$',
      tone: 'blue',
      steps: [
        {
          heading: '1. Multiplicative closure of integers leaving remainder $1$ upon division by $d$',
          whyMove: 'Prove once for any divisor $d > 0$ so the exact same closure rule handles both $d = 4$ and $d = 6$.',
          lines: [
            {
              math: '(dk + 1)(dk\' + 1) = d(dkk\' + k + k\') + 1',
              reason: 'Product of two integers leaving remainder $1$ upon division by $d$ still leaves remainder $1$.',
              highlight: true,
            },
            {
              math: '\\prod_{i=1}^{r} (dk_i + 1) = dK + 1 \\quad (K \\in \\mathbb{Z})',
              reason: 'By induction (Thm 1.2), any finite product of $(dk + 1)$-form integers keeps remainder $1$ upon division by $d$.',
            },
          ],
        },
        {
          heading: '2. Part (a): Infinitely many primes of the form $4k + 3$',
          whyMove: 'Use $4P - 1 = 4(P - 1) + 3$ instead of $4P + 3$ so that $P$ can include $3$ without making the witness divisible by $3$.',
          lines: [
            {
              math: '\\text{Suppose finitely many } 4k + 3 \\text{ primes exist; let } P \\ge 3 \\text{ be their product}',
              reason: 'At least one exists since $3 = 4(0) + 3$ is prime; then $4P - 1 = 4(P - 1) + 3 \\ge 11$ is odd.',
            },
            {
              math: '\\text{Every prime } q \\mid (4P - 1) \\text{ is odd} \\xrightarrow{\\text{Thm 1.3}} q \\text{ has form } 4k + 1 \\text{ or } 4k + 3',
              reason: 'By Thm 2.7, $4P - 1$ factors into primes, and since $4P - 1$ is odd, every prime factor satisfies $q \\neq 2$.',
            },
            {
              math: '\\text{If every prime } q \\mid (4P - 1) \\text{ had form } 4k + 1 \\xrightarrow{\\text{Step 1}} 4P - 1 \\text{ has form } 4k\' + 1 \\; (\\bot)',
              reason: 'Uniqueness of remainder (Thm 1.3) forbids $4P - 1$ from leaving both remainder $1$ and remainder $3$.',
              highlight: true,
            },
            {
              math: '\\exists\\text{ prime } q \\mid (4P - 1) \\text{ of form } 4k + 3; \\qquad q \\mid P \\implies q \\mid \\bigl(4P - (4P - 1)\\bigr) = 1 \\; (\\bot)',
              reason: 'So $q$ is a $4k + 3$ prime missing from $P$, contradiction.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Part (b): Infinitely many primes of the form $6k + 5$',
          lines: [
            {
              math: '\\text{Suppose finitely many } 6k + 5 \\text{ primes exist; let } P \\ge 5 \\text{ be their product}',
              reason: 'Nonempty since $5$ is prime; $6P - 1 = 6(P - 1) + 5 \\ge 29$ leaves remainder $1$ by $2$ and $2$ by $3$, so $2, 3 \\nmid (6P - 1)$.',
            },
            {
              math: '\\text{Every prime } q \\mid (6P - 1) \\text{ satisfies } q > 3 \\xrightarrow{\\text{Bridge 2.1}} q \\text{ has form } 6k + 1 \\text{ or } 6k + 5',
              reason: 'Every prime $> 3$ leaves remainder $1$ or $5$ upon division by $6$ (Thm 1.3).',
            },
            {
              math: '\\text{Step 1 rules out all } 6k + 1 \\implies \\exists\\text{ prime } q \\mid (6P - 1) \\text{ of form } 6k + 5; \\quad q \\mid P \\implies q \\mid \\bigl(6P - (6P - 1)\\bigr) = 1 \\; (\\bot)',
              reason: 'Produces a $6k + 5$ prime missing from $P$, contradiction.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm210-plus3',
        label: 'Why $4P - 1$ instead of $4P + 3$?',
        prompt: 'What goes wrong if you include $3$ in the product $P$ and form $4P + 3$ instead of $4P - 1$?',
        answer: 'Since $3 \\mid P$, the number $4P + 3$ is divisible by $3$ (already in $P$). Using $4P - 1 = 4(P - 1) + 3$ keeps the remainder $3$ while forcing $4P - 1$ to be coprime to every prime dividing $P$ (including $3$) because $4P - (4P - 1) = 1$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: why does replacing $4P - 1$ by $4P + 1$ fail to prove there are infinitely many primes of the form $4k + 1$?',
      answer: 'Take $P = 5$: $4(5) + 1 = 21 = 3 \\cdot 7$. Both prime factors $3$ and $7$ have the form $4k + 3$, because $(4k + 3)(4k\' + 3)$ lands back in the $4k + 1$ class. The $4k + 1$ case needs the quadratic shift $(2P)^2 + 1$ (previewed in Thm 2.17).',
    },
  },

  '2/thm-2.11': {
    intuition: {
      kind: 'basic',
      text: 'The factorial $n! = 1 \\cdot 2 \\cdot 3 \\cdots n$ is simultaneously divisible by every integer from $2$ up to $n$. Adding any such offset to $n!$ keeps that offset as a shared divisor of both terms, giving $n - 1$ consecutive composites in a row (or $n$ in a row using $(n+1)!$).',
    },
    statementFlow: {
      label: 'Statement:',
      rows: [
        {
          badge: '$n - 1$',
          title: 'Using $n!$',
          parts: [
            { type: 'pill', math: 'n \\ge 2', tone: 'blue' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: 'n! + 2,\\; n! + 3,\\; \\dots,\\; n! + n', tone: 'gold' },
            { type: 'connector', text: 'are all', tone: 'accent' },
            { type: 'pill', math: '\\text{composite}', tone: 'green' },
          ],
        },
        {
          badge: '$n$',
          title: 'Via $(n+1)!$',
          highlight: true,
          parts: [
            { type: 'pill', math: 'n \\ge 1', tone: 'blue' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: '(n+1)! + 2,\\; \\dots,\\; (n+1)! + (n+1)', tone: 'gold' },
            { type: 'connector', text: 'give $n$ consecutive', tone: 'accent' },
            { type: 'pill', math: '\\text{composites}', tone: 'green' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Explicit block of $5$ consecutive composites from $6! = 720$',
      caption: 'Each offset $k \\in \\{2, 3, 4, 5, 6\\}$ brings its own guaranteed factor $k$ into $720 + k$.',
      headers: ['Term', 'Value', 'Forced factorization', 'Why composite'],
      rows: [
        { cells: ['$6! + 2$', '$722$', '$2(360 + 1) = 2 \\cdot 361$', '$1 < 2 < 722$'] },
        { cells: ['$6! + 3$', '$723$', '$3(240 + 1) = 3 \\cdot 241$', '$1 < 3 < 723$'] },
        { cells: ['$6! + 4$', '$724$', '$4(180 + 1) = 4 \\cdot 181$', '$1 < 4 < 724$'] },
        { cells: ['$6! + 5$', '$725$', '$5(144 + 1) = 5 \\cdot 145$', '$1 < 5 < 725$'] },
        { cells: ['$6! + 6$', '$726$', '$6(120 + 1) = 6 \\cdot 121$', '$1 < 6 < 726$'], highlight: true },
      ],
      footer: 'Notice how every single entry factors automatically without searching for primes, and replacing $6!$ by $\\operatorname{lcm}(2, 3, 4, 5, 6) = 60$ already gives $[62, 66]$ ($5$ consecutive composites much earlier).',
    },
    example: {
      heading: 'Tightening $(n + 1)!$ to $L_n = \\operatorname{lcm}(2, \\dots, n + 1)$:',
      setupMath: 'n = 5:\\quad L_5 = \\operatorname{lcm}(2, 3, 4, 5, 6) = 60 \\ll 720 = 6!',
      branches: [
        {
          pillMath: 'k \\mid 60 \\quad (\\forall\\, k \\in \\{2, 3, 4, 5, 6\\})',
          pillTone: 'blue',
          label: 'the exact same divisibility property holds for $60$',
        },
        {
          pillMath: '62, 63, 64, 65, 66 \\text{ all composite}',
          pillTone: 'gold',
          label: 'divisible by $2, 3, 4, 5, 6$ respectively (between primes $61$ and $67$)',
        },
      ],
      conclusion: {
        connector: 'confirm',
        pillMath: '5 \\text{ consecutive composites starting at } 62',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'In Theorem 2.11’s factorial construction for $n = 6$ consecutive composites, we use $(6 + 1)! = 7! = 5040$. What is the first composite integer in that block?',
        inputPrefix: 'first term $=$',
        acceptedAnswers: ['5042'],
        correctFeedback: 'Correct: the block runs from $7! + 2 = 5042$ through $7! + 7 = 5047$ ($6$ consecutive composites).',
        wrongFeedback: 'Remember the block starts at $(n + 1)! + 2$, not $(n + 1)! + 1$ ($7! + 1 = 5041 = 71^2$ happens to be composite, yet $k = 1$ does not force compositeness in general).',
        revealAnswer: 'Answer: $5042 = 7! + 2$. The guaranteed $6$-term block is $7! + 2, 7! + 3, 7! + 4, 7! + 5, 7! + 6, 7! + 7$.',
      },
    },
    proof: {
      eyebrow: 'Divisibility Linearity',
      title: 'Proof of Arbitrarily Long Prime-Free Gaps',
      tone: 'gold',
      steps: [
        {
          heading: '1. Show $k$ divides $n! + k$ for every $k \\in \\{2, 3, \\dots, n\\}$',
          lines: [
            {
              math: '2 \\le k \\le n \\implies n! = 1 \\cdot 2 \\cdots k \\cdots n \\implies k \\mid n!',
              reason: '$k$ appears explicitly as one of the factors in $n!$.',
            },
            {
              math: 'k \\mid n! \\;\\land\\; k \\mid k \\xrightarrow{\\text{Thm 1.5(g)}} k \\mid (n! + k)',
              reason: 'Linearity of divisibility keeps $k$ as a divisor of the sum.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Verify $k$ is a proper divisor and count the block length',
          lines: [
            {
              math: 'n \\ge 2,\\; 2 \\le k \\le n \\implies n! \\ge 2 > 0 \\implies 1 < k < n! + k',
              reason: 'Because $k$ lies strictly between $1$ and $n! + k$, $n! + k$ is composite (Def 2.1).',
              highlight: true,
            },
            {
              math: '\\#\\{2, 3, \\dots, n\\} = n - 2 + 1 = n - 1 \\implies \\text{replace } n \\text{ by } n + 1 \\text{ for length } n',
              reason: 'The shifted block $(n + 1)! + 2, \\dots, (n + 1)! + (n + 1)$ contains exactly $n$ consecutive composites.',
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm211-n1',
        label: 'Boundary check:',
        prompt: 'Why did we start at $n! + 2$ instead of $n! + 1$?',
        answer: 'For $k = 1$, knowing $1 \\mid (n! + 1)$ tells us nothing because $1$ divides every integer. Indeed, $2! + 1 = 3$ and $3! + 1 = 7$ are prime (while $4! + 1 = 25$ is composite), so $n! + 1$ is not guaranteed composite.',
      },
    ],
    thinkPrompt: {
      question: 'Think: does Theorem 2.11 say $(n + 1)! + 2$ is the first time $n$ consecutive composites occur?',
      answer: 'Not at all: $(n + 1)!$ is wildly larger than necessary. For $n = 4$, $(n + 1)! + 2 = 122$ gives $[122, 125]$, whereas four consecutive composites already appear at $24, 25, 26, 27$ (between $23$ and $29$).',
    },
  },

  '2/def-2.12': {
    intuition: {
      kind: 'basic',
      text: 'The $p$-adic valuation $v_p(n)$ simply asks: how many times can you divide $n$ by the prime $p$ before $p$ stops going in evenly? Writing $n$ by its list $(v_2(n), v_3(n), v_5(n), \\dots)$ turns integers into coordinate vectors.',
    },
    statementFlow: {
      label: 'Definition:',
      subtitle: 'for a prime $p$ and $n \\in \\mathbb{Z}_{>0}$: the unique integer $e \\ge 0$ with $p^e \\parallel n$',
      caption: 'For $n = 1$, $p^0 \\mid 1$ and $p^1 \\nmid 1$, so $v_p(1) = 0$ for every prime $p$.',
      rows: [
        {
          badge: 'Exact Power',
          title: 'Exact Exponent',
          highlight: true,
          parts: [
            { type: 'pill', math: 'v_p(n) = e \\; (\\exists!\\, e \\in \\mathbb{Z}_{\\ge 0})', tone: 'green' },
            { type: 'connector', text: '⇔', tone: 'accent' },
            { type: 'pill', math: 'p^e \\mid n', tone: 'blue' },
            { type: 'connector', text: '&' },
            { type: 'pill', math: 'p^{e+1} \\nmid n', tone: 'gold' },
          ],
        },
        {
          badge: 'Split Form',
          title: 'Peeling off $p$',
          parts: [
            { type: 'pill', math: 'n = p^e m \\; (m \\in \\mathbb{Z}_{>0})', tone: 'blue' },
            { type: 'connector', text: '&' },
            { type: 'pill', math: 'p \\nmid m \\; (\\gcd(p, m) = 1)', tone: 'violet' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Reading integers as prime-exponent vectors $(v_2, v_3, v_5, v_7, \\dots)$',
      caption: 'Every positive integer is uniquely pinned down by its finite list of nonzero prime valuations.',
      headers: ['Integer $n$', 'Canonical form', '$v_2(n)$', '$v_3(n)$', '$v_5(n)$', 'All $p \\ge 7$'],
      rows: [
        { cells: ['$1$', 'empty product', '$0$', '$0$', '$0$', '$0$'] },
        { cells: ['$18$', '$2^1 \\cdot 3^2$', '$1$', '$2$', '$0$', '$0$'] },
        { cells: ['$40$', '$2^3 \\cdot 5^1$', '$3$', '$0$', '$1$', '$0$'] },
        { cells: ['$360 = 18 \\cdot 20$', '$2^3 \\cdot 3^2 \\cdot 5^1$', '$3$', '$2$', '$1$', '$0$'], highlight: true },
      ],
      footer: 'Whenever a prime $p$ does not divide $n$, we record $v_p(n) = 0$. In particular, $v_p(1) = 0$ for every prime $p$.',
    },
    example: {
      heading: 'Compute $v_p(n)$ by repeated division on:',
      setupMath: 'n = 192 = 2^6 \\cdot 3',
      branches: [
        {
          pillMath: '192 = 64 \\cdot 3 = 2^6 \\cdot 3 \\quad (2 \\nmid 3)',
          pillTone: 'blue',
          label: '$2^6 \\mid 192$ and $2^7 \\nmid 192$, so $2^6 \\parallel 192$',
        },
        {
          pillMath: 'v_2(192) = 6,\\; v_3(192) = 1,\\; v_5(192) = 0',
          pillTone: 'gold',
          label: 'zero for every prime $p \\ge 5$',
        },
      ],
      conclusion: {
        connector: 'give',
        pillMath: 'v_2(192) = 6',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'Compute $v_2(160)$ by peeling off factors of $2$ until an odd integer remains:',
        inputPrefix: '$v_2(160) =$',
        acceptedAnswers: ['5'],
        correctFeedback: 'Correct: $160 = 32 \\cdot 5 = 2^5 \\cdot 5$ with $2 \\nmid 5$, so $2^5 \\parallel 160$ and $v_2(160) = 5$.',
        wrongFeedback: 'Halve $160$ repeatedly: $160 \\to 80 \\to 40 \\to 20 \\to 10 \\to 5$ (odd). Count the divisions.',
        revealAnswer: 'Answer: $v_2(160) = 5$, because $160 = 2^5 \\cdot 5$ and $2 \\nmid 5$.',
      },
    },
    proof: {
      eyebrow: 'Well-Definedness of $v_p(n)$',
      title: 'Existence, Uniqueness, and Exact-Power Equivalence',
      tone: 'blue',
      steps: [
        {
          heading: '1. Existence of the maximal exponent $e$',
          whyMove: 'Show the set of valid exponents $k$ with $p^k \\mid n$ is nonempty and bounded above, so it admits a maximum.',
          lines: [
            {
              math: 'S := \\{k \\in \\mathbb{Z}_{\\ge 0} : p^k \\mid n\\}, \\qquad p^0 = 1 \\mid n \\implies 0 \\in S',
              reason: 'The set $S$ is nonempty because $1$ divides every integer $n > 0$.',
            },
            {
              math: 'p^k \\mid n \\xrightarrow{\\text{Thm 1.5(f)}} k < 2^k \\le p^k \\le n \\implies S \\subseteq \\{0, 1, \\dots, n - 1\\}',
              reason: 'Since $p \\ge 2$ and $k < 2^k$ for all $k \\ge 0$, $S$ is finite; setting $e := \\max S$ yields $p^e \\mid n$ and $p^{e+1} \\nmid n$ ($p^e \\parallel n$).',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Uniqueness of $e$ satisfying $p^e \\parallel n$',
          lines: [
            {
              math: 'p^{e\'} \\parallel n \\;\\land\\; e\' < e \\implies e\' + 1 \\le e \\implies p^{e\'+1} \\mid p^e \\mid n \\; (\\bot)',
              reason: 'Contradicts $p^{e\'+1} \\nmid n$; symmetrically $e < e\'$ is impossible, so $e\' = e$ is unique.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Equivalence with $n = p^e m$ ($p \\nmid m$) and canonical form',
          lines: [
            {
              math: 'm = \\frac{n}{p^e} \\in \\mathbb{Z}_{>0}: \\qquad p^{e+1} \\nmid n \\iff p \\nmid m \\iff \\gcd(p, m) = 1',
              reason: 'Writing $n = p^e m$ for $m = n / p^e \\in \\mathbb{Z}_{>0}$, primality of $p$ makes $p \\nmid m$ equivalent to $\\gcd(p, m) = 1$ (Def 2.1).',
            },
            {
              math: 'n = p^e m \\; (p \\nmid m) \\xrightarrow{\\text{Def 2.8}} e \\text{ is the canonical exponent of } p \\text{ in } n \\; (v_p(1) = 0)',
              reason: 'When $e > 0$, multiplying $p^e$ by the canonical factorization of $m$ gives $p$ exact multiplicity $e$ in Def 2.8; when $e = 0$ (including $n = 1$), $p \\nmid n$ so $p$ does not appear in Def 2.8.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-def212-zero',
        label: 'Why $n > 0$ here:',
        prompt: 'Why does Definition 2.12 restrict to $n \\in \\mathbb{Z}_{>0}$ rather than $n = 0$?',
        answer: 'For every $e \\ge 0$, $p^e$ divides $0$ ($0 = p^e \\cdot 0$), so there is no largest integer exponent $e$ dividing $0$. Later in Chapter 8 (Def 8.1), one adopts the convention $v_p(0) = +\\infty$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: why can we not define an additive base-$6$ exponent (highest power of $6$ dividing $n$) for the composite base $6$?',
      answer: 'Try $a = 2$ and $b = 3$: the highest power of $6$ dividing $2$ is $6^0$ (base-$6$ exponent $0$) and the highest power of $6$ dividing $3$ is $6^0$ (base-$6$ exponent $0$), yet $6^1 \\parallel (2 \\cdot 3) = 6$ has base-$6$ exponent $1 \\neq 0 + 0$. Additivity on products needs Lemma 2.6, which holds only when the base is prime.',
    },
  },

  '2/thm-2.14': {
    intuition: {
      kind: 'key-tip',
      text: 'Any identity built solely from multiplication, $\\gcd$, and $\\operatorname{lcm}$ on $a, b, c$ splits independently at each prime (Thm 2.13). At any fixed prime, sorting the three prime exponents from smallest to largest turns every $\\min$ and $\\max$ into plain addition.',
    },
    statementFlow: {
      label: 'Statement:',
      subtitle: 'for all positive integers $a, b, c$',
      rows: [
        {
          badge: '(1)',
          title: 'Triple Product Law',
          highlight: true,
          parts: [
            { type: 'pill', math: '\\gcd(a,b,c) \\cdot \\operatorname{lcm}(ab,bc,ca) = abc', tone: 'green' },
          ],
        },
        {
          badge: '(2)',
          title: 'Dual Product Law',
          parts: [
            { type: 'pill', math: '\\operatorname{lcm}(a,b,c) \\cdot \\gcd(ab,bc,ca) = abc', tone: 'blue' },
          ],
        },
        {
          badge: '(3)',
          title: 'Ratio Symmetry',
          parts: [
            { type: 'pill', math: '\\frac{\\operatorname{lcm}(a,b,c)^2}{\\operatorname{lcm}(a,b)\\operatorname{lcm}(b,c)\\operatorname{lcm}(c,a)} = \\frac{\\gcd(a,b,c)^2}{\\gcd(a,b)\\gcd(b,c)\\gcd(c,a)}', tone: 'gold' },
          ],
        },
        {
          badge: '(4)',
          title: 'Distributive Laws',
          parts: [
            { type: 'pill', math: '\\gcd\\bigl(a, \\operatorname{lcm}(b,c)\\bigr) = \\operatorname{lcm}\\bigl(\\gcd(a,b), \\gcd(a,c)\\bigr)', tone: 'violet' },
            { type: 'connector', text: '&' },
            { type: 'pill', math: '\\operatorname{lcm}\\bigl(a, \\gcd(b,c)\\bigr) = \\gcd\\bigl(\\operatorname{lcm}(a,b), \\operatorname{lcm}(a,c)\\bigr)', tone: 'violet' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Watch all 4 identities collapse at one prime $p$ when $(\\alpha, \\beta, \\gamma) = (1, 2, 4)$',
      caption: 'Set $a = p^1, b = p^2, c = p^4$ so $\\alpha = 1 \\le \\beta = 2 \\le \\gamma = 4$. Every identity is just integer addition.',
      headers: ['Identity', 'Left exponent at $p$', 'Right exponent at $p$'],
      rows: [
        { cells: ['(1) $\\gcd(a,b,c)\\operatorname{lcm}(ab,bc,ca) = abc$', '$\\min(1,2,4) + \\max(3,6,5) = 1 + 6 = 7$', '$1 + 2 + 4 = 7$'], highlight: true },
        { cells: ['(2) $\\operatorname{lcm}(a,b,c)\\gcd(ab,bc,ca) = abc$', '$\\max(1,2,4) + \\min(3,6,5) = 4 + 3 = 7$', '$1 + 2 + 4 = 7$'] },
        { cells: ['(3) Cross-multiplied ratio', '$2(4) + (1 + 2 + 1) = 12$', '$2(1) + (2 + 4 + 4) = 12$'] },
        { cells: ['(4) $\\gcd(a, \\operatorname{lcm}(b,c))$ vs $\\operatorname{lcm}(\\gcd(a,b),\\gcd(a,c))$', '$\\min(1, \\max(2,4)) = \\min(1,4) = 1$', '$\\max(\\min(1,2),\\min(1,4)) = \\max(1,1) = 1$'] },
      ],
      footer: 'Because two positive integers match if and only if their $v_p$ exponents match at every prime $p$ (Thm 2.7), verifying these sorted exponent equalities proves all four theorems completely.',
    },
    example: {
      heading: 'Test identity (1) numerically on:',
      setupMath: '(a, b, c) = (2, 4, 8) \\implies (ab, bc, ca) = (8, 32, 16)',
      interactiveCheck: {
        promptText: 'For $(a, b, c) = (2, 4, 8)$, we have $\\gcd(2, 4, 8) = 2$ and $abc = 64$. What is $\\operatorname{lcm}(8, 32, 16)$?',
        inputPrefix: '$\\operatorname{lcm} =$',
        acceptedAnswers: ['32'],
        correctFeedback: 'Correct: $\\operatorname{lcm}(8, 32, 16) = 32$, and $2 \\cdot 32 = 64 = abc$ (whereas $\\gcd(2,4,8)\\cdot\\operatorname{lcm}(2,4,8) = 2 \\cdot 8 = 16 \\neq 64$).',
        wrongFeedback: 'Both $8$ and $16$ divide $32$, so the least common multiple of $8, 32, 16$ is the largest one.',
        revealAnswer: 'Answer: $32$, verifying $\\gcd(2,4,8) \\cdot \\operatorname{lcm}(8,32,16) = 2 \\cdot 32 = 64 = 2 \\cdot 4 \\cdot 8$.',
      },
    },
    proof: {
      eyebrow: 'Prime-by-Prime Localization (Thm 2.13)',
      title: 'Proof of All Four Lattice Identities',
      tone: 'blue',
      steps: [
        {
          heading: '1. Parts (1) and (2): sort $\\alpha \\le \\beta \\le \\gamma$ at an arbitrary prime $p$',
          whyMove: 'Both identities are completely symmetric in $(a, b, c)$, so sorting $v_p(a) \\le v_p(b) \\le v_p(c)$ removes every $\\min$ and $\\max$ without losing generality.',
          lines: [
            {
              math: '\\alpha := v_p(a),\\; \\beta := v_p(b),\\; \\gamma := v_p(c), \\qquad \\text{WLOG } \\alpha \\le \\beta \\le \\gamma',
              reason: 'Fix an arbitrary prime $p$; by symmetry of $(a, b, c)$, sort the three exponents.',
            },
            {
              math: '\\alpha + \\beta \\le \\alpha + \\gamma \\le \\beta + \\gamma',
              reason: 'Order the three pairwise sums directly from $\\alpha \\le \\beta \\le \\gamma$.',
            },
            {
              math: 'v_p\\bigl(\\gcd(a,b,c)\\operatorname{lcm}(ab,bc,ca)\\bigr) = \\alpha + (\\beta + \\gamma) = \\alpha + \\beta + \\gamma = v_p(abc)',
              reason: 'Apply Thm 2.13(1, 3): $\\min(\\alpha,\\beta,\\gamma) = \\alpha$ and $\\max(\\alpha+\\beta,\\beta+\\gamma,\\gamma+\\alpha) = \\beta+\\gamma$.',
              highlight: true,
            },
            {
              math: 'v_p\\bigl(\\operatorname{lcm}(a,b,c)\\gcd(ab,bc,ca)\\bigr) = \\gamma + (\\alpha + \\beta) = \\alpha + \\beta + \\gamma = v_p(abc)',
              reason: 'Same sorted check proves part (2) at every prime $p$.',
            },
          ],
        },
        {
          heading: '2. Part (3): clear denominators and compare $v_p$',
          lines: [
            {
              math: '\\operatorname{lcm}(a,b,c)^2\\gcd(a,b)\\gcd(b,c)\\gcd(c,a) = \\gcd(a,b,c)^2\\operatorname{lcm}(a,b)\\operatorname{lcm}(b,c)\\operatorname{lcm}(c,a)',
              reason: 'Cross-multiply the positive denominators to obtain an equivalent integer product identity.',
            },
            {
              math: 'v_p(\\text{cleared LHS}) = 2\\max(\\alpha,\\beta,\\gamma) + \\min(\\alpha,\\beta) + \\min(\\beta,\\gamma) + \\min(\\gamma,\\alpha) = 2\\gamma + (\\alpha + \\beta + \\alpha)',
              reason: 'With $\\alpha \\le \\beta \\le \\gamma$, the pairwise minima are $\\alpha, \\beta, \\alpha$.',
            },
            {
              math: 'v_p(\\text{cleared RHS}) = 2\\min(\\alpha,\\beta,\\gamma) + \\max(\\alpha,\\beta) + \\max(\\beta,\\gamma) + \\max(\\gamma,\\alpha) = 2\\alpha + (\\beta + \\gamma + \\gamma)',
              reason: 'Both sides equal $2\\alpha + \\beta + 2\\gamma$ for every prime $p$, proving equality by Thm 2.7.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Part (4): distributive laws (symmetric in $b, c$ only)',
          whyMove: 'Notice $a$ plays a distinct role from $b$ and $c$, so only sort $\\beta \\le \\gamma$ (do not swap $a$ with $b$ or $c$).',
          lines: [
            {
              math: '\\text{WLOG } \\beta \\le \\gamma \\implies \\max(\\beta, \\gamma) = \\gamma,\\quad \\min(\\beta, \\gamma) = \\beta',
              reason: 'Sorting only $b$ and $c$ preserves the role of $a$.',
            },
            {
              math: '\\min(\\alpha, \\beta) \\le \\min(\\alpha, \\gamma) \\implies \\max\\bigl(\\min(\\alpha, \\beta),\\; \\min(\\alpha, \\gamma)\\bigr) = \\min(\\alpha, \\gamma) = \\min\\bigl(\\alpha,\\; \\max(\\beta, \\gamma)\\bigr)',
              reason: 'Proves $\\gcd(a, \\operatorname{lcm}(b, c)) = \\operatorname{lcm}(\\gcd(a, b), \\gcd(a, c))$ at every prime $p$.',
              highlight: true,
            },
            {
              math: '\\max(\\alpha, \\beta) \\le \\max(\\alpha, \\gamma) \\implies \\min\\bigl(\\max(\\alpha, \\beta),\\; \\max(\\alpha, \\gamma)\\bigr) = \\max(\\alpha, \\beta) = \\max\\bigl(\\alpha,\\; \\min(\\beta, \\gamma)\\bigr)',
              reason: 'Proves $\\operatorname{lcm}(a, \\gcd(b, c)) = \\gcd(\\operatorname{lcm}(a, b), \\operatorname{lcm}(a, c))$ at every prime $p$.',
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm214-ie',
        label: 'Bonus identity:',
        prompt: 'Check the inclusion-exclusion identity $\\operatorname{lcm}(a, b, c) = \\dfrac{abc\\,\\gcd(a, b, c)}{\\gcd(a, b)\\gcd(b, c)\\gcd(c, a)}$ by substituting sorted exponents $\\alpha \\le \\beta \\le \\gamma$.',
        answer: 'The left exponent is $\\gamma$, while the right exponent is $(\\alpha + \\beta + \\gamma) + \\alpha - (\\alpha + \\beta + \\alpha) = \\gamma$. They match at every prime $p$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: why could we assume $\\alpha \\le \\beta \\le \\gamma$ in parts (1)–(3), but only $\\beta \\le \\gamma$ in part (4)?',
      answer: 'Parts (1)–(3) are completely symmetric under any permutation of $(a, b, c)$. Part (4) singles out $a$ on the outside and only keeps symmetry between $b$ and $c$, so you may only assume $\\beta \\le \\gamma$.',
    },
  },

  '2/thm-2.15': {
    intuition: {
      kind: 'key-tip',
      text: 'Sums resist divisibility while products invite finite divisor lists. Every identity here turns a sum into a product: multiply by $c$ and add $ab$ for SFFT, telescope $a^n \\mp b^n$, and add and subtract $4a^2 b^2$ for Sophie Germain.',
    },
    statementFlow: {
      label: 'Three Core Factorizations:',
      subtitle: 'for all integers (more generally in any integral domain, where nonzero $c$ cancels cleanly) and $n \\in \\mathbb{Z}_{>0}$',
      rows: [
        {
          badge: '(1)',
          title: 'SFFT ($c \\neq 0$)',
          highlight: true,
          parts: [
            { type: 'pill', math: 'cxy + ax + by = k \\; (c \\neq 0)', tone: 'blue' },
            { type: 'connector', text: '⇔', tone: 'accent' },
            { type: 'pill', math: '(cx + b)(cy + a) = ck + ab', tone: 'green' },
          ],
        },
        {
          badge: '(2)',
          title: 'Power Telescoping',
          parts: [
            { type: 'pill', math: 'a^n - b^n = (a - b)\\sum_{j=0}^{n-1} a^{n-1-j} b^j', tone: 'gold' },
            { type: 'connector', text: '; odd $n$:' },
            { type: 'pill', math: 'a^n + b^n = (a + b)\\sum_{j=0}^{n-1} (-1)^j a^{n-1-j} b^j', tone: 'gold' },
          ],
        },
        {
          badge: '(3)',
          title: 'Sophie Germain',
          parts: [
            { type: 'pill', math: 'a^4 + 4b^4 = (a^2 - 2ab + 2b^2)(a^2 + 2ab + 2b^2)', tone: 'violet' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'property-grid',
      heading: 'How to recognize which factorization to reach for',
      cards: [
        {
          math: 'xy + ax + by = k',
          label: 'Bilinear $xy$ + linear $x, y$: add $ab$ to factor $(x + b)(y + a) = k + ab$.',
          tone: 'blue',
        },
        {
          math: 'cxy + ax + by = k \\; (c \\neq 1)',
          label: 'Multiply by $c$ first so $c^2 xy = (cx)(cy)$ stays inside $\\mathbb{Z}$.',
          tone: 'green',
        },
        {
          math: 'a^n - b^n,\\quad a^{\\text{odd}} + b^{\\text{odd}}',
          label: 'Difference of powers always factors; sum of powers factors whenever $n$ has an odd divisor $> 1$.',
          tone: 'gold',
        },
        {
          math: 'a^4 + 4b^4 = (a^2 + 2b^2)^2 - (2ab)^2',
          label: 'Looks like a sum of two squares until you add and subtract $4a^2 b^2$.',
          tone: 'violet',
        },
      ],
    },
    example: {
      heading: 'Apply non-monic SFFT to:',
      setupMath: '3xy + 2x - 5y = 7',
      branches: [
        {
          pillMath: '\\times 3:\\quad 9xy + 6x - 15y = 21',
          pillTone: 'blue',
          label: 'multiply by $c = 3$ so $9xy = (3x)(3y)$',
        },
        {
          pillMath: '+ (-5)(2) = -10:\\quad (3x - 5)(3y + 2) = 11',
          pillTone: 'gold',
          label: 'add $ab = 2(-5) = -10$ to both sides',
        },
      ],
      conclusion: {
        connector: 'give',
        pillMath: '(3x - 5)(3y + 2) = 11',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'Use Sophie Germain on $a = 3, b = 2$ to factor $3^4 + 4 \\cdot 2^4 = 145$. What is the smaller positive factor $a^2 - 2ab + 2b^2$?',
        inputPrefix: 'smaller factor $=$',
        acceptedAnswers: ['5'],
        correctFeedback: 'Correct: $3^2 - 2(3)(2) + 2(2^2) = 9 - 12 + 8 = 5$, and the larger factor is $9 + 12 + 8 = 29$ ($5 \\cdot 29 = 145$).',
        wrongFeedback: 'Plug $a = 3, b = 2$ into $a^2 - 2ab + 2b^2 = (a - b)^2 + b^2$.',
        revealAnswer: 'Answer: $5$, because $(3 - 2)^2 + 2^2 = 5$ and $(3 + 2)^2 + 2^2 = 29$, giving $145 = 5 \\cdot 29$.',
      },
    },
    proof: {
      eyebrow: 'Direct Algebraic Verification',
      title: 'Proof of All Three Factorizations',
      tone: 'gold',
      steps: [
        {
          heading: '1. Non-monic SFFT (with monic as $c = 1$)',
          lines: [
            {
              math: '(cx + b)(cy + a) = c^2 xy + cax + cby + ab = c(cxy + ax + by) + ab',
              reason: 'Expand the product and factor $c$ out of the first three terms.',
              highlight: true,
            },
            {
              math: 'c \\neq 0:\\; cxy + ax + by = k \\iff c(cxy + ax + by) + ab = ck + ab \\iff (cx + b)(cy + a) = ck + ab',
              reason: 'In $\\mathbb{Z}$ (or any integral domain, which has no zero divisors), canceling $c \\neq 0$ makes multiplying by $c$ and adding $ab$ a full equivalence.',
            },
          ],
        },
        {
          heading: '2. Difference and odd sum of $n$-th powers',
          lines: [
            {
              math: '(a - b)\\sum_{j=0}^{n-1} a^{n-1-j} b^j = \\sum_{j=0}^{n-1} a^{n-j} b^j - \\sum_{j=0}^{n-1} a^{n-1-j} b^{j+1}',
              reason: 'Distribute $a$ and $-b$ across the geometric sum.',
            },
            {
              math: '= \\left(a^n + \\sum_{j=1}^{n-1} a^{n-j} b^j\\right) - \\left(\\sum_{j=1}^{n-1} a^{n-j} b^j + b^n\\right) = a^n - b^n',
              reason: 'Set $i = j + 1$ in the second sum ($i = 1, \\dots, n$), rename $i$ back to $j$, and separate $j = 0$ ($a^n$) and $j = n$ ($b^n$); every middle term $1 \\le j \\le n - 1$ cancels (empty sum for $n = 1$).',
              highlight: true,
            },
            {
              math: 'n \\text{ odd},\\; b \\mapsto -b:\\; a^n - (-b)^n = a^n + b^n = (a + b)\\sum_{j=0}^{n-1} (-1)^j a^{n-1-j} b^j',
              reason: 'Because $n$ is odd, $(-b)^n = -b^n$, flipping the minus sign to a plus sign.',
            },
          ],
        },
        {
          heading: '3. Sophie Germain’s identity by completing the middle square',
          whyMove: 'Notice $a^4 + 4b^4 = (a^2)^2 + (2b^2)^2$ is missing only the cross-term $4a^2 b^2 = (2ab)^2$ to become a perfect square.',
          lines: [
            {
              math: 'a^4 + 4b^4 = (a^4 + 4a^2 b^2 + 4b^4) - 4a^2 b^2 = (a^2 + 2b^2)^2 - (2ab)^2',
              reason: 'Add and subtract $4a^2 b^2$ to build a difference of squares.',
              highlight: true,
            },
            {
              math: '= (a^2 - 2ab + 2b^2)(a^2 + 2ab + 2b^2) = \\bigl((a - b)^2 + b^2\\bigr)\\bigl((a + b)^2 + b^2\\bigr)',
              reason: 'Apply the difference-of-squares factorization and complete the square in each factor to see positivity.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm215-even-odd',
        label: 'Even exponent with odd divisor:',
        prompt: 'Does $a^6 + b^6$ fail to factor just because $6$ is even?',
        answer: 'No. Because $6 = 2 \\cdot 3$ has the odd divisor $3$, regrouping as $(a^2)^3 + (b^2)^3$ applies part (2) to yield $(a^2 + b^2)(a^4 - a^2 b^2 + b^4)$. Only pure powers of $2$ (like $a^2 + b^2$, $a^4 + b^4$) lack an odd-power split.',
      },
    ],
    thinkPrompt: {
      question: 'Think: when solving $(x - 3)(y - 2) = 6$ over all integers $\\mathbb{Z}^2$ (not just $\\mathbb{Z}_{>0}^2$), how many solutions exist?',
      answer: 'Eight solutions, not four: you must include the four negative factor pairs $(-1, -6), (-2, -3), (-3, -2), (-6, -1)$ alongside the four positive pairs.',
    },
  },

  '2/thm-2.16': {
    intuition: {
      kind: 'basic',
      text: 'Clearing a $k$-th root or a logarithm converts it into an equation of integer powers (such as $n b^k = a^k$ or $a^r = b^s$). By Theorem 2.13, those integer powers must match prime exponent by prime exponent, turning irrationality into a single line of $v_p$ arithmetic.',
    },
    statementFlow: {
      label: 'Three Criteria:',
      rows: [
        {
          badge: '(1)',
          title: '$k$-th Root',
          highlight: true,
          parts: [
            { type: 'pill', math: '\\sqrt[k]{n} \\in \\mathbb{Q} \\; (n \\ge 1,\\; k \\ge 2)', tone: 'blue' },
            { type: 'connector', text: '⇔', tone: 'accent' },
            { type: 'pill', math: '\\forall p,\\; k \\mid v_p(n)', tone: 'green' },
            { type: 'connector', text: '⇔', tone: 'accent' },
            { type: 'pill', math: 'n = m^k \\; (m \\in \\mathbb{Z}_{>0})', tone: 'green' },
          ],
        },
        {
          badge: '(2)',
          title: 'Log Ratio',
          parts: [
            { type: 'pill', math: '\\dfrac{\\ln a}{\\ln b} \\in \\mathbb{Q} \\; (a, b \\ge 2)', tone: 'blue' },
            { type: 'connector', text: '⇔', tone: 'accent' },
            { type: 'pill', math: '\\exists\\, r, s \\in \\mathbb{Z}_{>0}:\\; a^r = b^s', tone: 'gold' },
            { type: 'connector', text: '⇔', tone: 'accent' },
            { type: 'pill', math: '\\exists\\, c \\ge 2,\\; u, v \\in \\mathbb{Z}_{>0}:\\; a = c^u,\\; b = c^v', tone: 'green' },
          ],
        },
        {
          badge: '(3)',
          title: 'Quadratic Surds',
          parts: [
            { type: 'pill', math: 'a \\in \\mathbb{R} \\setminus \\mathbb{Q}', tone: 'violet' },
            { type: 'connector', text: '&' },
            { type: 'pill', math: '\\exists\\, b \\in \\mathbb{R}:\\; a + b,\\; ab \\in \\mathbb{Q}', tone: 'gold' },
            { type: 'connector', text: 'imply', tone: 'accent' },
            { type: 'pill', math: '\\exists\\, r, s \\in \\mathbb{Q}:\\; a = r \\pm \\sqrt{s} \\; (s > 0,\\; \\sqrt{s} \\notin \\mathbb{Q})', tone: 'green' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Testing prime-exponent alignment on three concrete numbers',
      caption: 'Look straight at the exponent vectors to tell rational from irrational in seconds.',
      headers: ['Number', 'Cleared integer equation', 'Prime-exponent verdict'],
      rows: [
        { cells: ['$\\sqrt[4]{48}$', '$48 = 2^4 \\cdot 3^1$', '$4 \\nmid v_3(48) = 1 \\implies$ irrational'] },
        { cells: ['$\\log_8 32$', '$8^r = 32^s \\iff 2^{3r} = 2^{5s}$', 'Proportional $(3r = 5s)$: rational ($5/3$)'], highlight: true },
        { cells: ['$\\log_{12} 18$', '$12^r = 18^s \\iff 2^{2r} 3^r = 2^s 3^{2s}$', '$2r = s$ and $r = 2s \\implies r = s = 0$ ($\\bot$): irrational'] },
      ],
      footer: 'Notice on $\\log_{12} 18$ that $12$ and $18$ share the exact same prime support $\\{2, 3\\}$, yet their exponent vectors $(2, 1)$ and $(1, 2)$ are not proportional.',
    },
    example: {
      heading: 'Verify part (1) by building a perfect cube from:',
      setupMath: '36 = 2^2 \\cdot 3^2',
      interactiveCheck: {
        promptText: 'What is the smallest positive integer $m$ such that $\\sqrt[3]{36m}$ is rational?',
        inputPrefix: '$m =$',
        acceptedAnswers: ['6'],
        correctFeedback: 'Correct: $36 = 2^2 \\cdot 3^2$ needs one more $2$ and one more $3$ so both exponents are divisible by $3$, giving $m = 2 \\cdot 3 = 6$ ($\\sqrt[3]{216} = 6$).',
        wrongFeedback: 'By part (1), $3$ must divide both $v_2(36m) = 2 + v_2(m)$ and $v_3(36m) = 2 + v_3(m)$.',
        revealAnswer: 'Answer: $m = 6$, since $36 \\cdot 6 = 2^3 \\cdot 3^3 = 6^3$ is the smallest multiple of $36$ with all prime exponents divisible by $3$.',
      },
    },
    proof: {
      eyebrow: 'p-adic Valuations + Quadratic Formula',
      title: 'Proof of All Three Irrationality Criteria',
      tone: 'blue',
      steps: [
        {
          heading: '1. Part (1): $k$-th root irrationality',
          whyMove: 'Clear the fraction $\\sqrt[k]{n} = a/b$ to $n b^k = a^k$ and apply $v_p$ at every prime $p$ (no need even to assume $\\gcd(a, b) = 1$).',
          lines: [
            {
              math: '\\sqrt[k]{n} = \\frac{a}{b} \\; (a, b \\in \\mathbb{Z}_{>0}) \\implies n b^k = a^k',
              reason: 'Because $\\sqrt[k]{n} > 0$, any rational value writes as $a/b$ with positive integers $a, b$.',
            },
            {
              math: 'v_p(n) + k\\,v_p(b) = k\\,v_p(a) \\implies v_p(n) = k\\bigl(v_p(a) - v_p(b)\\bigr)',
              reason: 'By Thm 2.13(1), $k \\mid v_p(n)$ for every prime $p$.',
              highlight: true,
            },
            {
              math: '\\forall p,\\; k \\mid v_p(n) \\xrightarrow{\\text{Thm 2.13(5)}} n = m^k \\text{ with } m = \\prod_p p^{v_p(n)/k} \\in \\mathbb{Z}_{>0}',
              reason: 'Conversely, $n = m^k$ immediately gives $\\sqrt[k]{n} = m \\in \\mathbb{Q}$.',
            },
          ],
        },
        {
          heading: '2. Part (2): logarithmic ratio irrationality',
          whyMove: 'Write the positive rational ratio $\\ln a / \\ln b = s/r$ in lowest terms ($\\gcd(r, s) = 1$) so Euclid’s Lemma (Thm 1.8(d)) constructs the common integer base $c$ directly.',
          lines: [
            {
              math: 'a, b \\ge 2 \\implies \\frac{\\ln a}{\\ln b} > 0; \\qquad \\frac{\\ln a}{\\ln b} = \\frac{s}{r} \\; (r, s \\in \\mathbb{Z}_{>0},\\; \\gcd(r, s) = 1) \\iff a^r = b^s',
              reason: 'Clearing denominators gives $r \\ln a = s \\ln b \\iff \\ln(a^r) = \\ln(b^s) \\iff a^r = b^s$.',
            },
            {
              math: 'r\\,v_p(a) = s\\,v_p(b) \\;\\land\\; \\gcd(r, s) = 1 \\xrightarrow{\\text{Thm 1.8(d)}} s \\mid v_p(a) \\;\\land\\; \\frac{v_p(a)}{s} = \\frac{v_p(b)}{r} \\in \\mathbb{Z}_{\\ge 0}',
              reason: 'Comparing $v_p(a^r) = v_p(b^s)$ via Thm 2.13(1) and applying Euclid’s Lemma makes $v_p(a)/s$ a nonnegative integer at every prime $p$.',
              highlight: true,
            },
            {
              math: 'c := \\prod_p p^{v_p(a)/s} \\ge 2 \\implies a = c^s,\\; b = c^r',
              reason: 'Since $a \\ge 2$, some prime has $v_p(a) \\ge 1$; as $s \\mid v_p(a)$ with $s > 0$, we have $v_p(a)/s \\ge 1$ and $c \\ge 2$. Conversely, $a = c^s, b = c^r \\implies \\ln a / \\ln b = s/r \\in \\mathbb{Q}$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Part (3): quadratic surds',
          whyMove: 'Because $a$ and $b$ are the two roots of $(X - a)(X - b) = X^2 - (a + b)X + ab$, completing the square expresses $a$ purely in terms of the two rational numbers $a + b$ and $ab$.',
          lines: [
            {
              math: 'a^2 - (a + b)a + ab = 0 \\implies \\left(a - \\frac{a + b}{2}\\right)^2 = \\frac{(a + b)^2 - 4ab}{4}',
              reason: 'Complete the square directly using only the two rational combinations $a + b$ and $ab$.',
            },
            {
              math: 'r := \\frac{a + b}{2} \\in \\mathbb{Q}, \\quad s := \\frac{(a + b)^2 - 4ab}{4} \\in \\mathbb{Q} \\implies a = r \\pm \\sqrt{s}',
              reason: 'Since $a \\in \\mathbb{R} \\setminus \\mathbb{Q}$ and $r \\in \\mathbb{Q}$, $\\pm\\sqrt{s} = a - r$ is real and irrational, forcing $s > 0$ and $\\sqrt{s} \\notin \\mathbb{Q}$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm216-ab',
        label: 'Watch the hypothesis in (3):',
        prompt: 'If $a + b \\in \\mathbb{Q}$ and $ab \\in \\mathbb{Q}$, must $a$ and $b$ individually be rational?',
        answer: 'No. Take $a = 2 + \\sqrt{3}$ and $b = 2 - \\sqrt{3}$: then $a + b = 4 \\in \\mathbb{Q}$ and $ab = 1 \\in \\mathbb{Q}$, while both $a$ and $b$ are irrational quadratic surds.',
      },
    ],
    thinkPrompt: {
      question: 'Think: why did Step 1 never need to write $\\sqrt[k]{n} = a/b$ in lowest terms ($\\gcd(a, b) = 1$)?',
      answer: 'Any common factor $g$ of $a$ and $b$ adds $k\\,v_p(g)$ to both sides of $v_p(n) + k\\,v_p(b) = k\\,v_p(a)$ and cancels cleanly in $v_p(a) - v_p(b)$. Using $v_p$ bypasses lowest-terms reduction automatically.',
    },
  },

  '2/thm-2.17': {
    intuition: {
      kind: 'key-tip',
      text: 'If $\\gcd(a, d) = g > 1$, then $g$ divides every term $a + kd$, forcing every term beyond $a$ to be composite. Dirichlet’s Theorem proves the converse: whenever $\\gcd(a, d) = 1$, infinitely many primes lie in $a + kd$. Special classes ($4k + 1$, $8k - 1$) already admit quadratic Euclid proofs previewing Chapters 5 and 9.',
    },
    statementFlow: {
      label: 'Statement:',
      subtitle: 'for positive integers $a, d$',
      rows: [
        {
          badge: 'Dirichlet',
          title: 'Coprime Progression',
          highlight: true,
          parts: [
            { type: 'pill', math: '\\gcd(a, d) = 1', tone: 'blue' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: '\\{a + kd : k \\ge 0\\} \\text{ contains infinitely many primes}', tone: 'green' },
          ],
        },
        {
          badge: 'Converse',
          title: 'Shared Factor Trap',
          parts: [
            { type: 'pill', math: 'g = \\gcd(a, d) > 1', tone: 'red' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: 'g \\mid (a + kd) \\;(\\forall k \\ge 0) \\implies \\text{at most one prime } (a = g)', tone: 'gold' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'How far elementary Euclid constructions reach vs. full Dirichlet',
      caption: 'Note: Steps 2–4 below preview congruence notation $x \\equiv y \\pmod{q}$ (meaning $q \\mid (x - y)$, covered formally in Chapter 3) and Theorems 4.7, 5.1, and 9.14(2).',
      headers: ['Target primes', 'Euclid witness $N$', 'Mechanism & Chapter'],
      rows: [
        { cells: ['$4k + 3$ and $6k + 5$', '$4P - 1$, $6P - 1$', 'Pure Ch. 2 closure of $dm + 1$ (Thm 2.10)'] },
        { cells: ['$4k + 1$', '$(2P)^2 + 1$', 'Quadratic witness + FLT (Preview: Ch. 5, Thm 5.1)'], highlight: true },
        { cells: ['$8k - 1$', '$8P^2 - 1$', 'Quadratic witness + 2nd Supp. (Preview: Ch. 9, Thm 9.14(2))'] },
        { cells: ['Any $a + kd$ ($\\gcd(a,d)=1$)', 'Analytic $L(1, \\chi) \\neq 0$', 'Dirichlet (1837): cite directly on ISI/CMI exams'] },
      ],
    },
    example: {
      heading: 'Test the quadratic Euclid witnesses on small prime lists:',
      setupMath: 'P = 13 \\implies (2P)^2 + 1 = 677 \\; (4 \\cdot 169 + 1), \\qquad P = 23 \\implies 8P^2 - 1 = 4231 \\; (8 \\cdot 529 - 1)',
      setupText: 'Both $677$ and $4231$ are prime, landing directly in their target classes $4k + 1$ and $8k - 1$ outside the starting sets.',
      interactiveCheck: {
        promptText: 'Among the three progressions $15k + 6$, $15k + 10$, and $15k + 11$ ($k \\ge 0$), only one contains infinitely many primes. Enter its constant term $a$:',
        inputPrefix: '$a =$',
        acceptedAnswers: ['11'],
        correctFeedback: 'Correct: $\\gcd(11, 15) = 1$, so $15k + 11$ has infinitely many primes ($11, 41, 71, 101, \\dots$). Meanwhile $3 \\mid (15k + 6)$ and $5 \\mid (15k + 10)$.',
        wrongFeedback: 'Check $\\gcd(a, 15)$ for $a \\in \\{6, 10, 11\\}$: Dirichlet requires $\\gcd(a, 15) = 1$.',
        revealAnswer: 'Answer: $a = 11$, because $\\gcd(11, 15) = 1$ whereas $\\gcd(6, 15) = 3 > 1$ and $\\gcd(10, 15) = 5 > 1$.',
      },
    },
    proof: {
      eyebrow: 'Necessity + Quadratic Euclid Previews',
      title: 'Proof of Necessity and Elementary Special Cases',
      tone: 'violet',
      steps: [
        {
          heading: '1. Necessity of $\\gcd(a, d) = 1$ (pure Chapter 1–2)',
          lines: [
            {
              math: 'g = \\gcd(a, d) > 1 \\implies g \\mid a \\;\\land\\; g \\mid d \\xrightarrow{\\text{Thm 1.5(g)}} g \\mid (a + kd) \\quad (\\forall\\, k \\ge 0)',
              reason: 'Every term in the progression is divisible by $g > 1$.',
            },
            {
              math: 'k \\ge 1 \\implies a + kd \\ge g + g > g > 1 \\implies a + kd \\text{ is composite}',
              reason: 'At most $k = 0$ (when $a = g$ is prime) can be prime.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Preview (Ch. 5, Thm 5.1): infinitely many primes of the form $4k + 1$',
          whyMove: 'To force every prime divisor $q$ to satisfy $4 \\mid (q - 1)$, build $(2P)^2 + 1$ so $(2P)^2 \\equiv -1 \\pmod{q}$ (equivalently, $(2P)^2$ leaves remainder $q - 1$ upon division by $q$).',
          lines: [
            {
              math: '\\text{Suppose finitely many } 4k + 1 \\text{ primes exist; let } P \\ge 5 \\text{ be their product}',
              reason: 'At least $5$ exists, so $(2P)^2 + 1 \\ge 101 > 1$. Pick any prime $q \\mid ((2P)^2 + 1)$ via Thm 2.4.',
            },
            {
              math: '(2P)^2 + 1 \\text{ odd} \\implies q \\text{ odd}; \\qquad q \\mid P \\implies q \\mid \\bigl(((2P)^2 + 1) - 4P^2\\bigr) = 1 \\; (\\bot) \\implies q \\nmid 2P',
              reason: 'By Lem 2.6, $q$ divides neither $2$ nor $P$, so $q$ is missing from $P$.',
            },
            {
              math: '(2P)^2 \\equiv -1 \\pmod{q} \\xrightarrow{\\text{Preview: Ch. 5 Thm 5.1}} (-1)^{(q-1)/2} \\equiv (2P)^{q-1} \\equiv 1 \\pmod{q}',
              reason: 'Preview of Ch. 5 (Thm 5.1, Fermat’s Little Theorem): since $q \\nmid 2P$, raising to $(q - 1)/2$ (integer since $q$ is odd) uses $q \\mid ((2P)^{q-1} - 1)$.',
              highlight: true,
            },
            {
              math: '-1 \\not\\equiv 1 \\pmod{q} \\implies \\frac{q - 1}{2} \\text{ is even} \\implies 4 \\mid (q - 1)',
              reason: 'Because $q$ is odd, $q \\nmid 2$, so $(-1)^{(q-1)/2} \\equiv 1 \\pmod{q}$ forces $(q - 1)/2$ to be even, making $q = 4k + 1$ a new prime missing from $P$.',
            },
          ],
        },
        {
          heading: '3. Preview (Ch. 9, Thm 9.14(2)): infinitely many primes of the form $8k - 1$',
          lines: [
            {
              math: '\\text{Suppose finitely many } 8k - 1 \\text{ primes exist; let } P \\ge 7 \\text{ be their product}',
              reason: 'Nonempty since $7 = 8(1) - 1$ is prime, so $8P^2 - 1 \\ge 391 > 1$. Every prime $q \\mid (8P^2 - 1)$ is odd and $q \\nmid P$ (else $q \\mid 1$).',
            },
            {
              math: 'q \\mid (8P^2 - 1) \\implies q \\mid 2(8P^2 - 1) = (4P)^2 - 2 \\implies (4P)^2 \\equiv 2 \\pmod{q} \\xrightarrow{\\text{Preview: Ch. 9 Thm 9.14(2)}} q \\equiv \\pm 1 \\pmod{8}',
              reason: 'Multiplying by $2$ gives $2(8P^2 - 1) = (4P)^2 - 2$. Preview of Ch. 9 (Thm 9.14(2), Second Supplement to Quadratic Reciprocity): for odd prime $q$, $2$ is a square mod $q$ iff $8 \\mid (q - 1)$ or $8 \\mid (q + 1)$.',
            },
            {
              math: '8P^2 - 1 = 8(P^2 - 1) + 7 \\implies \\exists\\text{ prime } q \\mid (8P^2 - 1) \\text{ with } q = 8k - 1',
              reason: 'By closure of $8k + 1$ under multiplication (Thm 2.10), products of $8k + 1$ primes stay $8k + 1$ while $8P^2 - 1$ leaves remainder $7$, forcing some prime divisor $q = 8k - 1$ with $q \\nmid P$, contradicting finiteness.',
              highlight: true,
            },
          ],
        },
        {
          heading: '4. Preview (Ch. 4, Thm 4.7): full analytic scope + CRT pairing',
          lines: [
            {
              math: 'q \\equiv 2 \\pmod{3} \\;\\land\\; q \\equiv 3 \\pmod{5} \\xrightarrow{\\text{Preview: Ch. 4 Thm 4.7}} q = 15k + 8 \\qquad (\\gcd(8, 15) = 1)',
              reason: 'Preview of Ch. 4 (Thm 4.7, CRT): Dirichlet’s full proof uses analytic Dirichlet series beyond Chapter 2, and pairing it with CRT yields infinitely many primes $23, 53, 83, 113, \\dots$.',
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm217-2p2',
        label: 'Why $8P^2 - 1$ instead of $2P^2 - 1$?',
        prompt: 'In Step 3, why does $2P^2 - 1$ (with odd $P$) fail to force an $8k - 1$ prime divisor?',
        answer: 'For any odd $P = 2k + 1$, $P^2 = 4k(k + 1) + 1$ leaves remainder $1$ upon division by $8$, so $2P^2 - 1$ leaves remainder $2(1) - 1 = 1$ (not $7$) upon division by $8$. That allows all prime factors of $2P^2 - 1$ to have the form $8k + 1$ (for instance, $2(3)^2 - 1 = 17 = 8(2) + 1$).',
      },
    ],
    thinkPrompt: {
      question: 'Think: why can $6k + 3$ contain a prime at all even though $\\gcd(3, 6) = 3 > 1$?',
      answer: 'At $k = 0$, the very first term $a + 0 \\cdot d = 3$ equals the shared factor $g = 3$ itself, which is prime. Every subsequent term $6k + 3 = 3(2k + 1)$ ($k \\ge 1$) strictly exceeds $3$ and is composite.',
    },
  },

  '2/thm-2.18': {
    intuition: {
      kind: 'basic',
      text: 'Once some prime divides a single polynomial value $P(n)$, stepping the input $n$ by any multiple of that prime keeps the prime dividing the output forever. Because a non-constant polynomial must grow without bound in magnitude, those infinitely many shifted outputs cannot stay equal to the prime itself and must turn composite.',
    },
    statementFlow: {
      label: 'Statement:',
      subtitle: 'for any starting threshold $m \\in \\mathbb{Z}$',
      parts: [
        { type: 'pill', math: 'P(X) \\in \\mathbb{Z}[X],\\; \\deg P \\ge 1', tone: 'blue' },
        { type: 'connector', text: 'implies', tone: 'accent' },
        { type: 'pill', math: '|P(n)| \\text{ is composite for infinitely many } n \\ge m', tone: 'green' },
      ],
      caption: 'In particular, no non-constant integer polynomial can produce only prime values for all $n \\ge m$.',
    },
    visualLab: {
      kind: 'step-ladder',
      heading: 'Watching $P(n) = n^2 + n + 17$ stay prime for $16$ terms, then break at $n = 16$ and $17$',
      caption: 'Because $P(-1) = 17$ and $P(0) = 17$, shifting by $+17$ forces $17 \\mid P(n)$ along both progressions.',
      arrowLabel: '+17',
      nodes: [
        { math: 'P(-1) = 17', sublabel: 'prime $p = 17$', tone: 'blue' },
        { math: 'P(16) = 17^2 = 289', sublabel: 'first composite', tone: 'red' },
        { math: 'P(33) = 17 \\cdot 67', sublabel: 'composite', tone: 'gold' },
        { math: 'P(50) = 17 \\cdot 151', sublabel: 'composite forever', tone: 'green' },
      ],
      footer: 'All $16$ values $P(0) = 17, P(1) = 19, \\dots, P(15) = 257$ are prime, yet the shift rule guarantees infinitely many composite multiples of $17$ starting right at $n = 16$.',
    },
    example: {
      heading: 'Shift invariance on a cubic:',
      setupMath: 'P(X) = X^3 + 2X + 5 \\qquad \\bigl(P(0) = 5\\bigr)',
      branches: [
        {
          pillMath: 'P(5k) = 125k^3 + 10k + 5 = 5(25k^3 + 2k + 1)',
          pillTone: 'blue',
          label: 'divisible by $5$ for every $k \\in \\mathbb{Z}$',
        },
        {
          pillMath: 'k \\ge 1 \\implies 25k^3 + 2k + 1 \\ge 28 > 1',
          pillTone: 'gold',
          label: 'proper cofactor $> 1$, so $P(5k)$ is composite for every $k \\ge 1$',
        },
      ],
      conclusion: {
        connector: 'confirm',
        pillMath: 'P(5) = 140,\\; P(10) = 1025,\\; \\dots \\text{ all composite}',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'For $P(n) = n^2 + n + 17$, we have $P(0) = 17$ and $P(-1) = 17$. What is the smallest positive integer $n$ for which $P(n)$ is composite?',
        inputPrefix: '$n =$',
        acceptedAnswers: ['16'],
        correctFeedback: 'Correct: $P(16) = 16^2 + 16 + 17 = 16(17) + 17 = 17^2 = 289$ is the very first composite value.',
        wrongFeedback: 'Shift $-1$ forward by $p = 17$: check $n = -1 + 17 = 16$ before $n = 0 + 17 = 17$.',
        revealAnswer: 'Answer: $n = 16$, where $P(16) = 16(17) + 17 = 17^2 = 289$ (whereas $P(0), \\dots, P(15)$ are all prime).',
      },
    },
    proof: {
      eyebrow: 'Polynomial Shift Divisibility + Growth',
      title: 'Proof That No Non-Constant Polynomial Generates Only Primes',
      tone: 'red',
      steps: [
        {
          heading: '1. Find one input $n_0 \\ge m$ with $|P(n_0)| \\ge 2$ and pick a prime $p \\mid P(n_0)$',
          whyMove: 'We cannot pick a prime factor if $|P(n_0)| \\in \\{0, 1\\}$, so use $\\deg P \\ge 1$ to step out until $|P(n_0)| \\ge 2$.',
          lines: [
            {
              math: 'P(X) \\in \\mathbb{Z}[X],\\; \\deg P \\ge 1 \\implies \\lim_{n \\to \\infty} |P(n)| = \\infty \\implies \\exists\\, n_0 \\ge m:\\; |P(n_0)| \\ge 2',
              reason: 'As $n \\to \\infty$, the non-constant leading term of $P(n)$ dominates all lower-degree terms.',
            },
            {
              math: '|P(n_0)| \\ge 2 \\xrightarrow{\\text{Thm 2.4 / Thm 2.7}} \\exists\\text{ prime } p \\mid P(n_0)',
              reason: 'Every integer with magnitude $\\ge 2$ has at least one prime divisor $p \\ge 2$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Prove $p \\mid P(n_0 + kp)$ for every integer $k$',
          whyMove: 'Apply Chapter 2’s power-difference factorization (Thm 2.15(2)) to every power in $P(n_0 + kp) - P(n_0)$.',
          lines: [
            {
              math: '\\forall\\, e \\ge 1:\\; kp = (n_0 + kp) - n_0 \\xrightarrow{\\text{Thm 2.15(2)}} p \\mid \\bigl((n_0 + kp)^e - n_0^e\\bigr)',
              reason: 'The difference of inputs $kp$ divides every positive power difference (and the constant term cancels to $0$).',
            },
            {
              math: 'P(X) \\in \\mathbb{Z}[X] \\xrightarrow{\\text{Thm 1.5(g)}} p \\mid \\bigl(P(n_0 + kp) - P(n_0)\\bigr)',
              reason: 'Multiplying each power difference by its integer coefficient in $P(X)$ and summing preserves divisibility by $p$.',
            },
            {
              math: 'p \\mid P(n_0) \\;\\land\\; p \\mid \\bigl(P(n_0 + kp) - P(n_0)\\bigr) \\implies p \\mid P(n_0 + kp) \\qquad (\\forall\\, k \\in \\mathbb{Z})',
              reason: 'Adding $P(n_0)$ preserves divisibility by $p$ (Thm 1.5(g)).',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Growth forces $|P(n_0 + kp)| > p$, hence infinitely many composites',
          lines: [
            {
              math: '\\deg P \\ge 1 \\implies \\lim_{k \\to \\infty} |P(n_0 + kp)| = \\infty \\implies |P(n_0 + kp)| > p \\text{ for all sufficiently large } k \\ge 1',
              reason: 'Equivalently, $P(X) = p$ and $P(X) = -p$ together have only finitely many roots.',
            },
            {
              math: 'p \\mid |P(n_0 + kp)| \\;\\land\\; 1 < p < |P(n_0 + kp)| \\implies |P(n_0 + kp)| \\text{ is composite}',
              reason: 'Every sufficiently large $n = n_0 + kp \\ge m$ has $p$ as a proper divisor (Def 2.1), yielding infinitely many composites.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm218-roots',
        label: 'Check on Step 3:',
        prompt: 'Why is proving $p \\mid P(n_0 + kp)$ alone not enough to claim $P(n_0 + kp)$ is composite?',
        answer: 'Because $|P(n_0 + kp)|$ could equal $p$ itself (which is prime) or $0$. For instance, a constant polynomial $P(X) = 7$ satisfies $7 \\mid P(n_0 + 7k)$ for every $k$, yet stays equal to the prime $7$ forever. Step 3 uses $\\deg P \\ge 1$ to force $|P(n_0 + kp)| > p$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: Euler’s famous polynomial $E(n) = n^2 + n + 41$ is prime for $0 \\le n \\le 39$. Why does it fail at $n = 40$ rather than waiting until $n = 41$?',
      answer: 'Notice $E(-1) = (-1)^2 + (-1) + 41 = 41$, so shifting $-1$ by $+41$ hits $n = 40$ first ($E(40) = 40(41) + 41 = 41^2$), one step before shifting $0$ by $+41$ hits $E(41) = 41 \\cdot 43$.',
    },
  },
};
