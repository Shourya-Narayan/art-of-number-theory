import type { ProofItemData } from './types';

export const CH02_THEORY_ITEMS: ProofItemData[] = [
  {
    id: 'def-2.1',
    chapter: 2,
    badge: 'Def 2.1',
    title: 'Prime and Composite Integers',
    kind: 'Def',
    stage: 'Thm',
    mode: 'algebraic',
    source: 'Burton §3.1',
    page: 58,
    statement:
      'An integer $p > 1$ is called **prime** if its only positive divisors are $1$ and $p$. An integer $n > 1$ that is not prime is called **composite**; equivalently, $n$ is composite if and only if $n = ab$ for some integers $a, b$ satisfying $1 < a \\le b < n$. The integer $1$ is a **unit** (multiplicatively invertible in $\\mathbb{Z}$) and is neither prime nor composite.',
    keyIdea:
      'Partition $\\mathbb{Z}_{>0}$ into three disjoint classes: the unit $\\{1\\}$, the primes, and the composites; separating irreducibility ($p = ab \\implies a = 1$ or $b = 1$) from primality ($p \\mid ab \\implies p \\mid a$ or $p \\mid b$).',
    steps: [
      {
        label: '1. Three-Way Partition of Positive Integers',
        math: [
          '\\mathbb{Z}_{>0} = \\{1\\} \\;\\sqcup\\; \\{\\text{primes}\\} \\;\\sqcup\\; \\{\\text{composites}\\}',
          'n > 1 \\text{ composite} \\iff \\exists\\, a, b \\in \\mathbb{Z}:\\; n = ab,\\; 1 < a \\le b < n',
        ],
        note: 'Excluding $1$ from the primes is essential: if $1$ were prime, $6 = 2\\cdot 3 = 1\\cdot 2\\cdot 3 = 1^2\\cdot 2\\cdot 3$ would destroy unique factorization.',
        isKeyManipulation: true,
        tag: 'prime-part',
        chips: [{ text: '$1 < a \\le b < n$', tone: 'gold', tag: 'prime-part' }],
      },
      {
        label: '2. Irreducibility vs. Primality Over Z',
        math: [
          '\\text{Irreducibility: } p = ab \\; (a,b \\in \\mathbb{Z}_{>0}) \\implies a = 1 \\text{ or } b = 1',
          '\\text{Primality: } p \\mid ab \\implies p \\mid a \\text{ or } p \\mid b',
        ],
        note: 'Definition 2.1 actually defines irreducibility; over $\\mathbb{Z}$, Euclid\'s Lemma (Lem 2.6) upgrades every irreducible integer to a prime.',
        tag: 'irred-vs-prime',
        chips: [{ text: '$p \\mid ab \\Rightarrow p \\mid a \\text{ or } p \\mid b$', tone: 'blue', tag: 'irred-vs-prime' }],
      },
      {
        label: '3. Unit Role & Canonical Consequence',
        math: ['360 = 2^3 \\cdot 3^2 \\cdot 5^1 \\quad (1 \\text{ excluded so exponents are unique})'],
        note: 'Because $1$ is invertible ($1 \\cdot 1 = 1$), treating it as a unit keeps canonical factorizations unique.',
        tag: 'unit-role',
        chips: [{ text: '$1 \\text{ is not prime}$', tone: 'green', tag: 'unit-role' }],
      },
    ],
    takeaway:
      'Always verify $p > 1$ when claiming primality; calling $1$ a prime immediately breaks uniqueness in the Fundamental Theorem of Arithmetic.',
    pitfall:
      'Forgetting the condition $p > 1$ (e.g., when factoring $n^4 + 4$ or $a^n - b^n$ and forgetting to check whether the smaller factor equals $1$).',
  },
  {
    id: 'thm-2.4',
    chapter: 2,
    badge: 'Thm 2.4',
    title: 'Smallest Prime Divisor Bound (√n Criterion)',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    source: 'Burton §3.2',
    priority: 'essential',
    page: 59,
    bookFigure: 'Fig 2.1(a) · Sieve of Eratosthenes on {1, …, 36}',
    statement:
      'If $n > 1$ is composite, then $n$ has a prime divisor $p$ satisfying $p \\le \\sqrt{n}$. Contrapositively, if $n > 1$ has no prime divisor $p \\le \\sqrt{n}$, then $n$ is prime.',
    keyIdea:
      'By Well-Ordering (Def 1.1), take the least divisor $p > 1$ of $n$: minimality simultaneously forces $p$ to be prime and forces $p \\le n/p$, giving $p^2 \\le n$.',
    steps: [
      {
        label: '1. Select Least Divisor p > 1 via Well-Ordering',
        math: ['S = \\{d \\in \\mathbb{Z}_{>0} : d > 1 \\text{ and } d \\mid n\\} \\neq \\varnothing, \\qquad p := \\min S'],
        note: 'Since $n$ is composite, it has a proper divisor $a$ with $1 < a < n$, so $S$ is nonempty and $p \\le a < n$.',
        tag: 'sqrt-min',
        chips: [{ text: '$p = \\min\\{d > 1 : d \\mid n\\}$', tone: 'blue', tag: 'sqrt-min' }],
      },
      {
        label: '2. Prove p Is Prime',
        math: ['p = uv \\; (1 < u < p) \\implies u \\mid p \\mid n \\implies u \\in S,\\; u < p \\quad (\\text{contradiction})'],
        note: 'If the smallest divisor $p > 1$ of $n$ were composite ($p = uv$ with $1 < u < p$), then $u$ would also divide $n$ and belong to $S$, beating the supposed minimum $p$; forcing $p$ to be prime!',
        tag: 'sqrt-prime',
        chips: [{ text: '$p \\text{ is prime}$', tone: 'blue', tag: 'sqrt-prime' }],
      },
      {
        label: '3. Bound p ≤ √n and Power the Sieve of Eratosthenes',
        math: ['n = pq \\; (p < n \\implies q > 1 \\implies q \\in S) \\implies p \\le q \\implies p^2 \\le pq = n \\implies p \\le \\sqrt{n}'],
        note: 'In the Sieve of Eratosthenes up to $N$, crossing out multiples of each prime $p \\le \\sqrt{N}$ starting at $p^2$ eliminates every composite in $[2, N]$.',
        isKeyManipulation: true,
        tag: 'sqrt-bound',
        chips: [{ text: '$p^2 \\le pq = n \\implies p \\le \\sqrt{n}$', tone: 'green', tag: 'sqrt-bound' }],
      },
    ],
    takeaway:
      'Theorem 2.4 caps trial division at $\\lfloor \\sqrt{n} \\rfloor$ and starts each Sieve of Eratosthenes crossing pass at $p^2$ (every smaller multiple $kp$ with $2 \\le k < p$ was already crossed out by a prime $\\le k$).',
    relations: [
      { kind: 'requires', target: '1/def-1.1' },
      { kind: 'requires', target: '2/def-2.1' },
      { kind: 'motivates', target: '2/thm-2.13' },
    ],
  },
  {
    id: 'we-2.5',
    chapter: 2,
    badge: 'WE 2.5',
    title: 'Applying the √n Bound: Factoring 2093 and Testing 509',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    source: 'Burton §3.2',
    priority: 'essential',
    page: 60,
    statement:
      '(a) Find the complete prime factorization of $2093$. (b) Prove that $509$ is prime.',
    keyIdea:
      'Test primes only up to $\\lfloor \\sqrt{n} \\rfloor$ via Theorem 2.4 ($\\lfloor \\sqrt{2093} \\rfloor = 45$ and $\\lfloor \\sqrt{509} \\rfloor = 22$), and shrink the upper bound immediately after extracting each factor.',
    steps: [
      {
        label: '1. Part (a): Peel Off First Prime Factor 7',
        math: ['2 \\nmid 2093,\\; 3 \\nmid 2093\\;(2093 = 3\\cdot 697 + 2),\\; 5 \\nmid 2093', '2093 = 7 \\cdot 299'],
        note: 'Testing primes in ascending order up to $\\sqrt{2093} \\approx 45.7$ eliminates $2, 3, 5$ right away; $7$ is the very first hit, splitting $2093 = 7 \\cdot 299$ and slashing the search ceiling to $\\sqrt{299} \\approx 17.3$.',
        tag: 'we25-peel',
        chips: [{ text: '$2093 = 7 \\cdot 299$', tone: 'blue', tag: 'we25-peel' }],
      },
      {
        label: '2. Shrink Ceiling Immediately to √299',
        math: [
          '17^2 = 289 < 299 < 324 = 18^2 \\implies \\lfloor \\sqrt{299} \\rfloor = 17',
          '299 = 7\\cdot 42 + 5 = 11\\cdot 27 + 2 = 13\\cdot 23 \\implies 2093 = 7\\cdot 13\\cdot 23',
        ],
        note: 'Because no prime $< 7$ divides $2093$, only $p \\in \\{7, 11, 13, 17\\}$ need checking! Once $2093 = 7 \\cdot 13 \\cdot 23$ appears, $23$ is prime ($\\lfloor \\sqrt{23} \\rfloor = 4$ and neither $2$ nor $3$ divides $23$), completing the prime factorization.',
        isKeyManipulation: true,
        tag: 'we25-shrink',
        chips: [{ text: '$\\lfloor\\sqrt{299}\\rfloor = 17$', tone: 'gold', tag: 'we25-shrink' }],
      },
      {
        label: '3. Part (b): Certify 509 Is Prime Using 8 Primes',
        math: [
          '22^2 = 484 < 509 < 529 = 23^2 \\implies p \\in \\{2, 3, 5, 7, 11, 13, 17, 19\\}',
          '509 = 2\\cdot 254 + 1 = 3\\cdot 169 + 2 = 5\\cdot 101 + 4 = 7\\cdot 72 + 5',
          '= 11\\cdot 46 + 3 = 13\\cdot 39 + 2 = 17\\cdot 29 + 16 = 19\\cdot 26 + 15',
        ],
        note: 'Every remainder is nonzero, so $509$ has no prime divisor $\\le \\sqrt{509}$ and is prime by Theorem 2.4.',
        tag: 'we25-509',
        chips: [{ text: '$509 \\text{ is prime}$', tone: 'green', tag: 'we25-509' }],
      },
    ],
    takeaway:
      'Always shrink $\\lfloor \\sqrt{n} \\rfloor$ after peeling off each prime factor: factoring $2093 = 7 \\cdot 299$ drops the prime ceiling from $45$ down to $17$, cutting trial divisions by more than half.',
    relations: [
      { kind: 'requires', target: '2/thm-2.4' },
    ],
  },
  {
    id: 'lem-2.6',
    chapter: 2,
    badge: 'Lem 2.6',
    title: "Euclid's Lemma for Primes",
    kind: 'Lem',
    stage: 'Thm',
    mode: 'algebraic',
    source: 'Burton §3.1',
    priority: 'essential',
    page: 61,
    statement:
      'Let $p$ be a prime and $a, b \\in \\mathbb{Z}$. If $p \\mid ab$, then $p \\mid a$ or $p \\mid b$. More generally, if $p \\mid a_1 a_2 \\cdots a_k$ ($k \\ge 1$), then $p \\mid a_i$ for some $1 \\le i \\le k$; if in addition each $a_i$ is prime, then $p = a_i$ for some $i$.',
    keyIdea:
      'If $p \\nmid a$, then $\\gcd(p, a) = 1$, so Bézout\'s identity $px + ay = 1$ multiplied by $b$ yields $pbx + (ab)y = b$, forcing $p \\mid b$; extend to $k$ factors by induction.',
    steps: [
      {
        label: '1. Two-Factor Proof via Bézout',
        math: [
          'p \\nmid a \\implies \\gcd(p, a) = 1 \\implies \\exists\\, x, y \\in \\mathbb{Z}:\\; px + ay = 1',
          'p(bx) + (ab)y = b \\implies p \\mid b',
        ],
        note: 'Since the only positive divisors of $p$ are $1$ and $p$, $p \\nmid a$ immediately gives $\\gcd(p, a) = 1$, and Theorem 1.8(d) / Theorem 1.7 forces $p \\mid b$.',
        isKeyManipulation: true,
        tag: 'euclid-bezout',
        chips: [{ text: '$pbx + (ab)y = b$', tone: 'gold', tag: 'euclid-bezout' }],
      },
      {
        label: '2. Induction to k Factors',
        math: ['p \\mid a_1(a_2 \\cdots a_{k+1}) \\implies p \\mid a_1 \\text{ or } p \\mid a_2 \\cdots a_{k+1}'],
        note: 'Base case $k = 1$ is immediate; the inductive step splits off $a_1$ via the two-factor case and applies the inductive hypothesis to $a_2 \\cdots a_{k+1}$.',
        tag: 'euclid-ind',
        chips: [{ text: '$p \\mid a_1\\cdots a_k \\Rightarrow \\exists i,\\; p \\mid a_i$', tone: 'blue', tag: 'euclid-ind' }],
      },
      {
        label: '3. Prime-Factor Corollary',
        math: ['a_i \\text{ prime and } p \\mid a_i \\implies p \\in \\{1, a_i\\} \\implies p = a_i'],
        note: 'Because $p > 1$, dividing another prime forces strict equality $p = a_i$; the exact engine of FTA uniqueness.',
        tag: 'euclid-eq',
        chips: [{ text: '$p = a_i$', tone: 'green', tag: 'euclid-eq' }],
      },
    ],
    takeaway:
      'Euclid\'s Lemma is the bridge from Bézout\'s identity to unique factorization: it upgrades every irreducible integer $p$ into a genuine prime ($p \\mid ab \\Rightarrow p \\mid a$ or $p \\mid b$).',
    relations: [
      { kind: 'requires', target: '1/thm-1.7' },
      { kind: 'requires', target: '1/thm-1.8' },
      { kind: 'requires', target: '2/def-2.1' },
    ],
  },
  {
    id: 'thm-2.7',
    chapter: 2,
    badge: 'Thm 2.7',
    title: 'Fundamental Theorem of Arithmetic (FTA)',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    source: 'Burton §3.1',
    priority: 'both',
    page: 61,
    statement:
      'Every integer $n > 1$ can be expressed as a product of prime numbers (a single prime being a product of one factor), and this factorization is unique up to the ordering of the prime factors.',
    keyIdea:
      'Apply Well-Ordering (Def 1.1) twice: first to the least unfactorable $m > 1$ (splitting $m = ab$ breaks minimality), then to the least $m > 1$ with two distinct factorizations (canceling $p_1 = q_j$ via Lem 2.6 breaks minimality).',
    whyItWorks:
      'Every integer $> 1$ has a unique "prime DNA": splitting composites always terminates in primes, and Euclid\'s Lemma guarantees a prime dividing a product must match one of its factors; so two factorizations of the same number cancel prime-by-prime until nothing differs.',
    steps: [
      {
        label: '1. Existence via Minimal Counterexample',
        math: [
          'C = \\{n > 1 : n \\text{ has no prime factorization}\\}, \\qquad m = \\min C',
          'm \\text{ is composite} \\implies m = ab \\; (1 < a, b < m) \\implies a, b \\notin C',
        ],
        note: 'Since $m \\in C$ satisfies $m > 1$ and cannot be prime (a prime is already a one-factor prime product), $m$ is composite: $m = ab$ with $1 < a, b < m$. By minimality of $m$, both $a, b \\notin C$, so multiplying their prime factorizations $a = p_1\\cdots p_r$ and $b = q_1\\cdots q_s$ gives $m = p_1\\cdots p_r q_1\\cdots q_s$, contradicting $m \\in C$. Hence $C = \\varnothing$.',
        tag: 'fta-exist',
        chips: [{ text: '$m = ab \\implies C = \\varnothing$', tone: 'blue', tag: 'fta-exist' }],
      },
      {
        label: '2. Uniqueness Setup: Least Ambiguous m',
        math: [
          'U = \\{n > 1 : n \\text{ has two distinct prime factorizations}\\}, \\qquad m = \\min U',
          'm = p_1 p_2 \\cdots p_r = q_1 q_2 \\cdots q_s \\qquad (r, s \\ge 2)',
        ],
        note: 'Assume $U \\neq \\varnothing$ and let $m = \\min U$. If $r = 1$, then $p_1 = q_1\\cdots q_s$ forces $s = 1$ and $p_1 = q_1$, contradicting distinctness; symmetrically $s \\ge 2$.',
        tag: 'fta-minu',
        chips: [{ text: '$p_1\\cdots p_r = q_1\\cdots q_s$', tone: 'blue', tag: 'fta-minu' }],
      },
      {
        label: '3. Cancel p₁ = qⱼ via Euclid\'s Lemma & Descend',
        math: [
          'p_1 \\mid q_1 q_2 \\cdots q_s \\xrightarrow{\\text{Lem 2.6}} p_1 = q_j \\text{ for some } 1 \\le j \\le s',
          "m' := \\frac{m}{p_1} = p_2 \\cdots p_r = q_1 \\cdots \\widehat{q_j} \\cdots q_s \\quad (1 < m' < m)",
        ],
        note: 'By minimality of $m$, $m\' \\notin U$, so the two factorizations of $m\'$ agree up to permutation; reinserting $p_1 = q_j$ forces the factorizations of $m$ to coincide, contradiction! Thus $U = \\varnothing$.',
        isKeyManipulation: true,
        tag: 'fta-cancel',
        chips: [{ text: '$p_1 = q_j \\implies m/p_1 < m$', tone: 'gold', tag: 'fta-cancel' }],
      },
    ],
    takeaway:
      'Every positive integer has one unique prime-factor fingerprint, turning multiplicative equations into coordinatewise linear equations on prime exponents.',
    relations: [
      { kind: 'requires', target: '1/def-1.1' },
      { kind: 'requires', target: '2/def-2.1' },
      { kind: 'requires', target: '2/lem-2.6' },
    ],
  },
  {
    id: 'def-2.8',
    chapter: 2,
    badge: 'Def 2.8',
    title: 'Canonical Prime Factorization',
    kind: 'Def',
    stage: 'Thm',
    mode: 'algebraic',
    source: 'Burton §3.1',
    page: 61,
    statement:
      'Grouping identical primes in strictly ascending order yields the unique **canonical form** of any integer $n > 1$: $n = p_1^{a_1} p_2^{a_2} \\cdots p_k^{a_k}$, where $p_1 < p_2 < \\cdots < p_k$ are primes and $a_1, \\dots, a_k \\in \\mathbb{Z}_{>0}$. For $n = 1$, this is the empty product ($k = 0$).',
    keyIdea:
      'Collect repeated primes from Theorem 2.7 into positive exponents and sort $p_1 < p_2 < \\cdots < p_k$ so every positive integer corresponds to a unique canonical expression.',
    steps: [
      {
        label: '1. Ascending Prime Powers',
        math: ['n = p_1^{a_1} p_2^{a_2} \\cdots p_k^{a_k} \\qquad (p_1 < p_2 < \\cdots < p_k,\\; a_i \\in \\mathbb{Z}_{>0})'],
        note: 'Sorting the prime bases removes ordering ambiguity, giving a single canonical representation for every $n > 1$.',
        isKeyManipulation: true,
        tag: 'canon-form',
        chips: [{ text: '$n = \\prod_{i=1}^k p_i^{a_i}$', tone: 'gold', tag: 'canon-form' }],
      },
      {
        label: '2. Empty Product Convention for n = 1',
        math: ['1 = \\prod_{i \\in \\varnothing} p_i^{a_i} \\qquad (k = 0)'],
        note: 'Treating $n = 1$ as the empty product keeps $\\tau(1) = 1$, $v_p(1) = 0$, and multiplicative formulas uniform with zero special cases.',
        tag: 'canon-one',
        chips: [{ text: '$k = 0 \\iff n = 1$', tone: 'blue', tag: 'canon-one' }],
      },
      {
        label: '3. Numerical Check & Why 1 Is Excluded',
        math: ['360 = 2^3 \\cdot 3^2 \\cdot 5^1 \\quad (\\text{unique because } 1 \\text{ is not prime})'],
        note: 'Why is $1$ excluded from the primes? Because multiplying by $1$ changes nothing, so $6 = 2\\cdot 3 = 1\\cdot 2\\cdot 3 = 1^5\\cdot 2\\cdot 3$ would shatter the unique prime DNA of every integer!',
        tag: 'canon-ex',
        chips: [{ text: '$360 = 2^3\\cdot 3^2\\cdot 5^1$', tone: 'green', tag: 'canon-ex' }],
      },
    ],
    takeaway:
      'Canonical form fixes both prime order ($p_1 < \\cdots < p_k$) and multiplicities ($a_i \\ge 1$), setting up the $p$-adic valuation vector $(v_p(n))_{p \\text{ prime}}$.',
    relations: [
      { kind: 'requires', target: '2/def-2.1' },
      { kind: 'requires', target: '2/thm-2.7' },
    ],
  },
  {
    id: 'thm-2.9',
    chapter: 2,
    badge: 'Thm 2.9',
    title: "Euclid's Theorem: Infinitude of Primes",
    kind: 'Thm',
    stage: 'Thm',
    mode: 'live',
    liveModuleId: 'euclid-primorial',
    source: 'Burton §3.2',
    priority: 'essential',
    page: 62,
    statement: 'There are infinitely many prime numbers.',
    keyIdea:
      'Assume finitely many primes $p_1, \\dots, p_r$, form $N = p_1 p_2 \\cdots p_r + 1 > 1$, and pick ANY prime divisor $q \\mid N$: since $q \\mid N$ while every $p_i \\mid (N - 1)$, setting $q = p_i$ would force $q \\mid 1$, so $q$ must be a brand-new prime.',
    whyItWorks:
      'Take any finite list of primes, multiply them all together, and add $1$. The resulting number leaves remainder $1$ when divided by EVERY prime on your list, so whatever prime divides it MUST be missing from your list!',
    steps: [
      {
        label: '1. Assume Finite Prime List & Build N = P + 1',
        math: ['P := p_1 p_2 \\cdots p_r, \\qquad N := P + 1 \\ge 2 + 1 = 3 > 1'],
        note: 'Assume for contradiction that $p_1, \\dots, p_r$ ($r \\ge 1$, since $2$ is prime) are ALL the primes, and multiply them to build the shifted primorial $N = P + 1$.',
        isKeyManipulation: true,
        tag: 'euc-build',
        chips: [{ text: '$N = p_1\\cdots p_r + 1$', tone: 'gold', tag: 'euc-build' }],
      },
      {
        label: '2. Observe Remainder 1 Modulo Every Listed Prime',
        math: [
          'N = p_1 p_2 \\cdots p_r + 1 \\implies N \\equiv 1 \\pmod{p_i} \\quad (\\forall\\, 1 \\le i \\le r)',
          '\\text{Numerical caution: } 2\\cdot 3\\cdot 5\\cdot 7\\cdot 11\\cdot 13 + 1 = 30031 = 59 \\cdot 509',
        ],
        note: 'Adding $1$ shifts every $p_i$-multiple out of phase: dividing $N$ by any $p_i$ in your list leaves remainder $1$. Beware that $N$ itself need NOT be prime ($30031 = 59 \\cdot 509$ is composite!).',
        tag: 'euc-rem',
        chips: [{ text: '$N \\equiv 1 \\pmod{p_i}$', tone: 'blue', tag: 'euc-rem' }],
      },
      {
        label: '3. Extract Any Prime Factor q | N',
        math: ['N > 1 \\implies \\exists \\text{ prime } q :\\; q \\mid N'],
        note: 'By Theorem 2.7 (or Well-Ordering as in Thm 2.4), every integer $N > 1$ has at least one prime divisor $q$; if $p_1, \\dots, p_r$ are all primes, then $q = p_i$ for some $i$.',
        tag: 'euc-factor',
        chips: [{ text: '$\\exists \\text{ prime } q : q \\mid N$', tone: 'violet', tag: 'euc-factor' }],
      },
      {
        label: '4. Subtract to Force q | 1 Contradiction',
        math: ['q = p_i \\implies q \\mid N \\;\\text{ and }\\; q \\mid P \\implies q \\mid (N - P) = 1'],
        note: 'A prime $q > 1$ dividing $1$ is impossible, proving $q \\notin \\{p_1, \\dots, p_r\\}$. Even when $N = 30031$ splits into $59 \\cdot 509$, every prime divisor is strictly new!',
        tag: 'euc-done',
        chips: [{ text: '$q \\mid 1$ (contradiction)', tone: 'green', tag: 'euc-done' }],
      },
    ],
    takeaway:
      'Never claim $p_1\\cdots p_r + 1$ is prime itself ($30031 = 59\\cdot 509$); Euclid\'s proof succeeds because EVERY prime divisor of $p_1\\cdots p_r + 1$ is new.',
    pitfall:
      'Assuming $N = p_1\\cdots p_r + 1$ must be prime; at $r = 6$, $2\\cdot 3\\cdot 5\\cdot 7\\cdot 11\\cdot 13 + 1 = 30031 = 59\\cdot 509$ splits.',
    relations: [
      { kind: 'requires', target: '2/thm-2.4' },
      { kind: 'requires', target: '2/thm-2.7' },
      { kind: 'motivates', target: '2/l3.4' },
      { kind: 'motivates', target: '2/thm-2.10' },
      { kind: 'motivates', target: '2/thm-2.11' },
    ],
  },
  {
    id: 'thm-2.10',
    chapter: 2,
    badge: 'Thm 2.10',
    title: 'Infinitely Many Primes of the Forms 4k + 3 and 6k + 5',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    source: 'Burton §3.2',
    priority: 'essential',
    page: 62,
    statement:
      '(a) There are infinitely many primes of the form $4k + 3$ ($k \\in \\mathbb{Z}_{\\ge 0}$). (b) There are infinitely many primes of the form $6k + 5$ ($k \\in \\mathbb{Z}_{\\ge 0}$).',
    keyIdea:
      'Exploit multiplicative closure of the complementary class $da + 1$: setting $N = 4(q_1\\cdots q_r) - 1$ or $M = 6(q_1\\cdots q_r) - 1$ cannot factor solely into $4a+1$ (or $6a+1$) primes, so it must carry a brand-new $4k+3$ (or $6k+5$) prime factor.',
    steps: [
      {
        label: '1. Unified Closure Rule for da + 1',
        math: ['(da + 1)(db + 1) = d(dab + a + b) + 1'],
        note: 'For any $d \\in \\mathbb{Z}_{>0}$, any finite product of integers leaving remainder $1$ upon division by $d$ again leaves remainder $1$.',
        isKeyManipulation: true,
        tag: 'ap-closure',
        chips: [{ text: '$(da+1)(db+1) = dm+1$', tone: 'gold', tag: 'ap-closure' }],
      },
      {
        label: '2. Part (a): Infinitely Many 4k + 3 Primes',
        math: [
          'N = 4(q_1 q_2 \\cdots q_r) - 1 = 4(q_1 q_2 \\cdots q_r - 1) + 3 \\ge 11 > 1',
          'q \\mid N,\\; q = 4k+3 \\implies q \\notin \\{q_1, \\dots, q_r\\} \\;(\\text{as } \\gcd(q_i, N) = 1)',
        ],
        note: '$N$ is odd, so every prime divisor has form $4a+1$ or $4a+3$. By the $d=4$ closure rule, not all prime factors of $N$ can be $4a+1$; hence some prime $q = 4k+3$ divides $N$, contradicting $q_i \\mid (N+1)$.',
        tag: 'ap-4k3',
        chips: [{ text: '$N = 4Q - 1$', tone: 'blue', tag: 'ap-4k3' }],
      },
      {
        label: '3. Part (b): Infinitely Many 6k + 5 Primes',
        math: [
          'M = 6(q_1 q_2 \\cdots q_r) - 1 = 6(q_1 q_2 \\cdots q_r - 1) + 5 \\ge 29 > 1',
          '2, 3 \\nmid M \\implies \\text{every } q \\mid M \\text{ is } 6a+1 \\text{ or } 6a+5',
        ],
        note: 'By the $d = 6$ closure rule, $M$ cannot factor solely into $6a+1$ primes, supplying a prime $q = 6k+5 \\mid M$ outside $\\{q_1, \\dots, q_r\\}$.',
        tag: 'ap-6k5',
        chips: [{ text: '$M = 6Q - 1$', tone: 'green', tag: 'ap-6k5' }],
      },
    ],
    takeaway:
      'Euclid\'s shift $dP - 1$ works directly whenever all non-trivial residue classes EXCEPT the target form a multiplicatively closed subgroup (here $\\{1 \\bmod 4\\}$ and $\\{1 \\bmod 6\\}$).',
    pitfall:
      'Using $4P + 1$ does NOT prove infinitely many $4k + 1$ primes: $4(5) + 1 = 21 = 3\\cdot 7$ factors exclusively into $4k + 3$ primes! Proving infinitely many $4k + 1$ primes needs $(2P)^2 + 1$ and Quadratic Residues (Chapter 9).',
    relations: [
      { kind: 'requires', target: '2/thm-2.7' },
      { kind: 'motivates', target: '5/thm-5.18' },
    ],
  },
  {
    id: 'thm-2.11',
    chapter: 2,
    badge: 'Thm 2.11',
    title: 'Arbitrarily Long Prime-Free Gaps',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    source: 'Burton §3.2',
    priority: 'essential',
    page: 63,
    bookFigure: 'Fig 2.1(b) · Composite Block [5! + 2, 5! + 5] Inside Prime Gap (113, 127)',
    statement:
      'For every integer $n \\ge 2$, the $n - 1$ consecutive integers $n! + 2,\\; n! + 3,\\; \\dots,\\; n! + n$ are all composite. Equivalently, replacing $n$ by $n + 1$ yields $n$ consecutive composite integers $(n+1)! + 2, \\dots, (n+1)! + (n+1)$.',
    keyIdea:
      'For each $k \\in \\{2, \\dots, n\\}$, $k$ already appears inside $n!$, so $k$ divides both $n!$ and $n! + k$ as a strict proper divisor ($1 < k < n! + k$).',
    steps: [
      {
        label: '1. Exhibit Proper Divisor k for Each Term',
        math: ['\\forall\\, k \\in \\{2, 3, \\dots, n\\}:\\quad k \\mid n! \\;\\text{ and }\\; k \\mid k \\implies k \\mid (n! + k)'],
        note: 'Every $k \\in \\{2, \\dots, n\\}$ appears in the factorial product $n! = 1\\cdot 2\\cdots k \\cdots n$, so $k \\mid (n! + k)$ by Theorem 1.5(g).',
        isKeyManipulation: true,
        tag: 'gap-div',
        chips: [{ text: '$k \\mid (n! + k)$', tone: 'gold', tag: 'gap-div' }],
      },
      {
        label: '2. Confirm k Is a Proper Divisor',
        math: ['n \\ge 2 \\implies 1 < k < n! + k \\implies n! + k \\text{ is composite}'],
        note: 'Because $n! \\ge 2 > 0$, $k$ is strictly greater than $1$ and strictly less than $n! + k$, certifying compositeness for all $n - 1$ consecutive terms.',
        tag: 'gap-prop',
        chips: [{ text: '$1 < k < n! + k$', tone: 'blue', tag: 'gap-prop' }],
      },
      {
        label: '3. Shift Index for Exact Length n (and Check n = 5)',
        math: [
          '(n+1)! + 2,\\; (n+1)! + 3,\\; \\dots,\\; (n+1)! + (n+1) \\quad (n \\text{ consecutive composites})',
          'n = 5:\\quad [5!+2,\\, 5!+5] = [122, 125] \\subset (113, 127)',
        ],
        note: 'Replacing $n$ by $n+1$ manufactures $n$ consecutive composites on demand, showing prime gaps grow arbitrarily large despite infinitude of primes.',
        tag: 'gap-shift',
        chips: [{ text: '$(n+1)! + k \\; (2 \\le k \\le n+1)$', tone: 'green', tag: 'gap-shift' }],
      },
    ],
    takeaway:
      'Factorial shifts $(n+1)! + 2, \\dots, (n+1)! + (n+1)$ manufacture $n$ consecutive composites instantly; remember to use $(n+1)!$ (not $n!$) when asked for $n$ consecutive composites.',
    relations: [
      { kind: 'requires', target: '1/thm-1.5' },
    ],
  },
  {
    id: 'def-2.12',
    chapter: 2,
    badge: 'Def 2.12',
    title: 'p-adic Valuation v_p(n)',
    kind: 'Def',
    stage: 'Thm',
    mode: 'algebraic',
    source: 'Multiset / Exponent-Vector Dictionary',
    priority: 'essential',
    page: 64,
    statement:
      'For any prime $p$ and any positive integer $n \\in \\mathbb{Z}_{>0}$, the **$p$-adic valuation** (or $p$-exponent) $v_p(n)$ is the unique integer $e \\ge 0$ such that $p^e \\parallel n$ (meaning $p^e \\mid n$ and $p^{e+1} \\nmid n$). By convention, $v_p(1) = 0$ for every prime $p$.',
    keyIdea:
      'By FTA (Thm 2.7), every positive integer $n$ is uniquely its prime-exponent vector $(v_p(n))_{p \\text{ prime}}$ (a finite multiset of primes), turning multiplication into vector addition and divisibility into coordinatewise $\\le$.',
    steps: [
      {
        label: '1. Exact Divisibility Notation p^e || n',
        math: ['v_p(n) = e \\iff p^e \\parallel n \\iff \\bigl(p^e \\mid n \\;\\text{ and }\\; p^{e+1} \\nmid n\\bigr)'],
        note: 'Think of $v_p(n)$ as the exact number of times you can divide $n$ by $p$ cleanly: if $p \\nmid n$ (including $n = 1$), you get $0$ divisions, so $v_p(n) = 0$.',
        isKeyManipulation: true,
        tag: 'vp-exact',
        chips: [{ text: '$p^{v_p(n)} \\parallel n$', tone: 'gold', tag: 'vp-exact' }],
      },
      {
        label: '2. Infinite Exponent-Vector / Multiset Encoding',
        math: ['n = \\prod_{p \\text{ prime}} p^{v_p(n)} \\quad \\longleftrightarrow \\quad (v_p(n))_{p \\text{ prime}} \\quad (v_p(n) \\in \\mathbb{Z}_{\\ge 0},\\text{ finitely many nonzero})'],
        note: 'Only finitely many entries of $(v_p(n))$ are nonzero; equivalently, $n$ is a finite multiset where prime $p$ appears with multiplicity $v_p(n)$ (and $1 \\leftrightarrow \\varnothing$).',
        tag: 'vp-vec',
        chips: [{ text: '$n = \\prod_p p^{v_p(n)}$', tone: 'blue', tag: 'vp-vec' }],
      },
      {
        label: '3. Dictionary Preview: Arithmetic → Coordinates',
        math: [
          'ab \\leftrightarrow v_p(a) + v_p(b), \\qquad a \\mid b \\leftrightarrow v_p(a) \\le v_p(b)',
          '\\gcd \\leftrightarrow \\min, \\qquad \\operatorname{lcm} \\leftrightarrow \\max',
        ],
        note: 'Viewing integers as exponent vectors reduces multiplicative theorems to coordinatewise inequalities on $\\mathbb{Z}_{\\ge 0}$.',
        tag: 'vp-dict',
        chips: [{ text: '$\\gcd = \\min,\\; \\operatorname{lcm} = \\max$', tone: 'green', tag: 'vp-dict' }],
      },
    ],
    takeaway:
      'Every positive integer is a finite multiset of primes encoded by $(v_p(n))_p$: multiplication is addition, divisibility is $\\le$, $\\gcd$ is intersection ($\\min$), and $\\operatorname{lcm}$ is union ($\\max$).',
    relations: [
      { kind: 'requires', target: '2/def-2.8' },
      { kind: 'requires', target: '2/thm-2.7' },
    ],
  },
  {
    id: 'thm-2.13',
    chapter: 2,
    badge: 'Thm 2.13',
    title: 'The p-adic Valuation Dictionary',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'live',
    liveModuleId: 'sieve-venn',
    source: 'Burton §3.1–3.2 / Multiset Core',
    priority: 'essential',
    page: 65,
    bookFigure: 'Fig 2.2 · Coordinatewise Prime-Exponent Vectors & Multiset Venn View (a=600, b=90)',
    statement:
      'Let $a, b, n \\in \\mathbb{Z}_{>0}$ and $k \\in \\mathbb{Z}_{>0}$. Then for every prime $p$: (1) **Product Rule**: $v_p(ab) = v_p(a) + v_p(b)$, and in particular $v_p(a^k) = k\\,v_p(a)$. (2) **Divisibility Criterion**: $a \\mid b \\iff v_p(a) \\le v_p(b)$ for every prime $p$. (3) **GCD and LCM Laws**: $v_p(\\gcd(a,b)) = \\min(v_p(a), v_p(b))$ and $v_p(\\operatorname{lcm}(a,b)) = \\max(v_p(a), v_p(b))$. (4) **Product Identity**: $\\gcd(a,b)\\operatorname{lcm}(a,b) = ab$. (5) **Divisor Count and $k$-th Powers**: $\\tau(n) = \\prod_p (v_p(n) + 1)$ (with $\\tau(1) = 1$), and $n = m^k$ for some $m \\in \\mathbb{Z}_{>0}$ iff $k \\mid v_p(n)$ for every prime $p$.',
    keyIdea:
      'Expand $a = \\prod_p p^{v_p(a)}$ and $b = \\prod_p p^{v_p(b)}$ via FTA (Thm 2.7): every multiplicative property decouples independently across primes $p$, turning $\\gcd\\cdot\\operatorname{lcm} = ab$ into $\\min(x,y) + \\max(x,y) = x + y$.',
    steps: [
      {
        label: '1. Prime Towers, Product Rule & Divisibility',
        math: [
          'ab = \\prod_p p^{v_p(a) + v_p(b)} \\implies v_p(ab) = v_p(a) + v_p(b), \\quad v_p(a^k) = k\\,v_p(a)',
          'a \\mid b \\iff \\exists\\, c \\in \\mathbb{Z}_{>0}:\\; b = ac \\iff v_p(a) \\le v_p(b) \\; (\\forall p)',
        ],
        note: 'Uniqueness in Theorem 2.7 turns each integer into a column of prime-exponent towers $(v_p(n))_p$, reading $v_p(ab)$ directly; for sufficiency of (2), set $c = \\prod_p p^{v_p(b) - v_p(a)} \\in \\mathbb{Z}_{>0}$.',
        tag: 'barA',
        chips: [{ text: '$v_p(ab) = v_p(a) + v_p(b)$', tone: 'blue', tag: 'barA' }],
      },
      {
        label: '2. GCD Intersection: Coordinatewise Minimum',
        math: [
          'd \\mid a, b \\iff \\forall p,\\; v_p(d) \\le \\min\\bigl(v_p(a), v_p(b)\\bigr)',
          'v_p(\\gcd(a,b)) = \\min\\bigl(v_p(a), v_p(b)\\bigr) \\qquad (\\text{Fig 2.2: } \\gcd(600, 90) = 2^1\\cdot 3^1\\cdot 5^1 = 30)',
        ],
        note: 'To divide BOTH $a$ and $b$, the prime tower height $v_p(d)$ cannot exceed either $v_p(a)$ or $v_p(b)$; taking the shared intersection $\\min(v_p(a), v_p(b))$ at every prime $p$ builds the greatest common divisor.',
        isKeyManipulation: true,
        tag: 'gcd',
        chips: [{ text: '$v_p(\\gcd) = \\min(v_p(a), v_p(b))$', tone: 'green', tag: 'gcd' }],
      },
      {
        label: '3. LCM Union: Coordinatewise Maximum',
        math: [
          'a, b \\mid m \\iff \\forall p,\\; v_p(m) \\ge \\max\\bigl(v_p(a), v_p(b)\\bigr)',
          'v_p(\\operatorname{lcm}(a,b)) = \\max\\bigl(v_p(a), v_p(b)\\bigr) \\qquad (\\text{Fig 2.2: } \\operatorname{lcm}(600, 90) = 2^3\\cdot 3^2\\cdot 5^2 = 1800)',
        ],
        note: 'To be divisible by BOTH $a$ and $b$, the tower height $v_p(m)$ must cover both $v_p(a)$ and $v_p(b)$; taking the union ceiling $\\max(v_p(a), v_p(b))$ at every prime $p$ yields the least common multiple.',
        isKeyManipulation: true,
        tag: 'lcm',
        chips: [{ text: '$v_p(\\operatorname{lcm}) = \\max(v_p(a), v_p(b))$', tone: 'gold', tag: 'lcm' }],
      },
      {
        label: '4. min + max = sum, Divisor Count τ(n) & Powers',
        math: [
          '\\min\\bigl(v_p(a),v_p(b)\\bigr) + \\max\\bigl(v_p(a),v_p(b)\\bigr) = v_p(a) + v_p(b) \\implies \\gcd(a,b)\\operatorname{lcm}(a,b) = ab',
          '\\tau(n) = \\prod_p \\bigl(v_p(n) + 1\\bigr), \\qquad n = m^k \\iff \\forall p,\\; k \\mid v_p(n)',
        ],
        note: 'At every prime $p$, the smaller and larger tower heights sum to $v_p(a)+v_p(b)$, proving $\\gcd\\cdot\\operatorname{lcm} = ab$ ($30\\cdot 1800 = 54000 = 600\\cdot 90$). Meanwhile each $v_p(d) \\in \\{0, \\dots, v_p(n)\\}$ gives $v_p(n)+1$ divisor choices, and $n = m^k$ iff $k \\mid v_p(n)$ for all $p$.',
        isKeyManipulation: true,
        tag: 'sum',
        chips: [
          { text: '$\\min + \\max = x + y$', tone: 'blue', tag: 'sum' },
          { text: '$\\tau(n) = \\prod (v_p(n)+1)$', tone: 'green', tag: 'sum' },
        ],
      },
    ],
    takeaway:
      'Theorem 2.13 is the master coordinate dictionary of Chapter 2: drop any divisibility, $\\gcd$/$\\operatorname{lcm}$, divisor-count, or $k$-th power statement to a single prime $p$ and solve it in one line.',
    relations: [
      { kind: 'requires', target: '2/def-2.12' },
      { kind: 'requires', target: '2/thm-2.7' },
    ],
  },
  {
    id: 'thm-2.14',
    chapter: 2,
    badge: 'Thm 2.14',
    title: 'Three-Variable gcd–lcm Identities and Distributive Lattice Laws',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    source: 'Titu 104 / Lattice Core',
    priority: 'essential',
    page: 66,
    statement:
      'For all $a, b, c \\in \\mathbb{Z}_{>0}$: (1) $\\gcd(a,b,c)\\operatorname{lcm}(ab,bc,ca) = abc$; (2) $\\operatorname{lcm}(a,b,c)\\gcd(ab,bc,ca) = abc$; (3) $\\dfrac{\\operatorname{lcm}(a,b,c)^2}{\\operatorname{lcm}(a,b)\\operatorname{lcm}(b,c)\\operatorname{lcm}(c,a)} = \\dfrac{\\gcd(a,b,c)^2}{\\gcd(a,b)\\gcd(b,c)\\gcd(c,a)}$; (4) **Distributive Lattice Laws**: $\\gcd(a, \\operatorname{lcm}(b,c)) = \\operatorname{lcm}(\\gcd(a,b), \\gcd(a,c))$ and $\\operatorname{lcm}(a, \\gcd(b,c)) = \\gcd(\\operatorname{lcm}(a,b), \\operatorname{lcm}(a,c))$.',
    keyIdea:
      'Drop to an arbitrary prime $p$, set $\\alpha = v_p(a),\\; \\beta = v_p(b),\\; \\gamma = v_p(c)$, and sort $\\alpha \\le \\beta \\le \\gamma$ by symmetry: every 3-variable identity collapses to a one-line verification in $\\min$ and $\\max$.',
    steps: [
      {
        label: '1. Sort Prime Exponents α ≤ β ≤ γ for (1) & (2)',
        math: [
          '\\min(\\alpha,\\beta,\\gamma) = \\alpha, \\qquad \\max(\\alpha+\\beta,\\beta+\\gamma,\\gamma+\\alpha) = \\beta + \\gamma',
          '\\max(\\alpha,\\beta,\\gamma) = \\gamma, \\qquad \\min(\\alpha+\\beta,\\beta+\\gamma,\\gamma+\\alpha) = \\alpha + \\beta',
          '\\alpha + (\\beta + \\gamma) = \\gamma + (\\alpha + \\beta) = \\alpha + \\beta + \\gamma = v_p(abc)',
        ],
        note: 'By unique factorization (Theorem 2.7), two positive integers are equal iff they carry the exact same exponent on EVERY prime $p$, and sorting $\\alpha \\le \\beta \\le \\gamma$ reduces both (1) and (2) to $\\alpha + (\\beta + \\gamma) = \\gamma + (\\alpha + \\beta) = \\alpha + \\beta + \\gamma$ one prime at a time!',
        isKeyManipulation: true,
        tag: 'lat-12',
        chips: [{ text: '$\\alpha + (\\beta+\\gamma) = \\alpha+\\beta+\\gamma$', tone: 'gold', tag: 'lat-12' }],
      },
      {
        label: '2. Cross-Multiply & Match Exponents for (3)',
        math: [
          '\\operatorname{lcm}(a,b,c)^2 \\gcd(a,b)\\gcd(b,c)\\gcd(c,a) = \\gcd(a,b,c)^2 \\operatorname{lcm}(a,b)\\operatorname{lcm}(b,c)\\operatorname{lcm}(c,a)',
          '2\\gamma + (\\alpha + \\beta + \\alpha) = 2\\alpha + \\beta + 2\\gamma = 2\\alpha + (\\beta + \\gamma + \\gamma)',
        ],
        note: 'With $\\alpha \\le \\beta \\le \\gamma$, the pairwise minima are $\\alpha, \\beta, \\alpha$ and pairwise maxima are $\\beta, \\gamma, \\gamma$, matching identically.',
        tag: 'lat-3',
        chips: [{ text: '$2\\alpha + \\beta + 2\\gamma$', tone: 'blue', tag: 'lat-3' }],
      },
      {
        label: '3. Distributive Lattice Laws (4) via y ≤ z',
        math: [
          '\\min\\bigl(x, \\max(y,z)\\bigr) = \\min(x, z) = \\max\\bigl(\\min(x,y),\\, \\min(x,z)\\bigr)',
          '\\max\\bigl(x, \\min(y,z)\\bigr) = \\max(x, y) = \\min\\bigl(\\max(x,y),\\, \\max(x,z)\\bigr)',
        ],
        note: 'Assuming $y = v_p(b) \\le z = v_p(c)$ by symmetry makes $\\min(x,y) \\le \\min(x,z)$ and $\\max(x,y) \\le \\max(x,z)$, proving both laws instantly (test on $(4,6,15)$: $\\gcd(4,30) = 2 = \\operatorname{lcm}(2,1)$).',
        tag: 'lat-4',
        chips: [{ text: '$\\min(x,\\max(y,z)) = \\max(\\min(x,y),\\min(x,z))$', tone: 'green', tag: 'lat-4' }],
      },
    ],
    takeaway:
      'To prove ANY identity involving $\\gcd$, $\\operatorname{lcm}$, products, or divisibility, drop immediately to a single arbitrary prime $p$ via Theorem 2.13 and sort the exponents $\\alpha \\le \\beta \\le \\gamma$: every multiplicative identity collapses to a one-line identity in $\\min$ and $\\max$.',
    pitfall:
      'Never extend $\\gcd(a,b)\\operatorname{lcm}(a,b) = ab$ naïvely to three variables: for $a=b=c=2$, $\\gcd(2,2,2)\\operatorname{lcm}(2,2,2) = 4 \\neq 8 = abc$.',
    relations: [
      { kind: 'requires', target: '2/thm-2.13' },
      { kind: 'requires', target: '2/thm-2.7' },
    ],
  },
  {
    id: 'thm-2.15',
    chapter: 2,
    badge: 'Thm 2.15',
    title: 'Core Diophantine and Primality Factorizations',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    source: 'Titu 104 / ISI–CMI Core',
    page: 68,
    statement:
      'For all integers (more generally, in any integral domain): (1) **Simon\'s Favorite Factoring Trick (SFFT)**: $xy + ax + by = k \\iff (x+b)(y+a) = k + ab$, and for any $c \\in \\mathbb{Z}\\setminus\\{0\\}$, $cxy + ax + by = k \\iff (cx+b)(cy+a) = ck + ab$. (2) **Difference and Odd Sum of $n$-th Powers**: for every $n \\in \\mathbb{Z}_{>0}$, $a^n - b^n = (a-b)\\sum_{j=0}^{n-1} a^{n-1-j} b^j$, and whenever $n \\in \\mathbb{Z}_{>0}$ is odd, $a^n + b^n = (a+b)\\sum_{j=0}^{n-1} (-1)^j a^{n-1-j} b^j$. (3) **Sophie Germain\'s Identity**: $a^4 + 4b^4 = (a^2 + 2b^2)^2 - (2ab)^2 = (a^2 - 2ab + 2b^2)(a^2 + 2ab + 2b^2)$.',
    keyIdea:
      'Each identity converts an additive expression into a forced integer product before invoking FTA: multiply SFFT by $c$ and add $ab$, telescope $a^n \\mp b^n$, and complete the square with $\\pm 4a^2 b^2$ for Sophie Germain.',
    steps: [
      {
        label: '1. Proof of Non-Monic SFFT',
        math: [
          '(cx + b)(cy + a) = c^2 xy + cax + cby + ab = c(cxy + ax + by) + ab',
          'cxy + ax + by = k \\iff (cx + b)(cy + a) = ck + ab \\quad (c \\neq 0)',
        ],
        note: 'Example: $3xy + 2x - 5y = 7 \\xrightarrow{\\times 3} 9xy + 6x - 15y = 21 \\implies (3x - 5)(3y + 2) = 11$. Setting $c = 1$ gives the monic form.',
        isKeyManipulation: true,
        tag: 'fact-sfft',
        chips: [{ text: '$(cx+b)(cy+a) = ck+ab$', tone: 'gold', tag: 'fact-sfft' }],
      },
      {
        label: '2. Telescoping Difference & Odd Sum of Powers',
        math: [
          '(a - b)\\sum_{j=0}^{n-1} a^{n-1-j} b^j = \\sum_{j=0}^{n-1} a^{n-j} b^j - \\sum_{j=0}^{n-1} a^{n-1-j} b^{j+1} = a^n - b^n',
          'n \\text{ odd, } b \\mapsto -b:\\quad a^n + b^n = (a + b)\\sum_{j=0}^{n-1} (-1)^j a^{n-1-j} b^j',
        ],
        note: 'Reindexing $j\' = j + 1$ in the second sum cancels every interior term; substituting $b \\mapsto -b$ when $n$ is odd satisfies $(-b)^n = -b^n$.',
        tag: 'fact-pow',
        chips: [{ text: '$(a \\mp b)\\sum (\\pm 1)^j a^{n-1-j} b^j$', tone: 'blue', tag: 'fact-pow' }],
      },
      {
        label: '3. Sophie Germain Completing the Square',
        math: [
          'a^4 + 4b^4 = (a^4 + 4a^2 b^2 + 4b^4) - 4a^2 b^2 = (a^2 + 2b^2)^2 - (2ab)^2',
          '= (a^2 - 2ab + 2b^2)(a^2 + 2ab + 2b^2) = \\bigl((a-b)^2 + b^2\\bigr)\\bigl((a+b)^2 + b^2\\bigr)',
        ],
        note: 'The magic is adding and subtracting $4a^2 b^2$ to complete a square minus a square: e.g. $3^4 + 4\\cdot 2^4 = 145 = (9 - 12 + 8)(9 + 12 + 8) = 5 \\cdot 29$, splitting an innocent-looking sum of fourth powers immediately.',
        isKeyManipulation: true,
        tag: 'fact-sg',
        chips: [{ text: '$a^4 + 4b^4 = (a^2+2b^2)^2 - (2ab)^2$', tone: 'green', tag: 'fact-sg' }],
      },
    ],
    takeaway:
      'Before invoking prime divisibility on a Diophantine or primality problem, scan for SFFT (bilinear $cxy + ax + by$), $a^n \\mp b^n$ (composite/odd exponents), or Sophie Germain ($A^4 + 4B^4$).',
    pitfall:
      'Over $\\mathbb{Z}^2$ (not $\\mathbb{Z}_{>0}^2$), SFFT $(x-3)(y-2) = 6$ admits $8$ signed divisor pairs ($\\pm 1\\cdot \\pm 6$, $\\pm 2\\cdot \\pm 3$), not just $4$.',
  },
  {
    id: 'thm-2.16',
    chapter: 2,
    badge: 'Thm 2.16',
    title: 'FTA Irrationality Criteria',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    source: 'Burton §3.2 & MONT',
    priority: 'essential',
    page: 69,
    statement:
      '(1) **$k$-th Root Irrationality**: For integers $n \\ge 1$ and $k \\ge 2$, $\\sqrt[k]{n} \\in \\mathbb{Q}$ iff $n = m^k$ for some $m \\in \\mathbb{Z}_{>0}$ (equivalently, $k \\mid v_p(n)$ for every prime $p$). (2) **Logarithmic Ratio Irrationality**: For integers $a, b \\ge 2$, $\\dfrac{\\ln a}{\\ln b} \\in \\mathbb{Q}$ iff $a^r = b^s$ for some $r, s \\in \\mathbb{Z}_{>0}$ (equivalently, $a$ and $b$ are positive integer powers of a common integer $c \\ge 2$). (3) **Quadratic Surds**: If $a \\in \\mathbb{R} \\setminus \\mathbb{Q}$ and there exists $b \\in \\mathbb{R}$ with $a + b \\in \\mathbb{Q}$ and $ab \\in \\mathbb{Q}$, then $a = r \\pm \\sqrt{s}$ for some $r, s \\in \\mathbb{Q}$ with $s > 0$ and $\\sqrt{s} \\notin \\mathbb{Q}$.',
    keyIdea:
      'Clear roots or logs into integer power identities ($nv^k = u^k$ or $a^r = b^s$), compare $p$-adic valuations via Theorem 2.13(1), and for (3) pin $a$ as a root of $x^2 - (a+b)x + ab = 0$.',
    steps: [
      {
        label: '1. Part (1): k-th Root Valuation Parity',
        math: [
          '\\sqrt[k]{n} = \\frac{u}{v} \\; (u, v \\in \\mathbb{Z}_{>0}) \\implies n v^k = u^k',
          'v_p(n) + k\\,v_p(v) = k\\,v_p(u) \\implies v_p(n) = k\\bigl(v_p(u) - v_p(v)\\bigr)',
        ],
        note: 'Thus $k \\mid v_p(n)$ for every prime $p$, so Theorem 2.13(5) gives $n = m^k$ with $m = \\prod_p p^{v_p(n)/k} \\in \\mathbb{Z}_{>0}$. Example: $v_3(24) = 1 \\implies \\sqrt[3]{24} \\notin \\mathbb{Q}$.',
        isKeyManipulation: true,
        tag: 'irr-root',
        chips: [{ text: '$k \\mid v_p(n) \\;(\\forall p)$', tone: 'gold', tag: 'irr-root' }],
      },
      {
        label: '2. Part (2): Logarithmic Ratio & Common Base',
        math: [
          '\\frac{\\ln a}{\\ln b} = \\frac{s}{r} \\iff r\\ln a = s\\ln b \\iff a^r = b^s',
          "r' v_p(a) = s' v_p(b) \\;(\\gcd(r',s')=1) \\implies c := \\prod_p p^{v_p(a)/s'},\\; a = c^{s'},\\; b = c^{r'}",
        ],
        note: 'Dividing by $d = \\gcd(r,s)$ gives coprime $r\', s\'$; Euclid\'s Lemma forces $s\' \\mid v_p(a)$ and $v_p(a)/s\' = v_p(b)/r\'$ for all $p$, constructing the common base $c \\ge 2$.',
        isKeyManipulation: true,
        tag: 'irr-log',
        chips: [{ text: '$a^r = b^s \\iff a=c^{s\'}, b=c^{r\'}$', tone: 'blue', tag: 'irr-log' }],
      },
      {
        label: '3. Part (3): Quadratic Surd Characterization',
        math: [
          'u = a + b \\in \\mathbb{Q},\\; v = ab \\in \\mathbb{Q} \\implies a^2 - ua + v = 0',
          'a = r \\pm \\sqrt{s}, \\qquad r := \\frac{u}{2} \\in \\mathbb{Q}, \\qquad s := \\frac{u^2 - 4v}{4} \\in \\mathbb{Q}',
        ],
        note: 'Since $a \\in \\mathbb{R} \\setminus \\mathbb{Q}$ while $r \\in \\mathbb{Q}$, $\\pm \\sqrt{s} = a - r$ is a nonzero irrational real number, forcing $s > 0$ and $\\sqrt{s} \\notin \\mathbb{Q}$.',
        tag: 'irr-quad',
        chips: [{ text: '$a = r \\pm \\sqrt{s}$', tone: 'green', tag: 'irr-quad' }],
      },
    ],
    takeaway:
      'Memorize all three FTA irrationality triggers: (1) $\\sqrt[k]{n} \\in \\mathbb{Q} \\iff k \\mid v_p(n)$ for every $p$; (2) $\\ln a / \\ln b \\in \\mathbb{Q} \\iff a^r = b^s$ (same prime support and proportional exponent vectors); (3) $a+b, ab \\in \\mathbb{Q}$ pins $a = r \\pm \\sqrt{s}$.',
    relations: [
      { kind: 'requires', target: '2/thm-2.13' },
    ],
  },
];
