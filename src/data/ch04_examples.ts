import type { ProofItemData } from './types';

export const CH04_EXAMPLE_L1_ITEMS: ProofItemData[] = [
  {
    id: 'we-4.16',
    chapter: 4,
    badge: 'WE 4.16',
    title: 'Burton: Generalized Non-Coprime CRT Reduction',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    source: 'Burton',
    priority: 'essential',
    page: 150,
    statement:
      'Solve the simultaneous system of congruences $x \\equiv 5 \\pmod{12}$, $x \\equiv 13 \\pmod{20}$, $x \\equiv 17 \\pmod{24}$.',
    keyIdea:
      'Factor the non-coprime moduli $12, 20, 24$ into prime powers, verify pairwise $\\gcd$ compatibility via Theorem 4.8, keep only the highest power of each prime ($8, 3, 5$), and reconstruct modulo $\\operatorname{lcm}(12, 20, 24) = 120$.',
    steps: [
      {
        label: '1. Split Every Congruence into Prime Powers',
        math: [
          'x \\equiv 5 \\pmod{12} \\iff x \\equiv 1 \\pmod{4} \\text{ and } x \\equiv 2 \\pmod{3}',
          'x \\equiv 13 \\pmod{20} \\iff x \\equiv 1 \\pmod{4} \\text{ and } x \\equiv 3 \\pmod{5}',
          'x \\equiv 17 \\pmod{24} \\iff x \\equiv 1 \\pmod{8} \\text{ and } x \\equiv 2 \\pmod{3}',
        ],
        note: 'Breaking composite moduli into coprime prime powers ($12 = 4\\cdot 3$, $20 = 4\\cdot 5$, $24 = 8\\cdot 3$) exposes hidden overlaps right away so we can check compatibility before combining!',
        tag: 'split',
        chips: [
          { text: '$12 = 2^2 \\cdot 3,\\; 20 = 2^2 \\cdot 5,\\; 24 = 2^3 \\cdot 3$', tone: 'blue', tag: 'split' },
        ],
      },
      {
        label: '2. Verify Pairwise Compatibility & Keep Maximal Powers',
        math: [
          'x \\equiv 1 \\pmod{8} \\implies x \\equiv 1 \\pmod{4}, \\qquad x \\equiv 2 \\pmod{3} \\text{ agrees}',
          '\\gcd(12, 20) = 4 \\mid 8, \\quad \\gcd(12, 24) = 12 \\mid 12, \\quad \\gcd(20, 24) = 4 \\mid 4',
        ],
        note: 'All shared primes agree, so discard the redundant $\\bmod 4$ and duplicate $\\bmod 3$ conditions, leaving $x \\equiv 1 \\pmod{8}$, $x \\equiv 2 \\pmod{3}$, $x \\equiv 3 \\pmod{5}$ modulo $L = 8 \\cdot 3 \\cdot 5 = 120$.',
        tag: 'compat',
        chips: [
          { text: '$L = \\operatorname{lcm}(12, 20, 24) = 120$', tone: 'gold', tag: 'compat' },
        ],
      },
      {
        label: '3. Solve the Reduced Coprime System Modulo 120 [*]',
        math: [
          'x \\equiv 17 \\pmod{24} \\implies x = 17 + 24t',
          '17 + 24t \\equiv 2 - t \\equiv 3 \\pmod{5} \\implies t \\equiv -1 \\equiv 4 \\pmod{5}',
          'x \\equiv 17 + 24 \\cdot 4 = 113 \\pmod{120}',
        ],
        note: 'The first two prime-power congruences are already bundled inside $x \\equiv 17 \\pmod{24}$. Check: $113 = 9 \\cdot 12 + 5 = 5 \\cdot 20 + 13 = 4 \\cdot 24 + 17$.',
        isKeyManipulation: true,
        tag: 'solve',
        chips: [
          { text: '$x \\equiv 113 \\pmod{120}$', tone: 'green', tag: 'solve' },
        ],
      },
    ],
    takeaway:
      'Never run standard CRT blindly on non-coprime moduli: split into prime powers first, check compatibility on shared primes, discard redundant smaller powers ($4$ under $8$), and solve modulo $L = \\operatorname{lcm}(m_1, \\dots, m_r)$.',
    relations: [
      { kind: 'requires', target: '4/thm-4.7' },
      { kind: 'requires', target: '4/thm-4.8' },
    ],
  },
  {
    id: 'we-4.17',
    chapter: 4,
    badge: 'WE 4.17',
    title: 'Burton: Two-Variable Linear System Modulo 16',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    source: 'Burton',
    priority: 'essential',
    page: 151,
    statement:
      'Solve the linear system of congruences $7x + 3y \\equiv 10 \\pmod{16}$, $2x + 5y \\equiv 9 \\pmod{16}$.',
    keyIdea:
      'Compute the determinant $\\Delta = 7 \\cdot 5 - 3 \\cdot 2 = 29 \\equiv 13 \\pmod{16}$, verify $\\gcd(13, 16) = 1$, invert $\\Delta^{-1} \\equiv 5 \\pmod{16}$, and apply Lemma 4.6.',
    steps: [
      {
        label: '1. Compute and Invert Determinant Δ',
        math: ['\\Delta = 7 \\cdot 5 - 3 \\cdot 2 = 29 \\equiv 13 \\pmod{16}, \\qquad 13 \\cdot 5 = 65 = 4 \\cdot 16 + 1 \\equiv 1 \\pmod{16}'],
        note: 'Because $\\gcd(13, 16) = 1$, Lemma 4.6 guarantees a unique solution modulo $16$ with $\\Delta^{-1} \\equiv 5 \\pmod{16}$.',
        isKeyManipulation: true,
        tag: 'det',
        chips: [
          { text: '$\\Delta \\equiv 13 \\pmod{16}$', tone: 'blue', tag: 'det' },
          { text: '$\\Delta^{-1} \\equiv 5 \\pmod{16}$', tone: 'gold', tag: 'det' },
        ],
      },
      {
        label: '2. Apply Modular Cramer’s Rule',
        math: [
          'x \\equiv 5(5 \\cdot 10 - 3 \\cdot 9) = 5 \\cdot 23 \\equiv 5 \\cdot 7 = 35 \\equiv 3 \\pmod{16}',
          'y \\equiv 5(7 \\cdot 9 - 2 \\cdot 10) = 5 \\cdot 43 \\equiv 5 \\cdot 11 = 55 \\equiv 7 \\pmod{16}',
        ],
        note: 'Substitute directly into $x \\equiv \\Delta^{-1}(dr - bs)$ and $y \\equiv \\Delta^{-1}(as - cr) \\pmod{16}$.',
        tag: 'cramer',
        chips: [{ text: '$(x, y) \\equiv (3, 7) \\pmod{16}$', tone: 'green', tag: 'cramer' }],
      },
      {
        label: '3. Verify in Both Congruences',
        math: ['7(3) + 3(7) = 42 \\equiv 10 \\pmod{16}, \\qquad 2(3) + 5(7) = 41 \\equiv 9 \\pmod{16}'],
        note: 'Both congruences hold identically, confirming the unique solution $(x, y) \\equiv (3, 7) \\pmod{16}$.',
        tag: 'verify',
        chips: [{ text: '$42 \\equiv 10,\\; 41 \\equiv 9 \\pmod{16}$', tone: 'violet', tag: 'verify' }],
      },
    ],
    takeaway:
      'Two-variable linear systems modulo $m$ obey exact Cramer’s rule whenever $\\gcd(\\Delta, m) = 1$ (Lemma 4.6); spot $\\Delta^{-1}$ quickly via small multiples ($13 \\cdot 5 = 65 \\equiv 1 \\pmod{16}$).',
    relations: [
      { kind: 'requires', target: '4/lem-4.6' },
      { kind: 'appliesTo', target: '4/l2.7' },
    ],
  },
  {
    id: 'we-4.18',
    chapter: 4,
    badge: 'WE 4.18',
    title: 'Titu 104: Sum of Two Complete Residue Systems',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    source: 'Titu 104',
    priority: 'essential',
    page: 152,
    statement:
      'Let $m \\ge 1$ be a positive integer. For which values of $m$ do there exist two complete residue systems $\\{a_1, \\dots, a_m\\}$ and $\\{b_1, \\dots, b_m\\}$ modulo $m$ such that $\\{a_1 + b_1, a_2 + b_2, \\dots, a_m + b_m\\}$ is also a complete residue system modulo $m$?',
    keyIdea:
      'Sum all $m$ elements modulo $m$: every CRS has sum $\\frac{m(m - 1)}{2} \\pmod{m}$, forcing $m \\mid \\frac{m(m - 1)}{2}$ ($m$ odd); conversely, when $m$ is odd, $a_i = b_i = i$ gives $2i$, a CRS by Lemma 4.9(2).',
    steps: [
      {
        label: '1. Global Sum Invariant of Any CRS',
        math: ['\\sum_{i=1}^{m} c_i \\equiv \\sum_{r=0}^{m-1} r = \\frac{m(m - 1)}{2} \\pmod{m}'],
        note: 'Regardless of ordering, summing all elements of a complete residue system modulo $m$ yields the same invariant residue.',
        tag: 'inv',
        chips: [{ text: '$\\sum c_i \\equiv \\frac{m(m-1)}{2} \\pmod{m}$', tone: 'blue', tag: 'inv' }],
      },
      {
        label: '2. Necessity: m Must Be Odd [*]',
        math: [
          '\\frac{m(m - 1)}{2} \\equiv \\sum_{i=1}^{m} (a_i + b_i) = \\sum_{i=1}^{m} a_i + \\sum_{i=1}^{m} b_i \\equiv \\frac{m(m - 1)}{2} + \\frac{m(m - 1)}{2} = m(m - 1) \\equiv 0 \\pmod{m}',
        ],
        note: 'Thus $m \\mid \\frac{m(m - 1)}{2}$, which holds iff $\\frac{m - 1}{2} \\in \\mathbb{Z}$, i.e., $m$ is odd.',
        isKeyManipulation: true,
        tag: 'odd',
        chips: [
          { text: '$m \\mid \\frac{m(m-1)}{2}$', tone: 'gold', tag: 'odd' },
          { text: '$m \\text{ odd}$', tone: 'red', tag: 'odd' },
        ],
      },
      {
        label: '3. Sufficiency: Explicit Construction for Odd m',
        math: ['m \\text{ odd} \\implies \\gcd(2, m) = 1; \\qquad a_i = b_i = i \\implies a_i + b_i = 2i \\; (1 \\le i \\le m)'],
        note: 'By Lemma 4.9(2) (Coprime Scaling Bijection), $\\{2i\\}$ is a CRS modulo $m$. Thus the valid values are all odd positive integers $m$.',
        tag: 'const',
        chips: [{ text: '$\\{2i\\} \\text{ is a CRS}$', tone: 'green', tag: 'const' }],
      },
    ],
    takeaway:
      'Whenever a problem asserts that a termwise sum of two CRSs is another CRS, immediately test the global invariant $\\sum c_i \\equiv \\frac{m(m-1)}{2} \\pmod{m}$; it separates even $m$ ($\\equiv m/2$) from odd $m$ ($\\equiv 0$) in two lines!',
    relations: [
      { kind: 'requires', target: '4/def-4.4' },
      { kind: 'requires', target: '4/lem-4.9' },
      { kind: 'motivates', target: '4/we-4.20' },
    ],
  },
  {
    id: 'we-4.19',
    chapter: 4,
    badge: 'WE 4.19',
    title: "MONT: Wolstenholme's Theorem via Modular Fractions",
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    source: 'MONT',
    priority: 'essential',
    page: 152,
    statement:
      'Prove that for every prime $p \\ge 5$, the numerator of the harmonic sum $H_{p-1} = 1 + \\frac{1}{2} + \\frac{1}{3} + \\dots + \\frac{1}{p - 1}$, written in lowest terms, is divisible by $p^2$.',
    keyIdea:
      'Pair $\\frac{1}{k} + \\frac{1}{p - k} = \\frac{p}{k(p - k)}$ to extract one factor of $p$, then reduce $\\sum_{k=1}^{(p-1)/2} \\frac{1}{k(p - k)} \\equiv -\\frac{1}{2} \\sum_{k=1}^{p-1} \\frac{1}{k^2} \\equiv 0 \\pmod{p}$ in $\\mathbb{Z}_{(p)}$ using the inverse bijection $k \\mapsto k^{-1}$ (Lemmas 4.10 and 4.12).',
    steps: [
      {
        label: '1. Pair Symmetric Terms to Factor Out p',
        math: ['H_{p-1} = \\sum_{k=1}^{(p-1)/2} \\left(\\frac{1}{k} + \\frac{1}{p - k}\\right) = p \\sum_{k=1}^{(p-1)/2} \\frac{1}{k(p - k)}'],
        note: 'Every denominator $k \\in \\{1, \\dots, p - 1\\}$ is coprime to $p$, so $H_{p-1} = pA \\in \\mathbb{Z}_{(p)}$ reduces mod $p^2$ via Lemma 4.12(3). Applying Theorem 4.3 to an integer representative $a \\equiv A \\pmod{p^2}$ (i.e., the numerator of $A$ times its denominator\'s inverse mod $p^2$), $pa \\equiv 0 \\pmod{p^2} \\iff a \\equiv 0 \\pmod{p}$, reducing the goal to $A = \\sum_{k=1}^{(p-1)/2} \\frac{1}{k(p-k)} \\equiv 0 \\pmod{p}$ in $\\mathbb{Z}_{(p)}$.',
        tag: 'pair',
        chips: [
          { text: '$\\frac{1}{k} + \\frac{1}{p-k} = \\frac{p}{k(p-k)}$', tone: 'blue', tag: 'pair' },
          { text: '$\\bmod p^2 \\to \\bmod p$', tone: 'gold', tag: 'pair' },
        ],
      },
      {
        label: '2. Symmetrize & Apply Inverse Bijection k ↦ k⁻¹ [*]',
        math: [
          '\\frac{1}{k(p - k)} \\equiv -\\frac{1}{k^2} \\pmod{p}, \\qquad 2 \\sum_{k=1}^{(p-1)/2} \\frac{1}{k^2} \\equiv \\sum_{k=1}^{p-1} \\frac{1}{k^2} \\pmod{p}',
          '\\sum_{k=1}^{p-1} \\frac{1}{k^2} \\equiv \\sum_{j=1}^{p-1} j^2 = \\frac{(p - 1)p(2p - 1)}{6} \\pmod{p}',
        ],
        note: 'Since $(p - k)^2 \\equiv k^2 \\pmod{p}$, pairing $k$ with $p - k$ shows $2\\sum_{k=1}^{(p-1)/2} k^{-2} \\equiv \\sum_{k=1}^{p-1} k^{-2} \\pmod{p}$; since $k \\mapsto k^{-1} \\bmod p$ is a bijection on $\\{1, \\dots, p - 1\\}$ (Lemma 4.10), summing $k^{-2}$ equals summing $j^2$ modulo $p$.',
        isKeyManipulation: true,
        tag: 'invbij',
        chips: [
          { text: '$\\sum k^{-2} \\equiv \\sum j^2 \\pmod{p}$', tone: 'violet', tag: 'invbij' },
          { text: '$\\frac{(p-1)p(2p-1)}{6}$', tone: 'green', tag: 'invbij' },
        ],
      },
      {
        label: '3. Use p ≥ 5 to Cancel 6 and Conclude p² | num(H(p-1))',
        math: ['p \\ge 5 \\implies \\gcd(6, p) = 1 \\implies 6 \\mid (p - 1)(2p - 1) \\implies \\sum_{k=1}^{p-1} \\frac{1}{k^2} \\equiv 0 \\pmod{p}'],
        note: 'Multiplying by $-2^{-1} \\pmod{p}$ gives $\\sum_{k=1}^{(p-1)/2} \\frac{1}{k(p-k)} \\equiv 0 \\pmod{p}$, forcing $H_{p-1} \\equiv 0 \\pmod{p^2}$ in $\\mathbb{Z}_{(p)}$, i.e., $p^2 \\mid \\operatorname{num}(H_{p-1})$.',
        tag: 'conclude',
        chips: [
          { text: '$\\gcd(6, p) = 1$', tone: 'gold', tag: 'conclude' },
          { text: '$p^2 \\mid \\operatorname{num}(H_{p-1})$', tone: 'green', tag: 'conclude' },
        ],
      },
    ],
    takeaway:
      'Wolstenholme’s proof shows modular fractions at full strength: (1) pair $k$ with $p - k$ to drop mod $p^2$ to mod $p$; (2) replace $\\sum k^{-2}$ by $\\sum j^2$ via the inverse bijection; (3) note why $p \\ge 5$ is required ($\\gcd(6, p) = 1$, failing at $p = 3$ where $H_2 = 3/2$).',
    relations: [
      { kind: 'requires', target: '4/lem-4.10' },
      { kind: 'requires', target: '4/lem-4.12' },
      { kind: 'requires', target: '4/thm-4.3' },
      { kind: 'motivates', target: '5/thm-5.12' },
    ],
  },
  {
    id: 'we-4.20',
    chapter: 4,
    badge: 'WE 4.20',
    title: 'Titu 104: Permutation Products Modulo an Odd Prime',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    source: 'Titu 104',
    priority: 'essential',
    page: 153,
    statement:
      'Let $p$ be an odd prime, and let $(a_1, \\dots, a_p)$ and $(b_1, \\dots, b_p)$ be two permutations of $\\{1, 2, \\dots, p\\}$. Prove that the products $a_1 b_1, a_2 b_2, \\dots, a_p b_p$ cannot form a complete residue system modulo $p$.',
    keyIdea:
      'Isolate the unique index with $p \\mid a_{i_0} b_{i_0}$ (forcing $a_{i_0} = b_{i_0} = p$), then compare the product of the $p - 1$ nonzero residues against Lemma 4.10: $((p - 1)!)^2 \\equiv +1 \\not\\equiv -1 \\pmod{p}$.',
    steps: [
      {
        label: '1. Isolate the Unique Zero Class Modulo p',
        math: ['\\{a_1 b_1, \\dots, a_p b_p\\} \\text{ CRS} \\implies \\exists!\\, i_0:\\; p \\mid a_{i_0} b_{i_0} \\implies a_{i_0} = b_{i_0} = p'],
        note: 'Because $p$ is prime and appears once in $(a_i)$ and once in $(b_i)$, if $p$ appeared at two distinct indices the alleged CRS would contain two multiples of $p$.',
        tag: 'zero',
        chips: [{ text: '$a_{i_0} = b_{i_0} = p$', tone: 'blue', tag: 'zero' }],
      },
      {
        label: '2. Product of Nonzero Residues via Wilson’s Theorem [*]',
        math: ['\\prod_{i \\ne i_0} (a_i b_i) = \\left(\\prod_{i \\ne i_0} a_i\\right)\\left(\\prod_{i \\ne i_0} b_i\\right) = \\bigl((p - 1)!\\bigr)^2 \\equiv (-1)^2 = 1 \\pmod{p}'],
        note: 'Removing $i_0$ leaves $\\{a_i : i \\ne i_0\\} = \\{b_i : i \\ne i_0\\} = \\{1, 2, \\dots, p - 1\\}$; Lemma 4.10 evaluates each product to $-1 \\pmod{p}$.',
        isKeyManipulation: true,
        tag: 'wilson',
        chips: [
          { text: '$((p-1)!)^2 \\equiv +1 \\pmod{p}$', tone: 'gold', tag: 'wilson' },
        ],
      },
      {
        label: '3. Contradiction Against RRS Product',
        math: ['\\prod_{i \\ne i_0} (a_i b_i) \\equiv (p - 1)! \\equiv -1 \\pmod{p} \\implies 1 \\equiv -1 \\pmod{p} \\implies p \\mid 2'],
        note: 'Multiplying all nonzero entries of BOTH products gives $(p - 1)! \\cdot (p - 1)! \\equiv (-1)^2 = 1$, yet if $\\{a_i b_i\\}$ were a CRS its nonzero product would be $-1 \\pmod p$; forcing $p \\mid 2$, impossible for any odd prime $p$!',
        tag: 'contra',
        chips: [
          { text: '$1 \\equiv -1 \\pmod{p} \\; (\\text{contra.})$', tone: 'red', tag: 'contra' },
        ],
      },
    ],
    takeaway:
      'Compare WE 4.18 and WE 4.20: for sums of CRSs, test the global sum invariant; for products of permutations mod an odd prime $p$, strip the zero class and test the global product invariant via Wilson’s Theorem ($(-1)^2 \\ne -1 \\pmod{p}$).',
    relations: [
      { kind: 'requires', target: '4/lem-4.10' },
    ],
  },
  {
    id: 'we-4.21',
    chapter: 4,
    badge: 'WE 4.21',
    title: 'Burton: Arbitrarily Long Runs of Non-Squarefree Integers via CRT',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    source: 'Burton',
    priority: 'essential',
    page: 154,
    statement:
      'Prove that for every positive integer $k \\ge 1$, there exist $k$ consecutive positive integers $n + 1, n + 2, \\dots, n + k$ none of which is squarefree. Construct explicitly the smallest positive triple of consecutive integers divisible by $2^2, 3^2, 5^2$ respectively.',
    keyIdea:
      'Pick $k$ distinct primes $p_1, \\dots, p_k$ (Theorem 2.9) and solve $n \\equiv -i \\pmod{p_i^2}$ ($1 \\le i \\le k$) via Theorem 4.7; for $(2^2, 3^2, 5^2)$, combine $n \\equiv -1 \\pmod{4}$, $n \\equiv -2 \\pmod{9}$, and $n \\equiv -3 \\pmod{25}$.',
    steps: [
      {
        label: '1. Existence for Arbitrary k ≥ 1 [*]',
        math: ['n \\equiv -i \\pmod{p_i^2} \\quad (1 \\le i \\le k) \\implies p_i^2 \\mid (n + i)'],
        note: 'Choose $k$ distinct primes $p_1, \\dots, p_k$ (Theorem 2.9). Because $p_1^2, \\dots, p_k^2$ are pairwise coprime, Theorem 4.7 supplies a positive integer $n \\ge 1$ making every $n + i$ non-squarefree.',
        isKeyManipulation: true,
        tag: 'exist',
        chips: [
          { text: '$n \\equiv -i \\pmod{p_i^2}$', tone: 'blue', tag: 'exist' },
          { text: '$p_i^2 \\mid (n + i)$', tone: 'gold', tag: 'exist' },
        ],
      },
      {
        label: '2. Combine Mod 4 and Mod 9 for (2², 3², 5²)',
        math: ['n \\equiv 3 \\pmod{4},\\; n \\equiv 7 \\pmod{9} \\implies n \\equiv 7 \\pmod{36}'],
        note: 'Spotting $7 \\equiv 3 \\pmod{4}$ and $7 \\equiv 7 \\pmod{9}$ merges the first two congruences immediately into $n = 7 + 36t$.',
        tag: 'mod36',
        chips: [{ text: '$n = 7 + 36t$', tone: 'violet', tag: 'mod36' }],
      },
      {
        label: '3. Solve Modulo 25 and Read Off the Triple',
        math: [
          '7 + 36t \\equiv 22 \\pmod{25} \\iff 11t \\equiv 15 \\pmod{25} \\implies -t \\equiv 135 \\equiv 10 \\pmod{25} \\implies t \\equiv 15 \\pmod{25}',
          'n = 7 + 36 \\cdot 15 = 547 \\implies (548, 549, 550) = (4 \\cdot 137,\\; 9 \\cdot 61,\\; 25 \\cdot 22)',
        ],
        note: 'Multiplying $11t \\equiv 15 \\pmod{25}$ by $9$ ($9 \\cdot 11 = 99 \\equiv -1 \\pmod{25}$) yields the least positive solution $n = 547$.',
        tag: 'triple',
        chips: [
          { text: '$n = 547$', tone: 'green', tag: 'triple' },
          { text: '$(548, 549, 550)$', tone: 'gold', tag: 'triple' },
        ],
      },
    ],
    takeaway:
      'Whenever a problem asks to construct $k$ consecutive integers each carrying a prescribed arithmetic defect ($p_i^2 \\mid (n+i)$, $p_i^m \\mid (n+i)$, or composite), translate immediately to $n \\equiv -i \\pmod{M_i}$ and invoke CRT (Theorem 4.7).',
    relations: [
      { kind: 'requires', target: '2/thm-2.9' },
      { kind: 'requires', target: '4/thm-4.7' },
      { kind: 'appliesTo', target: '4/l2.9' },
      { kind: 'motivates', target: '4/l3.3' },
    ],
  },
  {
    id: 'we-4.22',
    chapter: 4,
    badge: 'WE 4.22',
    title: 'MONT: Decimal Repunits and 0–1 Multiples via Pigeonhole',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    source: 'MONT',
    priority: 'essential',
    page: 154,
    statement:
      'Prove that every positive integer $n \\ge 1$ has a nonzero multiple whose decimal digits consist exclusively of $0$’s and $1$’s. Prove further that if $\\gcd(n, 10) = 1$, then $n$ divides a repunit $R_m = \\underbrace{11\\dots 1}_{m \\text{ ones}}$ for some $1 \\le m \\le n$.',
    keyIdea:
      'Apply the Pigeonhole Principle to the $n + 1$ repunits $R_1, R_2, \\dots, R_{n+1}$ modulo $n$: two collide, making $R_j - R_i = R_{j-i} \\cdot 10^i$ a $0$–$1$ multiple of $n$, and Theorem 4.3 strips $10^i$ when $\\gcd(n, 10) = 1$.',
    steps: [
      {
        label: '1. Collide Two Repunits Modulo n [*]',
        math: ['R_k = \\sum_{t=0}^{k-1} 10^t \\; (1 \\le k \\le n + 1) \\implies \\exists\\, 1 \\le i < j \\le n + 1:\\; R_j \\equiv R_i \\pmod{n}'],
        note: 'There are $n + 1$ repunits $R_1, \\dots, R_{n+1}$ and only $n$ residue classes modulo $n$, so Pigeonhole forces a collision.',
        isKeyManipulation: true,
        tag: 'pigeon',
        chips: [
          { text: '$R_1, \\dots, R_{n+1} \\pmod{n}$', tone: 'blue', tag: 'pigeon' },
          { text: '$R_j \\equiv R_i \\pmod{n}$', tone: 'gold', tag: 'pigeon' },
        ],
      },
      {
        label: '2. Subtract to Form a Positive 0–1 Multiple',
        math: ['R_j - R_i = \\underbrace{11\\dots 1}_{j-i \\text{ ones}}\\underbrace{00\\dots 0}_{i \\text{ zeros}} = R_{j-i} \\cdot 10^i \\equiv 0 \\pmod{n}'],
        note: 'The difference is strictly positive and written solely with decimal digits $1$ and $0$, proving the first claim for every $n \\ge 1$.',
        tag: 'diff',
        chips: [{ text: '$R_{j-i} \\cdot 10^i \\equiv 0 \\pmod{n}$', tone: 'green', tag: 'diff' }],
      },
      {
        label: '3. Cancel 10^i When gcd(n, 10) = 1',
        math: ['\\gcd(n, 10) = 1 \\implies \\gcd(10^i, n) = 1 \\implies n \\mid R_{j-i}, \\qquad 1 \\le j - i \\le n'],
        note: 'By Lemma 1.16(a) and Cancellation (Theorem 4.3), $10^i$ cancels cleanly, yielding a repunit multiple $R_m$ with $m = j - i \\le n$.',
        tag: 'cancel',
        chips: [
          { text: '$n \\mid R_m,\\; 1 \\le m \\le n$', tone: 'violet', tag: 'cancel' },
        ],
      },
    ],
    takeaway:
      'Pairing $n + 1$ repunits $R_1, \\dots, R_{n+1}$ modulo $n$ is the fastest prime-free proof that every $n$ has a $0$–$1$ multiple (and every $n$ coprime to $10$ divides some $R_m$ with $m \\le n$, sharper than Euler’s $\\varphi(9n)$ bound!).',
    relations: [
      { kind: 'requires', target: '1/lem-1.16' },
      { kind: 'requires', target: '4/lem-4.13' },
      { kind: 'requires', target: '4/thm-4.3' },
      { kind: 'appliesTo', target: '4/l2.3' },
    ],
  },
  {
    id: 'l1.1',
    chapter: 4,
    badge: 'L1.1',
    title: 'Linear Congruence Solution Counts',
    kind: 'L1',
    stage: 'L1',
    mode: 'algebraic',
    priority: 'essential',
    page: 155,
    statement:
      '(a) Find all incongruent solutions modulo $28$ to $12x \\equiv 20 \\pmod{28}$. (b) Find the least positive integer $x$ satisfying $34x \\equiv 18 \\pmod{89}$.',
    keyIdea:
      'Compute $d = \\gcd(a, m)$ via Theorem 4.5: divide by $d$ to obtain a unique residue modulo $m/d$, then lift to $d$ incongruent solutions modulo $m$; in (b), cancel $\\gcd(2, 89) = 1$ first and invert $17 \\pmod{89}$ via Theorem 1.10.',
    steps: [
      {
        label: '1. Part (a): Reduce Modulo 28/4 = 7',
        math: ['d = \\gcd(12, 28) = 4 \\mid 20 \\implies 3x \\equiv 5 \\pmod{7} \\implies x \\equiv 5 \\cdot 5 = 25 \\equiv 4 \\pmod{7}'],
        note: 'Theorem 4.5 guarantees exactly $4$ incongruent solutions modulo $28$; since $3 \\cdot 5 = 15 \\equiv 1 \\pmod{7}$, multiplying by $5$ isolates $x \\equiv 4 \\pmod{7}$.',
        tag: 'parta',
        chips: [
          { text: '$d = 4 \\text{ solutions}$', tone: 'blue', tag: 'parta' },
          { text: '$x \\equiv 4 \\pmod{7}$', tone: 'gold', tag: 'parta' },
        ],
      },
      {
        label: '2. Part (a): Lift to All 4 Residues Modulo 28',
        math: ['x \\equiv 4 + 7k \\pmod{28} \\; (k = 0, 1, 2, 3) \\implies x \\equiv 4, 11, 18, 25 \\pmod{28}'],
        note: 'Dividing $12x \\equiv 20 \\pmod{28}$ by $d = \\gcd(12, 28) = 4$ gives $3x \\equiv 5 \\pmod{7}$ and hence the unique solution $x \\equiv 4 \\pmod{7}$, which lifts to exactly $d = 4$ evenly spaced solutions $4, 11, 18, 25$ inside $\\{0, \\dots, 27\\}$.',
        tag: 'lifta',
        chips: [{ text: '$x \\equiv 4, 11, 18, 25 \\pmod{28}$', tone: 'green', tag: 'lifta' }],
      },
      {
        label: '3. Part (b): Cancel 2 and Invert 17 (mod 89)',
        math: [
          '\\gcd(2, 89) = 1 \\implies 17x \\equiv 9 \\pmod{89}',
          '89 = 5 \\cdot 17 + 4,\\; 17 = 4 \\cdot 4 + 1 \\implies 1 = 17 - 4(89 - 5 \\cdot 17) = 21 \\cdot 17 - 4 \\cdot 89',
        ],
        note: 'Canceling $2$ first shrinks the numbers before running Extended Euclid (Theorem 1.10), giving $17^{-1} \\equiv 21 \\pmod{89}$.',
        isKeyManipulation: true,
        tag: 'euclidb',
        chips: [{ text: '$17^{-1} \\equiv 21 \\pmod{89}$', tone: 'violet', tag: 'euclidb' }],
      },
      {
        label: '4. Part (b): Multiply and Check',
        math: ['x \\equiv 9 \\cdot 21 = 189 = 2 \\cdot 89 + 11 \\equiv 11 \\pmod{89}'],
        note: 'Multiplying by the inverse $17^{-1} \\equiv 21 \\pmod{89}$ yields $x \\equiv 189 \\equiv 11 \\pmod{89}$; quick check: $34\\cdot 11 = 374 = 4\\cdot 89 + 18$, confirming $x = 11$ is the least positive solution.',
        tag: 'checkb',
        chips: [{ text: '$x = 11$', tone: 'green', tag: 'checkb' }],
      },
    ],
    takeaway:
      'Always cancel any factor coprime to $m$ (like $2$ in $34x \\equiv 18 \\pmod{89}$) before launching Extended Euclid, and when $d = \\gcd(a, m) > 1$ divides $b$, remember to list all $d$ lifts $x_0 + k(m/d)$.',
    relations: [
      { kind: 'requires', target: '1/thm-1.10' },
      { kind: 'requires', target: '4/thm-4.3' },
      { kind: 'requires', target: '4/thm-4.5' },
    ],
  },
  {
    id: 'l1.2',
    chapter: 4,
    badge: 'L1.2',
    title: 'CRT Reconstruction and Modular Fractions',
    kind: 'L1',
    stage: 'L1',
    mode: 'algebraic',
    priority: 'essential',
    page: 155,
    statement:
      'Find the smallest positive integer $x$ leaving remainders $3, 4, 5$ when divided by $7, 9, 11$, respectively. Then determine the remainder when $x^2 + x$ is divided by $693$.',
    keyIdea:
      'Spot the uniform relation $2r \\equiv -1 \\pmod{m}$ across all three moduli $(3, 7), (4, 9), (5, 11)$: doubling turns the CRT system into $2x \\equiv -1 \\pmod{693}$, and modular fractions compute $x^2 + x \\equiv (-1/2)^2 - 1/2 = -1/4 \\pmod{693}$ immediately.',
    steps: [
      {
        label: '1. Collapse All Three Congruences via 2x ≡ -1 [*]',
        math: ['2x \\equiv 6 \\equiv -1 \\pmod{7}, \\qquad 2x \\equiv 8 \\equiv -1 \\pmod{9}, \\qquad 2x \\equiv 10 \\equiv -1 \\pmod{11}'],
        note: 'Because $7, 9, 11$ are pairwise coprime with product $7 \\cdot 9 \\cdot 11 = 693$, Theorem 4.7 collapses the entire system into $2x \\equiv -1 \\equiv 692 \\pmod{693}$.',
        isKeyManipulation: true,
        tag: 'collapse',
        chips: [
          { text: '$2x \\equiv -1 \\pmod{693}$', tone: 'blue', tag: 'collapse' },
          { text: '$7 \\cdot 9 \\cdot 11 = 693$', tone: 'gold', tag: 'collapse' },
        ],
      },
      {
        label: '2. Solve for Smallest Positive x',
        math: ['\\gcd(2, 693) = 1 \\implies x \\equiv \\frac{692}{2} = 346 \\pmod{693}'],
        note: 'Because $693$ is odd, $\\gcd(2, 693) = 1$, so dividing both sides of $2x \\equiv 692 \\pmod{693}$ by $2$ is completely legal and leaves the modulus untouched, giving $x = 346$ instantly!',
        tag: 'xval',
        chips: [{ text: '$x = 346$', tone: 'green', tag: 'xval' }],
      },
      {
        label: '3. Evaluate x² + x (mod 693) via Modular Fractions',
        math: [
          'x \\equiv -\\frac{1}{2} \\pmod{693} \\implies x^2 + x \\equiv \\left(-\\frac{1}{2}\\right)^2 - \\frac{1}{2} = -\\frac{1}{4} \\pmod{693}',
          '4 \\cdot 173 = 692 \\equiv -1 \\pmod{693} \\implies -\\frac{1}{4} \\equiv 173 \\pmod{693}',
        ],
        note: 'Working in $\\mathbb{Z}/693\\mathbb{Z}$ via Lemma 4.12 avoids squaring $346^2 = 119716$ and gives remainder $173$ directly.',
        tag: 'frac',
        chips: [
          { text: '$x^2 + x \\equiv -\\frac{1}{4} \\equiv 173 \\pmod{693}$', tone: 'violet', tag: 'frac' },
        ],
      },
    ],
    takeaway:
      'Before computing CRT idempotents, scan remainders for a uniform affine relation $ax + b \\equiv 0 \\pmod{m_i}$ (here $2x + 1 \\equiv 0$ for all three moduli!): it collapses CRT to one line, and modular fractions avoid giant squares.',
    relations: [
      { kind: 'requires', target: '4/def-4.11' },
      { kind: 'requires', target: '4/lem-4.12' },
      { kind: 'requires', target: '4/thm-4.3' },
      { kind: 'requires', target: '4/thm-4.7' },
    ],
  },
  {
    id: 'l1.3',
    chapter: 4,
    badge: 'L1.3',
    title: 'Complete Residue System Sums',
    kind: 'L1',
    stage: 'L1',
    mode: 'algebraic',
    priority: 'essential',
    page: 156,
    statement:
      'Let $\\{r_1, r_2, \\dots, r_m\\}$ be a complete residue system modulo an odd integer $m \\ge 1$ satisfying $\\gcd(3, m) = 1$. Prove that $\\sum_{i=1}^{m} (2r_i + 5) \\equiv 0 \\pmod{m}$ and $\\sum_{i=1}^{m} r_i^2 \\equiv 0 \\pmod{m}$.',
    keyIdea:
      'Since $\\gcd(2, m) = 1$, Lemma 4.9 makes $\\{2r_i + 5\\}$ a CRS modulo $m$ with sum $\\frac{m(m - 1)}{2} \\equiv 0 \\pmod{m}$; for $\\sum r_i^2$, replace by $\\sum_{k=0}^{m-1} k^2 = \\frac{(m - 1)m(2m - 1)}{6}$ and use $\\gcd(6, m) = 1$.',
    steps: [
      {
        label: '1. First Congruence via Affine Bijection',
        math: ['\\gcd(2, m) = 1 \\implies \\sum_{i=1}^{m} (2r_i + 5) \\equiv \\sum_{k=0}^{m-1} k = \\frac{m(m - 1)}{2} \\equiv 0 \\pmod{m}'],
        note: 'Because $m$ is odd, Lemma 4.9(1)–(2) shows $\\{2r_1 + 5, \\dots, 2r_m + 5\\}$ is again a CRS modulo $m$, and $(m - 1)/2 \\in \\mathbb{Z}$.',
        tag: 'linear',
        chips: [{ text: '$\\{2r_i + 5\\} \\text{ is a CRS}$', tone: 'blue', tag: 'linear' }],
      },
      {
        label: '2. Second Congruence: Replace by Canonical CRS [*]',
        math: ['\\sum_{i=1}^{m} r_i^2 \\equiv \\sum_{k=0}^{m-1} k^2 = \\frac{(m - 1)m(2m - 1)}{6} \\pmod{m}'],
        note: 'Squaring preserves congruence classes (Theorem 4.2(2)), so the sum of squares over any CRS equals the canonical sum of squares modulo $m$.',
        isKeyManipulation: true,
        tag: 'squares',
        chips: [{ text: '$\\frac{(m-1)m(2m-1)}{6}$', tone: 'gold', tag: 'squares' }],
      },
      {
        label: '3. Strip Factor 6 Using gcd(6, m) = 1',
        math: ['\\gcd(6, m) = 1,\\; 6 \\mid (m - 1)m(2m - 1) \\implies 6 \\mid (m - 1)(2m - 1) \\implies \\sum_{i=1}^{m} r_i^2 \\equiv 0 \\pmod{m}'],
        note: 'By Euclid’s Lemma (Theorem 1.8(d)), $\\frac{(m - 1)(2m - 1)}{6}$ is an integer, so multiplying by $m$ yields $0 \\pmod{m}$.',
        tag: 'euclid',
        chips: [
          { text: '$\\gcd(6, m) = 1$', tone: 'green', tag: 'euclid' },
          { text: '$\\sum r_i^2 \\equiv 0 \\pmod{m}$', tone: 'violet', tag: 'euclid' },
        ],
      },
    ],
    takeaway:
      'Over any CRS modulo $m$: $\\sum r_i \\equiv 0 \\pmod{m}$ whenever $2 \\nmid m$, and $\\sum r_i^2 \\equiv 0 \\pmod{m}$ whenever $\\gcd(6, m) = 1$.',
    relations: [
      { kind: 'requires', target: '1/thm-1.8' },
      { kind: 'requires', target: '4/lem-4.9' },
      { kind: 'requires', target: '4/thm-4.2' },
    ],
  },
  {
    id: 'l1.4',
    chapter: 4,
    badge: 'L1.4',
    title: 'Diophantine Obstructions by Choosing Moduli',
    kind: 'L1',
    stage: 'L1',
    mode: 'algebraic',
    priority: 'essential',
    page: 157,
    statement:
      'Prove that neither $x^2 - 7y^2 = 5$ nor $x^3 + y^3 + z^3 = 2021$ has any integer solutions.',
    keyIdea:
      'Choose the modulus that annihilates coefficients or compresses powers into tiny sets: reduce $x^2 - 7y^2 = 5$ modulo $7$ (squares $\\in \\{0, 1, 2, 4\\}$), and reduce $x^3 + y^3 + z^3 = 2021$ modulo $9$ (cubes $\\in \\{-1, 0, 1\\}$).',
    steps: [
      {
        label: '1. Part 1: Reduce x² - 7y² = 5 Modulo 7',
        math: ['x^2 - 7y^2 = 5 \\implies x^2 \\equiv 5 \\pmod{7}, \\qquad \\{r^2 \\bmod 7 : r \\in \\{0, \\pm 1, \\pm 2, \\pm 3\\}\\} = \\{0, 1, 2, 4\\}'],
        note: 'Reducing modulo $7$ kills $7y^2$; since $5 \\notin \\{0, 1, 2, 4\\}$, no integer solution exists.',
        tag: 'mod7',
        chips: [{ text: '$x^2 \\bmod 7 \\in \\{0, 1, 2, 4\\}$', tone: 'blue', tag: 'mod7' }],
      },
      {
        label: '2. Part 2: Compress Cubes Modulo 9 [*]',
        math: ['u = 3q + r \\; (r \\in \\{-1, 0, 1\\}) \\implies u^3 = 27q^3 + 27q^2 r + 9qr^2 + r^3 \\equiv r^3 \\pmod{9}, \\qquad r^3 \\in \\{-1, 0, 1\\}'],
        note: 'Why mod $9$? Because writing $u = 3q + r$ makes every cross-term in $(3q + r)^3$ carry a factor of $9$, collapsing all cubes in the universe down to just $-1, 0,$ or $1 \\pmod{9}$.',
        isKeyManipulation: true,
        tag: 'mod9',
        chips: [{ text: '$u^3 \\bmod 9 \\in \\{-1, 0, 1\\}$', tone: 'gold', tag: 'mod9' }],
      },
      {
        label: '3. Compare Three-Cube Sums Against 2021 (mod 9)',
        math: ['x^3 + y^3 + z^3 \\bmod 9 \\in \\{-3, -2, -1, 0, 1, 2, 3\\}, \\qquad 2021 \\equiv 2 + 0 + 2 + 1 = 5 \\pmod{9}'],
        note: 'Three cubes can never sum to $4$ or $5 \\pmod{9}$, whereas $2021 \\equiv 5 \\pmod{9}$ (Theorem 3.8(a)), ruling out all integer solutions.',
        tag: 'contra9',
        chips: [
          { text: '$2021 \\equiv 5 \\pmod{9}$', tone: 'red', tag: 'contra9' },
          { text: '$\\text{no integer solution}$', tone: 'green', tag: 'contra9' },
        ],
      },
    ],
    takeaway:
      'Memorize the top small-modulus power tables for instant Diophantine obstructions: $x^2 \\bmod 4 \\in \\{0, 1\\}$, $x^2 \\bmod 8 \\in \\{0, 1, 4\\}$, $x^3 \\bmod 7 \\in \\{0, \\pm 1\\}$, $x^3 \\bmod 9 \\in \\{0, \\pm 1\\}$, and $x^4 \\bmod 16 \\in \\{0, 1\\}$.',
    relations: [
      { kind: 'requires', target: '3/thm-3.8' },
      { kind: 'requires', target: '4/thm-4.2' },
    ],
  },
  {
    id: 'l1.5',
    chapter: 4,
    badge: 'L1.5',
    title: "Last Two Decimal Digits Without Euler's Theorem",
    kind: 'L1',
    stage: 'L1',
    mode: 'algebraic',
    priority: 'essential',
    page: 157,
    statement:
      'Find the last two decimal digits of $3^{2026} + 7^{2026}$ by combining congruences modulo $4$ and modulo $25$ via CRT.',
    keyIdea:
      'Split $100 = 4 \\cdot 25$: compute $3^{2026} + 7^{2026}$ modulo $4$ (using $3 \\equiv 7 \\equiv -1$) and modulo $25$ (using $3^{10} \\equiv -1$ and $7^2 \\equiv -1$), then recombine via Theorem 4.7.',
    steps: [
      {
        label: '1. Compute Modulo 4',
        math: ['3 \\equiv -1,\\; 7 \\equiv -1 \\pmod{4} \\implies 3^{2026} + 7^{2026} \\equiv (-1)^{2026} + (-1)^{2026} = 2 \\pmod{4}'],
        note: 'Both $3$ and $7$ sit one step below a multiple of $4$ ($\\equiv -1 \\pmod{4}$), so any even exponent turns both giant powers into $+1$, summing to $2 \\pmod{4}$ in one glance.',
        tag: 'mod4',
        chips: [{ text: '$\\equiv 2 \\pmod{4}$', tone: 'blue', tag: 'mod4' }],
      },
      {
        label: '2. Spot Sign-Flipping Powers Modulo 25 [*]',
        math: [
          '3^3 = 27 \\equiv 2,\\; 3^9 \\equiv 8,\\; 3^{10} \\equiv 24 \\equiv -1 \\pmod{25}; \\qquad 7^2 = 49 \\equiv -1 \\pmod{25}',
          '3^{2026} = (3^{10})^{202} (3^3)^2 \\equiv (-1)^{202} \\cdot 4 = 4, \\qquad 7^{2026} = (7^2)^{1013} \\equiv -1 \\pmod{25}',
        ],
        note: 'Hunting for $-1$ anchors ($3^{10} \\equiv -1$ and $7^2 = 49 \\equiv -1 \\pmod{25}$) shrinks $2026$-digit monsters into $3^{2026} + 7^{2026} \\equiv 4 - 1 = 3 \\pmod{25}$ with zero heavy arithmetic.',
        isKeyManipulation: true,
        tag: 'mod25',
        chips: [
          { text: '$3^{10} \\equiv -1,\\; 7^2 \\equiv -1 \\pmod{25}$', tone: 'gold', tag: 'mod25' },
          { text: '$\\equiv 3 \\pmod{25}$', tone: 'violet', tag: 'mod25' },
        ],
      },
      {
        label: '3. Recombine Modulo 100 via CRT',
        math: ['3 + 25t \\in \\{3, 28, 53, 78\\}, \\qquad 78 \\equiv 2 \\pmod{4} \\implies 3^{2026} + 7^{2026} \\equiv 78 \\pmod{100}'],
        note: 'Testing the four residues $3 + 25t$ ($t = 0, 1, 2, 3$) modulo $4$ isolates $78$. Thus the last two decimal digits are $78$.',
        tag: 'crt100',
        chips: [{ text: '$\\text{last two digits: } 78$', tone: 'green', tag: 'crt100' }],
      },
    ],
    takeaway:
      'Finding the last two digits ($\\bmod 100$) is almost always faster via CRT on $\\bmod 4$ and $\\bmod 25$, where small sign-flipping powers like $7^2 \\equiv -1$ and $3^{10} \\equiv -1 \\pmod{25}$ collapse giant exponents in seconds.',
    relations: [
      { kind: 'requires', target: '4/thm-4.7' },
    ],
  },
  {
    id: 'l1.6',
    chapter: 4,
    badge: 'L1.6',
    title: 'Warm-Up: Fast Mental Modular Powers & Two-Clock CRT',
    kind: 'L1',
    stage: 'L1',
    mode: 'algebraic',
    source: 'Chapter 4 · Guided Warm-Up Drill',
    priority: 'essential',
    page: 158,
    statement:
      'Build instant modular fluency on three bite-sized calculations: (a) Find the remainder when $2^{100}$ is divided by $7$; (b) Solve $4x \\equiv 6 \\pmod{14}$ completely; (c) Find the smallest positive integer $x$ leaving remainder $2$ mod $3$ and remainder $4$ mod $5$.',
    keyIdea:
      'Hunt for a tiny power equal to $\\pm 1$ ($2^3 = 8 \\equiv 1 \\pmod{7}$) in (a), shrink the modulus by $\\gcd(2, 14) = 2$ in (b), and substitute $x = 5t + 4$ into mod $3$ in (c)!',
    whyItWorks:
      'Most modular arithmetic errors happen when students multiply giant numbers instead of hunting for $+1$ or $-1$, or forget to divide the modulus when canceling a common factor. Practicing all three moves on tiny moduli locks in habits that scale to any exam problem.',
    steps: [
      {
        label: '1. Part (a): Hunt for a Power Hitting +1 or −1',
        math: [
          '2^3 = 8 \\equiv 1 \\pmod{7}, \\qquad 100 = 3 \\cdot 33 + 1',
          '2^{100} = (2^3)^{33} \\cdot 2^1 \\equiv 1^{33} \\cdot 2 = 2 \\pmod{7}',
        ],
        note: 'Spotting $2^3 = 8 \\equiv 1 \\pmod{7}$ immediately splits the exponent $100$ into $33$ harmless loops of length $3$ plus a single leftover factor of $2$, giving remainder $2$ in under five seconds!',
        isKeyManipulation: true,
        tag: 'w46-a',
        chips: [{ text: '$2^3 \\equiv 1 \\implies 2^{100} \\equiv 2 \\pmod{7}$', tone: 'blue', tag: 'w46-a' }],
      },
      {
        label: '2. Part (b): Cancel Safely and List All Solutions Mod 14',
        math: [
          '4x \\equiv 6 \\pmod{14} \\iff 2x \\equiv 3 \\pmod{7} \\iff 2x \\equiv 10 \\pmod{7} \\iff x \\equiv 5 \\pmod{7}',
          'x \\equiv 5 \\text{ or } 12 \\pmod{14} \\qquad (\\gcd(4, 14) = 2 \\text{ solutions mod } 14)',
        ],
        note: 'Dividing the entire congruence $4x \\equiv 6 \\pmod{14}$ by $\\gcd(4, 14) = 2$ shrinks the modulus to $7$. Adding $7$ to $3$ gives $10$, which divides cleanly by $2$ to yield $x \\equiv 5 \\pmod{7}$, producing TWO solutions $\\{5, 12\\}$ modulo $14$!',
        isKeyManipulation: true,
        tag: 'w46-b',
        chips: [{ text: '$x \\equiv 5, 12 \\pmod{14}$', tone: 'gold', tag: 'w46-b' }],
      },
      {
        label: '3. Part (c): Two-Clock CRT via Sequential Substitution',
        math: [
          'x \\equiv 4 \\pmod{5} \\implies x = 5t + 4 \\equiv 2 \\pmod{3} \\implies 2t + 1 \\equiv 2 \\implies 2t \\equiv 1 \\equiv 4 \\implies t \\equiv 2 \\pmod{3}',
          'x = 5(2) + 4 = 14 \\qquad (\\text{or notice } x \\equiv -1 \\pmod{3} \\text{ and } x \\equiv -1 \\pmod{5} \\implies x \\equiv -1 \\equiv 14 \\pmod{15}!)',
        ],
        note: 'Sequential substitution lands straight on $x = 14$, and noticing the deficit shortcut ($2 \\equiv -1 \\pmod{3}$ and $4 \\equiv -1 \\pmod{5}$) confirms $x \\equiv -1 \\equiv 14 \\pmod{15}$ in a single breath!',
        tag: 'w46-c',
        chips: [{ text: '$x = 14$ (Smallest positive)', tone: 'green', tag: 'w46-c' }],
      },
    ],
    takeaway:
      'Look for tiny powers hitting $\\pm 1$, divide the modulus by $\\gcd(c, m)$ when canceling, and always check whether CRT remainders share a common deficit like $-1$ before computing!',
    relations: [
      { kind: 'requires', target: '4/thm-4.5' },
      { kind: 'requires', target: '4/thm-4.7' },
    ],
  },
];
