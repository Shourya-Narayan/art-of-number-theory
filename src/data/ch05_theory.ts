import type { ProofItemData } from './types';

/**
 * Chapter 5: Fermat's Little Theorem, Euler's, Wilson's & Binomial Congruences
 * Theory Inventory (16 items): Thm 5.1 through Lem 5.16 (original PDF pp. 172–187)
 */
export const CH05_THEORY_ITEMS: ProofItemData[] = [
  {
    id: 'thm-5.1',
    chapter: 5,
    badge: 'Thm 5.1',
    title: "Fermat's Little Theorem",
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'essential',
    page: 172,
    statement:
      'Let $p$ be a prime and let $a \\in \\mathbb{Z}$. (a) If $p \\nmid a$, then $a^{p-1} \\equiv 1 \\pmod{p}$. (b) In full generality (for every integer $a \\in \\mathbb{Z}$, whether or not $p \\mid a$), $a^p \\equiv a \\pmod{p}$.',
    keyIdea:
      'Multiply the nonzero residues $R = \\{1, 2, \\dots, p - 1\\}$ by $a$: because $p \\nmid a$, $aR$ permutes $R$ modulo $p$ (Lemma 4.9(2)), so taking products and cancelling $(p - 1)!$ yields $a^{p-1} \\equiv 1 \\pmod{p}$.',
    whyItWorks:
      'Multiplying all $p - 1$ nonzero remainders mod $p$ by $a$ just rearranges the exact same $p - 1$ numbers in a new order, so their total product picks up $a^{p-1}$ on one side and stays unchanged on the other, forcing $a^{p-1} \\equiv 1$!',
    steps: [
      {
        label: '1. Form the Scaled Residue Set S = aR',
        math: ['S = \\{a,\\; 2a,\\; 3a,\\; \\dots,\\; (p - 1)a\\}'],
        note: 'Assume $p \\nmid a$. No element of $S$ is divisible by $p$: if $p \\mid ka$ ($1 \\le k \\le p - 1$), Euclid’s Lemma (Lemma 2.6) forces $p \\mid k$, impossible.',
        tag: 'set',
        chips: [{ text: '$S = aR$', tone: 'blue', tag: 'set' }],
      },
      {
        label: '2. Prove S Permutes {1, 2, …, p − 1} (mod p)',
        math: ['ja \\equiv ka \\pmod{p} \\implies p \\mid (k - j)a \\implies p \\mid (k - j) \\implies j = k'],
        note: 'The $p - 1$ elements of $S$ are pairwise incongruent and nonzero modulo $p$, so their least positive residues $\\{x \\bmod p : x \\in S\\}$ equal $\\{1, 2, \\dots, p - 1\\}$ in some permuted order (Lemma 4.9(2)).',
        isKeyManipulation: true,
        tag: 'perm',
        chips: [{ text: '$aR \\equiv R \\pmod{p}$', tone: 'gold', tag: 'perm' }],
      },
      {
        label: '3. Multiply All Elements and Cancel (p − 1)!',
        math: [
          'a \\cdot (2a) \\cdots ((p - 1)a) \\equiv 1 \\cdot 2 \\cdots (p - 1) \\pmod{p}',
          '(p - 1)!\\,a^{p-1} \\equiv (p - 1)! \\pmod{p} \\implies a^{p-1} \\equiv 1 \\pmod{p}',
        ],
        note: 'Because $\\gcd((p - 1)!, p) = 1$, Modular Cancellation (Theorem 4.3) cancels $(p - 1)!$, proving (a).',
        tag: 'cancel',
        chips: [
          { text: '$a^{p-1} \\equiv 1 \\pmod{p}$', tone: 'green', tag: 'cancel' },
        ],
      },
      {
        label: '4. Upgrade to Unconditional Form a^p ≡ a (mod p)',
        math: ['p \\nmid a \\implies a^p = a \\cdot a^{p-1} \\equiv a \\pmod{p}; \\qquad p \\mid a \\implies a^p \\equiv 0 \\equiv a \\pmod{p}'],
        note: 'Multiplying (a) by $a$ handles $p \\nmid a$, while both sides vanish modulo $p$ when $p \\mid a$, proving (b) for all $a \\in \\mathbb{Z}$.',
        tag: 'uncond',
        chips: [{ text: '$a^p \\equiv a \\pmod{p}$', tone: 'violet', tag: 'uncond' }],
      },
    ],
    altSolutions: [
      {
        title: "Proof 2: Induction & Freshman's Dream",
        summary: 'Use p | C(p, k) for 1 ≤ k ≤ p − 1 to establish (x + y)^p ≡ x^p + y^p (mod p) and induct on a.',
        steps: [
          {
            label: '1. Interior Binomial Divisibility & Freshman’s Dream',
            math: [
              'k!\\binom{p}{k} = p(p - 1)\\cdots(p - k + 1) \\implies p \\mid \\binom{p}{k} \\quad (1 \\le k \\le p - 1)',
              '(x + y)^p = x^p + \\sum_{k=1}^{p-1} \\binom{p}{k} x^{p-k} y^k + y^p \\equiv x^p + y^p \\pmod{p}',
            ],
            note: 'Because $p$ is prime and $1 \\le k \\le p - 1$, $p$ sits in the numerator of $\\binom{p}{k}$ while $\\gcd(k!, p) = 1$ prevents any cancellation, wiping out every interior term modulo $p$.',
            isKeyManipulation: true,
            tag: 'fd',
            chips: [{ text: '$(x + y)^p \\equiv x^p + y^p$', tone: 'blue', tag: 'fd' }],
          },
          {
            label: '2. Induction on a ≥ 0 and Extension to a < 0',
            math: ['0^p \\equiv 0, \\qquad (a + 1)^p \\equiv a^p + 1^p \\equiv a + 1 \\pmod{p}'],
            note: 'For $a = -b < 0$: if $p = 2$, $(-b)^2 = b^2 \\equiv b \\equiv -b \\pmod{2}$; if $p$ is odd, $(-b)^p = -b^p \\equiv -b \\pmod{p}$. Cancelling $a$ when $p \\nmid a$ yields (a).',
            tag: 'ind',
            chips: [{ text: '$a^p \\equiv a \\pmod{p}$', tone: 'green', tag: 'ind' }],
          },
        ],
      },
      {
        title: 'Proof 3: Combinatorial Necklace Counting',
        summary: 'Partition the a^p − a non-monochromatic color strings of length p into cyclic orbits of exact size p.',
        steps: [
          {
            label: '1. Remove Monochromatic Strings',
            math: ['\\#\\{\\text{non-monochromatic strings of length } p \\text{ over } a \\text{ colors}\\} = a^p - a'],
            note: 'Let $a \\ge 1$. Among all $a^p$ ordered bead strings of length $p$, exactly $a$ have all $p$ beads the same color.',
            tag: 'neck1',
            chips: [{ text: '$a^p - a$ strings', tone: 'blue', tag: 'neck1' }],
          },
          {
            label: '2. Minimal Rotation Period Forces Orbit Size p',
            math: ['d = \\min\\{t \\ge 1 : \\text{shift}_t(w) = w\\} \\implies d \\mid p \\implies d \\in \\{1, p\\}'],
            note: 'By the Division Algorithm (Theorem 1.3), $p = qd + r$ ($0 \\le r < d$) gives $\\text{shift}_r(w) = w$, forcing $r = 0$. Since $w$ is non-monochromatic, $d \\ne 1$, so $d = p$.',
            isKeyManipulation: true,
            tag: 'neck2',
            chips: [{ text: 'Every orbit has size $p$', tone: 'gold', tag: 'neck2' }],
          },
          {
            label: '3. Partition Count Gives p | (a^p − a)',
            math: ['p \\mid (a^p - a) \\implies a^p \\equiv a \\pmod{p}'],
            note: 'Every cyclic equivalence class has size $p$, proving (b) for $a \\ge 1$, and by congruence reduction $a\' \\equiv a \\pmod{p}$ for all $a \\in \\mathbb{Z}$.',
            tag: 'neck3',
            chips: [{ text: '$p \\mid (a^p - a)$', tone: 'green', tag: 'neck3' }],
          },
        ],
      },
    ],
    takeaway:
      'Reduce exponents modulo $p - 1$ (NEVER modulo $p$!) whenever prime $p \\nmid a$: e.g. $5^{2026} = (5^{12})^{168} \\cdot 5^{10} \\equiv 5^{10} \\equiv 12 \\pmod{13}$.',
    pitfall:
      'Never reduce exponents modulo $p$ itself: $2^{11} \\equiv 2^{11 \\bmod 10} = 2^1 \\equiv 2 \\pmod{11}$, NOT $2^{11 \\bmod 11} = 1$.',
    relations: [
      { kind: 'requires', target: '2/lem-2.6' },
      { kind: 'requires', target: '4/lem-4.9' },
      { kind: 'requires', target: '4/thm-4.3' },
    ],
  },
  {
    id: 'def-5.2',
    chapter: 5,
    badge: 'Def 5.2',
    title: 'Pseudoprime & Carmichael Number',
    kind: 'Def',
    stage: 'Thm',
    mode: 'algebraic',
    page: 174,
    statement:
      'Let $n > 1$ be a composite integer. (1) $n$ is a pseudoprime to base $a$ (where $\\gcd(a, n) = 1$) if $a^{n-1} \\equiv 1 \\pmod{n}$. When $a = 2$, it is simply called a pseudoprime (equivalently, an odd composite $n$ satisfying $2^n \\equiv 2 \\pmod{n}$). (2) $n$ is an absolute pseudoprime, or Carmichael number, if $a^{n-1} \\equiv 1 \\pmod{n}$ for every integer $a$ with $\\gcd(a, n) = 1$.',
    keyIdea:
      'Fermat’s Little Theorem is necessary but NOT sufficient for primality: composite numbers like $341 = 11 \\cdot 31$ fool base $2$, while Carmichael numbers like $561 = 3 \\cdot 11 \\cdot 17$ fool every coprime base simultaneously.',
    steps: [
      {
        label: '1. Smallest Base-2 Pseudoprime: n = 341 = 11 · 31',
        math: ['2^{10} = 1024 = 3 \\cdot 341 + 1 \\equiv 1 \\pmod{341} \\implies 2^{340} = (2^{10})^{34} \\equiv 1 \\pmod{341}'],
        note: 'Even though $341 = 11 \\cdot 31$ is composite, it passes the base-$2$ Fermat test, yet fails at base $3$ because $3^{340} \\equiv 56 \\not\\equiv 1 \\pmod{341}$.',
        tag: 'psp',
        chips: [
          { text: '$2^{340} \\equiv 1 \\pmod{341}$', tone: 'blue', tag: 'psp' },
          { text: '$3^{340} \\equiv 56 \\not\\equiv 1$', tone: 'red', tag: 'psp' },
        ],
      },
      {
        label: '2. Infinitely Many Base-2 Pseudoprimes via Mersenne Lift',
        math: ['n \\mid (2^n - 2) = M_n - 1 \\implies 2^{M_n - 1} \\equiv 1 \\pmod{2^n - 1}, \\qquad M_n = 2^n - 1'],
        note: 'If $n$ is an odd base-$2$ pseudoprime with divisor $1 < d < n$, then $(2^d - 1) \\mid (2^n - 1)$ makes $M_n$ composite while $n \\mid (M_n - 1)$ preserves $2^{M_n - 1} \\equiv 1 \\pmod{M_n}$.',
        isKeyManipulation: true,
        tag: 'mersenne',
        chips: [{ text: '$M_n = 2^n - 1$ is base-2 psp', tone: 'gold', tag: 'mersenne' }],
      },
      {
        label: '3. Absolute Pseudoprimes (Carmichael Numbers): n = 561',
        math: ['561 = 3 \\cdot 11 \\cdot 17, \\qquad (3 - 1),\\; (11 - 1),\\; (17 - 1) \\mid 560'],
        note: 'Because $2, 10, 16$ all divide $560 = 561 - 1$, Fermat’s Little Theorem plus CRT forces $a^{560} \\equiv 1 \\pmod{561}$ for EVERY integer $a$ coprime to $561$.',
        tag: 'carm',
        chips: [{ text: '$561 = 3 \\cdot 11 \\cdot 17$', tone: 'violet', tag: 'carm' }],
      },
    ],
    takeaway:
      'Passing $2^{n-1} \\equiv 1 \\pmod{n}$ never proves primality ($341$ fails at base $3$), and even passing every coprime base cannot rule out Carmichael numbers ($561, 1105, 1729, 2821$).',
    relations: [
      { kind: 'requires', target: '5/thm-5.1' },
    ],
  },
  {
    id: 'thm-5.3',
    chapter: 5,
    badge: 'Thm 5.3',
    title: "Korselt's Criterion (1899)",
    kind: 'Thm',
    stage: 'Thm',
    mode: 'live',
    liveModuleId: 'korselt-filter',
    priority: 'essential',
    page: 175,
    bookFigure: 'Fig 5.1 · Korselt Two-Stage Filter & Diagnostic Factor Checks',
    statement:
      'A composite integer $n > 1$ is a Carmichael number if and only if: (1) $n$ is square-free (that is, $p^2 \\nmid n$ for every prime $p$), and (2) $(p - 1) \\mid (n - 1)$ for every prime $p$ dividing $n$.',
    keyIdea:
      'Sufficiency glues $a^{p_i - 1} \\equiv 1 \\pmod{p_i}$ by CRT; necessity kills $p^k \\parallel n$ ($k \\ge 2$) via the coprime witness $a = 1 + n/p$, and lifts a primitive root $g \\bmod p$ via CRT to force $(p - 1) \\mid (n - 1)$.',
    steps: [
      {
        label: '1. Sufficiency (⇐): Lift FLT Across Distinct Primes via CRT',
        math: ['n - 1 = k_i(p_i - 1) \\implies a^{n-1} = (a^{p_i - 1})^{k_i} \\equiv 1 \\pmod{p_i} \\implies a^{n-1} \\equiv 1 \\pmod{n}'],
        note: 'When $n = p_1 \\cdots p_r$ is square-free and $\\gcd(a, n) = 1$, Theorem 5.1(a) gives $a^{p_i - 1} \\equiv 1 \\pmod{p_i}$ for each $i$, and Theorem 4.7 merges them modulo $n$.',
        tag: 'suff',
        chips: [{ text: 'CRT merges $a^{n-1} \\equiv 1 \\pmod{p_i}$', tone: 'blue', tag: 'suff' }],
      },
      {
        label: '2. Necessity (⇒): Witness a = 1 + n/p Forces Square-Freeness [*]',
        math: [
          'p^k \\parallel n \\; (k \\ge 2), \\quad a = 1 + \\frac{n}{p} \\implies \\gcd(a, n) = 1',
          '1 \\equiv a^{n-1} = 1 + (n - 1)\\frac{n}{p} + \\sum_{j=2}^{n-1} \\binom{n-1}{j}\\left(\\frac{n}{p}\\right)^j \\equiv 1 - \\frac{n}{p} \\pmod{p^k}',
        ],
        note: 'Since $k \\ge 2$, every prime $q \\mid n$ (including $q = p$) divides $n/p$, so $q \\nmid (1 + n/p)$ and thus $\\gcd(a, n) = 1$. For every $j \\ge 2$, $v_p((n/p)^j) = j(k - 1) \\ge 2k - 2 \\ge k$ (Theorem 2.13), and $v_p(n \\cdot n/p) = 2k - 1 \\ge k$. Thus $p^k \\mid (n/p)$, contradicting $p^{k-1} \\parallel (n/p)$.',
        isKeyManipulation: true,
        tag: 'sqfree',
        chips: [
          { text: '$a = 1 + n/p$', tone: 'gold', tag: 'sqfree' },
          { text: '$p^2 \\nmid n$', tone: 'green', tag: 'sqfree' },
        ],
      },
      {
        label: '3. Necessity (⇒): Lift Primitive Root g mod p via CRT',
        math: ['a \\equiv g \\pmod{p}, \\quad a \\equiv 1 \\pmod{n/p} \\implies \\gcd(a, n) = 1 \\implies g^{n-1} \\equiv 1 \\pmod{p}'],
        note: 'Let $g$ have exact multiplicative order $p - 1$ modulo $p$ (Theorem 9.8). Since $n$ is square-free, $\\gcd(p, n/p) = 1$, so Theorem 4.7 builds $a$ with $\\gcd(a, n) = 1$; writing $n - 1 = q(p - 1) + r$ ($0 \\le r < p - 1$) gives $g^r \\equiv 1 \\pmod{p}$, forcing $r = 0$, i.e., $(p - 1) \\mid (n - 1)$.',
        tag: 'primroot',
        chips: [{ text: '$(p - 1) \\mid (n - 1)$', tone: 'violet', tag: 'primroot' }],
      },
      {
        label: '4. Two Structural Consequences: Odd & ≥ 3 Prime Factors',
        math: ['2 \\mid (p - 1) \\mid (n - 1) \\implies n \\text{ odd}; \\qquad n = pq \\; (p < q) \\implies (q - 1) \\mid (p - 1) \\; (\\text{contra.})'],
        note: 'Since $n > 1$ is both composite and square-free, it cannot be a power of $2$ and therefore has an odd prime factor $p \\mid n$, forcing $2 \\mid (p - 1) \\mid (n - 1)$, so $n$ is odd; moreover $n$ cannot be a semiprime $pq$ ($p < q$), since $pq - 1 = p(q - 1) + (p - 1)$ forces $(q - 1) \\mid (p - 1)$.',
        tag: 'conseq',
        chips: [{ text: 'Odd & $\\ge 3$ prime factors', tone: 'red', tag: 'conseq' }],
      },
    ],
    takeaway:
      'Korselt’s two-stage filter completely characterizes Carmichael numbers: (1) square-free ($p^2 \\nmid n$) and (2) $(p - 1) \\mid (n - 1)$ for every $p \\mid n$; immediately implying every Carmichael number is odd with $\\ge 3$ distinct prime factors.',
    relations: [
      { kind: 'requires', target: '2/thm-2.13' },
      { kind: 'requires', target: '4/thm-4.7' },
      { kind: 'requires', target: '5/def-5.2' },
      { kind: 'requires', target: '5/thm-5.1' },
    ],
  },
  {
    id: 'thm-5.4',
    chapter: 5,
    badge: 'Thm 5.4',
    title: "Wilson's Theorem & Its Converse",
    kind: 'Thm',
    stage: 'Thm',
    mode: 'live',
    liveModuleId: 'wilson-wheel',
    priority: 'essential',
    page: 176,
    bookFigure: 'Fig 5.2 · Inverse-Pairing Chord Diagram of (ℤ/11ℤ)×',
    statement:
      'An integer $p > 1$ is prime if and only if $(p - 1)! \\equiv -1 \\pmod{p}$. Moreover, if $n > 4$ is composite, then $(n - 1)! \\equiv 0 \\pmod{n}$ (the unique composite exception is $n = 4$, where $3! = 6 \\equiv 2 \\pmod{4}$).',
    keyIdea:
      'In $(\\mathbb{Z}/p\\mathbb{Z})^\\times$, every element except the two self-inverse poles $1$ and $p - 1$ pairs into $(p - 3)/2$ inverse chords $aa\' \\equiv 1 \\pmod{p}$, collapsing $(p - 1)!$ to $1 \\cdot (-1) = -1$; for composite $n > 4$, the factors of $n$ already sit distinctly inside $(n - 1)!$.',
    whyItWorks:
      'Think of $(p - 1)!$ as a dance floor where every number $2, 3, \\dots, p - 2$ pairs up with its modular inverse and multiplies to $1$. Only $1$ and $p - 1 \\equiv -1$ are left standing alone, so the whole product collapses to $-1$!',
    steps: [
      {
        label: '1. Inspect Units (Z/pZ)ˣ and Small Cases',
        math: ['(\\mathbb{Z}/p\\mathbb{Z})^\\times = \\{1, 2, \\dots, p - 1\\}, \\qquad 1! \\equiv -1 \\pmod{2}, \\quad 2! \\equiv -1 \\pmod{3}'],
        note: 'First verify $p = 2$ ($1 \\equiv -1 \\pmod 2$) and $p = 3$ ($2 \\equiv -1 \\pmod 3$) directly; for any prime $p \\ge 5$, Theorem 4.5 supplies a unique multiplicative inverse $a\'$ for every unit $a \\in \\{1, \\dots, p - 1\\}$.',
        tag: 'wheel',
        chips: [{ text: '$(p - 1)$ units in $(\\mathbb{Z}/p\\mathbb{Z})^\\times$', tone: 'blue', tag: 'wheel' }],
      },
      {
        label: '2. Locate Self-Inverse Poles a² ≡ 1 (mod p)',
        math: [
          'a^2 \\equiv 1 \\pmod{p} \\iff p \\mid (a - 1)(a + 1)',
          '\\iff a \\equiv 1 \\;\\text{ or }\\; a \\equiv p - 1 \\pmod{p}',
        ],
        note: 'By Euclid’s Lemma (Lemma 2.6), a prime $p$ dividing $(a - 1)(a + 1)$ must divide $a - 1$ or $a + 1$; so $a = 1$ and $a = p - 1 \\equiv -1$ are the ONLY elements equal to their own inverse.',
        isKeyManipulation: true,
        tag: 'poles',
        chips: [{ text: 'Self-inverses: $a \\in \\{1, p - 1\\}$', tone: 'red', tag: 'poles' }],
      },
      {
        label: '3. Pair Middle Residues into Inverse Chords',
        math: [
          '\\{2, 3, \\dots, p - 2\\} = \\bigsqcup \\{a, a\'\\} \\quad \\Bigl(\\frac{p - 3}{2} \\text{ chords}\\Bigr)',
          '(p - 1)! = 1 \\cdot (p - 1) \\prod_{\\{a, a\'\\}} (aa\') \\equiv 1 \\cdot (-1) \\cdot 1 = -1 \\pmod{p}',
        ],
        note: 'Every remaining integer in $\\{2, 3, \\dots, p - 2\\}$ pairs up cleanly with a distinct inverse $a\'$ whose product equals $1 \\pmod p$, collapsing the product of all $p - 3$ interior elements to $1$.',
        tag: 'pairs',
        chips: [
          { text: '$(p - 3)/2$ chords $\\to 1$', tone: 'violet', tag: 'pairs' },
          { text: '$(p - 1)! \\equiv -1 \\pmod{p}$', tone: 'green', tag: 'pairs' },
        ],
      },
      {
        label: '4. Converse: Composite n > 4 Gives (n − 1)! ≡ 0 (mod n)',
        math: [
          'n = ab \\; (1 < a < b < n) \\implies ab \\mid (n - 1)!',
          'n = a^2 \\; (a \\ge 3) \\implies a < 2a < n \\implies a^2 \\mid 2a^2 \\mid (n - 1)!',
        ],
        note: 'If $n = 4$, direct inspection gives $3! = 6 \\equiv 2 \\not\\equiv -1 \\pmod{4}$; for all composite $n > 4$, $(n - 1)! \\equiv 0 \\not\\equiv -1 \\pmod{n}$. Hence $(p - 1)! \\equiv -1 \\pmod{p}$ characterizes primality exactly.',
        tag: 'result',
        chips: [
          { text: 'Composite $n > 4 \\implies 0$', tone: 'gold', tag: 'result' },
          { text: '$n = 4 \\implies 3! \\equiv 2 \\pmod{4}$', tone: 'red', tag: 'result' },
        ],
      },
    ],
    takeaway:
      'Wilson’s Theorem is an exact primality criterion, handles backward factorial steps $(p - k)! \\pmod{p}$ instantly, and only has one nonzero composite exception: $n = 4$ ($3! \\equiv 2 \\pmod{4}$).',
    pitfall:
      'Do not forget the sole composite exception $n = 4$: $(n - 1)! \\equiv 0 \\pmod{n}$ holds for every composite $n > 4$, NOT $n = 4$.',
    relations: [
      { kind: 'requires', target: '2/lem-2.6' },
      { kind: 'requires', target: '4/thm-4.5' },
      { kind: 'generalizes', target: '4/lem-4.10' },
    ],
  },
  {
    id: 'thm-5.5',
    chapter: 5,
    badge: 'Thm 5.5',
    title: 'Solubility of x² ≡ −1 (mod p)',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'essential',
    page: 177,
    statement:
      'Let $p$ be an odd prime. The congruence $x^2 \\equiv -1 \\pmod{p}$ has a solution if and only if $p \\equiv 1 \\pmod{4}$. In that case, the two incongruent solutions modulo $p$ are $x \\equiv \\pm \\left(\\frac{p - 1}{2}\\right)! \\pmod{p}$.',
    keyIdea:
      'Necessity raises $x_0^2 \\equiv -1$ to the $(p - 1)/2$-th power inside Theorem 5.1(a); sufficiency folds $(p - 1)!$ in half via $p - j \\equiv -j \\pmod{p}$ and invokes Wilson’s Theorem (Theorem 5.4).',
    steps: [
      {
        label: '1. Necessity (⇒): Apply FLT to x₀² ≡ −1 (mod p)',
        math: ['1 \\equiv x_0^{p-1} = (x_0^2)^{(p-1)/2} \\equiv (-1)^{(p-1)/2} \\pmod{p}'],
        note: 'Clearly $p \\nmid x_0$. Because $p \\ge 3$, $1 \\not\\equiv -1 \\pmod{p}$, forcing $(p - 1)/2$ to be even, i.e., $p \\equiv 1 \\pmod{4}$.',
        tag: 'nec',
        chips: [{ text: '$1 \\equiv (-1)^{(p-1)/2} \\pmod{p}$', tone: 'blue', tag: 'nec' }],
      },
      {
        label: '2. Sufficiency (⇐): Fold (p − 1)! at the Midpoint [*]',
        math: ['(p - 1)! = \\prod_{j=1}^{(p-1)/2} j(p - j) \\equiv (-1)^{(p-1)/2} \\left(\\left(\\frac{p - 1}{2}\\right)!\\right)^2 \\pmod{p}'],
        note: 'Pair each $j \\in \\{1, \\dots, (p - 1)/2\\}$ with $p - j \\equiv -j \\pmod{p}$ to extract $(p - 1)/2$ minus signs and the square of $((p - 1)/2)!$.',
        isKeyManipulation: true,
        tag: 'fold',
        chips: [{ text: 'Fold $j \\leftrightarrow p - j$', tone: 'gold', tag: 'fold' }],
      },
      {
        label: '3. Invoke Wilson’s Theorem & Count Roots',
        math: [
          'p \\equiv 1 \\pmod{4} \\implies -1 \\equiv (p - 1)! \\equiv \\left(\\left(\\frac{p - 1}{2}\\right)!\\right)^2 \\pmod{p}',
          'x^2 - x_0^2 = (x - x_0)(x + x_0) \\equiv 0 \\pmod{p} \\implies x \\equiv \\pm \\left(\\frac{p - 1}{2}\\right)! \\pmod{p}',
        ],
        note: 'Since $(p - 1)/2$ is even, $(-1)^{(p-1)/2} = 1$, giving an explicit root $x_0 = ((p - 1)/2)!$; primality of $p$ ensures $\\pm x_0$ are the only two solutions (e.g., for $p = 13$, $6! = 720 \\equiv 5$, and $5^2 \\equiv -1 \\pmod{13}$).',
        tag: 'roots',
        chips: [{ text: '$x \\equiv \\pm ((p - 1)/2)! \\pmod{p}$', tone: 'green', tag: 'roots' }],
      },
    ],
    takeaway:
      'An odd prime $p$ admits a square root of $-1$ iff $p \\equiv 1 \\pmod{4}$, and Wilson’s midpoint fold gives the exact explicit formula $x \\equiv \\pm((p - 1)/2)! \\pmod{p}$!',
    relations: [
      { kind: 'requires', target: '5/thm-5.1' },
      { kind: 'requires', target: '5/thm-5.4' },
      { kind: 'appliesTo', target: '5/we-5.19' },
    ],
  },
  {
    id: 'def-5.6',
    chapter: 5,
    badge: 'Def 5.6',
    title: "Euler's Totient Function & Reduced Residue System",
    kind: 'Def',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'essential',
    page: 178,
    statement:
      'For a positive integer $n$, Euler’s totient function $\\varphi(n)$ is defined as the number of positive integers not exceeding $n$ that are relatively prime to $n$: $\\varphi(n) := \\#\\{k \\in \\mathbb{Z} : 1 \\le k \\le n \\text{ and } \\gcd(k, n) = 1\\}$. Equivalently, $\\varphi(n) = |(\\mathbb{Z}/n\\mathbb{Z})^\\times|$ is the order of the multiplicative group of units modulo $n$. A reduced residue system (RRS) modulo $n$ is any set $\\{r_1, r_2, \\dots, r_{\\varphi(n)}\\}$ of $\\varphi(n)$ integers pairwise incongruent modulo $n$, each satisfying $\\gcd(r_i, n) = 1$.',
    keyIdea:
      '$\\varphi(n)$ counts the exact size of the unit group $(\\mathbb{Z}/n\\mathbb{Z})^\\times$ of invertible residue classes modulo $n$, generalizing $p - 1$ from prime moduli to arbitrary $n \\ge 1$.',
    steps: [
      {
        label: '1. Exact Definition & Base Values',
        math: ['\\varphi(n) = \\#\\{1 \\le k \\le n : \\gcd(k, n) = 1\\}, \\qquad \\varphi(1) = 1, \\qquad \\varphi(p) = p - 1'],
        note: 'Because $\\gcd(1, 1) = 1$, $\\varphi(1) = 1$; for any prime $p$, every $k \\in \\{1, \\dots, p - 1\\}$ is coprime to $p$, so $\\varphi(p) = p - 1$.',
        tag: 'def',
        chips: [{ text: '$\\varphi(n) = |(\\mathbb{Z}/n\\mathbb{Z})^\\times|$', tone: 'blue', tag: 'def' }],
      },
      {
        label: '2. Unit-Group Interpretation & Invertibility',
        math: ['\\gcd(r, n) = 1 \\iff \\exists\\, r\' \\in \\mathbb{Z}:\\; r r\' \\equiv 1 \\pmod{n}'],
        note: 'By Theorem 4.5, the residues counted by $\\varphi(n)$ are precisely the multiplicatively invertible classes in $\\mathbb{Z}/n\\mathbb{Z}$.',
        tag: 'units',
        chips: [{ text: 'Units in $\\mathbb{Z}/n\\mathbb{Z}$', tone: 'gold', tag: 'units' }],
      },
      {
        label: '3. Reduced Residue Systems (RRS) & Scaling Invariance',
        math: ['R = \\{r_1, \\dots, r_{\\varphi(n)}\\}, \\qquad \\gcd(a, n) = 1 \\implies aR \\equiv R \\pmod{n}'],
        note: 'Any RRS modulo $n$ has cardinality $\\varphi(n)$ and is permuted by multiplication by any coprime $a$ (Lemma 4.9(2)), laying the direct foundation for Euler’s Theorem (Theorem 5.10).',
        isKeyManipulation: true,
        tag: 'rrs',
        chips: [{ text: '$|R| = \\varphi(n)$', tone: 'green', tag: 'rrs' }],
      },
    ],
    takeaway:
      'Think of $\\varphi(n)$ simultaneously as a count of coprime integers in $\\{1, \\dots, n\\}$ and as the order of the unit group $(\\mathbb{Z}/n\\mathbb{Z})^\\times$, and remember $\\varphi(n)$ is always even for every $n \\ge 3$.',
    relations: [
      { kind: 'requires', target: '4/def-4.4' },
      { kind: 'requires', target: '4/thm-4.5' },
    ],
  },
  {
    id: 'lem-5.7',
    chapter: 5,
    badge: 'Lem 5.7',
    title: 'Totient of a Prime Power',
    kind: 'Lem',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'essential',
    page: 178,
    statement:
      'For any prime $p$ and integer $k \\ge 1$, $\\varphi(p^k) = p^k - p^{k-1} = p^{k-1}(p - 1) = p^k\\left(1 - \\frac{1}{p}\\right)$.',
    keyIdea:
      'Among $\\{1, 2, \\dots, p^k\\}$, an integer fails $\\gcd(m, p^k) = 1$ if and only if $p \\mid m$; subtract the exact $p^{k-1}$ multiples of $p$ from $p^k$.',
    steps: [
      {
        label: '1. Characterize Non-Coprime Integers in [1, p^k]',
        math: ['\\gcd(m, p^k) > 1 \\iff p \\mid m \\qquad (1 \\le m \\le p^k)'],
        note: 'Why is $\\varphi(p^k)$ so easy to count? Because $p^k$ has ONLY ONE prime factor $p$, so a number in $[1, p^k]$ fails to be coprime to $p^k$ iff it is a multiple of $p$, and exactly $1/p$ of them are!',
        tag: 'char',
        chips: [{ text: '$\\gcd(m, p^k) > 1 \\iff p \\mid m$', tone: 'blue', tag: 'char' }],
      },
      {
        label: '2. Count Multiples of p Explicitly',
        math: ['\\{p,\\; 2p,\\; 3p,\\; \\dots,\\; p^{k-1} \\cdot p\\} \\quad \\Longrightarrow \\quad \\#\\text{multiples} = p^{k-1}'],
        note: 'Every multiple of $p$ up to $p^k$ has the form $jp$ with $1 \\le j \\le p^{k-1}$, giving exactly $p^{k-1}$ excluded integers.',
        isKeyManipulation: true,
        tag: 'count',
        chips: [{ text: 'Exactly $p^{k-1}$ multiples', tone: 'gold', tag: 'count' }],
      },
      {
        label: '3. Subtract Complement to Obtain φ(p^k)',
        math: ['\\varphi(p^k) = p^k - p^{k-1} = p^{k-1}(p - 1) = p^k\\left(1 - \\frac{1}{p}\\right)'],
        note: 'Factoring out $p^{k-1}$ or $p^k$ gives both the divisibility form $p^{k-1}(p - 1)$ and the Euler-product factor $(1 - 1/p)$.',
        tag: 'sub',
        chips: [{ text: '$\\varphi(p^k) = p^{k-1}(p - 1)$', tone: 'green', tag: 'sub' }],
      },
    ],
    takeaway:
      'For any prime power $p^k$ ($k \\ge 1$), $\\varphi(p^k) = p^{k-1}(p - 1)$: notice that $p \\mid \\varphi(n)$ whenever $p^2 \\mid n$, a crucial pruning weapon for solving $\\varphi(n) = M$.',
    relations: [
      { kind: 'requires', target: '5/def-5.6' },
    ],
  },
  {
    id: 'thm-5.8',
    chapter: 5,
    badge: 'Thm 5.8',
    title: 'Multiplicativity & Product Formula for φ(n)',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'essential',
    page: 178,
    statement:
      'Euler’s totient function $\\varphi$ is multiplicative: if $\\gcd(m, n) = 1$, then $\\varphi(mn) = \\varphi(m)\\varphi(n)$. Consequently, if $n = p_1^{e_1} p_2^{e_2} \\cdots p_r^{e_r}$ is the canonical prime factorization of $n > 1$, then $\\varphi(n) = \\prod_{i=1}^{r}(p_i^{e_i} - p_i^{e_i - 1}) = n\\prod_{p \\mid n}\\left(1 - \\frac{1}{p}\\right)$.',
    keyIdea:
      'Restrict the CRT ring bijection $\\Psi: \\mathbb{Z}/mn\\mathbb{Z} \\xrightarrow{\\sim} \\mathbb{Z}/m\\mathbb{Z} \\times \\mathbb{Z}/n\\mathbb{Z}$ to units: $\\gcd(x, mn) = 1 \\iff \\gcd(x, m) = \\gcd(x, n) = 1$, so $(\\mathbb{Z}/mn\\mathbb{Z})^\\times \\cong (\\mathbb{Z}/m\\mathbb{Z})^\\times \\times (\\mathbb{Z}/n\\mathbb{Z})^\\times$.',
    steps: [
      {
        label: '1. Split Coprimality Across Coprime Moduli m, n',
        math: ['\\gcd(m, n) = 1 \\implies \\bigl(\\gcd(x, mn) = 1 \\iff \\gcd(x, m) = 1 \\text{ and } \\gcd(x, n) = 1\\bigr)'],
        note: 'Because $m$ and $n$ share no prime factors, avoiding prime factors of $mn$ is identical to avoiding prime factors of $m$ AND avoiding prime factors of $n$, splitting the mod-$mn$ units into an exact Cartesian product via CRT!',
        tag: 'split',
        chips: [{ text: 'Coprime split (Lem 1.16)', tone: 'blue', tag: 'split' }],
      },
      {
        label: '2. Restrict the CRT Bijection to Unit Groups [*]',
        math: ['\\Psi: (\\mathbb{Z}/mn\\mathbb{Z})^\\times \\xrightarrow{\\;\\sim\\;} (\\mathbb{Z}/m\\mathbb{Z})^\\times \\times (\\mathbb{Z}/n\\mathbb{Z})^\\times, \\qquad x \\bmod mn \\longmapsto (x \\bmod m,\\; x \\bmod n)'],
        note: 'By Theorem 4.7, $\\Psi$ is a bijection on full residue rings, and Step 1 shows it maps units bijectively onto pairs of units. Taking cardinalities yields $\\varphi(mn) = \\varphi(m)\\varphi(n)$.',
        isKeyManipulation: true,
        tag: 'crtbij',
        chips: [{ text: '$\\varphi(mn) = \\varphi(m)\\varphi(n)$', tone: 'gold', tag: 'crtbij' }],
      },
      {
        label: '3. Induct Over Prime Powers via Lemma 5.7',
        math: ['\\varphi(n) = \\prod_{i=1}^{r} \\varphi(p_i^{e_i}) = \\prod_{i=1}^{r}\\left(p_i^{e_i} - p_i^{e_i - 1}\\right) = n\\prod_{p \\mid n}\\left(1 - \\frac{1}{p}\\right)'],
        note: 'Pairwise coprime prime powers multiply via Step 2, and Lemma 5.7 evaluates each $\\varphi(p_i^{e_i})$ (e.g., $\\varphi(360) = 360(1 - 1/2)(1 - 1/3)(1 - 1/5) = 96$ and $\\varphi(100) = 40$).',
        tag: 'prod',
        chips: [{ text: '$n\\prod_{p \\mid n}(1 - 1/p)$', tone: 'green', tag: 'prod' }],
      },
      {
        label: '4. Parity Corollary: φ(n) Is Always Even for n ≥ 3',
        math: ['p \\ge 3,\\; p \\mid n \\implies 2 \\mid (p - 1) \\mid \\varphi(n); \\qquad n = 2^k \\; (k \\ge 2) \\implies 2 \\mid 2^{k-1} = \\varphi(2^k)'],
        note: 'This parity lock immediately prunes impossible branches in totient equations like $\\varphi(m) = 3$.',
        tag: 'even',
        chips: [{ text: '$2 \\mid \\varphi(n)$ for $n \\ge 3$', tone: 'violet', tag: 'even' }],
      },
    ],
    takeaway:
      'CRT turns multiplicativity of $\\varphi$ into a one-line unit-group bijection, and gives $\\varphi(n) = \\prod p_i^{e_i - 1}(p_i - 1)$, showing $\\varphi(n)$ is always even for $n \\ge 3$.',
    relations: [
      { kind: 'requires', target: '1/lem-1.16' },
      { kind: 'requires', target: '4/thm-4.7' },
      { kind: 'requires', target: '5/def-5.6' },
      { kind: 'requires', target: '5/lem-5.7' },
      { kind: 'motivates', target: '5/thm-5.9' },
    ],
  },
  {
    id: 'thm-5.9',
    chapter: 5,
    badge: 'Thm 5.9',
    title: "Gauss's Divisor Identity",
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'essential',
    page: 179,
    statement: 'For every positive integer $n$, $\\sum_{d \\mid n} \\varphi(d) = n$.',
    keyIdea:
      'Partition $\\{1, 2, \\dots, n\\}$ into disjoint fibers $S_d = \\{1 \\le k \\le n : \\gcd(k, n) = d\\}$; dividing by $d$ shows $|S_d| = \\varphi(n/d)$, and reindexing $d \\mapsto n/d$ gives $\\sum_{d \\mid n} \\varphi(d) = n$.',
    steps: [
      {
        label: '1. Partition {1, 2, …, n} by g = gcd(k, n)',
        math: ['S_d := \\{k \\in \\mathbb{Z} : 1 \\le k \\le n \\text{ and } \\gcd(k, n) = d\\}, \\qquad \\{1, \\dots, n\\} = \\bigsqcup_{d \\mid n} S_d'],
        note: 'Every $k \\in \\{1, \\dots, n\\}$ has a unique greatest common divisor $d = \\gcd(k, n)$ dividing $n$, so the sets $S_d$ are pairwise disjoint and cover $\\{1, \\dots, n\\}$.',
        tag: 'part',
        chips: [{ text: 'Disjoint fibers $S_d$', tone: 'blue', tag: 'part' }],
      },
      {
        label: '2. Count Each Fiber via Scaling k = dm [*]',
        math: ['1 \\le dm \\le n \\iff 1 \\le m \\le n/d, \\qquad \\gcd(dm, n) = d \\iff \\gcd(m, n/d) = 1'],
        note: 'By Theorem 1.11, writing $k = dm$ sets up a bijection between $S_d$ and integers in $[1, n/d]$ coprime to $n/d$, giving $|S_d| = \\varphi(n/d)$.',
        isKeyManipulation: true,
        tag: 'fiber',
        chips: [{ text: '$|S_d| = \\varphi(n/d)$', tone: 'gold', tag: 'fiber' }],
      },
      {
        label: '3. Sum Cardinalities and Reindex d ↦ n/d',
        math: ['n = \\sum_{d \\mid n} |S_d| = \\sum_{d \\mid n} \\varphi(n/d) = \\sum_{d \\mid n} \\varphi(d)'],
        note: 'As $d$ runs over all positive divisors of $n$, its complementary divisor $n/d$ permutes the exact same divisor set (e.g., for $n = 12$: $1 + 1 + 2 + 2 + 2 + 4 = 12$).',
        tag: 'sum',
        chips: [{ text: '$\\sum_{d \\mid n} \\varphi(d) = n$', tone: 'green', tag: 'sum' }],
      },
    ],
    takeaway:
      'Grouping $\\{1, \\dots, n\\}$ by $\\gcd(k, n) = d$ is the prototypical divisor-fiber partition in number theory: $|S_d| = \\varphi(n/d)$ immediately yields $\\sum_{d \\mid n} \\varphi(d) = n$ (Dirichlet identity $\\varphi * 1 = \\operatorname{id}$ in Chapter 6).',
    relations: [
      { kind: 'requires', target: '1/thm-1.11' },
      { kind: 'requires', target: '5/def-5.6' },
    ],
  },
  {
    id: 'thm-5.10',
    chapter: 5,
    badge: 'Thm 5.10',
    title: "Euler's Theorem (1736)",
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'essential',
    page: 180,
    statement:
      'If $n \\ge 1$ and $a \\in \\mathbb{Z}$ satisfy $\\gcd(a, n) = 1$, then $a^{\\varphi(n)} \\equiv 1 \\pmod{n}$.',
    keyIdea:
      'Scale a reduced residue system $R = \\{r_1, \\dots, r_{\\varphi(n)}\\}$ by $a$: because $\\gcd(a, n) = 1$, $aR$ permutes $R$ modulo $n$ (Lemma 4.9(2)), so multiplying all elements and cancelling $\\prod r_i$ leaves $a^{\\varphi(n)} \\equiv 1 \\pmod{n}$.',
    whyItWorks:
      'Exact same shuffling magic as Fermat\'s Little Theorem, just restricted to the $\\varphi(n)$ residues coprime to $n$: multiplying by $a$ permutes those $\\varphi(n)$ numbers without collision, so canceling their product leaves $a^{\\varphi(n)} \\equiv 1$!',
    steps: [
      {
        label: '1. Form the Scaled Reduced Residue System aR',
        math: ['R = \\{r_1, r_2, \\dots, r_{\\varphi(n)}\\}, \\qquad aR = \\{ar_1, ar_2, \\dots, ar_{\\varphi(n)}\\}'],
        note: 'Because $\\gcd(a, n) = 1$ and $\\gcd(r_i, n) = 1$, every element $ar_i$ satisfies $\\gcd(ar_i, n) = 1$.',
        tag: 'scale',
        chips: [{ text: '$\\gcd(ar_i, n) = 1$', tone: 'blue', tag: 'scale' }],
      },
      {
        label: '2. Verify Bijection aR ≡ R (mod n) [*]',
        math: ['ar_i \\equiv ar_j \\pmod{n} \\xrightarrow{\\gcd(a,n)=1} r_i \\equiv r_j \\pmod{n} \\implies i = j'],
        note: 'Modular Cancellation (Theorem 4.3) shows the $\\varphi(n)$ elements of $aR$ are pairwise incongruent modulo $n$, so $aR$ is a permutation of $R$ modulo $n$ (Lemma 4.9(2)).',
        isKeyManipulation: true,
        tag: 'bij',
        chips: [{ text: '$aR \\equiv R \\pmod{n}$', tone: 'gold', tag: 'bij' }],
      },
      {
        label: '3. Multiply Both Sets and Cancel ∏ rᵢ',
        math: [
          'a^{\\varphi(n)} \\prod_{i=1}^{\\varphi(n)} r_i = \\prod_{i=1}^{\\varphi(n)} (ar_i) \\equiv \\prod_{i=1}^{\\varphi(n)} r_i \\pmod{n}',
          '\\gcd\\!\\left(\\prod_{i=1}^{\\varphi(n)} r_i,\\; n\\right) = 1 \\implies a^{\\varphi(n)} \\equiv 1 \\pmod{n}',
        ],
        note: 'Cancelling the coprime product $\\prod r_i$ via Theorem 4.3 isolates $a^{\\varphi(n)} \\equiv 1 \\pmod{n}$ (e.g., $\\varphi(100) = 40 \\implies 3^{40} \\equiv 1 \\pmod{100}$).',
        tag: 'cancel',
        chips: [{ text: '$a^{\\varphi(n)} \\equiv 1 \\pmod{n}$', tone: 'green', tag: 'cancel' }],
      },
    ],
    altSolutions: [
      {
        title: 'Proof 2: Prime-Power Lifting + CRT',
        summary: 'Prove a^(φ(p^k)) ≡ 1 (mod p^k) by binomial induction on k ≥ 1, then glue via Theorem 4.7.',
        steps: [
          {
            label: '1. Reduce to Prime Powers p^k ∥ n via CRT',
            math: ['\\varphi(p^k) \\mid \\varphi(n) \\;\\text{ and }\\; a^{\\varphi(p^k)} \\equiv 1 \\pmod{p^k} \\implies a^{\\varphi(n)} \\equiv 1 \\pmod{n}'],
            note: 'By CRT (Theorem 4.7), $a^{\\varphi(n)} \\equiv 1 \\pmod{n}$ holds iff it holds mod every prime-power factor $p^k \\parallel n$; since $\\varphi(p^k) \\mid \\varphi(n)$ (Theorem 5.8), proving the prime-power case proves everything.',
            tag: 'crt',
            chips: [{ text: 'Reduce to $p^k \\parallel n$', tone: 'blue', tag: 'crt' }],
          },
          {
            label: '2. Inductive Lift from p^k to p^(k+1)',
            math: [
              'a^{\\varphi(p^k)} = 1 + mp^k \\implies a^{\\varphi(p^{k+1})} = (1 + mp^k)^p = 1 + \\binom{p}{1}mp^k + \\sum_{j=2}^{p} \\binom{p}{j} m^j p^{jk}',
            ],
            note: 'Base case $k = 1$ is Theorem 5.1(a). For $j = 1$, $\\binom{p}{1}mp^k = mp^{k+1} \\equiv 0 \\pmod{p^{k+1}}$; for $j \\ge 2$, $jk \\ge 2k \\ge k + 1$ kills $p^{jk} \\pmod{p^{k+1}}$.',
            isKeyManipulation: true,
            tag: 'lift',
            chips: [{ text: '$(1 + mp^k)^p \\equiv 1 \\pmod{p^{k+1}}$', tone: 'green', tag: 'lift' }],
          },
        ],
      },
    ],
    takeaway:
      'Always verify $\\gcd(a, n) = 1$ before reducing exponents modulo $\\varphi(n)$, and check small divisors $d \\mid \\varphi(n)$ for a shorter working period (e.g., $3^{20} \\equiv 1 \\pmod{100}$ before $3^{40}$).',
    pitfall:
      'Never apply Euler’s Theorem when $\\gcd(a, n) > 1$: e.g., $\\varphi(10) = 4$, yet $2^4 = 16 \\equiv 6 \\not\\equiv 1 \\pmod{10}$. Use CRT or Lemma 5.15 instead.',
    relations: [
      { kind: 'requires', target: '4/lem-4.9' },
      { kind: 'requires', target: '4/thm-4.3' },
      { kind: 'requires', target: '4/thm-4.7' },
      { kind: 'requires', target: '5/def-5.6' },
      { kind: 'requires', target: '5/thm-5.1' },
      { kind: 'requires', target: '5/thm-5.8' },
    ],
  },
  {
    id: 'lem-5.11',
    chapter: 5,
    badge: 'Lem 5.11',
    title: 'Fundamental Binomial Congruences Modulo p',
    kind: 'Lem',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'essential',
    page: 181,
    statement:
      'Let $p$ be a prime. (1) For $1 \\le k \\le p - 1$, $p \\mid \\binom{p}{k}$. (2) For $0 \\le k \\le p - 1$, $\\binom{p - 1}{k} \\equiv (-1)^k \\pmod{p}$. (3) For all integers $a \\ge b \\ge 0$, $\\binom{ap}{bp} \\equiv \\binom{a}{b} \\pmod{p}$.',
    keyIdea:
      'Cancel $k!$ modulo $p$ for (1) and (2), and compare coefficients of $X^{bp}$ in the $\\mathbb{F}_p[X]$ polynomial congruence $(1 + X)^{ap} \\equiv (1 + X^p)^a \\pmod{p}$ for (3).',
    steps: [
      {
        label: '1. Interior Divisibility p | C(p, k)',
        math: ['k!\\binom{p}{k} = p(p - 1)\\cdots(p - k + 1), \\qquad \\gcd(k!, p) = 1 \\implies p \\mid \\binom{p}{k}'],
        note: 'Proved in Theorem 5.1 (Proof 2) via Lemma 2.6 since every factor of $k!$ is strictly less than $p$.',
        tag: 'part1',
        chips: [{ text: '$p \\mid \\binom{p}{k}$', tone: 'blue', tag: 'part1' }],
      },
      {
        label: '2. Alternating Row Congruence C(p − 1, k) ≡ (−1)^k (mod p)',
        math: ['k!\\binom{p - 1}{k} = (p - 1)(p - 2)\\cdots(p - k) \\equiv (-1)(-2)\\cdots(-k) = (-1)^k k! \\pmod{p}'],
        note: 'Because $0 \\le k \\le p - 1$, $\\gcd(k!, p) = 1$; cancelling $k!$ via Theorem 4.3 yields $\\binom{p - 1}{k} \\equiv (-1)^k \\pmod{p}$.',
        isKeyManipulation: true,
        tag: 'part2',
        chips: [{ text: '$\\binom{p-1}{k} \\equiv (-1)^k \\pmod{p}$', tone: 'gold', tag: 'part2' }],
      },
      {
        label: '3. Polynomial Coefficient Comparison for C(ap, bp)',
        math: ['\\sum_{m=0}^{ap} \\binom{ap}{m} X^m = (1 + X)^{ap} \\equiv (1 + X^p)^a = \\sum_{j=0}^{a} \\binom{a}{j} X^{jp} \\pmod{p}'],
        note: 'Using $(1 + X)^p \\equiv 1 + X^p \\pmod{p}$ in $\\mathbb{Z}[X]$ and equating the coefficient of $X^{bp}$ on both sides immediately gives $\\binom{ap}{bp} \\equiv \\binom{a}{b} \\pmod{p}$.',
        tag: 'part3',
        chips: [{ text: '$\\binom{ap}{bp} \\equiv \\binom{a}{b} \\pmod{p}$', tone: 'green', tag: 'part3' }],
      },
    ],
    takeaway:
      'Working in $\\mathbb{F}_p[X]$ via $(1 + X)^p \\equiv 1 + X^p \\pmod{p}$ converts messy factorial ratios into one-line polynomial coefficient comparisons; the direct springboard to Babbage, Wolstenholme, Lucas, and Ljunggren!',
    relations: [
      { kind: 'requires', target: '2/lem-2.6' },
      { kind: 'requires', target: '4/thm-4.3' },
      { kind: 'requires', target: '5/thm-5.1' },
    ],
  },
  {
    id: 'thm-5.12',
    chapter: 5,
    badge: 'Thm 5.12',
    title: "Babbage's Congruence & Wolstenholme's Theorem",
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'low-prob',
    page: 182,
    statement:
      'Let $p$ be a prime. (1) (Babbage, 1819) If $p \\ge 3$, then $\\binom{2p - 1}{p - 1} \\equiv 1 \\pmod{p^2}$, or equivalently $\\binom{2p}{p} \\equiv 2 \\pmod{p^2}$. (2) (Wolstenholme, 1862) If $p \\ge 5$, then the congruence holds modulo $p^3$: $\\binom{2p - 1}{p - 1} \\equiv 1 \\pmod{p^3}$ and $\\binom{2p}{p} \\equiv 2 \\pmod{p^3}$. Equivalently, for every prime $p \\ge 5$, $p^2$ divides the numerator of the harmonic sum $H_{p-1} = \\sum_{k=1}^{p-1} \\frac{1}{k}$ (written in lowest terms).',
    keyIdea:
      'For Babbage (mod $p^2$), Vandermonde’s identity $\\binom{2p}{p} = 2 + \\sum_{k=1}^{p-1} \\binom{p}{k}^2$ kills every interior square via $p \\mid \\binom{p}{k}$; for Wolstenholme (mod $p^3$), work in $\\mathbb{Z}_{(p)}$ to prove $H_{p-1} \\equiv 0 \\pmod{p^2}$ and expand $\\prod_{k=1}^{p-1}(1 + p/k) \\pmod{p^3}$.',
    steps: [
      {
        label: '1. Babbage (mod p²) via Vandermonde’s Identity',
        math: [
          '\\binom{2p}{p} = \\sum_{k=0}^{p} \\binom{p}{k}\\binom{p}{p - k} = 2 + \\sum_{k=1}^{p-1} \\binom{p}{k}^2 \\equiv 2 \\pmod{p^2}',
          '\\binom{2p}{p} = 2\\binom{2p - 1}{p - 1} \\xrightarrow{\\gcd(2, p^2) = 1} \\binom{2p - 1}{p - 1} \\equiv 1 \\pmod{p^2}',
        ],
        note: 'By Lemma 5.11(1), $p \\mid \\binom{p}{k}$ for $1 \\le k \\le p - 1$, so $p^2 \\mid \\binom{p}{k}^2$ kills every interior term for every prime $p \\ge 3$.',
        tag: 'babbage',
        chips: [{ text: '$\\binom{2p}{p} \\equiv 2 \\pmod{p^2}$', tone: 'blue', tag: 'babbage' }],
      },
      {
        label: '2. Wolstenholme Harmonic Lock H(p − 1) ≡ 0 (mod p²) [*]',
        math: [
          '2H_{p-1} = \\sum_{k=1}^{p-1} \\left(\\frac{1}{k} + \\frac{1}{p - k}\\right) = \\sum_{k=1}^{p-1} \\frac{p}{k(p - k)} \\equiv -p\\sum_{k=1}^{p-1} \\frac{1}{k^2} \\pmod{p^2}',
          '\\sum_{k=1}^{p-1} \\frac{1}{k^2} \\equiv \\sum_{k=1}^{p-1} k^2 = \\frac{(p - 1)p(2p - 1)}{6} \\equiv 0 \\pmod{p} \\quad (p \\ge 5)',
        ],
        note: 'Working in the modular localization $\\mathbb{Z}_{(p)}$ (Lemma 4.12(3)), $k \\mapsto k^{-1}$ permutes $(\\mathbb{Z}/p\\mathbb{Z})^\\times$ and $p \\ge 5$ makes $6$ invertible mod $p$. Cancelling $2$ gives $H_{p-1} \\equiv 0 \\pmod{p^2}$.',
        isKeyManipulation: true,
        tag: 'harm',
        chips: [{ text: '$H_{p-1} \\equiv 0 \\pmod{p^2}$', tone: 'gold', tag: 'harm' }],
      },
      {
        label: '3. Symmetric-Polynomial Expansion Modulo p³',
        math: [
          '\\binom{2p - 1}{p - 1} = \\prod_{k=1}^{p-1} \\left(1 + \\frac{p}{k}\\right) \\equiv 1 + p H_{p-1} + p^2 \\sum_{1 \\le i < j \\le p - 1} \\frac{1}{ij} \\pmod{p^3}',
          '2\\sum_{1 \\le i < j \\le p - 1} \\frac{1}{ij} = H_{p-1}^2 - \\sum_{k=1}^{p-1} \\frac{1}{k^2} \\equiv 0^2 - 0 = 0 \\pmod{p}',
        ],
        note: 'Both $p H_{p-1}$ and the $p^2$ elementary symmetric sum vanish modulo $p^3$, giving $\\binom{2p - 1}{p - 1} \\equiv 1 \\pmod{p^3}$ and $\\binom{2p}{p} \\equiv 2 \\pmod{p^3}$ (note $p = 3$ is genuinely excluded: $\\binom{5}{2} = 10 \\not\\equiv 1 \\pmod{27}$).',
        tag: 'wolst',
        chips: [{ text: '$\\binom{2p - 1}{p - 1} \\equiv 1 \\pmod{p^3}$', tone: 'green', tag: 'wolst' }],
      },
    ],
    takeaway:
      'Know Babbage ($\\bmod p^2$ for $p \\ge 3$) and Wolstenholme ($\\bmod p^3$ and $p^2 \\mid \\operatorname{num}(H_{p-1})$ for $p \\ge 5$) cold for lifting problems: notice why $p \\ge 5$ enters via $\\gcd(6, p) = 1$ in $\\sum k^2 = \\frac{(p-1)p(2p-1)}{6}$.',
    relations: [
      { kind: 'requires', target: '4/lem-4.12' },
      { kind: 'requires', target: '5/lem-5.11' },
    ],
  },
  {
    id: 'thm-5.13',
    chapter: 5,
    badge: 'Thm 5.13',
    title: "Lucas's Theorem (1878)",
    kind: 'Thm',
    stage: 'Thm',
    mode: 'live',
    liveModuleId: 'lucas-sierpinski',
    priority: 'essential',
    page: 183,
    bookFigure: 'Fig 5.3 · Pascal’s Triangle Modulo 2 (Sierpiński Gasket, 0 ≤ n ≤ 15)',
    statement:
      'Let $p$ be a prime and let $n, m \\ge 0$ be non-negative integers with base-$p$ expansions $n = \\sum_{i=0}^{r} n_i p^i$ and $m = \\sum_{i=0}^{r} m_i p^i$ ($0 \\le n_i, m_i \\le p - 1$ for every $0 \\le i \\le r$). Then $\\binom{n}{m} \\equiv \\prod_{i=0}^{r} \\binom{n_i}{m_i} \\pmod{p}$, with the standard convention $\\binom{a}{b} = 0$ whenever $a < b$.',
    keyIdea:
      'Prove $(1 + X)^{p^i} \\equiv 1 + X^{p^i} \\pmod{p}$ by induction, factor $(1 + X)^n \\equiv \\prod_{i=0}^{r} (1 + X^{p^i})^{n_i} \\pmod{p}$, and extract the unique base-$p$ coefficient of $X^m$ via Theorem 3.1.',
    whyItWorks:
      'Mod $p$, the "freshman\'s dream" $(1 + X)^{p^i} \\equiv 1 + X^{p^i}$ decouples the base-$p$ digits of $n$ into completely independent mini-binomials; so $\\binom{n}{m} \\bmod p$ just multiplies the tiny digit-by-digit choices $\\binom{n_i}{m_i}$!',
    steps: [
      {
        label: '1. Iterated Freshman’s Dream in ℤ[X]',
        math: [
          '(1 + X)^{p^i} \\equiv 1 + X^{p^i} \\pmod{p}',
          '\\bigl((1 + X^{p^i}) + p\\,g(X)\\bigr)^p \\equiv 1 + X^{p^{i+1}} \\pmod{p}',
        ],
        note: 'Base case $i = 0$ is trivial. Raising $(1 + X)^{p^i} = 1 + X^{p^i} + p\\,g(X)$ to the $p$-th power via Lemma 5.11(1) kills all interior binomial terms modulo $p$.',
        tag: 'odd',
        chips: [{ text: '$(1 + X)^{p^i} \\equiv 1 + X^{p^i}$', tone: 'blue', tag: 'odd' }],
      },
      {
        label: '2. Factor (1 + X)^n by Base-p Digits',
        math: [
          '\\sum_{m=0}^{n} \\binom{n}{m} X^m = \\prod_{i=0}^{r} \\bigl((1 + X)^{p^i}\\bigr)^{n_i}',
          '\\equiv \\prod_{i=0}^{r} \\left(\\sum_{j_i = 0}^{n_i} \\binom{n_i}{j_i} X^{j_i p^i}\\right) \\pmod{p}',
        ],
        note: 'Substitute Step 1 into each digit block $(1 + X)^{n_i p^i} \\equiv (1 + X^{p^i})^{n_i} \\pmod{p}$ and expand each small factor by the binomial theorem, decoupling $(1+X)^n$ across independent base-$p$ digits.',
        isKeyManipulation: true,
        tag: 'solid',
        chips: [{ text: '$\\prod_i (1 + X^{p^i})^{n_i}$', tone: 'gold', tag: 'solid' }],
      },
      {
        label: '3. Match Coefficient via Base-p Uniqueness',
        math: [
          '\\sum_{i=0}^{r} j_i p^i = m \\iff j_i = m_i \\; (\\forall\\, i)',
          '\\binom{n}{m} \\equiv \\prod_{i=0}^{r} \\binom{n_i}{m_i} \\pmod{p}',
        ],
        note: 'By uniqueness of base-$p$ expansion (Theorem 3.1), $X^m$ arises from the unique digit choice $j_i = m_i$. If any base-$p$ digit has $m_i > n_i$, the factor $\\binom{n_i}{m_i} = 0$ kills the whole product mod $p$.',
        tag: 'row',
        chips: [
          { text: '$\\binom{n}{m} \\equiv \\prod \\binom{n_i}{m_i}$', tone: 'green', tag: 'row' },
          { text: 'Any $m_i > n_i \\implies 0$', tone: 'red', tag: 'row' },
        ],
      },
      {
        label: '4. Modulo 2 Sierpiński Parity & Row Count 2^(s₂(n))',
        math: [
          '\\binom{n}{k} \\text{ odd} \\iff \\forall\\, i,\\; k_i \\le n_i \\quad (\\text{bit mask } k \\subseteq n)',
          '\\#\\{0 \\le k \\le n : \\binom{n}{k} \\text{ odd}\\} = 2^{s_2(n)} \\qquad (\\text{all odd iff } n = 2^r - 1)',
        ],
        note: 'At $p = 2$, $\\binom{n_i}{k_i} \\bmod 2$ survives iff $k_i \\le n_i$ at every bit! Every $1$-bit of $n$ gives $2$ choices for $k_i \\in \\{0, 1\\}$ and $0$-bits force $k_i = 0$, giving $2^{s_2(n)}$ odd cells in row $n$ and the fractal Sierpiński gasket!',
        isKeyManipulation: true,
        tag: 'solid',
        chips: [{ text: '$2^{s_2(n)}$ odd entries in row $n$', tone: 'violet', tag: 'row' }],
      },
    ],
    takeaway:
      'Lucas’s Theorem reduces huge binomial coefficients modulo $p$ to tiny base-$p$ digit products; a single digit mismatch $m_i > n_i$ kills $\\binom{n}{m} \\bmod p$ immediately, and for $p = 2$ solid-odd Pascal rows occur exclusively at $n = 2^r - 1$.',
    pitfall:
      'Always pad the shorter base-$p$ expansion with leading zeros up to the highest power of $p$ in $\\max(n, m)$ so no $m_i > n_i = 0$ mismatch is missed.',
    relations: [
      { kind: 'requires', target: '3/thm-3.1' },
      { kind: 'requires', target: '5/lem-5.11' },
      { kind: 'motivates', target: '8/thm-8.6' },
    ],
  },
  {
    id: 'lem-5.14',
    chapter: 5,
    badge: 'Lem 5.14',
    title: 'Polynomial Splitting & Power Sums over Fp',
    kind: 'Lem',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'essential',
    page: 185,
    statement:
      'Let $p$ be a prime. Over $\\mathbb{Z}$ (equivalently in $\\mathbb{F}_p[X]$), $X^p - X \\equiv \\prod_{a=0}^{p-1} (X - a) \\pmod{p}$ and $X^{p-1} - 1 \\equiv \\prod_{a=1}^{p-1} (X - a) \\pmod{p}$. Consequently, for every integer $k \\ge 1$, $\\sum_{a=1}^{p-1} a^k \\equiv -1 \\pmod{p}$ if $(p - 1) \\mid k$, and $\\sum_{a=1}^{p-1} a^k \\equiv 0 \\pmod{p}$ if $(p - 1) \\nmid k$.',
    keyIdea:
      'A nonzero polynomial of degree $d$ in $\\mathbb{F}_p[X]$ has at most $d$ roots: thus $F(X) = (X^{p-1} - 1) - \\prod_{a=1}^{p-1}(X - a)$ (degree $\\le p - 2$, $p - 1$ roots) vanishes identically; for power sums $S_k$ with $(p - 1) \\nmid k$, scale by $c \\in \\mathbb{F}_p^\\times$ with $c^k \\not\\equiv 1 \\pmod{p}$ to force $(c^k - 1)S_k \\equiv 0 \\pmod{p}$.',
    steps: [
      {
        label: '1. Root Bound in Fp[X] (Lagrange’s Polynomial Principle)',
        math: ['p \\nmid \\operatorname{lc}(f),\\; f(r) \\equiv 0 \\pmod{p} \\implies f(X) \\equiv (X - r)q(X) \\pmod{p}, \\qquad \\deg(f \\bmod p) = d \\implies \\#\\text{roots} \\le d'],
        note: 'By induction on the number of roots $m$, polynomial division by $X - r$ drops the degree by $1$ while each other root $r\' \\not\\equiv r \\pmod{p}$ must be a root of $q(X)$ since $\\mathbb{F}_p$ is a field.',
        tag: 'roots',
        chips: [{ text: 'Degree $d \\implies \\le d$ roots', tone: 'blue', tag: 'roots' }],
      },
      {
        label: '2. Split X^(p−1) − 1 and X^p − X Identically Modulo p [*]',
        math: [
          'F(X) = (X^{p-1} - 1) - \\prod_{a=1}^{p-1}(X - a), \\qquad \\deg F \\le p - 2',
          'F(1) \\equiv \\dots \\equiv F(p - 1) \\equiv 0 \\pmod{p} \\implies F(X) \\equiv 0 \\pmod{p}',
        ],
        note: 'Both terms are monic of degree $p - 1$, so $\\deg F \\le p - 2$, yet Theorem 5.1(a) gives $p - 1$ roots. Hence $X^{p-1} - 1 \\equiv \\prod_{a=1}^{p-1}(X - a) \\pmod{p}$, and multiplying by $X$ gives $X^p - X$ (comparing constant terms also re-proves Wilson’s Theorem!).',
        isKeyManipulation: true,
        tag: 'split',
        chips: [
          { text: '$X^{p-1} - 1 \\equiv \\prod (X - a)$', tone: 'gold', tag: 'split' },
        ],
      },
      {
        label: '3. Power Sums Sₖ = ∑ a^k via Scaling Trick',
        math: [
          'S_k := \\sum_{a=1}^{p-1} a^k: \\qquad (p - 1) \\mid k \\implies S_k \\equiv \\sum_{a=1}^{p-1} 1 = p - 1 \\equiv -1 \\pmod{p}',
          '(p - 1) \\nmid k \\implies \\exists\\, c:\\; c^k \\not\\equiv 1 \\pmod{p} \\implies (c^k - 1)S_k \\equiv 0 \\pmod{p} \\implies S_k \\equiv 0 \\pmod{p}',
        ],
        note: 'When $(p - 1) \\nmid k$, write $k = q(p - 1) + r$ ($1 \\le r \\le p - 2$). Since $X^r - 1$ has at most $r < p - 1$ roots in $\\mathbb{F}_p^\\times$, choose $c$ with $c^k \\equiv c^r \\not\\equiv 1 \\pmod{p}$; permuting $\\mathbb{F}_p^\\times$ by $c$ (Lemma 4.9(2)) gives $c^k S_k \\equiv S_k \\pmod{p}$, forcing $S_k \\equiv 0 \\pmod{p}$.',
        tag: 'powsum',
        chips: [
          { text: '$(p - 1) \\mid k \\implies -1$', tone: 'violet', tag: 'powsum' },
          { text: '$(p - 1) \\nmid k \\implies 0$', tone: 'green', tag: 'powsum' },
        ],
      },
    ],
    takeaway:
      'The power-sum dichotomy $\\sum_{a=1}^{p-1} a^k \\equiv -1$ if $(p - 1) \\mid k$ and $0$ otherwise is an instant Olympiad weapon; proved completely without primitive roots by combining the $\\mathbb{F}_p[X]$ root bound with the scaling bijection $a \\mapsto ca$.',
    relations: [
      { kind: 'requires', target: '4/lem-4.9' },
      { kind: 'requires', target: '5/thm-5.1' },
      { kind: 'generalizes', target: '5/thm-5.4' },
    ],
  },
  {
    id: 'lem-5.15',
    chapter: 5,
    badge: 'Lem 5.15',
    title: 'Universal Non-Coprime Exponent Reduction',
    kind: 'Lem',
    stage: 'Thm',
    mode: 'live',
    liveModuleId: 'euler-lasso',
    priority: 'essential',
    page: 186,
    bookFigure: 'Fig 5.4 · Non-Coprime Euler Stabilization Lasso (6^k mod 100)',
    statement:
      'Let $n \\ge 1$ and $a \\in \\mathbb{Z}$ be arbitrary integers (not necessarily satisfying $\\gcd(a, n) = 1$). Then for every prime power $p^e \\parallel n$ ($e \\ge 1$), $\\varphi(n) \\ge \\varphi(p^e) \\ge e$. Consequently, for all integers $k \\ge \\varphi(n)$, $a^k \\equiv a^{\\varphi(n) + (k \\bmod \\varphi(n))} \\pmod{n}$, where $k \\bmod \\varphi(n) \\in \\{0, 1, \\dots, \\varphi(n) - 1\\}$ denotes the least non-negative remainder of $k$ modulo $\\varphi(n)$.',
    keyIdea:
      'Split $n$ into prime powers $p^e \\parallel n$ via CRT: if $p \\nmid a$, Euler’s Theorem reduces $k$ mod $\\varphi(n)$; if $p \\mid a$, the bound $\\varphi(n) \\ge \\varphi(p^e) \\ge e$ locks both $a^k$ and $a^{\\varphi(n) + r}$ to $0 \\pmod{p^e}$.',
    steps: [
      {
        label: '1. Preperiod Tail From Prime Powers pᵉ ∥ n',
        math: ['n = \\prod p^e, \\qquad \\gcd(a, n) > 1 \\implies a^0, a^1, \\dots \\text{ enters loop once } p^e \\mid a^k'],
        note: 'Unlike coprime bases where $a^0 = 1$ immediately sits inside the multiplicative cycle, primes dividing $\\gcd(a, n)$ create a short transient preperiod tail before $a^k$ zeros out modulo those $p^e \\parallel n$.',
        tag: 'tail',
        chips: [{ text: '$\\gcd(a, n) > 1$', tone: 'red', tag: 'tail' }],
      },
      {
        label: '2. Pure Periodic Cycle After Entering Lasso Loop',
        math: [
          'p \\nmid a: \\quad a^{\\varphi(n)} \\equiv 1 \\pmod{p^e} \\implies \\text{period } L \\mid \\varphi(n)',
          'p \\mid a: \\quad k \\ge e \\implies a^k \\equiv 0 \\pmod{p^e}',
        ],
        note: 'Write $k = q\\varphi(n) + r$ ($r = k \\bmod \\varphi(n)$). Once the exponent passes the stabilizing height $e$ of every shared prime $p \\mid \\gcd(a, n)$, the sequence locks onto a pure period dividing $\\varphi(n)$!',
        isKeyManipulation: true,
        tag: 'cycle',
        chips: [
          { text: 'Period $L \\mid \\varphi(n)$', tone: 'blue', tag: 'cycle' },
        ],
      },
      {
        label: '3. Prove Universal Threshold φ(n) ≥ φ(pᵉ) ≥ e',
        math: ['2^{e-1} \\ge e \\; (e \\ge 1) \\implies \\varphi(p^e) = p^{e-1}(p - 1) \\ge 2^{e-1} \\cdot 1 \\ge e'],
        note: 'Verify $e = 1, 2$ directly and induct ($2^e = 2 \\cdot 2^{e-1} \\ge 2e \\ge e + 1$). By multiplicativity (Theorem 5.8), $\\varphi(n) = \\varphi(p^e)\\varphi(n/p^e) \\ge \\varphi(p^e) \\ge e$, guaranteeing any $k \\ge \\varphi(n)$ clears the tail.',
        tag: 'thresh',
        chips: [{ text: '$\\varphi(n) \\ge \\varphi(p^e) \\ge e$', tone: 'green', tag: 'thresh' }],
      },
      {
        label: '4. Combine by CRT into the Universal Formula',
        math: ['a^k \\equiv a^{\\varphi(n) + (k \\bmod \\varphi(n))} \\pmod{n} \\qquad (\\forall\\, k \\ge \\varphi(n))'],
        note: 'Theorem 4.7 glues all prime-power congruences together modulo $n$ (so adding $+\\varphi(n)$ skips the preperiod tail completely: e.g., $6^{2025} \\equiv 6^{40 + 25} = 6^{65} \\equiv 76 \\pmod{100}$).',
        tag: 'eval',
        chips: [{ text: '$a^k \\equiv a^{\\varphi(n) + (k \\bmod \\varphi(n))}$', tone: 'green', tag: 'eval' }],
      },
    ],
    takeaway:
      'Whenever $\\gcd(a, n) > 1$ and $k \\ge \\varphi(n)$, NEVER drop $k$ to $k \\bmod \\varphi(n)$ (which might fall into the preperiod tail $k < e$!): adding $+\\varphi(n)$ guarantees you land safely inside the periodic lasso.',
    relations: [
      { kind: 'requires', target: '4/thm-4.7' },
      { kind: 'requires', target: '5/thm-5.10' },
      { kind: 'requires', target: '5/thm-5.8' },
    ],
  },
  {
    id: 'lem-5.16',
    chapter: 5,
    badge: 'Lem 5.16',
    title: "Gauss's Generalization of Wilson's Theorem",
    kind: 'Lem',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'low-prob',
    page: 187,
    statement:
      'For any integer $n \\ge 2$, let $P_n := \\prod_{\\substack{1 \\le a \\le n \\\\ \\gcd(a, n) = 1}} a$ denote the product of all positive integers at most $n$ that are relatively prime to $n$. Then $P_n \\equiv -1 \\pmod{n}$ if $n \\in \\{2, 4, p^k, 2p^k\\}$ for an odd prime $p$ and $k \\ge 1$, and $P_n \\equiv +1 \\pmod{n}$ otherwise.',
    keyIdea:
      'Inverse pairing collapses $P_n$ to the product of the 2-torsion subgroup $S_n = \\{x \\in (\\mathbb{Z}/n\\mathbb{Z})^\\times : x^2 \\equiv 1 \\pmod{n}\\}$; CRT splits $S_n \\cong \\prod S_{q_i^{e_i}}$, yielding $-1$ iff $|S_n| = 2$ (or $n = 2$) and $+1$ whenever $|S_n| \\ge 4$.',
    steps: [
      {
        label: '1. Reduce Product to the 2-Torsion Subgroup Sₙ',
        math: ['S_n = \\{x \\in (\\mathbb{Z}/n\\mathbb{Z})^\\times : x^2 \\equiv 1 \\pmod{n}\\}, \\qquad P_n \\equiv \\prod_{x \\in S_n} x \\pmod{n}'],
        note: 'Every element $x \\in (\\mathbb{Z}/n\\mathbb{Z})^\\times$ with $x \\not\\equiv x^{-1}$ cancels with its distinct inverse, leaving only the self-inverse roots of $x^2 \\equiv 1 \\pmod{n}$.',
        tag: 'torsion',
        chips: [{ text: '$P_n \\equiv \\prod_{x \\in S_n} x$', tone: 'blue', tag: 'torsion' }],
      },
      {
        label: '2. Classify Prime Powers: Odd p^k vs. Powers of 2 [*]',
        math: [
          'p \\text{ odd}: \\quad S_{p^k} = \\{1, -1\\} \\implies P_{p^k} \\equiv -1 \\pmod{p^k}',
          '2^k \\; (k \\ge 3): \\quad S_{2^k} = \\{\\pm 1,\\; 2^{k-1} \\pm 1\\} \\implies P_{2^k} = -(2^{2k-2} - 1) \\equiv +1 \\pmod{2^k}',
        ],
        note: 'For odd $p$, $\\gcd(x - 1, x + 1) \\mid 2$ forces $p^k \\mid (x - 1)$ or $p^k \\mid (x + 1)$. For $q = 2$: $P_2 = 1 \\equiv -1 \\pmod{2}$ and $P_4 = 3 \\equiv -1 \\pmod{4}$; for $k \\ge 3$, $x$ odd gives $\\gcd(x - 1, x + 1) = 2$, forcing $2^{k-1} \\mid (x \\pm 1)$ and yielding the $4$ distinct roots $\\{\\pm 1, 2^{k-1} \\pm 1\\}$ whose product is $-(2^{2k-2} - 1) \\equiv +1 \\pmod{2^k}$ since $2k - 2 \\ge k$.',
        isKeyManipulation: true,
        tag: 'ppow',
        chips: [
          { text: '$S_{p^k} = \\{\\pm 1\\}$', tone: 'gold', tag: 'ppow' },
          { text: '$P_{2^k} \\equiv +1 \\; (k \\ge 3)$', tone: 'red', tag: 'ppow' },
        ],
      },
      {
        label: '3. Glue Across Prime Powers via CRT',
        math: [
          'n = 2p^k: \\quad S_{2p^k} \\cong S_2 \\times S_{p^k} = \\{\\pm 1\\} \\implies P_{2p^k} \\equiv -1 \\pmod{2p^k}',
          '\\text{otherwise}: \\quad P_n \\equiv \\left(P_{q_i^{e_i}}\\right)^{|S_{n/q_i^{e_i}}|} \\equiv (\\pm 1)^{\\text{even}} = +1 \\pmod{q_i^{e_i}}',
        ],
        note: 'Whenever $n \\notin \\{2, 4, p^k, 2p^k\\}$, either $n = 2^k$ ($k \\ge 3$) or $n$ has at least two prime-power factors $q_i^{e_i} \\ge 3$, so every complementary 2-torsion group $S_{n/q_i^{e_i}}$ has even cardinality (a power of $2$, at least $2$), forcing $P_n \\equiv +1 \\pmod{q_i^{e_i}}$ for every $i$ and hence modulo $n$ by Theorem 4.7.',
        tag: 'crt',
        chips: [
          { text: '$n \\in \\{2, 4, p^k, 2p^k\\} \\iff -1$', tone: 'green', tag: 'crt' },
        ],
      },
    ],
    takeaway:
      'Memorize the exact Gauss–Wilson classification: $P_n \\equiv -1 \\pmod{n}$ iff $n \\in \\{2, 4, p^k, 2p^k\\}$ ($p$ odd prime); precisely the exact moduli that admit primitive roots in Chapter 9!',
    relations: [
      { kind: 'requires', target: '4/thm-4.7' },
      { kind: 'motivates', target: '5/thm-5.17' },
      { kind: 'generalizes', target: '4/l3.4' },
      { kind: 'generalizes', target: '5/thm-5.4' },
    ],
  },
  {
    id: 'thm-5.17',
    chapter: 5,
    badge: 'Thm 5.17',
    title: 'Carmichael’s Reduced Totient Function λ(n) & Exact Exponent',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'essential',
    page: 187,
    source: 'Curriculum Pillar · Sharp Euler Exponent',
    statement:
      'Define Carmichael’s function $\\lambda(n)$ as the smallest positive integer $m$ such that $a^m \\equiv 1 \\pmod{n}$ for every integer $a$ with $\\gcd(a, n) = 1$. Then $\\lambda(1) = \\lambda(2) = 1$, $\\lambda(4) = 2$, $\\lambda(2^k) = 2^{k-2}$ for $k \\ge 3$, $\\lambda(p^k) = \\varphi(p^k) = p^{k-1}(p - 1)$ for every odd prime $p$, and for $n = \\prod_{i=1}^r p_i^{e_i}$: $\\lambda(n) = \\operatorname{lcm}\\!\\bigl(\\lambda(p_1^{e_1}), \\dots, \\lambda(p_r^{e_r})\\bigr)$. Moreover, $\\lambda(n) \\mid \\varphi(n)$ always, with $\\lambda(n) = \\varphi(n)$ iff $n \\in \\{1, 2, 4, p^k, 2p^k\\}$.',
    keyIdea:
      'Euler’s $\\varphi(n)$ multiplies the prime-power orders, whereas CRT glues simultaneous congruences $a^m \\equiv 1 \\pmod{p_i^{e_i}}$ via their least common multiple $\\operatorname{lcm}$; sharpening Euler’s exponent whenever prime-power periods overlap or $8 \\mid n$!',
    steps: [
      {
        label: '1. Sharp Prime-Power Exponent: λ(2ᵏ) = 2ᵏ⁻² vs. λ(pᵏ) = φ(pᵏ)',
        math: [
          'a \\text{ odd}: \\quad a^2 \\equiv 1 \\pmod{8} \\xrightarrow{\\text{ind.}} a^{2^{k-2}} \\equiv 1 \\pmod{2^k} \\; (k \\ge 3), \\quad 5^{2^{k-3}} \\equiv 1 + 2^{k-1} \\not\\equiv 1 \\pmod{2^k}',
          'p \\text{ odd}: \\quad (\\mathbb{Z}/p^k\\mathbb{Z})^{\\times} \\text{ has an element of order } \\varphi(p^k) \\implies \\lambda(p^k) = p^{k-1}(p - 1)',
        ],
        note: 'Squaring $a^{2^{k-2}} = 1 + 2^k t$ gives $a^{2^{k-1}} = 1 + 2^{k+1}t + 2^{2k}t^2 \\equiv 1 \\pmod{2^{k+1}}$, while $5 = 1 + 4$ keeps exact $2$-adic gain $v_2(5^{2^j} - 1) = j + 2$ so $5$ has exact order $2^{k-2}$ mod $2^k$!',
        isKeyManipulation: true,
        tag: 'ppow-exp',
        chips: [
          { text: '$\\lambda(2^k) = 2^{k-2}$ ($k \\ge 3$)', tone: 'gold', tag: 'ppow-exp' },
          { text: '$\\lambda(p^k) = \\varphi(p^k)$', tone: 'blue', tag: 'ppow-exp' },
        ],
      },
      {
        label: '2. Glue Across Prime Powers by CRT Using lcm',
        math: [
          '\\bigl(\\forall a \\text{ with } \\gcd(a, n) = 1,\\; a^m \\equiv 1 \\pmod{n}\\bigr) \\iff \\bigl(\\forall i,\\; \\forall a_i \\text{ coprime to } p_i^{e_i},\\; a_i^m \\equiv 1 \\pmod{p_i^{e_i}}\\bigr) \\iff \\bigl(\\forall i,\\; \\lambda(p_i^{e_i}) \\mid m\\bigr) \\iff \\operatorname{lcm}_i \\lambda(p_i^{e_i}) \\mid m',
        ],
        note: 'The forward direction holds for ALL coprime $a$ once we pick, for each $i$, an element $g_i$ of exact order $\\lambda(p_i^{e_i})$ modulo $p_i^{e_i}$ and combine them via CRT (Theorem 4.7) into a single $g \\pmod{n}$ whose exact order is $\\operatorname{lcm}_i \\lambda(p_i^{e_i})$!',
        isKeyManipulation: true,
        tag: 'crt-lcm',
        chips: [{ text: '$\\lambda(n) = \\operatorname{lcm}_i \\lambda(p_i^{e_i})$', tone: 'green', tag: 'crt-lcm' }],
      },
      {
        label: '3. Compare λ(n) with φ(n) on Concrete Moduli',
        math: [
          'n = 24 = 2^3 \\cdot 3: \\quad \\varphi(24) = 8, \\quad \\lambda(24) = \\operatorname{lcm}(2, 2) = 2 \\implies a^2 \\equiv 1 \\pmod{24}',
          'n = 1000 = 2^3 \\cdot 5^3: \\quad \\varphi(1000) = 400, \\quad \\lambda(1000) = \\operatorname{lcm}(2, 100) = 100 \\implies a^{100} \\equiv 1 \\pmod{1000}',
        ],
        note: 'Notice how $\\lambda(n)$ slashes exponent work in last-digit Olympiad problems: modulo $1000$, $a^{100} \\equiv 1$ already holds for every $\\gcd(a, 10) = 1$, four times tighter than Euler’s $a^{400} \\equiv 1$!',
        tag: 'examples',
        chips: [{ text: '$\\lambda(1000) = 100 \\ll 400 = \\varphi(1000)$', tone: 'violet', tag: 'examples' }],
      },
      {
        label: '4. Equality Criterion & Carmichael Numbers (Korselt)',
        math: [
          '\\lambda(n) = \\varphi(n) \\iff n \\in \\{1, 2, 4, p^k, 2p^k\\} \\quad (\\text{since } 2 \\mid \\lambda(p_i^{e_i}) \\text{ for all } p_i^{e_i} \\ge 3)',
          'n = 561 = 3 \\cdot 11 \\cdot 17: \\quad \\lambda(561) = \\operatorname{lcm}(2, 10, 16) = 80 \\mid 560 = n - 1 \\implies a^{560} \\equiv 1 \\pmod{561}',
        ],
        note: 'A composite integer $n$ is a Carmichael number (satisfying $a^{n-1} \\equiv 1 \\pmod{n}$ for every $\\gcd(a, n) = 1$) iff $\\lambda(n) \\mid (n - 1)$, which by Korselt’s criterion holds iff $n$ is squarefree and $(p - 1) \\mid (n - 1)$ for every prime $p \\mid n$!',
        tag: 'carmichael',
        chips: [{ text: '$561$: $\\lambda(561) = 80 \\mid 560$', tone: 'gold', tag: 'carmichael' }],
      },
    ],
    takeaway:
      'Whenever you need the sharpest universal period of $a^k \\bmod n$ (for $\\gcd(a, n) = 1$), replace Euler’s $\\varphi(n)$ with Carmichael’s $\\lambda(n) = \\operatorname{lcm}_i \\lambda(p_i^{e_i})$; it is ALWAYS attained by an actual residue modulo $n$!',
    pitfall:
      'Never assume $\\lambda(mn) = \\lambda(m)\\lambda(n)$ for coprime $m, n$: $\\lambda$ is lcm-multiplicative, NOT product-multiplicative (e.g., $\\lambda(3 \\cdot 5) = \\operatorname{lcm}(2, 4) = 4 \\neq 8 = \\lambda(3)\\lambda(5)$), and $\\lambda(2^k) = 2^{k-2}$, NOT $2^{k-1}$, for $k \\ge 3$!',
    relations: [
      { kind: 'requires', target: '4/thm-4.7' },
      { kind: 'requires', target: '5/thm-5.10' },
      { kind: 'commonlyConfusedWith', target: '5/lem-5.15' },
    ],
  },
  {
    id: 'thm-5.18',
    chapter: 5,
    badge: 'Thm 5.18',
    title: 'Infinitely Many Primes of the Form 4k + 1 (via N² + 1)',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'essential',
    source: 'Classic Euclid-Style Proof · After Thm 5.5',
    statement:
      'There are infinitely many prime numbers congruent to $1 \\pmod{4}$ (such as $5, 13, 17, 29, 37, 41, \\dots$).',
    keyIdea:
      'Unlike $4k + 3$ (which uses linear products $4P - 1$), you cannot force a $4k + 1$ prime divisor from $4P + 1$ because two $4k + 3$ primes multiply to $1 \\pmod{4}$! Instead, form the square plus one $M = (2p_1 p_2 \\cdots p_r)^2 + 1$: every odd prime divisor $q \\mid M$ satisfies $x^2 \\equiv -1 \\pmod{q}$, which by Theorem 5.5 forces $q \\equiv 1 \\pmod{4}$!',
    whyItWorks:
      'Squaring an even product and adding $1$ builds a number where $-1$ is a square modulo every prime factor $q$. Since $-1$ is ONLY a square modulo $1 \\pmod{4}$ primes, EVERY prime factor of $(2P)^2 + 1$ is automatically guaranteed to be $1 \\pmod{4}$ and brand new!',
    steps: [
      {
        label: '1. Assume Only Finitely Many 4k + 1 Primes Exist',
        math: [
          '\\text{Suppose } p_1, p_2, \\dots, p_r \\text{ are ALL primes } \\equiv 1 \\pmod{4}, \\qquad M := (2 p_1 p_2 \\cdots p_r)^2 + 1',
        ],
        note: 'Notice why we put the factor $2$ inside the square: $2 p_1 \\cdots p_r$ is even, so its square is divisible by $4$ and $M \\equiv 1 \\pmod{4}$ is strictly odd and greater than $1$.',
        tag: 'p41-setup',
        chips: [{ text: '$M = (2P)^2 + 1$ is odd', tone: 'blue', tag: 'p41-setup' }],
      },
      {
        label: '2. Any Prime Divisor q of M Forces (−1) to Be a Square',
        math: [
          'q \\mid M \\implies (2P)^2 \\equiv -1 \\pmod{q} \\quad (q \\text{ odd since } M \\text{ is odd})',
        ],
        note: 'Pick any prime factor $q$ of $M > 1$. Because $M$ is odd, $q$ must be an odd prime, and $q \\mid (2P)^2 + 1$ turns straight into the congruence $x^2 \\equiv -1 \\pmod{q}$ with $x = 2P$.',
        isKeyManipulation: true,
        tag: 'p41-sq',
        chips: [{ text: '$(2P)^2 \\equiv -1 \\pmod{q}$', tone: 'gold', tag: 'p41-sq' }],
      },
      {
        label: '3. Apply Theorem 5.5 to Lock q ≡ 1 (mod 4) and Finish',
        math: [
          'x^2 \\equiv -1 \\pmod{q} \\xrightarrow{\\text{Thm 5.5}} q \\equiv 1 \\pmod{4}, \\qquad \\gcd(M, p_i) = 1 \\implies q \\notin \\{p_1, \\dots, p_r\\}',
        ],
        note: 'By Theorem 5.5 (from Fermat’s Little Theorem), an odd prime $q$ solving $x^2 \\equiv -1 \\pmod{q}$ MUST satisfy $q \\equiv 1 \\pmod{4}$. Yet $q$ cannot equal any $p_i$ (or else $p_i \\mid M - (2P)^2 = 1$), contradicting completeness of our finite list!',
        isKeyManipulation: true,
        tag: 'p41-fin',
        chips: [{ text: 'New prime $q \\equiv 1 \\pmod{4}$!', tone: 'green', tag: 'p41-fin' }],
      },
    ],
    takeaway:
      'Whenever you need infinitely many primes in a residue class where products do not obstruct (like $1 \\pmod{4}$ or $1 \\pmod{2^k}$), replace Euclid’s linear $P + 1$ with a polynomial $f(P)$ like $(2P)^2 + 1$ whose prime divisors are locked by quadratic residues or orders!',
    pitfall:
      'Trying to imitate the $4k + 3$ proof using $M = 4p_1 \\cdots p_r + 1$: for example $4(5) + 1 = 21 = 3 \\cdot 7$, whose prime factors are BOTH $3 \\pmod{4}$!',
    relations: [
      { kind: 'requires', target: '5/thm-5.1' },
      { kind: 'requires', target: '5/thm-5.5' },
    ],
  },
];
