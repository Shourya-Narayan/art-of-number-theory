import type { ProofItemData } from './types';

export const CH06_PROBLEM_ITEMS: ProofItemData[] = [
  {
    id: 'l2.1',
    chapter: 6,
    badge: 'L2.1',
    title: 'ISI UGB 2022, Q5: Signed Divisor Excess Modulo 3',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    isPyq: true,
    source: 'ISI UGB 2022, Q5',
    page: 231,
    statement:
      'For any positive integer $n$, let $f_1(n)$ denote the number of positive divisors of $n$ congruent to $1 \\pmod{3}$, and let $f_2(n)$ denote the number of positive divisors of $n$ congruent to $2 \\pmod{3}$. Define $f(n) = f_1(n) - f_2(n)$. (a) Prove that $f$ is multiplicative, i.e., $f(mn) = f(m)f(n)$ whenever $\\gcd(m, n) = 1$. (b) Compute $f(5^{2022})$ and $f(21^{2022})$.',
    hint:
      'Define a function $\\chi(d)$ taking $+1$ for $d \\equiv 1 \\pmod{3}$, $-1$ for $d \\equiv 2 \\pmod{3}$, and $0$ for $3 \\mid d$. Check that $\\chi$ is completely multiplicative, express $f = \\chi * \\mathbf{1}$ via Theorem 6.9, and evaluate $f(p^k)$.',
    keyIdea:
      'To prove $f$ is multiplicative without casework on divisors of $mn$, encode the signs with the completely multiplicative mod-$3$ character $\\chi(d) \\in \\{1, -1, 0\\}$ for $d \\equiv 1, 2, 0 \\pmod{3}$.\n\nThen $f(n) = \\sum_{d \\mid n} \\chi(d)$ is multiplicative by Thm 6.9, and evaluating $f(p^k)$ across the three prime classes modulo $3$ resolves part (b) directly.',
    steps: [
      {
        label: '1. Express f(n) as a divisor sum of a mod-3 character χ',
        math: [
          '\\chi(d) := \\begin{cases} 1 & d \\equiv 1 \\pmod{3}, \\\\ -1 & d \\equiv 2 \\pmod{3}, \\\\ 0 & 3 \\mid d, \\end{cases} \\qquad f(n) = f_1(n) - f_2(n) = \\sum_{d \\mid n} \\chi(d)',
        ],
        note: 'Each divisor $d \\equiv 1 \\pmod{3}$ contributes $+1$, each $d \\equiv 2 \\pmod{3}$ contributes $-1$, and multiples of $3$ contribute $0$.',
        isKeyManipulation: true,
        tag: 'char-def',
        chips: [{ text: '$f(n) = \\sum_{d \\mid n} \\chi(d)$', tone: 'blue', tag: 'char-def' }],
      },
      {
        label: '2. Prove χ is completely multiplicative, so f is multiplicative',
        math: ['\\chi(ab) = \\chi(a)\\chi(b) \\;\\forall a, b \\in \\mathbb{N} \\xrightarrow{\\text{Thm 6.9}} f = \\chi * \\mathbf{1} \\text{ is multiplicative}'],
        note: 'Checking the $3 \\times 3$ multiplication table modulo $3$ ($1 \\cdot 1 \\equiv 1$, $1 \\cdot 2 \\equiv 2$, $2 \\cdot 2 \\equiv 1$, and $0 \\cdot x \\equiv 0$) confirms $\\chi(ab) = \\chi(a)\\chi(b)$ for all $a, b$. By Thm 6.9, $f = \\sum_{d\\mid n} \\chi(d)$ is multiplicative.',
        isKeyManipulation: true,
        tag: 'f-mult',
        chips: [{ text: '$f(mn) = f(m)f(n)$', tone: 'green', tag: 'f-mult' }],
      },
      {
        label: '3. Compute f(p^k) across the three prime classes mod 3',
        math: [
          'f(3^k) = 1 + 0 + \\cdots + 0 = 1, \\qquad f(p^k) = k + 1 \\; (p \\equiv 1 \\pmod{3})',
          'f(p^k) = \\sum_{j=0}^k (-1)^j = \\begin{cases} 1 & k \\text{ even}, \\\\ 0 & k \\text{ odd} \\end{cases} \\quad (p \\equiv 2 \\pmod{3})',
        ],
        note: 'On prime powers, every factor is $1$, $k + 1$, or $0$, which also shows that $f(n) \\ge 0$ for every $n$ (mirroring the representation count of $x^2 + 3y^2$).',
        tag: 'f-pk',
        chips: [{ text: '$f(3^k)=1,\\; f(7^k)=k+1,\\; f(5^{2m})=1$', tone: 'gold', tag: 'f-pk' }],
      },
      {
        label: '4. Part (b): Evaluate f(5^2022) and f(21^2022)',
        math: [
          '5 \\equiv 2 \\pmod{3},\\; 2022 \\text{ even} \\implies f(5^{2022}) = 1',
          '21^{2022} = 3^{2022} \\cdot 7^{2022} \\implies f(21^{2022}) = f(3^{2022})\\,f(7^{2022}) = 1 \\cdot (2022 + 1) = 2023',
        ],
        note: 'Since $\\gcd(3^{2022}, 7^{2022}) = 1$ and $7 \\equiv 1 \\pmod{3}$, multiplicativity gives $f(21^{2022}) = 1 \\cdot 2023 = 2023$.',
        tag: 'pyq-ans',
        chips: [
          { text: '$f(5^{2022}) = 1$', tone: 'violet', tag: 'pyq-ans' },
          { text: '$f(21^{2022}) = 2023$', tone: 'red', tag: 'pyq-ans' },
        ],
      },
    ],
    takeaway:
      'Whenever an ISI/CMI problem asks for $f_a(n) - f_b(n)$ over divisors in residue classes mod $m$, immediately construct a multiplicative Dirichlet character $\\chi$ so $f = \\chi * \\mathbf{1}$ inherits multiplicativity via Thm 6.9.',
    pitfall:
      'Attempting to prove multiplicativity separately for $f_1(n)$ and $f_2(n)$ hits an immediate counterexample: $f_1(2) = 1$ and $f_1(5) = 1$, yet $f_1(10) = 2 \\neq 1 \\cdot 1$ because $2 \\cdot 5 \\equiv 1 \\pmod{3}$. Only their signed difference $f_1 - f_2 = \\chi * \\mathbf{1}$ is multiplicative.',
    relations: [
      { kind: 'requires', target: '6/def-6.8' },
      { kind: 'requires', target: '6/thm-6.9' },
    ],
  },
  {
    id: 'l2.2',
    chapter: 6,
    badge: 'L2.2',
    title: 'ISI UGB 2023, Q4: 51 Integers With 2023 Divisors Force a Cube',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    isPyq: true,
    source: 'ISI UGB 2023, Q4',
    page: 232,
    statement:
      'Suppose $S$ is a set of $51$ distinct positive integers such that every $n \\in S$ has exactly $2023$ positive divisors and no prime divisor of $n$ exceeds $11$. Prove that at least one element of $S$ is a perfect cube (i.e., $n = m^3$ for some integer $m$).',
    hint:
      'Factor $2023$ into primes to see every possible prime-exponent pattern producing $\\tau(n) = 2023$. Count how many integers built solely from $\\{2, 3, 5, 7, 11\\}$ can avoid being perfect cubes and compare with $51$.',
    keyIdea:
      'Factor $2023 = 7 \\cdot 17^2$ to list all possible exponent multisets giving $\\tau(n) = 2023$. Counting how many non-cube integers can be built from the five primes $\\{2, 3, 5, 7, 11\\}$ yields $20 + 30 = 50 < 51$, forcing at least one cube in $S$ by the Pigeonhole Principle.',
    steps: [
      {
        label: '1. Factor 2023 and list all exponent multisets',
        math: [
          '2023 = 7 \\cdot 17^2 = 7 \\cdot 289, \\qquad \\tau(n) = \\prod_{i=1}^r (e_i + 1) = 2023',
          '\\text{Allowed } \\{e_i\\}:\\; \\{2022\\},\\; \\{6, 288\\},\\; \\{16, 118\\},\\; \\{6, 16, 16\\}',
        ],
        note: 'The four unordered factorizations of $2023$ into integers $\\ge 2$ are $2023$, $7 \\cdot 289$, $17 \\cdot 119$, and $7 \\cdot 17 \\cdot 17$. Subtracting $1$ from each factor yields the exact four exponent multisets.',
        isKeyManipulation: true,
        tag: 'factor-2023',
        chips: [{ text: '$2023 = 7 \\cdot 17^2$', tone: 'blue', tag: 'factor-2023' }],
      },
      {
        label: '2. Classify each exponent multiset as cube vs non-cube',
        math: [
          '\\text{Cubes (all } 3 \\mid e_i\\text{): } \\{2022\\} \\; (3 \\mid 2022), \\quad \\{6, 288\\} \\; (3 \\mid 6, 288)',
          '\\text{Non-cubes: } \\{16, 118\\} \\; (3 \\nmid 16), \\quad \\{6, 16, 16\\} \\; (3 \\nmid 16)',
        ],
        note: 'An integer $n = \\prod p_i^{e_i}$ is a perfect cube if and only if every exponent $e_i$ is divisible by $3$. Notice that $2022 = 3 \\cdot 674$, $6 = 3 \\cdot 2$, and $288 = 3 \\cdot 96$ are all multiples of $3$, whereas $16 \\equiv 1 \\pmod{3}$ and $118 \\equiv 1 \\pmod{3}$ are not.',
        isKeyManipulation: true,
        tag: 'cube-split',
        chips: [{ text: 'Non-cubes: $\\{16,118\\}$ and $\\{6,16,16\\}$', tone: 'green', tag: 'cube-split' }],
      },
      {
        label: '3. Count all distinct non-cubes built from primes ≤ 11',
        math: [
          'P = \\{2, 3, 5, 7, 11\\} \\; (|P| = 5)',
          '\\text{Type } p^{16} q^{118}:\\; 5 \\cdot 4 = 20, \\qquad \\text{Type } p^6 q^{16} r^{16}:\\; 5 \\cdot \\binom{4}{2} = 30',
        ],
        note: 'For $\\{16, 118\\}$, the exponents are distinct so we choose an ordered pair $(p, q)$ in $5 \\cdot 4 = 20$ ways. For $\\{6, 16, 16\\}$, choose $p$ in $5$ ways and the unordered pair $\\{q, r\\}$ from the remaining $4$ primes in $\\binom{4}{2} = 6$ ways, giving $5 \\cdot 6 = 30$ numbers.',
        isKeyManipulation: true,
        tag: 'count-50',
        chips: [{ text: '$20 + 30 = 50$ total non-cubes', tone: 'gold', tag: 'count-50' }],
      },
      {
        label: '4. Pigeonhole finish: 51 > 50 forces at least one cube',
        math: ['|S| = 51 > 50 = \\#\\{\\text{all possible non-cubes}\\} \\implies \\exists\\, n \\in S \\text{ with } n = m^3'],
        note: 'Because there exist at most $50$ distinct non-cube positive integers satisfying the divisor and prime constraints, any set $S$ of $51$ distinct integers must contain at least one cube.',
        tag: 'pigeon-51',
        chips: [{ text: '$51 > 50 \\implies \\exists$ perfect cube', tone: 'red', tag: 'pigeon-51' }],
      },
    ],
    takeaway:
      'Keep recent year factorizations ready ($2023 = 7 \\cdot 17^2$, $2024 = 2^3 \\cdot 11 \\cdot 23$, $2025 = 3^4 \\cdot 5^2$, $2026 = 2 \\cdot 1013$): problems fixing $\\tau(n)$ and a finite prime set often yield an exact count of non-powers that triggers Pigeonhole.',
    pitfall:
      'Two counting slips break the pigeonhole bound $50 < 51$. First, do not overcount the symmetric template $p^6 q^{16} r^{16}$ as $5 \\cdot 4 \\cdot 3 = 60$; dividing by $2!$ for the equal exponents $16, 16$ gives $5 \\cdot \\binom{4}{2} = 30$.\n\nSecond, do not miss the two-factor splitting $2023 = 17 \\cdot 119$, which yields the exponent multiset $\\{16, 118\\}$.',
    relations: [
      { kind: 'requires', target: '6/thm-6.2' },
    ],
  },
  {
    id: 'l2.3',
    chapter: 6,
    badge: 'L2.3',
    title: 'ISI UGA 2023, Q15: Product of 27 Divisors',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    isPyq: true,
    priority: 'essential',
    source: 'ISI UGA 2023, Q15',
    page: 233,
    statement:
      'Let $n$ be a positive integer having exactly $27$ positive divisors (including $1$ and $n$). What is the product of all $27$ positive divisors of $n$? **(A)** $n^{13}$  **(B)** $n^{27}$  **(C)** $n^{27/2}$  **(D)** $n^{14}$.',
    hint:
      'Use Theorem 6.3(1) to express the product of all positive divisors of $n$ directly in terms of $\\tau(n) = 27$. Check why an odd divisor count guarantees that the fractional exponent still represents an integer.',
    keyIdea:
      'Apply the divisor-product formula $\\prod_{d \\mid n} d = n^{\\tau(n)/2}$ (Thm 6.3(1)) directly with $\\tau(n) = 27$, and verify that $n^{27/2}$ is indeed an integer because $\\tau(n) = 27$ is odd, forcing $n = m^2$.',
    steps: [
      {
        label: '1. Invoke the divisor-product formula from Thm 6.3(1)',
        math: ['P = \\prod_{d \\mid n} d = n^{\\tau(n)/2} = n^{27/2}'],
        note: 'Instead of guessing what the $27$ divisors look like, pair each $d$ with its partner $n/d$: every pair multiplies to $n$, giving $P^2 = n^{27}$ and hence $P = n^{27/2}$ in one line.',
        isKeyManipulation: true,
        tag: 'prod-27',
        chips: [{ text: '$P = n^{27/2}$', tone: 'blue', tag: 'prod-27' }],
      },
      {
        label: '2. Confirm integrality via odd τ(n) ⇒ n is a square',
        math: ['\\tau(n) = 27 \\text{ (odd)} \\implies n = m^2 \\implies P = (m^2)^{27/2} = m^{27} \\in \\mathbb{N}'],
        note: 'The $26$ divisors other than $\\sqrt{n} = m$ form $13$ complementary pairs each multiplying to $n$, contributing $n^{13}$; multiplying by the unmatched middle divisor $\\sqrt{n} = n^{1/2}$ gives $n^{13} \\cdot n^{1/2} = n^{27/2}$.',
        tag: 'middle-div',
        chips: [{ text: '$n^{13} \\cdot \\sqrt{n} = n^{27/2}$', tone: 'green', tag: 'middle-div' }],
      },
      {
        label: '3. Select the exact MCQ option',
        math: ['\\text{Correct option: (C) } n^{27/2}'],
        note: 'Beware the distractors: option (A), $n^{13}$, drops the unpaired central divisor $\\sqrt{n}$, while option (D), $n^{14}$, overcounts $\\sqrt{n}$ as a full factor of $n$.',
        tag: 'opt-c',
        chips: [{ text: 'Answer: (C) $n^{27/2}$', tone: 'gold', tag: 'opt-c' }],
      },
    ],
    takeaway:
      'Do not be put off by the half-integer exponent $n^{27/2}$: whenever $\\tau(n)$ is odd, $n$ is a perfect square, so $n^{\\tau(n)/2} = (\\sqrt{n})^{\\tau(n)}$ is always an integer.',
    pitfall:
      'Dismissing $n^{27/2}$ as non-integral leads straight to the traps $n^{13}$ or $n^{14}$: whenever $\\tau(n)$ is odd, $n = m^2$ is a perfect square, so $n^{27/2} = m^{27}$ is an integer. Choosing $n^{13}$ drops the unpaired middle divisor $\\sqrt{n}$, whereas $n^{14}$ overcounts it as a full factor of $n$.',
    relations: [
      { kind: 'requires', target: '6/thm-6.3' },
    ],
  },
  {
    id: 'l2.4',
    chapter: 6,
    badge: 'L2.4',
    title: 'ISI 2016 Sample UGA Q72: Sum of Reciprocals of Divisors',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    isPyq: true,
    source: 'ISI 2016 Sample UGA Q72 / 2015 Sample Q27',
    page: 233,
    statement:
      'Let $1 = d_1 < d_2 < \\cdots < d_k = n$ be all the positive divisors of a positive integer $n$. If $d_1 + d_2 + \\cdots + d_k = 72$, what is the value of $\\frac{1}{d_1} + \\frac{1}{d_2} + \\cdots + \\frac{1}{d_k}$? **(A)** $\\frac{1}{72}$  **(B)** $\\frac{k}{72}$  **(C)** $\\frac{72}{n}$  **(D)** Cannot be uniquely determined from the given information.',
    hint:
      'Put the reciprocal sum over the common denominator $n$: as $d_i$ runs over all positive divisors of $n$, what set does $n / d_i$ traverse? Relate the resulting numerator to $d_1 + \\dots + d_k = 72$.',
    keyIdea:
      'Multiply and divide by $n$: since $\\{n/d_i\\}$ is the exact same set of divisors $\\{d_1, \\dots, d_k\\}$, $\\sum_{i=1}^k \\frac{1}{d_i} = \\frac{1}{n}\\sum_{i=1}^k \\frac{n}{d_i} = \\frac{\\sigma(n)}{n} = \\frac{72}{n}$.',
    steps: [
      {
        label: '1. Factor out 1/n from the reciprocal sum',
        math: ['\\sum_{i=1}^k \\frac{1}{d_i} = \\frac{1}{n} \\sum_{i=1}^k \\frac{n}{d_i}'],
        note: 'Pulling $1/n$ outside converts every fraction $1/d_i$ into the integer complementary divisor $n/d_i$.',
        tag: 'pull-n',
        chips: [{ text: '$\\sum 1/d_i = \\frac{1}{n}\\sum (n/d_i)$', tone: 'blue', tag: 'pull-n' }],
      },
      {
        label: '2. Re-index using divisor-set symmetry',
        math: ['\\left\\{\\frac{n}{d_1}, \\frac{n}{d_2}, \\dots, \\frac{n}{d_k}\\right\\} = \\{d_k, d_{k-1}, \\dots, d_1\\} \\implies \\sum_{i=1}^k \\frac{n}{d_i} = \\sigma(n) = 72'],
        note: 'By Thm 6.3(3), the complementary divisors are simply the divisors of $n$ in reverse order, so their sum is still $\\sigma(n) = 72$.',
        isKeyManipulation: true,
        tag: 'sym-72',
        chips: [{ text: '$\\sum (n/d_i) = \\sigma(n) = 72$', tone: 'green', tag: 'sym-72' }],
      },
      {
        label: '3. Verify with actual integers n having σ(n) = 72',
        math: [
          '\\sum_{i=1}^k \\frac{1}{d_i} = \\frac{72}{n} \\quad \\Longrightarrow \\quad \\text{Correct option: (C)}',
          '\\text{Check } n = 30 \\; (\\sigma(30)=72):\\; \\sum_{d\\mid 30} \\frac{1}{d} = \\frac{72}{30} = \\frac{12}{5}; \\quad n = 71:\\; 1 + \\frac{1}{71} = \\frac{72}{71}',
        ],
        note: 'Multiple integers satisfy $\\sigma(n) = 72$ (such as $n = 30, 46, 51, 55, 71$), so the numerical value depends on $n$, which is why option (C) expresses it cleanly as $72/n$.',
        tag: 'verify-30',
        chips: [{ text: 'Answer: (C) $72/n$', tone: 'gold', tag: 'verify-30' }],
      },
    ],
    takeaway:
      'Recognizing $\\sum_{d\\mid n} 1/d = \\sigma(n)/n$ (Thm 6.3(3)) immediately resolves reciprocal-divisor sums without needing the prime factorization of $n$.',
    pitfall:
      'Do not pick option (D), "cannot be uniquely determined", just because several integers such as $n = 30, 46, 51, 55, 71$ satisfy $\\sigma(n) = 72$.\n\nOption (C) is written explicitly in terms of $n$ as $72/n$, which holds for every such $n$. Also avoid inverting the sum naively to $1/72$.',
    relations: [
      { kind: 'requires', target: '6/thm-6.3' },
    ],
  },
  {
    id: 'l2.5',
    chapter: 6,
    badge: 'L2.5',
    title: 'CMI 2019, A1: Iterated Divisor Count Reaching 2',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    isPyq: true,
    priority: 'essential',
    source: 'CMI 2019, A1',
    page: 234,
    statement:
      'For any positive integer $n$, let $\\Phi(n) = \\tau(n)$ be the number of positive divisors of $n$, and define the $k$-th iterate $\\Phi_k(n) = \\underbrace{\\Phi(\\Phi(\\cdots \\Phi}_{k \\text{ times}}(n)\\cdots))$. Find the smallest positive integer $k$ such that $\\Phi_k(2019^{2019}) = 2$.',
    hint:
      'Factor $2019$ completely into primes first (checking primality of the larger cofactor up to its square root), then compute $\\tau(2019^{2019})$ and apply $\\tau$ step by step until you hit $2$, counting transitions carefully.',
    keyIdea:
      'Factor $2019 = 3 \\cdot 673$ carefully (verify $673$ is prime up to $\\sqrt{673} < 26$), then iterate $\\tau$ step-by-step: $2019^{2019} \\to 2020^2 \\to 45 \\to 6 \\to 4 \\to 3 \\to 2$, counting $k = 6$ steps.',
    steps: [
      {
        label: '1. Factor 2019 = 3 · 673 and verify 673 is prime',
        math: ['2019 = 3 \\cdot 673, \\qquad \\lfloor\\sqrt{673}\\rfloor = 25, \\qquad p \\in \\{2,3,5,7,11,13,17,19,23\\} \\implies p \\nmid 673'],
        note: 'Quick checks: $673 = 7\\cdot 96+1$, $11\\cdot 61+2$, $13\\cdot 51+10$, $17\\cdot 39+10$, $19\\cdot 35+8$, $23\\cdot 29+6$. Thus $673$ is prime and $2019^{2019} = 3^{2019} \\cdot 673^{2019}$.',
        isKeyManipulation: true,
        tag: 'factor-2019',
        chips: [{ text: '$2019 = 3 \\cdot 673$ (both prime)', tone: 'blue', tag: 'factor-2019' }],
      },
      {
        label: '2. First two iterates: Φ₁ and Φ₂',
        math: [
          '\\Phi_1(2019^{2019}) = \\tau(3^{2019} \\cdot 673^{2019}) = (2019 + 1)(2019 + 1) = 2020^2',
          '2020 = 2^2 \\cdot 5 \\cdot 101 \\implies 2020^2 = 2^4 \\cdot 5^2 \\cdot 101^2 \\implies \\Phi_2 = (4+1)(2+1)(2+1) = 45',
        ],
        note: 'Double-check $101$ is prime ($\\sqrt{101} \\approx 10$, not divisible by $2, 3, 5, 7$). Thus $\\Phi_2(2019^{2019}) = 5 \\cdot 3 \\cdot 3 = 45$.',
        isKeyManipulation: true,
        tag: 'iter-1-2',
        chips: [{ text: '$2019^{2019} \\to 2020^2 \\to 45$', tone: 'green', tag: 'iter-1-2' }],
      },
      {
        label: '3. Remaining iterates Φ₃ through Φ₆',
        math: [
          '\\Phi_3 = \\tau(45) = \\tau(3^2 \\cdot 5) = 3 \\cdot 2 = 6',
          '\\Phi_4 = \\tau(6) = \\tau(2 \\cdot 3) = 4, \\qquad \\Phi_5 = \\tau(4) = \\tau(2^2) = 3, \\qquad \\Phi_6 = \\tau(3) = 2',
        ],
        note: 'Tracing each iterate: $\\Phi_1 = 2020^2$, $\\Phi_2 = 45$, $\\Phi_3 = 6$, $\\Phi_4 = 4$, $\\Phi_5 = 3$, $\\Phi_6 = 2$ (and $2$ is a fixed point since $\\tau(2) = 2$).',
        tag: 'iter-3-6',
        chips: [{ text: '$45 \\to 6 \\to 4 \\to 3 \\to 2$', tone: 'gold', tag: 'iter-3-6' }],
      },
      {
        label: '4. Conclude minimum k = 6',
        math: ['\\Phi_5(2019^{2019}) = 3 \\ne 2, \\qquad \\Phi_6(2019^{2019}) = 2 \\implies k_{\\min} = 6'],
        note: 'The chain has length $6$: $2019^{2019} \\xrightarrow{1} 2020^2 \\xrightarrow{2} 45 \\xrightarrow{3} 6 \\xrightarrow{4} 4 \\xrightarrow{5} 3 \\xrightarrow{6} 2$.',
        tag: 'ans-k6',
        chips: [{ text: '$k_{\\min} = 6$', tone: 'red', tag: 'ans-k6' }],
      },
    ],
    takeaway:
      'In iterated $\\tau$-chain problems, verify primality of every cofactor up to $\\sqrt{N}$ ($673$ and $101$ here) and count transitions rather than nodes so you do not slip by $1$.',
    pitfall:
      'Two frequent errors in iterated-$\\tau$ problems: counting the $7$ numbers in the sequence $2019^{2019} \\to \\dots \\to 2$ instead of the $6$ applications of $\\Phi$, and skipping the primality check on $673$ or $101$ (if either were composite, $\\Phi_1$ or $\\Phi_2$ would change completely).',
    relations: [
      { kind: 'requires', target: '6/thm-6.2' },
    ],
  },
  {
    id: 'l2.6',
    chapter: 6,
    badge: 'L2.6',
    title: 'CMI 2020, A8: Counting Numbers ≤ 60 With Exactly 6 Divisors',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    isPyq: true,
    priority: 'essential',
    source: 'CMI 2020, A8',
    page: 235,
    statement:
      'How many positive integers $n \\le 60$ have exactly $6$ positive divisors (i.e., $\\tau(n) = 6$)?',
    hint:
      'List the possible exponent patterns giving $\\tau(n) = 6$, namely $p^5$ and $p^2 q$ with distinct primes $p, q$. Count each shape up to $60$ systematically by fixing the squared prime $p$ first.',
    keyIdea:
      'Factor $6 = 6 = 3 \\cdot 2$ to get the only two prime-factorization shapes $p^5$ and $p^2 q$ ($p \\ne q$), then enumerate systematically by $p = 2, 3, 5, 7$ so nothing is missed or counted twice.',
    steps: [
      {
        label: '1. Determine all prime templates for τ(n) = 6',
        math: ['\\tau(n) = 6 = 6 \\text{ or } 3 \\cdot 2 \\implies n = p^5 \\;\\text{ or }\\; n = p^2 q \\quad (p, q \\text{ distinct primes})'],
        note: 'Read $\\tau(n) = (e_1 + 1)(e_2 + 1)\\cdots = 6$ backwards: since $6$ only factors as $6$ or $3 \\cdot 2$ using integers $\\ge 2$, every solution must match either $p^5$ or $p^2 q$.',
        tag: 'templates-6',
        chips: [{ text: '$p^5$ or $p^2 q$', tone: 'blue', tag: 'templates-6' }],
      },
      {
        label: '2. Template 1: n = p⁵ ≤ 60',
        math: ['2^5 = 32 \\le 60, \\qquad 3^5 = 243 > 60 \\implies \\{32\\} \\quad (1 \\text{ integer})'],
        note: 'Fifth powers grow explosively: $2^5 = 32$ fits comfortably below $60$, while the very next prime gives $3^5 = 243 > 60$, so template $p^5$ yields only $32$.',
        tag: 'case-p5',
        chips: [{ text: '$p^5$: $32$ (1)', tone: 'green', tag: 'case-p5' }],
      },
      {
        label: '3. Template 2: n = p²q ≤ 60 organized by p',
        math: [
          'p = 2:\\; 4q \\le 60 \\implies q \\le 15,\\; q \\ne 2 \\implies q \\in \\{3, 5, 7, 11, 13\\} \\implies \\{12, 20, 28, 44, 52\\} \\; (5)',
          'p = 3:\\; 9q \\le 60 \\implies q \\le 6,\\; q \\ne 3 \\implies q \\in \\{2, 5\\} \\implies \\{18, 45\\} \\; (2)',
          'p = 5:\\; 25q \\le 60 \\implies q \\le 2,\\; q \\ne 5 \\implies q = 2 \\implies \\{50\\} \\; (1), \\qquad p \\ge 7:\\; 49 \\cdot 2 = 98 > 60',
        ],
        note: 'Enumerating strictly by the squared prime $p$ guarantees all $p^2 q$ numbers are distinct (since $p$ is uniquely identified as the prime with exponent $2$).',
        isKeyManipulation: true,
        tag: 'case-p2q',
        chips: [{ text: '$p^2 q$: $5 + 2 + 1 = 8$', tone: 'gold', tag: 'case-p2q' }],
      },
      {
        label: '4. Total count',
        math: ['\\text{Total} = 1 + 5 + 2 + 1 = 9 \\qquad (\\{12, 18, 20, 28, 32, 44, 45, 50, 52\\})'],
        note: 'Summing the disjoint cases ($1$ from $p^5$ plus $5 + 2 + 1$ from $p^2 q$) gives exactly $9$ numbers $\\le 60$ with six divisors, with zero overlap or missed cases.',
        tag: 'total-9',
        chips: [{ text: 'Answer: $9$', tone: 'red', tag: 'total-9' }],
      },
    ],
    takeaway:
      'When counting integers of the form $p^2 q \\le N$, loop over the prime with the larger exponent $p$ first ($p \\le \\sqrt{N/2}$) and exclude $q = p$; this keeps the casework short and avoids duplicates.',
    pitfall:
      'Three classic slips in this CMI count: forgetting the $p^5$ template ($n = 32$), failing to exclude $q = p$ inside $p^2 q$ (which falsely includes $2^3 = 8$ and $3^3 = 27$, both having $\\tau = 4$ rather than $6$), or overlooking cases with $q < p$ such as $3^2 \\cdot 2 = 18$ and $5^2 \\cdot 2 = 50$.',
    relations: [
      { kind: 'requires', target: '6/thm-6.2' },
    ],
  },
  {
    id: 'l2.7',
    chapter: 6,
    badge: 'L2.7',
    title: 'Coprime Divisor Ratios',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'Titu 104 Intro #13',
    page: 235,
    statement:
      'Evaluate the sum $S(n) = \\sum_{\\substack{a, b \\ge 1 \\\\ \\gcd(a, b) = 1,\\; ab \\mid n}} \\frac{a}{b}$ for $n = 27000 = 2^3 \\cdot 3^3 \\cdot 5^3$.',
    hint:
      'Check whether $S(n)$ is multiplicative across coprime factors of $n$. On a single prime power $p^e$, notice that $\\gcd(a, b) = 1$ forces either $a = 1$ or $b = 1$, turning $S(p^e)$ into two geometric sums.',
    keyIdea:
      'When a sum ranges over coprime pairs $(a, b)$ with $ab \\mid n$, check whether the sum is multiplicative in $n$. Here $S(n)$ splits across coprime factors, and on a prime power $p^e$, $\\gcd(a, b) = 1$ forces at least one of $a, b$ to be $1$, turning $S(p^e)$ into a symmetric two-sided geometric sum.',
    steps: [
      {
        label: '1. Prove S(n) is multiplicative',
        math: [
          '\\gcd(m, n) = 1,\\; ab \\mid mn,\\; \\gcd(a, b) = 1 \\iff a = a_1 a_2,\\; b = b_1 b_2 \\text{ with } a_1 b_1 \\mid m,\\; a_2 b_2 \\mid n,\\; \\gcd(a_i, b_i) = 1',
          'S(mn) = \\sum \\frac{a_1}{b_1} \\cdot \\frac{a_2}{b_2} = S(m)S(n)',
        ],
        note: 'First note $S(1) = 1/1 = 1$. For $\\gcd(m, n) = 1$, each coprime pair $(a, b)$ with $ab \\mid mn$ splits uniquely into coprime pairs $(a_1, b_1)$ for $m$ and $(a_2, b_2)$ for $n$, factoring the sum completely.',
        isKeyManipulation: true,
        tag: 's-mult',
        chips: [{ text: '$S(mn) = S(m)S(n)$', tone: 'blue', tag: 's-mult' }],
      },
      {
        label: '2. Evaluate S(p^e) on a prime power',
        math: [
          'a b \\mid p^e,\\; \\gcd(a, b) = 1 \\implies (a, b) \\in \\{(1,1)\\} \\cup \\{(p^j, 1)\\}_{j=1}^e \\cup \\{(1, p^j)\\}_{j=1}^e',
          'S(p^e) = \\sum_{j=-e}^{e} p^j = p^{-e} \\sum_{m=0}^{2e} p^m = \\frac{p^{2e+1} - 1}{p^e(p - 1)}',
        ],
        note: 'Since $\\gcd(a, b) = 1$, $p$ cannot divide both $a$ and $b$. Thus $a/b$ visits $p^{-e}, p^{-(e-1)}, \\dots, p^{-1}, 1, p, \\dots, p^e$ exactly once each.',
        isKeyManipulation: true,
        tag: 's-pe',
        chips: [{ text: '$S(p^e) = \\frac{p^{2e+1}-1}{p^e(p-1)}$', tone: 'green', tag: 's-pe' }],
      },
      {
        label: '3. Plug in 27000 = 2³ · 3³ · 5³',
        math: [
          'S(2^3) = \\frac{2^7 - 1}{2^3(1)} = \\frac{127}{8}, \\qquad S(3^3) = \\frac{3^7 - 1}{3^3(2)} = \\frac{2186}{54} = \\frac{1093}{27}',
          'S(5^3) = \\frac{5^7 - 1}{5^3(4)} = \\frac{78124}{500} = \\frac{19531}{125}',
        ],
        note: 'Notice that $\\gcd(p^{2e+1}-1, p^e) = 1$ for every prime $p$, and $p - 1$ divides $p^{2e+1} - 1$ cleanly.',
        tag: 'eval-factors',
        chips: [{ text: '$\\frac{127}{8} \\cdot \\frac{1093}{27} \\cdot \\frac{19531}{125}$', tone: 'gold', tag: 'eval-factors' }],
      },
      {
        label: '4. Multiply the three prime-power factors',
        math: ['S(27000) = \\frac{127 \\cdot 1093 \\cdot 19531}{8 \\cdot 27 \\cdot 125} = \\frac{138811 \\cdot 19531}{27000} = \\frac{2711117641}{27000}'],
        note: 'Check the denominator: $8 \\cdot 27 \\cdot 125 = 27000 = n$, which matches the general identity $S(n) = \\frac{\\sigma(n^2)}{n}$.',
        tag: 'final-ratio',
        chips: [{ text: '$S(n) = \\frac{\\sigma(n^2)}{n} = \\frac{2711117641}{27000}$', tone: 'violet', tag: 'final-ratio' }],
      },
    ],
    takeaway:
      'Notice the underlying identity: $S(p^e) = \\frac{\\sigma(p^{2e})}{p^e}$, so $S(n) = \\frac{\\sigma(n^2)}{n}$ for all $n$. Checking multiplicativity first turns a coupled two-variable divisor sum into a three-factor product.',
    pitfall:
      'Do not double-count the pair $(a, b) = (1, 1)$ when expanding $S(p^e) = 1 + \\sum_{j=1}^e p^j + \\sum_{j=1}^e p^{-j}$, and do not drop the divisibility constraint $ab \\mid n$ (which couples $a$ and $b$ on composite $n$, even though coprimality on $p^e$ forces one of $a, b$ to equal $1$).',
    relations: [
      { kind: 'requires', target: '6/def-6.8' },
      { kind: 'requires', target: '6/thm-6.2' },
    ],
  },
  {
    id: 'l2.8',
    chapter: 6,
    badge: 'L2.8',
    title: 'Totient Floor Summation',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    priority: 'essential',
    source: 'Burton 7.4 #6',
    page: 236,
    statement:
      'Prove that for every positive integer $n \\in \\mathbb{N}$, $\\sum_{d=1}^n \\varphi(d)\\left\\lfloor \\frac{n}{d} \\right\\rfloor = \\frac{n(n + 1)}{2}$.',
    hint:
      'Start from $\\sum_{k=1}^n k = \\frac{n(n + 1)}{2}$, substitute Gauss’s identity $k = \\sum_{d \\mid k} \\varphi(d)$ inside the sum, and swap the order of summation to count multiples of each $d$ up to $n$.',
    keyIdea:
      'Apply the double-counting summation swap to Gauss’s identity $k = \\sum_{d \\mid k} \\varphi(d)$ summed over $k = 1, 2, \\dots, n$.',
    steps: [
      {
        label: '1. Expand each integer k via Gauss’s identity',
        math: ['\\frac{n(n+1)}{2} = \\sum_{k=1}^n k = \\sum_{k=1}^n \\sum_{d \\mid k} \\varphi(d)'],
        note: 'By Thm 6.10, every integer $k \\in \\{1, \\dots, n\\}$ equals the sum of $\\varphi(d)$ over its positive divisors $d \\mid k$.',
        tag: 'gauss-expand',
        chips: [{ text: '$k = \\sum_{d \\mid k} \\varphi(d)$', tone: 'blue', tag: 'gauss-expand' }],
      },
      {
        label: '2. Swap the order of summation',
        math: ['\\sum_{k=1}^n \\sum_{d \\mid k} \\varphi(d) = \\sum_{d=1}^n \\varphi(d) \\sum_{\\substack{1 \\le k \\le n \\\\ d \\mid k}} 1 = \\sum_{d=1}^n \\varphi(d) \\left\\lfloor \\frac{n}{d} \\right\\rfloor'],
        note: 'For each fixed $d \\in \\{1, \\dots, n\\}$, the multiples of $d$ in $\\{1, \\dots, n\\}$ are $d, 2d, \\dots, \\lfloor n/d \\rfloor d$, so $\\varphi(d)$ is counted exactly $\\lfloor n/d \\rfloor$ times.',
        isKeyManipulation: true,
        tag: 'swap-totient',
        chips: [{ text: '$\\sum_{d=1}^n \\varphi(d)\\lfloor n/d \\rfloor = \\frac{n(n+1)}{2}$', tone: 'green', tag: 'swap-totient' }],
      },
      {
        label: '3. Verify on n = 5 and note the general template',
        math: [
          'n = 5:\\; 1(5) + 1(2) + 2(1) + 2(1) + 4(1) = 15 = \\frac{5 \\cdot 6}{2} \\;\\checkmark',
          '\\text{General template: } F = f * \\mathbf{1} \\implies \\sum_{k=1}^n F(k) = \\sum_{d=1}^n f(d)\\left\\lfloor \\frac{n}{d} \\right\\rfloor',
        ],
        note: 'The same two-line swap applies to any Dirichlet identity $F = f * \\mathbf{1}$ (for example, $f = \\mu, F = \\varepsilon$ gives $\\sum_{d=1}^n \\mu(d)\\lfloor n/d \\rfloor = 1$ in L3.5).',
        tag: 'general-swap',
        chips: [{ text: '$\\sum_{k=1}^n F(k) = \\sum_{d=1}^n f(d)\\lfloor n/d \\rfloor$', tone: 'gold', tag: 'general-swap' }],
      },
    ],
    takeaway:
      'Whenever $\\sum_{d=1}^n f(d) \\lfloor n/d \\rfloor$ appears, reverse the summation swap into $\\sum_{k=1}^n (f * \\mathbf{1})(k)$. For $f = \\varphi$, $f * \\mathbf{1} = \\operatorname{id}$ converts it directly to $\\sum_{k=1}^n k = n(n+1)/2$.',
    pitfall:
      'Do not omit the $d = 1$ term $\\varphi(1)\\lfloor n/1 \\rfloor = n$ or try to approximate $\\lfloor n/d \\rfloor$ by $n/d$: dropping the floor destroys the exact double-counting link to Gauss’s identity $\\sum_{d \\mid k} \\varphi(d) = k$.',
    relations: [
      { kind: 'requires', target: '6/thm-6.10' },
      { kind: 'motivates', target: '6/l3.5' },
    ],
  },
  {
    id: 'l2.9',
    chapter: 6,
    badge: 'L2.9',
    title: 'Prime Divisors of Generalized Fermat Numbers',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    priority: 'essential',
    source: 'Burton 11.4 / Titu 104 Intro #49',
    page: 237,
    statement:
      '(a) Let $a \\ge 1$ and $n \\ge 1$ be integers, and let $p$ be any odd prime divisor of $a^{2^n} + 1$. Prove that $p \\equiv 1 \\pmod{2^{n+1}}$. (b) Deduce that for every integer $n \\ge 1$, there are infinitely many primes congruent to $1 \\pmod{2^{n+1}}$.',
    hint:
      'In (a), square $a^{2^n} \\equiv -1 \\pmod{p}$ to pin down the exact multiplicative order of $a$ modulo $p$ and apply Fermat’s Little Theorem. In (b), imitate Euclid’s proof by setting $a = 2 p_1 \\cdots p_k$ in $a^{2^n} + 1$.',
    keyIdea:
      'From $a^{2^n} \\equiv -1 \\pmod{p}$, squaring yields $a^{2^{n+1}} \\equiv 1 \\pmod{p}$, which pins $\\operatorname{ord}_p(a) = 2^{n+1}$ and hence $2^{n+1} \\mid (p - 1)$. For infinitude, apply part (a) to $a = 2\\,p_1 \\cdots p_k$ inside $a^{2^n} + 1$.',
    steps: [
      {
        label: '1. Pin the multiplicative order of a modulo p',
        math: [
          'p \\mid (a^{2^n} + 1) \\implies a^{2^n} \\equiv -1 \\pmod{p} \\implies a^{2^{n+1}} \\equiv 1 \\pmod{p}',
          'd := \\operatorname{ord}_p(a) \\implies d \\mid 2^{n+1}, \\quad d \\nmid 2^n \\;(\\text{since } -1 \\not\\equiv 1 \\pmod{p})',
        ],
        note: 'Because $p$ is odd, $-1 \\not\\equiv 1 \\pmod{p}$, and $\\gcd(a, p) = 1$ since $p \\mid (a^{2^n} + 1)$. The only positive divisor of $2^{n+1}$ that does not divide $2^n$ is $2^{n+1}$ itself.',
        isKeyManipulation: true,
        tag: 'ord-exact',
        chips: [{ text: '$\\operatorname{ord}_p(a) = 2^{n+1}$', tone: 'blue', tag: 'ord-exact' }],
      },
      {
        label: '2. Apply Fermat’s Little Theorem to get p ≡ 1 (mod 2^(n+1))',
        math: ['a^{p-1} \\equiv 1 \\pmod{p} \\implies \\operatorname{ord}_p(a) \\mid (p - 1) \\implies 2^{n+1} \\mid (p - 1) \\implies p \\equiv 1 \\pmod{2^{n+1}}'],
        note: 'Remark: when $a = 2$ and $n \\ge 2$, $8 \\mid (p-1)$ further upgrades this to $p \\equiv 1 \\pmod{2^{n+2}}$ via $\\left(\\frac{2}{p}\\right) = 1$ (Thm 6.7).',
        isKeyManipulation: true,
        tag: 'fermat-mod',
        chips: [{ text: '$p \\equiv 1 \\pmod{2^{n+1}}$', tone: 'green', tag: 'fermat-mod' }],
      },
      {
        label: '3. Part (b): Euclid-style construction for infinitude',
        math: ['\\text{Assume finitely many } p_1, \\dots, p_k \\equiv 1 \\pmod{2^{n+1}} \\; (k \\ge 0). \\quad \\text{Set } N = \\bigl(2\\, p_1 p_2 \\cdots p_k\\bigr)^{2^n} + 1'],
        note: 'Following Euclid’s argument (taking the empty product as $1$ if $k = 0$, so $N = 2^{2^n} + 1 \\ge 5 > 1$), setting $N = (2p_1\\cdots p_k)^{2^n} + 1$ guarantees that $N > 1$ is odd and coprime to every listed prime $p_i$, so any prime divisor $q \\mid N$ lies outside the list.',
        isKeyManipulation: true,
        tag: 'euclid-N',
        chips: [{ text: '$N = (2p_1\\cdots p_k)^{2^n} + 1$', tone: 'gold', tag: 'euclid-N' }],
      },
      {
        label: '4. Derive a new prime q ≡ 1 (mod 2^(n+1))',
        math: ['q \\mid N \\xrightarrow{\\text{part (a)}} q \\equiv 1 \\pmod{2^{n+1}}, \\qquad N \\equiv 1 \\pmod{p_i} \\implies q \\notin \\{p_1, \\dots, p_k\\}'],
        note: 'This contradicts the assumption that $p_1, \\dots, p_k$ exhaust all primes congruent to $1 \\pmod{2^{n+1}}$, giving an elementary special case of Dirichlet’s theorem.',
        tag: 'inf-primes',
        chips: [{ text: '$\\infty$ primes $\\equiv 1 \\pmod{2^{n+1}}$', tone: 'violet', tag: 'inf-primes' }],
      },
    ],
    takeaway:
      'Keep this two-step pattern ready: any odd prime dividing $a^{2^n} + 1$ satisfies $\\operatorname{ord}_p(a) = 2^{n+1} \\mid (p - 1)$, and choosing $a = 2\\prod p_i$ yields infinitely many primes $\\equiv 1 \\pmod{2^{n+1}}$ by elementary order arithmetic.',
    pitfall:
      'Part (a) requires $p$ to be an odd prime: for odd $a$, the prime $p = 2$ divides $a^{2^n} + 1$ even though $2 \\not\\equiv 1 \\pmod{2^{n+1}}$.\n\nThat is why part (b) includes the factor $2$ in $a = 2 p_1 \\cdots p_k$. Making $a$ even ensures $N = a^{2^n} + 1$ is odd, so every prime divisor $q \\mid N$ is odd and meets the hypothesis above.',
  },
  {
    id: 'l3.1',
    chapter: 6,
    badge: 'L3.1',
    title: 'Divisor-Count Fourth Power',
    kind: 'L3',
    stage: 'L3',
    mode: 'algebraic',
    source: 'Ireland 1999 / Titu 104 Adv #19',
    page: 237,
    bookFigure: 'Fig 6.4 · Per-Prime Phase Table for R(p, b) = p^b/(4b + 1)',
    statement:
      'Find all positive integers $m$ such that $m = \\tau(m)^4$.',
    hint:
      'Since $m$ is a fourth power, write $m = \\prod p_i^{4b_i}$ and take fourth roots to rewrite the equation as $\\prod \\frac{p_i^{b_i}}{4b_i + 1} = 1$. Rule out $p = 2$ by parity, then find which pairs $(p, b)$ make $\\frac{p^b}{4b + 1} \\le 1$.',
    keyIdea:
      'Because $m = \\tau(m)^4$ is a fourth power, write $m = \\prod p_i^{4b_i}$ and take fourth roots to obtain $\\prod \\frac{p_i^{b_i}}{4b_i + 1} = 1$. Parity eliminates $p = 2$ since every $4b_i + 1$ is odd, and for odd primes only $(3, 1)$ falls below $1$, pinning all four solutions $\\{1, 625, 6561, 4100625\\}$.',
    steps: [
      {
        label: '1. Fourth-power form and parity elimination of p = 2',
        math: [
          'm = \\tau(m)^4 \\implies m = \\prod_{i=1}^r p_i^{4b_i} \\; (b_i \\ge 1) \\implies \\prod_{i=1}^r p_i^{b_i} = \\tau(m) = \\prod_{i=1}^r (4b_i + 1)',
          '\\text{Every } 4b_i + 1 \\text{ is odd} \\implies 2 \\nmid m \\implies p_i \\ge 3 \\;\\forall i',
        ],
        note: 'Taking the $4$-th root gives $\\prod p_i^{b_i} = \\prod (4b_i + 1)$. Because every factor $4b_i + 1$ is odd, the left-hand side must be odd, immediately ruling out $p = 2$.',
        isKeyManipulation: true,
        tag: 'kill-p2',
        chips: [
          { text: '$\\prod p_i^{b_i} = \\prod (4b_i + 1)$', tone: 'blue', tag: 'kill-p2' },
          { text: '$2 \\nmid m$', tone: 'red', tag: 'kill-p2' },
        ],
      },
      {
        label: '2. Per-prime phase table for R(p, b) = p^b / (4b + 1)',
        math: [
          'R(p, b) := \\frac{p^b}{4b + 1}, \\qquad \\prod_{i=1}^r R(p_i, b_i) = 1',
          'R(3, 1) = \\frac{3}{5} < 1, \\quad R(3, 2) = 1, \\quad R(5, 1) = 1; \\qquad \\text{all other } (p \\ge 3, b \\ge 1) \\text{ have } R(p, b) > 1',
        ],
        note: 'Check growth: $R(3, 3) = 27/13 > 1$, $R(5, 2) = 25/9 > 1$, and for $p \\ge 7$, $R(p, 1) = p/5 \\ge 7/5 > 1$; incrementing $b \\to b+1$ multiplies $p^b$ by $p \\ge 3$ while multiplying $4b+1$ by at most $9/5 < 2$, so $R(p, b)$ increases strictly for $b \\ge 1$.',
        isKeyManipulation: true,
        tag: 'phase-table',
        chips: [{ text: 'Only $R(3,1) = 3/5 < 1$', tone: 'green', tag: 'phase-table' }],
      },
      {
        label: '3. Case 1: Every active prime satisfies R(pᵢ, bᵢ) = 1',
        math: [
          'R(p, b) = 1 \\iff (p, b) \\in \\{(3, 2),\\, (5, 1)\\}',
          'm \\in \\bigl\\{1,\\; 5^4 = 625,\\; 3^8 = 6561,\\; 3^8 \\cdot 5^4 = 4100625\\bigr\\}',
        ],
        note: 'If $(3, 1)$ does not occur, every factor satisfies $R(p_i, b_i) \\ge 1$, so every active prime must hit $R = 1$ exactly, yielding the $2^2 = 4$ subsets of $\\{(3, 2), (5, 1)\\}$.',
        isKeyManipulation: true,
        tag: 'case-eq1',
        chips: [{ text: '$m \\in \\{1, 625, 6561, 4100625\\}$', tone: 'gold', tag: 'case-eq1' }],
      },
      {
        label: '4. Case 2: (3, 1) occurs, forcing remaining product = 5/3 (impossible)',
        math: [
          'R(3, 1) = \\frac{3}{5} \\implies \\prod_{\\substack{p_i \\ge 5 \\\\ R(p_i, b_i) > 1}} R(p_i, b_i) = \\frac{5}{3}',
          '\\min_{\\substack{p \\ge 5 \\\\ R > 1}} R(p, b) = R(7, 1) = \\frac{7}{5}, \\qquad \\left(\\frac{7}{5}\\right)^2 = \\frac{49}{25} > \\frac{5}{3} \\implies \\text{at most } 1 \\text{ factor } > 1',
        ],
        note: 'Because $p = 3$ is already used by $(3, 1)$, every other active prime satisfies $p \\ge 5$, making $R(7, 1) = 7/5$ the smallest possible factor exceeding $1$. Since $(7/5)^2 = 49/25 > 5/3$, at most one prime $p \\ge 5$ can have $R(p, b) > 1$, forcing $R(p, b) = 5/3$.\n\nClearing denominators gives $3 p^b = 5(4b + 1)$, forcing $p = 5$ and $3 \\cdot 5^{b-1} = 4b + 1$. This fails for all $b \\ge 2$: at $b = 2$ we already get $15 > 9$, and each step in $b$ multiplies the left-hand side by $5$ while adding $4$ to the right-hand side.',
        isKeyManipulation: true,
        tag: 'case-lt1',
        chips: [{ text: '$R(p,b) = 5/3$ has no solution', tone: 'violet', tag: 'case-lt1' }],
      },
      {
        label: '5. Verify all four solutions',
        math: [
          'm = 1:\\; 1^4 = 1, \\qquad m = 625 = 5^4:\\; 5^4 = 625',
          'm = 6561 = 3^8:\\; 9^4 = 6561, \\qquad m = 4100625 = 3^8 \\cdot 5^4:\\; (9 \\cdot 5)^4 = 45^4 = 4100625',
        ],
        note: 'Plugging all four surviving candidates back into $m = \\tau(m)^4$ confirms every one works ($1, 5^4, 3^8, 3^8 5^4$), and our prime-power bounds guarantee no fifth solution can exist.',
        tag: 'verify-4',
        chips: [{ text: '$m \\in \\{1, 625, 6561, 4100625\\}$', tone: 'red', tag: 'verify-4' }],
      },
    ],
    takeaway:
      'When an equation equates $m$ to a power of $\\tau(m)$, normalize it to $\\prod R(p_i, b_i) = 1$, eliminate $p = 2$ by parity, and use the smallest factor exceeding $1$ ($R(7,1) = 7/5$) to bound how many factors above $1$ can appear.',
    pitfall:
      'Do not omit the empty-product solution $m = 1$ ($\\tau(1)^4 = 1$) or the combined product $m = 3^8 \\cdot 5^4 = 4100625$ once $R(3, 2) = R(5, 1) = 1$ are identified, and do not skip Case 2: proving that $R(3, 1) = 3/5 < 1$ cannot be balanced by any factors exceeding $1$ is essential to rule out further solutions.',
    relations: [
      { kind: 'requires', target: '6/thm-6.2' },
    ],
  },
  {
    id: 'l3.2',
    chapter: 6,
    badge: 'L3.2',
    title: 'Ratio τ(n²)/τ(n): IMO 1998, P3',
    kind: 'L3',
    stage: 'L3',
    mode: 'algebraic',
    source: 'IMO 1998, P3 / Titu 104 Adv #51',
    page: 239,
    statement:
      'For any positive integer $n$, let $\\tau(n)$ denote the number of positive divisors of $n$. Determine all positive integers $k$ such that $\\frac{\\tau(n^2)}{\\tau(n)} = k$ for some positive integer $n$.',
    hint:
      'Observe first that $\\tau(n^2) = \\prod (2e_i + 1)$ is odd, so $k$ must be odd. For sufficiency, factor $k + 1 = 2^s u$ ($u$ odd) and design a chain of exponents whose ratios $\\frac{2e_j + 1}{e_j + 1}$ telescope to $k / u$.',
    keyIdea:
      'Since $\\tau(n^2) = \\prod (2e_i + 1)$ is odd, $k$ must be odd. To construct every odd $k$ by strong induction, write $k + 1 = 2^s u$ with $u$ odd and build a telescoping product of ratios $\\frac{2y - 1}{y}$ equal to $k/u$.\n\nSetting $y_s = (2^s - 1)u$ and iterating $y_{j-1} = 2y_j - 1$ makes $\\prod_{j=1}^s \\frac{2y_j - 1}{y_j} = \\frac{y_0}{y_s} = \\frac{k}{u}$.',
    steps: [
      {
        label: '1. Necessity: k must be an odd positive integer',
        math: ['n = \\prod_{i=1}^r p_i^{e_i} \\implies k = \\frac{\\tau(n^2)}{\\tau(n)} = \\prod_{i=1}^r \\frac{2e_i + 1}{e_i + 1}'],
        note: 'Since $\\tau(n^2) = \\prod_{i=1}^r (2e_i + 1)$ is a product of odd integers, $\\tau(n^2)$ is odd. Because $k \\mid \\tau(n^2)$, $k$ must be an odd positive integer.',
        isKeyManipulation: true,
        tag: 'k-odd',
        chips: [{ text: '$\\tau(n^2)$ odd $\\implies k$ odd', tone: 'blue', tag: 'k-odd' }],
      },
      {
        label: '2. Reformulate sufficiency using exponents eᵢ = yᵢ − 1',
        math: ['y_i := e_i + 1 \\ge 2 \\implies \\frac{2e_i + 1}{e_i + 1} = \\frac{2y_i - 1}{y_i}'],
        note: 'Since there are infinitely many primes, any finite multiset of integers $y_1, \\dots, y_r \\ge 2$ can be assigned to distinct primes $p_1, \\dots, p_r$ with exponents $e_i = y_i - 1 \\ge 1$. Moreover, if $n_1, n_2$ are coprime, the ratio is multiplicative: $f(n_1 n_2) = f(n_1)f(n_2)$.',
        tag: 'y-reform',
        chips: [{ text: '$k = \\prod \\frac{2y_i - 1}{y_i}$ ($y_i \\ge 2$)', tone: 'green', tag: 'y-reform' }],
      },
      {
        label: '3. Strong induction: factor k + 1 = 2^s u and define telescoping chain',
        math: [
          '\\text{Base } k = 1:\\; n = 1. \\qquad \\text{For odd } k \\ge 3,\\; \\text{write } k + 1 = 2^s u \\; (s \\ge 1,\\; u \\text{ odd})',
          'y_s := (2^s - 1)u, \\qquad y_{j-1} := 2y_j - 1 \\quad (j = s, s-1, \\dots, 1)',
        ],
        note: 'Since $k = 2^s u - 1 \\ge 3$, either $s \\ge 2$ or $u \\ge 3$, so $y_s = (2^s - 1)u \\ge 3$, and $y_{j-1} = 2y_j - 1 > y_j \\ge 3$ for all $j = 1, \\dots, s$. Every $y_j$ is an integer $\\ge 3$.',
        isKeyManipulation: true,
        tag: 'chain-def',
        chips: [{ text: '$y_s = (2^s-1)u,\\; y_{j-1} = 2y_j - 1$', tone: 'gold', tag: 'chain-def' }],
      },
      {
        label: '4. Compute y₀ = k(2ˢ − 1) and telescope the product to k/u',
        math: [
          'y_{j-1} - 1 = 2(y_j - 1) \\implies y_0 - 1 = 2^s(y_s - 1) = 2^s u(2^s - 1) - 2^s = (k+1)(2^s - 1) - 2^s = k(2^s - 1) - 1',
          '\\prod_{j=1}^s \\frac{2y_j - 1}{y_j} = \\prod_{j=1}^s \\frac{y_{j-1}}{y_j} = \\frac{y_0}{y_s} = \\frac{k(2^s - 1)}{(2^s - 1)u} = \\frac{k}{u}',
        ],
        note: 'Adding $1$ gives $y_0 = k(2^s - 1)$, so the product of $s$ fractions telescopes to $y_0 / y_s = k / u$.',
        isKeyManipulation: true,
        tag: 'telescope-ku',
        chips: [{ text: '$\\prod_{j=1}^s \\frac{2y_j-1}{y_j} = \\frac{k}{u}$', tone: 'violet', tag: 'telescope-ku' }],
      },
      {
        label: '5. Close strong induction (u < k) with fresh primes',
        math: [
          'u = \\frac{k + 1}{2^s} \\le \\frac{k + 1}{2} < k \\; (k \\ge 3) \\xrightarrow{\\text{IH}} \\exists\\, m:\\; \\frac{\\tau(m^2)}{\\tau(m)} = u',
          'n := m \\prod_{j=1}^s p_j^{y_j - 1} \\; (p_j \\nmid m) \\implies \\frac{\\tau(n^2)}{\\tau(n)} = u \\cdot \\frac{k}{u} = k',
        ],
        note: 'For example, $k = 7$ ($s=3, u=1$) gives $y_3 = 7, y_2 = 13, y_1 = 25$ and $\\frac{49}{25}\\cdot\\frac{25}{13}\\cdot\\frac{13}{7} = 7$ via $n = 2^{24}\\cdot 3^{12}\\cdot 5^6$. Thus all odd positive integers $k$ are achievable.',
        tag: 'ind-close',
        chips: [{ text: 'All odd $k \\in \\mathbb{N}$', tone: 'red', tag: 'ind-close' }],
      },
    ],
    takeaway:
      'To build an arbitrary odd integer $k$ as a product of fractions $\\frac{2y-1}{y}$, shift to $y - 1 \\mapsto 2(y - 1)$: iterating $y \\mapsto 2y - 1$ $s$ times scales $y_s - 1$ by $2^s$ to absorb the $2$-part of $k + 1 = 2^s u$.',
    pitfall:
      'Two technical checks in the induction cannot be skipped. First, choose the fresh primes $p_1, \\dots, p_s$ coprime to $m$ so $\\tau(n^2)/\\tau(n)$ multiplies as $u \\cdot (k/u)$; reusing a prime dividing $m$ alters its exponent instead of multiplying ratios.\n\nSecond, verify $y_j \\ge 2$ so that every new prime exponent $e_j = y_j - 1$ is positive.',
    relations: [
      { kind: 'requires', target: '6/thm-6.2' },
    ],
  },
  {
    id: 'l3.3',
    chapter: 6,
    badge: 'L3.3',
    title: 'Exponential Divisor Explosion: IMO 2002 Shortlist N3',
    kind: 'L3',
    stage: 'L3',
    mode: 'algebraic',
    source: 'IMO 2002 Shortlist N3 / Titu 104 Adv #48',
    page: 240,
    statement:
      'Let $p_1, p_2, \\dots, p_n$ be distinct primes greater than $3$. Prove that $2^{p_1 p_2 \\cdots p_n} + 1$ has at least $4^n$ positive divisors, i.e., $\\tau\\bigl(2^{p_1 p_2 \\cdots p_n} + 1\\bigr) \\ge 4^n$.',
    hint:
      'Ask what factor you gain when stepping from $P = p_1 \\cdots p_{n-1}$ to $Pp$: write $2^{Pp} + 1 = (2^P + 1)B$, strip any shared divisor $\\gcd(2^P + 1, B)$, and show the coprime quotient still splits into at least two prime factors so $\\tau$ multiplies by at least $4$.',
    keyIdea:
      'Induct on $n$: write $2^{Pp} + 1 = (2^P + 1) B$, strip $d = \\gcd(2^P + 1, B) \\in \\{1, p\\}$ to get $B\' = B/d$ coprime to $2^P + 1$, and prove $B\'$ has at least $2$ distinct prime factors (so $\\tau(B\') \\ge 4$) by comparing $m_p = (2^p+1)/3 \\mid B\'$ and its LTE-bounded prime powers against the size of $B\'$.',
    steps: [
      {
        label: '1. Base case n = 1 and two helper claims (GCD & odd-prime LTE)',
        math: [
          'n = 1:\\; p_1 \\ge 5 \\implies v_3(2^{p_1} + 1) = v_3(3) + v_3(p_1) = 1,\\; \\frac{2^{p_1}+1}{3} \\ge 11 > 1 \\implies \\tau(2^{p_1}+1) \\ge 4',
          '\\text{Claim A (odd } a,b\\text{): } \\gcd(2^a+1, 2^b+1) = 2^{\\gcd(a,b)}+1; \\qquad \\text{Claim B (LTE, } q \\text{ odd prime, } m \\text{ odd, } q \\nmid x, y\\text{): } q \\mid (x+y) \\implies v_q(x^m+y^m) = v_q(x+y)+v_q(m)',
        ],
        note: 'For $n = 1$, $3 \\parallel (2^{p_1} + 1)$ and the cofactor $(2^{p_1}+1)/3 \\ge 11$ supplies a second prime factor $q \\ne 3$, so $\\tau(2^{p_1} + 1) \\ge 2 \\cdot 2 = 4$. Claim A follows from Chapter 1’s WE 1.25 / index descent, and Claim B is odd-prime LTE for odd $m$.',
        tag: 'base-claims',
        chips: [{ text: '$\\gcd(2^a+1, 2^b+1) = 2^{\\gcd(a,b)}+1$', tone: 'blue', tag: 'base-claims' }],
      },
      {
        label: '2. Inductive step: factor A^p + 1 = (A + 1)B and strip d = gcd(A+1, B)',
        math: [
          'P := p_1 \\cdots p_{n-1},\\; p := p_n,\\; A := 2^P \\implies 2^{Pp} + 1 = (A + 1)B, \\quad B = \\sum_{j=0}^{p-1} (-1)^{p-1-j} A^j',
          'A \\equiv -1 \\pmod{A+1} \\implies B \\equiv p \\pmod{A+1} \\implies d := \\gcd(A+1, B) \\in \\{1, p\\}',
        ],
        note: 'If $d = p$, then $p \\mid (A + 1)$, so by odd-prime LTE $v_p(A^p + 1) = v_p(A + 1) + v_p(p) = v_p(A + 1) + 1$, giving $p \\parallel B$. Hence $B\' := B / d$ always satisfies $\\gcd(A + 1, B\') = 1$.',
        isKeyManipulation: true,
        tag: 'strip-d',
        chips: [{ text: '$\\gcd(A+1, B\') = 1,\\; d \\in \\{1, p\\}$', tone: 'green', tag: 'strip-d' }],
      },
      {
        label: '3. Show mₚ = (2ᵖ + 1)/3 divides B′ and cap all primes dividing mₚ',
        math: [
          'm_p := \\frac{2^p + 1}{3} \\ge 11, \\quad \\gcd(A + 1, 2^p + 1) = 2^{\\gcd(P, p)} + 1 = 3 \\implies \\gcd(A + 1, m_p) = 1 \\implies m_p \\mid B\'',
          'q \\mid m_p \\implies v_q(B\') = v_q(2^{Pp}+1) = v_q(2^p+1) + v_q(P) = v_q(m_p) + v_q(P) \\implies R := \\prod_{q \\mid m_p} q^{v_q(B\')} \\le m_p P',
        ],
        note: 'Since $p > 3$ is odd, $v_3(2^p + 1) = v_3(3) + v_3(p) = 1$ gives $3 \\nmid m_p$, so $\\gcd(A + 1, 2^p + 1) = 3$ forces $\\gcd(A + 1, m_p) = 1$. Also $p \\nmid m_p$ because $2^p + 1 \\equiv 3 \\not\\equiv 0 \\pmod{p}$, confirming $m_p \\mid B\'$.\n\nThe product $R$ collects every prime power in $B\'$ whose prime divides $m_p$, and LTE bounds $R \\le m_p P < 2^p \\cdot 2^P = 2^{P+p}$.',
        isKeyManipulation: true,
        tag: 'cap-R',
        chips: [{ text: '$R \\le m_p P < 2^{P+p}$', tone: 'gold', tag: 'cap-R' }],
      },
      {
        label: '4. Size comparison forces a second prime factor in B′ ⇒ τ(B′) ≥ 4',
        math: [
          'B\' = \\frac{2^{Pp}+1}{d(2^P+1)} > \\frac{2^{Pp}}{2^p \\cdot 2^{P+1}} = 2^{Pp - P - p - 1}',
          '(Pp - P - p - 1) - (P + p) = (P - 2)(p - 2) - 5 \\ge (5 - 2)(7 - 2) - 5 = 10 > 0 \\implies B\' > 2^{P+p} > R',
        ],
        note: 'Since $P$ and $p$ are distinct odd numbers $\\ge 5$ (each a product of primes $> 3$), $\\{P, p\\} \\ge \\{5, 7\\}$, giving $B\' / R > 1$. Therefore $B\'$ contains at least one prime $q_1 \\mid m_p$ and a second prime $q_2 \\mid (B\'/R)$ with $q_2 \\nmid m_p$, so $\\tau(B\') \\ge 4$.',
        isKeyManipulation: true,
        tag: 'size-gap',
        chips: [{ text: '$B\' > R \\implies \\omega(B\') \\ge 2 \\implies \\tau(B\') \\ge 4$', tone: 'violet', tag: 'size-gap' }],
      },
      {
        label: '5. Complete the induction',
        math: ['\\tau(2^{Pp} + 1) = \\tau\\bigl((A+1) d B\'\\bigr) \\ge \\tau(A+1)\\,\\tau(B\') \\ge 4^{n-1} \\cdot 4 = 4^n'],
        note: 'Because $\\gcd(A+1, B\') = 1$ and $d \\mid (A+1)$ can only increase exponents of primes already in $A+1$, $\\tau((A+1)dB\') \\ge \\tau(A+1)\\tau(B\') \\ge 4^n$.',
        tag: 'ind-done',
        chips: [{ text: '$\\tau(2^{p_1\\cdots p_n} + 1) \\ge 4^n$', tone: 'red', tag: 'ind-done' }],
      },
    ],
    takeaway:
      'To prove a cyclotomic cofactor $B\'$ has at least two distinct prime factors (giving $\\tau(B\') \\ge 4$), extract one known divisor $m_p \\mid B\'$, bound all $m_p$-prime powers in $B\'$ via LTE ($R \\le m_p P$), and compare $B\'$ against $R$ by size.',
    pitfall:
      'Do not assume $B = (2^{Pp} + 1)/(2^P + 1)$ is coprime to $2^P + 1$. Whenever $p \\mid (2^P + 1)$, such as $p = 11$ dividing $2^5 + 1 = 33$, $p$ divides both factors, so you must strip $d = \\gcd(2^P + 1, B) \\in \\{1, p\\}$ via LTE before using multiplicativity of $\\tau$.\n\nAlso note why $p_i > 3$ is needed: $2^3 + 1 = 9$ has only $\\tau(9) = 3 < 4^1$ divisors.',
    relations: [
      { kind: 'requires', target: '6/thm-6.2' },
    ],
  },
  {
    id: 'l3.4',
    chapter: 6,
    badge: 'L3.4',
    title: 'Von Mangoldt Function & Convolution Triple',
    kind: 'L3',
    stage: 'L3',
    mode: 'algebraic',
    source: 'MONT Ch. 3 / Burton 6.2 #6',
    page: 241,
    statement:
      'Define the **von Mangoldt function** $\\Lambda : \\mathbb{N} \\to \\mathbb{R}$ by $\\Lambda(n) = \\ln p$ if $n = p^k$ for a prime $p$ and integer $k \\ge 1$, and $\\Lambda(n) = 0$ otherwise. Prove: (a) $\\sum_{d \\mid n} \\Lambda(d) = \\ln n$ for all $n \\in \\mathbb{N}$, and deduce by Möbius inversion that $\\Lambda(n) = -\\sum_{d \\mid n} \\mu(d)\\ln d$; (b) prove the Dirichlet convolution triple identities $\\varphi * \\tau = \\sigma$ and $\\varphi * \\sigma = \\operatorname{id} * \\operatorname{id} = \\operatorname{id} \\cdot \\tau$ (i.e., $(\\varphi * \\sigma)(n) = n\\,\\tau(n)$).',
    hint:
      'In (a), expand $\\ln n = \\sum e_i \\ln p_i$ and group the prime-power divisors of $n$ by prime base before inverting with Theorem 6.15. In (b), rewrite $\\tau, \\sigma,$ and $\\varphi$ in terms of $\\mathbf{1}, \\operatorname{id},$ and $\\mu$ under convolution.',
    keyIdea:
      'For (a), each prime power $p_i^{e_i} \\parallel n$ has exactly $e_i$ prime-power divisors $p_i, p_i^2, \\dots, p_i^{e_i}$, each contributing $\\ln p_i$ for a total of $e_i \\ln p_i$; Möbius inversion + $\\sum \\mu(d) = 0$ then simplifies $\\Lambda(n)$. For (b), expand $\\tau, \\sigma, \\varphi$ in the Dirichlet ring $(\\mathcal{A}, +, *)$.',
    steps: [
      {
        label: '1. Part (a): Sum Λ(d) over all prime-power divisors of n',
        math: ['n = \\prod_{i=1}^r p_i^{e_i} \\implies \\sum_{d \\mid n} \\Lambda(d) = \\sum_{i=1}^r \\sum_{k=1}^{e_i} \\Lambda(p_i^k) = \\sum_{i=1}^r \\sum_{k=1}^{e_i} \\ln p_i = \\sum_{i=1}^r e_i \\ln p_i = \\ln n'],
        note: 'Non-prime-power divisors contribute $0$, and for $n = 1$ the empty sum is $0 = \\ln 1$. Thus $\\Lambda * \\mathbf{1} = \\ln$, the logarithmic form of unique prime factorization.',
        isKeyManipulation: true,
        tag: 'mangoldt-sum',
        chips: [{ text: '$\\Lambda * \\mathbf{1} = \\ln$', tone: 'blue', tag: 'mangoldt-sum' }],
      },
      {
        label: '2. Invert via Möbius Inversion (Thm 6.15) to isolate −∑ μ(d) ln d',
        math: [
          '\\Lambda(n) = (\\ln * \\mu)(n) = \\sum_{d \\mid n} \\mu(d)\\,\\ln\\!\\left(\\frac{n}{d}\\right) = (\\ln n)\\underbrace{\\sum_{d \\mid n} \\mu(d)}_{\\varepsilon(n)} - \\sum_{d \\mid n} \\mu(d)\\ln d',
          '\\Lambda(n) = -\\sum_{d \\mid n} \\mu(d)\\ln d \\qquad (\\forall n \\ge 1)',
        ],
        note: 'For $n > 1$, $\\sum_{d \\mid n} \\mu(d) = 0$ eliminates the $\\ln n$ term; for $n = 1$, $(\\ln 1)\\varepsilon(1) = 0$ as well. Hence $\\Lambda(n) = -\\sum_{d\\mid n} \\mu(d)\\ln d$ holds for all $n \\ge 1$.',
        isKeyManipulation: true,
        tag: 'mangoldt-inv',
        chips: [{ text: '$\\Lambda(n) = -\\sum_{d \\mid n} \\mu(d)\\ln d$', tone: 'green', tag: 'mangoldt-inv' }],
      },
      {
        label: '3. Part (b): Dirichlet ring derivation of φ ∗ τ = σ and φ ∗ σ = n τ(n)',
        math: [
          '\\varphi * \\tau = \\varphi * (\\mathbf{1} * \\mathbf{1}) = (\\varphi * \\mathbf{1}) * \\mathbf{1} = \\operatorname{id} * \\mathbf{1} = \\sigma',
          '\\varphi * \\sigma = \\varphi * (\\mathbf{1} * \\operatorname{id}) = (\\varphi * \\mathbf{1}) * \\operatorname{id} = \\operatorname{id} * \\operatorname{id}',
        ],
        note: 'By Gauss’s identity $\\varphi * \\mathbf{1} = \\operatorname{id}$ (Thm 6.10) and associativity and commutativity of $*$ from Thm 6.12 (see Thm 6.16), both convolutions simplify directly to $\\sigma$ and $\\operatorname{id} * \\operatorname{id}$ without prime-power casework.',
        isKeyManipulation: true,
        tag: 'conv-triple',
        chips: [
          { text: '$\\varphi * \\tau = \\sigma$', tone: 'gold', tag: 'conv-triple' },
          { text: '$\\varphi * \\sigma = \\operatorname{id} * \\operatorname{id}$', tone: 'violet', tag: 'conv-triple' },
        ],
      },
      {
        label: '4. Evaluate (id ∗ id)(n) = n τ(n) and verify at n = 6',
        math: [
          '(\\operatorname{id} * \\operatorname{id})(n) = \\sum_{d \\mid n} d \\cdot \\frac{n}{d} = \\sum_{d \\mid n} n = n\\,\\tau(n)',
          'n = 6:\\; \\sum_{d \\mid 6} \\varphi(d)\\sigma(6/d) = 1(12) + 1(4) + 2(3) + 2(1) = 24 = 6 \\cdot 4 = 6\\,\\tau(6)',
        ],
        note: 'Explicitly, $\\sum_{d \\mid n} \\varphi(d)\\tau(n/d) = \\sigma(n)$ and $\\sum_{d \\mid n} \\varphi(d)\\sigma(n/d) = n\\,\\tau(n)$; notice that $\\operatorname{id} * \\operatorname{id}$ equals the pointwise product $\\operatorname{id} \\cdot \\tau$, not $\\operatorname{id}^2$.',
        tag: 'verify-n6',
        chips: [{ text: '$(\\operatorname{id} * \\operatorname{id})(n) = n\\,\\tau(n)$', tone: 'red', tag: 'verify-n6' }],
      },
    ],
    takeaway:
      'Von Mangoldt’s identity $\\Lambda * \\mathbf{1} = \\ln$ is central to analytic number theory (matching $-\\zeta\'(s)/\\zeta(s)$). Notice that $\\Lambda$ is not multiplicative, yet Möbius inversion still applies because Thm 6.15 does not require multiplicativity.',
    pitfall:
      'Do not hesitate to apply Möbius inversion to $\\Lambda * \\mathbf{1} = \\ln$ just because neither $\\Lambda$ nor $\\ln$ is multiplicative. Theorem 6.15 holds for all arithmetic functions, even when $f(1) = 0$ as with $\\Lambda(1) = \\ln 1 = 0$.\n\nAlso watch the minus sign in $\\Lambda(n) = -\\sum_{d \\mid n} \\mu(d)\\ln d$, which arises from expanding $\\ln(n/d) = \\ln n - \\ln d$.',
    relations: [
      { kind: 'requires', target: '6/lem-6.14' },
      { kind: 'requires', target: '6/thm-6.15' },
    ],
  },
  {
    id: 'l3.5',
    chapter: 6,
    badge: 'L3.5',
    title: 'Coprime Lattice Counting & Mertens Bound',
    kind: 'L3',
    stage: 'L3',
    mode: 'algebraic',
    source: 'MONT / Olympiad',
    page: 243,
    bookFigure: 'Fig 6.5 · Two Double Counts of Coprime Pairs C(n) (n = 6)',
    statement:
      'Let $n \\in \\mathbb{N}$ and let $C(n) = \\bigl|\\{(a, b) \\in \\{1, \\dots, n\\}^2 : \\gcd(a, b) = 1\\}\\bigr|$ be the number of visible (coprime) lattice points in the $n \\times n$ grid. Prove: (a) $\\sum_{d=1}^n \\mu(d)\\left\\lfloor \\frac{n}{d} \\right\\rfloor^2 = C(n) = 2\\sum_{k=1}^n \\varphi(k) - 1$; (b) $\\sum_{d=1}^n \\mu(d)\\left\\lfloor \\frac{n}{d} \\right\\rfloor = 1$, and deduce the universal Mertens-type bound $\\left|\\sum_{d=1}^n \\frac{\\mu(d)}{d}\\right| \\le 1$ for every $n \\in \\mathbb{N}$.',
    hint:
      'In (a), count visible pairs $(a, b)$ two ways: once via $\\sum_{d \\mid \\gcd(a, b)} \\mu(d)$ and once by symmetry across $a = b$. In (b), swap $\\sum_{k=1}^n \\sum_{d \\mid k} \\mu(d) = 1$ and split $\\lfloor n/d \\rfloor = n/d - \\{n/d\\}$.',
    keyIdea:
      'For part (a), count $C(n)$ twice: inserting $\\varepsilon(\\gcd(a,b)) = \\sum_{d\\mid a,\\, d\\mid b} \\mu(d)$ and swapping sums gives $\\sum \\mu(d)\\lfloor n/d \\rfloor^2$, while splitting the $n \\times n$ grid along $a = b$ gives $2\\sum \\varphi(k) - 1$.\n\nFor part (b), swap the sum $\\sum_{k=1}^n \\varepsilon(k) = 1$ and then rewrite $\\lfloor n/d \\rfloor = n/d - \\{n/d\\}$.',
    steps: [
      {
        label: '1. Part (a), Count 1: Möbius sifter on the n × n grid',
        math: [
          'C(n) = \\sum_{a=1}^n \\sum_{b=1}^n \\varepsilon\\bigl(\\gcd(a, b)\\bigr) = \\sum_{a=1}^n \\sum_{b=1}^n \\sum_{\\substack{d \\mid a \\\\ d \\mid b}} \\mu(d) = \\sum_{d=1}^n \\mu(d) \\left(\\sum_{\\substack{1 \\le a \\le n \\\\ d \\mid a}} 1\\right)\\left(\\sum_{\\substack{1 \\le b \\le n \\\\ d \\mid b}} 1\\right) = \\sum_{d=1}^n \\mu(d)\\left\\lfloor \\frac{n}{d} \\right\\rfloor^2',
        ],
        note: 'Using Lem 6.14’s coprimality detector $\\varepsilon(\\gcd(a, b)) = \\sum_{d \\mid \\gcd(a, b)} \\mu(d)$ (which equals $1$ when $\\gcd(a, b) = 1$ and $0$ otherwise) decouples $a$ and $b$ into independent multiples of $d$ inside $\\{1, \\dots, n\\}$.',
        isKeyManipulation: true,
        tag: 'count-1',
        chips: [{ text: '$C(n) = \\sum_{d=1}^n \\mu(d)\\lfloor n/d \\rfloor^2$', tone: 'blue', tag: 'count-1' }],
      },
      {
        label: '2. Part (a), Count 2: Split the n × n grid along the diagonal a = b',
        math: [
          'C(n) = |\\{a < b\\}| + |\\{a > b\\}| + |\\{a = b\\}| = 2\\sum_{k=2}^n \\varphi(k) + 1 = 2\\sum_{k=1}^n \\varphi(k) - 1',
        ],
        note: 'On the diagonal $a = b$, $\\gcd(a, a) = a = 1$ holds only at $(1, 1)$. For each fixed $k = \\max(a, b) \\ge 2$, the smaller coordinate has $\\varphi(k)$ coprime choices above the diagonal and $\\varphi(k)$ symmetrically below; adding and subtracting $2\\varphi(1) = 2$ gives $2\\sum_{k=1}^n \\varphi(k) - 1$.',
        isKeyManipulation: true,
        tag: 'count-2',
        chips: [{ text: '$C(n) = 2\\sum_{k=1}^n \\varphi(k) - 1$', tone: 'green', tag: 'count-2' }],
      },
      {
        label: '3. Part (b): Establish the Möbius floor identity ∑ μ(d)⌊n/d⌋ = 1',
        math: ['1 = \\sum_{k=1}^n \\varepsilon(k) = \\sum_{k=1}^n \\sum_{d \\mid k} \\mu(d) = \\sum_{d=1}^n \\mu(d) \\left\\lfloor \\frac{n}{d} \\right\\rfloor'],
        note: 'Since $\\varepsilon(1) = 1$ and $\\varepsilon(k) = 0$ for all $k \\ge 2$, summing Lem 6.14 from $k = 1$ to $n$ and swapping sums yields $\\sum_{d=1}^n \\mu(d)\\lfloor n/d \\rfloor = 1$.',
        isKeyManipulation: true,
        tag: 'mu-floor-1',
        chips: [{ text: '$\\sum_{d=1}^n \\mu(d)\\lfloor n/d \\rfloor = 1$', tone: 'gold', tag: 'mu-floor-1' }],
      },
      {
        label: '4. Split ⌊n/d⌋ = n/d − {n/d} to prove |∑ μ(d)/d| ≤ 1',
        math: [
          '1 = \\sum_{d=1}^n \\mu(d)\\left(\\frac{n}{d} - \\left\\{\\frac{n}{d}\\right\\}\\right) \\implies n \\sum_{d=1}^n \\frac{\\mu(d)}{d} = 1 + \\sum_{d=1}^n \\mu(d)\\left\\{\\frac{n}{d}\\right\\}',
          'd = 1 \\text{ and } d = n \\text{ have } \\left\\{\\frac{n}{d}\\right\\} = 0 \\implies \\left|n \\sum_{d=1}^n \\frac{\\mu(d)}{d}\\right| \\le 1 + \\sum_{d=2}^{n-1} 1 \\cdot 1 = n - 1 < n \\; (n \\ge 2)',
        ],
        note: 'For $n = 1$, we have $|\\mu(1)/1| = 1 \\le 1$. For every $n \\ge 2$, both endpoints $d = 1$ and $d = n$ satisfy $\\{n/1\\} = \\{n/n\\} = 0$, leaving at most $n - 2$ fractional parts strictly below $1$.\n\nThus $\\left|n\\sum_{d=1}^n \\frac{\\mu(d)}{d}\\right| \\le 1 + (n - 2) = n - 1 < n$. Dividing by $n$ gives $\\left|\\sum_{d=1}^n \\frac{\\mu(d)}{d}\\right| \\le 1$, with strict inequality for all $n \\ge 2$.',
        isKeyManipulation: true,
        tag: 'mertens-bound',
        chips: [{ text: '$\\left|\\sum_{d=1}^n \\frac{\\mu(d)}{d}\\right| \\le 1$', tone: 'red', tag: 'mertens-bound' }],
      },
    ],
    takeaway:
      'Splitting $\\lfloor n/d \\rfloor = n/d - \\{n/d\\}$ inside $\\sum_{d=1}^n \\mu(d)\\lfloor n/d \\rfloor = 1$ separates $n\\sum \\mu(d)/d$ from at most $n - 2$ fractional parts in $[0, 1)$, proving $|\\sum_{d=1}^n \\mu(d)/d| \\le 1$ directly.',
    pitfall:
      'In part (a), do not overlook the diagonal point $(1, 1)$ when splitting the $n \\times n$ grid into $a < b$ and $a > b$. Writing $2\\sum_{k=1}^n \\varphi(k)$ double-counts $(1, 1)$ because $\\varphi(1) = 1$, so you must subtract $1$.\n\nIn part (b), treat $n = 1$ separately and use the fact that both endpoints $d = 1$ and $d = n$ satisfy $\\{n/d\\} = 0$. Dropping only $d = 1$ yields the weaker bound $1 + (n - 1) = n$ instead of $n - 1 < n$.',
    relations: [
      { kind: 'requires', target: '6/lem-6.14' },
    ],
  },
];
