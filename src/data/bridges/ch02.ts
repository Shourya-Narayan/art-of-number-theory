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
      'Stop thinking of numbers as opaque decimal digits and start seeing them as **bar charts of prime exponents**! Multiplication adds bar heights, divisibility compares bar heights ($\\le$), $\\gcd$ takes the shorter bar ($\\min$), and $\\operatorname{lcm}$ takes the taller bar ($\\max$).',
    whyItWorks:
      'Once you know unique prime factorization (Thm 2.7), every multiplicative question splits into independent 1-dimensional questions; one for each prime $p$. Proving $\\gcd(a, b) \\cdot \\operatorname{lcm}(a, b) = ab$ stops being mysterious and reduces to the one-line identity $\\min(u, v) + \\max(u, v) = u + v$!',
    steps: [
      {
        label: '1. Translate Any Integer Into Its Exponent Vector',
        math: [
          '600 = 2^3 \\cdot 3^1 \\cdot 5^2 \\longleftrightarrow (3, 1, 2, 0, \\dots), \\qquad 90 = 2^1 \\cdot 3^2 \\cdot 5^1 \\longleftrightarrow (1, 2, 1, 0, \\dots)',
        ],
        note: 'Write $1 = (0, 0, 0, \\dots)$ as the all-zero vector. Notice that multiplying $600 \\times 90$ simply adds coordinates: $(3+1,\\, 1+2,\\, 2+1) = (4, 3, 3)$, never needing to multiply $600 \\times 90 = 54000$ first!',
        tag: 'b20-vec',
        chips: [{ text: '$ab \\leftrightarrow v_p(a) + v_p(b)$', tone: 'blue', tag: 'b20-vec' }],
      },
      {
        label: '2. Divisibility Is Coordinatewise ≤',
        math: [
          'a \\mid b \\iff v_p(a) \\le v_p(b) \\quad \\text{for EVERY prime } p',
        ],
        note: 'This immediately explains why $a^2 \\mid b^2 \\implies a \\mid b$: for every prime $p$, $2 v_p(a) \\le 2 v_p(b)$ divides cleanly by $2$ to give $v_p(a) \\le v_p(b)$; a one-line proof that feels like magic!',
        isKeyManipulation: true,
        tag: 'b20-div',
        chips: [{ text: '$a \\mid b \\iff \\forall p,\\; v_p(a) \\le v_p(b)$', tone: 'gold', tag: 'b20-div' }],
      },
      {
        label: '3. GCD Is Min, LCM Is Max',
        math: [
          'v_p(\\gcd(a, b)) = \\min(v_p(a), v_p(b)), \\qquad v_p(\\operatorname{lcm}(a, b)) = \\max(v_p(a), v_p(b))',
        ],
        note: 'For $600 = (3, 1, 2)$ and $90 = (1, 2, 1)$, taking coordinatewise $\\min$ gives $(1, 1, 1) = 30$, and taking $\\max$ gives $(3, 2, 2) = 1800$. Even better, $\\min + \\max = u + v$ proves $\\gcd(a, b)\\operatorname{lcm}(a, b) = ab$ instantly!',
        isKeyManipulation: true,
        tag: 'b20-mm',
        chips: [{ text: '$\\min(u, v) + \\max(u, v) = u + v$', tone: 'violet', tag: 'b20-mm' }],
      },
      {
        label: '4. Perfect Powers & Coprime Splitting',
        math: [
          'n = m^k \\iff k \\mid v_p(n) \\; (\\forall p); \\qquad \\gcd(a, b) = 1 \\iff \\min(v_p(a), v_p(b)) = 0 \\; (\\forall p)',
        ],
        note: 'Coprime numbers have ZERO overlapping primes! So if $ab = c^k$ for positive integers $a, b$ with $\\gcd(a, b) = 1$, every prime power $p^{k e_p}$ must land ENTIRELY in $a$ or ENTIRELY in $b$, forcing both $a$ and $b$ to be $k$-th powers!',
        tag: 'b20-pow',
        chips: [{ text: 'Coprime $\\iff$ disjoint prime supports', tone: 'green', tag: 'b20-pow' }],
      },
    ],
    takeaway:
      'Translate every multiplicative identity into prime-exponent vectors: $\\times$ becomes $+$, $\\mid$ becomes $\\le$, $\\gcd$ becomes $\\min$, $\\operatorname{lcm}$ becomes $\\max$, and $k$-th powers mean every coordinate is divisible by $k$.',
    pitfall:
      'Assuming $\\gcd(a, b, c) \\cdot \\operatorname{lcm}(a, b, c) = abc$ for THREE numbers! Test $a = b = c = 2$: $\\min(1,1,1) + \\max(1,1,1) = 2 \\neq 3$; the middle exponent gets missed!',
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
      'Want to test whether $n = 223$ is prime without dividing by all $221$ smaller integers? You only ever need to test primes $p \\le \\sqrt{n}$ (here just $2, 3, 5, 7, 11, 13$!). Understanding WHY the $\\sqrt{n}$ cutoff works also explains the **Sieve of Eratosthenes** and why every prime $p > 3$ sits at $6k \\pm 1$.',
    keyIdea:
      'If $n = ab$ is composite, both factors cannot exceed $\\sqrt{n}$ simultaneously (else $ab > n$!), so the SMALLER factor is guaranteed to be $\\le \\sqrt{n}$, and its smallest prime divisor is also $\\le \\sqrt{n}$!',
    whyItWorks:
      'Think of factoring $n$ into a rectangle of area $n$ with integer side lengths $a \\times b$. A square has side $\\sqrt{n}$, so any non-square rectangle MUST have one side strictly shorter than $\\sqrt{n}$ and one side strictly longer. Checking primes up to $\\sqrt{n}$ is guaranteed to catch that shorter side!',
    steps: [
      {
        label: '1. Why One Factor Must Sit At or Below √n',
        math: [
          'n = ab \\; (1 < a \\le b < n) \\implies a^2 \\le ab = n \\implies a \\le \\sqrt{n}',
        ],
        note: 'Because $a \\le b$, multiplying both sides by $a$ gives $a^2 \\le ab = n$, trapping $a \\le \\sqrt{n}$. Any prime factor $p$ of $a$ therefore satisfies $p \\le a \\le \\sqrt{n}$, proving you can stop trial division immediately once $p^2 > n$!',
        isKeyManipulation: true,
        tag: 'b21-sqrt',
        chips: [{ text: 'Stop as soon as $p^2 > n$', tone: 'blue', tag: 'b21-sqrt' }],
      },
      {
        label: '2. Live 10-Second Check: Is 223 Prime?',
        math: [
          '\\sqrt{223} < 15 \\implies \\text{test ONLY } p \\in \\{2, 3, 5, 7, 11, 13\\}',
          '223 = 7(31) + 6 = 11(20) + 3 = 13(17) + 2 \\implies 223 \\text{ is PRIME!}',
        ],
        note: 'We skip $2, 3, 5$ on sight (last digit $3$, digit sum $7$) and run three quick divisions by $7, 11, 13$. Because $17^2 = 289 > 223$, we are 100% done in six tiny checks instead of over two hundred!',
        tag: 'b21-223',
        chips: [{ text: '6 prime tests confirm $223$ prime', tone: 'gold', tag: 'b21-223' }],
      },
      {
        label: '3. Sieve of Eratosthenes: Start Crossing Out at p²!',
        math: [
          '\\text{Cross multiples of } p \\text{ starting at } p^2,\\; p^2 + p,\\; p^2 + 2p, \\dots \\quad (\\text{all } kp < p^2 \\text{ were already crossed!})',
        ],
        note: 'When sieving primes up to $N = 100$, you cross out multiples of $2, 3, 5, 7$ and STOP! Any composite $m \\le 100$ has a prime divisor $\\le 7$, and every smaller multiple $kp$ with $k < p$ was already crossed off when sieving a prime factor of $k$.',
        isKeyManipulation: true,
        tag: 'b21-sieve',
        chips: [{ text: 'Sieve up to $100$ needs only $2, 3, 5, 7$', tone: 'violet', tag: 'b21-sieve' }],
      },
      {
        label: '4. The 6k ± 1 Filter for Candidate Primes',
        math: [
          'p > 3 \\implies p \\not\\equiv 0, 2, 3, 4 \\pmod{6} \\implies p \\equiv 1 \\text{ or } 5 \\equiv \\pm 1 \\pmod{6}',
        ],
        note: 'Eliminating multiples of $2$ and $3$ immediately leaves only two residue classes out of six ($6k - 1$ and $6k + 1$). Warning: sitting at $6k \\pm 1$ is NECESSARY for primes $> 3$, NOT sufficient (test $25 = 6(4) + 1 = 5^2$)!',
        tag: 'b21-6k',
        chips: [{ text: 'Every prime $> 3$ is $6k \\pm 1$', tone: 'green', tag: 'b21-6k' }],
      },
    ],
    takeaway:
      'To test primality of $n$, only check primes $p$ with $p^2 \\le n$; in the Sieve of Eratosthenes, begin crossing multiples of $p$ at $p^2$ and stop once $p^2 > N$.',
    pitfall:
      'Assuming every $6k \\pm 1$ number is prime (counterexamples: $25 = 5^2$, $35 = 5 \\cdot 7$, $49 = 7^2$), or stopping trial division before $p^2 > n$ (e.g. missing $169 = 13^2$).',
    relations: [
      { kind: 'motivates', target: '2/thm-2.4' },
      { kind: 'motivates', target: '2/thm-2.7' },
      { kind: 'motivates', target: '2/we-2.5' },
    ],
  },
];
