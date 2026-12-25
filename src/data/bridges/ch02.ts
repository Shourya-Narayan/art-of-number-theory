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
      'Every positive integer $n \\ge 1$ is completely captured by its infinite **prime-exponent vector** $\\bigl(v_2(n),\\, v_3(n),\\, v_5(n),\\, v_7(n),\\, \\dots\\bigr)$, where $v_p(n)$ counts how many times prime $p$ divides $n$. Viewed as vectors, multiplication, divisibility, $\\gcd$, $\\operatorname{lcm}$, and perfect powers become direct coordinate-by-coordinate arithmetic.',
    keyIdea:
      'Write each positive integer $n$ by its sequence of prime exponents $(v_p(n))_p$. Under this correspondence, multiplication becomes addition, divisibility becomes $\\le$, $\\gcd$ becomes $\\min$, and $\\operatorname{lcm}$ becomes $\\max$, all computed independently at each prime $p$.',
    whyItWorks:
      'By unique prime factorization (Thm 2.7), distinct primes never interact under multiplication. A multiplicative claim therefore holds for $a$ and $b$ if and only if the corresponding integer relation holds at every prime $p$.\n\nIdentities like $\\gcd(a, b)\\operatorname{lcm}(a, b) = ab$ then reduce to elementary facts about nonnegative integers, here $\\min(u, v) + \\max(u, v) = u + v$.',
    steps: [
      {
        label: '1. Represent positive integers as exponent vectors',
        math: [
          '600 = 2^3 \\cdot 3^1 \\cdot 5^2 \\longleftrightarrow (3, 1, 2, 0, \\dots), \\qquad 90 = 2^1 \\cdot 3^2 \\cdot 5^1 \\longleftrightarrow (1, 2, 1, 0, \\dots)',
        ],
        note: 'Here $1$ corresponds to the all-zero vector $(0, 0, 0, \\dots)$ because no prime divides $1$. Multiplying $600$ and $90$ adds exponents prime by prime, giving $(3+1,\\, 1+2,\\, 2+1) = (4, 3, 3)$, so we read off $2^4 \\cdot 3^3 \\cdot 5^3 = 54000$ without expanding first.',
        tag: 'b20-vec',
        chips: [{ text: '$ab \\leftrightarrow v_p(a) + v_p(b)$', tone: 'blue', tag: 'b20-vec' }],
      },
      {
        label: '2. Divisibility as coordinatewise ≤',
        math: [
          'a \\mid b \\iff v_p(a) \\le v_p(b) \\quad \\text{for every prime } p \\qquad (a, b \\in \\mathbb{Z}_{>0})',
        ],
        note: 'For positive integers $a, b$, $a^2 \\mid b^2$ means $2v_p(a) \\le 2v_p(b)$ at every prime $p$. Dividing both sides by $2$ gives $v_p(a) \\le v_p(b)$ for all $p$, proving $a \\mid b$ without tracking individual factors.',
        isKeyManipulation: true,
        tag: 'b20-div',
        chips: [{ text: '$a \\mid b \\iff \\forall p,\\; v_p(a) \\le v_p(b)$', tone: 'gold', tag: 'b20-div' }],
      },
      {
        label: '3. Coordinatewise min for gcd and max for lcm',
        math: [
          'v_p(\\gcd(a, b)) = \\min(v_p(a), v_p(b)), \\qquad v_p(\\operatorname{lcm}(a, b)) = \\max(v_p(a), v_p(b))',
        ],
        note: 'For $600 = (3, 1, 2)$ and $90 = (1, 2, 1)$, taking the smaller exponent at each prime gives $(1, 1, 1) = 30$, while taking the larger exponent gives $(3, 2, 2) = 1800$. Because $\\min(u, v) + \\max(u, v) = u + v$ holds for all real $u, v$, the product $\\gcd(a, b)\\operatorname{lcm}(a, b)$ matches $ab$ coordinate by coordinate.',
        isKeyManipulation: true,
        tag: 'b20-mm',
        chips: [{ text: '$\\min(u, v) + \\max(u, v) = u + v$', tone: 'violet', tag: 'b20-mm' }],
      },
      {
        label: '4. Perfect powers and coprime splitting',
        math: [
          'n = m^k \\; (m \\in \\mathbb{Z}_{>0}) \\iff k \\mid v_p(n) \\; (\\forall p); \\qquad \\gcd(a, b) = 1 \\iff \\min(v_p(a), v_p(b)) = 0 \\; (\\forall p)',
        ],
        note: 'When $\\gcd(a, b) = 1$, no prime divides both $a$ and $b$, so for every prime $p$ at least one of $v_p(a), v_p(b)$ is $0$. Thus if $ab = c^k$ with $a, b, c, k \\in \\mathbb{Z}_{>0}$, each prime exponent $v_p(c^k) = k v_p(c)$ sits wholly in $a$ or wholly in $b$, forcing both $a$ and $b$ to be $k$-th powers.',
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
        math: [
          'n = ab \\; (1 < a \\le b < n) \\implies a^2 \\le ab = n \\implies a \\le \\sqrt{n}',
        ],
        note: 'Assuming $1 < a \\le b < n$ and multiplying $a \\le b$ by $a$ yields $a^2 \\le ab = n$, so $a \\le \\sqrt{n}$. Taking any prime factor $p$ of $a$ gives $p \\le a \\le \\sqrt{n}$, which justifies stopping trial division as soon as $p^2 > n$.',
        isKeyManipulation: true,
        tag: 'b21-sqrt',
        chips: [{ text: 'Stop as soon as $p^2 > n$', tone: 'blue', tag: 'b21-sqrt' }],
      },
      {
        label: '2. Testing 223 for primality',
        math: [
          '\\sqrt{223} < 15 \\implies \\text{test primes } p \\in \\{2, 3, 5, 7, 11, 13\\}',
          '223 = 7(31) + 6 = 11(20) + 3 = 13(17) + 2 \\implies 223 \\text{ is prime}',
        ],
        note: 'Since $223$ ends in $3$ and has digit sum $7$, it is not divisible by $2, 3,$ or $5$. Three divisions by $7, 11,$ and $13$ leave nonzero remainders, and because $17^2 = 289 > 223$, no further primes need to be checked.',
        tag: 'b21-223',
        chips: [{ text: '6 prime tests confirm $223$ prime', tone: 'gold', tag: 'b21-223' }],
      },
      {
        label: '3. Starting the sieve at p²',
        math: [
          '\\text{Cross multiples of } p \\text{ starting at } p^2,\\; p^2 + p,\\; p^2 + 2p, \\dots \\quad (\\text{every } kp < p^2 \\text{ has a prime factor } < p)',
        ],
        note: 'When sieving up to $N = 100$, crossing out multiples of $2, 3, 5,$ and $7$ removes every composite. Any composite $m \\le 100$ has a prime divisor $p \\le \\sqrt{100} = 10$, forcing $p \\in \\{2, 3, 5, 7\\}$.\n\nFor a fixed prime $p$, any smaller multiple $kp$ with $2 \\le k < p$ already has a prime factor below $p$, so it was crossed out in an earlier pass.',
        isKeyManipulation: true,
        tag: 'b21-sieve',
        chips: [{ text: 'Sieve up to $100$ needs only $2, 3, 5, 7$', tone: 'violet', tag: 'b21-sieve' }],
      },
      {
        label: '4. The 6k ± 1 residue filter',
        math: [
          'p = 6k + r \\; (r \\in \\{0, 1, 2, 3, 4, 5\\}), \\quad 2 \\nmid p \\implies r \\notin \\{0, 2, 4\\}, \\quad 3 \\nmid p \\implies r \\notin \\{0, 3\\}',
          '\\therefore\\; r \\in \\{1, 5\\} \\implies p = 6k + 1 \\text{ or } 6k + 5 = 6(k+1) - 1 \\quad (p \\equiv \\pm 1 \\pmod{6})',
        ],
        note: 'By the Division Algorithm (Thm 1.3), write any prime $p > 3$ as $p = 6k + r$ with $0 \\le r \\le 5$. Since $p > 3$ is prime, $2 \\nmid p$ rules out $r \\in \\{0, 2, 4\\}$ and $3 \\nmid p$ rules out $r \\in \\{0, 3\\}$, leaving $r \\in \\{1, 5\\}$, or $6k \\pm 1$.\n\nThis condition is necessary for every prime $p > 3$, though not sufficient, since composites such as $25 = 6(4) + 1$ also satisfy it.',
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
