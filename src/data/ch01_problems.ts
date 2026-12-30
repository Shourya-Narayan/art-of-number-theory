import type { ProofItemData } from './types';

/**
 * Chapter 1: Level 2 ISI/CMI PYQs & Olympiad Problems (L2.1–2.13 omitting L2.12, 12 items)
 *           + Level 3 Advanced Olympiad Problems (L3.1–3.5, 5 items)
 * Total: 17 verified items from ch01.pdf
 */
export const CH01_PROBLEMS_ITEMS: ProofItemData[] = [
  // ---------- 12 LEVEL 2 PROBLEMS (10 ISI/CMI PYQs + 2 Titu 104) ----------
  {
    id: 'l2.1',
    chapter: 1,
    badge: 'L2.1',
    title: 'CMI 2015, Part A, Q3: Magic Numbers',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'CMI 2015 Part A Q3',
    isPyq: true,
    page: 40,
    statement:
      'Call a positive integer $n \\ge 2$ a "magic number" if for every $a, b \\in \\mathbb{Z}_{>0}$, $\\operatorname{lcm}(a, b) = n$ implies either $a = n$ or $b = n$. Which of the following are magic numbers? (i) $100$, (ii) $128$, (iii) $127$, (iv) $121\\cdot 13$.',
    hint:
      'Try splitting a small composite like $6 = 2 \\cdot 3$ into coprime factors $u, v > 1$ to see what breaks the rule. Which positive integers $n \\ge 2$ have no nontrivial coprime factorization?',
    keyIdea:
      'Test a small composite number like $6$: since $\\operatorname{lcm}(2, 3) = 6$, any coprime factorization $n = uv$ with $1 < u, v < n$ breaks the condition. Only prime powers $n = p^k$ avoid such a split, so check whether prime powers are always magic numbers.',
    steps: [
      {
        label: '1. Numbers with two distinct prime factors fail',
        whyMove: 'Test $n = 6 = 2 \\cdot 3$: $\\operatorname{lcm}(2, 3) = 6$, even though neither $2$ nor $3$ equals $6$. Generalize that coprime split to any $n$ with two distinct prime divisors.',
        lines: [
          {
            math: 'n = a b \\qquad \\bigl(a = p^k,\\; b = n / p^k,\\; p \\nmid b\\bigr)',
            reason: 'Pick a prime $p \\mid n$ and let $p^k$ be the highest power of $p$ dividing $n$; then $1 < a, b < n$.',
          },
          {
            math: '\\gcd(a, b) = \\gcd(p^k, b) = 1 \\xrightarrow{\\text{Thm 1.11(b)}} \\operatorname{lcm}(a, b) = \\frac{ab}{1} = ab = n',
            reason: 'Because $p \\nmid b$, Lem 1.16(a) gives $\\gcd(p^k, b) = 1$, so $(a, b)$ breaks the magic-number rule.',
            highlight: true,
          },
        ],
        math: [
          'n = ab \\text{ with } \\gcd(a, b) = 1,\\; 1 < a, b < n \\implies \\operatorname{lcm}(a, b) = ab = n',
        ],
        note: 'Thus any integer divisible by at least two distinct primes splits as a nontrivial coprime product $n = ab$ with $\\operatorname{lcm}(a, b) = n$, so it cannot be a magic number.',
        isKeyManipulation: true,
        tag: 'cmi15-split',
        chips: [{ text: '2 distinct primes $\\Rightarrow$ not a magic number', tone: 'red', tag: 'cmi15-split' }],
      },
      {
        label: '2. Prime powers are magic numbers',
        whyMove: 'For $n = p^k$, every divisor of $n$ is itself a power of $p$, so any two divisors are ordered by divisibility: one always divides the other.',
        lines: [
          {
            math: 'a \\mid p^k,\\; b \\mid p^k \\implies a = p^i,\\; b = p^j \\qquad (0 \\le i, j \\le k)',
            reason: 'If $a = p^i u$ with $p \\nmid u$, then $\\gcd(u, p) = 1 \\implies \\gcd(u, p^k) = 1$ (Lem 1.16(a)), yet $u \\mid p^k$, forcing $u = 1$ (and identically for $b$).',
          },
          {
            math: '\\operatorname{lcm}(p^i, p^j) = p^{\\max(i, j)} = p^k \\implies \\max(i, j) = k \\implies a = p^k \\text{ or } b = p^k',
            reason: 'The smaller power divides the larger power, so their $\\operatorname{lcm}$ is simply the larger one.',
            highlight: true,
          },
        ],
        math: [
          'n = p^k \\implies a = p^i,\\; b = p^j \\quad (0 \\le i, j \\le k)',
          '\\operatorname{lcm}(p^i, p^j) = p^{\\max(i,j)} = p^k \\implies \\max(i, j) = k \\implies a = n \\text{ or } b = n',
        ],
        note: 'Combining Steps 1 and 2 gives a complete characterization: $n \\ge 2$ is a magic number if and only if $n = p^k$ for some prime $p$ and exponent $k \\ge 1$.',
        isKeyManipulation: true,
        tag: 'cmi15-pp',
        chips: [{ text: 'Magic number $\\iff n = p^k$', tone: 'gold', tag: 'cmi15-pp' }],
      },
      {
        label: '3. Testing the four candidates',
        lines: [
          {
            math: '\\text{(i) } 100 = 2^2 \\cdot 5^2 \\implies \\text{no } (\\operatorname{lcm}(4, 25) = 100), \\qquad \\text{(ii) } 128 = 2^7 \\implies \\text{yes}',
            reason: '$100$ splits into coprime factors $4$ and $25$; $128 = 2^7$ is a single prime power.',
          },
          {
            math: '\\text{(iii) } 127 \\text{ is prime } (2, 3, 5, 7, 11 \\nmid 127) \\implies \\text{yes}, \\qquad \\text{(iv) } 121 \\cdot 13 = 11^2 \\cdot 13 \\implies \\text{no}',
            reason: 'Since $11^2 = 121 < 127 < 13^2$, checking primes $\\le 11$ confirms $127$ is prime; $121 \\cdot 13$ has two primes.',
            highlight: true,
          },
        ],
        math: [
          '\\text{(i) } 100 = 2^2\\cdot 5^2 \\;(\\text{no: } \\operatorname{lcm}(4,25)=100), \\qquad \\text{(ii) } 128 = 2^7 \\;(\\text{yes})',
          '\\text{(iii) } 127 \\text{ is prime } (127^1)\\;(\\text{yes}), \\qquad \\text{(iv) } 121\\cdot 13 = 11^2\\cdot 13 \\;(\\text{no})',
        ],
        note: 'Checking prime factorizations directly separates single prime powers from mixed products: only (ii) $128 = 2^7$ and (iii) $127$ (prime) are magic numbers.',
        tag: 'cmi15-ans',
        chips: [{ text: 'Answer: (ii) 128 and (iii) 127', tone: 'green', tag: 'cmi15-ans' }],
      },
    ],
    takeaway:
      'For structural questions about $\\operatorname{lcm}$, decompose $n$ into maximal coprime prime-power factors $n = \\prod p_i^{e_i}$; prime powers are the only integers that cannot be written as the $\\operatorname{lcm}$ of two strictly smaller divisors.',
    pitfall:
      'Do not mistake "magic number" for "prime number" and exclude prime powers like $128 = 2^7$. Every divisor of $2^7$ is a power of $2$, so any two proper divisors have $\\operatorname{lcm}$ at most $2^6 = 64 < 128$.\n\nConversely, check $127$ directly: no prime up to $\\sqrt{127} < 12$ divides it, so $127$ is prime, whereas $121 \\cdot 13 = 11^2 \\cdot 13$ splits into coprime factors $121$ and $13$.',
    relations: [{ kind: 'requires', target: '1/thm-1.11' }],
  },
  {
    id: 'l2.2',
    chapter: 1,
    badge: 'L2.2',
    title: 'CMI 2015, Part B, Q5: Maximum Polynomial GCD',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'CMI 2015 Part B Q5',
    isPyq: true,
    page: 40,
    statement:
      'Find the largest possible value of $\\gcd(2n + 9,\\; 6n^2 + 11n - 2)$ as $n$ ranges over all positive integers, and exhibit an $n$ attaining it.',
    hint:
      'Use Lemma 1.9 (or Lemma 1.19) to eliminate $n$ from $6n^2 + 11n - 2$ using $2n + 9$. Remember that $2n + 9$ is always odd, so check which divisors of the resulting constant are actually attainable.',
    keyIdea:
      'When asked for the maximum of $\\gcd(an + b, P(n))$, eliminate $n$ step by step using Lemma 1.9 until a constant $C$ remains. That gives an upper bound dividing $C$, and we still need to strip factors coprime to $an + b$ and exhibit an integer $n$ attaining the bound.',
    steps: [
      {
        label: '1. Eliminating the n² term',
        whyMove: 'Notice $6n^2 = 3n(2n)$ divides cleanly by $2n$ with no scaling needed. Subtract $3n(2n + 9)$ via Lem 1.9 to drop the degree from $2$ to $1$.',
        lines: [
          {
            math: '(6n^2 + 11n - 2) - 3n(2n + 9) = (6n^2 + 11n - 2) - (6n^2 + 27n) = -16n - 2',
            reason: 'The $6n^2$ terms cancel cleanly.',
          },
          {
            math: '\\gcd(2n + 9,\\; 6n^2 + 11n - 2) = \\gcd(2n + 9,\\; -16n - 2) = \\gcd(2n + 9,\\; 16n + 2)',
            reason: 'Lem 1.9 preserves the $\\gcd$, and sign invariance (Def 1.6) drops the minus sign.',
            highlight: true,
          },
        ],
        math: ['(6n^2 + 11n - 2) - 3n(2n + 9) = -16n - 2', '\\gcd(2n + 9,\\; 6n^2 + 11n - 2) = \\gcd(2n + 9,\\; 16n + 2)'],
        note: 'One Euclidean subtraction removes $n^2$ completely and leaves $\\gcd(2n + 9, 16n + 2)$ with no extra factors introduced.',
        tag: 'cmi15b5-1',
        chips: [{ text: '$\\gcd(2n+9,\\, 16n+2)$', tone: 'blue', tag: 'cmi15b5-1' }],
      },
      {
        label: '2. Eliminating the linear term and stripping 2',
        whyMove: 'Match $16n = 8(2n)$ and subtract $8(2n + 9)$ via Lem 1.9; then check whether $2n + 9$ can ever share a factor of $2$ with the constant.',
        lines: [
          {
            math: '(16n + 2) - 8(2n + 9) = (16n + 2) - (16n + 72) = -70',
            reason: 'Cancels $16n$ and leaves the constant $-70$.',
          },
          {
            math: '\\gcd(2n + 9,\\; 16n + 2) = \\gcd(2n + 9,\\; 70) = \\gcd(2n + 9,\\; 2 \\cdot 35)',
            reason: 'Lem 1.9 + Def 1.6 give an exact equality (not merely a divisibility bound).',
          },
          {
            math: '2n + 9 \\text{ is always odd} \\implies \\gcd(2n + 9,\\; 2) = 1 \\xrightarrow{\\text{Lem 1.16(d)}} \\gcd(2n + 9,\\; 35) \\le 35',
            reason: 'Strip the coprime factor $2$ via Lem 1.16(d); the maximum cannot exceed $35$.',
            highlight: true,
          },
        ],
        math: ['(16n + 2) - 8(2n + 9) = -70', '\\gcd(2n + 9,\\; 16n + 2) = \\gcd(2n + 9,\\; 70) = \\gcd(2n + 9,\\; 35)'],
        note: 'Because $2n + 9$ is odd for every integer $n$, the factor $2$ drops out of $70$, tightening the ceiling from $70$ down to $35$.',
        isKeyManipulation: true,
        tag: 'cmi15b5-2',
        chips: [
          { text: '$\\gcd(2n+9, 70) = \\gcd(2n+9, 35)$', tone: 'gold', tag: 'cmi15b5-2' },
        ],
      },
      {
        label: '3. Exhibiting an attaining value n = 13',
        whyMove: 'To prove $35$ is actually achieved (not just an upper bound), make $2n + 9$ equal $35$ directly.',
        lines: [
          {
            math: '2n + 9 = 35 \\iff 2n = 26 \\iff n = 13 \\in \\mathbb{Z}_{>0}',
            reason: 'Since $35 - 9 = 26$ is even, $n = 13$ gives $2n + 9 = 35$ cleanly.',
          },
          {
            math: 'n = 13:\\quad 2(13) + 9 = 35, \\qquad 6(13)^2 + 11(13) - 2 = 1014 + 143 - 2 = 1155 = 35 \\cdot 33',
            reason: 'Direct substitution confirms $\\gcd(35, 1155) = 35$, proving the exact maximum is $35$.',
            highlight: true,
          },
        ],
        math: ['2n + 9 = 35 \\iff n = 13', 'n = 13: \\quad 2(13)+9 = 35, \\quad 6(13)^2 + 11(13) - 2 = 1155 = 35 \\cdot 33'],
        note: 'More generally, every positive integer $n = 13 + 35k$ ($k \\ge 0$) makes $2n + 9 = 35(2k + 1)$ a multiple of $35$ and attains the maximum value $35$.',
        tag: 'cmi15b5-3',
        chips: [{ text: 'Max $= 35$ at $n = 13$', tone: 'green', tag: 'cmi15b5-3' }],
      },
    ],
    altSolutions: [
      {
        title: 'Alt: Direct resultant substitution (Lem 1.19)',
        summary: 'Evaluate $2^2 P(-9/2)$ directly to eliminate $n$, then strip powers of $2$.',
        steps: [
          {
            label: '1. Evaluating 4P(-9/2)',
            lines: [
              {
                math: '4P\\!\\left(-\\frac{9}{2}\\right) = 6(-9)^2 + 22(-9) - 8 = 486 - 198 - 8 = 280 = 2^3 \\cdot 35',
                reason: 'Lem 1.19(b)(i) gives $d \\mid 280$.',
              },
              {
                math: '\\gcd(2, 9) = 1 \\implies \\gcd(2^3,\\; 2n + 9) = 1 \\xrightarrow{\\text{Lem 1.19(b)(ii)}} d \\mid 35',
                reason: 'Strip $2^3$ completely; $n = 13$ attains $35$.',
                highlight: true,
              },
            ],
            math: [
              '4P\\!\\left(-\\frac{9}{2}\\right) = 6(-9)^2 + 22(-9) - 8 = 486 - 198 - 8 = 280 = 2^3 \\cdot 35',
              '\\text{Strip } 2^3 \\text{ (since } 2n+9 \\text{ is odd)} \\implies d \\mid 35',
            ],
            note: 'Multiplying $P(n)$ by $2^2 = 4$ evaluates $d \\mid 280 = 2^3 \\cdot 35$, and stripping $2^3$ lands straight on $d \\mid 35$, attained at $n = 13$.',
            isKeyManipulation: true,
          },
        ],
      },
    ],
    takeaway:
      'After reducing $\\gcd(an + b, P(n))$ to $\\gcd(an + b, C)$, check whether $an + b$ is automatically coprime to any prime factor of $a$; here $2n + 9$ is odd, which reduces the candidate ceiling from $70$ to $35$.',
    pitfall:
      'Stopping at $\\gcd(2n + 9, 70) \\le 70$ without checking parity gives the wrong answer $70$, since $2n + 9$ is never even; moreover, even after lowering the ceiling to $35$, a complete Part B proof must exhibit a positive integer such as $n = 13$ attaining $35$.',
    relations: [
      { kind: 'requires', target: '1/lem-1.9' },
      { kind: 'requires', target: '1/lem-1.19' },
    ],
  },
  {
    id: 'l2.3',
    chapter: 1,
    badge: 'L2.3',
    title: 'CMI 2016, Part A, Q7: Subadditive / Ideal Closure',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'CMI 2016 Part A Q7',
    isPyq: true,
    page: 41,
    statement:
      'Let $S \\subseteq \\mathbb{Z}_{\\ge 0}$ be a subset containing $0$ such that: (1) $1 \\notin S$; (2) if $a, b \\in S$, then $a + b \\in S$; (3) if $a, b \\in S$ with $a \\ge b$, then $a - b \\in S$. Determine which statements must be true: (i) $S$ is either $\\{0\\}$ or infinite; (ii) if $a, b \\in S$ are not both zero, then $\\gcd(a, b) \\in S$; (iii) $S$ contains an even positive integer; (iv) $S$ cannot contain two consecutive odd integers.',
    hint:
      'Extend $S$ symmetrically to negative integers by setting $I = S \\cup (-S)$ and verify that $I$ is closed under subtraction. Apply Theorem 1.15, and remember not to overlook the case $S = \\{0\\}$.',
    keyIdea:
      'Closure under both addition and nonnegative subtraction is the nonnegative half of an additive subgroup of $\\mathbb{Z}$. Mirroring $S$ across $0$ to form $I = S \\cup (-S)$ lets us apply Theorem 1.15 to classify every possible set $S$ at once.',
    steps: [
      {
        label: '1. Classifying S as {0} or dℤ≥0',
        whyMove: 'Theorem 1.15 classifies subsets of all of $\\mathbb{Z}$ closed under subtraction. Reflect $S$ across $0$ to form $I = S \\cup (-S)$, check all four sign cases of $x - y$, and read off $S$ immediately.',
        lines: [
          {
            math: 'a, b \\in S:\\quad a - b = \\pm|a - b| \\in I, \\qquad (-a) - (-b) = b - a \\in I',
            reason: 'Same-sign differences land in $S$ or $-S$ by axiom (3).',
          },
          {
            math: 'a, b \\in S:\\quad a - (-b) = a + b \\in S \\subseteq I, \\qquad (-a) - b = -(a + b) \\in -S \\subseteq I',
            reason: 'Opposite-sign differences land in $S$ or $-S$ by axiom (2).',
          },
          {
            math: 'I = d\\mathbb{Z} \\; (\\text{Thm 1.15}) \\implies S = I \\cap \\mathbb{Z}_{\\ge 0} = d\\mathbb{Z}_{\\ge 0}; \\qquad 1 \\notin S \\implies d = 0 \\text{ or } d \\ge 2',
            reason: 'Since $S \\subseteq \\mathbb{Z}_{\\ge 0}$, $(-S) \\cap \\mathbb{Z}_{\\ge 0} = \\{0\\} \\subseteq S$, so $S = \\{0\\}$ or $S = d\\mathbb{Z}_{\\ge 0}$ ($d \\ge 2$).',
            highlight: true,
          },
        ],
        math: [
          'I = S \\cup (-S) \\text{ is closed under subtraction } \\implies I = d\\mathbb{Z} \\quad (\\text{Thm 1.15})',
          '1 \\notin S \\implies d = 0 \\;\\text{ or }\\; d \\ge 2 \\implies S = \\{0\\} \\;\\text{ or }\\; S = d\\mathbb{Z}_{\\ge 0}\\; (d \\ge 2)',
        ],
        note: 'Knowing every valid set is either $S = \\{0\\}$ or $S = d\\mathbb{Z}_{\\ge 0}$ with $d \\ge 2$ settles all four multiple-choice statements directly.',
        isKeyManipulation: true,
        tag: 'cmi16-ideal',
        chips: [{ text: '$S = \\{0\\}$ or $d\\mathbb{Z}_{\\ge 0}\\,(d\\ge 2)$', tone: 'gold', tag: 'cmi16-ideal' }],
      },
      {
        label: '2. Evaluating statements (i) and (ii)',
        lines: [
          {
            math: '\\text{(i) } d = 0 \\implies S = \\{0\\}; \\qquad d \\ge 2 \\implies S = \\{0, d, 2d, 3d, \\dots\\} \\text{ is infinite} \\implies \\text{true}',
            reason: 'Every nontrivial $d\\mathbb{Z}_{\\ge 0}$ contains infinitely many multiples of $d$.',
          },
          {
            math: '\\text{(ii) } d \\ge 2,\\; a, b \\in d\\mathbb{Z}_{\\ge 0} \\implies d \\mid \\gcd(a, b) \\implies \\gcd(a, b) \\in d\\mathbb{Z}_{\\ge 0} = S \\implies \\text{true}',
            reason: 'For $d = 0$, $S = \\{0\\}$ satisfies (ii) vacuously; for $d \\ge 2$, both $a$ and $b$ are multiples of $d$, so Thm 1.8(e) gives $d \\mid \\gcd(a, b) > 0$ and places $\\gcd(a, b)$ in $S$.',
            highlight: true,
          },
        ],
        math: [
          '\\text{(i) } d = 0 \\Rightarrow S = \\{0\\};\\quad d \\ge 2 \\Rightarrow S = d\\mathbb{Z}_{\\ge 0} \\text{ is infinite } \\implies \\text{true}',
          '\\text{(ii) } a, b \\in S \\;(\\text{not both } 0) \\implies d \\mid \\gcd(a, b) \\implies \\gcd(a, b) \\in d\\mathbb{Z}_{\\ge 0} = S \\implies \\text{true}',
        ],
        note: 'Both (i) and (ii) must hold (note that (ii) also follows directly without Thm 1.15: Euclid’s subtractions stay inside $S$ by axiom (3) and finish at $\\gcd(a, b) \\in S$).',
        tag: 'cmi16-t',
        chips: [{ text: '(i) true, (ii) true', tone: 'green', tag: 'cmi16-t' }],
      },
      {
        label: '3. Evaluating statements (iii) and (iv)',
        lines: [
          {
            math: '\\text{(iii) } S = \\{0\\}:\\; 0 \\in S,\\; 1 \\notin S,\\; S \\cap 2\\mathbb{Z}_{>0} = \\varnothing \\implies \\text{false}',
            reason: 'The trivial set $S = \\{0\\}$ satisfies axioms (1)–(3) yet contains no positive even integer.',
            highlight: true,
          },
          {
            math: '\\text{(iv) } 2k - 1,\\; 2k + 1 \\in S \\xrightarrow{\\text{(ii)}} \\gcd(2k - 1,\\; 2k + 1) = \\gcd(2k - 1,\\; 2) = 1 \\in S \\;(\\bot) \\implies \\text{true}',
            reason: 'Consecutive odd integers are coprime, so (ii) would force $1 \\in S$, contradicting axiom (1).',
          },
        ],
        math: [
          '\\text{(iii) Counterexample: } S = \\{0\\} \\text{ contains no positive even integer } \\implies \\text{false}',
          '\\text{(iv) If } 2k-1, 2k+1 \\in S \\implies \\gcd(2k-1, 2k+1) = 1 \\in S \\;(\\text{contradiction}) \\implies \\text{true}',
        ],
        note: 'Thus (i), (ii), and (iv) are true, while (iii) fails solely because $S = \\{0\\}$ is allowed by the axioms.',
        tag: 'cmi16-f',
        chips: [{ text: 'Check the $S = \\{0\\}$ edge case', tone: 'red', tag: 'cmi16-f' }],
      },
    ],
    takeaway:
      'Whenever an axiom system admits the trivial subgroup $S = \\{0\\}$, test that edge case against every claim asserting the existence of a positive element.',
    pitfall:
      'Forgetting the trivial set $S = \\{0\\}$ leads straight into marking claim (iii) true. For every nontrivial ideal $S = d\\mathbb{Z}_{\\ge 0}$ with $d \\ge 2$, the multiple $2d$ is a positive even integer in $S$, so $S = \\{0\\}$ is the unique counterexample.\n\nAlso verify that $I \\cap \\mathbb{Z}_{\\ge 0} = S$. This holds because $S \\subseteq \\mathbb{Z}_{\\ge 0}$, which ensures $(-S) \\cap \\mathbb{Z}_{\\ge 0} = \\{0\\} \\subseteq S$.',
    relations: [
      { kind: 'requires', target: '1/thm-1.7' },
      { kind: 'requires', target: '1/thm-1.15' },
    ],
  },
  {
    id: 'l2.4',
    chapter: 1,
    badge: 'L2.4',
    title: 'CMI 2018, Part B, Q6: Carrom Striker Bounce Number',
    kind: 'L2',
    stage: 'L2',
    mode: 'live',
    liveModuleId: 'carrom-billiard',
    source: 'CMI 2018 Part B Q6',
    isPyq: true,
    priority: 'essential',
    page: 42,
    bookFigure: 'CMI 2018 · Part B, Q6 (15 Marks) · Fig 1.7 Carrom Unfolding',
    statementDiagram: 'carrom-examples',
    statement:
      'Treat the unit square in the plane as a carrom board. Assume the striker is just a point, moving with no friction (so it goes forever), and that when it hits an edge, the angle of reflection is equal to the angle of incidence, as in real life. If the striker ever hits a corner it falls into the pocket and disappears. The trajectory of the striker is completely determined by its starting point $(x, y)$ and its initial velocity $\\overrightarrow{(p, q)}$.\n\nIf the striker eventually returns to its initial state (i.e. initial position and initial velocity), we define its bounce number to be the number of edges it hits before returning to its initial state for the first time. For example, the trajectory with initial state $[(.5, .5);\\; \\overrightarrow{(1, 0)}]$ has bounce number $2$ and it returns to its initial state for the first time in $2$ time units. And the trajectory with initial state $[(.25, .75);\\; \\overrightarrow{(1, 1)}]$ has bounce number $4$.\n\n(a) Suppose the striker has initial state $[(.5, .5);\\; \\overrightarrow{(p, q)}]$. If $p > q \\ge 0$ then what is its velocity after it hits an edge for the first time? What if $q > p \\ge 0$? [2 marks]\n(b) Draw a trajectory with bounce number $5$ or justify why it is impossible. [3 marks]\n(c) Consider the trajectory with initial state $[(x, y);\\; \\overrightarrow{(p, 0)}]$ where $p$ is a positive integer. In how much time will the striker first return to its initial state? [2 marks]\n(d) What is the bounce number for the initial state $[(x, y);\\; \\overrightarrow{(p, q)}]$ where $p, q$ are relatively prime positive integers, assuming the striker never hits a corner? [8 marks]',
    hint:
      'Track the horizontal and vertical coordinates independently (or unfold the unit square into a grid of reflected squares). Count how many wall crossings occur along each axis before both position and velocity repeat.',
    keyIdea:
      'At each wall bounce, only one velocity component flips sign while the other stays untouched. That means the $x$- and $y$-coordinates evolve as independent one-dimensional oscillations.\n\nEquivalently, unfolding the square across its walls straightens the trajectory into a ray on $\\mathbb{Z}^2$, turning return to the initial state into a synchronization problem between two periods.',
    steps: [
      {
        label: 'Part (a) [2 marks]: First reflection from (0.5, 0.5)',
        whyMove: 'Compare the time needed to reach the right wall $x = 1$ against the time needed to reach the top wall $y = 1$; whichever arrives earlier flips only its own velocity component.',
        lines: [
          {
            math: '\\text{Time to } x = 1 \\text{ is } \\frac{1 - 0.5}{p} = \\frac{1}{2p} \\;(p > 0), \\qquad \\text{time to } y = 1 \\text{ is } \\frac{1 - 0.5}{q} = \\frac{1}{2q} \\;(q > 0)',
            reason: 'Distance to either wall from $(0.5, 0.5)$ is $0.5 = 1/2$.',
          },
          {
            math: 'p > q \\ge 0 \\implies \\text{hits vertical wall } x = 1 \\text{ first} \\implies \\text{new velocity } \\overrightarrow{(-p, q)}',
            reason: 'If $q > 0$, $1/(2p) < 1/(2q)$; if $q = 0$, the striker moves horizontally straight into $x = 1$.',
            highlight: true,
          },
          {
            math: 'q > p \\ge 0 \\implies \\text{hits horizontal wall } y = 1 \\text{ first} \\implies \\text{new velocity } \\overrightarrow{(p, -q)}',
            reason: 'A horizontal edge reflects only the $y$-component of velocity.',
            highlight: true,
          },
        ],
        math: [
          '\\text{Time to } x = 1:\\; \\frac{1}{2p} \\;(p > 0), \\qquad \\text{Time to } y = 1:\\; \\frac{1}{2q} \\;(q > 0)',
          'p > q \\ge 0 \\implies \\overrightarrow{(-p, q)}, \\qquad q > p \\ge 0 \\implies \\overrightarrow{(p, -q)}',
        ],
        note: 'Because $p, q \\ge 0$ and the striker starts at the center $(0.5, 0.5)$, the larger speed component reaches its wall first and reverses sign while the other component stays unchanged.',
        isKeyManipulation: true,
        tag: 'first',
        chips: [
          { text: '$p > q \\Rightarrow \\overrightarrow{(-p, q)}$', tone: 'blue', tag: 'first' },
          { text: '$q > p \\Rightarrow \\overrightarrow{(p, -q)}$', tone: 'gold', tag: 'folded' },
        ],
      },
      {
        label: 'Part (b) [3 marks]: Why bounce number 5 is impossible',
        whyMove: 'To return to the exact initial velocity $\\overrightarrow{(p, q)}$, count how many times each coordinate velocity flips sign.',
        lines: [
          {
            math: '(-1)^V p = p, \\qquad (-1)^H q = q',
            reason: 'Let $V$ be the count of vertical-wall hits and $H$ be the count of horizontal-wall hits.',
          },
          {
            math: 'p \\neq 0 \\Rightarrow V \\text{ even} \\quad (p = 0 \\Rightarrow V = 0 \\text{ even}); \\qquad \\text{similarly } H \\text{ is even}',
            reason: 'Each nonzero velocity component must flip an even number of times (and a zero component causes $0$ hits).',
          },
          {
            math: 'V, H \\text{ both even} \\implies V + H \\text{ is always even} \\implies V + H \\neq 5',
            reason: 'Every closed trajectory has an even bounce number, so bounce number $5$ is impossible.',
            highlight: true,
          },
        ],
        math: [
          '(-1)^V p = p \\;\\text{ and }\\; (-1)^H q = q',
          '\\implies V \\text{ and } H \\text{ are both even} \\implies V + H \\text{ is even} \\implies V + H \\neq 5',
        ],
        note: 'Both vertical bounces $V$ and horizontal bounces $H$ must be even to restore the initial velocity vector, so their sum $V + H$ can never equal $5$.',
        isKeyManipulation: true,
        tag: 'parity',
        chips: [{ text: '$V + H$ is always even ($\\neq 5$)', tone: 'violet', tag: 'parity' }],
      },
      {
        label: 'Part (c) [2 marks]: Return time for [(x, y); (p, 0)]',
        lines: [
          {
            math: '(x, y) \\xrightarrow{1 - x} (1, y) \\xrightarrow{\\;1\\;} (0, y) \\xrightarrow{\\;x\\;} (x, y)',
            reason: 'Total horizontal distance before restoring position and rightward velocity $+p$ is $(1 - x) + 1 + x = 2$.',
          },
          {
            math: '\\text{Return time} = \\frac{\\text{distance}}{\\text{speed}} = \\frac{2}{p} \\text{ time units} \\qquad (\\text{with } 2 \\text{ bounces})',
            reason: 'Independent of $x$. Note the earlier pass through $(x, y)$ has leftward velocity $-p$, not $+p$.',
            highlight: true,
          },
        ],
        math: [
          '\\text{Total distance} = (1 - x) + 1 + x = 2 \\implies \\text{Return time} = \\frac{2}{p} \\text{ time units}',
        ],
        note: 'One full horizontal period (restoring both $x$ and rightward velocity $+p$) always covers distance $2$ in time $2/p$ and uses $2$ vertical-wall bounces.',
        isKeyManipulation: true,
        tag: 'time',
        chips: [{ text: 'Return time $= 2/p$ ($2$ bounces)', tone: 'blue', tag: 'time' }],
      },
      {
        label: 'Part (d) [8 marks]: Bounce number 2(p + q) for coprime velocities',
        whyMove: 'Part (c) is a deliberate stepping stone: since vertical walls never affect vertical motion and horizontal walls never affect horizontal motion, the two axes return independently at multiples of $2/p$ and $2/q$.',
        lines: [
          {
            math: 'x\\text{-state } (x, +p) \\text{ returns at time } \\frac{2k}{p} \\; (k \\ge 1,\\; 2k \\text{ vertical bounces})',
            reason: 'Apply Part (c) to the horizontal motion alone.',
          },
          {
            math: 'y\\text{-state } (y, +q) \\text{ returns at time } \\frac{2m}{q} \\; (m \\ge 1,\\; 2m \\text{ horizontal bounces})',
            reason: 'Apply Part (c) symmetrically to the vertical motion alone.',
          },
          {
            math: '\\frac{2k}{p} = \\frac{2m}{q} \\iff kq = mp \\xrightarrow{\\gcd(p, q) = 1,\\; \\text{Thm 1.8(d)}} p \\mid k \\;\\land\\; q \\mid m',
            reason: 'Euclid’s Lemma forces the smallest positive solution to be $k_{\\min} = p$ and $m_{\\min} = q$ (at time $2$).',
            highlight: true,
          },
          {
            math: '\\text{Bounce number} = 2k_{\\min} + 2m_{\\min} = 2p + 2q = 2(p + q)',
            reason: 'Because the striker never hits a corner, vertical and horizontal hits never happen simultaneously, so bounces add directly.',
            highlight: true,
          },
        ],
        math: [
          '\\frac{2k}{p} = \\frac{2m}{q} \\iff kq = mp \\;\\xrightarrow{\\;\\gcd(p,q)=1\\;}\\; k_{\\min} = p,\\; m_{\\min} = q \\; (\\text{time } 2)',
          '\\text{Bounce number} = 2k_{\\min} + 2m_{\\min} = 2p + 2q = 2(p + q)',
        ],
        note: 'Decoupling the two axes reduces Part (d) straight to $kq = mp$ with $\\gcd(p, q) = 1$, pinning the first simultaneous return at time $2$ with $2(p + q)$ edge bounces.',
        isKeyManipulation: true,
        tag: 'total',
        chips: [
          { text: '$k = p, m = q$ at time $2$', tone: 'gold', tag: 'target' },
          { text: 'Bounce number $= 2(p + q)$', tone: 'green', tag: 'total' },
        ],
      },
    ],
    altSolutions: [
      {
        title: 'Method 2: Unfolding into the reflected Z² grid',
        summary: 'Reflect the unit square across every wall to straighten the trajectory into the ray $(x + pt, y + qt)$.',
        steps: [
          {
            label: '1. Straightening the path by reflecting tiles',
            lines: [
              {
                math: '(X(t), Y(t)) = (x + pt,\\; y + qt) \\qquad (t \\ge 0)',
                reason: 'Reflect the square across each crossed wall so the billiard path becomes a straight ray.',
              },
              {
                math: '\\text{Original state restored} \\iff (X(t) - x,\\; Y(t) - y) = (2k,\\; 2m) \\quad (k, m \\in \\mathbb{Z}_{>0})',
                reason: 'Even tile coordinates $(2k, 2m)$ restore both the exact position inside the square and the original orientation.',
              },
            ],
            math: [
              '(X(t), Y(t)) = (x + pt,\\; y + qt), \\qquad t \\ge 0',
              '\\text{Original state} \\iff (pt, qt) = (2k, 2m) \\; (k, m \\in \\mathbb{Z}_{>0})',
            ],
            note: 'Reflecting across a vertical wall flips horizontal orientation and across a horizontal wall flips vertical orientation, so both repeat precisely on even-numbered grid tiles $(2k, 2m)$.',
            tag: 'target',
          },
          {
            label: '2. Minimal even-tile hit and crossing count',
            lines: [
              {
                math: '(pt, qt) = (2k, 2m) \\implies kq = mp \\xrightarrow{\\gcd(p, q) = 1} (2k, 2m)_{\\min} = (2p, 2q) \\text{ at } t = 2',
                reason: 'Smallest positive integers $(k, m)$ with $kq = mp$ are $k = p, m = q$.',
              },
              {
                math: '\\text{Vertical lines } X = 1, \\dots, 2p \\;(2p) \\;+\\; \\text{Horizontal lines } Y = 1, \\dots, 2q \\;(2q) = 2(p + q)',
                reason: 'No corner hit means no grid intersection $(i, j)$ is struck, so all $2p + 2q$ crossings are distinct bounces.',
                highlight: true,
              },
            ],
            math: [
              '(pt, qt) = (2k, 2m) \\implies \\frac{k}{m} = \\frac{p}{q} \\;\\xrightarrow{\\;\\gcd(p,q)=1\\;}\\; (2k, 2m)_{\\min} = (2p, 2q) \\text{ at } t = 2',
              '\\text{Vertical grid lines crossed: } 2p, \\quad \\text{Horizontal grid lines crossed: } 2q \\implies 2(p + q)',
            ],
            note: 'Counting the $2p$ vertical and $2q$ horizontal unit grid lines crossed along the straight segment from $(x, y)$ to $(x + 2p, y + 2q)$ recovers $2(p + q)$ directly.',
            isKeyManipulation: true,
            tag: 'total',
            chips: [{ text: 'Straight ray $(x,y) \\to (x+2p, y+2q)$', tone: 'green', tag: 'total' }],
          },
        ],
      },
    ],
    takeaway:
      'Decoupling the $x$- and $y$-coordinates, or unfolding the board into reflected $\\mathbb{Z}^2$ tiles, turns wall reflections into linear periodic motion.\n\nRestoring both position and velocity requires an even number of bounces along each axis, and $\\gcd(p, q) = 1$ sets the first joint return at $t = 2$ with $2(p + q)$ bounces.',
    pitfall:
      'Returning to the initial position $(x, y)$ is not the same as returning to the initial state (both position and velocity). In the example $[(.5,.5); \\overrightarrow{(1,0)}]$, the striker passes through $(.5, .5)$ at $t = 1$ heading left with velocity $\\overrightarrow{(-1, 0)}$, which is only half a cycle.',
    relations: [
      { kind: 'requires', target: '1/thm-1.7' },
      { kind: 'requires', target: '1/thm-1.8' },
    ],
  },
  {
    id: 'l2.5',
    chapter: 1,
    badge: 'L2.5',
    title: 'ISI UGA 2021, Q17: Prime Polynomial GCD',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGA 2021 Q17',
    isPyq: true,
    priority: 'essential',
    page: 43,
    statement:
      'Let $p$ be a prime number. What is the set of all possible values of $\\gcd(p^3 + p^2 + p + 11,\\; p^2 + 1)$? (A) $\\{1, 2, 5, 10\\}$ (B) $\\{2, 5, 10\\}$ (C) $\\{1, 5, 10\\}$ (D) $\\{1, 2, 10\\}$.',
    hint:
      'Perform one polynomial division of $p^3 + p^2 + p + 11$ by $p^2 + 1$ to leave a constant remainder. Then test $p = 2$ and odd primes $p \\ge 3$ separately to see which divisors of that constant occur.',
    keyIdea:
      'Whenever one argument in a polynomial $\\gcd$ has higher degree than the other, divide the higher-degree polynomial by the lower-degree one using Lemma 1.9. Here $p^3 + p^2 + p + 11$ divides neatly by $p^2 + 1$ with constant remainder $10$, and the hypothesis that $p$ is prime then restricts parity.',
    steps: [
      {
        label: '1. Polynomial Euclidean reduction',
        whyMove: 'Group $p^3 + p = p(p^2 + 1)$ and $p^2 + 11 = (p^2 + 1) + 10$ to divide the cubic by $p^2 + 1$ cleanly in one line.',
        lines: [
          {
            math: 'p^3 + p^2 + p + 11 = (p^3 + p) + (p^2 + 1) + 10 = (p + 1)(p^2 + 1) + 10',
            reason: 'Factor out $(p^2 + 1)$ cleanly, leaving constant remainder $10$.',
          },
          {
            math: '\\gcd(p^3 + p^2 + p + 11,\\; p^2 + 1) = \\gcd(p^2 + 1,\\; 10)',
            reason: 'Lem 1.9 drops $(p + 1)(p^2 + 1)$, restricting every possible value to a divisor of $10$: $\\{1, 2, 5, 10\\}$.',
            highlight: true,
          },
        ],
        math: [
          'p^3 + p^2 + p + 11 = (p + 1)(p^2 + 1) + 10',
          '\\gcd(p^3 + p^2 + p + 11,\\; p^2 + 1) = \\gcd(p^2 + 1,\\; 10)',
        ],
        note: 'One polynomial division collapses the entire problem to determining which divisors of $10$ can equal $\\gcd(p^2 + 1, 10)$ when $p$ is prime.',
        isKeyManipulation: true,
        tag: 'isi21-red',
        chips: [{ text: '$\\gcd(p^2 + 1, 10)$', tone: 'gold', tag: 'isi21-red' }],
      },
      {
        label: '2. Ruling out 1 using prime parity',
        whyMove: 'Every prime is either $p = 2$ or an odd integer $p \\ge 3$; test both cases against the parity of $p^2 + 1$.',
        lines: [
          {
            math: 'p = 2 \\implies p^2 + 1 = 5 \\implies \\gcd(5, 10) = 5 \\neq 1',
            reason: 'The only even prime yields $5$.',
          },
          {
            math: 'p \\text{ odd prime} \\implies p^2 \\text{ odd} \\implies p^2 + 1 \\text{ even} \\implies 2 \\mid \\gcd(p^2 + 1,\\; 10)',
            reason: 'So $\\gcd(p^2 + 1, 10)$ is even ($2$ or $10$), never $1$.',
            highlight: true,
          },
        ],
        math: [
          'p = 2 \\implies p^2 + 1 = 5 \\implies \\gcd(5, 10) = 5',
          'p \\text{ odd prime} \\implies p^2 + 1 \\text{ is even} \\implies 2 \\mid \\gcd(p^2 + 1, 10)',
        ],
        note: 'Because $p = 2$ gives $5$ and every odd prime makes $p^2 + 1$ even, the value $1$ is impossible for prime $p$.',
        isKeyManipulation: true,
        tag: 'isi21-par',
        chips: [{ text: '$1$ cannot occur for prime $p$', tone: 'red', tag: 'isi21-par' }],
      },
      {
        label: '3. Verifying all three values {2, 5, 10}',
        lines: [
          {
            math: 'p = 2:\\; \\gcd(5, 10) = 5, \\qquad p = 3:\\; \\gcd(10, 10) = 10, \\qquad p = 5:\\; \\gcd(26, 10) = 2',
            reason: 'All three surviving divisors of $10$ are attained by the first three primes, giving Option (B).',
            highlight: true,
          },
        ],
        math: [
          'p = 2 \\to \\gcd(5, 10) = 5, \\qquad p = 3 \\to \\gcd(10, 10) = 10, \\qquad p = 5 \\to \\gcd(26, 10) = 2',
        ],
        note: 'Since $1$ is ruled out and $2, 5, 10$ are each witnessed by $p = 5, 2, 3$, the exact set of possible values is $\\{2, 5, 10\\}$, Option (B).',
        tag: 'isi21-ans',
        chips: [{ text: 'Option (B): $\\{2, 5, 10\\}$', tone: 'green', tag: 'isi21-ans' }],
      },
    ],
    takeaway:
      'In GCD problems restricted to primes, check $p = 2$ separately from odd primes $p \\ge 3$; the fixed parity of odd primes often eliminates $1$ as a possible value.',
    pitfall:
      'Choosing Option (A) $\\{1, 2, 5, 10\\}$ ignores primality (composite $n = 4$ gives $\\gcd(17, 10) = 1$, whereas every odd prime forces $2 \\mid (p^2 + 1)$); conversely, forgetting the even prime $p = 2$ drops $5$ from the answer, since every odd prime gives an even $\\gcd \\in \\{2, 10\\}$ and $p = 2$ is the unique prime producing $5$.',
    relations: [
      { kind: 'requires', target: '1/lem-1.9' },
      { kind: 'requires', target: '1/lem-1.19' },
    ],
  },
  {
    id: 'l2.6',
    chapter: 1,
    badge: 'L2.6',
    title: 'ISI UGA 2022, Q9: Equal Remainders Criterion',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGA 2022 Q9',
    isPyq: true,
    priority: 'essential',
    page: 44,
    statement:
      'A positive integer $N > 1$ divides $71, 104,$ and $159$ leaving the same remainder $r$. Find $3N + 4r$. (A) $53$ (B) $55$ (C) $57$ (D) $59$.',
    hint:
      'If $71$, $104$, and $159$ all leave the same remainder $r$ upon division by $N$, what must $N$ divide when you subtract one number from another? Remember to verify $N > 1$ before computing $3N + 4r$.',
    keyIdea:
      'When an unknown modulus $N$ leaves the same unknown remainder $r$ on several integers, subtracting the numbers eliminates $r$ altogether. Thus $N$ must divide every pairwise difference, narrowing $N$ to a divisor of $\\gcd(104 - 71, 159 - 104) = 11$.',
    steps: [
      {
        label: '1. Canceling the unknown remainder r',
        whyMove: 'Both $N$ and $r$ are unknown; subtracting the division equations eliminates $r$ immediately and leaves exact multiples of $N$.',
        lines: [
          {
            math: '71 = Nq_1 + r, \\qquad 104 = Nq_2 + r, \\qquad 159 = Nq_3 + r \\qquad (0 \\le r < N)',
            reason: 'Write each division explicitly via Thm 1.3.',
          },
          {
            math: '104 - 71 = N(q_2 - q_1) = 33, \\qquad 159 - 104 = N(q_3 - q_2) = 55',
            reason: 'The unknown $r$ cancels out: $N \\mid 33$ and $N \\mid 55$.',
            highlight: true,
          },
          {
            math: 'N \\mid \\gcd(33, 55) = 11',
            reason: 'By Thm 1.8(e), $N$ must divide $\\gcd(33, 55) = 11$ (note $159 - 71 = 88 = 33 + 55$ adds no new condition).',
          },
        ],
        math: [
          '71 = Nq_1 + r, \\quad 104 = Nq_2 + r, \\quad 159 = Nq_3 + r',
          'N \\mid (104 - 71) = 33 \\;\\text{ and }\\; N \\mid (159 - 104) = 55 \\implies N \\mid \\gcd(33, 55) = 11',
        ],
        note: 'Subtracting adjacent numbers eliminates the unknown remainder $r$ completely and forces $N \\mid 11$.',
        isKeyManipulation: true,
        tag: 'isi22-diff',
        chips: [{ text: '$N \\mid \\gcd(33, 55) = 11$', tone: 'gold', tag: 'isi22-diff' }],
      },
      {
        label: '2. Determining N = 11 and r = 5',
        lines: [
          {
            math: 'N > 1 \\;\\land\\; N \\mid 11 \\implies N = 11',
            reason: 'The only positive divisors of $11$ are $1$ and $11$; the hypothesis $N > 1$ pins $N = 11$.',
          },
          {
            math: '71 = 11(6) + 5, \\qquad 104 = 11(9) + 5, \\qquad 159 = 11(14) + 5 \\implies r = 5',
            reason: 'Check all three divisions by $11$ to confirm the shared remainder is $r = 5$.',
            highlight: true,
          },
        ],
        math: [
          'N > 1 \\;\\land\\; N \\mid 11 \\implies N = 11',
          '71 = 11(6) + 5 \\implies r = 5 \\quad (104 = 11\\cdot 9 + 5,\\; 159 = 11\\cdot 14 + 5)',
        ],
        note: 'Because $N > 1$ divides the prime $11$, we are forced to take $N = 11$, and dividing $71, 104, 159$ by $11$ confirms the unique common remainder $r = 5$.',
        tag: 'isi22-nr',
        chips: [{ text: '$N = 11,\\; r = 5$', tone: 'blue', tag: 'isi22-nr' }],
      },
      {
        label: '3. Computing 3N + 4r',
        lines: [
          {
            math: '3N + 4r = 3(11) + 4(5) = 33 + 20 = 53 \\qquad (\\text{Option A})',
            reason: 'Double-check variable order: $3N + 4r$, not $3r + 4N = 59$.',
            highlight: true,
          },
        ],
        math: ['3N + 4r = 3(11) + 4(5) = 33 + 20 = 53'],
        note: 'Substituting $N = 11$ and $r = 5$ into $3N + 4r$ gives $33 + 20 = 53$, which is Option (A).',
        tag: 'isi22-ans',
        chips: [{ text: 'Option (A): $53$', tone: 'green', tag: 'isi22-ans' }],
      },
    ],
    takeaway:
      'A positive integer $N$ leaves the same remainder on $a, b, c$ if and only if $N$ divides $\\gcd(b - a,\\, c - b)$.',
    pitfall:
      'Watch the variable order in $3N + 4r$: swapping $N$ and $r$ evaluates $3(5) + 4(11) = 59$, which is the distractor Option (D). Checking the third difference $159 - 71 = 88$ is redundant since $88 = 33 + 55$, and the condition $N > 1$ is what eliminates $N = 1$.',
    relations: [
      { kind: 'requires', target: '1/thm-1.3' },
      { kind: 'requires', target: '1/thm-1.5' },
    ],
  },
  {
    id: 'l2.7',
    chapter: 1,
    badge: 'L2.7',
    title: 'ISI UGA 2017, Q6: Equal Partition Groups',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGA 2017 Q6',
    isPyq: true,
    priority: 'essential',
    page: 44,
    statement:
      'Three classes have $60$, $84$, and $108$ students respectively. They must be split into equal-sized groups such that each group contains the same number of students from each class (equivalently, maximum number of identical teams). What is the minimum possible number of students in each group? (A) $12$ (B) $15$ (C) $18$ (D) $21$.',
    hint:
      'Call the number of identical teams $k$. Since each class splits evenly across those $k$ teams, find the largest possible $k$ first, and check carefully whether the question asks for $k$ or for the team size.',
    keyIdea:
      'Since the total number of students $60 + 84 + 108 = 252$ is fixed, minimizing the size of each group is equivalent to maximizing the number of identical groups $k$. Because each class splits evenly across the $k$ groups, $k$ must be a common divisor of $60, 84,$ and $108$.',
    steps: [
      {
        label: '1. Modeling identical groups as common divisors',
        whyMove: 'Total students $= 252$ is fixed, so $(\\text{group size}) = 252 / k$ is minimized precisely when the number of groups $k$ is maximized.',
        lines: [
          {
            math: 'k \\text{ identical groups} \\implies k \\mid 60, \\quad k \\mid 84, \\quad k \\mid 108',
            reason: 'Each of the three classes must split into $k$ equal integer pieces.',
          },
          {
            math: 'k \\mid \\gcd(60, 84, 108) \\implies k_{\\max} = \\gcd(60, 84, 108)',
            reason: 'By Thm 1.8(e) and L1.4(b), the largest possible number of identical groups is the triple $\\gcd$.',
            highlight: true,
          },
        ],
        math: [
          'k \\text{ identical groups} \\implies k \\mid 60, \\quad k \\mid 84, \\quad k \\mid 108 \\implies k \\mid \\gcd(60, 84, 108)',
        ],
        note: 'Translating the word problem carefully separates the two numbers: $k$ is the number of groups, while $252/k$ is the number of students per group.',
        tag: 'isi17-mod',
        chips: [{ text: '$k \\mid 60, 84, 108$', tone: 'blue', tag: 'isi17-mod' }],
      },
      {
        label: '2. Maximizing the group count via GCD',
        lines: [
          {
            math: '60 = 12 \\cdot 5, \\qquad 84 = 12 \\cdot 7, \\qquad 108 = 12 \\cdot 9',
            reason: 'Pull out $12$ via Scaling Law (Thm 1.11(a)).',
          },
          {
            math: '\\gcd(5, 7, 9) = 1 \\implies k_{\\max} = \\gcd(60, 84, 108) = 12',
            reason: 'Since $5$ and $7$ are already coprime, no larger number of identical teams is possible.',
            highlight: true,
          },
        ],
        math: [
          '60 = 12\\cdot 5, \\quad 84 = 12\\cdot 7, \\quad 108 = 12\\cdot 9, \\qquad \\gcd(5, 7, 9) = 1 \\implies k_{\\max} = 12',
        ],
        note: 'We can split the three classes into at most $k_{\\max} = 12$ identical groups, each containing $5$ students from Class 1, $7$ from Class 2, and $9$ from Class 3.',
        isKeyManipulation: true,
        tag: 'isi17-k',
        chips: [{ text: '$k_{\\max} = \\gcd(60,84,108) = 12$', tone: 'gold', tag: 'isi17-k' }],
      },
      {
        label: '3. Computing the minimum group size',
        lines: [
          {
            math: '\\text{Min group size} = \\frac{60 + 84 + 108}{12} = 5 + 7 + 9 = 21 \\qquad (\\text{Option D})',
            reason: 'Do not stop at $k = 12$ (Option A): the question asks for students per group, not the count of groups.',
            highlight: true,
          },
        ],
        math: ['\\text{Min group size} = \\frac{60 + 84 + 108}{12} = 5 + 7 + 9 = 21'],
        note: 'Dividing the $252$ total students evenly across the $12$ groups gives $5 + 7 + 9 = 21$ students per group, which is Option (D).',
        tag: 'isi17-ans',
        chips: [{ text: 'Option (D): $21$', tone: 'green', tag: 'isi17-ans' }],
      },
    ],
    takeaway:
      'Check which quantity the question requests before selecting an answer: here $12$ is the maximum number of groups, whereas the question asks for the minimum size of each group ($252/12 = 21$, Option (D)).',
    pitfall:
      'Option (A) $12$ is the classic distractor for students who compute $\\gcd(60, 84, 108) = 12$ and stop one step too early instead of dividing the total $252$ by $12$ to get the minimum group size $21$.',
    relations: [
      { kind: 'requires', target: '1/def-1.6' },
      { kind: 'requires', target: '1/l1.4' },
    ],
  },
  {
    id: 'l2.8',
    chapter: 1,
    badge: 'L2.8',
    title: 'ISI UGB 2021, Q2: Functional Equation & Ideal Support',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGB 2021 Q2',
    isPyq: true,
    priority: 'essential',
    page: 45,
    statement:
      'Let $f: \\mathbb{Z} \\to \\mathbb{Z}$ satisfy $f(x + y) = f(x) + f(y) - 2f(x)f(y)$ for all $x, y \\in \\mathbb{Z}$. (a) Show that $f(0) = 0$ and the image of $f$ is contained in $\\{0, 1\\}$. (b) Characterize all such functions $f$ using ideals of $\\mathbb{Z}$.',
    hint:
      'Start by plugging $y = 0$ into the equation to find $f(0)$, and look for a linear change of variables $g(x) = 1 - 2f(x)$ that turns the right side into a product. For (b), inspect the zero set $f^{-1}(0)$.',
    keyIdea:
      'The bilinear term $-2f(x)f(y)$ in $f(x + y) = f(x) + f(y) - 2f(x)f(y)$ hints at factoring $(1 - 2f(x))(1 - 2f(y))$. Multiplying by $-2$ and adding $1$ turns the equation into $g(x + y) = g(x)g(y)$ for $g(x) = 1 - 2f(x)$.\n\nAlternatively, the zero-set $K = f^{-1}(0)$ is directly closed under subtraction, so Theorem 1.15 describes it as $d\\mathbb{Z}$.',
    steps: [
      {
        label: '1. Linearizing via g(x) = 1 - 2f(x)',
        whyMove: 'Whenever you see $u + v - 2uv$, spot the factorization $(1 - 2u)(1 - 2v) = 1 - 2(u + v - 2uv)$. Multiply both sides by $-2$ and add $1$ to convert the equation into pure multiplication.',
        lines: [
          {
            math: '1 - 2f(x + y) = 1 - 2f(x) - 2f(y) + 4f(x)f(y) = \\bigl(1 - 2f(x)\\bigr)\\bigl(1 - 2f(y)\\bigr)',
            reason: 'The right-hand side factors cleanly into a product of identical expressions.',
          },
          {
            math: 'g(x) := 1 - 2f(x) \\implies g(x + y) = g(x)g(y) \\qquad (\\forall\\, x, y \\in \\mathbb{Z})',
            reason: 'Because $f(x) \\in \\mathbb{Z}$, $g(x)$ is always an odd integer.',
            highlight: true,
          },
        ],
        math: [
          '1 - 2f(x+y) = 1 - 2f(x) - 2f(y) + 4f(x)f(y) = (1 - 2f(x))(1 - 2f(y))',
          '\\text{Set } g(x) = 1 - 2f(x): \\quad g(x + y) = g(x)g(y) \\quad (\\forall x, y \\in \\mathbb{Z})',
        ],
        note: 'This single change of variable replaces the awkward quadratic right-hand side with the clean exponential rule $g(x + y) = g(x)g(y)$ over odd integers.',
        isKeyManipulation: true,
        tag: 'ugb21-g',
        chips: [{ text: '$g(x) = 1 - 2f(x) \\Rightarrow g(x+y)=g(x)g(y)$', tone: 'gold', tag: 'ugb21-g' }],
      },
      {
        label: '2. Classifying g on ℤ and proving image {0, 1}',
        whyMove: 'Plug $x = y = 0$ to pin down $g(0)$, then plug $x = 1, y = -1$ and use the fact that $g(1)$ and $g(-1)$ must be integers.',
        lines: [
          {
            math: 'g(0) = g(0)^2 \\implies g(0) \\in \\{0, 1\\}; \\qquad g(0) = 1 - 2f(0) \\text{ is odd} \\implies g(0) = 1 \\implies f(0) = 0',
            reason: 'Integrality of $f(0)$ rules out $g(0) = 0$ (which would require $f(0) = 1/2$).',
          },
          {
            math: 'g(1)g(-1) = g(0) = 1 \\text{ in } \\mathbb{Z} \\implies g(1) = g(-1) = c \\in \\{\\pm 1\\}',
            reason: 'By Thm 1.5(b), the only integer divisors of $1$ are $+1$ and $-1$.',
            highlight: true,
          },
          {
            math: 'g(x) = c^{|x|} = c^x \\in \\{\\pm 1\\} \\quad (\\forall\\, x \\in \\mathbb{Z}) \\implies f(x) = \\frac{1 - c^x}{2} \\in \\{0, 1\\}',
            reason: 'Induction on $x \\ge 0$ gives $g(x) = c^x$, and for $n \\ge 1$ we have $g(-n) = g(-1)^n = c^n = c^{-n}$ since $c \\in \\{\\pm 1\\}$ satisfies $c^{-1} = c$.',
            highlight: true,
          },
        ],
        math: [
          'g(0) = g(0)^2 \\implies g(0) = 1 \\implies f(0) = 0',
          'c = g(1):\\quad g(1)g(-1) = 1 \\implies g(1) = g(-1) = c \\in \\{\\pm 1\\}',
          'g(x) = c^x \\; (\\forall\\, x \\in \\mathbb{Z}) \\implies f(x) = \\frac{1 - c^x}{2} \\in \\{0, 1\\}',
        ],
        note: 'Thus $f(0) = 0$ and $f(\\mathbb{Z}) \\subseteq \\{0, 1\\}$, proving part (a) and leaving only two candidate functions corresponding to $c = 1$ and $c = -1$.',
        isKeyManipulation: true,
        tag: 'ugb21-int',
        chips: [{ text: '$g(1)g(-1) = 1 \\Rightarrow c \\in \\{\\pm 1\\}$', tone: 'blue', tag: 'ugb21-int' }],
      },
      {
        label: '3. Describing the zero-set K as an ideal and checking both solutions',
        lines: [
          {
            math: 'c = 1:\\quad f(x) = 0 \\;(\\forall\\, x \\in \\mathbb{Z}) \\implies K = f^{-1}(0) = \\mathbb{Z} = 1\\mathbb{Z}',
            reason: 'Verify: $0 = 0 + 0 - 2(0)(0)$ holds identically.',
          },
          {
            math: 'c = -1:\\quad f(x) = \\begin{cases} 0 & (x \\text{ even}) \\\\ 1 & (x \\text{ odd}) \\end{cases} \\implies K = f^{-1}(0) = 2\\mathbb{Z}',
            reason: 'Verify all parity cases: even$+$even ($0=0$), even$+$odd ($1=1$), odd$+$odd ($0 = 1 + 1 - 2$).',
            highlight: true,
          },
        ],
        math: [
          'c = 1 \\implies f \\equiv 0 \\quad (K = \\mathbb{Z}); \\qquad c = -1 \\implies f(x) = \\begin{cases} 0 & (x\\text{ even}) \\\\ 1 & (x\\text{ odd}) \\end{cases} \\quad (K = 2\\mathbb{Z})',
        ],
        note: 'Both candidates check out in the original functional equation, so the exact solutions are the zero function ($K = \\mathbb{Z}$) and the parity indicator ($K = 2\\mathbb{Z}$).',
        tag: 'ugb21-ans',
        chips: [{ text: '$f \\equiv 0$ or parity indicator', tone: 'green', tag: 'ugb21-ans' }],
      },
    ],
    altSolutions: [
      {
        title: 'Alt: Direct ideal and parity proof on K = f⁻¹(0)',
        summary: 'Show $x, y \\in K \\Rightarrow x - y \\in K$ directly from the functional equation and apply Theorem 1.15.',
        steps: [
          {
            label: '1. Zero-set as an ideal and forcing d | 2',
            lines: [
              {
                math: 'f(0) = 2f(0) - 2f(0)^2 \\implies f(0)(1 - 2f(0)) = 0 \\implies f(0) = 0 \\implies 0 \\in K',
                reason: 'Since $f(0) \\in \\mathbb{Z}$, $1 - 2f(0) \\neq 0$, forcing $f(0) = 0$.',
              },
              {
                math: 'x, y \\in K \\implies 0 = f(x) = f\\bigl((x - y) + y\\bigr) = f(x - y) + 0 - 0 \\implies x - y \\in K',
                reason: 'So $K = f^{-1}(0)$ is closed under subtraction, hence $K = d\\mathbb{Z}$ by Thm 1.15.',
                highlight: true,
              },
              {
                math: 'y = -x:\\; 0 = f(x) + f(-x) - 2f(x)f(-x) \\iff \\bigl(2f(x) - 1\\bigr)\\bigl(2f(-x) - 1\\bigr) = 1 \\implies f(x) \\in \\{0, 1\\}',
                reason: 'The only integer factors of $1$ are $\\pm 1$, pinning $2f(x) - 1 \\in \\{\\pm 1\\}$.',
              },
              {
                math: 'y = x:\\; f(2x) = 2f(x)\\bigl(1 - f(x)\\bigr) = 0 \\implies 2 \\in K \\implies d \\mid 2 \\implies K = \\mathbb{Z} \\text{ or } 2\\mathbb{Z}',
                reason: 'Because $f(x) \\in \\{0, 1\\}$, $f(x)(1 - f(x)) = 0$ for every $x$, forcing $d \\in \\{1, 2\\}$.',
                highlight: true,
              },
            ],
            math: [
              'K = f^{-1}(0) = d\\mathbb{Z} \\;(\\text{Thm 1.15}), \\qquad \\bigl(2f(x) - 1\\bigr)\\bigl(2f(-x) - 1\\bigr) = 1 \\implies f(x) \\in \\{0, 1\\}',
              'f(2x) = 2f(x)(1 - f(x)) = 0 \\implies d \\mid 2 \\implies K = \\mathbb{Z} \\text{ or } 2\\mathbb{Z}',
            ],
            note: 'Working directly on the zero-set $K = f^{-1}(0)$ uses Thm 1.15 straight away and recovers both solutions cleanly.',
            isKeyManipulation: true,
          },
        ],
      },
    ],
    takeaway:
      'For a functional equation of the form $f(x + y) = f(x) + f(y) - kf(x)f(y)$, substituting $g(x) = 1 - kf(x)$ converts it into Cauchy’s exponential equation $g(x + y) = g(x)g(y)$.',
    pitfall:
      'Use the integer codomain $f: \\mathbb{Z} \\to \\mathbb{Z}$ carefully in two places. First, $g(0) = g(0)^2$ also admits $g \\equiv 0$, which corresponds to the non-integer function $f \\equiv 1/2$.\n\nSecond, over $\\mathbb{Q}$ the identity $g(1)g(-1) = 1$ permits any nonzero rational $c$, whereas integrality restricts $c$ to $\\{\\pm 1\\}$. Always substitute both candidate functions back into the equation to confirm sufficiency.',
    relations: [{ kind: 'requires', target: '1/thm-1.15' }],
  },
  {
    id: 'l2.9',
    chapter: 1,
    badge: 'L2.9',
    title: 'ISI UGA 2019, Q12: Lattice Vector Reachability Cone',
    kind: 'L2',
    stage: 'L2',
    mode: 'live',
    liveModuleId: 'reachability-cone',
    source: 'ISI UGA 2019 Q12',
    isPyq: true,
    priority: 'essential',
    page: 46,
    bookFigure: 'Fig 1.8 · Reachable Cone Spanned by (1,2) and (2,1)',
    statement:
      'Starting at $(0, 0)$, a token can move in each step by either $v_1 = (1, 2)$ or $v_2 = (2, 1)$. Consider the two target points $P = (30, 63)$ and $Q = (100, 100)$. Which of $P, Q$ can be reached? (A) Both $P$ and $Q$ (B) Only $P$ (C) Only $Q$ (D) Neither $P$ nor $Q$.',
    hint:
      'Set $a(1, 2) + b(2, 1) = (X, Y)$ and solve explicitly for $a$ and $b$ in terms of $X$ and $Y$. Check both conditions required for a valid walk: integrality (divisibility by $3$) and nonnegativity ($a, b \\ge 0$).',
    keyIdea:
      'Asking whether $(X, Y)$ can be reached by nonnegative steps $(1, 2)$ and $(2, 1)$ is asking whether $a(1, 2) + b(2, 1) = (X, Y)$ has a solution in $\\mathbb{Z}_{\\ge 0}$. Solving the $2 \\times 2$ linear system explicitly separates the problem into a divisibility check (from the determinant $3$) and two inequalities ($a, b \\ge 0$).',
    steps: [
      {
        label: '1. Span of the step vectors v₁ and v₂',
        whyMove: 'Order of moves does not affect the final position: only the nonnegative counts $a$ of $(1, 2)$-steps and $b$ of $(2, 1)$-steps matter.',
        lines: [
          {
            math: 'a(1, 2) + b(2, 1) = (X, Y) \\iff a + 2b = X \\;\\land\\; 2a + b = Y \\qquad (a, b \\in \\mathbb{Z}_{\\ge 0})',
            reason: 'A point $(X, Y)$ is reachable iff this $2 \\times 2$ system has a solution in $\\mathbb{Z}_{\\ge 0}$.',
          },
          {
            math: 'X + Y = 3(a + b) \\implies 3 \\mid (X + Y), \\qquad \\frac{1}{2} X \\le Y \\le 2X',
            reason: 'Every step adds $3$ to $X + Y$, and stays inside the wedge between rays $Y = \\frac{1}{2}X$ and $Y = 2X$.',
          },
        ],
        math: [
          'a(1, 2) + b(2, 1) = (X, Y) \\quad (a, b \\in \\mathbb{Z}_{\\ge 0})',
          '\\text{Cone constraint } a, b \\ge 0 \\iff \\frac{1}{2} X \\le Y \\le 2X',
        ],
        note: 'Because $(1, 2)$ and $(2, 1)$ are independent, every target $(X, Y)$ has one unique rational solution $(a, b)$, which we now compute explicitly.',
        tag: 'cone',
        chips: [{ text: '$\\frac{1}{2} X \\le Y \\le 2X$', tone: 'blue', tag: 'cone' }],
      },
      {
        label: '2. Inverting the 2×2 step system',
        whyMove: 'Eliminate $b$ via $2Y - X$ and eliminate $a$ via $2X - Y$ to solve for $a$ and $b$ directly.',
        lines: [
          {
            math: '2(2a + b) - (a + 2b) = 3a = 2Y - X \\implies a = \\frac{2Y - X}{3}',
            reason: 'Doubling the second equation cancels $b$ cleanly.',
          },
          {
            math: '2(a + 2b) - (2a + b) = 3b = 2X - Y \\implies b = \\frac{2X - Y}{3}',
            reason: 'Doubling the first equation cancels $a$ cleanly.',
            highlight: true,
          },
          {
            math: '2Y - X = 3Y - (X + Y), \\quad 2X - Y = 3X - (X + Y) \\implies a, b \\in \\mathbb{Z} \\iff 3 \\mid (X + Y)',
            reason: 'Both numerators are divisible by $3$ precisely when $3 \\mid (X + Y)$.',
          },
        ],
        math: [
          'a + 2b = X, \\qquad 2a + b = Y',
          'a = \\frac{2Y - X}{3}, \\qquad b = \\frac{2X - Y}{3}',
        ],
        note: 'Thus $(X, Y)$ is reachable if and only if three checks pass together: $3 \\mid (X + Y)$, $2Y \\ge X$, and $2X \\ge Y$.',
        isKeyManipulation: true,
        tag: 'mat',
        chips: [{ text: '$a = \\frac{2Y-X}{3},\\; b = \\frac{2X-Y}{3}$', tone: 'gold', tag: 'mat' }],
      },
      {
        label: '3. Testing P = (30, 63)',
        lines: [
          {
            math: 'a = \\frac{2(63) - 30}{3} = 32, \\qquad b = \\frac{2(30) - 63}{3} = \\frac{-3}{3} = -1 < 0',
            reason: 'Although $3 \\mid (30 + 63) = 93$ gives integer $(a, b)$, $b = -1 < 0$ is illegal (slope $63/30 > 2$).',
            highlight: true,
          },
        ],
        math: ['b = \\frac{2(30) - 63}{3} = \\frac{-3}{3} = -1 < 0 \\implies P \\text{ lies outside the cone}'],
        note: 'Point $P = (30, 63)$ passes the divisibility check $3 \\mid (X + Y)$ yet fails nonnegativity ($b = -1 < 0$), so $P$ cannot be reached.',
        tag: 'pTest',
        chips: [{ text: '$P$: $b = -1 < 0$ (unreachable)', tone: 'red', tag: 'pTest' }],
      },
      {
        label: '4. Testing Q = (100, 100)',
        lines: [
          {
            math: 'a = b = \\frac{2(100) - 100}{3} = \\frac{100}{3} \\notin \\mathbb{Z}',
            reason: 'Point $Q$ lies well inside the cone ($a, b > 0$), yet $3 \\nmid (100 + 100) = 200$, so $Q$ is unreachable.',
            highlight: true,
          },
          {
            math: '\\text{Neither } P \\text{ nor } Q \\text{ is reachable} \\implies \\text{Option (D)}',
            reason: '$P$ fails nonnegativity and $Q$ fails integrality.',
          },
        ],
        math: ['a = b = \\frac{200 - 100}{3} = \\frac{100}{3} \\notin \\mathbb{Z} \\implies Q \\text{ fails } 3 \\mid (X + Y)'],
        note: 'Each target trips a different half of the reachability criterion, so neither $P$ nor $Q$ is reachable, giving Option (D).',
        tag: 'ans',
        chips: [{ text: 'Option (D): Neither $P$ nor $Q$', tone: 'green', tag: 'ans' }],
      },
    ],
    altSolutions: [
      {
        title: 'Alt: Invariant and slope check',
        summary: 'Eliminate both targets directly using the divisibility invariant $3 \\mid (X + Y)$ and the slope bounds $Y/X \\in [1/2, 2]$.',
        steps: [
          {
            label: '1. Two necessary reachability conditions',
            lines: [
              {
                math: '\\text{Every move adds } 3 \\text{ to } X + Y \\implies 3 \\mid (X + Y) \\text{ fails for } Q = (100, 100) \\;(3 \\nmid 200)',
                reason: 'Instantly rules out $Q$ without solving any system.',
              },
              {
                math: '\\text{Every move has } Y \\le 2X \\implies P = (30, 63) \\text{ fails since } 63 > 2(30) = 60',
                reason: 'Instantly rules out $P$ because $P$ sits above the steepest ray $Y = 2X$.',
                highlight: true,
              },
            ],
            math: [
              '\\text{Every move adds } 3 \\text{ to } X + Y \\implies 3 \\mid (X + Y) \\text{ fails for } Q=(100,100)',
              '\\text{Every move has slope } \\in [\\tfrac{1}{2}, 2] \\implies Y \\le 2X \\text{ fails for } P=(30,63) \\; (63 > 60)',
            ],
            note: 'On a timed exam, testing the sum invariant $3 \\mid (X + Y)$ and the boundary slope $Y \\le 2X$ rules out both points in ten seconds.',
            isKeyManipulation: true,
          },
        ],
      },
    ],
    takeaway:
      'Nonnegative lattice reachability with two independent step vectors splits into two separate conditions: a divisibility condition from the determinant and cone inequalities expressing $a, b \\ge 0$.',
    pitfall:
      'Checking only the divisibility invariant $3 \\mid (X + Y)$ falsely accepts $P = (30, 63)$, where $a = 32, b = -1$ is an integer pair outside the cone.\n\nConversely, checking only the slope bounds $\\frac{1}{2} X \\le Y \\le 2X$ falsely accepts $Q = (100, 100)$, where $a = b = 100/3 \\notin \\mathbb{Z}$. Both integrality and nonnegativity ($a, b \\in \\mathbb{Z}_{\\ge 0}$) must hold together.',
    relations: [{ kind: 'requires', target: '1/thm-1.12' }],
  },
  {
    id: 'l2.10',
    chapter: 1,
    badge: 'L2.10',
    title: 'ISI UGA 2019, Q23: Shifted Frobenius Coin Count',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGA 2019 Q23',
    isPyq: true,
    priority: 'essential',
    page: 47,
    bookFigure: 'Fig 1.9 · Shift +1 Trick: {-1, 0, 4} → {0, 1, 5}',
    statement:
      'How many integers $S$ can be written as the sum of $20$ numbers, each chosen from the set $\\{-1, 0, 4\\}$? (A) $91$ (B) $93$ (C) $95$ (D) $97$.',
    hint:
      'Shift every chosen number upward by $+1$ so the allowed entries become $\\{0, 1, 5\\}$, then measure each sum downward from its maximum $100$ to express missing values as nonnegative combinations of $4$ and $5$.',
    keyIdea:
      'When summing $20$ choices from three values $\\{-1, 0, 4\\}$, adding $+1$ to every entry shifts the alphabet to $\\{0, 1, 5\\}$ so that picking $0$ simply acts as slack. The maximum sum is $100$, and measuring downward from $100$ expresses the deficit $100 - T = 5a + 4b$ as a two-coin $(4, 5)$ Frobenius problem.',
    steps: [
      {
        label: '1. Shifting every entry by +1',
        whyMove: 'Adding $+1$ to all $20$ chosen entries shifts every sum $S$ by the fixed constant $+20$ (so the count of distinct sums never changes) and turns the smallest element $-1$ into $0$.',
        lines: [
          {
            math: 'S = a(-1) + b(0) + c(4) \\qquad (a, b, c \\in \\mathbb{Z}_{\\ge 0},\\; a + b + c = 20)',
            reason: 'Let $a, b, c$ count how many times we pick $-1, 0, 4$.',
          },
          {
            math: 'T := S + 20 = a(0) + b(1) + c(5) = b + 5c \\qquad (b + c \\le 20,\\; 0 \\le T \\le 100)',
            reason: 'The minimum is $0$ (all $0$s) and the maximum is $100$ (all $5$s), giving $101$ integer candidates in $[0, 100]$.',
            highlight: true,
          },
        ],
        math: [
          'a(-1) + b(0) + c(4) = S \\quad (a + b + c = 20,\\; a,b,c \\ge 0)',
          'T = S + 20 = b + 5c \\qquad (b, c \\ge 0,\\; b + c \\le 20,\\; T \\in [0, 100])',
        ],
        note: 'Because $T = S + 20$ is a bijection, counting reachable values of $S$ is identical to counting reachable values of $T = b + 5c$ inside the $101$ integers $[0, 100]$.',
        isKeyManipulation: true,
        tag: 'isi19-shift',
        chips: [{ text: '$T = b + 5c \\in [0, 100]$', tone: 'blue', tag: 'isi19-shift' }],
      },
      {
        label: '2. Measuring from the ceiling 100 via Frobenius (4, 5)',
        whyMove: 'Near $T = 0$, $1$ is available so small sums have zero gaps; gaps can only occur near the ceiling $T = 100$, where trading a $5$ down to a $1$ costs $4$ and trading a $5$ down to $0$ costs $5$.',
        lines: [
          {
            math: '100 - T = 5(20 - c) - b = 5(a + b) - b = 5a + 4b \\qquad (a, b \\ge 0,\\; a + b \\le 20)',
            reason: 'Since $20 - c = a + b$, the deficit $100 - T$ below $100$ is literally a two-coin combination of $4$ and $5$.',
            highlight: true,
          },
          {
            math: '\\text{Frobenius threshold} = 4 \\cdot 5 - 4 - 5 = 11, \\qquad \\#\\text{gaps} = \\frac{(4 - 1)(5 - 1)}{2} = 6',
            reason: 'By Frobenius (Thm 1.13), the $6$ missing deficits are $100 - T \\in \\{1, 2, 3, 6, 7, 11\\}$.',
          },
          {
            math: '0 \\le b \\le 4:\\; 5(a + b) = (100 - T) + b \\le 100 + 4 = 104 \\implies 5(a + b) \\le 100 \\implies a + b \\le 20',
            reason: 'Replacing $5$ fours by $4$ fives reduces $b$ into $[0, 4]$ while shrinking $a + b$, so the budget $a + b \\le 20$ never blocks any representable deficit $100 - T \\le 100$.',
            highlight: true,
          },
        ],
        math: [
          '100 - T = 5a + 4b \\quad (a, b \\ge 0,\\; a + b \\le 20)',
          '\\text{Frobenius threshold} = 11, \\quad \\#\\text{gaps} = 6, \\quad \\text{Missing } 100 - T \\in \\{1, 2, 3, 6, 7, 11\\}',
        ],
        note: 'Verifying $a + b \\le 20$ is the crucial mathematical step: choosing the minimal $b \\in \\{0, 1, 2, 3, 4\\}$ guarantees $5(a + b) \\le 104$ and hence $a + b \\le 20$, so the exact $6$ gaps of $(4, 5)$ are the only missing values.',
        isKeyManipulation: true,
        tag: 'isi19-frob',
        chips: [{ text: 'Gaps of $4b+5a$: $\\{1,2,3,6,7,11\\}$', tone: 'gold', tag: 'isi19-frob' }],
      },
      {
        label: '3. Subtracting the 6 gaps from 101',
        lines: [
          {
            math: '\\#\\{\\text{integers in } [0, 100]\\} = 100 - 0 + 1 = 101',
            reason: 'Include both endpoints $0$ and $100$.',
          },
          {
            math: '\\#\\text{achievable sums} = 101 - 6 = 95 \\qquad (\\text{Option C})',
            reason: 'Every integer in $[0, 100]$ except $99, 98, 97, 94, 93, 89$ is achieved.',
            highlight: true,
          },
        ],
        math: ['\\#\\text{achievable sums} = 101 - 6 = 95 \\quad (\\text{Option C})'],
        note: 'Subtracting the $6$ unreachable deficits from the $101$ integers in $[0, 100]$ leaves $95$ achievable sums, which is Option (C).',
        tag: 'isi19-ans',
        chips: [{ text: '$101 - 6 = 95$ (Option C)', tone: 'green', tag: 'isi19-ans' }],
      },
    ],
    altSolutions: [
      {
        title: 'Alt: Direct 4c - a ceiling inversion',
        summary: 'Write $S = 4c - a$ with $a + c \\le 20$, so the deficit from $80$ is $80 - S = 4(20 - c) + a = 4b + 5a$.',
        steps: [
          {
            label: '1. Direct Frobenius reduction',
            lines: [
              {
                math: 'S = 4c - a,\\; b = 20 - a - c \\ge 0 \\implies 80 - S = 4(20 - c) + a = 4(a + b) + a = 4b + 5a',
                reason: 'Measures downward from the maximum $S = 80$ directly without shifting first.',
              },
              {
                math: 'S \\in [-20, 80] \\;(101 \\text{ integers}) \\implies 101 - 6 = 95',
                reason: 'Exact same $6$ Frobenius gaps of $(4, 5)$, giving $95$.',
                highlight: true,
              },
            ],
            math: [
              'S = 4c - a,\\quad b = 20 - a - c \\ge 0 \\implies 80 - S = 4(20 - c) + a = 4b + 5a',
              'S \\in [-20, 80] \\;(101 \\text{ values}) \\setminus \\{80 - u : u \\in \\{1,2,3,6,7,11\\}\\} \\implies 101 - 6 = 95',
            ],
            note: 'Measuring downward from $80$ yields $80 - S = 4b + 5a$ directly and recovers $101 - 6 = 95$.',
            isKeyManipulation: true,
          },
        ],
      },
    ],
    takeaway:
      'Fixed-count sums from a three-element set $\\{u, v, w\\}$ reduce to a two-coin Frobenius problem by measuring downward from the maximum sum (or upward from the minimum), provided the sample count is large enough that the budget bound does not interfere with minimal representations.',
    pitfall:
      'Watch two common traps. First, counting the closed interval $[0, 100]$ or $[-20, 80]$ as $100$ integers instead of $101$ yields $94$ instead of $95$.\n\nSecond, subtracting the full Frobenius gap count $\\frac{(a-1)(b-1)}{2}$ requires $g(a, b)$ to lie inside the span, which fails for $2$ choices from $\\{-1, 0, 4\\}$ since $g(4, 5) = 11 > 10$.\n\nIt also requires the budget $a + b \\le N$ never to block a representable deficit. That fails for $3$ choices from $\\{-2, 0, 3\\}$, where deficit $12 = 4 \\cdot 3$ needs $a + b = 4 > 3$.',
    relations: [
      { kind: 'requires', target: '1/thm-1.12' },
      { kind: 'requires', target: '1/thm-1.13' },
    ],
  },
  {
    id: 'l2.11',
    chapter: 1,
    badge: 'L2.11',
    title: 'Unit Fraction Diophantine Equation (Titu 104 / UK 1998)',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'Titu 104 Intro #15 / UK 1998',
    page: 48,
    statement:
      'Let $x, y, z$ be positive integers such that $\\frac{1}{x} - \\frac{1}{y} = \\frac{1}{z}$, and let $h = \\gcd(x, y, z)$. Prove that $hxyz$ and $h(y - x)$ are both perfect squares.',
    hint:
      'Factor out $h = \\gcd(x, y, z)$ so the reduced triple $(X, Y, Z)$ is mutually coprime, then clear fractions to get $Z(Y - X) = XY$. Pull out $d = \\gcd(X, Y)$ and look for coprime pairs forced to match.',
    keyIdea:
      'Because $\\frac{1}{x} - \\frac{1}{y} = \\frac{1}{z}$ is homogeneous, dividing out $h = \\gcd(x, y, z)$ reduces the problem to showing that $Y - X$ and $XYZ$ are squares when $\\gcd(X, Y, Z) = 1$.\n\nFactoring out $d = \\gcd(X, Y)$ then yields a product equation between coprime pairs, where Euclid’s Lemma forces exact equality.',
    steps: [
      {
        label: '1. Normalizing by h = gcd(x, y, z)',
        whyMove: 'First divide out the triple GCD $h$: notice $h(y - x) = h^2(Y - X)$ and $hxyz = h^4 XYZ$, so $h$ automatically forms even powers and drops right out of the squareness problem.',
        lines: [
          {
            math: 'x = hX,\\; y = hY,\\; z = hZ \\qquad (\\gcd(X, Y, Z) = 1)',
            reason: 'Dividing by $h = \\gcd(x, y, z)$ leaves mutually coprime positive integers $(X, Y, Z)$.',
          },
          {
            math: '\\frac{1}{X} - \\frac{1}{Y} = \\frac{1}{Z} \\iff Z(Y - X) = XY \\qquad (Y > X > 0)',
            reason: 'Multiply through by $hXYZ > 0$; since $1/Z > 0$, we have $1/X > 1/Y$, so $Y > X$.',
            highlight: true,
          },
        ],
        math: [
          'x = hX,\\; y = hY,\\; z = hZ \\quad (\\gcd(X, Y, Z) = 1)',
          '\\frac{1}{X} - \\frac{1}{Y} = \\frac{1}{Z} \\iff Z(Y - X) = XY',
        ],
        note: 'Remember that $(X, Y, Z)$ is only mutually coprime (not necessarily pairwise coprime, as in $(6, 10, 15)$), so we still need to pull out $d = \\gcd(X, Y)$ next.',
        tag: 'uk98-norm',
        chips: [{ text: '$Z(Y - X) = XY$', tone: 'blue', tag: 'uk98-norm' }],
      },
      {
        label: '2. Factoring out d = gcd(X, Y)',
        whyMove: 'Set $X\' = X/d,\\; Y\' = Y/d$ with $\\gcd(X\', Y\') = 1$ to cancel one copy of $d$ and split $Z(Y\' - X\') = d\\,X\' Y\'$ into two coprime pairs.',
        lines: [
          {
            math: 'd := \\gcd(X, Y), \\qquad X\' = \\frac{X}{d},\\; Y\' = \\frac{Y}{d} \\quad (\\gcd(X\', Y\') = 1,\\; Y\' > X\')',
            reason: 'Normalize $(X, Y)$ via Thm 1.8(b).',
          },
          {
            math: 'Z \\cdot d(Y\' - X\') = d^2 X\' Y\' \\xrightarrow{\\div d} Z(Y\' - X\') = d\\,X\' Y\'',
            reason: 'Cancel $d > 0$ from both sides.',
            highlight: true,
          },
          {
            math: '\\gcd(d, Z) = \\gcd(\\gcd(X, Y),\\; Z) = \\gcd(X, Y, Z) = 1',
            reason: 'Associativity of GCD (L1.4(b)) proves $d$ and $Z$ are coprime.',
          },
          {
            math: '\\gcd(Y\' - X\', X\') = \\gcd(Y\', X\') = 1,\\; \\gcd(Y\' - X\', Y\') = \\gcd(X\', Y\') = 1 \\implies \\gcd(Y\' - X\',\\; X\' Y\') = 1',
            reason: 'Lem 1.9 + Lem 1.16(a) prove $Y\' - X\'$ and $X\' Y\'$ are coprime.',
          },
        ],
        math: [
          'd = \\gcd(X, Y), \\quad X\' = \\frac{X}{d},\\; Y\' = \\frac{Y}{d} \\quad (\\gcd(X\', Y\') = 1)',
          'Z d(Y\' - X\') = d^2 X\' Y\' \\iff Z(Y\' - X\') = d\\, X\' Y\'',
          '\\gcd(d, Z) = 1 \\quad \\text{and} \\quad \\gcd(Y\' - X\',\\; X\' Y\') = 1',
        ],
        note: 'Now every factor on the left of $Z(Y\' - X\') = d\\,X\' Y\'$ is coprime to one partner on the right, ready for Euclid’s Lemma.',
        isKeyManipulation: true,
        tag: 'uk98-cop',
        chips: [{ text: '$\\gcd(d, Z) = 1$', tone: 'gold', tag: 'uk98-cop' }],
      },
      {
        label: '3. Coprime equality forces both squares',
        whyMove: 'In $Z(Y\' - X\') = d\\,X\' Y\'$, use Euclid’s Lemma in both directions to prove $Z \\mid X\' Y\'$ and $X\' Y\' \\mid Z$, forcing $Z = X\' Y\'$ and $d = Y\' - X\'$ with zero prime factorization.',
        lines: [
          {
            math: 'Z \\mid d\\,X\' Y\' \\;\\land\\; \\gcd(Z, d) = 1 \\xrightarrow{\\text{Thm 1.8(d)}} Z \\mid X\' Y\'',
            reason: 'Euclid’s Lemma drops $d$.',
          },
          {
            math: 'X\' Y\' \\mid Z(Y\' - X\') \\;\\land\\; \\gcd(X\' Y\', Y\' - X\') = 1 \\xrightarrow{\\text{Thm 1.8(d)}} X\' Y\' \\mid Z',
            reason: 'Euclid’s Lemma drops $(Y\' - X\')$.',
          },
          {
            math: 'Z > 0,\\; X\' Y\' > 0 \\xrightarrow{\\text{Thm 1.5(e)}} Z = X\' Y\' \\quad \\text{and} \\quad d = Y\' - X\'',
            reason: 'Substituting $Z = X\' Y\'$ back into $Z(Y\' - X\') = d\\,X\' Y\'$ immediately cancels $X\' Y\'$ and leaves $d = Y\' - X\'$.',
            highlight: true,
          },
          {
            math: 'h(y - x) = h^2 d(Y\' - X\') = (hd)^2, \\qquad hxyz = h^4 (d X\')(d Y\')(X\' Y\') = (h^2 d X\' Y\')^2 = (hdz)^2',
            reason: 'Check on $(6, 10, 15)$ ($h = 1, d = 2, X\' = 3, Y\' = 5$): $1(10 - 6) = 4 = 2^2$, $1 \\cdot 6 \\cdot 10 \\cdot 15 = 900 = 30^2$.',
            highlight: true,
          },
        ],
        math: [
          'Z(Y\' - X\') = d\\, X\' Y\' \\implies Z = X\' Y\' \\;\\text{ and }\\; d = Y\' - X\'',
          'h(y - x) = h^2 d(Y\' - X\') = (hd)^2, \\qquad hxyz = h^4 (d X\')(d Y\')(X\' Y\') = (h^2 d X\' Y\')^2 = (h z d)^2',
        ],
        note: 'Pure Chapter 1 Euclid’s Lemma pins $Z = X\' Y\'$ and $d = Y\' - X\'$, proving both $h(y - x) = (hd)^2$ and $hxyz = (hdz)^2$ are perfect squares.',
        isKeyManipulation: true,
        tag: 'uk98-sq',
        chips: [{ text: '$h(y-x)=(hd)^2,\\; hxyz=(hzd)^2$', tone: 'green', tag: 'uk98-sq' }],
      },
    ],
    altSolutions: [
      {
        title: "Alt: Simon's factoring (y - x)(z - x) = x²",
        summary: 'Rewrite $\\frac{1}{y} + \\frac{1}{z} = \\frac{1}{x}$ as $(y - x)(z - x) = x^2$ and divide through by $h^2$.',
        steps: [
          {
            label: '1. Coprime square split',
            lines: [
              {
                math: '\\frac{1}{y} + \\frac{1}{z} = \\frac{1}{x} \\iff x(y + z) = yz \\iff (y - x)(z - x) = x^2',
                reason: 'Add $x^2$ to both sides of $yz - xy - xz = 0$ to factor.',
              },
              {
                math: '(Y - X)(Z - X) = X^2, \\qquad g := \\gcd(Y - X,\\; Z - X) \\implies g^2 \\mid X^2 \\implies g \\mid X, Y, Z \\implies g = 1',
                reason: 'Since $g^2 \\mid X^2$ forces $g \\mid X$ (by dividing by $\\gcd(g, X)$), $g$ divides $X, Y, Z$, so $g = 1$.',
                highlight: true,
              },
              {
                math: 'Y - X = d^2,\\; Z - X = e^2,\\; X = de \\implies h(y - x) = (hd)^2,\\; hxyz = \\bigl(h^2 de(d + e)\\bigr)^2',
                reason: 'Coprime positive factors whose product is a square must each be squares (formalized in Ch. 2, Thm 2.7).',
              },
            ],
            math: [
              '\\frac{1}{y} + \\frac{1}{z} = \\frac{1}{x} \\iff (y - x)(z - x) = x^2',
              '(Y - X)(Z - X) = X^2,\\; \\gcd(Y - X, Z - X) = 1 \\implies Y - X = d^2,\\; Z - X = e^2,\\; X = de',
            ],
            note: 'Rewriting the equation as $(Y - X)(Z - X) = X^2$ with coprime positive factors immediately gives $Y - X = d^2, Z - X = e^2, X = de$, confirming both squares.',
            isKeyManipulation: true,
          },
        ],
      },
    ],
    takeaway:
      'When positive integers satisfy $AB = CD$ with $\\gcd(A, C) = 1$ and $\\gcd(B, D) = 1$, Euclid’s Lemma forces $A = D$ and $B = C$ directly, without passing to prime factorizations.',
    pitfall:
      'Dividing out $h = \\gcd(x, y, z)$ makes $(X, Y, Z)$ mutually coprime, not pairwise coprime. Even on $(6, 10, 15)$, where $\\frac{1}{6} - \\frac{1}{10} = \\frac{1}{15}$ and $h = 1$, we still have $\\gcd(X, Y) = 2$, $\\gcd(Y, Z) = 5$, and $\\gcd(X, Z) = 3$.\n\nAssuming $\\gcd(X, Y) = 1$ fails right away, so you must factor out $d = \\gcd(X, Y)$ separately.',
    relations: [
      { kind: 'requires', target: '1/thm-1.8' },
      { kind: 'requires', target: '1/lem-1.16' },
    ],
  },
  {
    id: 'l2.13',
    chapter: 1,
    badge: 'L2.13',
    title: 'Factorial Coprimality & Linear Irreducibility (Titu 104)',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'Titu 104 Intro #38(1) & #4(2)',
    priority: 'essential',
    page: 50,
    statement:
      '(a) Prove that $\\gcd(n! + 1,\\; (n+1)! + 1) = 1$ for every positive integer $n$. (b) Prove that the fraction $\\frac{12n + 1}{30n + 2}$ is irreducible for every integer $n$ (IMO 1959 Problem 1).',
    hint:
      'In each part, eliminate the fastest-growing term by subtracting a carefully chosen multiple of the smaller argument using Lemma 1.9. A single subtraction leaves a constant remainder in each case.',
    keyIdea:
      'Both parts ask for the $\\gcd$ of two expressions whose dominant terms are related by a simple multiple: $(n + 1)! = (n + 1)\\cdot n!$ in (a), and $\\operatorname{lcm}(12, 30) = 60$ in (b). Eliminating the leading term by Lemma 1.9 leaves a small remainder in each case.',
    steps: [
      {
        label: '1. Eliminating (n+1)! to expose n in part (a)',
        whyMove: 'Since $(n + 1)! = (n + 1) \\cdot n!$, multiply $(n! + 1)$ by $(n + 1)$ and subtract it from $(n + 1)! + 1$ so the huge factorial vanishes completely.',
        lines: [
          {
            math: '\\bigl((n + 1)! + 1\\bigr) - (n + 1)(n! + 1) = (n + 1)! + 1 - (n + 1)! - n - 1 = -n',
            reason: 'Both $(n + 1)!$ and $1$ cancel out, leaving just $-n$.',
          },
          {
            math: '\\gcd\\bigl(n! + 1,\\; (n + 1)! + 1\\bigr) = \\gcd(n! + 1,\\; -n) = \\gcd(n! + 1,\\; n)',
            reason: 'Apply Lem 1.9 and sign invariance (Def 1.6).',
            highlight: true,
          },
        ],
        math: [
          '(n+1)! + 1 - (n+1)(n! + 1) = (n+1)! + 1 - (n+1)! - (n+1) = -n',
          '\\gcd(n! + 1,\\; (n+1)! + 1) = \\gcd(n! + 1,\\; n)',
        ],
        note: 'One Euclidean subtraction eliminates $(n + 1)!$ and reduces the pair cleanly to $\\gcd(n! + 1, n)$.',
        isKeyManipulation: true,
        tag: 'fac-a',
        chips: [{ text: '$\\gcd(n!+1,\\, n)$', tone: 'blue', tag: 'fac-a' }],
      },
      {
        label: '2. Reducing the remainder using n | n! in part (a)',
        lines: [
          {
            math: 'n \\ge 1 \\implies n! = n \\cdot (n - 1)! \\implies n \\mid n!',
            reason: 'Every positive integer $n$ is the final factor inside $n!$.',
          },
          {
            math: '\\gcd(n! + 1,\\; n) = \\gcd\\bigl((n! + 1) - n!,\\; n\\bigr) = \\gcd(1, n) = 1',
            reason: 'Subtract the multiple $n!$ of $n$ via Lem 1.9 to reach $\\gcd(1, n) = 1$.',
            highlight: true,
          },
        ],
        math: ['n \\mid n! \\implies \\gcd(n! + 1,\\; n) = \\gcd((n! + 1) - n!,\\; n) = \\gcd(1, n) = 1'],
        note: 'Dropping $n!$ via Lemma 1.9 finishes part (a) in one line, proving $\\gcd(n! + 1, (n + 1)! + 1) = 1$ for every $n \\ge 1$.',
        tag: 'fac-done',
        chips: [{ text: '$\\gcd(1, n) = 1$', tone: 'gold', tag: 'fac-done' }],
      },
      {
        label: '3. Linear combination for IMO 1959 P1 in part (b)',
        whyMove: 'Match the $n$-coefficients $12$ and $30$ at their $\\operatorname{lcm}(12, 30) = 60$: multiply $12n + 1$ by $5$ and $30n + 2$ by $2$, then subtract.',
        lines: [
          {
            math: '5(12n + 1) - 2(30n + 2) = (60n + 5) - (60n + 4) = 1',
            reason: 'Exhibits $1$ as an integer linear combination of $12n + 1$ and $30n + 2$.',
            highlight: true,
          },
          {
            math: '\\gcd(12n + 1,\\; 30n + 2) = 1, \\qquad 30n + 2 \\neq 0 \\; (\\text{since } 30 \\nmid 2)',
            reason: 'By Thm 1.8(a), the numerator and nonzero denominator are coprime for every $n \\in \\mathbb{Z}$.',
          },
        ],
        math: ['5(12n + 1) - 2(30n + 2) = (60n + 5) - (60n + 4) = 1', '\\therefore\\; \\gcd(12n + 1,\\; 30n + 2) = 1'],
        note: 'Because $5(12n + 1) - 2(30n + 2) = 1$ and $30n + 2 \\neq 0$ for all $n \\in \\mathbb{Z}$, the fraction $(12n + 1)/(30n + 2)$ is always defined and irreducible.',
        isKeyManipulation: true,
        tag: 'fac-b',
        chips: [{ text: '$5(12n+1) - 2(30n+2) = 1$', tone: 'green', tag: 'fac-b' }],
      },
    ],
    takeaway:
      'When two expressions share a common dominant term, subtract an explicit multiple to eliminate it; the surviving remainder often reduces to $1$ or a divisor of a simpler term.',
    pitfall:
      'In part (a), subtracting $n! + 1$ directly from $(n + 1)! + 1$ leaves $n \\cdot n!$ without canceling the factorial. Scaling $n! + 1$ by $n + 1$ removes $(n + 1)!$ in one step and leaves $-n$.\n\nIn part (b), also verify that the denominator $30n + 2$ never vanishes for $n \\in \\mathbb{Z}$, since $30 \\nmid 2$.',
    relations: [
      { kind: 'requires', target: '1/thm-1.8' },
      { kind: 'requires', target: '1/lem-1.9' },
    ],
  },

  // ---------- 5 LEVEL 3 ADVANCED OLYMPIAD PROBLEMS (L3.1 – L3.5) ----------
  {
    id: 'l3.1',
    chapter: 1,
    badge: 'L3.1',
    title: 'LCM Bound for Shifted Pairs (St. Petersburg 2001)',
    kind: 'L3',
    stage: 'L3',
    mode: 'algebraic',
    source: 'Titu 104 Adv #10 / St. Petersburg 2001',
    priority: 'essential',
    page: 51,
    statement:
      'Let $m > n > 0$ be positive integers. Prove that $\\operatorname{lcm}(m, n) + \\operatorname{lcm}(m + 1, n + 1) > \\frac{2mn}{\\sqrt{m - n}}$.',
    hint:
      'Write $\\operatorname{lcm}(m, n) = mn/d_1$ and $\\operatorname{lcm}(m+1, n+1) = (m+1)(n+1)/d_2$, where $d_1, d_2$ are the respective GCDs. Ask what both $d_1$ and $d_2$ divide, whether $\\gcd(d_1, d_2) = 1$, and how AM-GM enters.',
    keyIdea:
      'The right-hand side $\\frac{2mn}{\\sqrt{m - n}}$ has the shape of an AM–GM lower bound on $\\frac{mn}{d_1} + \\frac{mn}{d_2}$ with $d_1 d_2 \\le m - n$. Rewriting $\\operatorname{lcm}$ via $d_1 = \\gcd(m, n)$ and $d_2 = \\gcd(m + 1, n + 1)$ immediately suggests checking whether $d_1$ and $d_2$ are coprime divisors of $m - n$.',
    steps: [
      {
        label: '1. Showing d₁ and d₂ are coprime divisors of m - n',
        whyMove: 'To bound $\\operatorname{lcm}(m, n) = mn/d_1$ and $\\operatorname{lcm}(m + 1, n + 1) = (m + 1)(n + 1)/d_2$ from below, we need an upper bound on the denominators $d_1$ and $d_2$. Notice that shifting both inputs by $+1$ leaves the difference $m - n$ invariant.',
        lines: [
          {
            math: 'd_1 := \\gcd(m, n) \\implies d_1 \\mid m,\\; d_1 \\mid n \\xrightarrow{\\text{Thm 1.5(g)}} d_1 \\mid (m - n)',
            reason: 'Any common divisor of $m$ and $n$ divides their difference.',
          },
          {
            math: 'd_2 := \\gcd(m + 1, n + 1) \\implies d_2 \\mid (m + 1),\\; d_2 \\mid (n + 1) \\xrightarrow{\\text{Thm 1.5(g)}} d_2 \\mid \\bigl((m + 1) - (n + 1)\\bigr) = m - n',
            reason: 'Both GCDs divide the exact same positive integer $m - n$.',
          },
          {
            math: 'g \\mid d_1,\\; g \\mid d_2 \\implies g \\mid m,\\; g \\mid (m + 1) \\implies g \\mid \\bigl((m + 1) - m\\bigr) = 1 \\implies \\gcd(d_1, d_2) = 1',
            reason: 'Consecutive integers $m$ and $m + 1$ are coprime, so $d_1$ and $d_2$ share no factor $> 1$.',
            highlight: true,
          },
        ],
        math: [
          'd_1 = \\gcd(m, n) \\mid (m - n), \\qquad d_2 = \\gcd(m+1, n+1) \\mid \\big((m+1)-(n+1)\\big) = m - n',
          '\\gcd(d_1, d_2) \\mid \\gcd(m, m+1) = 1 \\implies \\gcd(d_1, d_2) = 1',
        ],
        note: 'Both $d_1$ and $d_2$ divide the invariant difference $m - n$, and because $d_1 \\mid m$ while $d_2 \\mid (m + 1)$, they are forced to be coprime.',
        isKeyManipulation: true,
        tag: 'stp-cop',
        chips: [{ text: '$\\gcd(d_1, d_2) = 1$', tone: 'blue', tag: 'stp-cop' }],
      },
      {
        label: '2. Product divisibility gives d₁ d₂ ≤ m - n',
        whyMove: 'Two coprime divisors of the same positive integer $m - n$ multiply to divide $m - n$, turning divisibility into the sharp size bound $d_1 d_2 \\le m - n$.',
        lines: [
          {
            math: 'd_1 \\mid (m - n), \\quad d_2 \\mid (m - n), \\quad \\gcd(d_1, d_2) = 1 \\xrightarrow{\\text{Thm 1.8(c)}} d_1 d_2 \\mid (m - n)',
            reason: 'Coprime divisors upgrade to product divisibility.',
          },
          {
            math: 'm > n \\implies m - n > 0 \\xrightarrow{\\text{Thm 1.5(f)}} d_1 d_2 \\le m - n',
            reason: 'Every positive divisor of a positive integer is at most that integer.',
            highlight: true,
          },
        ],
        math: ['d_1 \\mid (m - n),\\; d_2 \\mid (m - n),\\; \\gcd(d_1, d_2) = 1 \\xrightarrow{\\text{Thm 1.8(c)}} d_1 d_2 \\mid (m - n) \\implies d_1 d_2 \\le m - n'],
        note: 'Theorem 1.8(c) combines the two coprime divisors into $d_1 d_2 \\mid (m - n)$, and positivity $m - n > 0$ turns divisibility into the upper bound $d_1 d_2 \\le m - n$.',
        isKeyManipulation: true,
        tag: 'stp-prod',
        chips: [{ text: '$d_1 d_2 \\le m - n$', tone: 'gold', tag: 'stp-prod' }],
      },
      {
        label: '3. Finishing with AM–GM',
        whyMove: 'Convert both $\\operatorname{lcm}$ terms to fractions via Theorem 1.11(b), drop $(m + 1)(n + 1)$ strictly to $mn$, and apply AM–GM to pair $d_1$ and $d_2$ into $d_1 d_2$.',
        lines: [
          {
            math: '\\operatorname{lcm}(m, n) + \\operatorname{lcm}(m + 1, n + 1) = \\frac{mn}{d_1} + \\frac{(m + 1)(n + 1)}{d_2}',
            reason: 'Apply $\\operatorname{lcm}(a, b) = ab / \\gcd(a, b)$ (Thm 1.11(b)).',
          },
          {
            math: '\\frac{mn}{d_1} + \\frac{(m + 1)(n + 1)}{d_2} > \\frac{mn}{d_1} + \\frac{mn}{d_2}',
            reason: 'Since $m, n, d_2 > 0$ and $(m + 1)(n + 1) = mn + m + n + 1 > mn$, this step is strictly $>$.',
            highlight: true,
          },
          {
            math: '\\frac{mn}{d_1} + \\frac{mn}{d_2} \\stackrel{\\text{AM–GM}}{\\ge} 2\\sqrt{\\frac{mn}{d_1} \\cdot \\frac{mn}{d_2}} = \\frac{2mn}{\\sqrt{d_1 d_2}} \\ge \\frac{2mn}{\\sqrt{m - n}}',
            reason: 'Use $d_1 d_2 \\le m - n$ in the denominator to obtain the target lower bound.',
            highlight: true,
          },
        ],
        math: [
          '\\operatorname{lcm}(m, n) + \\operatorname{lcm}(m+1, n+1) = \\frac{mn}{d_1} + \\frac{(m+1)(n+1)}{d_2} > \\frac{mn}{d_1} + \\frac{mn}{d_2}',
          '\\stackrel{\\text{AM–GM}}{\\ge} 2\\sqrt{\\frac{m^2 n^2}{d_1 d_2}} = \\frac{2mn}{\\sqrt{d_1 d_2}} \\ge \\frac{2mn}{\\sqrt{m - n}}',
        ],
        note: 'Replacing $(m + 1)(n + 1)$ by the strictly smaller product $mn$ yields the strict sign $>$, and AM–GM plus $d_1 d_2 \\le m - n$ completes the proof.',
        tag: 'stp-amgm',
        chips: [{ text: '$> \\frac{2mn}{\\sqrt{d_1 d_2}} \\ge \\frac{2mn}{\\sqrt{m-n}}$', tone: 'green', tag: 'stp-amgm' }],
      },
    ],
    takeaway:
      'In inequalities involving sums of $\\operatorname{lcm}$s of shifted pairs, rewrite each term as $ab/d_i$, verify that the $d_i$ are pairwise coprime divisors of $m - n$, and use $\\prod d_i \\le m - n$ together with AM–GM.',
    pitfall:
      'Two hypotheses are essential before writing $d_1 d_2 \\le m - n$. First, $d_1 \\mid (m - n)$ and $d_2 \\mid (m - n)$ alone do not give $d_1 d_2 \\mid (m - n)$ until you prove $\\gcd(d_1, d_2) = 1$ from $\\gcd(m, m + 1) = 1$.\n\nSecond, the size bound $d_1 d_2 \\le m - n$ needs $m - n > 0$ from $m > n$. Notice also that lowering $(m + 1)(n + 1)$ to $mn$ is what makes the final inequality strict ($>$ rather than $\\ge$).',
    relations: [
      { kind: 'requires', target: '1/thm-1.5' },
      { kind: 'requires', target: '1/thm-1.8' },
      { kind: 'requires', target: '1/thm-1.11' },
    ],
  },
  {
    id: 'l3.2',
    chapter: 1,
    badge: 'L3.2',
    title: 'Prime-Free Pairwise Coprime Sequences (Sylvester & Fermat)',
    kind: 'L3',
    stage: 'L3',
    mode: 'algebraic',
    source: 'Polya / Sylvester / Titu 104',
    page: 52,
    statement:
      'Without invoking the infinitude of primes or unique prime factorization, prove that: (a) **Sylvester’s sequence** $s_1 = 2,\\; s_{k+1} = s_1 s_2 \\cdots s_k + 1$ ($k \\ge 1$) is pairwise coprime; (b) **Fermat’s sequence** $F_n = 2^{2^n} + 1$ ($n \\ge 0$) is pairwise coprime; and (c) any strong divisibility sequence $\\{u_m\\}$ with $\\gcd(u_m, u_n) = u_{\\gcd(m,n)}$ and $u_1 = 1$ admits an infinite pairwise coprime subsequence.',
    hint:
      'For (a) and (b), relate each term to the product of all earlier terms so Lemma 1.9 shrinks $\\gcd(a_n, a_i)$ to $\\gcd(1, a_i)$ or $\\gcd(2, a_i)$. In (c), feed one of those pairwise coprime sequences into the indices.',
    keyIdea:
      'To prove pairwise coprimality without primes, we want $\\gcd(a_n, a_i)$ to reduce by Lemma 1.9 to $\\gcd(r, a_i) = 1$ for a small constant $r$. Sylvester’s recurrence gives $r = 1$ by definition, and testing small Fermat numbers ($3, 5, 17, 257$) reveals $F_n = F_0 F_1 \\cdots F_{n-1} + 2$, giving $r = 2$ with every $F_i$ odd.',
    steps: [
      {
        label: '1. Sylvester recurrence via Euclidean reduction',
        whyMove: 'Any earlier term $s_i$ ($1 \\le i \\le k$) is an explicit factor inside the product $s_1 \\cdots s_k$, so Lemma 1.9 drops the entire product in one subtraction.',
        lines: [
          {
            math: 's_1 = 2,\\; s_2 = 3,\\; s_3 = 7,\\; s_4 = 43, \\qquad s_{k+1} = s_1 s_2 \\cdots s_k + 1',
            reason: 'Check small terms: $2 + 1 = 3$, $2 \\cdot 3 + 1 = 7$, $2 \\cdot 3 \\cdot 7 + 1 = 43$.',
          },
          {
            math: '1 \\le i \\le k \\implies s_i \\mid (s_1 s_2 \\cdots s_k)',
            reason: 'Because $s_i$ appears explicitly in the product, $s_1 s_2 \\cdots s_k$ is an integer multiple of $s_i$.',
          },
          {
            math: '\\gcd(s_{k+1},\\; s_i) = \\gcd(s_1 s_2 \\cdots s_k + 1,\\; s_i) \\stackrel{\\text{Lem 1.9}}{=} \\gcd(1,\\; s_i) = 1',
            reason: 'Subtracting that multiple of $s_i$ leaves $\\gcd(1, s_i) = 1$ for every $1 \\le i \\le k$, with zero mention of primes.',
            highlight: true,
          },
        ],
        math: [
          's_1 = 2, \\quad s_2 = 3, \\quad s_3 = 7, \\quad s_4 = 43, \\quad s_{k+1} = s_1 s_2 \\cdots s_k + 1 = s_k^2 - s_k + 1',
          '1 \\le i \\le k \\implies \\gcd(s_{k+1}, s_i) = \\gcd(s_1\\cdots s_k + 1,\\; s_i) = \\gcd(1, s_i) = 1',
        ],
        note: 'Because $s_i$ divides $s_1 \\cdots s_k$ for every $1 \\le i \\le k$, Lemma 1.9 shrinks $\\gcd(s_{k+1}, s_i)$ to $\\gcd(1, s_i) = 1$, proving pairwise coprimality directly.',
        isKeyManipulation: true,
        tag: 'syl-euclid',
        chips: [{ text: '$\\gcd(s_{k+1}, s_i) = \\gcd(1, s_i) = 1$', tone: 'blue', tag: 'syl-euclid' }],
      },
      {
        label: '2. Goldbach product identity for Fermat numbers',
        whyMove: 'Multiply $F_0 F_1 \\cdots F_{n-1}$ by the harmless factor $2 - 1 = 1$ to trigger a difference-of-squares chain reaction all the way to $F_n - 2$.',
        lines: [
          {
            math: 'F_0 F_1 \\cdots F_{n-1} = (2 - 1)(2 + 1)(2^2 + 1)(2^4 + 1)\\cdots(2^{2^{n-1}} + 1)',
            reason: 'Insert $(2 - 1) = 1$ at the front (check $n = 1$: $F_0 = 3 = 2^2 - 1 = F_1 - 2$).',
          },
          {
            math: '(2 - 1)(2 + 1) = 2^2 - 1,\\quad (2^2 - 1)(2^2 + 1) = 2^4 - 1,\\; \\dots \\implies F_0 F_1 \\cdots F_{n-1} = 2^{2^n} - 1 = F_n - 2',
            reason: 'Induction step: $(2^{2^k} - 1)(2^{2^k} + 1) = 2^{2^{k+1}} - 1$, giving $F_n = F_0 F_1 \\cdots F_{n-1} + 2$.',
            highlight: true,
          },
          {
            math: '0 \\le i < n \\implies \\gcd(F_n,\\; F_i) = \\gcd(F_0\\cdots F_{n-1} + 2,\\; F_i) \\stackrel{\\text{Lem 1.9}}{=} \\gcd(2,\\; F_i) = 1',
            reason: 'Since $2^i \\ge 1$, $2 \\mid 2^{2^i}$, so every $F_i = 2^{2^i} + 1$ is odd and coprime to $2$.',
            highlight: true,
          },
        ],
        math: [
          'F_0 F_1 \\cdots F_{n-1} = (2 - 1)(2 + 1)(2^2 + 1)\\cdots(2^{2^{n-1}} + 1) = 2^{2^n} - 1 = F_n - 2',
          '0 \\le i < n \\implies \\gcd(F_n, F_i) = \\gcd(F_0\\cdots F_{n-1} + 2,\\; F_i) = \\gcd(2, F_i) = 1',
        ],
        note: 'Inserting $(2 - 1) = 1$ telescopes $F_0 \\cdots F_{n-1}$ to $F_n - 2$ by induction. Lemma 1.9 then yields $\\gcd(F_n, F_i) = \\gcd(2, F_i) = 1$ because every Fermat number $F_i$ is odd.',
        isKeyManipulation: true,
        tag: 'fermat-goldbach',
        chips: [{ text: '$F_n = F_0\\cdots F_{n-1} + 2$', tone: 'gold', tag: 'fermat-goldbach' }],
      },
      {
        label: '3. Transferring to any strong divisibility sequence',
        whyMove: 'Now that we already own an infinite pairwise coprime sequence $\\{s_k\\}$, plug its terms into the indices of $\\{u_m\\}$ so the strong divisibility law copies pairwise coprimality across.',
        lines: [
          {
            math: '\\forall\\, i < j:\\; \\gcd(s_i, s_j) = 1 \\implies \\gcd(u_{s_i},\\; u_{s_j}) = u_{\\gcd(s_i, s_j)} = u_1 = 1',
            reason: 'Works immediately for Mersenne numbers $2^m - 1$ (Lem 1.17) and Fibonacci numbers $F_m$ (Lem 1.18).',
            highlight: true,
          },
        ],
        math: [
          '\\gcd(u_{s_i}, u_{s_j}) = u_{\\gcd(s_i, s_j)} = u_1 = 1 \\qquad (\\forall\\, i < j)',
        ],
        note: 'Indexing any strong divisibility sequence by Sylvester’s terms (or Fermat’s terms) produces an infinite pairwise coprime subsequence using purely Chapter 1 tools.',
        tag: 'sds-transfer',
        chips: [{ text: 'Coprime indices $\\implies$ coprime values', tone: 'green', tag: 'sds-transfer' }],
      },
    ],
    takeaway:
      'To build an infinite pairwise coprime sequence directly without primes, arrange for $a_{k+1} = a_1 \\cdots a_k + 1$ (or $a_1 \\cdots a_k + 2$ with every term odd); substituting those terms as indices transfers pairwise coprimality to any strong divisibility sequence.',
    pitfall:
      'In Goldbach’s proof for Fermat numbers, do not stop at $\\gcd(F_n, F_i) = \\gcd(2, F_i)$ without noting that every $F_i = 2^{2^i} + 1$ is odd; if the terms were even, the $\\gcd$ would be $2$ rather than $1$.',
    relations: [
      { kind: 'requires', target: '1/thm-1.8' },
      { kind: 'requires', target: '1/lem-1.17' },
      { kind: 'requires', target: '1/lem-1.18' },
      { kind: 'motivates', target: '3/l3.2' },
    ],
  },
  {
    id: 'l3.3',
    chapter: 1,
    badge: 'L3.3',
    title: 'Divisibility of Products by Squared Differences (USAMO 1998)',
    kind: 'L3',
    stage: 'L3',
    mode: 'algebraic',
    source: 'Titu 104 Adv #28 / USAMO 1998',
    priority: 'essential',
    page: 53,
    bookFigure: 'Fig 1.11 · Shift-and-Adjoin-0 Inductive Ladder',
    statement:
      'Prove that for every integer $n \\ge 2$, there exists a set $S$ of $n$ positive integers such that $(a - b)^2 \\mid ab$ for all distinct $a, b \\in S$.',
    hint:
      'Try induction on $n$ by allowing $0$ temporarily, since $(a - 0)^2 \\mid a \\cdot 0$ holds automatically. Ask how shifting every element up by a single huge common multiple $L$ preserves all pairwise differences and divisibilities.',
    keyIdea:
      'Adding a constant $L$ to every element preserves all pairwise differences $a - b$, and choosing $L$ divisible by every $(a - b)^2$ also preserves the divisibility $(a - b)^2 \\mid ab$.\n\nThat shift leaves room to insert $0$ at the bottom, because $(a - 0)^2 \\mid a \\cdot 0$ holds for every nonzero integer $a$, growing the set by one element at each inductive step.',
    steps: [
      {
        label: '1. Strengthening the induction to include 0',
        whyMove: 'Adding a new positive integer to an existing set is hard because it must satisfy $(a - b)^2 \\mid ab$ against every old element at once. Adding $0$ is completely free because $(a - 0)^2 = a^2$ divides $a \\cdot 0 = 0$ for every nonzero $a$.',
        lines: [
          {
            math: '\\exists\\, T_k \\subset \\mathbb{Z}_{\\ge 0} \\text{ with } |T_k| = k,\\; 0 \\in T_k,\\; \\text{and } (a - b)^2 \\mid ab \\; (\\forall\\, a \\neq b \\in T_k)',
            reason: 'Strengthen the inductive claim so we build a set of size $k$ containing $0$, then discard $0$ at $k = n + 1$.',
          },
          {
            math: '\\text{Base } k = 2:\\; T_2 = \\{0, 1\\}, \\qquad (1 - 0)^2 = 1 \\mid 0 \\cdot 1 = 0',
            reason: 'Two distinct elements in $\\mathbb{Z}_{\\ge 0}$, with $0 \\in T_2$ and the single pair verified.',
            highlight: true,
          },
        ],
        math: [
          '\\text{Construct } T_k \\subset \\mathbb{Z}_{\\ge 0} \\text{ with } |T_k| = k,\\; 0 \\in T_k,\\; (a - b)^2 \\mid ab \\; (a \\neq b)',
          '\\text{Base } k = 2: \\quad T_2 = \\{0, 1\\} \\quad ((1-0)^2 = 1 \\mid 0)',
        ],
        note: 'Strengthening the induction to keep $0 \\in T_k \\subset \\mathbb{Z}_{\\ge 0}$ lets us grow the set by one element at every step, build $T_{n+1}$, and simply discard $0$ at the very end.',
        isKeyManipulation: true,
        tag: 'usa-base',
        chips: [{ text: 'Adjoin $0$: $(a-0)^2 \\mid 0$', tone: 'blue', tag: 'usa-base' }],
      },
      {
        label: '2. Shifting by L and adjoining 0',
        whyMove: 'Slide every element of $T_k$ up by the same positive constant $L$ so every pairwise difference $a - b$ stays unchanged and $0$ becomes vacant again. Pick $L$ divisible by every $(a - b)^2$ so the product divisibility survives the shift.',
        lines: [
          {
            math: 'L := \\prod_{\\substack{a, b \\in T_k \\\\ a < b}} (a - b)^2 > 0',
            reason: 'Since all elements of $T_k$ are distinct, every $(a - b)^2 \\ge 1$, so $L$ is a positive common multiple of all $(a - b)^2$.',
          },
          {
            math: 'T_{k+1} := \\{0\\} \\cup \\{a + L : a \\in T_k\\}',
            reason: 'Every $a \\in T_k$ satisfies $a \\ge 0$, so $a + L \\ge L > 0$ (none equals $0$), and $a + L = b + L \\implies a = b$, giving $|T_{k+1}| = k + 1$.',
            highlight: true,
          },
        ],
        math: [
          'L = \\prod_{\\substack{a, b \\in T_k \\\\ a < b}} (a - b)^2 \\quad (\\text{or } \\operatorname{lcm}_{a < b} (a - b)^2)',
          'T_{k+1} = \\{0\\} \\cup \\{a + L : a \\in T_k\\}',
        ],
        note: 'Check on $T_2 = \\{0, 1\\}$: $L = 1$, giving $T_3 = \\{0, 1, 2\\}$; next $L = 1^2 \\cdot 2^2 \\cdot 1^2 = 4$, giving $T_4 = \\{0, 4, 5, 6\\}$ (check $(6 - 4)^2 = 4 \\mid 24$, $(5 - 4)^2 = 1 \\mid 20$, $(6 - 5)^2 = 1 \\mid 30$).',
        isKeyManipulation: true,
        tag: 'usa-shift',
        chips: [{ text: '$T_{k+1} = \\{0\\} \\cup (T_k + L)$', tone: 'gold', tag: 'usa-shift' }],
      },
      {
        label: '3. Verifying all pairs and dropping 0',
        whyMove: 'Verify the two kinds of pairs in $T_{k+1}$ using pure Chapter 1 linear-combination divisibility (Theorem 1.5(g)), then drop $0$ from $T_{n+1}$.',
        lines: [
          {
            math: '\\text{Pair } (0,\\; a + L): \\quad (a + L - 0)^2 = (a + L)^2 > 0 \\implies (a + L)^2 \\mid 0 \\cdot (a + L) = 0',
            reason: 'Every nonzero integer divides $0$.',
          },
          {
            math: '\\text{Pair } (a + L,\\; b + L): \\quad \\bigl((a + L) - (b + L)\\bigr)^2 = (a - b)^2',
            reason: 'Shifting both numbers by $L$ leaves their difference untouched.',
          },
          {
            math: '(a + L)(b + L) = ab + L(a + b + L)',
            reason: 'By induction $(a - b)^2 \\mid ab$, and by choice of $L$, $(a - b)^2 \\mid L$, so Thm 1.5(g) gives $(a - b)^2 \\mid (a + L)(b + L)$.',
            highlight: true,
          },
          {
            math: 'S := T_{n+1} \\setminus \\{0\\} \\implies |S| = n,\\quad S \\subset \\mathbb{Z}_{>0}',
            reason: 'Because $0 \\in T_{n+1}$ and all remaining elements are strictly positive, $S$ has size $n$ and satisfies $(a - b)^2 \\mid ab$ for all distinct $a, b \\in S$.',
            highlight: true,
          },
        ],
        math: [
          '\\text{Pair } (0, a + L): \\quad (a + L)^2 \\mid 0',
          '\\text{Pair } (a + L, b + L): \\quad (a - b)^2 \\mid ab \\;\\land\\; (a - b)^2 \\mid L \\implies (a - b)^2 \\mid \\bigl(ab + L(a + b + L)\\bigr)',
          '\\text{Finally take } S = T_{n+1} \\setminus \\{0\\} \\quad (|S| = n,\\; S \\subset \\mathbb{Z}_{>0})',
        ],
        note: 'Pure Chapter 1 divisibility (Thm 1.5(g)) verifies every pair in $T_{k+1}$ without needing modular notation, and discarding $0$ from $T_{n+1}$ leaves $n$ positive integers.',
        tag: 'usa-fin',
        chips: [{ text: '$S = T_{n+1} \\setminus \\{0\\}$', tone: 'green', tag: 'usa-fin' }],
      },
    ],
    takeaway:
      'Shifting a set by a large common multiple $L$ and adjoining $0$ is a standard inductive construction whenever the required condition depends on pairwise differences $a - b$ and holds automatically when one variable is $0$.',
    pitfall:
      'Do not stop the induction at $T_n$ before removing $0$: discarding $0$ leaves only $n - 1$ elements, so you must construct $T_{n+1}$ first.\n\nNote also why shifting by $L > 0$ works where scaling by $c$ fails. Scaling keeps $0$ pinned at $0$ and opens no new slot, whereas shifting moves every $a \\ge 0$ to $a + L > 0$, strictly positive because distinct elements ensure $L > 0$.',
    relations: [
      { kind: 'requires', target: '1/thm-1.2' },
      { kind: 'requires', target: '1/thm-1.5' },
    ],
  },
  {
    id: 'l3.4',
    chapter: 1,
    badge: 'L3.4',
    title: 'Non-Integrality of Harmonic Intervals (Titu 104 Adv #9)',
    kind: 'L3',
    stage: 'L3',
    mode: 'live',
    liveModuleId: 'harmonic-2adic',
    source: 'Titu 104 Adv #9',
    priority: 'essential',
    page: 54,
    bookFigure: 'Fig 1.12 · Unique Highest Power of 2 in [m, m+n]',
    statement:
      'Prove that for any positive integers $m, n$, the partial harmonic sum $H = \\frac{1}{m} + \\frac{1}{m+1} + \\dots + \\frac{1}{m+n}$ is never an integer.',
    hint:
      'Test small ranges like $\\frac{1}{3} + \\frac{1}{4} + \\frac{1}{5}$ and look at the largest power of $2$ dividing any denominator. Check whether two integers in $[m, m + n]$ can tie for that highest power of $2$.',
    keyIdea:
      'When adding fractions $1/j$ over consecutive integers, test a small interval like $1/3 + 1/4 + 1/5$. The unique denominator $4$ carries the highest power of $2$, so clearing all smaller powers of $2$ and all odd factors leaves a single half-integer term.\n\nThe core question is whether the maximal power of $2$ in $[m, m + n]$ is always attained uniquely.',
    steps: [
      {
        label: '1. Inspecting powers of 2 in [m, m+n]',
        whyMove: 'To prove a sum of fractions is not an integer, look for one special denominator that survives after we clear all other denominators. Pull out as many factors of $2$ as possible from each denominator $j$.',
        lines: [
          {
            math: '\\text{For each } j \\in [m, m + n],\\; \\text{let } v_2(j) \\text{ be the largest power of } 2 \\text{ dividing } j \\;\\bigl(j / 2^{v_2(j)} \\text{ is odd}\\bigr)',
            reason: 'By repeated halving (Strong Induction, Thm 1.2), every positive integer splits uniquely into $2^{v_2(j)}$ times an odd part.',
          },
          {
            math: '|[m, m + n]| = n + 1 \\ge 2; \\qquad k = \\max\\{v_2(j) : m \\le j \\le m + n\\} \\ge 1',
            reason: 'With $n \\ge 1$, the range holds $n + 1 \\ge 2$ consecutive terms, so at least one denominator is even and the peak valuation $k$ is at least $1$.',
            highlight: true,
          },
        ],
        math: [
          'H = \\sum_{j=m}^{m+n} \\frac{1}{j} \\quad (n \\ge 1 \\implies |[m, m+n]| = n + 1 \\ge 2)',
          'k = \\max\\{v_2(j) : m \\le j \\le m + n\\} \\ge 1',
        ],
        note: 'Defining $v_2(j)$ as the largest exponent with $2^{v_2(j)} \\mid j$, any interval $[m, m + n]$ with $n \\ge 1$ contains at least one even integer, so its maximum $k = \\max v_2(j)$ is at least $1$.',
        tag: 'int',
        chips: [{ text: '$k = \\max v_2(j) \\ge 1$', tone: 'blue', tag: 'int' }],
      },
      {
        label: '2. Uniqueness of the maximal power of 2',
        whyMove: 'If two denominators tied for the highest power $2^k$, their two halves could add up to an integer ($\\frac{1}{2} + \\frac{1}{2} = 1$). Prove no tie can happen because an even integer always sits strictly between two distinct odd integers.',
        lines: [
          {
            math: '\\text{Suppose } m \\le j_1 < j_2 \\le m + n \\text{ both satisfy } v_2(j_1) = v_2(j_2) = k',
            reason: 'Then the odd parts $j_1 / 2^k < j_2 / 2^k$ are distinct odd positive integers.',
          },
          {
            math: '\\frac{j_2}{2^k} \\ge \\frac{j_1}{2^k} + 2 \\implies j_1 < j_1 + 2^k < j_2',
            reason: 'Distinct odd integers differ by at least $2$, so $j_1 + 2^k = 2^k(j_1 / 2^k + 1)$ sits strictly inside $(j_1, j_2) \\subseteq [m, m + n]$.',
          },
          {
            math: '\\frac{j_1}{2^k} \\text{ odd} \\implies \\frac{j_1}{2^k} + 1 \\text{ even} \\implies 2^{k+1} \\mid (j_1 + 2^k) \\; (\\bot)',
            reason: 'Thus $v_2(j_1 + 2^k) \\ge k + 1$, contradicting the maximality of $k$.',
            highlight: true,
          },
        ],
        math: [
          '\\text{Suppose } j_1 < j_2 \\in [m, m+n] \\text{ both have } v_2(j_1) = v_2(j_2) = k:',
          '\\frac{j_2}{2^k} \\ge \\frac{j_1}{2^k} + 2 \\implies j_1 + 2^k = 2^k\\!\\left(\\frac{j_1}{2^k} + 1\\right) \\in (j_1, j_2) \\text{ is divisible by } 2^{k+1}',
        ],
        note: 'Because an even integer always sits strictly between any two distinct odd integers $j_1 / 2^k < j_2 / 2^k$, the interval $[m, m + n]$ contains a unique winner $j^*$ achieving $v_2(j^*) = k$.',
        isKeyManipulation: true,
        tag: 'peak',
        chips: [{ text: 'Unique $j^* \\in [m, m+n]$ with $v_2(j^*) = k$', tone: 'gold', tag: 'peak' }],
      },
      {
        label: '3. Multiplying by 2ᵏ⁻¹ B to isolate the odd/2 term',
        whyMove: 'Choose a single integer multiplier $M$ that clears every denominator except $j^*$, while leaving $j^*$ with exactly one uncanceled factor of $2$ in its denominator.',
        lines: [
          {
            math: 'B := \\operatorname{lcm}\\{\\text{odd parts of } m, m + 1, \\dots, m + n\\}, \\qquad M := 2^{k-1} B',
            reason: 'Every odd part is odd, so $B$ divides the product of odd parts and must therefore be odd.',
          },
          {
            math: 'j \\neq j^*:\\; v_2(j) \\le k - 1 \\implies 2^{v_2(j)} \\mid 2^{k-1}, \\quad \\frac{j}{2^{v_2(j)}} \\mid B \\xrightarrow{\\text{Thm 1.8(c)}} j \\mid M \\implies \\frac{M}{j} \\in \\mathbb{Z}',
            reason: 'Because $j^*$ is unique, every other $j$ has $v_2(j) \\le k - 1$, so both coprime parts of $j$ divide $2^{k-1} B = M$.',
            highlight: true,
          },
          {
            math: '2M = 2^k B \\implies j^* \\mid 2M \\;\\land\\; 2^{k+1} \\nmid 2M \\implies \\frac{2M}{j^*} \\text{ is odd}, \\qquad \\frac{M}{j^*} = \\frac{2M / j^*}{2}',
            reason: 'Both $2^k$ and the odd part of $j^*$ divide $2^k B = 2M$, and all $k$ factors of $2$ cancel out, leaving an odd integer divided by $2$.',
            highlight: true,
          },
        ],
        math: [
          'B = \\operatorname{lcm}\\{\\text{odd parts of } m, m+1, \\dots, m+n\\} \\quad (B \\text{ odd})',
          'M = 2^{k-1} B \\implies \\frac{M}{j} \\in \\mathbb{Z} \\quad \\forall\\, j \\neq j^*',
          '\\frac{M}{j^*} = \\frac{2M / j^*}{2} \\quad (\\text{where } 2M / j^* \\text{ is an odd integer})',
        ],
        note: 'Multiplying $H$ by $M = 2^{k-1} B$ clears every denominator except $j^*$ into an integer, leaving $M \\cdot H = (\\text{integer}) + \\frac{2M / j^*}{2}$ with $2M / j^*$ odd.',
        isKeyManipulation: true,
        tag: 'scale',
        chips: [{ text: '$M\\cdot H = \\text{int} + \\frac{\\text{odd}}{2}$', tone: 'violet', tag: 'scale' }],
      },
      {
        label: '4. Contradiction',
        lines: [
          {
            math: 'H \\in \\mathbb{Z} \\implies M H \\in \\mathbb{Z} \\implies \\frac{2M / j^*}{2} = M H - \\sum_{j \\neq j^*} \\frac{M}{j} \\in \\mathbb{Z}',
            reason: 'Difference of two integers would have to be an integer.',
          },
          {
            math: '\\frac{2M / j^*}{2} \\in \\mathbb{Z} \\implies 2 \\mid (2M / j^*), \\text{ contradicting that } 2M / j^* \\text{ is odd} \\implies H \\notin \\mathbb{Z}',
            reason: 'No odd integer is divisible by $2$, so $H$ is never an integer.',
            highlight: true,
          },
        ],
        math: ['\\text{If } H \\in \\mathbb{Z},\\text{ then } M H \\in \\mathbb{Z} \\implies \\frac{2M / j^*}{2} \\in \\mathbb{Z},\\text{ impossible since } 2M / j^* \\text{ is odd}'],
        note: 'If $H$ were an integer, subtracting the integer terms $\\sum_{j \\neq j^*} M/j$ from $MH$ would force $(2M / j^*)/2$ to be an integer, contradicting that $2M / j^*$ is odd.',
        tag: 'done',
        chips: [{ text: '$H \\notin \\mathbb{Z}$', tone: 'green', tag: 'done' }],
      },
    ],
    takeaway:
      'To show that a sum of unit fractions is not an integer, check whether a unique denominator carries the highest power of $2$; multiplying by $2^{k-1}B$ clears every other term while leaving a single odd/2 fraction.',
    pitfall:
      'Replacing $2$ with $3$ breaks uniqueness: between two multiples $3^k a$ and $3^k b$ with $3 \\nmid a, b$, the intermediate multiple $3^k(a + 1)$ need not carry $3^{k+1}$ (on $[3, 6]$, both $3$ and $6$ tie with exactly one factor of $3$).\n\nNotice also why $n \\ge 1$ matters: when $n = 0$ and $m = 1$, the single term $1/1 = 1$ is an integer.',
    relations: [
      { kind: 'requires', target: '1/def-1.1' },
      { kind: 'requires', target: '1/thm-1.5' },
      { kind: 'alternativeOf', target: '2/we-2.23' },
    ],
  },
  {
    id: 'l3.5',
    chapter: 1,
    badge: 'L3.5',
    title: 'MONT Extra Result: Cyclotomic Quotient vs. Base Difference',
    kind: 'L3',
    stage: 'L3',
    mode: 'algebraic',
    source: 'MONT / Pre-LTE Bridge',
    priority: 'essential',
    page: 55,
    statement:
      'Let $a, b$ be distinct integers with $\\gcd(a, b) = 1$ (equivalently, $\\gcd(a - b, b) = 1$), and let $n \\in \\mathbb{Z}_{>0}$. Prove that $\\gcd\\!\\left(\\frac{a^n - b^n}{a - b},\\; a - b\\right) = \\gcd(n,\\; a - b)$.',
    hint:
      'Expand $\\frac{a^n - b^n}{a - b}$ as $n$ terms $a^{n-1-j}b^j$ and compare each term with $b^{n-1}$ by subtracting $b^{n-1}$. Once $(a - b)$ divides $Q - nb^{n-1}$, apply Lemma 1.9 and Lemma 1.16.',
    keyIdea:
      'Writing $Q = \\sum_{j=0}^{n-1} a^{n-1-j} b^j$ and subtracting $b^{n-1}$ from every term produces a sum of multiples of $a - b$, so $(a - b) \\mid (Q - nb^{n-1})$. Lemma 1.9 then reduces $\\gcd(Q, a - b)$ to $\\gcd(nb^{n-1}, a - b)$, where coprimality strips $b^{n-1}$.',
    steps: [
      {
        label: '1. Expanding the cyclotomic quotient',
        whyMove: 'First express the fraction $(a^n - b^n)/(a - b)$ explicitly as an integer polynomial sum of $n$ terms so we can compare each term directly against $b^{n-1}$.',
        lines: [
          {
            math: 'Q := \\frac{a^n - b^n}{a - b} = \\sum_{j=0}^{n-1} a^{n-1-j} b^j = a^{n-1} + a^{n-2}b + \\dots + ab^{n-2} + b^{n-1}',
            reason: 'Standard geometric-sum identity of $n$ integer terms (multiply by $a - b$ to see middle terms telescope), so $Q \\in \\mathbb{Z}$.',
            highlight: true,
          },
        ],
        math: ['Q = \\frac{a^n - b^n}{a - b} = a^{n-1} + a^{n-2}b + \\dots + ab^{n-2} + b^{n-1}'],
        note: 'Expanding $(a^n - b^n)/(a - b)$ produces $n$ integer terms $a^{n-1-j}b^j$ ($j = 0, 1, \\dots, n - 1$), showing immediately that $Q \\in \\mathbb{Z}$.',
        tag: 'cyc-exp',
        chips: [{ text: '$Q = \\sum_{j=0}^{n-1} a^{n-1-j} b^j$', tone: 'blue', tag: 'cyc-exp' }],
      },
      {
        label: '2. Showing (a - b) divides Q - n bⁿ⁻¹',
        whyMove: 'For $n = 1$, $Q = 1$ already gives $\\gcd(1, a - b) = 1$, so assume $n \\ge 2$ below. To apply Lemma 1.9 to $\\gcd(Q, a - b)$, subtract $n b^{n-1}$ (one copy of $b^{n-1}$ from each of the $n$ terms of $Q$) and check that every single term difference is a multiple of $a - b$.',
        lines: [
          {
            math: 'a^{n-1-j} b^j - b^{n-1} = b^j\\bigl(a^{n-1-j} - b^{n-1-j}\\bigr) \\qquad (0 \\le j \\le n - 1)',
            reason: 'Factor out $b^j$; for $j = n - 1$ this is $0$, and for $j < n - 1$ the factor $(a - b)$ divides $a^{n-1-j} - b^{n-1-j}$.',
          },
          {
            math: 'Q - n b^{n-1} = \\sum_{j=0}^{n-1} \\bigl(a^{n-1-j} b^j - b^{n-1}\\bigr) \\implies (a - b) \\mid (Q - n b^{n-1})',
            reason: 'A sum of multiples of $(a - b)$ is itself a multiple of $(a - b)$ (Thm 1.5(g)).',
            highlight: true,
          },
          {
            math: 'Q = n b^{n-1} + k(a - b) \\xrightarrow{\\text{Lem 1.9}} \\gcd(Q,\\; a - b) = \\gcd(n b^{n-1},\\; a - b)',
            reason: 'Lemma 1.9 drops the multiple $k(a - b)$ without changing the GCD.',
            highlight: true,
          },
        ],
        math: [
          'a^{n-1-j} b^j - b^{n-1} = b^j(a^{n-1-j} - b^{n-1-j}) \\implies (a - b) \\mid (Q - n b^{n-1})',
          '\\gcd(Q,\\; a - b) \\stackrel{\\text{Lem 1.9}}{=} \\gcd(n b^{n-1},\\; a - b)',
        ],
        note: 'Subtracting $b^{n-1}$ from every term of $Q$ factors out $(a - b)$ term by term, proving $(a - b) \\mid (Q - nb^{n-1})$ using only Chapter 1 algebra so Lemma 1.9 gives $\\gcd(Q, a - b) = \\gcd(nb^{n-1}, a - b)$.',
        isKeyManipulation: true,
        tag: 'cyc-mod',
        chips: [{ text: '$(a - b) \\mid (Q - n b^{n-1})$', tone: 'gold', tag: 'cyc-mod' }],
      },
      {
        label: '3. Stripping the coprime factor bⁿ⁻¹',
        whyMove: 'Separate $n = 1$ first (so we never write $0^0$ if $b = 0$), then use coprimality of $b$ and $a - b$ to strip $b^{n-1}$ cleanly via Lemma 1.16.',
        lines: [
          {
            math: 'n = 1:\\; Q = 1 \\implies \\gcd(1,\\; a - b) = 1 = \\gcd(1,\\; a - b)',
            reason: 'Handles $n = 1$ (including $b = 0, a = \\pm 1$) directly without using $b^0$.',
          },
          {
            math: 'n \\ge 2:\\; \\gcd(a, b) = 1 \\xrightarrow{\\text{Lem 1.9}} \\gcd(a - b,\\; b) = 1 \\xrightarrow{\\text{Lem 1.16(a)}} \\gcd(a - b,\\; b^{n-1}) = 1',
            reason: 'Raising $b$ to any positive power preserves coprimality with $a - b$.',
          },
          {
            math: '\\gcd(Q,\\; a - b) = \\gcd(n b^{n-1},\\; a - b) \\stackrel{\\text{Lem 1.16(d)}}{=} \\gcd(n,\\; a - b)',
            reason: 'Stripping the coprime multiplier $b^{n-1}$ leaves the exact target $\\gcd(n, a - b)$.',
            highlight: true,
          },
        ],
        math: [
          'n = 1: \\; Q = 1 \\implies \\gcd(1,\\; a - b) = 1 = \\gcd(n,\\; a - b)',
          'n \\ge 2: \\; \\gcd(a, b) = 1 \\implies \\gcd(a - b,\\; b) = 1 \\implies \\gcd(a - b,\\; b^{n-1}) = 1',
          '\\gcd(Q,\\; a - b) = \\gcd(n b^{n-1},\\; a - b) \\stackrel{\\text{Lem 1.16(d)}}{=} \\gcd(n,\\; a - b)',
        ],
        note: 'Checking $n = 1$ separately avoids $0^0$ when $b = 0$; for $n \\ge 2$, Lemma 1.16(a) and 1.16(d) strip $b^{n-1}$ cleanly. This identity is the Chapter 1 core behind Lifting The Exponent (LTE) in Chapter 8.',
        isKeyManipulation: true,
        tag: 'cyc-ans',
        chips: [{ text: '$\\gcd\\!\\left(\\frac{a^n-b^n}{a-b},\\, a-b\\right) = \\gcd(n, a-b)$', tone: 'green', tag: 'cyc-ans' }],
      },
    ],
    altSolutions: [
      {
        title: 'Alt: Binomial expansion with a = b + k',
        summary: 'Set $k = a - b$ and expand $((b + k)^n - b^n)/k$ via the Binomial Theorem to see $k \\mid (Q - nb^{n-1})$ directly.',
        steps: [
          {
            label: '1. Expanding and canceling k',
            lines: [
              {
                math: 'k := a - b \\implies \\frac{(b + k)^n - b^n}{k} = n b^{n-1} + k\\left(\\binom{n}{2} b^{n-2} + \\dots + k^{n-2}\\right)',
                reason: 'Subtracting $b^n$ and dividing by $k$ leaves $n b^{n-1}$ plus an explicit multiple of $k$.',
                highlight: true,
              },
              {
                math: 'k \\mid (Q - n b^{n-1}) \\xrightarrow{\\text{Lem 1.9}} \\gcd(Q, k) = \\gcd(n b^{n-1}, k) \\stackrel{\\text{Lem 1.16(d)}}{=} \\gcd(n, k)',
                reason: 'Check $n = 1$ separately ($Q = 1$); for $n \\ge 2$, strip $b^{n-1}$ since $\\gcd(b, k) = 1$.',
              },
            ],
            math: [
              '\\frac{(b+k)^n - b^n}{k} = n b^{n-1} + k\\left(\\binom{n}{2} b^{n-2} + \\dots + k^{n-2}\\right)',
              '\\gcd(Q, k) = \\gcd(nb^{n-1}, k) = \\gcd(n, k)',
            ],
            note: 'Setting $k = a - b$ and expanding $(b + k)^n - b^n$ cancels $b^n$ and divides cleanly by $k$; every term with index $j \\ge 2$ retains at least one factor of $k$, so $k \\mid (Q - nb^{n-1})$ and Lemma 1.9 + Lemma 1.16(d) give $\\gcd(Q, k) = \\gcd(n, k)$.',
            isKeyManipulation: true,
          },
        ],
      },
    ],
    takeaway:
      'Subtracting $n b^{n-1}$ from the geometric sum $Q = \\frac{a^n - b^n}{a - b}$ pulls out an explicit factor of $a - b$, letting Lemma 1.9 collapse $\\gcd(Q, a - b)$ to $\\gcd(n, a - b)$; this is the Chapter 1 precursor to Lifting The Exponent in Chapter 8.',
    pitfall:
      'The coprimality hypothesis $\\gcd(a - b, b) = 1$, equivalently $\\gcd(a, b) = 1$, cannot be dropped. For $a = 4, b = 2, n = 3$, we get $\\frac{4^3 - 2^3}{4 - 2} = 28$ and $\\gcd(28, 2) = 2 \\neq \\gcd(3, 2) = 1$.\n\nAlso do not confuse this $\\gcd$ identity with the exact highest power of $2$ dividing $\\frac{a^n - b^n}{a - b}$: for $a = 3, b = 1, n = 2$, we have $\\gcd(4, 2) = 2 = \\gcd(2, 2)$ even though $2^2 = 4$ divides $\\frac{3^2 - 1^2}{3 - 1} = 4$ while only $2^1$ divides $n = 2$.',
    relations: [
      { kind: 'requires', target: '1/lem-1.9' },
      { kind: 'requires', target: '1/lem-1.16' },
    ],
  },
];
