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
    hint:
      'Factor each modulus $12, 20, 24$ into prime powers and split the system into congruences modulo powers of $2, 3,$ and $5$. Check compatibility on shared primes, keep only the highest power of each prime, and apply CRT.',
    keyIdea:
      'Because $12, 20, 24$ share factors of $2$ and $3$, coprime CRT does not apply directly; splitting each congruence into prime-power moduli exposes every overlap so we can verify consistency and retain only the highest power of each prime.',
    steps: [
      {
        label: '1. Split Each Congruence into Prime Powers',
        math: [
          'x \\equiv 5 \\pmod{12} \\iff x \\equiv 1 \\pmod{4} \\text{ and } x \\equiv 2 \\pmod{3}',
          'x \\equiv 13 \\pmod{20} \\iff x \\equiv 1 \\pmod{4} \\text{ and } x \\equiv 3 \\pmod{5}',
          'x \\equiv 17 \\pmod{24} \\iff x \\equiv 1 \\pmod{8} \\text{ and } x \\equiv 2 \\pmod{3}',
        ],
        note: 'Factoring $12 = 4 \\cdot 3$, $20 = 4 \\cdot 5$, and $24 = 8 \\cdot 3$ lets Theorem 4.7 replace each congruence by an equivalent pair of prime-power congruences, laying out all constraints at the primes $2, 3,$ and $5$.',
        tag: 'split',
        chips: [
          { text: '$12 = 2^2 \\cdot 3,\\; 20 = 2^2 \\cdot 5,\\; 24 = 2^3 \\cdot 3$', tone: 'blue', tag: 'split' },
        ],
      },
      {
        label: '2. Verify Pairwise Compatibility and Keep Maximal Powers',
        math: [
          'x \\equiv 1 \\pmod{8} \\implies x \\equiv 1 \\pmod{4}, \\qquad x \\equiv 2 \\pmod{3} \\text{ agrees}',
          '\\gcd(12, 20) = 4 \\mid 8, \\quad \\gcd(12, 24) = 12 \\mid 12, \\quad \\gcd(20, 24) = 4 \\mid 4',
        ],
        note: 'All conditions at shared primes agree, so the weaker $\\bmod 4$ and repeated $\\bmod 3$ congruences are redundant. By Theorem 4.8, the system reduces to $x \\equiv 1 \\pmod{8}$, $x \\equiv 2 \\pmod{3}$, and $x \\equiv 3 \\pmod{5}$ modulo $L = 8 \\cdot 3 \\cdot 5 = 120$.',
        tag: 'compat',
        chips: [
          { text: '$L = \\operatorname{lcm}(12, 20, 24) = 120$', tone: 'gold', tag: 'compat' },
        ],
      },
      {
        label: '3. Solve the Reduced Coprime System Modulo 120',
        math: [
          'x \\equiv 17 \\pmod{24} \\implies x = 17 + 24t',
          '17 + 24t \\equiv 2 - t \\equiv 3 \\pmod{5} \\implies t \\equiv -1 \\equiv 4 \\pmod{5}',
          'x \\equiv 17 + 24 \\cdot 4 = 113 \\pmod{120}',
        ],
        note: 'The conditions mod $8$ and mod $3$ are already combined inside $x \\equiv 17 \\pmod{24}$, so substituting $x = 17 + 24t$ into mod $5$ gives $t \\equiv 4 \\pmod{5}$ and $x \\equiv 113 \\pmod{120}$. Direct check: $113 = 9 \\cdot 12 + 5 = 5 \\cdot 20 + 13 = 4 \\cdot 24 + 17$.',
        isKeyManipulation: true,
        tag: 'solve',
        chips: [
          { text: '$x \\equiv 113 \\pmod{120}$', tone: 'green', tag: 'solve' },
        ],
      },
    ],
    altSolutions: [
      {
        title: "Alt: Direct Sequential Lifting (Without Prime-Power Splitting)",
        summary: "Start from the largest modulus $x = 24t + 17$, verify the redundant congruence modulo $12$ automatically, and solve a single step modulo $20$.",
        steps: [
          {
            label: "1. Parametrize the largest modulus and check mod 12",
            math: [
              "x = 24t + 17 \\implies x = 12(2t + 1) + 5 \\equiv 5 \\pmod{12}"
            ],
            note: "Writing $x = 24t + 17$ automatically satisfies $x \\equiv 5 \\pmod{12}$ for every integer $t$ because $12 \\mid 24$ and $17 \\equiv 5 \\pmod{12}$. This eliminates the first congruence in one line.",
            tag: "we-4.16-alt-1",
            chips: [
              {
                text: "$x = 24t + 17$ covers mod $12$",
                tone: "blue",
                tag: "we-4.16-alt-1"
              }
            ]
          },
          {
            label: "2. Substitute into the remaining congruence modulo 20",
            math: [
              "24t + 17 \\equiv 13 \\pmod{20} \\iff 4t \\equiv -4 \\pmod{20} \\iff t \\equiv -1 \\equiv 4 \\pmod{5}"
            ],
            note: "Subtracting $17$ gives $24t \\equiv -4 \\pmod{20}$, which simplifies to $4t \\equiv -4 \\pmod{20}$. Dividing the congruence and modulus by $\\gcd(4, 20) = 4$ yields $t \\equiv 4 \\pmod{5}$.",
            isKeyManipulation: true,
            tag: "we-4.16-alt-2",
            chips: [
              {
                text: "$t \\equiv 4 \\pmod{5}$",
                tone: "gold",
                tag: "we-4.16-alt-2"
              }
            ]
          },
          {
            label: "3. Back-substitute t = 5s + 4 to recover x mod 120",
            math: [
              "x = 24(5s + 4) + 17 = 120s + 113 \\iff x \\equiv 113 \\pmod{120}"
            ],
            note: "Substituting $t = 5s + 4$ back into $x = 24t + 17$ gives $x \\equiv 113 \\pmod{120}$ directly, matching the prime-power CRT answer without factoring any modulus.",
            tag: "we-4.16-alt-3",
            chips: [
              {
                text: "$x \\equiv 113 \\pmod{120}$",
                tone: "green",
                tag: "we-4.16-alt-3"
              }
            ]
          }
        ]
      }
    ],
    takeaway:
      'For any non-coprime system, decompose into prime powers, verify agreement on shared primes, keep only the maximal power of each prime, and work modulo $L = \\operatorname{lcm}(m_1, \\dots, m_r)$.',
    pitfall:
      'Applying coprime CRT directly to $12, 20, 24$, or stating uniqueness modulo the product $12 \\cdot 20 \\cdot 24 = 5760$ instead of $L = \\operatorname{lcm}(12, 20, 24) = 120$, is a classic slip.\n\nSkipping pairwise compatibility checks is equally risky: changing $x \\equiv 13 \\pmod{20}$ to $x \\equiv 15 \\pmod{20}$ clashes modulo $\\gcd(12, 20) = 4$, since $5 \\equiv 1 \\not\\equiv 3 \\equiv 15 \\pmod{4}$, leaving no solution.',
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
    hint:
      'Check the determinant $\\Delta = ad - bc$ modulo $16$ first: if $\\gcd(\\Delta, 16) = 1$, Lemma 4.6 lets you invert $\\Delta$ modulo $16$ and solve for $x$ and $y$ cleanly without branching.',
    keyIdea:
      'For a $2 \\times 2$ linear system with a common modulus $16$, first compute the determinant $\\Delta = ad - bc$; if $\\Delta$ is odd (coprime to $16$), Cramer’s rule applies directly in $\\mathbb{Z}/16\\mathbb{Z}$ without casework.',
    steps: [
      {
        label: '1. Compute and Invert the Determinant Δ',
        math: ['\\Delta = 7 \\cdot 5 - 3 \\cdot 2 = 29 \\equiv 13 \\pmod{16}, \\qquad 13 \\cdot 5 = 65 = 4 \\cdot 16 + 1 \\equiv 1 \\pmod{16}'],
        note: 'Since $\\Delta \\equiv 13 \\pmod{16}$ is odd, $\\gcd(\\Delta, 16) = 1$, so Lemma 4.6 guarantees a unique solution modulo $16$ with $\\Delta^{-1} \\equiv 5 \\pmod{16}$.',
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
        note: 'Substituting $\\Delta^{-1} \\equiv 5 \\pmod{16}$ into $x \\equiv \\Delta^{-1}(dr - bs)$ and $y \\equiv \\Delta^{-1}(as - cr)$ reduces both right-hand sides cleanly to $(x, y) \\equiv (3, 7) \\pmod{16}$.',
        tag: 'cramer',
        chips: [{ text: '$(x, y) \\equiv (3, 7) \\pmod{16}$', tone: 'green', tag: 'cramer' }],
      },
      {
        label: '3. Verify in Both Congruences',
        math: ['7(3) + 3(7) = 42 \\equiv 10 \\pmod{16}, \\qquad 2(3) + 5(7) = 41 \\equiv 9 \\pmod{16}'],
        note: 'Direct substitution confirms $42 - 10 = 32$ and $41 - 9 = 32$ are multiples of $16$, verifying that $(x, y) \\equiv (3, 7) \\pmod{16}$ is the unique solution.',
        tag: 'verify',
        chips: [{ text: '$42 \\equiv 10,\\; 41 \\equiv 9 \\pmod{16}$', tone: 'violet', tag: 'verify' }],
      },
    ],
    altSolutions: [
      {
        title: "Alt: Direct Modular Elimination Using 7⁻¹ ≡ 7 (mod 16)",
        summary: "Exploit the self-inverse $7^2 = 49 \\equiv 1 \\pmod{16}$ to isolate $x$ directly from the first equation and substitute into the second without computing determinants.",
        steps: [
          {
            label: "1. Isolate x using the self-inverse 7 · 7 ≡ 1 (mod 16)",
            math: [
              "7^2 = 49 \\equiv 1 \\pmod{16} \\implies x \\equiv 7(10 - 3y) = 70 - 21y \\equiv 6 - 5y \\pmod{16}"
            ],
            note: "Notice $7^2 = 49 = 3 \\cdot 16 + 1$, so multiplying $7x + 3y \\equiv 10 \\pmod{16}$ by $7$ isolates $x \\equiv 6 - 5y \\pmod{16}$ immediately with no Euclidean algorithm needed.",
            tag: "we-4.17-alt-1",
            chips: [
              {
                text: "$x \\equiv 6 - 5y \\pmod{16}$",
                tone: "blue",
                tag: "we-4.17-alt-1"
              }
            ]
          },
          {
            label: "2. Substitute into the second equation to solve for y",
            math: [
              "2(6 - 5y) + 5y \\equiv 9 \\pmod{16} \\iff 12 - 5y \\equiv 9 \\pmod{16} \\iff 5y \\equiv 3 \\pmod{16}",
              "5 \\cdot 13 = 65 \\equiv 1 \\pmod{16} \\implies y \\equiv 13 \\cdot 3 = 39 \\equiv 7 \\pmod{16}"
            ],
            note: "Plugging $x \\equiv 6 - 5y$ into $2x + 5y \\equiv 9 \\pmod{16}$ collapses the system to $5y \\equiv 3 \\pmod{16}$. Multiplying by $5^{-1} \\equiv 13 \\pmod{16}$ pins $y \\equiv 7 \\pmod{16}$.",
            isKeyManipulation: true,
            tag: "we-4.17-alt-2",
            chips: [
              {
                text: "$y \\equiv 7 \\pmod{16}$",
                tone: "gold",
                tag: "we-4.17-alt-2"
              }
            ]
          },
          {
            label: "3. Back-substitute y ≡ 7 to obtain x ≡ 3 (mod 16)",
            math: [
              "x \\equiv 6 - 5(7) = -29 \\equiv 3 \\pmod{16}"
            ],
            note: "Substituting $y \\equiv 7$ gives $x \\equiv 3 \\pmod{16}$, matching Cramer’s rule ($7 \\cdot 3 + 3 \\cdot 7 = 42 \\equiv 10$ and $2 \\cdot 3 + 5 \\cdot 7 = 41 \\equiv 9 \\pmod{16}$).",
            tag: "we-4.17-alt-3",
            chips: [
              {
                text: "$(x, y) \\equiv (3, 7) \\pmod{16}$",
                tone: "green",
                tag: "we-4.17-alt-3"
              }
            ]
          }
        ]
      }
    ],
    takeaway:
      'Checking $\\gcd(\\Delta, m) = 1$ at the outset determines whether a $2 \\times 2$ congruence system has a unique solution via Lemma 4.6, and checking both original congruences catches arithmetic slips.',
    pitfall:
      'Trying to apply Cramer’s rule whenever $\\Delta \\not\\equiv 0 \\pmod{16}$ instead of checking $\\gcd(\\Delta, 16) = 1$: any even determinant (such as $\\Delta \\equiv 2$ or $4 \\pmod{16}$) has no modular inverse modulo $16$, so the system may have zero solutions or multiple solutions and must be reduced by elimination.',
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
    hint:
      'Because the pairing order of $a_i$ and $b_i$ is arbitrary, look for an order-independent invariant: sum all $m$ elements modulo $m$ on both sides and check when $\\frac{m(m - 1)}{2} \\equiv 0 \\pmod{m}$. Remember to construct a pairing for valid $m$.',
    keyIdea:
      'Since the hypothesis involves three complete residue systems paired in an arbitrary order, an order-independent invariant is the natural probe: summing all $m$ elements modulo $m$ compares $\\sum (a_i + b_i)$ against $\\sum a_i + \\sum b_i$ and separates odd $m$ from even $m$.',
    steps: [
      {
        label: '1. Sum Invariant of Any Complete Residue System',
        math: ['\\sum_{i=1}^{m} c_i \\equiv \\sum_{r=0}^{m-1} r = \\frac{m(m - 1)}{2} \\pmod{m}'],
        note: 'Because a complete residue system contains one representative from each residue class modulo $m$, its total sum modulo $m$ is invariant under reordering and equals $\\frac{m(m - 1)}{2} \\pmod{m}$.',
        tag: 'inv',
        chips: [{ text: '$\\sum c_i \\equiv \\frac{m(m-1)}{2} \\pmod{m}$', tone: 'blue', tag: 'inv' }],
      },
      {
        label: '2. Necessity: m Must Be Odd',
        math: [
          '\\frac{m(m - 1)}{2} \\equiv \\sum_{i=1}^{m} (a_i + b_i) = \\sum_{i=1}^{m} a_i + \\sum_{i=1}^{m} b_i \\equiv \\frac{m(m - 1)}{2} + \\frac{m(m - 1)}{2} = m(m - 1) \\equiv 0 \\pmod{m}',
        ],
        note: 'Comparing the sum of $\\{a_i + b_i\\}$ with the sum of the two constituent systems forces $m \\mid \\frac{m(m - 1)}{2}$, so $\\frac{m - 1}{2}$ must be an integer and therefore $m$ must be odd.',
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
        note: 'When $m$ is odd, $\\gcd(2, m) = 1$, so Lemma 4.9(2) shows that $\\{2i : 1 \\le i \\le m\\}$ is a complete residue system modulo $m$. Thus the answer is precisely all odd positive integers $m$.',
        tag: 'const',
        chips: [{ text: '$\\{2i\\} \\text{ is a CRS}$', tone: 'green', tag: 'const' }],
      },
    ],
    takeaway:
      'For any problem asserting that a termwise sum of complete residue systems forms another CRS, check the sum invariant $\\sum c_i \\equiv \\frac{m(m - 1)}{2} \\pmod{m}$, which is $0$ for odd $m$ and $m/2$ for even $m$.',
    pitfall:
      'Do not assume $\\sum_{r=0}^{m-1} r \\equiv 0 \\pmod{m}$ for every modulus $m$. When $m$ is even, $\\frac{m(m - 1)}{2} \\equiv \\frac{m}{2} \\not\\equiv 0 \\pmod{m}$, as in $0 + 1 + 2 + 3 = 6 \\equiv 2 \\pmod{4}$, which is the exact obstruction ruling out even $m$.\n\nAlso remember to exhibit an explicit construction for odd $m$ rather than stopping after necessity.',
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
    hint:
      'Pair symmetric terms $\\frac{1}{k} + \\frac{1}{p - k}$ so a factor of $p$ pulls out immediately. That reduces divisibility by $p^2$ to showing $\\sum_{k=1}^{p-1} k^{-2} \\equiv 0 \\pmod{p}$, where $k \\mapsto k^{-1}$ permutes $\\mathbb{F}_p^\\times$.',
    keyIdea:
      'Pairing symmetric fractions $\\frac{1}{k} + \\frac{1}{p - k} = \\frac{p}{k(p - k)}$ pulls one explicit factor of $p$ out of $H_{p-1}$, reducing a mod-$p^2$ question to showing a sum of modular reciprocals vanishes modulo $p$, where the bijection $k \\mapsto k^{-1}$ replaces $\\sum k^{-2}$ by $\\sum j^2$.',
    steps: [
      {
        label: '1. Pair Symmetric Terms to Factor Out p',
        math: ['H_{p-1} = \\sum_{k=1}^{(p-1)/2} \\left(\\frac{1}{k} + \\frac{1}{p - k}\\right) = p \\sum_{k=1}^{(p-1)/2} \\frac{1}{k(p - k)}'],
        note: 'Every denominator $k \\in \\{1, \\dots, p - 1\\}$ is coprime to $p$, so $H_{p-1} = pA$ with $A \\in \\mathbb{Z}_{(p)} = \\mathbb{Z}_{(p^2)}$ reduces modulo $p^2$ via Lemma 4.12(3).\n\nLetting $a \\in \\mathbb{Z}$ represent $A \\pmod{p^2}$, Theorem 4.3 gives $pa \\equiv 0 \\pmod{p^2} \\iff a \\equiv 0 \\pmod{p}$, reducing our goal to $A \\equiv 0 \\pmod{p}$ in $\\mathbb{Z}_{(p)}$.',
        tag: 'pair',
        chips: [
          { text: '$\\frac{1}{k} + \\frac{1}{p-k} = \\frac{p}{k(p-k)}$', tone: 'blue', tag: 'pair' },
          { text: '$\\bmod p^2 \\to \\bmod p$', tone: 'gold', tag: 'pair' },
        ],
      },
      {
        label: '2. Symmetrize and Apply the Inverse Bijection k ↦ k⁻¹',
        math: [
          '\\frac{1}{k(p - k)} \\equiv -\\frac{1}{k^2} \\pmod{p}, \\qquad 2 \\sum_{k=1}^{(p-1)/2} \\frac{1}{k^2} \\equiv \\sum_{k=1}^{p-1} \\frac{1}{k^2} \\pmod{p}',
          '\\sum_{k=1}^{p-1} \\frac{1}{k^2} \\equiv \\sum_{j=1}^{p-1} j^2 = \\frac{(p - 1)p(2p - 1)}{6} \\pmod{p}',
        ],
        note: 'Because $(p - k)^2 \\equiv k^2 \\pmod{p}$, doubling the half-sum recovers $\\sum_{k=1}^{p-1} k^{-2} \\pmod{p}$. Since $k \\mapsto k^{-1} \\bmod p$ permutes $\\{1, \\dots, p - 1\\}$ (Lemma 4.10), summing $k^{-2}$ equals summing $j^2$ modulo $p$.',
        isKeyManipulation: true,
        tag: 'invbij',
        chips: [
          { text: '$\\sum k^{-2} \\equiv \\sum j^2 \\pmod{p}$', tone: 'violet', tag: 'invbij' },
          { text: '$\\frac{(p-1)p(2p-1)}{6}$', tone: 'green', tag: 'invbij' },
        ],
      },
      {
        label: '3. Use p ≥ 5 to Cancel 6 and Conclude p² | num(Hₚ₋₁)',
        math: ['p \\ge 5 \\implies \\gcd(6, p) = 1 \\implies 6 \\mid (p - 1)(2p - 1) \\implies \\sum_{k=1}^{p-1} \\frac{1}{k^2} \\equiv 0 \\pmod{p}'],
        note: 'Since $p \\ge 5$, both $2$ and $6$ are invertible modulo $p$; multiplying by $-2^{-1} \\pmod{p}$ yields $A \\equiv 0 \\pmod{p}$, hence $H_{p-1} \\equiv 0 \\pmod{p^2}$ in $\\mathbb{Z}_{(p)}$ and $p^2 \\mid \\operatorname{num}(H_{p-1})$.',
        tag: 'conclude',
        chips: [
          { text: '$\\gcd(6, p) = 1$', tone: 'gold', tag: 'conclude' },
          { text: '$p^2 \\mid \\operatorname{num}(H_{p-1})$', tone: 'green', tag: 'conclude' },
        ],
      },
    ],
    takeaway:
      'Pairing $k$ with $p - k$ drops a mod-$p^2$ harmonic congruence to mod $p$, and $k \\mapsto k^{-1}$ turns reciprocal power sums into polynomial power sums; note why $p \\ge 5$ enters via $\\gcd(6, p) = 1$ (at $p = 3$, $H_2 = 3/2$).',
    pitfall:
      'Do not overlook where $p \\ge 5$ enters: at $p = 3$, $\\gcd(6, 3) = 3 \\neq 1$, so $6$ does not divide $(p - 1)(2p - 1) = 10$ and $H_2 = 1 + \\frac{1}{2} = \\frac{3}{2}$ has numerator divisible only by $3$, not $3^2$.\n\nLikewise, reducing $\\frac{1}{k} + \\frac{1}{p - k}$ modulo $p$ before factoring out $p$ discards the mod-$p^2$ information.',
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
    hint:
      'Try a multiplicative invariant across all $p$ products $a_i b_i$, but remove the unique index where $a_i b_i \\equiv 0 \\pmod{p}$ first so the product does not vanish. Compare both sides modulo $p$ using Lemma 4.10.',
    keyIdea:
      'Just as summing tests an additive CRS pairing (WE 4.18), multiplying all entries is the natural invariant for a multiplicative one; we only need to remove the single multiple of $p$ first so the product does not vanish, then compare the remaining product modulo $p$ via Wilson’s Theorem.',
    steps: [
      {
        label: '1. Isolate the Unique Zero Class Modulo p',
        math: ['\\{a_1 b_1, \\dots, a_p b_p\\} \\text{ CRS} \\implies \\exists!\\, i_0:\\; p \\mid a_{i_0} b_{i_0} \\implies a_{i_0} = b_{i_0} = p'],
        note: 'Because $p$ is prime and appears once in $(a_i)$ and once in $(b_i)$, placing the two copies of $p$ at different indices would produce two multiples of $p$ in the alleged CRS, which is impossible.',
        tag: 'zero',
        chips: [{ text: '$a_{i_0} = b_{i_0} = p$', tone: 'blue', tag: 'zero' }],
      },
      {
        label: '2. Compute the Nonzero Product via Wilson’s Theorem',
        math: ['\\prod_{i \\ne i_0} (a_i b_i) = \\left(\\prod_{i \\ne i_0} a_i\\right)\\left(\\prod_{i \\ne i_0} b_i\\right) = \\bigl((p - 1)!\\bigr)^2 \\equiv (-1)^2 = 1 \\pmod{p}'],
        note: 'Deleting index $i_0$ leaves $\\{a_i : i \\ne i_0\\} = \\{b_i : i \\ne i_0\\} = \\{1, 2, \\dots, p - 1\\}$, and Lemma 4.10 evaluates each product to $-1 \\pmod{p}$, giving $+1 \\pmod{p}$ overall.',
        isKeyManipulation: true,
        tag: 'wilson',
        chips: [
          { text: '$((p-1)!)^2 \\equiv +1 \\pmod{p}$', tone: 'gold', tag: 'wilson' },
        ],
      },
      {
        label: '3. Contradiction Against the Reduced Residue Product',
        math: ['\\prod_{i \\ne i_0} (a_i b_i) \\equiv (p - 1)! \\equiv -1 \\pmod{p} \\implies 1 \\equiv -1 \\pmod{p} \\implies p \\mid 2'],
        note: 'On the other hand, if $\\{a_i b_i\\}$ formed a CRS modulo $p$, its $p - 1$ nonzero entries would form a reduced residue system with product $(p - 1)! \\equiv -1 \\pmod{p}$. Thus $1 \\equiv -1 \\pmod{p}$, forcing $p \\mid 2$, which contradicts $p$ being an odd prime.',
        tag: 'contra',
        chips: [
          { text: '$1 \\equiv -1 \\pmod{p} \\; (\\text{contra.})$', tone: 'red', tag: 'contra' },
        ],
      },
    ],
    takeaway:
      'Pair WE 4.18 and WE 4.20: sums of CRSs are obstructed by the global sum invariant, while termwise products of permutations modulo an odd prime are obstructed by stripping the $0$ class and applying Wilson’s product invariant.',
    pitfall:
      'Do not multiply all $p$ terms $a_i b_i$ together before removing the unique index $i_0$ where $a_{i_0} = b_{i_0} = p$. Keeping that factor turns both sides into $0 \\equiv 0 \\pmod{p}$ and loses the contradiction.\n\nNote also why $p$ must be odd: for $p = 2$, taking $(a_1, a_2) = (b_1, b_2) = (1, 2)$ gives $(1, 4) \\equiv (1, 0) \\pmod{2}$, which is a valid CRS.',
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
    hint:
      'Pick $k$ distinct primes $p_1, \\dots, p_k$ and force $p_i^2$ to divide $n + i$ for each $i = 1, \\dots, k$. Translate those divisibilities into a system of congruences for $n$ with pairwise coprime moduli.',
    keyIdea:
      'To force $k$ consecutive integers $n + 1, \\dots, n + k$ all to fail squarefreeness, assign each position its own prime square $p_i^2$ and require $p_i^2 \\mid (n + i)$; those conditions become independent congruences $n \\equiv -i \\pmod{p_i^2}$ solvable by CRT.',
    steps: [
      {
        label: '1. Existence for Arbitrary k ≥ 1',
        math: ['n \\equiv -i \\pmod{p_i^2} \\quad (1 \\le i \\le k) \\implies p_i^2 \\mid (n + i)'],
        note: 'Pick $k$ distinct primes $p_1, \\dots, p_k$ (Theorem 2.9). Because $p_1^2, \\dots, p_k^2$ are pairwise coprime, Theorem 4.7 yields a positive integer $n$ making $p_i^2 \\mid (n + i)$ for every $1 \\le i \\le k$, so none of $n + 1, \\dots, n + k$ is squarefree.',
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
        note: 'The triple requires $n \\equiv -1 \\equiv 3 \\pmod{4}$, $n \\equiv -2 \\equiv 7 \\pmod{9}$, and $n \\equiv -3 \\equiv 22 \\pmod{25}$. Checking $7$ directly satisfies both mod $4$ and mod $9$, merging them into $n = 7 + 36t$.',
        tag: 'mod36',
        chips: [{ text: '$n = 7 + 36t$', tone: 'violet', tag: 'mod36' }],
      },
      {
        label: '3. Solve Modulo 25 and Read Off the Triple',
        math: [
          '7 + 36t \\equiv 22 \\pmod{25} \\iff 11t \\equiv 15 \\pmod{25} \\implies -t \\equiv 135 \\equiv 10 \\pmod{25} \\implies t \\equiv 15 \\pmod{25}',
          'n = 7 + 36 \\cdot 15 = 547 \\implies (548, 549, 550) = (4 \\cdot 137,\\; 9 \\cdot 61,\\; 25 \\cdot 22)',
        ],
        note: 'Multiplying $11t \\equiv 15 \\pmod{25}$ by $9$ (since $9 \\cdot 11 = 99 \\equiv -1 \\pmod{25}$) gives $t \\equiv 15 \\pmod{25}$, so the smallest positive solution is $n = 547$, producing $(548, 549, 550)$.',
        tag: 'triple',
        chips: [
          { text: '$n = 547$', tone: 'green', tag: 'triple' },
          { text: '$(548, 549, 550)$', tone: 'gold', tag: 'triple' },
        ],
      },
    ],
    takeaway:
      'Constructing $k$ consecutive integers with prescribed local properties ($p_i^2 \\mid (n + i)$, $p_i^m \\mid (n + i)$, or composite) reduces to solving $n \\equiv -i \\pmod{M_i}$ with pairwise coprime moduli via Theorem 4.7.',
    pitfall:
      'Writing $n \\equiv +i \\pmod{p_i^2}$ instead of $n \\equiv -i \\pmod{p_i^2}$ flips the sign and forces $p_i^2 \\mid (n - i)$ rather than $p_i^2 \\mid (n + i)$, which here produces $n = 353$ instead of $n = 547$.\n\nAlso verify that $n = 547$ is already the least positive residue modulo $4 \\cdot 9 \\cdot 25 = 900$ before reporting the triple $(548, 549, 550)$.',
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
    hint:
      'Consider the $n + 1$ repunits $R_1, R_2, \\dots, R_{n+1}$ modulo $n$. What does a Pigeonhole collision $R_j \\equiv R_i \\pmod{n}$ tell you about their difference $R_j - R_i$, and what cancels when $\\gcd(n, 10) = 1$?',
    keyIdea:
      'The difference of two repunits $R_j - R_i$ consists purely of $1$s followed by $0$s, and it is divisible by $n$ precisely when $R_j \\equiv R_i \\pmod{n}$; taking $n + 1$ repunits therefore guarantees a collision modulo $n$ by Pigeonhole.',
    steps: [
      {
        label: '1. Collide Two Repunits Modulo n',
        math: ['R_k = \\sum_{t=0}^{k-1} 10^t \\; (1 \\le k \\le n + 1) \\implies \\exists\\, 1 \\le i < j \\le n + 1:\\; R_j \\equiv R_i \\pmod{n}'],
        note: 'Among the $n + 1$ repunits $R_1, R_2, \\dots, R_{n+1}$, there are more numbers than residue classes modulo $n$, so the Pigeonhole Principle yields indices $1 \\le i < j \\le n + 1$ with $R_j \\equiv R_i \\pmod{n}$.',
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
        note: 'Since $j > i$, the difference $R_j - R_i = R_{j-i} \\cdot 10^i$ is a positive multiple of $n$ whose decimal representation uses only the digits $1$ and $0$, proving the first statement for every $n \\ge 1$.',
        tag: 'diff',
        chips: [{ text: '$R_{j-i} \\cdot 10^i \\equiv 0 \\pmod{n}$', tone: 'green', tag: 'diff' }],
      },
      {
        label: '3. Cancel 10ⁱ When gcd(n, 10) = 1',
        math: ['\\gcd(n, 10) = 1 \\implies \\gcd(10^i, n) = 1 \\implies n \\mid R_{j-i}, \\qquad 1 \\le j - i \\le n'],
        note: 'When $\\gcd(n, 10) = 1$, Lemma 1.16(a) gives $\\gcd(10^i, n) = 1$, so Theorem 4.3 cancels $10^i$ and leaves $n \\mid R_m$ with $m = j - i \\in \\{1, \\dots, n\\}$.',
        tag: 'cancel',
        chips: [
          { text: '$n \\mid R_m,\\; 1 \\le m \\le n$', tone: 'violet', tag: 'cancel' },
        ],
      },
    ],
    altSolutions: [
      {
        title: "Alt: Explicit Construction via Euler’s Theorem Modulo 9n",
        summary: "Instead of non-constructive Pigeonhole on $R_1, \\dots, R_{n+1}$, construct an explicit repunit length $m = \\varphi(9n)$ directly via Euler’s Theorem (with a trade-off in bound sharpness).",
        steps: [
          {
            label: "1. Construct an explicit repunit multiple when gcd(n, 10) = 1",
            math: [
              "\\gcd(n, 10) = 1 \\implies \\gcd(9n, 10) = 1 \\implies 10^{\\varphi(9n)} \\equiv 1 \\pmod{9n} \\implies n \\mid \\frac{10^{\\varphi(9n)} - 1}{9} = R_{\\varphi(9n)}"
            ],
            note: "Because $10$ is coprime to $9$ and to $n$, Euler’s Theorem gives $9n \\mid (10^{\\varphi(9n)} - 1)$. Dividing both sides by $9$ exhibits the concrete repunit $R_{\\varphi(9n)}$ divisible by $n$.",
            isKeyManipulation: true,
            tag: "we-4.22-alt-1",
            chips: [
              {
                text: "$n \\mid R_{\\varphi(9n)}$",
                tone: "blue",
                tag: "we-4.22-alt-1"
              }
            ]
          },
          {
            label: "2. Restore factors of 2 and 5 for arbitrary n ≥ 1",
            math: [
              "n = 2^a 5^b n' \\;(\\gcd(n', 10) = 1) \\implies n \\mid 10^{\\max(a, b)} R_{\\varphi(9n')}"
            ],
            note: "Factor out all powers of $2$ and $5$ from $n$. Since $n' \\mid R_{\\varphi(9n')}$ and $2^a 5^b \\mid 10^{\\max(a, b)}$, appending $\\max(a, b)$ trailing zeros yields an explicit $0\\text{–}1$ multiple of $n$.",
            tag: "we-4.22-alt-2",
            chips: [
              {
                text: "Append $\\max(a, b)$ zeros",
                tone: "violet",
                tag: "we-4.22-alt-2"
              }
            ]
          },
          {
            label: "3. Compare bound sharpness against Pigeonhole",
            math: [
              "\\text{Euler length: } \\varphi(9n) \\le 6n \\quad \\text{vs.} \\quad \\text{Pigeonhole length: } m \\le n"
            ],
            note: "Euler’s Theorem yields an explicit formula without searching for collisions, yet notice why Pigeonhole is stronger for the second clause of the problem: $\\varphi(9n)$ can exceed $n$ (for example at $n = 7$, $\\varphi(63) = 36 > 7$), whereas Pigeonhole guarantees $m \\le n$.",
            tag: "we-4.22-alt-3",
            chips: [
              {
                text: "Constructive vs. $m \\le n$",
                tone: "gold",
                tag: "we-4.22-alt-3"
              }
            ]
          }
        ]
      }
    ],
    takeaway:
      'Colliding $n + 1$ repunits modulo $n$ requires no prime factorization or Euler’s Theorem, yet still produces a repunit multiple $R_m$ with $m \\le n$ whenever $\\gcd(n, 10) = 1$ (often sharper than the $\\varphi(9n)$ bound).',
    pitfall:
      'Trying to cancel $10^i$ from $n \\mid R_{j-i} \\cdot 10^i$ without the hypothesis $\\gcd(n, 10) = 1$: no even integer or multiple of $5$ can ever divide a pure repunit $R_m = 11\\dots 1$ because every $R_m$ ends in $1$, so the trailing zeros from $10^i$ are genuinely required whenever $\\gcd(n, 10) > 1$.',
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
    hint:
      'Compute $d = \\gcd(a, m)$ first in each congruence: in (a), divide $a, b,$ and $m$ by $d$ and lift all $d$ solutions back to mod $28$; in (b), cancel $\\gcd(34, 18) = 2$ (coprime to $89$) before inverting.',
    keyIdea:
      'Start every linear congruence by checking $d = \\gcd(a, m)$ and any factor shared by $a$ and $b$. In part (a), $d = 4$ divides $20$ and yields four lifts from mod $7$. In part (b), canceling $2$, which is coprime to $89$, shrinks the numbers before running Extended Euclid.',
    steps: [
      {
        label: '1. Part (a): Reduce Modulo 28/4 = 7',
        math: ['d = \\gcd(12, 28) = 4 \\mid 20 \\implies 3x \\equiv 5 \\pmod{7} \\implies x \\equiv 5 \\cdot 5 = 25 \\equiv 4 \\pmod{7}'],
        note: 'Because $d = \\gcd(12, 28) = 4$ divides $20$, Theorem 4.5 guarantees four incongruent solutions modulo $28$. Dividing by $4$ gives $3x \\equiv 5 \\pmod{7}$, and multiplying by $3^{-1} \\equiv 5 \\pmod{7}$ yields $x \\equiv 4 \\pmod{7}$.',
        tag: 'parta',
        chips: [
          { text: '$d = 4 \\text{ solutions}$', tone: 'blue', tag: 'parta' },
          { text: '$x \\equiv 4 \\pmod{7}$', tone: 'gold', tag: 'parta' },
        ],
      },
      {
        label: '2. Part (a): Lift to All 4 Residues Modulo 28',
        math: ['x \\equiv 4 + 7k \\pmod{28} \\; (k = 0, 1, 2, 3) \\implies x \\equiv 4, 11, 18, 25 \\pmod{28}'],
        note: 'Each shift by $m/d = 7$ preserves $3x \\equiv 5 \\pmod{7}$, so the unique class $x \\equiv 4 \\pmod{7}$ lifts to the four incongruent classes $4, 11, 18, 25$ modulo $28$.',
        tag: 'lifta',
        chips: [{ text: '$x \\equiv 4, 11, 18, 25 \\pmod{28}$', tone: 'green', tag: 'lifta' }],
      },
      {
        label: '3. Part (b): Cancel 2 and Invert 17 (mod 89)',
        math: [
          '\\gcd(2, 89) = 1 \\implies 17x \\equiv 9 \\pmod{89}',
          '89 = 5 \\cdot 17 + 4,\\; 17 = 4 \\cdot 4 + 1 \\implies 1 = 17 - 4(89 - 5 \\cdot 17) = 21 \\cdot 17 - 4 \\cdot 89',
        ],
        note: 'Since $\\gcd(2, 89) = 1$, Theorem 4.3 lets us cancel $2$ without changing the modulus, leaving $17x \\equiv 9 \\pmod{89}$. Two steps of the Euclidean Algorithm (Theorem 1.10) then give $17^{-1} \\equiv 21 \\pmod{89}$.',
        isKeyManipulation: true,
        tag: 'euclidb',
        chips: [{ text: '$17^{-1} \\equiv 21 \\pmod{89}$', tone: 'violet', tag: 'euclidb' }],
      },
      {
        label: '4. Part (b): Multiply and Check',
        math: ['x \\equiv 9 \\cdot 21 = 189 = 2 \\cdot 89 + 11 \\equiv 11 \\pmod{89}'],
        note: 'Multiplying $17x \\equiv 9 \\pmod{89}$ by $21$ gives $x \\equiv 189 \\equiv 11 \\pmod{89}$. Verification: $34 \\cdot 11 = 374 = 4 \\cdot 89 + 18$, so $x = 11$ is the least positive solution.',
        tag: 'checkb',
        chips: [{ text: '$x = 11$', tone: 'green', tag: 'checkb' }],
      },
    ],
    takeaway:
      'Cancel any factor coprime to $m$ before inverting by Extended Euclid, and whenever $d = \\gcd(a, m) > 1$ divides $b$, record all $d$ lifts $x_0 + k(m/d) \\pmod{m}$.',
    pitfall:
      'In part (a), do not stop at $x \\equiv 4 \\pmod{7}$ without listing all four lifts $x \\equiv 4, 11, 18, 25 \\pmod{28}$.\n\nIn part (b), do not halve the modulus $89$ when canceling $2$ from $34x \\equiv 18 \\pmod{89}$: the modulus divides by $\\gcd(c, m)$, and here $\\gcd(2, 89) = 1$.',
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
    hint:
      'Compare twice each remainder against its modulus ($6$ vs $7$, $8$ vs $9$, $10$ vs $11$). Spot the constant congruence satisfied by $2x$ across all three moduli, then evaluate $x^2 + x$ using modular fractions.',
    keyIdea:
      'Comparing each remainder to half its modulus reveals a single pattern: $2 \\cdot 3 = 6 \\equiv -1 \\pmod{7}$, $2 \\cdot 4 = 8 \\equiv -1 \\pmod{9}$, and $2 \\cdot 5 = 10 \\equiv -1 \\pmod{11}$. Doubling $x$ collapses the CRT system at once and lets us evaluate $x^2 + x$ as a modular fraction.',
    steps: [
      {
        label: '1. Collapse All Three Congruences via 2x ≡ -1',
        math: ['2x \\equiv 6 \\equiv -1 \\pmod{7}, \\qquad 2x \\equiv 8 \\equiv -1 \\pmod{9}, \\qquad 2x \\equiv 10 \\equiv -1 \\pmod{11}'],
        note: 'Because $7, 9, 11$ are pairwise coprime with product $7 \\cdot 9 \\cdot 11 = 693$, Theorem 4.7 merges the three congruences for $2x$ into the single congruence $2x \\equiv -1 \\equiv 692 \\pmod{693}$.',
        isKeyManipulation: true,
        tag: 'collapse',
        chips: [
          { text: '$2x \\equiv -1 \\pmod{693}$', tone: 'blue', tag: 'collapse' },
          { text: '$7 \\cdot 9 \\cdot 11 = 693$', tone: 'gold', tag: 'collapse' },
        ],
      },
      {
        label: '2. Solve for the Smallest Positive x',
        math: ['\\gcd(2, 693) = 1 \\implies x \\equiv \\frac{692}{2} = 346 \\pmod{693}'],
        note: 'Since $693$ is odd, $\\gcd(2, 693) = 1$, so Theorem 4.3 permits dividing $2x \\equiv 692 \\pmod{693}$ by $2$ without changing the modulus, giving the smallest positive solution $x = 346$.',
        tag: 'xval',
        chips: [{ text: '$x = 346$', tone: 'green', tag: 'xval' }],
      },
      {
        label: '3. Evaluate x² + x (mod 693) via Modular Fractions',
        math: [
          'x \\equiv -\\frac{1}{2} \\pmod{693} \\implies x^2 + x \\equiv \\left(-\\frac{1}{2}\\right)^2 - \\frac{1}{2} = -\\frac{1}{4} \\pmod{693}',
          '4 \\cdot 173 = 692 \\equiv -1 \\pmod{693} \\implies -\\frac{1}{4} \\equiv 173 \\pmod{693}',
        ],
        note: 'Computing with $x \\equiv -1/2 \\pmod{693}$ via Lemma 4.12 avoids squaring $346$ directly; solving $4y \\equiv -1 \\equiv 692 \\pmod{693}$ yields $y \\equiv 173 \\pmod{693}$, so the remainder is $173$.',
        tag: 'frac',
        chips: [
          { text: '$x^2 + x \\equiv -\\frac{1}{4} \\equiv 173 \\pmod{693}$', tone: 'violet', tag: 'frac' },
        ],
      },
    ],
    takeaway:
      'Before computing CRT idempotents, check whether an affine combination $ax + b$ shares the same residue across all moduli; when it does, modular fractions also keep follow-up polynomial evaluations small.',
    pitfall:
      'Dividing $2x \\equiv -1 \\pmod{693}$ by $2$ without checking $\\gcd(2, 693) = 1$ (if the product modulus were even, $2x \\equiv -1$ would have no solution), or evaluating $(-1/2)^2 - 1/2 = -1/4$ without verifying $\\gcd(4, 693) = 1$ before converting $-1/4$ back to $173 \\pmod{693}$.',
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
    hint:
      'Because a sum modulo $m$ depends only on the residue classes, replace $\\{r_1, \\dots, r_m\\}$ with $\\{0, 1, \\dots, m - 1\\}$. Evaluate both closed-form sums and check where $\\gcd(2, m) = \\gcd(3, m) = 1$ clears the denominators.',
    keyIdea:
      'The hypothesis $\\gcd(2, m) = \\gcd(3, m) = 1$ is equivalent to $\\gcd(6, m) = 1$, which is precisely the denominator $6$ in the sum-of-squares formula; replacing $\\{r_i\\}$ by the canonical CRS $\\{0, 1, \\dots, m - 1\\}$ turns both congruences into divisibility checks on closed forms.',
    steps: [
      {
        label: '1. First Congruence via Affine Bijection',
        math: ['\\gcd(2, m) = 1 \\implies \\sum_{i=1}^{m} (2r_i + 5) \\equiv \\sum_{k=0}^{m-1} k = \\frac{m(m - 1)}{2} \\equiv 0 \\pmod{m}'],
        note: 'Because $m$ is odd, $\\gcd(2, m) = 1$, so Lemma 4.9(1)–(2) shows that $\\{2r_1 + 5, \\dots, 2r_m + 5\\}$ is also a CRS modulo $m$. Its sum is $\\frac{m(m - 1)}{2}$, which is a multiple of $m$ since $(m - 1)/2 \\in \\mathbb{Z}$.',
        tag: 'linear',
        chips: [{ text: '$\\{2r_i + 5\\} \\text{ is a CRS}$', tone: 'blue', tag: 'linear' }],
      },
      {
        label: '2. Second Congruence: Replace by the Canonical CRS',
        math: ['\\sum_{i=1}^{m} r_i^2 \\equiv \\sum_{k=0}^{m-1} k^2 = \\frac{(m - 1)m(2m - 1)}{6} \\pmod{m}'],
        note: 'By Theorem 4.2(2), squaring depends only on the residue class modulo $m$, so the sum of squares over any CRS is congruent modulo $m$ to $\\sum_{k=0}^{m-1} k^2 = \\frac{(m - 1)m(2m - 1)}{6}$.',
        isKeyManipulation: true,
        tag: 'squares',
        chips: [{ text: '$\\frac{(m-1)m(2m-1)}{6}$', tone: 'gold', tag: 'squares' }],
      },
      {
        label: '3. Cancel 6 Using gcd(6, m) = 1',
        math: ['\\gcd(6, m) = 1,\\; 6 \\mid (m - 1)m(2m - 1) \\implies 6 \\mid (m - 1)(2m - 1) \\implies \\sum_{i=1}^{m} r_i^2 \\equiv 0 \\pmod{m}'],
        note: 'Since $\\gcd(6, m) = 1$, Euclid’s Lemma (Theorem 1.8(d)) implies $6 \\mid (m - 1)(2m - 1)$, so $\\frac{(m - 1)(2m - 1)}{6}$ is an integer and multiplying by $m$ gives $0 \\pmod{m}$.',
        tag: 'euclid',
        chips: [
          { text: '$\\gcd(6, m) = 1$', tone: 'green', tag: 'euclid' },
          { text: '$\\sum r_i^2 \\equiv 0 \\pmod{m}$', tone: 'violet', tag: 'euclid' },
        ],
      },
    ],
    takeaway:
      'Over any CRS modulo $m$, $\\sum r_i \\equiv 0 \\pmod{m}$ whenever $2 \\nmid m$, and $\\sum r_i^2 \\equiv 0 \\pmod{m}$ whenever $\\gcd(6, m) = 1$.',
    pitfall:
      'Treating $\\frac{(m - 1)m(2m - 1)}{6}$ as automatically divisible by $m$ without verifying $\\gcd(6, m) = 1$: whenever $2 \\mid m$ or $3 \\mid m$, part of the factor $m$ cancels into the denominator $6$ (for $m = 3$, $0^2 + 1^2 + 2^2 = 5 \\equiv 2 \\not\\equiv 0 \\pmod{3}$; for $m = 2$, $0^2 + 1^2 = 1 \\not\\equiv 0 \\pmod{2}$).',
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
    hint:
      'Pick a small modulus that drops a variable or compresses powers into a tiny set: reduce the first equation modulo $7$, and check what residues integer cubes leave modulo $9$ in the second.',
    keyIdea:
      'When looking for a modular obstruction, choose a modulus that either drops a term outright or forces high powers into a small subset of residues: mod $7$ removes $7y^2$ in the first equation, and mod $9$ restricts every cube to $\\{-1, 0, 1\\}$ in the second.',
    steps: [
      {
        label: '1. Part 1: Reduce x² - 7y² = 5 Modulo 7',
        math: ['x^2 - 7y^2 = 5 \\implies x^2 \\equiv 5 \\pmod{7}, \\qquad \\{r^2 \\bmod 7 : r \\in \\{0, \\pm 1, \\pm 2, \\pm 3\\}\\} = \\{0, 1, 2, 4\\}'],
        note: 'Reducing modulo $7$ drops the $7y^2$ term and leaves $x^2 \\equiv 5 \\pmod{7}$. Testing the symmetric CRS $\\{0, \\pm 1, \\pm 2, \\pm 3\\}$ shows squares modulo $7$ lie in $\\{0, 1, 2, 4\\}$, excluding $5$.',
        tag: 'mod7',
        chips: [{ text: '$x^2 \\bmod 7 \\in \\{0, 1, 2, 4\\}$', tone: 'blue', tag: 'mod7' }],
      },
      {
        label: '2. Part 2: Restrict Cubes Modulo 9',
        math: ['u = 3q + r \\; (r \\in \\{-1, 0, 1\\}) \\implies u^3 = 27q^3 + 27q^2 r + 9qr^2 + r^3 \\equiv r^3 \\pmod{9}, \\qquad r^3 \\in \\{-1, 0, 1\\}'],
        note: 'Writing any integer as $u = 3q + r$ with $r \\in \\{-1, 0, 1\\}$ makes every cross-term in $(3q + r)^3$ divisible by $9$, so every integer cube is congruent to $-1, 0,$ or $1$ modulo $9$.',
        isKeyManipulation: true,
        tag: 'mod9',
        chips: [{ text: '$u^3 \\bmod 9 \\in \\{-1, 0, 1\\}$', tone: 'gold', tag: 'mod9' }],
      },
      {
        label: '3. Compare Sums of Three Cubes Against 2021 (mod 9)',
        math: ['x^3 + y^3 + z^3 \\bmod 9 \\in \\{-3, -2, -1, 0, 1, 2, 3\\}, \\qquad 2021 \\equiv 2 + 0 + 2 + 1 = 5 \\pmod{9}'],
        note: 'The sum of three numbers in $\\{-1, 0, 1\\}$ can never reach $4$ or $5 \\pmod{9}$. Since $2021 \\equiv 2 + 0 + 2 + 1 = 5 \\pmod{9}$ by Theorem 3.8(a), no integer solution $(x, y, z)$ exists.',
        tag: 'contra9',
        chips: [
          { text: '$2021 \\equiv 5 \\pmod{9}$', tone: 'red', tag: 'contra9' },
          { text: '$\\text{no integer solution}$', tone: 'green', tag: 'contra9' },
        ],
      },
    ],
    takeaway:
      'Standard small-modulus power sets worth knowing cold: $x^2 \\bmod 4 \\in \\{0, 1\\}$, $x^2 \\bmod 8 \\in \\{0, 1, 4\\}$, $x^3 \\bmod 7 \\in \\{0, \\pm 1\\}$, $x^3 \\bmod 9 \\in \\{0, \\pm 1\\}$, and $x^4 \\bmod 16 \\in \\{0, 1\\}$.',
    pitfall:
      'Testing $x^3 + y^3 + z^3 = 2021$ modulo $3$ instead of modulo $9$: modulo $3$, every residue is already a cube ($u^3 \\equiv u \\pmod{3}$), so mod $3$ gives no obstruction at all; moving up to $3^2 = 9$ restricts every cube to $\\{-1, 0, 1\\}$ and exposes the contradiction.',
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
    hint:
      'Split modulo $100$ into modulo $4$ and modulo $25$ via CRT. Modulo $25$, compute small powers of $3$ and $7$ until you hit $\\pm 1 \\pmod{25}$, then lift the pair of remainders back to modulo $100$.',
    keyIdea:
      'Finding the last two digits means working modulo $100 = 4 \\cdot 25$, which splits cleanly by CRT into mod $4$ and mod $25$; modulo $25$, checking small powers of $3$ and $7$ locates powers congruent to $-1$ so the exponent $2026$ drops without invoking Euler’s Theorem.',
    steps: [
      {
        label: '1. Compute Modulo 4',
        math: ['3 \\equiv -1,\\; 7 \\equiv -1 \\pmod{4} \\implies 3^{2026} + 7^{2026} \\equiv (-1)^{2026} + (-1)^{2026} = 2 \\pmod{4}'],
        note: 'Since both $3$ and $7$ are congruent to $-1 \\pmod{4}$ and the exponent $2026$ is even, both powers reduce to $+1 \\pmod{4}$, giving $3^{2026} + 7^{2026} \\equiv 2 \\pmod{4}$.',
        tag: 'mod4',
        chips: [{ text: '$\\equiv 2 \\pmod{4}$', tone: 'blue', tag: 'mod4' }],
      },
      {
        label: '2. Find Powers Congruent to -1 Modulo 25',
        math: [
          '3^3 = 27 \\equiv 2,\\; 3^9 \\equiv 8,\\; 3^{10} \\equiv 24 \\equiv -1 \\pmod{25}; \\qquad 7^2 = 49 \\equiv -1 \\pmod{25}',
          '3^{2026} = (3^{10})^{202} (3^3)^2 \\equiv (-1)^{202} \\cdot 4 = 4, \\qquad 7^{2026} = (7^2)^{1013} \\equiv -1 \\pmod{25}',
        ],
        note: 'Using $3^{10} \\equiv -1 \\pmod{25}$ and $7^2 = 49 \\equiv -1 \\pmod{25}$ reduces both exponents directly: $3^{2026} \\equiv 4$ and $7^{2026} \\equiv -1 \\pmod{25}$, so their sum is $3 \\pmod{25}$.',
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
        note: 'Among the four residues $3 + 25t$ ($t = 0, 1, 2, 3$) modulo $100$, only $78$ is congruent to $2 \\pmod{4}$. By Theorem 4.7, $3^{2026} + 7^{2026} \\equiv 78 \\pmod{100}$, so the last two digits are $78$.',
        tag: 'crt100',
        chips: [{ text: '$\\text{last two digits: } 78$', tone: 'green', tag: 'crt100' }],
      },
    ],
    takeaway:
      'Splitting modulo $100$ into modulo $4$ and modulo $25$ via CRT is usually cleaner than working mod $100$ directly, especially once small powers hitting $\\pm 1 \\pmod{25}$ are spotted.',
    pitfall:
      'Splitting modulo $100$ into non-coprime factors such as $10$ and $10$ (or $2$ and $50$), where coprime CRT fails, or misreading the parity of the quotient in $(7^2)^{1013} \\equiv (-1)^{1013} = -1 \\pmod{25}$ (the odd exponent $1013$ keeps the minus sign).',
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
      'Work through three core modular calculations: (a) Find the remainder when $2^{100}$ is divided by $7$; (b) Solve $4x \\equiv 6 \\pmod{14}$ completely; (c) Find the smallest positive integer $x$ leaving remainder $2$ mod $3$ and remainder $4$ mod $5$.',
    hint:
      'Find a tiny power of $2$ congruent to $1 \\pmod{7}$ for (a), divide the modulus by $\\gcd(4, 14)$ in (b), and notice that both remainders in (c) sit $1$ below their moduli.',
    keyIdea:
      'Each part drills a routine entry move: look for a small power hitting $\\pm 1$ to reduce the exponent in the first part, divide the modulus by $\\gcd(c, m)$ when canceling in the second, and either substitute $x = 5t + 4$ or spot the shared deficit $-1$ in the third.',
    whyItWorks:
      'Most slips in modular arithmetic come from expanding powers instead of reducing modulo a small period, or from canceling a common factor without dividing the modulus. Practicing all three habits on small moduli keeps longer Olympiad calculations reliable.',
    steps: [
      {
        label: '1. Part (a): Reduce the Exponent via 2³ ≡ 1 (mod 7)',
        math: [
          '2^3 = 8 \\equiv 1 \\pmod{7}, \\qquad 100 = 3 \\cdot 33 + 1',
          '2^{100} = (2^3)^{33} \\cdot 2^1 \\equiv 1^{33} \\cdot 2 = 2 \\pmod{7}',
        ],
        note: 'Because $2^3 = 8 \\equiv 1 \\pmod{7}$, writing $100 = 3 \\cdot 33 + 1$ collapses $(2^3)^{33}$ to $1 \\pmod{7}$, leaving $2^{100} \\equiv 2 \\pmod{7}$, so the remainder is $2$.',
        isKeyManipulation: true,
        tag: 'w46-a',
        chips: [{ text: '$2^3 \\equiv 1 \\implies 2^{100} \\equiv 2 \\pmod{7}$', tone: 'blue', tag: 'w46-a' }],
      },
      {
        label: '2. Part (b): Cancel Safely and List Both Solutions Mod 14',
        math: [
          '4x \\equiv 6 \\pmod{14} \\iff 2x \\equiv 3 \\pmod{7} \\iff 2x \\equiv 10 \\pmod{7} \\iff x \\equiv 5 \\pmod{7}',
          'x \\equiv 5 \\text{ or } 12 \\pmod{14} \\qquad (\\gcd(4, 14) = 2 \\text{ solutions mod } 14)',
        ],
        note: 'Dividing $4x \\equiv 6 \\pmod{14}$ by $\\gcd(4, 14) = 2$ shrinks the modulus to $7$ and gives $2x \\equiv 3 \\equiv 10 \\pmod{7}$, hence $x \\equiv 5 \\pmod{7}$. Lifting back modulo $14$ yields the two solutions $x \\equiv 5$ and $x \\equiv 12 \\pmod{14}$.',
        isKeyManipulation: true,
        tag: 'w46-b',
        chips: [{ text: '$x \\equiv 5, 12 \\pmod{14}$', tone: 'gold', tag: 'w46-b' }],
      },
      {
        label: '3. Part (c): Two-Modulus CRT via Substitution or Common Deficit',
        math: [
          'x \\equiv 4 \\pmod{5} \\implies x = 5t + 4 \\equiv 2 \\pmod{3} \\implies 2t + 1 \\equiv 2 \\implies 2t \\equiv 1 \\equiv 4 \\implies t \\equiv 2 \\pmod{3}',
          'x = 5(2) + 4 = 14 \\qquad (\\text{equivalently, } x \\equiv -1 \\pmod{3} \\text{ and } x \\equiv -1 \\pmod{5} \\implies x \\equiv -1 \\equiv 14 \\pmod{15})',
        ],
        note: 'Substituting $x = 5t + 4$ into $x \\equiv 2 \\pmod{3}$ yields $t \\equiv 2 \\pmod{3}$ and $x = 14$. Recognizing that both remainders sit $1$ below their moduli gives $x \\equiv -1 \\equiv 14 \\pmod{15}$ directly.',
        tag: 'w46-c',
        chips: [{ text: '$x = 14$ (smallest positive)', tone: 'green', tag: 'w46-c' }],
      },
    ],
    takeaway:
      'Small powers congruent to $\\pm 1$, safe modulus division by $\\gcd(c, m)$, and checking for a shared deficit before CRT are the three quickest checks in routine modular computations.',
    pitfall:
      'Watch out for three routine slips. First, do not reduce the exponent $100$ modulo $7$ instead of modulo the period $3$, which wrongly gives $2^{100 \\bmod 7} = 2^2 = 4 \\neq 2$.\n\nSecond, do not drop the lift $x \\equiv 12 \\pmod{14}$ after reducing to modulo $7$. Third, report the smallest positive residue $14 \\pmod{15}$ rather than $-1$.',
    relations: [
      { kind: 'requires', target: '4/thm-4.5' },
      { kind: 'requires', target: '4/thm-4.7' },
    ],
  },
];
