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
    interactiveBridge: 'concept-whiteboard',
    source: 'Burton §3.1',
    page: 58,
    statement:
      'An integer $p > 1$ is called **prime** if its only positive divisors are $1$ and $p$. An integer $n > 1$ that is not prime is called **composite**; equivalently, $n$ is composite if and only if $n = ab$ for some integers $a, b$ satisfying $1 < a \\le b < n$. The integer $1$ is a **unit** (multiplicatively invertible in $\\mathbb{Z}$) and is neither prime nor composite.',
    keyIdea:
      'Positive integers split into three disjoint sets: the unit $\\{1\\}$, the primes (no proper divisor $1 < d < p$), and the composites ($n = ab$ with $1 < a \\le b < n$). Excluding $1$ from the primes keeps prime factorizations unique.',
    steps: [
      {
        label: '1. Three-way partition of positive integers',
        math: [
          '\\mathbb{Z}_{>0} = \\{1\\} \\;\\sqcup\\; \\{\\text{primes}\\} \\;\\sqcup\\; \\{\\text{composites}\\}',
          'n > 1 \\text{ composite} \\iff \\exists\\, a, b \\in \\mathbb{Z}:\\; n = ab,\\; 1 < a \\le b < n',
        ],
        note: 'Excluding $1$ from the primes is not a whim: if $1$ were prime, identities such as $6 = 2\\cdot 3 = 1\\cdot 2\\cdot 3 = 1^2\\cdot 2\\cdot 3$ would violate uniqueness of prime factorization.',
        isKeyManipulation: true,
        tag: 'prime-part',
        chips: [{ text: '$1 < a \\le b < n$', tone: 'gold', tag: 'prime-part' }],
      },
      {
        label: '2. Divisibility characterization of primes and composites',
        math: [
          'p > 1 \\text{ prime} \\iff \\bigl(p = ab \\; (a, b \\in \\mathbb{Z}_{>0}) \\implies a = 1 \\text{ or } b = 1\\bigr)',
          'n > 1 \\text{ composite} \\iff \\exists\\, a, b \\in \\mathbb{Z}:\\; n = ab,\\; 1 < a \\le b < n',
        ],
        note: 'Definition 2.1 defines a prime by indivisibility: it cannot be written as a product of two integers strictly greater than $1$, whereas every composite integer admits at least one such split.',
        tag: 'irred-vs-prime',
        chips: [{ text: '$p = ab \\Rightarrow a = 1 \\text{ or } b = 1$', tone: 'blue', tag: 'irred-vs-prime' }],
      },
      {
        label: '3. The unique even prime 2 and prime-factorization checks',
        math: [
          'p \\text{ even and prime} \\implies 2 \\mid p \\implies p = 2',
          'p = ab \\; (a, b \\in \\mathbb{Z}_{>0}) \\text{ prime} \\iff \\min(a, b) = 1 \\;\\text{ and }\\; \\max(a, b) = p',
        ],
        note: 'Any even integer greater than $2$ has $2$ as a proper divisor, so $2$ is the unique even prime.\n\nLikewise, whenever a prime factors into two positive integers $p = ab$, Definition 2.1 forces the smaller factor to equal $1$ and the larger to equal $p$. For positive integers $n$, $n^4 + 4 = ((n-1)^2+1)((n+1)^2+1)$ is prime only when $(n-1)^2 + 1 = 1$, giving $n = 1$.',
        tag: 'unit-role',
        chips: [{ text: '$2$ is the unique even prime', tone: 'green', tag: 'unit-role' }],
      },
    ],
    takeaway:
      'Whenever an expression factors as $AB$ and is assumed prime, verify that one factor equals $1$ and the other is strictly greater than $1$.',
    pitfall:
      'When proving $n^4 + 4$ or $a^n - b^n$ is composite by factoring it as $AB$, failing to check $A > 1$ and $B > 1$ misses valid prime values such as $1^4 + 4 = 5$ where the smaller factor equals $1$.',
  },
  {
    id: 'thm-2.4',
    chapter: 2,
    badge: 'Thm 2.4',
    title: 'Smallest Prime Divisor Bound (√n Criterion)',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    source: 'Burton §3.2',
    priority: 'essential',
    page: 59,
    bookFigure: 'Fig 2.1(a) · Sieve of Eratosthenes on {1, …, 36}',
    statement:
      'If $n > 1$ is composite, then $n$ has a prime divisor $p$ satisfying $p \\le \\sqrt{n}$. Contrapositively, if $n > 1$ has no prime divisor $p \\le \\sqrt{n}$, then $n$ is prime.',
    keyIdea:
      'Apply the Well-Ordering Principle (Def 1.1) to the set of divisors of $n$ greater than $1$. Choosing the least such divisor $p$ forces $p$ to be prime and gives $p \\le n/p$, hence $p^2 \\le n$.',
    steps: [
      {
        label: '1. Choose the least divisor p > 1',
        math: ['S = \\{d \\in \\mathbb{Z}_{>0} : d > 1 \\text{ and } d \\mid n\\} \\neq \\varnothing, \\qquad p := \\min S'],
        note: 'Because $n$ is composite, it admits a proper divisor $d$ with $1 < d < n$. Thus the set $S$ of divisors of $n$ greater than $1$ is nonempty, and by Well-Ordering it has a least element $p \\le d < n$.',
        tag: 'sqrt-min',
        chips: [{ text: '$p = \\min\\{d > 1 : d \\mid n\\}$', tone: 'blue', tag: 'sqrt-min' }],
      },
      {
        label: '2. Verify that p is prime',
        math: ['1 < c < p,\\; c \\mid p \\implies c \\mid p \\mid n \\implies c \\in S,\\; c < p \\quad (\\text{contradiction})'],
        note: 'Suppose for contradiction that $p$ is composite, so $p$ has a proper divisor $c$ with $1 < c < p$. By transitivity of divisibility, $c \\mid p$ and $p \\mid n$ imply $c \\mid n$, so $c \\in S$ with $c < p$, contradicting the minimality of $p$.',
        tag: 'sqrt-prime',
        chips: [{ text: '$p \\text{ is prime}$', tone: 'blue', tag: 'sqrt-prime' }],
      },
      {
        label: '3. Bound p ≤ √n and deduce the sieve cutoff',
        math: [
          '1 < p < n \\implies \\frac{n}{p} > 1 \\text{ and } \\frac{n}{p} \\in S',
          'p = \\min S \\implies p \\le \\frac{n}{p} \\implies p^2 \\le n \\implies p \\le \\sqrt{n}',
        ],
        note: 'Because $p < n$ and $p \\mid n$, the complementary divisor $n/p$ satisfies $n/p > 1$ and $n/p \\in S$. Minimality of $p$ forces $p \\le n/p$, giving $p^2 \\le n$ and hence $p \\le \\sqrt{n}$; in the Sieve of Eratosthenes up to $N$, crossing multiples of primes $p \\le \\sqrt{N}$ starting at $p^2$ removes every composite.',
        isKeyManipulation: true,
        tag: 'sqrt-bound',
        chips: [{ text: '$p^2 \\le n \\implies p \\le \\sqrt{n}$', tone: 'green', tag: 'sqrt-bound' }],
      },
    ],
    takeaway:
      'This bound caps trial division at $\\lfloor \\sqrt{n} \\rfloor$ and explains why each pass of the Sieve of Eratosthenes starts at $p^2$: any smaller multiple $kp$ with $2 \\le k < p$ already has a prime factor smaller than $p$.',
    pitfall:
      'Stopping trial division strictly below $\\sqrt{n}$ misses prime squares such as $289 = 17^2$ if one stops at $13$. Also note that the theorem only guarantees a smallest prime factor at most $\\sqrt{n}$; a composite number can still have a prime factor larger than $\\sqrt{n}$, as in $221 = 13 \\cdot 17$.',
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
    hint:
      'Compute $\\lfloor\\sqrt{n}\\rfloor$ first to cap your trial-division prime list. Whenever you discover a prime divisor $p$ of $2093$, divide it out and shrink your square-root cutoff for the remaining quotient.',
    keyIdea:
      'When asked to factor or certify primality of a concrete three- or four-digit integer, start by computing $\\lfloor\\sqrt{n}\\rfloor$ to bound the candidate primes ($45$ for $2093$, $22$ for $509$), and recompute the square-root bound each time a factor is pulled out.',
    steps: [
      {
        label: '1. Part (a): extract the smallest prime factor 7',
        whyMove: 'First compute $\\lfloor\\sqrt{2093}\\rfloor = 45$ to set our search ceiling, then test primes in ascending order starting from $2$ so the very first hit lets us shrink the remaining ceiling.',
        lines: [
          {
            math: '45^2 = 2025 < 2093 < 2116 = 46^2 \\implies \\lfloor\\sqrt{2093}\\rfloor = 45',
            reason: 'By Thm 2.4, if $2093$ is composite it has a prime divisor $\\le 45$.',
          },
          {
            math: '2 \\nmid 2093\\;(\\text{odd}), \\quad 3 \\nmid 2093\\;(2+0+9+3=14), \\quad 5 \\nmid 2093\\;(\\text{ends in } 3)',
            reason: 'Quick divisibility checks eliminate $2, 3,$ and $5$.',
          },
          {
            math: '2093 = 7 \\cdot 299',
            reason: 'Division by $7$ succeeds ($2100 - 7 = 7(300 - 1)$), peeling off our first prime factor.',
            highlight: true,
          },
        ],
        math: ['2 \\nmid 2093,\\; 3 \\nmid 2093\\;(2093 = 3\\cdot 697 + 2),\\; 5 \\nmid 2093', '2093 = 7 \\cdot 299'],
        note: 'Eliminating $2, 3, 5$ and dividing by $7$ yields $2093 = 7 \\cdot 299$, dropping our remaining search ceiling from $45$ all the way down to $\\lfloor\\sqrt{299}\\rfloor = 17$.',
        tag: 'we25-peel',
        chips: [{ text: '$2093 = 7 \\cdot 299$', tone: 'blue', tag: 'we25-peel' }],
      },
      {
        label: '2. Reduce the ceiling to √299 and finish factoring',
        whyMove: 'Because $2, 3, 5$ failed to divide $2093$, they cannot divide its factor $299$ either: resume trial division at $p = 7$ and stop at $\\lfloor\\sqrt{299}\\rfloor = 17$.',
        lines: [
          {
            math: '17^2 = 289 < 299 < 324 = 18^2 \\implies \\text{test only } p \\in \\{7, 11, 13, 17\\}',
            reason: 'Any prime divisor of $299$ must lie in $[7, 17]$ if $299$ is composite.',
          },
          {
            math: '299 = 7(42) + 5 = 11(27) + 2 = 13 \\cdot 23',
            reason: 'Quick mental check: $299 = 260 + 39 = 13(20 + 3) = 13 \\cdot 23$.',
            highlight: true,
          },
          {
            math: '\\lfloor\\sqrt{23}\\rfloor = 4,\\; 2, 3 \\nmid 23 \\implies 23 \\text{ is prime} \\implies 2093 = 7 \\cdot 13 \\cdot 23',
            reason: 'Both $13$ and $23$ are prime, completing the prime factorization.',
          },
        ],
        math: [
          '17^2 = 289 < 299 < 324 = 18^2 \\implies \\lfloor \\sqrt{299} \\rfloor = 17',
          '299 = 7\\cdot 42 + 5 = 11\\cdot 27 + 2 = 13\\cdot 23 \\implies 2093 = 7\\cdot 13\\cdot 23',
        ],
        note: 'Only three divisions ($7, 11, 13$) are needed on $299$ before finding $299 = 13 \\cdot 23$, leaving the complete prime factorization $2093 = 7 \\cdot 13 \\cdot 23$.',
        isKeyManipulation: true,
        tag: 'we25-shrink',
        chips: [{ text: '$\\lfloor\\sqrt{299}\\rfloor = 17$', tone: 'gold', tag: 'we25-shrink' }],
      },
      {
        label: '3. Part (b): verify 509 is prime via primes ≤ 22',
        whyMove: 'Apply the contrapositive of Theorem 2.4: list every prime up to $\\lfloor\\sqrt{509}\\rfloor = 22$ and confirm each leaves a nonzero remainder.',
        lines: [
          {
            math: '22^2 = 484 < 509 < 529 = 23^2 \\implies \\text{test } p \\in \\{2, 3, 5, 7, 11, 13, 17, 19\\}',
            reason: 'Eight primes at most $22$; every prime $\\ge 23$ has $p^2 \\ge 529 > 509$.',
          },
          {
            math: '509 = 2(254) + 1 = 3(169) + 2 = 5(101) + 4 = 7(72) + 5',
            reason: 'None of $2, 3, 5, 7$ divides $509$.',
          },
          {
            math: '509 = 11(46) + 3 = 13(39) + 2 = 17(29) + 16 = 19(26) + 15 \\implies 509 \\text{ is prime}',
            reason: 'None of $11, 13, 17, 19$ divides $509$ either, so Thm 2.4 certifies $509$ prime.',
            highlight: true,
          },
        ],
        math: [
          '22^2 = 484 < 509 < 529 = 23^2 \\implies \\text{test } p \\in \\{2, 3, 5, 7, 11, 13, 17, 19\\}',
          '509 = 2\\cdot 254 + 1, \\quad 3\\cdot 169 + 2, \\quad 5\\cdot 101 + 4, \\quad 7\\cdot 72 + 5',
          '509 = 11\\cdot 46 + 3, \\quad 13\\cdot 39 + 2, \\quad 17\\cdot 29 + 16, \\quad 19\\cdot 26 + 15',
        ],
        note: 'All eight primes up to $\\lfloor\\sqrt{509}\\rfloor = 22$ leave nonzero remainders on dividing $509$, so Theorem 2.4 certifies that $509$ is prime.',
        tag: 'we25-509',
        chips: [{ text: '$509 \\text{ is prime}$', tone: 'green', tag: 'we25-509' }],
      },
    ],
    takeaway:
      'Recomputing $\\lfloor\\sqrt{n}\\rfloor$ after peeling off each prime factor cuts the remaining search sharply: extracting $7$ from $2093$ drops the upper bound from $45$ to $17$ and skips all primes below $7$.',
    pitfall:
      'Keeping the original bound $\\sqrt{2093} \\approx 45$ or re-testing $2, 3, 5$ on the quotient $299$ wastes work; once $p$ is the least prime factor of $n$, every prime factor of $n/p$ lies at least at $p$ and at most at $\\sqrt{n/p}$ unless $n/p$ is already prime.',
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
    interactiveBridge: 'concept-whiteboard',
    source: 'Burton §3.1',
    priority: 'essential',
    page: 61,
    statement:
      'Let $p$ be a prime and $a, b \\in \\mathbb{Z}$. If $p \\mid ab$, then $p \\mid a$ or $p \\mid b$. More generally, if $p \\mid a_1 a_2 \\cdots a_k$ ($k \\ge 1$), then $p \\mid a_i$ for some $1 \\le i \\le k$; if in addition each $a_i$ is prime, then $p = a_i$ for some $i$.',
    keyIdea:
      'Because $p$ has no positive divisors other than $1$ and $p$, assuming $p \\nmid a$ forces $\\gcd(p, a) = 1$. Multiplying Bézout\'s relation $px + ay = 1$ by $b$ writes $b = p(bx) + (ab)y$, making $p \\mid b$ immediate.',
    steps: [
      {
        label: '1. Two-factor case via Bézout\'s identity',
        math: [
          'p \\nmid a \\implies \\gcd(p, a) = 1 \\implies \\exists\\, x, y \\in \\mathbb{Z}:\\; px + ay = 1',
          'p(bx) + (ab)y = b \\implies p \\mid b',
        ],
        note: 'If $p \\mid a$, we are done, including the case $a = 0$ since $p \\mid 0$. Otherwise $p \\nmid a$. Because the only positive divisors of $p$ are $1$ and $p$, their only positive common divisor is $1$, so $\\gcd(p, a) = 1$.\n\nBy Theorem 1.7, integers $x, y$ satisfy $px + ay = 1$. Multiplying by $b$ gives $b = p(bx) + (ab)y$, and since $p$ divides both terms, we obtain $p \\mid b$.',
        isKeyManipulation: true,
        tag: 'euclid-bezout',
        chips: [{ text: '$pbx + (ab)y = b$', tone: 'gold', tag: 'euclid-bezout' }],
      },
      {
        label: '2. Induction to k factors',
        math: ['p \\mid a_1(a_2 \\cdots a_{k+1}) \\implies p \\mid a_1 \\text{ or } p \\mid a_2 \\cdots a_{k+1}'],
        note: 'The base case $k = 1$ is tautological. For the inductive step, view $a_1 a_2 \\cdots a_{k+1}$ as $a_1(a_2 \\cdots a_{k+1})$, apply the two-factor case to get $p \\mid a_1$ or $p \\mid a_2 \\cdots a_{k+1}$, and apply the inductive hypothesis in the second branch.',
        tag: 'euclid-ind',
        chips: [{ text: '$p \\mid a_1\\cdots a_k \\Rightarrow \\exists i,\\; p \\mid a_i$', tone: 'blue', tag: 'euclid-ind' }],
      },
      {
        label: '3. Equality when the factors are prime',
        math: ['a_i \\text{ prime and } p \\mid a_i \\implies p \\in \\{1, a_i\\} \\implies p = a_i'],
        note: 'If each $a_i$ is prime, then $p \\mid a_i$ forces $p \\in \\{1, a_i\\}$. Because $p > 1$, we must have $p = a_i$, which is the exact cancellation step needed to prove uniqueness in Theorem 2.7.',
        tag: 'euclid-eq',
        chips: [{ text: '$p = a_i$', tone: 'green', tag: 'euclid-eq' }],
      },
    ],
    takeaway:
      'Euclid\'s Lemma is where Bézout\'s identity enters multiplicative number theory: it is the exact step that upgrades an irreducible integer into a prime and makes unique factorization hold in $\\mathbb{Z}$.',
    pitfall:
      'The implication $n \\mid ab \\implies n \\mid a$ or $n \\mid b$ fails for composite $n$: for instance, $6 \\mid 4 \\cdot 9$ while $6 \\nmid 4$ and $6 \\nmid 9$. Even for a prime square, $p^2 \\mid ab$ only implies $v_p(a) + v_p(b) \\ge 2$, not $p^2 \\mid a$ or $p^2 \\mid b$ (test $4 \\mid 2 \\cdot 6$).',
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
    interactiveBridge: 'concept-whiteboard',
    source: 'Burton §3.1',
    priority: 'both',
    page: 61,
    statement:
      'Every integer $n > 1$ can be expressed as a product of prime numbers $n = p_1 p_2 \\cdots p_r$ ($r \\ge 1$, a single prime being a product of one factor), and this factorization is unique up to the ordering of the prime factors: if $p_1 \\cdots p_r = q_1 \\cdots q_s$ with every $p_i, q_j$ prime, then $r = s$ and $(p_1, \\dots, p_r)$ is a permutation of $(q_1, \\dots, q_s)$.',
    keyIdea:
      'Apply the Well-Ordering Principle (Def 1.1) twice. First, take the least integer $n > 1$ without a prime factorization; splitting $n = d \\cdot (n/d)$ contradicts minimality.\n\nSecond, take the least $n > 1$ with two distinct factorizations, where canceling $p_1 = q_j$ via Lemma 2.6 again contradicts minimality.',
    whyItWorks:
      'Existence holds because repeatedly splitting composite numbers strictly decreases the factors and must terminate at primes. Uniqueness is subtler and relies on Euclid\'s Lemma: a prime dividing a product must match one of the factors on the other side, allowing the two factorizations to cancel prime by prime.',
    steps: [
      {
        label: '1. Existence via minimal counterexample',
        math: [
          'C := \\{m > 1 : m \\text{ not a prime product}\\}, \\qquad n := \\min C',
          'n \\text{ composite} \\implies \\exists\\, d \\mid n \\; (1 < d < n) \\implies d,\\; \\frac{n}{d} \\notin C',
        ],
        note: 'Assume counterexamples exist and let $n > 1$ be the least integer that is not a product of primes. Then $n$ cannot be prime (a one-factor product of primes), so $n$ has a proper divisor $d$ with $1 < d < n$. By minimality of $n$, both $d$ and $n/d$ factor into primes, so multiplying their factorizations factors $n = d \\cdot (n/d)$, a contradiction.',
        tag: 'fta-exist',
        chips: [{ text: '$n = d \\cdot (n/d) \\implies \\text{existence}$', tone: 'blue', tag: 'fta-exist' }],
      },
      {
        label: '2. Uniqueness setup: minimal ambiguous integer n',
        math: [
          'U := \\{m > 1 : m \\text{ has } \\ge 2 \\text{ prime factorizations}\\}, \\qquad n := \\min U',
          'n = p_1 p_2 \\cdots p_r = q_1 q_2 \\cdots q_s \\qquad (r, s \\ge 2)',
        ],
        note: 'Assume ambiguous integers exist and let $n > 1$ be minimal with two distinct prime factorizations $p_1 \\cdots p_r = q_1 \\cdots q_s$. If $r = 1$, then $p_1 = q_1 \\cdots q_s$ forces $s = 1$ and $p_1 = q_1$ by definition of a prime, contradicting distinctness; hence $r, s \\ge 2$.',
        tag: 'fta-minu',
        chips: [{ text: '$p_1\\cdots p_r = q_1\\cdots q_s$', tone: 'blue', tag: 'fta-minu' }],
      },
      {
        label: '3. Cancel p₁ = qⱼ via Euclid\'s Lemma',
        math: [
          'p_1 \\mid q_1 q_2 \\cdots q_s \\xrightarrow{\\text{Lem 2.6}} p_1 = q_j \\text{ for some } 1 \\le j \\le s',
          '\\frac{n}{p_1} = p_2 \\cdots p_r = q_1 \\cdots \\widehat{q_j} \\cdots q_s \\quad \\left(1 < \\frac{n}{p_1} < n\\right)',
        ],
        note: 'Since $p_1 \\mid q_1 \\cdots q_s$ and every $q_j$ is prime, Lemma 2.6 gives $p_1 = q_j$ for some $j$. Dividing by $p_1$ yields $1 < n/p_1 < n$, so by minimality of $n$ the two factorizations of $n/p_1$ agree up to order; restoring $p_1 = q_j$ shows the factorizations of $n$ agreed as well, a contradiction.',
        isKeyManipulation: true,
        tag: 'fta-cancel',
        chips: [{ text: '$p_1 = q_j \\implies n/p_1 < n$', tone: 'gold', tag: 'fta-cancel' }],
      },
    ],
    altSolutions: [
      {
        title: 'Alt: Lindemann–Zermelo minimal-counterexample descent (without Bézout)',
        summary:
          'Proves uniqueness directly from Well-Ordering without Bézout\'s identity or Euclid\'s Lemma by forming $n = m - p_1 q_2 \\cdots q_s$ on the least counterexample $m$.',
        steps: [
          {
            label: '1. Choose the least counterexample m with disjoint prime factors',
            whyMove: 'To prove uniqueness without Bézout or Euclid’s Lemma, pick the smallest ambiguous integer $m > 1$ by the Well-Ordering Principle (Def 1.1) and verify its two factorizations share no prime.',
            lines: [
              {
                math: 'm = \\min U = p_1 p_2 \\cdots p_r = q_1 q_2 \\cdots q_s \\qquad (p_1 \\le \\dots \\le p_r,\\; q_1 \\le \\dots \\le q_s,\\; r, s \\ge 2)',
                reason: 'If $r = 1$ then $p_1 = q_1 \\cdots q_s$ forces $s = 1$ and $p_1 = q_1$, so $r, s \\ge 2$.',
              },
              {
                math: '\\{p_1, \\dots, p_r\\} \\cap \\{q_1, \\dots, q_s\\} = \\varnothing, \\qquad \\text{by symmetry, } p_1 < q_1',
                reason: 'Any common prime $p$ could be divided out to produce a smaller ambiguous integer $m / p \\in U$, contradicting minimality.',
                highlight: true,
              },
            ],
            math: [
              'm = p_1 p_2 \\cdots p_r = q_1 q_2 \\cdots q_s \\qquad (p_1 \\le \\dots \\le p_r,\\; q_1 \\le \\dots \\le q_s,\\; r, s \\ge 2)',
              '\\{p_1, \\dots, p_r\\} \\cap \\{q_1, \\dots, q_s\\} = \\varnothing, \\qquad \\text{by symmetry, } p_1 < q_1',
            ],
            note: 'Having established existence by strong induction, suppose $U = \\{n > 1 : n \\text{ has two distinct prime factorizations}\\}$ is nonempty and take $m = \\min U$. No prime can appear on both sides (dividing by it would produce a smaller element of $U$), and $r, s \\ge 2$ since a prime cannot equal a product of two or more primes.',
            tag: 'zerm-min',
            chips: [{ text: '$p_1 < q_1$, disjoint primes', tone: 'blue', tag: 'zerm-min' }],
          },
          {
            label: '2. Form the smaller witness n = m - p₁q₂⋯qₛ',
            whyMove: 'Subtract the hybrid product $p_1 q_2 \\cdots q_s$ from $m$ so the difference $n$ falls strictly below $m$ (where unique factorization already holds) while still keeping both $p_1$ and $q_2 \\cdots q_s$ as factors.',
            lines: [
              {
                math: 'n := m - p_1 q_2 \\cdots q_s = p_1(p_2 \\cdots p_r - q_2 \\cdots q_s) = (q_1 - p_1) q_2 \\cdots q_s',
                reason: 'Replacing $m$ by $p_1 \\cdots p_r$ pulls out $p_1$; replacing $m$ by $q_1 \\cdots q_s$ pulls out $q_2 \\cdots q_s$.',
              },
              {
                math: 'q_1 - p_1 \\ge 1 \\;\\land\\; q_2 \\cdots q_s \\ge 2 \\implies 1 < n < m \\implies n \\text{ has a unique prime factorization}',
                reason: 'Minimality of $m = \\min U$ forces unique factorization for $n$, and $p_1 \\mid n$ places $p_1$ inside that unique factorization.',
                highlight: true,
              },
            ],
            math: [
              'n := m - p_1 q_2 \\cdots q_s = p_1(p_2 \\cdots p_r - q_2 \\cdots q_s) = (q_1 - p_1) q_2 \\cdots q_s',
              'q_1 - p_1 \\ge 1 \\;\\text{ and }\\; q_2 \\cdots q_s \\ge 2 \\implies 1 < n < m',
            ],
            note: 'Since $p_1 < q_1$ and $s \\ge 2$, the integer $n = (q_1 - p_1) q_2 \\cdots q_s$ satisfies $1 < n < m$, so by minimality of $m$ it has a unique prime factorization.\n\nMoreover, $n \\ge q_2 \\ge q_1 > p_1$ gives $n/p_1 > 1$, and $n = p_1(p_2 \\cdots p_r - q_2 \\cdots q_s)$ shows $p_1 \\mid n$. Multiplying $p_1$ by a prime factorization of $n/p_1$ proves $p_1$ appears in the unique factorization of $n$.',
            isKeyManipulation: true,
            tag: 'zerm-diff',
            chips: [{ text: '$1 < n < m,\\; p_1 \\mid n$', tone: 'gold', tag: 'zerm-diff' }],
          },
          {
            label: '3. Force p₁ | (q₁ - p₁) to reach a contradiction',
            lines: [
              {
                math: 'n = (q_1 - p_1) q_2 \\cdots q_s \\;\\land\\; p_1 \\notin \\{q_2, \\dots, q_s\\} \\implies p_1 \\mid (q_1 - p_1)',
                reason: 'Since $p_1$ appears in the unique prime factorization of $n$ and is not among $q_2, \\dots, q_s$, it must appear in the prime factorization of $q_1 - p_1$.',
              },
              {
                math: 'p_1 \\mid (q_1 - p_1) \\implies p_1 \\mid \\bigl((q_1 - p_1) + p_1\\bigr) = q_1 \\implies p_1 = q_1 \\quad (\\bot \\text{ to } p_1 < q_1)',
                reason: 'A prime dividing another prime must equal it, contradicting $p_1 < q_1$.',
                highlight: true,
              },
            ],
            math: [
              'n = (q_1 - p_1) q_2 \\cdots q_s \\;\\land\\; p_1 \\notin \\{q_2, \\dots, q_s\\} \\implies p_1 \\mid (q_1 - p_1)',
              'p_1 \\mid (q_1 - p_1) \\implies p_1 \\mid q_1 \\implies p_1 = q_1 \\quad (\\text{contradiction})',
            ],
            note: 'Combining a prime factorization of $q_1 - p_1$ (empty if $q_1 - p_1 = 1$) with $q_2 \\cdots q_s$ yields the unique prime factorization of $n$. Because $p_1$ must appear in this factorization while $p_1 \\notin \\{q_2, \\dots, q_s\\}$, we obtain $q_1 - p_1 > 1$ and $p_1 \\mid (q_1 - p_1)$, which gives $p_1 \\mid q_1$ and contradicts $p_1 < q_1$.',
            tag: 'zerm-done',
            chips: [{ text: '$p_1 \\mid (q_1 - p_1) \\Rightarrow p_1 = q_1$', tone: 'green', tag: 'zerm-done' }],
          },
        ],
      },
    ],
    takeaway:
      'Unique prime factorization lets us replace multiplicative equations in $\\mathbb{Z}_{>0}$ with independent linear equations on prime exponents.',
    pitfall:
      'Calling $1$ prime breaks uniqueness via $6 = 2\\cdot 3 = 1\\cdot 2\\cdot 3$. Also keep in mind that unique factorization is a property of $\\mathbb{Z}$, not every number ring: in $\\mathbb{Z}[\\sqrt{-5}]$, the integer $6 = 2\\cdot 3 = (1 + \\sqrt{-5})(1 - \\sqrt{-5})$ admits two genuinely distinct irreducible factorizations.',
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
    interactiveBridge: 'concept-whiteboard',
    source: 'Burton §3.1',
    page: 61,
    statement:
      'Grouping identical primes in strictly ascending order yields the unique **canonical form** of any integer $n > 1$: $n = p_1^{a_1} p_2^{a_2} \\cdots p_k^{a_k}$, where $p_1 < p_2 < \\cdots < p_k$ are primes and $a_1, \\dots, a_k \\in \\mathbb{Z}_{>0}$. For $n = 1$, this is the empty product ($k = 0$).',
    keyIdea:
      'Group repeated primes from Theorem 2.7 into prime powers with positive exponents and order the bases strictly ($p_1 < p_2 < \\cdots < p_k$) so that each positive integer has a single canonical representation.',
    steps: [
      {
        label: '1. Ascending prime powers',
        math: ['n = p_1^{a_1} p_2^{a_2} \\cdots p_k^{a_k} \\qquad (p_1 < p_2 < \\cdots < p_k,\\; a_i \\in \\mathbb{Z}_{>0})'],
        note: 'Collecting repeated occurrences of each prime into a positive exponent $a_i$ and insisting on $p_1 < p_2 < \\cdots < p_k$ removes all permutation ambiguity from Theorem 2.7.',
        isKeyManipulation: true,
        tag: 'canon-form',
        chips: [{ text: '$n = \\prod_{i=1}^k p_i^{a_i}$', tone: 'gold', tag: 'canon-form' }],
      },
      {
        label: '2. Empty product convention for n = 1',
        math: ['1 = \\prod_{i \\in \\varnothing} p_i^{a_i} \\qquad (k = 0)'],
        note: 'Interpreting $n = 1$ as the empty product ($k = 0$) makes multiplicative formulas such as $\\tau(n) = \\prod (a_i + 1)$ and $v_p(1) = 0$ work uniformly at $n = 1$ without separate cases.',
        tag: 'canon-one',
        chips: [{ text: '$k = 0 \\iff n = 1$', tone: 'blue', tag: 'canon-one' }],
      },
      {
        label: '3. Reading divisors directly from canonical form',
        math: [
          '2520 = 2^3 \\cdot 3^2 \\cdot 5^1 \\cdot 7^1',
          'd \\mid n \\iff d = p_1^{b_1} p_2^{b_2} \\cdots p_k^{b_k} \\quad \\text{with } 0 \\le b_i \\le a_i \\; (\\forall\\, 1 \\le i \\le k)',
        ],
        note: 'Once $n$ is in canonical form, every positive divisor $d \\mid n$ uses only the primes $p_1, \\dots, p_k$ with exponents $0 \\le b_i \\le a_i$. Otherwise some prime dividing $d$ would fail to divide $n$ or exceed its multiplicity in $n$, contradicting Theorem 2.7.\n\nCanonical form therefore prepares the exponent coordinates $v_p(n)$ introduced in Definition 2.12.',
        tag: 'canon-ex',
        chips: [{ text: '$0 \\le b_i \\le a_i$', tone: 'green', tag: 'canon-ex' }],
      },
    ],
    takeaway:
      'Canonical form standardizes both the ordering of primes and their multiplicities, providing the coordinate system for the $p$-adic valuation $v_p(n)$.',
    pitfall:
      'Allowing zero exponents $a_i = 0$ or dropping strict ordering $p_1 < \\cdots < p_k$ destroys uniqueness of the written factor list; similarly, $n = 1$ is the empty product ($k = 0$), not a prime power.',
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
      'Assume for contradiction that $p_1, \\dots, p_r$ is the complete list of primes, form $N = p_1 p_2 \\cdots p_r + 1 > 1$, and take any prime divisor $q$ of $N$. Since every $p_i$ divides $N - 1$, having $q = p_i$ would force $q \\mid 1$, so $q$ cannot lie on the list.',
    whyItWorks:
      'Adding $1$ to the product of any finite set of primes produces an integer $N > 1$ that leaves remainder $1$ upon division by each listed prime. Therefore no prime on the list can divide $N$, yet $N$ must have at least one prime divisor.',
    steps: [
      {
        label: '1. Assume a finite list of primes and form N = P + 1',
        whyMove: 'To build an integer that dodges every prime on a finite list $p_1, \\dots, p_r$, multiply them all together and shift by $+1$.',
        lines: [
          {
            math: '\\text{Suppose } \\{p_1, p_2, \\dots, p_r\\} \\; (r \\ge 1) \\text{ is the complete list of all primes}',
            reason: 'The list is nonempty since $2$ is prime.',
          },
          {
            math: 'P := p_1 p_2 \\cdots p_r \\ge 2, \\qquad N := P + 1 \\ge 3 > 1',
            reason: 'Adding $1$ makes $N$ strictly larger than $1$, so $N$ must have at least one prime divisor.',
            highlight: true,
          },
        ],
        math: ['P := p_1 p_2 \\cdots p_r, \\qquad N := P + 1 \\ge 2 + 1 = 3 > 1'],
        note: 'Assuming only finitely many primes $p_1, \\dots, p_r$ exist, we form their product $P = p_1 \\cdots p_r$ and shift by $+1$ to build $N = P + 1 \\ge 3$.',
        isKeyManipulation: true,
        tag: 'build',
        chips: [{ text: '$N = p_1\\cdots p_r + 1$', tone: 'gold', tag: 'build' }],
      },
      {
        label: '2. Check remainders upon division by each listed prime',
        lines: [
          {
            math: 'N = p_i \\cdot \\left(\\frac{P}{p_i}\\right) + 1 \\qquad (0 < 1 < p_i,\\; \\forall\\, 1 \\le i \\le r)',
            reason: 'By uniqueness in the Division Algorithm (Thm 1.3), dividing $N$ by any $p_i$ leaves remainder $1 \\neq 0$, so $p_i \\nmid N$.',
            highlight: true,
          },
          {
            math: '\\text{Caution: } 2\\cdot 3\\cdot 5\\cdot 7\\cdot 11\\cdot 13 + 1 = 30031 = 59 \\cdot 509',
            reason: '$N$ itself need not be prime; the proof only needs that none of the listed $p_i$ divides $N$.',
          },
        ],
        math: [
          'N = p_i \\cdot \\frac{P}{p_i} + 1 \\implies p_i \\nmid N \\quad (\\forall\\, 1 \\le i \\le r)',
          '\\text{Numerical caution: } 2\\cdot 3\\cdot 5\\cdot 7\\cdot 11\\cdot 13 + 1 = 30031 = 59 \\cdot 509',
        ],
        note: 'Dividing $N = P + 1$ by any listed prime $p_i$ leaves remainder $1$ (Thm 1.3), so no $p_i$ divides $N$. Remember that $N$ itself can be composite, as $30031 = 59 \\cdot 509$ demonstrates.',
        tag: 'rem',
        chips: [{ text: '$N = p_i(P/p_i) + 1$', tone: 'blue', tag: 'rem' }],
      },
      {
        label: '3. Take a prime divisor q of N',
        lines: [
          {
            math: 'N \\ge 3 > 1 \\xrightarrow{\\text{Thm 2.4 / Thm 2.7}} \\exists\\text{ prime } q :\\; q \\mid N',
            reason: 'Every integer greater than $1$ admits at least one prime divisor (either $N$ itself if prime, or a prime factor $\\le \\sqrt{N}$).',
            highlight: true,
          },
          {
            math: '\\text{By our finiteness assumption, } q = p_i \\text{ for some } 1 \\le i \\le r',
            reason: 'If $\\{p_1, \\dots, p_r\\}$ were all primes, $q$ would have to appear on the list.',
          },
        ],
        math: ['N > 1 \\implies \\exists \\text{ prime } q :\\; q \\mid N'],
        note: 'Because $N > 1$, Theorem 2.4 guarantees at least one prime divisor $q \\mid N$. Under our assumption that $p_1, \\dots, p_r$ exhaust all primes, $q$ must equal some $p_i$.',
        tag: 'newp',
        chips: [{ text: '$\\exists \\text{ prime } q : q \\mid N$', tone: 'violet', tag: 'newp' }],
      },
      {
        label: '4. Deduce q | 1 for a contradiction',
        lines: [
          {
            math: 'q = p_i \\implies q \\mid N \\;\\land\\; q \\mid P \\xrightarrow{\\text{Thm 1.5(g)}} q \\mid (N - P) = 1',
            reason: 'Any common divisor of $N$ and $P$ divides their difference $N - P = 1$.',
            highlight: true,
          },
          {
            math: 'q > 1 \\;\\land\\; q \\mid 1 \\; (\\bot \\text{ to Thm 1.5(b)}) \\implies \\text{infinitely many primes}',
            reason: 'No prime $q > 1$ can divide $1$, so no finite list exhausts all primes (every prime divisor of $N$, such as $59$ and $509$ for $30031$, lies strictly outside the starting list).',
          },
        ],
        math: ['q = p_i \\implies q \\mid N \\;\\text{ and }\\; q \\mid P \\implies q \\mid (N - P) = 1'],
        note: 'Since $q = p_i$ divides both $N$ and $P$, it must divide $N - P = 1$, impossible for a prime $q > 1$. Therefore no finite list can contain all primes.',
        tag: 'sub',
        chips: [
          { text: '$q \\mid 1$ (contradiction)', tone: 'red', tag: 'sub' },
          { text: 'New prime $q \\notin \\{p_1,\\dots,p_r\\}$', tone: 'green', tag: 'newp' },
        ],
      },
    ],
    altSolutions: [
      {
        title: 'Alt: Goldbach\'s proof via pairwise coprime Fermat numbers',
        summary:
          'Builds an infinite sequence $F_n = 2^{2^n} + 1$ whose terms are pairwise coprime via $F_n - 2 = \\prod_{k=0}^{n-1} F_k$, so selecting one prime divisor from each term yields infinitely many distinct primes.',
        steps: [
          {
            label: '1. Define Fₙ and prove the product recurrence',
            whyMove: 'Multiply $F_0 F_1 \\cdots F_{n-1}$ by $(2 - 1) = 1$ (or induct using $(x - 1)(x + 1) = x^2 - 1$) to link $F_n$ to all earlier Fermat numbers.',
            lines: [
              {
                math: 'F_n := 2^{2^n} + 1 \\quad (n \\ge 0): \\quad F_0 = 3,\\; F_1 = 5,\\; F_2 = 17,\\; F_3 = 257, \\dots',
                reason: 'Base $n = 1$: $F_1 - 2 = 3 = F_0$.',
              },
              {
                math: '\\prod_{k=0}^{n} F_k = (F_n - 2)F_n = (2^{2^n} - 1)(2^{2^n} + 1) = 2^{2^{n+1}} - 1 = F_{n+1} - 2',
                reason: 'Difference of squares closes the induction step, proving $F_n - 2 = \\prod_{k=0}^{n-1} F_k$ for every $n \\ge 1$.',
                highlight: true,
              },
            ],
            math: [
              'F_n := 2^{2^n} + 1 \\quad (n \\ge 0): \\quad F_0 = 3,\\; F_1 = 5,\\; F_2 = 17,\\; F_3 = 257,\\; \\dots',
              'F_n - 2 = \\prod_{k=0}^{n-1} F_k \\qquad (\\forall\\, n \\ge 1)',
            ],
            note: 'Induction on $n \\ge 1$ using $(2^{2^n} - 1)(2^{2^n} + 1) = 2^{2^{n+1}} - 1$ proves $F_n - 2 = \\prod_{k=0}^{n-1} F_k$ cleanly.',
            isKeyManipulation: true,
            tag: 'gold-prod',
            chips: [{ text: '$F_n - 2 = \\prod_{k=0}^{n-1} F_k$', tone: 'gold', tag: 'gold-prod' }],
          },
          {
            label: '2. Deduce pairwise coprimality of Fₘ and Fₙ',
            lines: [
              {
                math: '0 \\le m < n,\\; d = \\gcd(F_m, F_n) \\implies d \\mid F_m \\mid (F_n - 2) \\;\\land\\; d \\mid F_n \\implies d \\mid \\bigl(F_n - (F_n - 2)\\bigr) = 2',
                reason: 'Since $F_m$ is one of the factors in $F_n - 2$, Thm 1.5(g) forces $d \\mid 2$.',
              },
              {
                math: 'F_n = 2^{2^n} + 1 \\text{ is odd} \\implies 2 \\nmid d \\implies \\gcd(F_m, F_n) = 1',
                reason: 'The only positive odd divisor of $2$ is $1$, proving pairwise coprimality.',
                highlight: true,
              },
            ],
            math: [
              '0 \\le m < n,\\; d = \\gcd(F_m, F_n) \\implies d \\mid F_m \\mid (F_n - 2) \\;\\land\\; d \\mid F_n \\implies d \\mid 2',
              'F_n = 2^{2^n} + 1 \\text{ is odd} \\implies 2 \\nmid d \\implies \\gcd(F_m, F_n) = 1',
            ],
            note: 'Any common divisor $d$ of $F_m$ and $F_n$ ($m < n$) divides $F_n - (F_n - 2) = 2$, and since every $F_k$ is odd, we must have $\\gcd(F_m, F_n) = 1$.',
            isKeyManipulation: true,
            tag: 'gold-cop',
            chips: [{ text: '$\\gcd(F_m, F_n) = 1 \\; (m \\neq n)$', tone: 'blue', tag: 'gold-cop' }],
          },
          {
            label: '3. Select one prime factor from each Fₙ',
            lines: [
              {
                math: 'F_n \\ge 3 > 1 \\xrightarrow{\\text{Thm 2.4}} \\exists\\text{ prime } q_n \\mid F_n \\qquad (n = 0, 1, 2, \\dots)',
                reason: 'Each Fermat number supplies at least one prime divisor $q_n$ (even when $F_5 = 641 \\cdot 6700417$ is composite).',
              },
              {
                math: 'm \\neq n \\implies \\gcd(F_m, F_n) = 1 \\implies q_m \\neq q_n',
                reason: 'If $q_m = q_n$, that prime would divide $\\gcd(F_m, F_n) = 1$, impossible. Thus $q_0, q_1, q_2, \\dots$ are infinitely many distinct primes.',
                highlight: true,
              },
            ],
            math: [
              'F_n \\ge 3 > 1 \\implies \\exists\\text{ prime } q_n \\mid F_n \\qquad (n = 0, 1, 2, \\dots)',
              'm \\neq n \\implies \\gcd(F_m, F_n) = 1 \\implies q_m \\neq q_n',
            ],
            note: 'Picking one prime factor $q_n \\mid F_n$ for each $n \\ge 0$ produces an infinite list of distinct primes because pairwise coprimality forbids any repeat.',
            tag: 'gold-inf',
            chips: [{ text: '$q_0, q_1, q_2, \\dots$ all distinct primes', tone: 'green', tag: 'gold-inf' }],
          },
        ],
      },
    ],
    takeaway:
      'Euclid\'s argument never claims that $p_1 \\cdots p_r + 1$ is prime ($30031 = 59 \\cdot 509$); it works because every prime divisor of $p_1 \\cdots p_r + 1$ is absent from the starting set.',
    pitfall:
      'Writing "therefore $N = p_1 \\cdots p_r + 1$ is a new prime" is a common slip in proofs; at $r = 6$, $2\\cdot 3\\cdot 5\\cdot 7\\cdot 11\\cdot 13 + 1 = 30031 = 59 \\cdot 509$ is composite.',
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
    interactiveBridge: 'concept-whiteboard',
    source: 'Burton §3.2',
    priority: 'essential',
    page: 62,
    statement:
      '(a) There are infinitely many primes of the form $4k + 3$ ($k \\in \\mathbb{Z}_{\\ge 0}$). (b) There are infinitely many primes of the form $6k + 5$ ($k \\in \\mathbb{Z}_{\\ge 0}$).',
    keyIdea:
      'Integers of the form $dk + 1$ are closed under multiplication. Taking the product $P$ of a finite list of primes and forming $4P - 1 = 4(P - 1) + 3$ or $6P - 1 = 6(P - 1) + 5$ builds a number that cannot factor solely into $4k + 1$ or $6k + 1$ primes.',
    steps: [
      {
        label: '1. Multiplicative closure of integers of the form dk + 1',
        math: ['(dk + 1)(dk\' + 1) = d(dkk\' + k + k\') + 1'],
        note: 'For any divisor $d \\in \\mathbb{Z}_{>0}$, expanding $(dk + 1)(dk\' + 1) = d(dkk\' + k + k\') + 1$ shows by induction that any finite product of integers leaving remainder $1$ upon division by $d$ still leaves remainder $1$.',
        isKeyManipulation: true,
        tag: 'ap-closure',
        chips: [{ text: '$(dk+1)(dk\'+1) = dk\'\'+1$', tone: 'gold', tag: 'ap-closure' }],
      },
      {
        label: '2. Part (a): infinitely many primes of the form 4k + 3',
        math: [
          'P := \\text{product of all } 4k + 3 \\text{ primes } (P \\ge 3), \\qquad 4P - 1 = 4(P - 1) + 3 \\ge 11',
          'q \\mid (4P - 1),\\; q = 4k + 3; \\qquad q \\mid P \\implies q \\mid \\bigl(4P - (4P - 1)\\bigr) = 1 \\; (\\text{contradiction})',
        ],
        note: 'The list of $4k + 3$ primes is nonempty, since $3$ is one. Suppose only finitely many exist, let $P \\ge 3$ be their product, and form $4P - 1 = 4(P - 1) + 3 \\ge 11$.\n\nSince $4P - 1$ is odd, every prime factor of $4P - 1$ is odd and has the form $4k + 1$ or $4k + 3$ (Thm 1.3). If every prime factor had the form $4k + 1$, Step 1 would force $4P - 1$ to leave remainder $1$ on division by $4$, contradicting $4(P - 1) + 3$.\n\nHence some $4k + 3$ prime $q$ divides $4P - 1$. If $q$ were already in $P$, then $q$ would divide both $4P - 1$ and $4P$, forcing $q \\mid 1$, a contradiction.',
        tag: 'ap-4k3',
        chips: [{ text: '$4P - 1 = 4(P - 1) + 3$', tone: 'blue', tag: 'ap-4k3' }],
      },
      {
        label: '3. Part (b): infinitely many primes of the form 6k + 5',
        math: [
          'P := \\text{product of all } 6k + 5 \\text{ primes } (P \\ge 5), \\qquad 6P - 1 = 6(P - 1) + 5 \\ge 29',
          '2, 3 \\nmid (6P - 1) \\implies \\text{every prime } q \\mid (6P - 1) \\text{ is } 6k + 1 \\text{ or } 6k + 5',
        ],
        note: 'Similarly, the list of $6k + 5$ primes is nonempty, since $5$ is one. Suppose only finitely many exist, let $P \\ge 5$ be their product, and set $6P - 1 = 6(P - 1) + 5 \\ge 29$.\n\nBecause $6P - 1$ leaves remainder $1$ upon division by $2$ and $2$ upon division by $3$, neither $2$ nor $3$ divides $6P - 1$. Every prime factor therefore exceeds $3$ and takes the form $6k + 1$ or $6k + 5$ (Bridge 2.1).\n\nIf all prime factors had the form $6k + 1$, Step 1 would force $6P - 1$ to leave remainder $1$ on division by $6$, contradicting $6(P - 1) + 5$. Thus some $6k + 5$ prime $q$ divides $6P - 1$, and $q \\nmid P$ because $q \\mid P$ would force $q \\mid 1$.',
        tag: 'ap-6k5',
        chips: [{ text: '$6P - 1 = 6(P - 1) + 5$', tone: 'green', tag: 'ap-6k5' }],
      },
    ],
    takeaway:
      'A linear Euclid construction $dP - 1$ succeeds whenever the remaining coprime remainders upon division by $d$ form a multiplicatively closed set (here just $4m + 1$ and $6m + 1$).',
    pitfall:
      'Trying $N = 4P + 1$ does not prove infinitely many primes of the form $4k + 1$: for example, $4(5) + 1 = 21 = 3 \\cdot 7$ factors entirely into $4k + 3$ primes, because $(4a + 3)(4b + 3)$ lands back in $4m + 1$. The $4k + 1$ case uses $(2P)^2 + 1$ and quadratic residues (Chapters 5 and 9).',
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
    interactiveBridge: 'concept-whiteboard',
    source: 'Burton §3.2',
    priority: 'essential',
    page: 63,
    bookFigure: 'Fig 2.1(b) · Composite Block [5! + 2, 5! + 5] Inside Prime Gap (113, 127)',
    statement:
      'For every integer $n \\ge 2$, the $n - 1$ consecutive integers $n! + 2,\\; n! + 3,\\; \\dots,\\; n! + n$ are all composite. Equivalently, replacing $n$ by $n + 1$ yields $n$ consecutive composite integers $(n+1)! + 2, \\dots, (n+1)! + (n+1)$.',
    keyIdea:
      'Each offset $k \\in \\{2, \\dots, n\\}$ already occurs as a factor of $n!$, so $k$ divides both $n!$ and $n! + k$. Since $1 < k < n! + k$, every term in the block is composite.',
    steps: [
      {
        label: '1. Exhibit the divisor k of n! + k',
        math: ['\\forall\\, k \\in \\{2, 3, \\dots, n\\}:\\quad k \\mid n! \\;\\text{ and }\\; k \\mid k \\implies k \\mid (n! + k)'],
        note: 'For each $k \\in \\{2, 3, \\dots, n\\}$, the integer $k$ appears in the product $n! = 1 \\cdot 2 \\cdots n$, so $k \\mid n!$. Since $k \\mid k$ as well, Theorem 1.5(g) gives $k \\mid (n! + k)$.',
        isKeyManipulation: true,
        tag: 'gap-div',
        chips: [{ text: '$k \\mid (n! + k)$', tone: 'gold', tag: 'gap-div' }],
      },
      {
        label: '2. Verify that k is a proper divisor',
        math: ['n \\ge 2 \\implies 1 < k < n! + k \\implies n! + k \\text{ is composite}'],
        note: 'Since $n \\ge 2$, we have $n! \\ge 2 > 0$ and $k \\ge 2$, which implies $1 < k < n! + k$. Thus $k$ is a nontrivial divisor of $n! + k$, confirming that all $n - 1$ consecutive integers are composite.',
        tag: 'gap-prop',
        chips: [{ text: '$1 < k < n! + k$', tone: 'blue', tag: 'gap-prop' }],
      },
      {
        label: '3. Shift to (n + 1)! for length n',
        math: [
          '(n+1)! + 2,\\; (n+1)! + 3,\\; \\dots,\\; (n+1)! + (n+1) \\quad (n \\text{ consecutive composites})',
          'n = 4 \\implies (n+1)! = 5! = 120:\\quad [5!+2,\\, 5!+5] = [122, 125] \\subset (113, 127)',
        ],
        note: 'Replacing $n$ with $n + 1$ yields $(n+1)! + 2, \\dots, (n+1)! + (n+1)$, a run of $n$ consecutive composites. For example, $n = 4$ gives $(n + 1)! = 5! = 120$ and the four consecutive composites $[122, 125]$, sitting inside the wider prime gap $(113, 127)$.',
        tag: 'gap-shift',
        chips: [{ text: '$(n+1)! + k \\; (2 \\le k \\le n+1)$', tone: 'green', tag: 'gap-shift' }],
      },
    ],
    altSolutions: [
      {
        title: 'Alt: Tighter LCM construction Lₙ + 2, …, Lₙ + (n + 1)',
        summary:
          'Replaces (n + 1)! with Lₙ = lcm(2, 3, …, n + 1), producing a far smaller block of n consecutive composites by the same divisibility check.',
        steps: [
          {
            label: '1. Replace (n + 1)! by Lₙ = lcm(2, 3, …, n + 1)',
            whyMove: 'Notice the factorial proof only uses that every $k \\in \\{2, \\dots, n + 1\\}$ divides the base integer; replacing $(n + 1)!$ with $L_n = \\operatorname{lcm}(2, \\dots, n + 1)$ keeps the exact same proof with a far smaller starting point.',
            lines: [
              {
                math: 'L_n := \\operatorname{lcm}(2, 3, \\dots, n + 1) \\implies \\forall k \\in \\{2, \\dots, n + 1\\},\\; k \\mid L_n',
                reason: 'Every $k$ divides the least common multiple $L_n$.',
              },
              {
                math: 'k \\mid L_n \\;\\land\\; k \\mid k \\implies k \\mid (L_n + k) \\quad \\text{with } 1 < k < L_n + k',
                reason: 'Each of the $n$ consecutive integers $L_n + 2, \\dots, L_n + (n + 1)$ has proper divisor $k$ and is therefore composite.',
                highlight: true,
              },
            ],
            math: [
              'L_n := \\operatorname{lcm}(2, 3, \\dots, n + 1), \\qquad \\forall\\, k \\in \\{2, \\dots, n + 1\\}:\\; k \\mid L_n \\implies k \\mid (L_n + k)',
            ],
            note: 'The only property of $(n + 1)!$ used in the proof is that every $k \\in \\{2, 3, \\dots, n + 1\\}$ divides it. The least positive integer with this property is $L_n = \\operatorname{lcm}(2, 3, \\dots, n + 1)$, which gives $k \\mid (L_n + k)$ and $1 < k < L_n + k$ for every $2 \\le k \\le n + 1$.',
            isKeyManipulation: true,
            tag: 'gap-lcm1',
            chips: [{ text: '$k \\mid (L_n + k)$', tone: 'gold', tag: 'gap-lcm1' }],
          },
          {
            label: '2. Compare sizes against the factorial bound',
            lines: [
              {
                math: 'n = 4:\\; L_4 = \\operatorname{lcm}(2, 3, 4, 5) = 60 \\implies [62, 65] \\subset (61, 67) \\quad (\\text{vs. } 5! = 120)',
                reason: 'Cuts the starting point in half already at $n = 4$.',
              },
              {
                math: 'n = 9:\\; L_9 = \\operatorname{lcm}(2, \\dots, 10) = 2520 \\implies [2522, 2530] \\quad (\\text{vs. } 10! = 3{,}628{,}800)',
                reason: 'More than $1400$ times smaller than $10!$ while certifying nine consecutive composites with the same one-line check.',
                highlight: true,
              },
            ],
            math: [
              'n = 4:\\; L_4 = \\operatorname{lcm}(2,3,4,5) = 60 \\implies [62, 65] \\subset (61, 67) \\quad (\\text{vs. } 5! = 120)',
              'n = 9:\\; L_9 = \\operatorname{lcm}(2, \\dots, 10) = 2520 \\implies [2522, 2530] \\quad (\\text{vs. } 10! = 3{,}628{,}800)',
            ],
            note: 'For $n = 4$, $L_4 = 60$ already yields four consecutive composites $62, 63, 64, 65$ between $61$ and $67$. By $n = 9$, $L_9 = 2520$ builds nine consecutive composites more than a thousand times earlier than $10! = 3{,}628{,}800$.',
            tag: 'gap-lcm2',
            chips: [{ text: '$L_9 = 2520 \\ll 10!$', tone: 'green', tag: 'gap-lcm2' }],
          },
        ],
      },
    ],
    takeaway:
      'Shifting $(n + 1)!$ by $2, 3, \\dots, n + 1$ gives an explicit prime-free interval of length $n$, showing that gaps between consecutive primes are unbounded.',
    pitfall:
      'Watch the off-by-one count: $n! + 2, \\dots, n! + n$ has only $n - 1$ terms, so constructing $n$ consecutive composites requires $(n + 1)! + 2, \\dots, (n + 1)! + (n + 1)$. Also note that $n! + 1$ need not be prime (for example, $4! + 1 = 25 = 5^2$).',
    relations: [
      { kind: 'requires', target: '1/thm-1.5' },
    ],
  },
  {
    id: 'def-2.12',
    chapter: 2,
    badge: 'Def 2.12',
    title: 'p-adic Valuation vₚ(n)',
    kind: 'Def',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    source: 'Multiset / Exponent-Vector Dictionary',
    priority: 'essential',
    page: 64,
    statement:
      'For any prime $p$ and any positive integer $n \\in \\mathbb{Z}_{>0}$, the **$p$-adic valuation** (or $p$-exponent) $v_p(n)$ is the unique integer $e \\ge 0$ such that $p^e \\parallel n$ (meaning $p^e \\mid n$ and $p^{e+1} \\nmid n$). By convention, $v_p(1) = 0$ for every prime $p$.',
    keyIdea:
      'By Theorem 2.7, each positive integer $n$ is determined by the exponents $v_p(n)$ with which primes $p$ divide $n$. Recording $n$ as the vector $(v_p(n))_p$ turns multiplicative relations into coordinatewise operations on $\\mathbb{Z}_{\\ge 0}$.',
    steps: [
      {
        label: '1. Exact divisibility pᵉ ∥ n',
        math: ['v_p(n) = e \\iff p^e \\parallel n \\iff \\bigl(p^e \\mid n \\;\\text{ and }\\; p^{e+1} \\nmid n\\bigr)'],
        note: 'The notation $p^e \\parallel n$ means $p^e \\mid n$ and $p^{e+1} \\nmid n$, so $v_p(n)$ counts the exact number of times $p$ divides $n$. Whenever $p \\nmid n$ (including $n = 1$), no factor of $p$ is present and $v_p(n) = 0$.',
        isKeyManipulation: true,
        tag: 'vp-exact',
        chips: [{ text: '$p^{v_p(n)} \\parallel n$', tone: 'gold', tag: 'vp-exact' }],
      },
      {
        label: '2. Prime-exponent vector representation',
        math: ['n = \\prod_{p \\text{ prime}} p^{v_p(n)} \\quad \\longleftrightarrow \\quad (v_p(n))_{p \\text{ prime}} \\quad (v_p(n) \\in \\mathbb{Z}_{\\ge 0},\\text{ finitely many nonzero})'],
        note: 'Writing $n = \\prod_p p^{v_p(n)}$ identifies $n$ with a sequence $(v_p(n))_p$ of nonnegative integers that is zero for all but finitely many primes, with $n = 1$ corresponding to the zero sequence.',
        tag: 'vp-vec',
        chips: [{ text: '$n = \\prod_p p^{v_p(n)}$', tone: 'blue', tag: 'vp-vec' }],
      },
      {
        label: '3. Exact p-part decomposition and worked coordinates',
        math: [
          'n = p^{v_p(n)} \\cdot m \\quad \\text{with } p \\nmid m \\; (\\gcd(p, m) = 1)',
          '720 = 2^4 \\cdot 3^2 \\cdot 5^1 \\implies v_2(720) = 4,\\; v_3(720) = 2,\\; v_5(720) = 1,\\; v_p(720) = 0 \\; (p \\ge 7)',
        ],
        note: 'Equivalently, $v_p(n)$ is the unique exponent $e \\ge 0$ letting us peel off all factors of $p$ as $n = p^e m$ with $p \\nmid m$. For instance, $720 = 16 \\cdot 45$ with $2 \\nmid 45$ gives $v_2(720) = 4$, while $p \\nmid 720$ for every prime $p \\ge 7$ gives $v_p(720) = 0$.',
        tag: 'vp-dict',
        chips: [{ text: '$n = p^{v_p(n)} m,\\; p \\nmid m$', tone: 'green', tag: 'vp-dict' }],
      },
    ],
    takeaway:
      'Working with $(v_p(n))_p$ turns multiplicative structure on $\\mathbb{Z}_{>0}$ into coordinatewise integer arithmetic; Chapter 8 (Def 8.1) extends $v_p$ to $\\mathbb{Q}$ by allowing negative valuations and introduces the local ring $\\mathbb{Z}_{(p)}$.',
    pitfall:
      'The valuation $v_p(n)$ is defined only for prime bases $p$. Attempting to count powers of a composite base such as $4$ or $6$ breaks additivity on products: $6$ divides neither $2$ nor $3$ yet divides $2 \\cdot 3$, and $4$ divides neither $2$ nor $2$ yet divides $2 \\cdot 2$.',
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
      'Write $a = \\prod_p p^{v_p(a)}$ and $b = \\prod_p p^{v_p(b)}$ using Theorem 2.7. Uniqueness lets us check every multiplicative claim one prime $p$ at a time, turning $\\gcd(a,b)\\operatorname{lcm}(a,b) = ab$ into $\\min(v_p(a), v_p(b)) + \\max(v_p(a), v_p(b)) = v_p(a) + v_p(b)$.',
    steps: [
      {
        label: '1. Product rule and divisibility criterion',
        whyMove: 'Write both $a$ and $b$ in canonical prime-power form and multiply; uniqueness of FTA (Thm 2.7) reads off every coordinate rule directly.',
        lines: [
          {
            math: 'ab = \\left(\\prod_p p^{v_p(a)}\\right)\\left(\\prod_p p^{v_p(b)}\\right) = \\prod_p p^{v_p(a) + v_p(b)} \\implies v_p(ab) = v_p(a) + v_p(b)',
            reason: 'By uniqueness in Thm 2.7, the exponent of $p$ in $ab$ is $v_p(a) + v_p(b)$ (induction gives $v_p(a^k) = k\\,v_p(a)$).',
            highlight: true,
          },
          {
            math: 'a \\mid b \\iff \\frac{b}{a} \\in \\mathbb{Z}_{>0} \\iff \\forall p,\\; v_p(a) \\le v_p(b)',
            reason: 'Forward: $v_p(b) = v_p(a) + v_p(b/a) \\ge v_p(a)$. Converse: $\\prod_p p^{v_p(b) - v_p(a)}$ is a finite positive integer product satisfying $a \\cdot \\prod_p p^{v_p(b) - v_p(a)} = b$.',
          },
        ],
        math: [
          'ab = \\prod_p p^{v_p(a) + v_p(b)} \\implies v_p(ab) = v_p(a) + v_p(b), \\quad v_p(a^k) = k\\,v_p(a)',
          'a \\mid b \\iff \\frac{b}{a} \\in \\mathbb{Z}_{>0} \\iff v_p(a) \\le v_p(b) \\; (\\forall p)',
        ],
        note: 'Uniqueness of prime factorization turns products into coordinatewise addition ($v_p(ab) = v_p(a) + v_p(b)$) and divisibility into coordinatewise inequalities ($v_p(a) \\le v_p(b)$ for every prime $p$).',
        tag: 'barA',
        chips: [
          { text: '$v_p(ab) = v_p(a) + v_p(b)$', tone: 'blue', tag: 'barA' },
          { text: '$a \\mid b \\iff v_p(a) \\le v_p(b)$', tone: 'violet', tag: 'barB' },
        ],
      },
      {
        label: '2. Coordinatewise minimum for gcd',
        whyMove: 'Translate "$d$ divides both $a$ and $b$" into exponent bounds at each prime $p$, then push every coordinate as high as allowed.',
        lines: [
          {
            math: 'd \\mid a \\;\\land\\; d \\mid b \\iff \\forall p,\\; v_p(d) \\le v_p(a) \\;\\land\\; v_p(d) \\le v_p(b) \\iff \\forall p,\\; v_p(d) \\le \\min\\bigl(v_p(a), v_p(b)\\bigr)',
            reason: 'Apply part (2) to both $d \\mid a$ and $d \\mid b$.',
          },
          {
            math: 'v_p\\bigl(\\gcd(a, b)\\bigr) = \\min\\bigl(v_p(a),\\; v_p(b)\\bigr) \\qquad (\\text{Fig 2.2: } \\gcd(600, 90) = 2^1 \\cdot 3^1 \\cdot 5^1 = 30)',
            reason: 'Taking $v_p(d) = \\min(v_p(a), v_p(b))$ at every prime gives a common divisor divisible by (hence $\\ge$) every common divisor $d$ via part (2) and Thm 1.5(f).',
            highlight: true,
          },
        ],
        math: [
          'd \\mid a, b \\iff \\forall p,\\; v_p(d) \\le \\min\\bigl(v_p(a), v_p(b)\\bigr)',
          'v_p(\\gcd(a,b)) = \\min\\bigl(v_p(a), v_p(b)\\bigr) \\qquad (\\text{Fig 2.2: } \\gcd(600, 90) = 2^1\\cdot 3^1\\cdot 5^1 = 30)',
        ],
        note: 'Because a positive integer $d$ divides both $a$ and $b$ iff $v_p(d) \\le \\min(v_p(a), v_p(b))$ at every prime $p$, the greatest common divisor picks the exact minimum exponent at each prime.',
        isKeyManipulation: true,
        tag: 'gcd',
        chips: [{ text: '$v_p(\\gcd) = \\min(v_p(a), v_p(b))$', tone: 'green', tag: 'gcd' }],
      },
      {
        label: '3. Coordinatewise maximum for lcm',
        lines: [
          {
            math: 'a \\mid m \\;\\land\\; b \\mid m \\iff \\forall p,\\; v_p(m) \\ge \\max\\bigl(v_p(a),\\; v_p(b)\\bigr)',
            reason: 'Apply part (2) to both $a \\mid m$ and $b \\mid m$.',
          },
          {
            math: 'v_p\\bigl(\\operatorname{lcm}(a, b)\\bigr) = \\max\\bigl(v_p(a),\\; v_p(b)\\bigr) \\qquad (\\text{Fig 2.2: } \\operatorname{lcm}(600, 90) = 2^3 \\cdot 3^2 \\cdot 5^2 = 1800)',
            reason: 'Taking $v_p(m) = \\max(v_p(a), v_p(b))$ at every prime gives a common multiple dividing (hence $\\le$) every positive common multiple $m$ via part (2) and Thm 1.5(f).',
            highlight: true,
          },
        ],
        math: [
          'a, b \\mid m \\iff \\forall p,\\; v_p(m) \\ge \\max\\bigl(v_p(a), v_p(b)\\bigr)',
          'v_p(\\operatorname{lcm}(a,b)) = \\max\\bigl(v_p(a), v_p(b)\\bigr) \\qquad (\\text{Fig 2.2: } \\operatorname{lcm}(600, 90) = 2^3\\cdot 3^2\\cdot 5^2 = 1800)',
        ],
        note: 'Dually, $m$ is a common multiple of $a$ and $b$ iff $v_p(m) \\ge \\max(v_p(a), v_p(b))$ for every prime $p$, so the least common multiple takes the exact maximum exponent at each prime.',
        isKeyManipulation: true,
        tag: 'lcm',
        chips: [{ text: '$v_p(\\operatorname{lcm}) = \\max(v_p(a), v_p(b))$', tone: 'gold', tag: 'lcm' }],
      },
      {
        label: '4. Product identity, divisor count, and k-th powers',
        whyMove: 'Combine parts (1)–(3) prime by prime to recover $\\gcd \\cdot \\operatorname{lcm} = ab$, count divisors independently per prime, and test $k$-th powers.',
        lines: [
          {
            math: '\\min\\bigl(v_p(a), v_p(b)\\bigr) + \\max\\bigl(v_p(a), v_p(b)\\bigr) = v_p(a) + v_p(b) \\implies \\gcd(a,b)\\operatorname{lcm}(a,b) = ab',
            reason: 'Both sides share the exact same valuation at every prime $p$, so Thm 2.7 forces equality.',
          },
          {
            math: 'd \\mid n \\iff 0 \\le v_p(d) \\le v_p(n) \\;(\\forall p) \\implies \\tau(n) = \\prod_p \\bigl(v_p(n) + 1\\bigr)',
            reason: 'Each prime $p$ offers $v_p(n) + 1$ independent exponent choices ($\\tau(1) = 1$ via empty product).',
            highlight: true,
          },
          {
            math: 'n = m^k \\; (m \\in \\mathbb{Z}_{>0}) \\iff \\forall p,\\; k \\mid v_p(n) \\qquad \\left(m = \\prod_p p^{v_p(n)/k}\\right)',
            reason: 'Forward uses $v_p(m^k) = k\\,v_p(m)$; converse constructs $m$ explicitly from integer quotients $v_p(n)/k$.',
            highlight: true,
          },
        ],
        math: [
          '\\min\\bigl(v_p(a),v_p(b)\\bigr) + \\max\\bigl(v_p(a),v_p(b)\\bigr) = v_p(a) + v_p(b) \\implies \\gcd(a,b)\\operatorname{lcm}(a,b) = ab',
          '\\tau(n) = \\prod_p \\bigl(v_p(n) + 1\\bigr), \\qquad n = m^k \\iff \\forall p,\\; k \\mid v_p(n)',
        ],
        note: 'Comparing exponents prime by prime proves $\\gcd(a, b)\\operatorname{lcm}(a, b) = ab$, counts $\\tau(n) = \\prod_p (v_p(n) + 1)$ divisors, and characterizes $k$-th powers by $k \\mid v_p(n)$ for every prime $p$.',
        isKeyManipulation: true,
        tag: 'sum',
        chips: [
          { text: '$\\min + \\max = v_p(a) + v_p(b)$', tone: 'blue', tag: 'sum' },
          { text: '$\\tau(n) = \\prod (v_p(n)+1)$', tone: 'green', tag: 'sum' },
        ],
      },
    ],
    takeaway:
      'Theorem 2.13 is the core bridge from FTA to problem solving: it converts divisibility, $\\gcd$/$\\operatorname{lcm}$, divisor counts, and $k$-th powers into coordinatewise statements on $v_p(n)$, setting up Chapter 8 (Def 8.1–Thm 8.3) where $v_p$ extends to $\\mathbb{Q}$ and satisfies the ultrametric inequality.',
    pitfall:
      'Do not confuse products with sums: $v_p(ab) = v_p(a) + v_p(b)$, whereas for sums one only has $v_p(a + b) \\ge \\min(v_p(a), v_p(b))$ (with equality when $v_p(a) \\neq v_p(b)$). Also note that here $v_p$ is defined on $\\mathbb{Z}_{>0}$ before Chapter 8 extends it to $\\mathbb{Q}$.',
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
    interactiveBridge: 'concept-whiteboard',
    source: 'Titu 104 / Lattice Core',
    priority: 'essential',
    page: 66,
    statement:
      'For all $a, b, c \\in \\mathbb{Z}_{>0}$: (1) $\\gcd(a,b,c)\\operatorname{lcm}(ab,bc,ca) = abc$; (2) $\\operatorname{lcm}(a,b,c)\\gcd(ab,bc,ca) = abc$; (3) $\\dfrac{\\operatorname{lcm}(a,b,c)^2}{\\operatorname{lcm}(a,b)\\operatorname{lcm}(b,c)\\operatorname{lcm}(c,a)} = \\dfrac{\\gcd(a,b,c)^2}{\\gcd(a,b)\\gcd(b,c)\\gcd(c,a)}$; (4) **Distributive Lattice Laws**: $\\gcd(a, \\operatorname{lcm}(b,c)) = \\operatorname{lcm}(\\gcd(a,b), \\gcd(a,c))$ and $\\operatorname{lcm}(a, \\gcd(b,c)) = \\gcd(\\operatorname{lcm}(a,b), \\operatorname{lcm}(a,c))$.',
    keyIdea:
      'Fix an arbitrary prime $p$, set $\\alpha = v_p(a)$, $\\beta = v_p(b)$, $\\gamma = v_p(c)$, and order $\\alpha \\le \\beta \\le \\gamma$ by symmetry. Each three-variable identity then reduces to a direct equality of linear expressions in $\\alpha, \\beta, \\gamma$.',
    steps: [
      {
        label: '1. Sort exponents α ≤ β ≤ γ for parts (1) and (2)',
        math: [
          '\\min(\\alpha,\\beta,\\gamma) = \\alpha, \\qquad \\max(\\alpha+\\beta,\\beta+\\gamma,\\gamma+\\alpha) = \\beta + \\gamma',
          '\\max(\\alpha,\\beta,\\gamma) = \\gamma, \\qquad \\min(\\alpha+\\beta,\\beta+\\gamma,\\gamma+\\alpha) = \\alpha + \\beta',
          '\\alpha + (\\beta + \\gamma) = \\gamma + (\\alpha + \\beta) = \\alpha + \\beta + \\gamma = v_p(abc)',
        ],
        note: 'By Theorem 2.7, two positive integers are equal if and only if they have the same $p$-adic valuation for every prime $p$.\n\nAssuming $\\alpha \\le \\beta \\le \\gamma$ by symmetry, we have $\\min(\\alpha, \\beta, \\gamma) = \\alpha$ and $\\max(\\alpha+\\beta, \\beta+\\gamma, \\gamma+\\alpha) = \\beta + \\gamma$, summing to $\\alpha + \\beta + \\gamma = v_p(abc)$, and likewise for part (2).',
        isKeyManipulation: true,
        tag: 'lat-12',
        chips: [{ text: '$\\alpha + (\\beta+\\gamma) = \\alpha+\\beta+\\gamma$', tone: 'gold', tag: 'lat-12' }],
      },
      {
        label: '2. Cross-multiply and compare valuations for part (3)',
        math: [
          '\\operatorname{lcm}(a,b,c)^2 \\gcd(a,b)\\gcd(b,c)\\gcd(c,a) = \\gcd(a,b,c)^2 \\operatorname{lcm}(a,b)\\operatorname{lcm}(b,c)\\operatorname{lcm}(c,a)',
          '2\\gamma + (\\alpha + \\beta + \\alpha) = 2\\alpha + \\beta + 2\\gamma = 2\\alpha + (\\beta + \\gamma + \\gamma)',
        ],
        note: 'Clearing denominators turns (3) into an equality of products of positive integers. With $\\alpha \\le \\beta \\le \\gamma$, the pairwise minima are $\\alpha, \\beta, \\alpha$ and the pairwise maxima are $\\beta, \\gamma, \\gamma$, so both sides have $p$-adic valuation $2\\alpha + \\beta + 2\\gamma$.',
        tag: 'lat-3',
        chips: [{ text: '$2\\alpha + \\beta + 2\\gamma$', tone: 'blue', tag: 'lat-3' }],
      },
      {
        label: '3. Distributive lattice laws in part (4)',
        math: [
          '\\beta \\le \\gamma \\implies \\min\\bigl(\\alpha, \\max(\\beta, \\gamma)\\bigr) = \\min(\\alpha, \\gamma) = \\max\\bigl(\\min(\\alpha, \\beta),\\, \\min(\\alpha, \\gamma)\\bigr)',
          '\\beta \\le \\gamma \\implies \\max\\bigl(\\alpha, \\min(\\beta, \\gamma)\\bigr) = \\max(\\alpha, \\beta) = \\min\\bigl(\\max(\\alpha, \\beta),\\, \\max(\\alpha, \\gamma)\\bigr)',
        ],
        note: 'For part (4), keep $\\alpha = v_p(a)$, $\\beta = v_p(b)$, $\\gamma = v_p(c)$ and assume $\\beta \\le \\gamma$ by symmetry of $b$ and $c$.\n\nThen $\\min(\\alpha, \\beta) \\le \\min(\\alpha, \\gamma)$ and $\\max(\\alpha, \\beta) \\le \\max(\\alpha, \\gamma)$, so both distributive identities hold at every prime. For instance, on $(4, 6, 15)$, we have $\\gcd(4, 30) = 2 = \\operatorname{lcm}(2, 1)$.',
        tag: 'lat-4',
        chips: [{ text: '$\\min(\\alpha,\\max(\\beta,\\gamma)) = \\max(\\min(\\alpha,\\beta),\\min(\\alpha,\\gamma))$', tone: 'green', tag: 'lat-4' }],
      },
    ],
    takeaway:
      'To verify any identity built from $\\gcd$, $\\operatorname{lcm}$, and multiplication, localize at an arbitrary prime $p$ via Theorem 2.13 and sort the valuations $\\alpha \\le \\beta \\le \\gamma$ to eliminate all $\\min$ and $\\max$ operators.\n\nThe same check proves the inclusion-exclusion formula $\\operatorname{lcm}(a,b,c) = \\dfrac{abc\\,\\gcd(a,b,c)}{\\gcd(a,b)\\gcd(b,c)\\gcd(c,a)}$ via $\\gamma = (\\alpha+\\beta+\\gamma) + \\alpha - (\\alpha+\\beta+\\alpha)$.',
    pitfall:
      'The two-variable identity $\\gcd(a, b)\\operatorname{lcm}(a, b) = ab$ does not extend to three variables as $\\gcd(a, b, c)\\operatorname{lcm}(a, b, c) = abc$: for $a = b = c = 2$, $\\gcd(2, 2, 2)\\operatorname{lcm}(2, 2, 2) = 4 \\neq 8 = abc$.',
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
    interactiveBridge: 'concept-whiteboard',
    source: 'Titu 104 / ISI–CMI Core',
    page: 68,
    statement:
      'For all integers (more generally, in any integral domain): (1) **Simon\'s Favorite Factoring Trick (SFFT)**: $xy + ax + by = k \\iff (x+b)(y+a) = k + ab$, and for any nonzero $c$, $cxy + ax + by = k \\iff (cx+b)(cy+a) = ck + ab$. (2) **Difference and Odd Sum of $n$-th Powers**: for every $n \\in \\mathbb{Z}_{>0}$, $a^n - b^n = (a-b)\\sum_{j=0}^{n-1} a^{n-1-j} b^j$, and whenever $n \\in \\mathbb{Z}_{>0}$ is odd, $a^n + b^n = (a+b)\\sum_{j=0}^{n-1} (-1)^j a^{n-1-j} b^j$. (3) **Sophie Germain\'s Identity**: $a^4 + 4b^4 = (a^2 + 2b^2)^2 - (2ab)^2 = (a^2 - 2ab + 2b^2)(a^2 + 2ab + 2b^2)$.',
    keyIdea:
      'Each identity turns a sum into a product so prime divisibility or finite divisor enumeration can apply: multiply by $c$ and add $ab$ for SFFT, telescope $a^n \\mp b^n$, and add and subtract $4a^2 b^2$ for Sophie Germain.',
    steps: [
      {
        label: '1. Proof of non-monic SFFT',
        math: [
          '(cx + b)(cy + a) = c^2 xy + cax + cby + ab = c(cxy + ax + by) + ab',
          'cxy + ax + by = k \\iff (cx + b)(cy + a) = ck + ab \\quad (c \\neq 0)',
        ],
        note: 'Expanding $(cx + b)(cy + a) = c(cxy + ax + by) + ab$ shows that multiplying $cxy + ax + by = k$ by $c \\neq 0$ and adding $ab$ is an equivalence in $\\mathbb{Z}$ (and in any integral domain, where nonzero $c$ cancels cleanly). For instance, $3xy + 2x - 5y = 7$ becomes $(3x - 5)(3y + 2) = 11$, and $c = 1$ recovers the monic form.',
        isKeyManipulation: true,
        tag: 'fact-sfft',
        chips: [{ text: '$(cx+b)(cy+a) = ck+ab$', tone: 'gold', tag: 'fact-sfft' }],
      },
      {
        label: '2. Telescoping difference and odd sum of powers',
        math: [
          '(a - b)\\sum_{j=0}^{n-1} a^{n-1-j} b^j = \\sum_{j=0}^{n-1} a^{n-j} b^j - \\sum_{j=0}^{n-1} a^{n-1-j} b^{j+1} = a^n - b^n',
          'n \\text{ odd, } b \\mapsto -b:\\quad a^n + b^n = (a + b)\\sum_{j=0}^{n-1} (-1)^j a^{n-1-j} b^j',
        ],
        note: 'Distributing $a - b$ across $\\sum_{j=0}^{n-1} a^{n-1-j} b^j$ and shifting the index $i = j + 1$ in the second sum cancels every intermediate term, leaving $a^n - b^n$. When $n$ is odd, substituting $-b$ for $b$ uses $(-b)^n = -b^n$ to factor $a^n + b^n$.',
        tag: 'fact-pow',
        chips: [{ text: '$(a \\mp b)\\sum (\\pm 1)^j a^{n-1-j} b^j$', tone: 'blue', tag: 'fact-pow' }],
      },
      {
        label: '3. Sophie Germain\'s identity by completing the square',
        math: [
          'a^4 + 4b^4 = (a^4 + 4a^2 b^2 + 4b^4) - 4a^2 b^2 = (a^2 + 2b^2)^2 - (2ab)^2',
          '= (a^2 - 2ab + 2b^2)(a^2 + 2ab + 2b^2) = \\bigl((a-b)^2 + b^2\\bigr)\\bigl((a+b)^2 + b^2\\bigr)',
        ],
        note: 'Adding and subtracting $4a^2 b^2$ rewrites $a^4 + 4b^4$ as $(a^2 + 2b^2)^2 - (2ab)^2$, which splits as a difference of squares. For example, $3^4 + 4 \\cdot 2^4 = 145 = (9 - 12 + 8)(9 + 12 + 8) = 5 \\cdot 29$.',
        isKeyManipulation: true,
        tag: 'fact-sg',
        chips: [{ text: '$a^4 + 4b^4 = (a^2+2b^2)^2 - (2ab)^2$', tone: 'green', tag: 'fact-sg' }],
      },
    ],
    takeaway:
      'In Diophantine and primality problems, look for algebraic factorizations before resorting to casework: bilinear terms point to SFFT, high powers to $a^n \\mp b^n$, and quartics of the form $A^4 + 4B^4$ to Sophie Germain.',
    pitfall:
      'When solving an SFFT equation over $\\mathbb{Z}^2$ rather than $\\mathbb{Z}_{>0}^2$, include negative divisor pairs: $(x - 3)(y - 2) = 6$ has eight integer solutions from $\\pm 1 \\cdot \\pm 6$ and $\\pm 2 \\cdot \\pm 3$, not just four.\n\nIn part (2), $a^n + b^n$ does not admit the linear factor $(a + b)$ when $n$ is even. However, if $n$ has an odd divisor $k \\ge 3$, regrouping $(a^{n/k})^k + (b^{n/k})^k$ still factors it, as in L2.11.',
  },
  {
    id: 'thm-2.16',
    chapter: 2,
    badge: 'Thm 2.16',
    title: 'FTA Irrationality Criteria',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    source: 'Burton §3.2 & MONT',
    priority: 'essential',
    page: 69,
    statement:
      '(1) **$k$-th Root Irrationality**: For integers $n \\ge 1$ and $k \\ge 2$, $\\sqrt[k]{n} \\in \\mathbb{Q}$ iff $n = m^k$ for some $m \\in \\mathbb{Z}_{>0}$ (equivalently, $k \\mid v_p(n)$ for every prime $p$). (2) **Logarithmic Ratio Irrationality**: For integers $a, b \\ge 2$, $\\dfrac{\\ln a}{\\ln b} \\in \\mathbb{Q}$ iff $a^r = b^s$ for some $r, s \\in \\mathbb{Z}_{>0}$ (equivalently, $a$ and $b$ are positive integer powers of a common integer $c \\ge 2$). (3) **Quadratic Surds**: If $a \\in \\mathbb{R} \\setminus \\mathbb{Q}$ and there exists $b \\in \\mathbb{R}$ with $a + b \\in \\mathbb{Q}$ and $ab \\in \\mathbb{Q}$, then $a = r \\pm \\sqrt{s}$ for some $r, s \\in \\mathbb{Q}$ with $s > 0$ and $\\sqrt{s} \\notin \\mathbb{Q}$.',
    keyIdea:
      'Clear roots or logarithms into integer power equations, $n b^k = a^k$ or $a^r = b^s$, and compare $p$-adic valuations via Theorem 2.13(1). For part (3), complete the square directly in $a^2 - (a + b)a + ab = 0$.',
    steps: [
      {
        label: '1. Part (1): k-th roots via p-adic valuations',
        math: [
          '\\sqrt[k]{n} = \\frac{a}{b} \\; (a, b \\in \\mathbb{Z}_{>0}) \\implies n b^k = a^k',
          'v_p(n) + k\\,v_p(b) = k\\,v_p(a) \\implies v_p(n) = k\\bigl(v_p(a) - v_p(b)\\bigr)',
        ],
        note: 'Conversely, if $n = m^k$ then $\\sqrt[k]{n} = m \\in \\mathbb{Q}$. For the forward direction, write $\\sqrt[k]{n} = a/b$ with $a, b \\in \\mathbb{Z}_{>0}$ to get $n b^k = a^k$. Taking $v_p$ yields $v_p(n) + k\\,v_p(b) = k\\,v_p(a)$, so $k \\mid v_p(n)$ for every prime $p$.\n\nBy Theorem 2.13(5), $n = m^k$ with $m = \\prod_p p^{v_p(n)/k}$. For example, $v_3(24) = 1$ proves $\\sqrt[3]{24} \\notin \\mathbb{Q}$.',
        isKeyManipulation: true,
        tag: 'irr-root',
        chips: [{ text: '$k \\mid v_p(n) \\;(\\forall p)$', tone: 'gold', tag: 'irr-root' }],
      },
      {
        label: '2. Part (2): logarithmic ratios and common bases',
        math: [
          'a, b \\ge 2 \\implies \\frac{\\ln a}{\\ln b} > 0; \\qquad \\frac{\\ln a}{\\ln b} = \\frac{s}{r} \\; (r, s \\in \\mathbb{Z}_{>0},\\; \\gcd(r, s) = 1) \\iff a^r = b^s',
          'r\\,v_p(a) = s\\,v_p(b) \\xrightarrow{\\gcd(r, s) = 1} s \\mid v_p(a) \\text{ and } \\frac{v_p(a)}{s} = \\frac{v_p(b)}{r} \\quad (\\forall\\, p)',
          'c = \\prod_p p^{v_p(a)/s} \\ge 2 \\implies a = c^s,\\; b = c^r',
        ],
        note: 'Because $a, b \\ge 2$, both $\\ln a$ and $\\ln b$ are positive. Any rational ratio therefore writes in lowest terms as $\\ln a / \\ln b = s/r$ with positive integers $r, s$ and $\\gcd(r, s) = 1$, which is equivalent to $a^r = b^s$.\n\nTaking $v_p$ gives $r\\,v_p(a) = s\\,v_p(b)$ at every prime $p$. Since $\\gcd(r, s) = 1$, Theorem 1.8(d) forces $s \\mid v_p(a)$ with $v_p(a)/s = v_p(b)/r$ for every prime $p$.\n\nBecause $a \\ge 2$ has at least one prime with $v_p(a) \\ge 1$, setting $c = \\prod_p p^{v_p(a)/s}$ gives $c \\ge 2$ with $a = c^s$ and $b = c^r$. Conversely, $a = c^s$ and $b = c^r$ give $\\ln a / \\ln b = s/r \\in \\mathbb{Q}$.',
        isKeyManipulation: true,
        tag: 'irr-log',
        chips: [{ text: '$a^r = b^s \\iff a = c^s,\\; b = c^r$', tone: 'blue', tag: 'irr-log' }],
      },
      {
        label: '3. Part (3): quadratic surds',
        math: [
          'a^2 - (a + b)a + ab = 0 \\implies \\left(a - \\frac{a + b}{2}\\right)^2 = \\frac{(a + b)^2 - 4ab}{4}',
          'a = r \\pm \\sqrt{s}, \\qquad r := \\frac{a + b}{2} \\in \\mathbb{Q}, \\qquad s := \\frac{(a + b)^2 - 4ab}{4} \\in \\mathbb{Q}',
        ],
        note: 'Because $a + b$ and $ab$ are rational, completing the square in $a^2 - (a + b)a + ab = 0$ gives $a = r \\pm \\sqrt{s}$ with $r = (a + b)/2 \\in \\mathbb{Q}$ and $s = ((a + b)^2 - 4ab)/4 \\in \\mathbb{Q}$. Since $a \\in \\mathbb{R} \\setminus \\mathbb{Q}$ and $r \\in \\mathbb{Q}$, $\\pm \\sqrt{s} = a - r$ is real and irrational, so $s > 0$ and $\\sqrt{s} \\notin \\mathbb{Q}$.',
        tag: 'irr-quad',
        chips: [{ text: '$a = r \\pm \\sqrt{s}$', tone: 'green', tag: 'irr-quad' }],
      },
    ],
    takeaway:
      'These three criteria cover most Olympiad irrationality arguments: $\\sqrt[k]{n} \\in \\mathbb{Q}$ if and only if every $v_p(n)$ is divisible by $k$, and $\\ln a / \\ln b \\in \\mathbb{Q}$ if and only if $a$ and $b$ have proportional exponent vectors.\n\nFinally, having both $a + b$ and $ab$ rational pins $a$ down as a quadratic surd.',
    pitfall:
      'In part (2), sharing a common factor is not enough for $\\ln a / \\ln b$ to be rational: $\\gcd(6, 12) = 6 > 1$, yet $6^r = 12^s$ gives $v_2: r = 2s$ and $v_3: r = s$, which has no positive integer solution. In part (3), $a + b, ab \\in \\mathbb{Q}$ does not force $a, b \\in \\mathbb{Q}$ individually.',
    relations: [
      { kind: 'requires', target: '2/thm-2.13' },
    ],
  },
  {
    id: 'thm-2.17',
    chapter: 2,
    badge: 'Thm 2.17',
    title: "Dirichlet's Theorem on Primes in Arithmetic Progressions",
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    source: 'Burton Thm 3.7 · Dirichlet (1837)',
    priority: 'essential',
    statement:
      'Let $a, d \\in \\mathbb{Z}_{>0}$ be positive integers. If $\\gcd(a, d) = 1$, then the arithmetic progression $\\{a + kd : k \\in \\mathbb{Z}_{\\ge 0}\\}$ contains infinitely many prime numbers (Dirichlet, 1837). Conversely, if $g = \\gcd(a, d) > 1$, then every term $a + kd$ is divisible by $g$, so the progression contains at most one prime (namely $a$ itself, when $a = g$ is prime).',
    keyIdea:
      'Necessity of $\\gcd(a, d) = 1$ is immediate because any shared divisor $g > 1$ divides every term $a + kd$.\n\nProving the full theorem requires analytic $L$-functions beyond elementary methods, though special classes such as $4k + 1$ and $8k - 1$ admit self-contained quadratic Euclid proofs via $N = (2P)^2 + 1$ and $N = 8P^2 - 1$.',
    whyItWorks:
      'Every prime $p \\nmid d$ falls into one of the $\\varphi(d)$ residue classes coprime to $d$. Whenever $a^2 \\equiv 1 \\pmod{d}$, as in $4k + 3$, $4k + 1$, or $8k - 1$, a polynomial Euclid shift forces a new prime into the target class.\n\nDirichlet’s analytic theorem proves that every coprime residue class contains infinitely many primes, asymptotically sharing them equally among all $\\varphi(d)$ classes.',
    steps: [
      {
        label: '1. Necessity of gcd(a, d) = 1 (pure Chapter 1–2)',
        math: [
          'g = \\gcd(a, d) > 1 \\implies g \\mid (a + kd) \\quad (\\forall\\, k \\ge 0)',
          'k \\ge 1 \\implies a + kd > g > 1 \\;(\\text{composite}) \\implies \\text{at most one prime } (k = 0,\\; a = g)',
        ],
        note: 'If $g = \\gcd(a, d) > 1$, then $g$ divides both $a$ and $d$ and hence divides every term $a + kd$ ($k \\ge 0$). Every term with $k \\ge 1$ satisfies $a + kd \\ge g + g > g > 1$ and is composite, leaving at most the single term $k = 0$ (when $a = g$ is prime). Pure Chapter 2 tools already prove $4k + 3$ and $6k + 5$ in Thm 2.10; Steps 2–4 preview congruence tools from Chapters 3–9.',
        tag: 'dir-nec',
        chips: [{ text: '$\\gcd(a, d) = 1$ necessary', tone: 'blue', tag: 'dir-nec' }],
      },
      {
        label: '2. Preview (Ch. 5): quadratic Euclid proof for 4k + 1',
        math: [
          'P := \\text{product of all } 4k + 1 \\text{ primes } (P \\ge 5), \\qquad (2P)^2 + 1 \\ge 101 > 1',
          'q \\mid \\bigl((2P)^2 + 1\\bigr) \\implies (2P)^2 \\equiv -1 \\pmod{q} \\xrightarrow{\\text{Preview: Ch. 5 Thm 5.1}} (-1)^{(q-1)/2} \\equiv (2P)^{q-1} \\equiv 1 \\pmod{q} \\implies q \\equiv 1 \\pmod{4}',
        ],
        note: 'The list of $4k + 1$ primes is nonempty since $5$ is one. Suppose only finitely many exist, let $P \\ge 5$ be their product, and form $(2P)^2 + 1 > 1$.\n\nAny prime $q \\mid ((2P)^2 + 1)$ is odd, so $q \\nmid 2$, and satisfies $q \\nmid P$, since $q \\mid P$ would force $q \\mid (((2P)^2 + 1) - 4P^2) = 1$. By Lemma 2.6, $q \\nmid 2P$, and $(2P)^2 \\equiv -1 \\pmod{q}$ (congruence notation from Ch. 3).\n\nAs a preview of Ch. 5 (proved in Thm 5.1 and Thm 5.5), raising to $(q - 1)/2$ gives $(-1)^{(q-1)/2} \\equiv (2P)^{q-1} \\equiv 1 \\pmod{q}$. Since $q$ is odd, $-1 \\not\\equiv 1 \\pmod{q}$, forcing $(q - 1)/2$ even and $q \\equiv 1 \\pmod{4}$, a new $4k + 1$ prime missing from $P$.',
        isKeyManipulation: true,
        tag: 'dir-4k1',
        chips: [{ text: '$(2P)^2 + 1 \\Rightarrow q \\equiv 1 \\pmod{4}$', tone: 'gold', tag: 'dir-4k1' }],
      },
      {
        label: '3. Preview (Ch. 9): quadratic Euclid proof for 8k − 1',
        math: [
          'P := \\text{product of all } 8k - 1 \\text{ primes } (P \\ge 7), \\qquad 8P^2 - 1 \\equiv -1 \\pmod{8} \\quad (8P^2 - 1 \\ge 391 > 1)',
          'q \\mid (8P^2 - 1) \\implies q \\mid \\bigl((4P)^2 - 2\\bigr) \\implies (4P)^2 \\equiv 2 \\pmod{q} \\xrightarrow{\\text{Preview: Ch. 9 Thm 9.14(2)}} q \\equiv \\pm 1 \\pmod{8}',
        ],
        note: 'Since $7$ is an $8k - 1$ prime, suppose only finitely many exist, let $P \\ge 7$ be their product, and form $8P^2 - 1 > 1$.\n\nAny prime $q \\mid (8P^2 - 1)$ is odd and satisfies $q \\nmid P$, since $q \\mid P$ would force $q \\mid 1$. From $2(8P^2 - 1) = (4P)^2 - 2$, we get $(4P)^2 \\equiv 2 \\pmod{q}$, which forces $q \\equiv \\pm 1 \\pmod{8}$ as a preview of the Second Supplement to Quadratic Reciprocity (proved in Ch. 9, Thm 9.14(2)).\n\nBecause products of $1 \\pmod{8}$ primes remain $1 \\pmod{8}$ while $8P^2 - 1 \\equiv -1 \\pmod{8}$, some prime divisor $q \\mid (8P^2 - 1)$ satisfies $q \\equiv -1 \\pmod{8}$ with $q \\nmid P$, contradicting finiteness.',
        isKeyManipulation: true,
        tag: 'dir-8k7',
        chips: [{ text: '$8P^2 - 1 \\Rightarrow q \\equiv -1 \\pmod{8}$', tone: 'violet', tag: 'dir-8k7' }],
      },
      {
        label: '4. Full analytic scope and a CRT preview (Ch. 4)',
        math: [
          '\\text{Target: } q \\equiv 2 \\pmod{3} \\;\\text{ and }\\; q \\equiv 3 \\pmod{5} \\xrightarrow{\\text{Preview: Ch. 4 Thm 4.7}} q \\equiv 8 \\pmod{15}',
          '\\gcd(8, 15) = 1 \\xrightarrow{\\text{Dirichlet}} \\text{infinitely many primes } q = 8 + 15k \\; (23, 53, 83, 113, \\dots)',
        ],
        note: 'Polynomial Euclid proofs only reach classes with $a^2 \\equiv 1 \\pmod{d}$. Dirichlet’s full proof for arbitrary coprime $(a, d)$ requires analytic Dirichlet series and may be cited directly on Olympiad exams.\n\nAs a preview of the Chinese Remainder Theorem (proved in Ch. 4, Thm 4.7), pairing Dirichlet with CRT yields primes in any compatible system: $q \\equiv 2 \\pmod{3}$ and $q \\equiv 3 \\pmod{5}$ merge into $q \\equiv 8 \\pmod{15}$ with $\\gcd(8, 15) = 1$, giving infinitely many primes $23, 53, 83, 113, \\dots$.',
        tag: 'dir-crt',
        chips: [{ text: 'Full proof analytic; cite after $\\gcd(a, d) = 1$', tone: 'green', tag: 'dir-crt' }],
      },
    ],
    takeaway:
      'Once $\\gcd(a, d) = 1$ is verified, Dirichlet’s Theorem supplies infinitely many primes $p \\equiv a \\pmod{d}$; for $4k + 1$ and $8k - 1$, the elementary constructions $(2P)^2 + 1$ and $8P^2 - 1$ prove infinitude without analytic machinery.',
    pitfall:
      'Always verify $\\gcd(a, d) = 1$ before citing Dirichlet ($6k + 4$ has no primes, and $6k + 3$ has only $3$). In the $8k - 1$ construction, using $2P^2 - 1$ with odd $P$ leaves $2P^2 - 1 \\equiv 1 \\pmod{8}$ instead of $-1 \\pmod{8}$, so it no longer forces an $8k - 1$ prime factor; the factor $8$ in $8P^2 - 1$ is essential.',
    relations: [
      { kind: 'requires', target: '2/thm-2.9' },
      { kind: 'requires', target: '1/thm-1.7' },
      { kind: 'motivates', target: '4/thm-4.7' },
    ],
  },
  {
    id: 'thm-2.18',
    chapter: 2,
    badge: 'Thm 2.18',
    title: 'No Prime-Generating Integer Polynomial',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    source: '104 NT Thm 1.3b · Bridge to Schur (Thm 10.12)',
    statement:
      'There is no non-constant polynomial $P(X) \\in \\mathbb{Z}[X]$ such that $|P(n)|$ is prime for all integers $n \\ge m$ (for any starting threshold $m \\in \\mathbb{Z}$). In fact, every non-constant integer polynomial attains composite values infinitely often on $\\mathbb{Z}_{\\ge m}$.',
    keyIdea:
      'Because a non-constant polynomial grows unboundedly, choose $n_0 \\ge m$ with $|P(n_0)| \\ge 2$ and pick any prime divisor $p \\mid P(n_0)$. Shifting by multiples of $p$ forces $p \\mid P(n_0 + kp)$ for all $k \\ge 0$, and once $|P(n_0 + kp)| > p$ every shifted value is composite.',
    whyItWorks:
      'Polynomial values over $\\mathbb{Z}$ respect divisibility under shifts: once $p \\mid P(n_0)$, adding any multiple of $p$ to the input preserves divisibility by $p$. Because a non-constant polynomial cannot stay bounded by $p$, its shifted outputs must eventually be proper multiples of $p$.',
    steps: [
      {
        label: '1. Find n₀ ≥ m with |P(n₀)| ≥ 2 and pick a prime p | P(n₀)',
        math: [
          'P(X) \\in \\mathbb{Z}[X],\\; \\deg P \\ge 1 \\implies \\lim_{n \\to \\infty} |P(n)| = \\infty',
          '\\exists\\, n_0 \\ge m :\\; |P(n_0)| \\ge 2 \\xrightarrow{\\text{Thm 2.4}} \\exists\\text{ prime } p \\mid P(n_0)',
        ],
        note: 'Because $\\deg P \\ge 1$, the leading term dominates so $|P(n)| \\to \\infty$ as $n \\to \\infty$, letting us choose $n_0 \\ge m$ with $|P(n_0)| \\ge 2$. By Theorem 2.4, $P(n_0)$ has at least one prime divisor $p \\ge 2$.',
        tag: 'np-pick',
        chips: [{ text: '$|P(n_0)| \\ge 2 \\Rightarrow \\exists p \\mid P(n_0)$', tone: 'blue', tag: 'np-pick' }],
      },
      {
        label: '2. Preserve divisibility under shifts by kp',
        math: [
          '\\forall\\, e \\ge 1:\\; kp = (n_0 + kp) - n_0 \\xrightarrow{\\text{Thm 2.15(2)}} p \\mid \\bigl((n_0 + kp)^e - n_0^e\\bigr) \\implies p \\mid \\bigl(P(n_0 + kp) - P(n_0)\\bigr)',
          'p \\mid P(n_0) \\implies p \\mid P(n_0 + kp) \\qquad (\\forall\\, k \\in \\mathbb{Z})',
        ],
        note: 'For every exponent $e \\ge 1$, the power-difference identity from Thm 2.15(2) shows that $kp = (n_0 + kp) - n_0$ divides $(n_0 + kp)^e - n_0^e$. Combining all terms of $P(X) \\in \\mathbb{Z}[X]$ gives $p \\mid (P(n_0 + kp) - P(n_0))$ for every $k \\in \\mathbb{Z}$.\n\nSince $p \\mid P(n_0)$, linearity in Theorem 1.5(g) yields $p \\mid P(n_0 + kp)$ for all $k \\in \\mathbb{Z}$.',
        isKeyManipulation: true,
        tag: 'np-shift',
        chips: [{ text: '$p \\mid P(n_0 + kp)$ for all $k \\in \\mathbb{Z}$', tone: 'gold', tag: 'np-shift' }],
      },
      {
        label: '3. Growth of non-constant P forces infinitely many composites',
        math: [
          '\\deg P \\ge 1 \\implies \\lim_{k \\to \\infty} |P(n_0 + kp)| = \\infty \\implies |P(n_0 + kp)| > p \\text{ for all sufficiently large } k \\ge 1',
          'p \\mid |P(n_0 + kp)| \\;\\text{ and }\\; 1 < p < |P(n_0 + kp)| \\implies |P(n_0 + kp)| \\text{ is composite}',
        ],
        note: 'Because $P$ is non-constant, $|P(n_0 + kp)| \\to \\infty$ as $k \\to \\infty$, so $|P(n_0 + kp)| > p$ for all sufficiently large $k \\ge 1$ (since $P(X) = \\pm p$ has only finitely many roots).\n\nEvery sufficiently large $n = n_0 + kp \\ge m$ therefore has $p$ as a proper divisor of $|P(n)|$. This produces infinitely many composite values and rules out any prime-generating non-constant polynomial.',
        isKeyManipulation: true,
        tag: 'np-grow',
        chips: [{ text: '$1 < p < |P(n_0 + kp)| \\Rightarrow$ composite', tone: 'red', tag: 'np-grow' }],
      },
      {
        label: '4. Euler\'s benchmark polynomial n² + n + 41',
        math: [
          'E(n) = n^2 + n + 41: \\quad E(0) = 41,\\; E(1) = 43,\\; \\dots,\\; E(39) = 1601 \\text{ (all prime)}',
          'E(-1) = 41 \\implies 41 \\mid E(-1 + 41) = E(40) = 41^2, \\qquad E(0) = 41 \\implies 41 \\mid E(0 + 41) = E(41) = 41 \\cdot 43',
        ],
        note: 'Euler\'s quadratic $E(n) = n^2 + n + 41$ produces $40$ consecutive primes for $0 \\le n \\le 39$. It then fails at $n = 40$, where $E(40) = 41^2$ matches the shift $-1 + 41$ from $E(-1) = 41$, and at $n = 41$, where $E(41) = 41 \\cdot 43$ matches $0 + 41$.\n\nChapter 10 strengthens this via Schur\'s Theorem (Thm 10.12), proving that $P(n)$ has infinitely many distinct prime divisors.',
        tag: 'np-euler',
        chips: [{ text: '$E(40) = 41^2,\\; E(41) = 41\\cdot 43$', tone: 'green', tag: 'np-euler' }],
      },
    ],
    takeaway:
      'A non-constant integer polynomial repeats any divisor $p \\mid P(n_0)$ along the progression $n_0 + kp$ while growing unboundedly, ruling out prime-generating polynomials and leading directly to Schur\'s Theorem (Thm 10.12) in Chapter 10.',
    pitfall:
      'You must rule out $|P(n_0 + kp)| = p$: a constant polynomial such as $P(X) = 7$ takes prime values everywhere, and a non-constant polynomial can hit $\\pm p$ up to $2\\deg P$ times before $|P(n_0 + kp)| > p$ forces compositeness. Also note that $n^2 + n + 41$ first fails at $n = 40$ ($41^2$), not $n = 41$.',
    relations: [
      { kind: 'requires', target: '2/def-2.1' },
      { kind: 'motivates', target: '10/thm-10.12' },
    ],
  },
];
