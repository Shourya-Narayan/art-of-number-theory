import type { ProofItemData } from '../types';

export const CH02_BRIDGES: ProofItemData[] = [
  {
    id: 'bridge-2.0',
    chapter: 2,
    badge: 'Bridge 2.0',
    title: 'Reading Prime Factorizations as Exponent Vectors',
    kind: 'Bridge',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'essential',
    source: 'Foundation Bridge · Before Thm 2.7 & Def 2.12',
    statement:
      'Every positive integer $n \\ge 1$ is completely captured by its infinite **prime-exponent vector** $\\bigl(v_2(n),\\, v_3(n),\\, v_5(n),\\, v_7(n),\\, \\dots\\bigr)$, where $v_p(n)$ counts how many times prime $p$ divides $n$ (with only finitely many nonzero entries). Viewed as vectors, multiplication, divisibility, $\\gcd$, $\\operatorname{lcm}$, and perfect powers become direct coordinate-by-coordinate arithmetic.',
    keyIdea:
      'Write each positive integer $n$ by its sequence of prime exponents $(v_p(n))_p$. Under this correspondence, multiplication becomes addition, divisibility becomes $\\le$, $\\gcd$ becomes $\\min$, and $\\operatorname{lcm}$ becomes $\\max$, all computed independently at each prime $p$.',
    whyItWorks:
      'By unique prime factorization (Thm 2.7), distinct primes never interact under multiplication. A multiplicative claim therefore holds for $a$ and $b$ if and only if the corresponding integer relation holds at every prime $p$.\n\nIdentities like $\\gcd(a, b)\\operatorname{lcm}(a, b) = ab$ then reduce to elementary facts about nonnegative integers, here $\\min\\bigl(v_p(a), v_p(b)\\bigr) + \\max\\bigl(v_p(a), v_p(b)\\bigr) = v_p(a) + v_p(b)$.',
    steps: [
      {
        label: '1. Represent positive integers as exponent vectors',
        whyMove: 'List the exponent of every prime in order $(2, 3, 5, 7, \\dots)$ so multiplication becomes plain coordinate addition.',
        lines: [
          {
            math: '600 = 2^3 \\cdot 3^1 \\cdot 5^2 \\longleftrightarrow (3, 1, 2, 0, \\dots), \\qquad 90 = 2^1 \\cdot 3^2 \\cdot 5^1 \\longleftrightarrow (1, 2, 1, 0, \\dots)',
            reason: 'Each slot records how many copies of that prime divide the number (and $1 \\leftrightarrow (0, 0, 0, \\dots)$ since no prime divides $1$).',
          },
          {
            math: '600 \\cdot 90 \\longleftrightarrow (3 + 1,\\; 1 + 2,\\; 2 + 1,\\; 0, \\dots) = (4, 3, 3, 0, \\dots) = 2^4 \\cdot 3^3 \\cdot 5^3 = 54000',
            reason: 'Adding exponents prime by prime multiplies the numbers without expanding.',
            highlight: true,
          },
        ],
        math: [
          '600 = 2^3 \\cdot 3^1 \\cdot 5^2 \\longleftrightarrow (3, 1, 2, 0, \\dots), \\qquad 90 = 2^1 \\cdot 3^2 \\cdot 5^1 \\longleftrightarrow (1, 2, 1, 0, \\dots)',
        ],
        note: 'Here $1$ corresponds to the all-zero vector $(0, 0, 0, \\dots)$ because no prime divides $1$. Multiplying $600$ and $90$ adds exponents prime by prime, giving $(4, 3, 3) = 54000$ without expanding first.',
        tag: 'b20-vec',
        chips: [{ text: '$ab \\leftrightarrow v_p(a) + v_p(b)$', tone: 'blue', tag: 'b20-vec' }],
      },
      {
        label: '2. Divisibility as coordinatewise ≤',
        whyMove: 'Think of $a \\mid b$ as having at least as many copies of every prime inside $b$ as inside $a$.',
        lines: [
          {
            math: 'a \\mid b \\iff \\forall\\text{ prime } p,\\; v_p(a) \\le v_p(b) \\qquad (a, b \\in \\mathbb{Z}_{>0})',
            reason: 'The quotient $b/a$ is an integer precisely when every exponent difference $v_p(b) - v_p(a) \\ge 0$.',
            highlight: true,
          },
          {
            math: 'a^2 \\mid b^2 \\iff \\forall p,\\; 2v_p(a) \\le 2v_p(b) \\iff \\forall p,\\; v_p(a) \\le v_p(b) \\iff a \\mid b',
            reason: 'Dividing each coordinate inequality by $2$ proves $a^2 \\mid b^2 \\implies a \\mid b$ in one line.',
          },
        ],
        math: [
          'a \\mid b \\iff v_p(a) \\le v_p(b) \\quad \\text{for every prime } p \\qquad (a, b \\in \\mathbb{Z}_{>0})',
        ],
        note: 'In exponent-vector form, divisibility $a \\mid b$ means $v_p(a) \\le v_p(b)$ at every prime $p$, so cancelling a factor of $2$ from $2v_p(a) \\le 2v_p(b)$ immediately proves $a^2 \\mid b^2 \\implies a \\mid b$.',
        isKeyManipulation: true,
        tag: 'b20-div',
        chips: [{ text: '$a \\mid b \\iff \\forall p,\\; v_p(a) \\le v_p(b)$', tone: 'gold', tag: 'b20-div' }],
      },
      {
        label: '3. Coordinatewise min for gcd and max for lcm',
        whyMove: 'Common divisors stay below both exponent vectors (take $\\min$), while common multiples stay above both (take $\\max$).',
        lines: [
          {
            math: 'v_p(\\gcd(a, b)) = \\min\\bigl(v_p(a),\\; v_p(b)\\bigr), \\qquad v_p(\\operatorname{lcm}(a, b)) = \\max\\bigl(v_p(a),\\; v_p(b)\\bigr)',
            reason: 'Example: for $(3, 1, 2)$ and $(1, 2, 1)$, $\\min$ gives $(1, 1, 1) = 30$ and $\\max$ gives $(3, 2, 2) = 1800$.',
          },
          {
            math: '\\min\\bigl(v_p(a),\\; v_p(b)\\bigr) + \\max\\bigl(v_p(a),\\; v_p(b)\\bigr) = v_p(a) + v_p(b) \\implies \\gcd(a, b)\\cdot\\operatorname{lcm}(a, b) = ab',
            reason: 'Because one of $\\{v_p(a), v_p(b)\\}$ is the minimum and the other is the maximum, their sum always equals $v_p(a) + v_p(b)$.',
            highlight: true,
          },
        ],
        math: [
          'v_p(\\gcd(a, b)) = \\min(v_p(a), v_p(b)), \\qquad v_p(\\operatorname{lcm}(a, b)) = \\max(v_p(a), v_p(b))',
        ],
        note: 'On $600 = (3, 1, 2)$ and $90 = (1, 2, 1)$, taking coordinatewise $\\min$ gives $30$ and $\\max$ gives $1800$; adding $\\min + \\max = v_p(a) + v_p(b)$ at every prime proves $\\gcd(a, b)\\operatorname{lcm}(a, b) = ab$ coordinate by coordinate.',
        isKeyManipulation: true,
        tag: 'b20-mm',
        chips: [{ text: '$\\min + \\max = v_p(a) + v_p(b)$', tone: 'violet', tag: 'b20-mm' }],
      },
      {
        label: '4. Perfect powers and coprime splitting',
        whyMove: 'Check what $k$-th powers and coprimality look like at a single prime $p$: every exponent divisible by $k$, and disjoint nonzero slots.',
        lines: [
          {
            math: 'n = m^k \\; (m, k \\in \\mathbb{Z}_{>0}) \\iff \\forall p,\\; k \\mid v_p(n)',
            reason: 'Raising $m$ to the $k$-th power multiplies every coordinate $v_p(m)$ by $k$.',
          },
          {
            math: '\\gcd(a, b) = 1 \\iff \\forall p,\\; \\min\\bigl(v_p(a),\\; v_p(b)\\bigr) = 0',
            reason: 'At every prime $p$, at least one of $v_p(a)$ or $v_p(b)$ is $0$, so no prime is shared.',
          },
          {
            math: 'ab = m^k \\;\\land\\; \\gcd(a, b) = 1 \\implies \\bigl(v_p(a), v_p(b)\\bigr) = (k\\,v_p(m), 0) \\text{ or } (0, k\\,v_p(m)) \\implies a, b \\text{ are } k\\text{-th powers}',
            reason: 'Each full prime exponent $k\\,v_p(m)$ must sit wholly inside $a$ or wholly inside $b$.',
            highlight: true,
          },
        ],
        math: [
          'n = m^k \\; (m \\in \\mathbb{Z}_{>0}) \\iff k \\mid v_p(n) \\; (\\forall p); \\qquad \\gcd(a, b) = 1 \\iff \\min(v_p(a), v_p(b)) = 0 \\; (\\forall p)',
        ],
        note: 'When $\\gcd(a, b) = 1$, each prime exponent of $ab = m^k$ sits completely inside $a$ or completely inside $b$, forcing both $a$ and $b$ individually to be perfect $k$-th powers.',
        tag: 'b20-pow',
        chips: [{ text: 'Coprime $\\iff$ disjoint prime supports', tone: 'green', tag: 'b20-pow' }],
      },
    ],
    takeaway:
      'Whenever a problem involves divisibility, $\\gcd$, $\\operatorname{lcm}$, or perfect powers, rewriting the statement in terms of $v_p$ decouples the primes and reduces it to inequalities or divisibility conditions on nonnegative integers.',
    pitfall:
      'The two-variable identity $\\gcd(a, b)\\operatorname{lcm}(a, b) = ab$ does not generalize naively to three numbers: for $a = b = c = 2$, we have $\\min(1,1,1) + \\max(1,1,1) = 2 \\neq 3$, because the middle exponent is omitted.',
    relations: [
      { kind: 'motivates', target: '2/def-2.12' },
      { kind: 'motivates', target: '2/thm-2.13' },
      { kind: 'motivates', target: '2/thm-2.7' },
    ],
  },
  {
    id: 'bridge-2.1',
    chapter: 2,
    badge: 'Bridge 2.1',
    title: 'How to Spot Primes Fast: Sieve of Eratosthenes & the √n Cutoff',
    kind: 'Bridge',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'essential',
    source: 'Foundation Bridge · Before Thm 2.4 & WE 2.5',
    statement:
      'To test whether an integer $n > 1$ is prime, it suffices to check prime divisors $p \\le \\sqrt{n}$ (for $n = 223$, only $2, 3, 5, 7, 11, 13$). The same $\\sqrt{n}$ bound governs the **Sieve of Eratosthenes** and explains why eliminating multiples of $2$ and $3$ leaves only candidates of the form $6k \\pm 1$.',
    keyIdea:
      'In any nontrivial factorization $n = ab$, both factors cannot strictly exceed $\\sqrt{n}$ without forcing $ab > n$. Hence the smaller factor satisfies $a \\le \\sqrt{n}$, and any prime divisor of $a$ is also at most $\\sqrt{n}$.',
    whyItWorks:
      'Factoring $n = ab$ pairs divisors symmetrically around $\\sqrt{n}$: whenever one factor $b$ lies above $\\sqrt{n}$, its companion $a = n/b$ lies below $\\sqrt{n}$. Searching up to $\\sqrt{n}$ therefore cannot miss a nontrivial factorization, because every composite divisor pair has a representative in $[2, \\sqrt{n}]$.',
    steps: [
      {
        label: '1. Bounding the smaller factor by √n',
        whyMove: 'Order the two factors of any composite $n = ab$ as $a \\le b$, then multiply both sides by $a$ to trap $a^2 \\le n$.',
        lines: [
          {
            math: 'n = ab \\quad (1 < a \\le b < n) \\implies a^2 \\le ab = n \\implies a \\le \\sqrt{n}',
            reason: 'Two numbers both strictly greater than $\\sqrt{n}$ would multiply to strictly more than $n$.',
            highlight: true,
          },
          {
            math: 'p \\mid a \\; (p \\text{ prime}) \\implies p \\le a \\le \\sqrt{n}',
            reason: 'Any prime divisor $p$ of the smaller factor $a$ also satisfies $p \\le \\sqrt{n}$ (stop once $p^2 > n$).',
          },
        ],
        math: [
          'n = ab \\; (1 < a \\le b < n) \\implies a^2 \\le ab = n \\implies a \\le \\sqrt{n}',
        ],
        note: 'Because the smaller factor $a$ satisfies $a^2 \\le ab = n$, any prime divisor $p$ of $a$ satisfies $p \\le \\sqrt{n}$, justifying stopping trial division the instant $p^2 > n$.',
        isKeyManipulation: true,
        tag: 'b21-sqrt',
        chips: [{ text: 'Stop as soon as $p^2 > n$', tone: 'blue', tag: 'b21-sqrt' }],
      },
      {
        label: '2. Testing 223 for primality',
        lines: [
          {
            math: '14^2 = 196 < 223 < 225 = 15^2 \\implies \\text{test only } p \\in \\{2, 3, 5, 7, 11, 13\\}',
            reason: 'Every prime $p \\ge 17$ has $p^2 \\ge 289 > 223$.',
          },
          {
            math: '2 \\nmid 223\\;(\\text{odd}), \\quad 3 \\nmid 223\\;(2+2+3=7), \\quad 5 \\nmid 223\\;(\\text{ends in } 3)',
            reason: 'Quick divisibility checks eliminate $2, 3,$ and $5$ immediately.',
          },
          {
            math: '223 = 7(31) + 6 = 11(20) + 3 = 13(17) + 2 \\implies 223 \\text{ is prime}',
            reason: 'All three remaining divisions leave nonzero remainders, so $223$ has no prime divisor $\\le \\sqrt{223}$ and is prime by Step 1.',
            highlight: true,
          },
        ],
        math: [
          '\\sqrt{223} < 15 \\implies \\text{test primes } p \\in \\{2, 3, 5, 7, 11, 13\\}',
          '223 = 7(31) + 6 = 11(20) + 3 = 13(17) + 2 \\implies 223 \\text{ is prime}',
        ],
        note: 'Eliminating $2, 3, 5$ by inspection and dividing by $7, 11, 13$ confirms $223$ has no prime divisor $\\le 14$, certifying $223$ prime without testing any larger numbers.',
        tag: 'b21-223',
        chips: [{ text: '6 prime tests confirm $223$ prime', tone: 'gold', tag: 'b21-223' }],
      },
      {
        label: '3. Starting the sieve at p²',
        whyMove: 'Check whether a smaller multiple $kp$ ($2 \\le k < p$) could still be uncrossed when the sieve reaches prime $p$.',
        lines: [
          {
            math: '2 \\le k < p \\implies k \\text{ has a prime factor } q \\le k < p \\implies q \\mid kp',
            reason: 'Every multiple $kp < p^2$ was already crossed out during the earlier pass for prime $q < p$.',
          },
          {
            math: '\\text{Cross } p^2,\\; p^2 + p,\\; p^2 + 2p, \\dots \\le N \\qquad (\\text{stop once } p^2 > N)',
            reason: 'For $N = 100$, only $p \\in \\{2, 3, 5, 7\\}$ have $p^2 \\le 100$, removing every composite up to $100$.',
            highlight: true,
          },
        ],
        math: [
          '\\text{Cross multiples of } p \\text{ starting at } p^2,\\; p^2 + p,\\; p^2 + 2p, \\dots \\quad (\\text{every } kp \\text{ with } 2 \\le k < p \\text{ has a prime factor } < p)',
        ],
        note: 'For any prime $p$, every smaller multiple $kp$ ($2 \\le k < p$) already has a prime factor below $p$ and was crossed out earlier, so each sieve pass starts at $p^2$ and stops once $p^2 > N$.',
        isKeyManipulation: true,
        tag: 'b21-sieve',
        chips: [{ text: 'Sieve up to $100$ needs only $2, 3, 5, 7$', tone: 'violet', tag: 'b21-sieve' }],
      },
      {
        label: '4. The 6k ± 1 remainder filter',
        whyMove: 'Divide any prime $p > 3$ by $6$ using the Division Algorithm (Thm 1.3) and cross out every remainder divisible by $2$ or $3$.',
        lines: [
          {
            math: 'p = 6k + r \\qquad (r \\in \\{0, 1, 2, 3, 4, 5\\})',
            reason: 'Division Algorithm (Thm 1.3) leaves six possible remainders upon division by $6$.',
          },
          {
            math: 'p > 3 \\text{ prime} \\implies 2 \\nmid p \\; (r \\notin \\{0, 2, 4\\}) \\;\\land\\; 3 \\nmid p \\; (r \\notin \\{0, 3\\})',
            reason: 'If $r \\in \\{0, 2, 4\\}$, then $2 \\mid (6k + r)$; if $r \\in \\{0, 3\\}$, then $3 \\mid (6k + r)$.',
          },
          {
            math: 'r \\in \\{1, 5\\} \\implies p = 6k + 1 \\;\\text{ or }\\; p = 6k + 5 = 6(k + 1) - 1',
            reason: 'Necessary for every prime $p > 3$, though not sufficient (composites like $25 = 6(4) + 1$ also pass).',
            highlight: true,
          },
        ],
        math: [
          'p = 6k + r \\; (r \\in \\{0, 1, 2, 3, 4, 5\\}), \\quad 2 \\nmid p \\implies r \\notin \\{0, 2, 4\\}, \\quad 3 \\nmid p \\implies r \\notin \\{0, 3\\}',
          '\\therefore\\; r \\in \\{1, 5\\} \\implies p = 6k + 1 \\text{ or } 6k + 5 = 6(k+1) - 1',
        ],
        note: 'Using only the Division Algorithm (Thm 1.3), every prime $p > 3$ leaves remainder $1$ or $5$ upon division by $6$, so $p = 6k \\pm 1$ is necessary (though not sufficient, as $25 = 5^2$ shows).',
        tag: 'b21-6k',
        chips: [{ text: 'Every prime $> 3$ is $6k \\pm 1$', tone: 'green', tag: 'b21-6k' }],
      },
    ],
    takeaway:
      'Trial division stops once $p^2 > n$, and the Sieve of Eratosthenes begins each pass at $p^2$ and terminates once $p^2 > N$.',
    pitfall:
      'Treating $6k \\pm 1$ as a sufficient test for primality fails immediately at $25 = 5^2$, $35 = 5 \\cdot 7$, and $49 = 7^2$; likewise, stopping trial division strictly before $\\sqrt{n}$ misses prime squares such as $169 = 13^2$.',
    relations: [
      { kind: 'motivates', target: '2/thm-2.4' },
      { kind: 'motivates', target: '2/thm-2.7' },
      { kind: 'motivates', target: '2/we-2.5' },
    ],
  },
];
