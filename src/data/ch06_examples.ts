import type { ProofItemData } from './types';

export const CH06_EXAMPLE_L1_ITEMS: ProofItemData[] = [
  {
    id: 'we-6.17',
    chapter: 6,
    badge: 'WE 6.17',
    title: 'Cube of Divisor Counts via pᵏ-Reduction',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    priority: 'essential',
    source: 'Burton 6.1 #21',
    page: 222,
    statement:
      'Prove that for every positive integer $n \\in \\mathbb{N}$, $\\sum_{d \\mid n} \\tau(d)^3 = \\left(\\sum_{d \\mid n} \\tau(d)\\right)^2$.',
    hint:
      'Check whether both the left-hand side and right-hand side are multiplicative functions of $n$ using Theorem 6.9. Once reduced to a single prime power $n = p^k$, evaluate both sums explicitly as functions of $k$.',
    keyIdea:
      'Both sides are multiplicative functions of $n$ (by Thm 6.9), reducing the identity to a single prime power $n = p^k$, where it becomes Nicomachus’s classical identity $\\sum_{j=1}^{k+1} j^3 = (\\sum_{j=1}^{k+1} j)^2$.',
    steps: [
      {
        label: '1. Establish multiplicativity of both sides',
        whyMove:
          'Proving a divisor-sum identity for general composite $n$ directly is cumbersome; verifying multiplicativity of both sides first lets Theorem 6.9 collapse the entire identity to a single prime power $n = p^k$.',
        lines: [
          {
            math: '\\tau \\text{ multiplicative} \\implies \\tau^3 \\text{ multiplicative} \\xrightarrow{\\text{Thm 6.9}} \\sum_{d \\mid n} \\tau(d)^3 \\text{ and } \\sum_{d \\mid n} \\tau(d) \\text{ are multiplicative}',
            reason: 'Pointwise powers preserve multiplicativity, and Theorem 6.9 transfers multiplicativity to divisor sums.',
          },
          {
            math: '\\gcd(n_1, n_2) = 1 \\implies \\left(\\sum_{d \\mid n_1 n_2} \\tau(d)\\right)^2 = \\left(\\sum_{d \\mid n_1} \\tau(d)\\right)^2 \\left(\\sum_{d \\mid n_2} \\tau(d)\\right)^2',
            reason: 'Squaring a multiplicative function preserves multiplicativity, so both sides of the target identity are multiplicative in $n$.',
            highlight: true,
          },
        ],
        math: ['\\tau^3 * \\mathbf{1} \\text{ and } (\\tau * \\mathbf{1})^2 \\text{ are both multiplicative functions of } n'],
        note: 'Since $\\tau$ is multiplicative, so is $\\tau^3$. By Thm 6.9, both $\\tau^3 * \\mathbf{1}$ and $\\tau * \\mathbf{1}$ are multiplicative, and the pointwise square $(\\tau * \\mathbf{1})^2$ of a multiplicative function is also multiplicative.',
        tag: 'both-mult',
        chips: [{ text: 'Both sides multiplicative', tone: 'blue', tag: 'both-mult' }],
      },
      {
        label: '2. Reduce to a single prime power n = pᵏ',
        whyMove:
          'Because two multiplicative functions agree on all positive integers once they match on every prime power $p^k$ (Def 6.8), specialize to $n = p^k$ so the divisor set becomes a single chain.',
        lines: [
          {
            math: 'd \\mid p^k \\iff d \\in \\{1, p, p^2, \\dots, p^k\\}, \\qquad \\tau(p^{j-1}) = j \\quad (1 \\le j \\le k + 1)',
            reason: 'By unique prime factorization and Theorem 6.2(1), the values $\\tau(d)$ for $d \\mid p^k$ run consecutively from $1$ to $k + 1$.',
            highlight: true,
          },
          {
            math: '\\sum_{d \\mid p^k} \\tau(d)^3 = \\sum_{j=1}^{k+1} j^3, \\qquad \\left(\\sum_{d \\mid p^k} \\tau(d)\\right)^2 = \\left(\\sum_{j=1}^{k+1} j\\right)^2',
            reason: 'Substitute $\\tau(p^{j-1}) = j$ into both divisor sums to reduce the identity to an elementary sum in $k$.',
          },
        ],
        math: ['d \\mid p^k \\iff d = p^{j-1} \\; (1 \\le j \\le k + 1), \\qquad \\tau(p^{j-1}) = j'],
        note: 'Because both sides are multiplicative in $n$, proving equality for every positive integer $n$ reduces completely to checking $n = p^k$ for every prime $p$ and exponent $k \\ge 0$.',
        isKeyManipulation: true,
        tag: 'pk-reduce',
        chips: [{ text: '$\\tau(p^{j-1}) = j$', tone: 'green', tag: 'pk-reduce' }],
      },
      {
        label: '3. Apply Nicomachus’s sum-of-cubes identity',
        whyMove:
          'Evaluate the sum of cubes and the squared triangular sum from $1$ to $k + 1$ using Nicomachus’s identity, then multiply across all exact prime powers dividing $n$.',
        lines: [
          {
            math: '\\sum_{j=1}^{k+1} j^3 = \\left(\\frac{(k+1)(k+2)}{2}\\right)^2 = \\left(\\sum_{j=1}^{k+1} j\\right)^2',
            reason: 'Nicomachus’s sum-of-cubes identity matches both prime-power evaluations for every prime $p$ and $k \\ge 0$.',
            highlight: true,
          },
          {
            math: '\\sum_{d \\mid n} \\tau(d)^3 = \\prod_{p^k \\parallel n} \\sum_{d \\mid p^k} \\tau(d)^3 = \\prod_{p^k \\parallel n} \\left(\\sum_{d \\mid p^k} \\tau(d)\\right)^2 = \\left(\\sum_{d \\mid n} \\tau(d)\\right)^2',
            reason: 'Multiply across all exact prime powers $p^k \\parallel n$ using multiplicativity of both sides.',
          },
        ],
        math: [
          '\\sum_{d \\mid p^k} \\tau(d)^3 = \\sum_{j=1}^{k+1} j^3 = \\left(\\frac{(k+1)(k+2)}{2}\\right)^2 = \\left(\\sum_{j=1}^{k+1} j\\right)^2 = \\left(\\sum_{d \\mid p^k} \\tau(d)\\right)^2',
        ],
        note: 'Nicomachus’s identity turns the prime-power check into $\\sum_{j=1}^{k+1} j^3 = (\\sum_{j=1}^{k+1} j)^2$. Multiplying across all exact prime powers $p^k \\parallel n$ finishes the proof.',
        isKeyManipulation: true,
        tag: 'nicomachus',
        chips: [{ text: '$\\sum_{j=1}^{k+1} j^3 = (\\sum j)^2$', tone: 'gold', tag: 'nicomachus' }],
      },
    ],
    altSolutions: [
      {
        title: "Alt: Direct Induction on ω(n) Without Invoking Theorem 6.9",
        summary: "Peel off one prime power $n = m p^k$ ($p \\nmid m$) at a time, splitting every divisor $d \\mid n$ uniquely as $d_0 p^j$ so both sums factor directly.",
        steps: [
          {
            label: "1. Verify the base case ω(n) = 0 and peel off one prime power",
            whyMove:
              "To prove the identity directly without citing Theorem 6.9, induct on the number of distinct prime factors $\\omega(n)$ and peel off one prime power $p^k \\parallel n$ at a time.",
            lines: [
              {
                math: "n = 1 \\;(\\omega(1) = 0): \\quad \\sum_{d \\mid 1} \\tau(d)^3 = \\tau(1)^3 = 1 = \\bigl(\\tau(1)\\bigr)^2",
                reason: "Confirm the base case $n = 1$, where the only positive divisor is $d = 1$ and $\\tau(1) = 1$."
              },
              {
                math: "n > 1 \\implies n = m \\cdot p^k \\quad (p^k \\parallel n,\\; \\gcd(m, p) = 1,\\; \\omega(m) = \\omega(n) - 1)",
                reason: "Isolate one exact prime power $p^k \\parallel n$ so the cofactor $m = n/p^k$ drops $\\omega$ by $1$."
              },
              {
                math: "d \\mid n \\iff d = d_0 p^j \\quad (\\text{uniquely with } d_0 \\mid m,\\; 0 \\le j \\le k,\\; \\gcd(d_0, p) = 1)",
                reason: "Unique prime factorization splits every divisor of $n = m p^k$ cleanly into its $m$-part and $p$-part.",
                highlight: true
              }
            ],
            math: [
              "n = 1:\\; \\tau(1)^3 = 1 = (\\tau(1))^2; \\qquad n = m \\cdot p^k \\;(\\gcd(m, p) = 1)"
            ],
            note: "For $n = 1$ both sides equal $1$. For $n > 1$, isolate one prime-power factor $p^k \\parallel n$ and set $m = n / p^k$, so $\\omega(m) = \\omega(n) - 1$ and every divisor $d \\mid n$ writes uniquely as $d = d_0 p^j$ with $d_0 \\mid m$ and $0 \\le j \\le k$.",
            tag: "we-6.17-alt-1",
            chips: [
              {
                text: "$d = d_0 p^j$ unique split",
                tone: "blue",
                tag: "we-6.17-alt-1"
              }
            ]
          },
          {
            label: "2. Factor both divisor sums across m and pᵏ",
            whyMove:
              "Use $\\tau(d_0 p^j) = \\tau(d_0)(j + 1)$ to separate the $d_0$-sum from the $j$-sum so both sides break into an $m$-factor times a $p^k$-factor.",
            lines: [
              {
                math: "\\tau(d_0 p^j) = \\tau(d_0)\\,\\tau(p^j) = \\tau(d_0)(j + 1)",
                reason: "Because $\\gcd(d_0, p^j) = 1$, Theorem 6.2(1) splits $\\tau(d_0 p^j)$ multiplicatively."
              },
              {
                math: "\\sum_{d \\mid n} \\tau(d)^3 = \\sum_{d_0 \\mid m} \\sum_{j=0}^k \\tau(d_0)^3 (j + 1)^3 = \\left(\\sum_{d_0 \\mid m} \\tau(d_0)^3\\right) \\left(\\sum_{j=1}^{k+1} j^3\\right)",
                reason: "Factor the double sum over $(d_0, j)$ into the product of two independent sums."
              },
              {
                math: "\\left(\\sum_{d \\mid n} \\tau(d)\\right)^2 = \\left(\\sum_{d_0 \\mid m} \\tau(d_0) \\sum_{j=0}^k (j + 1)\\right)^2 = \\left(\\sum_{d_0 \\mid m} \\tau(d_0)\\right)^2 \\left(\\sum_{j=1}^{k+1} j\\right)^2",
                reason: "Apply the same separation to $\\sum_{d \\mid n} \\tau(d)$ before squaring both factors.",
                highlight: true
              }
            ],
            math: [
              "\\sum_{d \\mid n} \\tau(d)^3 = \\sum_{d_0 \\mid m} \\sum_{j=0}^k \\tau(d_0)^3 (j + 1)^3 = \\left(\\sum_{d_0 \\mid m} \\tau(d_0)^3\\right) \\sum_{j=1}^{k+1} j^3",
              "\\left(\\sum_{d \\mid n} \\tau(d)\\right)^2 = \\left(\\sum_{d_0 \\mid m} \\tau(d_0)\\right)^2 \\left(\\sum_{j=1}^{k+1} j\\right)^2"
            ],
            note: "Because $\\tau(d_0 p^j) = \\tau(d_0)(j + 1)$, both sums separate into the product of the $m$-sum and the $p^k$-sum without needing any general convolution theorem.",
            isKeyManipulation: true,
            tag: "we-6.17-alt-2",
            chips: [
              {
                text: "Product splits cleanly",
                tone: "gold",
                tag: "we-6.17-alt-2"
              }
            ]
          },
          {
            label: "3. Close the induction with Nicomachus’s cube identity",
            lines: [
              {
                math: "\\sum_{d_0 \\mid m} \\tau(d_0)^3 = \\left(\\sum_{d_0 \\mid m} \\tau(d_0)\\right)^2, \\qquad \\sum_{j=1}^{k+1} j^3 = \\left(\\frac{(k + 1)(k + 2)}{2}\\right)^2 = \\left(\\sum_{j=1}^{k+1} j\\right)^2",
                reason: "Combine the induction hypothesis on $m$ with Nicomachus’s sum-of-cubes identity on $p^k$."
              },
              {
                math: "\\sum_{d \\mid n} \\tau(d)^3 = \\left(\\sum_{d_0 \\mid m} \\tau(d_0)\\right)^2 \\left(\\sum_{j=1}^{k+1} j\\right)^2 = \\left(\\sum_{d \\mid n} \\tau(d)\\right)^2",
                reason: "Multiplying the two equalities closes the induction on $\\omega(n)$ for all $n \\in \\mathbb{N}$.",
                highlight: true
              }
            ],
            math: [
              "\\sum_{j=1}^{k+1} j^3 = \\left(\\frac{(k + 1)(k + 2)}{2}\\right)^2 = \\left(\\sum_{j=1}^{k+1} j\\right)^2"
            ],
            note: "Applying the induction hypothesis on $m$ and Nicomachus’s identity on the $p^k$ factor shows that both factored products are identical, completing the induction on $\\omega(n)$.",
            tag: "we-6.17-alt-3",
            chips: [
              {
                text: "Induction on $\\omega(n)$ closes",
                tone: "green",
                tag: "we-6.17-alt-3"
              }
            ]
          }
        ]
      }
    ],
    takeaway:
      'Whenever a divisor-sum identity is built from multiplicative functions, prove both sides are multiplicative via Thm 6.9 and verify the identity on a single prime power $p^k$ rather than expanding on general $n$.',
    pitfall:
      'Do not write $\\tau(p^k)^3 = (k + 1)^3$ and drop the divisor sum, and do not assume that $\\sum_{d \\mid n} f(d)^3 = \\bigl(\\sum_{d \\mid n} f(d)\\bigr)^2$ holds for an arbitrary multiplicative function $f$.\n\nThe identity relies specifically on $\\tau(p^i) = i + 1$ running through $1, 2, \\dots, k + 1$. Replacing $\\tau$ by $\\sigma$ fails already at $n = 2$, since $1^3 + 3^3 = 28 \\neq 16 = (1 + 3)^2$.',
    relations: [
      { kind: 'requires', target: '6/def-6.8' },
      { kind: 'requires', target: '6/thm-6.9' },
    ],
  },
  {
    id: 'we-6.18',
    chapter: 6,
    badge: 'WE 6.18',
    title: "Liouville's λ(n), Square Indicators, and τ(n²)",
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    priority: 'essential',
    source: 'Burton 6.1 #20, 6.2 #7',
    page: 223,
    statement:
      'Define **Liouville’s function** $\\lambda(n) = (-1)^{\\Omega(n)}$, where $\\Omega(n)$ counts prime factors with multiplicity (so $\\lambda(1) = 1$). Prove that for every $n \\in \\mathbb{N}$: (a) $\\sum_{d \\mid n} \\lambda(d) = \\begin{cases} 1 & \\text{if } n \\text{ is a perfect square,} \\\\ 0 & \\text{otherwise;} \\end{cases}$ (b) $\\sum_{d \\mid n} 2^{\\omega(d)} = \\tau(n^2)$, where $\\omega(d)$ is the number of distinct prime factors of $d$.',
    hint:
      'Verify that $\\lambda(n)$ and $2^{\\omega(n)}$ are multiplicative so Theorem 6.9 restricts both identities to a single prime power $n = p^k$. Pay close attention to the $i = 0$ divisor $d = 1$ in part (b).',
    keyIdea:
      'Both $\\lambda(n)$ and $2^{\\omega(n)}$ are multiplicative, so by Thm 6.9 we check each divisor sum on $n = p^k$: $\\sum_{i=0}^k (-1)^i$ alternates $1, 0, 1, 0, \\dots$, while $1 + 2k = \\tau(p^{2k})$.',
    steps: [
      {
        label: '1. Verify multiplicativity of λ and the weight in ω',
        whyMove:
          'Check multiplicativity of the summands $\\lambda(d)$ and $2^{\\omega(d)}$ first: Theorem 6.9 then converts both global divisor sums into quick one-prime checks on $n = p^k$.',
        lines: [
          {
            math: '\\lambda(1) = 1,\\qquad \\Omega(mn) = \\Omega(m) + \\Omega(n) \\implies \\lambda(mn) = (-1)^{\\Omega(m) + \\Omega(n)} = \\lambda(m)\\lambda(n)',
            reason: 'Prime-factor multiplicity $\\Omega$ is completely additive with $\\lambda(1) = 1$, so $\\lambda = (-1)^{\\Omega}$ is completely multiplicative.',
          },
          {
            math: '2^{\\omega(1)} = 1,\\qquad \\gcd(m, n) = 1 \\implies \\omega(mn) = \\omega(m) + \\omega(n) \\implies 2^{\\omega(mn)} = 2^{\\omega(m)} 2^{\\omega(n)}',
            reason: 'Coprime integers share no prime factors (and $\\omega(1) = 0$), so $\\omega$ is additive on coprime inputs and $2^{\\omega}$ is multiplicative.',
          },
          {
            math: '\\sum_{d \\mid n} \\lambda(d) \\text{ and } \\sum_{d \\mid n} 2^{\\omega(d)} \\text{ are multiplicative in } n',
            reason: 'By Theorem 6.9, summing any multiplicative function over divisors produces a multiplicative function.',
            highlight: true,
          },
        ],
        math: [
          '\\Omega(mn) = \\Omega(m) + \\Omega(n) \\implies \\lambda(mn) = \\lambda(m)\\lambda(n) \\;\\text{(completely mult.)}',
          '\\gcd(m, n) = 1 \\implies \\omega(mn) = \\omega(m) + \\omega(n) \\implies 2^{\\omega(mn)} = 2^{\\omega(m)} 2^{\\omega(n)}',
        ],
        note: 'By Thm 6.9, both divisor sums $\\sum_{d \\mid n} \\lambda(d)$ and $\\sum_{d \\mid n} 2^{\\omega(d)}$ are multiplicative functions of $n$, reducing both parts to a single prime power $n = p^k$.',
        tag: 'mult-check',
        chips: [{ text: '$\\lambda, 2^{\\omega}$ multiplicative', tone: 'blue', tag: 'mult-check' }],
      },
      {
        label: '2. Part (a): Evaluate ∑ λ(d) on pᵏ to detect squares',
        whyMove:
          'Evaluate $\\sum_{d \\mid p^k} \\lambda(d)$ as an alternating geometric sum: any single odd exponent $k$ zeroes out the prime-power factor and collapses the full product to $0$.',
        lines: [
          {
            math: '\\lambda(p^i) = (-1)^{\\Omega(p^i)} = (-1)^i \\qquad (0 \\le i \\le k)',
            reason: 'A prime power $p^i$ has $\\Omega(p^i) = i$ prime factors counted with multiplicity.',
          },
          {
            math: '\\sum_{d \\mid p^k} \\lambda(d) = \\sum_{i=0}^k (-1)^i = \\begin{cases} 1 & \\text{if } k \\text{ is even,} \\\\ 0 & \\text{if } k \\text{ is odd} \\end{cases}',
            reason: 'Consecutive signs cancel in pairs, leaving $1$ for an odd count $k + 1$ of terms and $0$ for an even count.',
            highlight: true,
          },
          {
            math: '\\sum_{d \\mid n} \\lambda(d) = \\prod_{p^k \\parallel n} \\left(\\sum_{d \\mid p^k} \\lambda(d)\\right) = \\begin{cases} 1 & \\text{if every } k \\text{ is even (} n \\text{ is a square),} \\\\ 0 & \\text{otherwise} \\end{cases}',
            reason: 'The product of $0$s and $1$s equals $1$ precisely when every exact prime exponent $k$ is even.',
            highlight: true,
          },
        ],
        math: ['\\sum_{d \\mid p^k} \\lambda(d) = \\sum_{i=0}^k (-1)^i = \\begin{cases} 1 & \\text{if } k \\text{ is even,} \\\\ 0 & \\text{if } k \\text{ is odd} \\end{cases}'],
        note: 'Multiplying across all exact prime powers $p^k \\parallel n$, the product equals $1$ if and only if every exponent $k$ is even (that is, $n$ is a perfect square), and $0$ otherwise.',
        isKeyManipulation: true,
        tag: 'liouville-sq',
        chips: [{ text: '$\\sum_{d \\mid n} \\lambda(d) = 1$ iff $n$ is a square', tone: 'green', tag: 'liouville-sq' }],
      },
      {
        label: '3. Part (b): Evaluate the distinct-prime sum on pᵏ to obtain τ(p²ᵏ)',
        whyMove:
          'Split off the $i = 0$ divisor $d = 1$ before summing $2^{\\omega(p^i)}$, because $\\omega(1) = 0$ whereas every higher power $p^i$ ($i \\ge 1$) still has only $\\omega(p^i) = 1$ distinct prime.',
        lines: [
          {
            math: '\\omega(1) = 0 \\implies 2^{\\omega(1)} = 1; \\qquad i \\ge 1 \\implies \\omega(p^i) = 1 \\implies 2^{\\omega(p^i)} = 2',
            reason: 'Distinguish the empty prime set at $i = 0$ from the single distinct prime $\\{p\\}$ for all $i \\ge 1$.',
          },
          {
            math: '\\sum_{d \\mid p^k} 2^{\\omega(d)} = 2^{\\omega(1)} + \\sum_{i=1}^k 2^{\\omega(p^i)} = 1 + \\sum_{i=1}^k 2 = 2k + 1 = \\tau(p^{2k})',
            reason: 'Add the $k$ copies of $2$ to the leading $1$ and match $2k + 1$ with $\\tau(p^{2k})$ by Theorem 6.2(1).',
            highlight: true,
          },
          {
            math: '\\gcd(m, n) = 1 \\implies \\tau((mn)^2) = \\tau(m^2)\\tau(n^2) \\implies \\sum_{d \\mid n} 2^{\\omega(d)} = \\tau(n^2) \\;\\forall n \\in \\mathbb{N}',
            reason: 'Both $\\sum_{d \\mid n} 2^{\\omega(d)}$ and $n \\mapsto \\tau(n^2)$ are multiplicative and agree on all prime powers $p^k$, so they agree everywhere.',
          },
        ],
        math: ['\\sum_{d \\mid p^k} 2^{\\omega(d)} = 2^{\\omega(1)} + \\sum_{i=1}^k 2^{\\omega(p^i)} = 1 + \\sum_{i=1}^k 2^1 = 2k + 1 = \\tau(p^{2k})'],
        note: 'Every prime power $p^i$ with $i \\ge 1$ has exactly $\\omega(p^i) = 1$ distinct prime factor, whereas $\\omega(1) = 0$. Since $n \\mapsto \\tau(n^2)$ is also multiplicative ($\\tau((mn)^2) = \\tau(m^2)\\tau(n^2)$ for coprime $m, n$), $\\sum_{d \\mid n} 2^{\\omega(d)} = \\tau(n^2)$ for all $n$.',
        isKeyManipulation: true,
        tag: 'two-omega',
        chips: [{ text: '$\\sum_{d \\mid n} 2^{\\omega(d)} = \\tau(n^2)$', tone: 'gold', tag: 'two-omega' }],
      },
    ],
    altSolutions: [
      {
        title: "Alt (Part b): Bijective Pairing of Coprime Divisor Pairs with Divisors of n²",
        summary: "Interpret $\\sum_{d \\mid n} 2^{\\omega(d)}$ as counting ordered coprime pairs $(a, b)$ with $ab \\mid n$, then map $(a, b) \\mapsto a \\cdot (n/b)$ bijectively onto all divisors of $n^2$.",
        steps: [
          {
            label: "1. Count ordered coprime pairs (a, b) with ab | n",
            whyMove:
              "Give $2^{\\omega(d)}$ a direct combinatorial meaning: assigning each of the $\\omega(d)$ prime powers of $d$ to either $a$ or $b$ turns the sum into a count of coprime divisor pairs $(a, b)$.",
            lines: [
              {
                math: "d = \\prod_{t=1}^{\\omega(d)} p_t^{c_t} \\implies \\#\\{(a, b) \\in \\mathbb{N}^2 : ab = d,\\; \\gcd(a, b) = 1\\} = 2^{\\omega(d)}",
                reason: "Coprimality forces each prime power $p_t^{c_t} \\parallel d$ to go wholly to $a$ or wholly to $b$, giving $2$ choices per prime."
              },
              {
                math: "\\sum_{d \\mid n} 2^{\\omega(d)} = \\#\\{(a, b) \\in \\mathbb{N}^2 : ab \\mid n,\\; \\gcd(a, b) = 1\\}",
                reason: "Summing over all divisors $d \\mid n$ partitions the coprime pairs $(a, b)$ with $ab \\mid n$ by their product $d = ab$.",
                highlight: true
              }
            ],
            math: [
              "\\#\\{(a, b) \\in \\mathbb{N}^2 : ab = d,\\; \\gcd(a, b) = 1\\} = 2^{\\omega(d)} \\implies \\sum_{d \\mid n} 2^{\\omega(d)} = \\#\\{(a, b) : ab \\mid n,\\; \\gcd(a, b) = 1\\}"
            ],
            note: "For any fixed divisor $d \\mid n$, choosing a coprime factorization $d = ab$ means sending each of the $\\omega(d)$ prime-power factors $p^e \\parallel d$ entirely to $a$ or entirely to $b$, giving $2^{\\omega(d)}$ ordered pairs.",
            tag: "we-6.18-alt-1",
            chips: [
              {
                text: "Coprime split count $= 2^{\\omega(d)}$",
                tone: "blue",
                tag: "we-6.18-alt-1"
              }
            ]
          },
          {
            label: "2. Construct the bijection Φ(a, b) = a · (n / b) onto divisors of n²",
            whyMove:
              "Map $(a, b)$ to $a(n/b)$ so the coprime pair shifts each prime exponent $e = v_p(n)$ either up by $v_p(a)$ or down by $v_p(b)$, covering the full interval $[0, 2e]$ for divisors of $n^2$.",
            lines: [
              {
                math: "\\Phi(a, b) := a \\cdot \\frac{n}{b} \\qquad \\left(a \\mid n,\\; \\frac{n}{b} \\mid n \\implies \\Phi(a, b) \\mid n^2\\right)",
                reason: "Since both $a$ and $n/b$ are positive divisors of $n$, their product $t = a(n/b)$ divides $n^2$."
              },
              {
                math: "v_p(\\Phi(a, b)) = v_p(n) + v_p(a) - v_p(b), \\qquad \\min\\bigl(v_p(a), v_p(b)\\bigr) = 0,\\; v_p(a) + v_p(b) \\le v_p(n)",
                reason: "Coprimality $\\gcd(a, b) = 1$ means at most one of $v_p(a), v_p(b)$ is nonzero, while $ab \\mid n$ caps it at $v_p(n)$.",
                highlight: true
              }
            ],
            math: [
              "\\Phi(a, b) := a \\cdot \\frac{n}{b} \\mid n^2, \\qquad v_p(\\Phi(a, b)) = v_p(n) + v_p(a) - v_p(b)"
            ],
            note: "Since $b \\mid n$, the quotient $n/b$ is a positive integer dividing $n$, so $t = a(n/b)$ divides $n^2$. At every prime $p^e \\parallel n$, coprimality $\\gcd(a, b) = 1$ means at most one of $v_p(a), v_p(b)$ is nonzero, while $ab \\mid n$ keeps $v_p(a), v_p(b) \\le e$.",
            isKeyManipulation: true,
            tag: "we-6.18-alt-2",
            chips: [
              {
                text: "$t = a(n/b) \\mid n^2$",
                tone: "violet",
                tag: "we-6.18-alt-2"
              }
            ]
          },
          {
            label: "3. Recover (a, b) uniquely from any divisor t | n²",
            lines: [
              {
                math: "e := v_p(n) \\implies v_p(a) = \\max\\bigl(v_p(t) - e,\\, 0\\bigr), \\qquad v_p(b) = \\max\\bigl(e - v_p(t),\\, 0\\bigr)",
                reason: "Compare $v_p(t) \\in [0, 2e]$ against $e$: excess above $e$ fixes $v_p(a)$ and deficit below $e$ fixes $v_p(b)$ uniquely."
              },
              {
                math: "\\sum_{d \\mid n} 2^{\\omega(d)} = \\#\\{t \\in \\mathbb{N} : t \\mid n^2\\} = \\tau(n^2)",
                reason: "Because $\\Phi$ has a well-defined two-sided inverse, both finite sets have equal cardinality $\\tau(n^2)$.",
                highlight: true
              }
            ],
            math: [
              "v_p(t) \\ge e \\implies v_p(a) = v_p(t) - e,\\; v_p(b) = 0; \\qquad v_p(t) < e \\implies v_p(a) = 0,\\; v_p(b) = e - v_p(t)",
              "\\sum_{d \\mid n} 2^{\\omega(d)} = \\#\\{t : t \\mid n^2\\} = \\tau(n^2)"
            ],
            note: "Given any divisor $t \\mid n^2$, every exponent $0 \\le v_p(t) \\le 2e$ recovers $v_p(a) = \\max(v_p(t) - e, 0)$ and $v_p(b) = \\max(e - v_p(t), 0)$ uniquely. Thus $\\Phi$ is a bijection and both counts equal $\\tau(n^2)$.",
            tag: "we-6.18-alt-3",
            chips: [
              {
                text: "Bijection proves $\\tau(n^2)$",
                tone: "green",
                tag: "we-6.18-alt-3"
              }
            ]
          }
        ]
      }
    ],
    takeaway:
      'Note the subtle edge value at $i = 0$: $\\omega(1) = 0 \\implies 2^{\\omega(1)} = 1$, while $\\omega(p^i) = 1 \\implies 2^{\\omega(p^i)} = 2$ for all $i \\ge 1$. Also remember $2^{\\omega(d)} = \\sum_{c \\mid d} \\mu(c)^2 = (|\\mu| * \\mathbf{1})(d)$, giving $\\tau(n^2) = (|\\mu| * \\tau)(n)$.',
    pitfall:
      'Watch out for two prime-power slips: treating $2^{\\omega(p^i)}$ as $2^i$, when $\\omega(p^i) = 1$ counts distinct primes rather than multiplicity like $\\Omega(p^i) = i$, and setting $2^{\\omega(1)} = 2$ instead of $2^0 = 1$ at $i = 0$.\n\nAlso keep Liouville’s $\\lambda(n) = (-1)^{\\Omega(n)}$ separate from $\\mu(n)$: $\\lambda(4) = +1$, whereas $\\mu(4) = 0$.',
    relations: [
      { kind: 'requires', target: '6/def-6.8' },
      { kind: 'requires', target: '6/thm-6.9' },
    ],
  },
  {
    id: 'we-6.19',
    chapter: 6,
    badge: 'WE 6.19',
    title: 'Multiplicatively Perfect Numbers',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    source: 'Burton 11.2 #11',
    page: 223,
    statement:
      'A positive integer $n$ is called **multiplicatively perfect** if the product of all its positive divisors equals $n^2$, i.e., $\\prod_{d \\mid n} d = n^2$ (equivalently, the product of all proper divisors of $n$ equals $n$). Characterize all multiplicatively perfect numbers.',
    hint:
      'Express the product of all positive divisors $\\prod_{d \\mid n} d$ in terms of $\\tau(n)$ using Theorem 6.3(1), then equate it to $n^2$. Remember to check the special base $n = 1$ separately before comparing exponents.',
    keyIdea:
      'Replace $\\prod_{d \\mid n} d$ by $n^{\\tau(n)/2}$ (Thm 6.3), turning the multiplicative condition immediately into $\\tau(n) = 4$ (plus the degenerate $n = 1$).',
    steps: [
      {
        label: '1. Substitute the divisor-product formula from Thm 6.3(1)',
        whyMove:
          'Replace the variable-length product $\\prod_{d \\mid n} d$ with the closed-form power $n^{\\tau(n)/2}$ from Theorem 6.3(1) so the condition becomes a single exponential equation in $n$ and $\\tau(n)$.',
        lines: [
          {
            math: '\\prod_{d \\mid n} d = n^{\\tau(n)/2} \\implies \\left(\\prod_{d \\mid n} d = n^2 \\iff n^{\\tau(n)/2} = n^2\\right)',
            reason: 'Apply the complementary-pairing product formula (Thm 6.3(1)) to eliminate the product over divisors.',
            highlight: true,
          },
          {
            math: 'n = 1:\\quad \\prod_{d \\mid 1} d = 1 = 1^2 \\;\\checkmark \\qquad (\\text{check } n = 1 \\text{ before comparing exponents})',
            reason: 'Base $1$ satisfies $1^{\\tau(1)/2} = 1 = 1^2$ even when the exponents differ, so test $n = 1$ separately first.',
          },
        ],
        math: ['\\prod_{d \\mid n} d = n^2 \\iff n^{\\tau(n)/2} = n^2'],
        note: 'Handle the base $n = 1$ separately first: $1^{\\tau(1)/2} = 1 = 1^2$, so $n = 1$ satisfies $\\prod_{d\\mid 1} d = 1^2$ (note: if the problem defines proper-divisor product $= n$ with $n > 1$, $n = 1$ is excluded as the empty product).',
        tag: 'prod-eq',
        chips: [{ text: '$n^{\\tau(n)/2} = n^2$', tone: 'blue', tag: 'prod-eq' }],
      },
      {
        label: '2. Equate exponents for n > 1 to obtain τ(n) = 4',
        whyMove:
          'Restrict to $n > 1$ so powers of $n$ are strictly increasing with the exponent; equating exponents then reduces the entire problem to classifying numbers with $\\tau(n) = 4$.',
        lines: [
          {
            math: 'n > 1 \\implies \\left(n^{\\tau(n)/2} = n^2 \\iff \\frac{\\tau(n)}{2} = 2 \\iff \\tau(n) = 4\\right)',
            reason: 'For $n > 1$, equal powers of $n$ must carry equal exponents, letting us equate $\\tau(n)/2$ and $2$.',
            highlight: true,
          },
          {
            math: 'n = \\prod_{p^e \\parallel n} p^e \\implies \\prod_{p^e \\parallel n} (e + 1) = 4 \\qquad (e + 1 \\ge 2)',
            reason: 'Substitute the prime-power formula for $\\tau(n)$ (Thm 6.2(1)) with every factor at least $2$.',
          },
        ],
        math: ['n > 1:\\quad \\frac{\\tau(n)}{2} = 2 \\iff \\tau(n) = 4 = \\prod_{p^e \\parallel n} (e + 1)'],
        note: 'Because $n > 1$, powers of $n$ grow strictly with the exponent, so exponents must match: $\\tau(n) = 4$.',
        isKeyManipulation: true,
        tag: 'tau-4',
        chips: [{ text: '$\\tau(n) = 4$', tone: 'green', tag: 'tau-4' }],
      },
      {
        label: '3. Classify all factorizations of 4 into integers ≥ 2',
        whyMove:
          'Factor $4$ into integers $\\ge 2$ in every possible way ($4$ and $2 \\cdot 2$); subtracting $1$ from each factor yields every admissible prime-exponent signature.',
        lines: [
          {
            math: '4 = 4 \\implies \\text{one prime with } e + 1 = 4 \\implies e = 3 \\implies n = p^3 \\quad (p \\text{ prime})',
            reason: 'A single factor of $4$ corresponds to one prime raised to the third power.',
          },
          {
            math: '4 = 2 \\cdot 2 \\implies \\text{two distinct primes with } e + 1 = 2 \\implies e = 1 \\implies n = pq \\quad (p < q \\text{ primes})',
            reason: 'Splitting $4 = 2 \\cdot 2$ gives two distinct primes each appearing to the first power.',
          },
          {
            math: '\\text{Solutions: } n = 1, \\quad n = p^3 \\; (p \\text{ prime}), \\quad \\text{or } n = pq \\; (p < q \\text{ distinct primes})',
            reason: 'Combine the degenerate base $n = 1$ with the two $\\tau(n) = 4$ families for the complete characterization.',
            highlight: true,
          },
        ],
        math: [
          '4 = 4 \\implies e = 3 \\implies n = p^3 \\; (p \\text{ prime})',
          '4 = 2 \\cdot 2 \\implies \\text{both exponents equal } 1 \\implies n = pq \\; (p < q \\text{ distinct primes})',
        ],
        note: 'Thus the complete list of solutions to $\\prod_{d \\mid n} d = n^2$ is $n = 1$, every cube of a prime $p^3$ ($8, 27, 125, \\dots$), and every product of two distinct primes $pq$ ($6, 10, 14, 15, \\dots$).',
        isKeyManipulation: true,
        tag: 'classify-4',
        chips: [{ text: '$n \\in \\{1\\} \\cup \\{p^3\\} \\cup \\{pq\\}$', tone: 'gold', tag: 'classify-4' }],
      },
    ],
    takeaway:
      'Always check the degenerate base $n = 1$ separately whenever equating exponents in $n^A = n^B$, since $1^A = 1^B$ holds even when $A \\ne B$.',
    pitfall:
      'Equating exponents in $n^{\\tau(n)/2} = n^2$ is valid only for $n > 1$: $n = 1$ satisfies $\\prod_{d \\mid 1} d = 1 = 1^2$ even though $\\tau(1) = 1 \\neq 4$ (and if a problem explicitly requires $n > 1$ via proper divisors, verify whether $n = 1$ is excluded). Also do not forget the prime-cube family $n = p^3$ alongside $n = pq$.',
    relations: [
      { kind: 'requires', target: '6/thm-6.2' },
      { kind: 'requires', target: '6/thm-6.3' },
    ],
  },
  {
    id: 'we-6.20',
    chapter: 6,
    badge: 'WE 6.20',
    title: 'Convolution & Möbius Identities',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    priority: 'essential',
    source: 'MONT / Burton 6.1 #23 & 7.4 #3',
    page: 224,
    statement:
      'Prove that for every positive integer $n \\in \\mathbb{N}$: (a) $\\sum_{d \\mid n} \\frac{\\mu(d)^2}{\\varphi(d)} = \\frac{n}{\\varphi(n)}$; (b) $\\sum_{d \\mid n} \\sigma(d) = \\sum_{d \\mid n} \\frac{n}{d}\\,\\tau(d)$.',
    hint:
      'For (a), check multiplicativity and notice that $\\mu(d)^2$ drops every divisor divisible by $p^2$ on $n = p^k$. For (b), write both sides in Dirichlet convolution notation and apply associativity.',
    keyIdea:
      'For (a), use multiplicativity and square-free truncation on $p^k$ to get $1 + \\frac{1}{p-1} = \\frac{p}{p-1}$; for (b), translate both sides into Dirichlet convolution and apply associativity $(\\operatorname{id} * \\mathbf{1}) * \\mathbf{1} = \\operatorname{id} * (\\mathbf{1} * \\mathbf{1})$.',
    steps: [
      {
        label: '1. Part (a): Multiplicativity reduces LHS to prime powers pᵏ',
        whyMove:
          'Both $\\sum_{d \\mid n} \\mu(d)^2/\\varphi(d)$ and $n/\\varphi(n)$ are built from multiplicative functions; establishing multiplicativity first collapses part (a) to a single prime power $n = p^k$.',
        lines: [
          {
            math: '\\mu^2 \\text{ multiplicative},\\; \\varphi \\text{ multiplicative and } \\varphi(d) \\ge 1 \\implies \\frac{\\mu^2}{\\varphi} \\text{ is multiplicative}',
            reason: 'Quotients of multiplicative functions with nonvanishing denominator remain multiplicative.',
          },
          {
            math: 'F(n) := \\sum_{d \\mid n} \\frac{\\mu(d)^2}{\\varphi(d)} \\xrightarrow{\\text{Thm 6.9}} F \\text{ multiplicative}; \\qquad G(n) := \\frac{n}{\\varphi(n)} \\text{ multiplicative}',
            reason: 'Theorem 6.9 makes the divisor sum $F$ multiplicative, while $G = \\operatorname{id}/\\varphi$ is also multiplicative.',
            highlight: true,
          },
        ],
        math: ['F(n) := \\sum_{d \\mid n} \\frac{\\mu(d)^2}{\\varphi(d)} \\text{ is multiplicative (Thm 6.9)}, \\qquad G(n) := \\frac{n}{\\varphi(n)} \\text{ is multiplicative}'],
        note: 'Since $\\mu^2$ and $\\varphi$ are multiplicative and $\\varphi(d) \\ge 1$, the quotient $\\mu^2/\\varphi$ is multiplicative; hence its divisor sum $F$ is multiplicative.',
        tag: 'part-a-mult',
        chips: [{ text: '$F, G \\text{ multiplicative}$', tone: 'blue', tag: 'part-a-mult' }],
      },
      {
        label: '2. Part (a): Evaluate F(pᵏ) with square-free truncation',
        whyMove:
          'Because $\\mu(p^i)^2 = 0$ for all $i \\ge 2$, the divisor sum $F(p^k)$ truncates after $d = 1$ and $d = p$, producing a two-term fraction that matches $p^k/\\varphi(p^k)$.',
        lines: [
          {
            math: 'k = 0:\\; F(1) = \\frac{1}{1} = 1 = G(1); \\qquad k \\ge 1:\\; \\mu(p^i)^2 = 0 \\; (i \\ge 2)',
            reason: 'Verify $n = 1$ directly and note that every divisor $p^i$ with $i \\ge 2$ vanishes by Def 6.13.',
          },
          {
            math: 'F(p^k) = \\frac{\\mu(1)^2}{\\varphi(1)} + \\frac{\\mu(p)^2}{\\varphi(p)} = 1 + \\frac{1}{p - 1} = \\frac{p}{p - 1}',
            reason: 'Substitute $\\mu(1)^2 = \\mu(p)^2 = 1$, $\\varphi(1) = 1$, and $\\varphi(p) = p - 1$, then combine over $p - 1$.',
          },
          {
            math: 'G(p^k) = \\frac{p^k}{\\varphi(p^k)} = \\frac{p^k}{p^{k-1}(p - 1)} = \\frac{p}{p - 1} = F(p^k) \\implies F(n) = \\frac{n}{\\varphi(n)}',
            reason: 'Cancel $p^{k-1}$ in $G(p^k)$; agreement on all prime powers extends to all $n \\in \\mathbb{N}$ by multiplicativity.',
            highlight: true,
          },
        ],
        math: ['F(p^k) = \\frac{\\mu(1)^2}{\\varphi(1)} + \\frac{\\mu(p)^2}{\\varphi(p)} + 0 = 1 + \\frac{1}{p - 1} = \\frac{p}{p - 1} = \\frac{p^k}{p^{k-1}(p-1)} = \\frac{p^k}{\\varphi(p^k)}'],
        note: 'All terms $p^i$ with $i \\ge 2$ vanish because $\\mu(p^i) = 0$ (and at $k = 0$, $F(1) = G(1) = 1$). Thus $F(p^k) = G(p^k)$ for all $k \\ge 0$, proving $F(n) = n/\\varphi(n)$ for every $n \\in \\mathbb{N}$.',
        isKeyManipulation: true,
        tag: 'part-a-pk',
        chips: [{ text: '$1 + \\frac{1}{p-1} = \\frac{p}{p-1}$', tone: 'green', tag: 'part-a-pk' }],
      },
      {
        label: '3. Part (b): One-line Dirichlet convolution proof',
        whyMove:
          'Translate both sides of part (b) into the Dirichlet ring $(\\mathcal{A}, +, *)$ using $\\sigma = \\operatorname{id} * \\mathbf{1}$ and $\\tau = \\mathbf{1} * \\mathbf{1}$, where associativity and commutativity of $*$ make the identity transparent in one algebraic chain.',
        lines: [
          {
            math: '\\sum_{d \\mid n} \\sigma(d) = (\\sigma * \\mathbf{1})(n), \\qquad \\sigma = \\operatorname{id} * \\mathbf{1}, \\qquad \\tau = \\mathbf{1} * \\mathbf{1}',
            reason: 'Rewrite the divisor sums using the Dirichlet convolution dictionary (Def 6.11 and Thm 6.16).',
          },
          {
            math: '\\sigma * \\mathbf{1} = (\\operatorname{id} * \\mathbf{1}) * \\mathbf{1} = \\operatorname{id} * (\\mathbf{1} * \\mathbf{1}) = \\operatorname{id} * \\tau = \\tau * \\operatorname{id}',
            reason: 'Apply associativity and commutativity of Dirichlet convolution (Thm 6.12).',
            highlight: true,
          },
          {
            math: '(\\tau * \\operatorname{id})(n) = \\sum_{d \\mid n} \\tau(d)\\,\\operatorname{id}\\!\\left(\\frac{n}{d}\\right) = \\sum_{d \\mid n} \\frac{n}{d}\\,\\tau(d)',
            reason: 'Expand the final convolution back into summation form to match the right-hand side.',
            highlight: true,
          },
        ],
        math: ['\\text{LHS} = (\\sigma * \\mathbf{1})(n) = \\bigl((\\operatorname{id} * \\mathbf{1}) * \\mathbf{1}\\bigr)(n) = \\bigl(\\operatorname{id} * (\\mathbf{1} * \\mathbf{1})\\bigr)(n) = (\\tau * \\operatorname{id})(n) = \\sum_{d \\mid n} \\frac{n}{d}\\,\\tau(d)'],
        note: 'Commutativity and associativity of Dirichlet convolution (Thm 6.12) turn $\\operatorname{id} * \\tau$ into $\\tau * \\operatorname{id} = \\sum_{d \\mid n} \\tau(d)\\,(n/d)$, eliminating double-sum index chasing in a single algebraic chain.',
        isKeyManipulation: true,
        tag: 'part-b-conv',
        chips: [{ text: '$\\sigma * \\mathbf{1} = \\operatorname{id} * \\tau$', tone: 'gold', tag: 'part-b-conv' }],
      },
      {
        label: '4. Sanity check on n = 6',
        lines: [
          {
            math: '\\text{LHS}(6) = \\sigma(1) + \\sigma(2) + \\sigma(3) + \\sigma(6) = 1 + 3 + 4 + 12 = 20',
            reason: 'Evaluate the divisor sum of $\\sigma$ directly over the four divisors $\\{1, 2, 3, 6\\}$ of $6$.',
          },
          {
            math: '\\text{RHS}(6) = \\frac{6}{1}\\tau(1) + \\frac{6}{2}\\tau(2) + \\frac{6}{3}\\tau(3) + \\frac{6}{6}\\tau(6) = 6(1) + 3(2) + 2(2) + 1(4) = 20',
            reason: 'Confirm that the weighted $\\tau$-sum reaches the same total $20$ on the composite test value $n = 6$.',
            highlight: true,
          },
        ],
        math: ['\\text{LHS}(6) = \\sigma(1)+\\sigma(2)+\\sigma(3)+\\sigma(6) = 1+3+4+12 = 20, \\qquad \\text{RHS}(6) = 6(1)+3(2)+2(2)+1(4) = 20'],
        note: 'Testing a small composite like $n = 6$ turns abstract convolution into concrete arithmetic: both the divisor sum $1+3+4+12$ and the weighted count $6+6+4+4$ land on $20$.',
        tag: 'check-6',
        chips: [{ text: '$\\text{LHS}(6) = \\text{RHS}(6) = 20$', tone: 'violet', tag: 'check-6' }],
      },
    ],
    altSolutions: [
      {
        title: "Alt (Part b): Double-Counting Weighted Divisibility Chains a | b | n",
        summary: "Evaluate $\\sum_{a \\mid b \\mid n} a$ in two orders (fixing $b$ first versus fixing $a$ first) to obtain $\\sum_{d \\mid n} \\sigma(d) = \\sum_{d \\mid n} \\frac{n}{d}\\tau(d)$ combinatorially.",
        steps: [
          {
            label: "1. Sum the weight a over all divisibility chains a | b | n by fixing b first",
            whyMove:
              "Interpret the nested sum $\\sum_{b \\mid n} \\sigma(b)$ combinatorially as a weighted sum over all two-step divisibility chains $a \\mid b \\mid n$, preparing to reverse the summation order.",
            lines: [
              {
                math: "S := \\sum_{\\substack{a, b \\in \\mathbb{N} \\\\ a \\mid b \\mid n}} a",
                reason: "Assign weight $a$ to every ordered pair $(a, b)$ forming a divisibility chain $a \\mid b \\mid n$."
              },
              {
                math: "S = \\sum_{b \\mid n} \\left(\\sum_{a \\mid b} a\\right) = \\sum_{b \\mid n} \\sigma(b)",
                reason: "Group the chains by their outer divisor $b \\mid n$; the inner sum over $a \\mid b$ equals $\\sigma(b)$.",
                highlight: true
              }
            ],
            math: [
              "S := \\sum_{\\substack{a, b \\in \\mathbb{N} \\\\ a \\mid b \\mid n}} a = \\sum_{b \\mid n} \\left(\\sum_{a \\mid b} a\\right) = \\sum_{b \\mid n} \\sigma(b)"
            ],
            note: "Consider the set of all ordered pairs of divisors $(a, b)$ satisfying $a \\mid b$ and $b \\mid n$, giving each pair weight $a$. Grouping by the outer divisor $b \\mid n$ produces $\\sigma(b)$ inside and $\\sum_{b \\mid n} \\sigma(b)$ overall.",
            tag: "we-6.20-alt-1",
            chips: [
              {
                text: "Fix $b$ first $\\implies \\sum \\sigma(b)$",
                tone: "blue",
                tag: "we-6.20-alt-1"
              }
            ]
          },
          {
            label: "2. Reverse the summation order by fixing a | n first",
            whyMove:
              "Sum over the inner divisor $a \\mid n$ first instead of $b$: for fixed $a$, counting intermediate multiples $b$ with $a \\mid b \\mid n$ reduces to counting divisors of $n/a$.",
            lines: [
              {
                math: "a \\mid b \\mid n \\iff b = ac \\text{ with } c \\mid \\frac{n}{a} \\implies \\#\\{b : a \\mid b \\mid n\\} = \\tau\\!\\left(\\frac{n}{a}\\right)",
                reason: "Writing $b = ac$ bijects valid intermediate divisors $b$ onto divisors $c$ of the quotient $n/a$."
              },
              {
                math: "S = \\sum_{a \\mid n} a \\cdot \\#\\{b : a \\mid b \\mid n\\} = \\sum_{a \\mid n} a\\,\\tau\\!\\left(\\frac{n}{a}\\right)",
                reason: "Each fixed $a \\mid n$ appears $\\tau(n/a)$ times with weight $a$ in the total sum $S$.",
                highlight: true
              }
            ],
            math: [
              "S = \\sum_{a \\mid n} a \\cdot \\#\\{b : a \\mid b \\mid n\\} = \\sum_{a \\mid n} a \\cdot \\tau\\!\\left(\\frac{n}{a}\\right)"
            ],
            note: "For a fixed inner divisor $a \\mid n$, writing $b = ac$ transforms $a \\mid b \\mid n$ bijectively into $c \\mid (n/a)$. There are therefore exactly $\\tau(n/a)$ valid choices for $b$, each contributing weight $a$.",
            isKeyManipulation: true,
            tag: "we-6.20-alt-2",
            chips: [
              {
                text: "Fix $a$ first $\\implies \\sum a\\,\\tau(n/a)$",
                tone: "gold",
                tag: "we-6.20-alt-2"
              }
            ]
          },
          {
            label: "3. Re-index d = n / a to match the right-hand side",
            lines: [
              {
                math: "d := \\frac{n}{a} \\iff a = \\frac{n}{d} \\qquad (d \\mid n \\text{ bijects with } a \\mid n)",
                reason: "Apply the complementary-divisor involution $a \\leftrightarrow n/a$ on the divisor set of $n$."
              },
              {
                math: "\\sum_{b \\mid n} \\sigma(b) = S = \\sum_{a \\mid n} a\\,\\tau\\!\\left(\\frac{n}{a}\\right) = \\sum_{d \\mid n} \\frac{n}{d}\\,\\tau(d)",
                reason: "Equate both counts of $S$ to recover the target identity purely by double counting.",
                highlight: true
              }
            ],
            math: [
              "d := \\frac{n}{a} \\implies \\sum_{a \\mid n} a\\,\\tau\\!\\left(\\frac{n}{a}\\right) = \\sum_{d \\mid n} \\frac{n}{d}\\,\\tau(d)"
            ],
            note: "Replacing $a$ by the complementary divisor $d = n/a$ permutes the divisors of $n$ and yields $\\sum_{d \\mid n} (n/d)\\tau(d)$, mirroring Dirichlet associativity directly by double counting.",
            tag: "we-6.20-alt-3",
            chips: [
              {
                text: "Chain sum matches both sides",
                tone: "green",
                tag: "we-6.20-alt-3"
              }
            ]
          }
        ]
      }
    ],
    takeaway:
      'Keep both tools side-by-side: use $p^k$-reduction when $\\mu^2$ or $\\varphi$ appears in quotients, and use Dirichlet ring associativity whenever sums over $\\tau, \\sigma, \\varphi, \\mathbf{1}, \\operatorname{id}$ appear.',
    pitfall:
      'In part (a), do not replace $\\mu(d)^2$ with $\\mu(d)$: squaring makes every square-free divisor contribute $+1$ even when $\\mu(d) = -1$, giving $1 + \\frac{1}{p - 1} = \\frac{p}{p - 1}$ instead of $1 - \\frac{1}{p - 1}$.\n\nIn part (b), keep the convolution $(\\sigma * \\mathbf{1})(n) = (\\operatorname{id} * \\tau)(n)$ distinct from the pointwise product $n\\,\\tau(n)$: at $n = 6$, $(\\sigma * \\mathbf{1})(6) = 20$ whereas $6\\,\\tau(6) = 24$.',
    relations: [
      { kind: 'requires', target: '6/def-6.11' },
      { kind: 'requires', target: '6/def-6.13' },
      { kind: 'requires', target: '6/thm-6.12' },
      { kind: 'requires', target: '6/thm-6.16' },
      { kind: 'requires', target: '6/thm-6.9' },
    ],
  },
  {
    id: 'we-6.21',
    chapter: 6,
    badge: 'WE 6.21',
    title: 'Divisors of n² Smaller Than n Not Dividing n',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    priority: 'essential',
    source: 'Titu 104 Intro #10',
    page: 225,
    statement:
      'Let $n = 2^{31} \\cdot 3^{19}$. How many positive integer divisors of $n^2$ are strictly smaller than $n$ but do not divide $n$?',
    hint:
      'Pair each divisor $d$ of $n^2$ with its complementary divisor $n^2 / d$, noting that $n$ pairs with itself. Count all divisors of $n^2$ strictly below $n$, then subtract the proper divisors of $n$.',
    keyIdea:
      'Pair every divisor $d$ of $n^2$ with $n^2/d$: exactly $\\frac{\\tau(n^2) - 1}{2}$ divisors of $n^2$ are strictly less than $n$. Every proper divisor of $n$ is among them, so simply subtract $\\tau(n) - 1$.',
    steps: [
      {
        label: '1. Count divisors of n² strictly below n via involution',
        whyMove:
          'Avoid testing individual exponent pairs directly: the involution $d \\leftrightarrow n^2/d$ pairs every divisor of $n^2$ below $n$ with a partner above $n$, giving the exact count in one line.',
        lines: [
          {
            math: 'd \\mid n^2,\\; d \\ne n \\implies d \\leftrightarrow \\frac{n^2}{d} \\quad (\\text{one } < n,\\; \\text{one } > n)',
            reason: 'Because $n^2$ is a perfect square, $d = n$ is the unique fixed point of $d \\mapsto n^2/d$ (Thm 6.3).',
          },
          {
            math: '\\bigl|\\{d \\mid n^2 : d < n\\}\\bigr| = \\frac{\\tau(n^2) - 1}{2}',
            reason: 'Removing the fixed point $d = n$ leaves $\\tau(n^2) - 1$ divisors split evenly below and above $n$.',
            highlight: true,
          },
        ],
        math: ['d \\leftrightarrow \\frac{n^2}{d} \\quad (d \\ne n) \\implies \\bigl|\\{d \\mid n^2 : d < n\\}\\bigr| = \\frac{\\tau(n^2) - 1}{2}'],
        note: 'Since $n^2$ is a perfect square, $d = n$ is the unique fixed point of $d \\mapsto n^2/d$. The remaining $\\tau(n^2) - 1$ divisors split evenly into pairs with one element $< n$ and one $> n$.',
        isKeyManipulation: true,
        tag: 'below-n',
        chips: [{ text: '$|\\{d \\mid n^2 : d < n\\}| = \\frac{\\tau(n^2)-1}{2}$', tone: 'blue', tag: 'below-n' }],
      },
      {
        label: '2. Subtract the proper divisors of n',
        whyMove:
          'Every proper divisor of $n$ already divides $n^2$ and lies strictly below $n$, so direct set subtraction removes the divisors of $n$ with no overlap adjustments needed.',
        lines: [
          {
            math: '\\{d \\mid n : d < n\\} \\subseteq \\{d \\mid n^2 : d < n\\}, \\qquad \\bigl|\\{d \\mid n : d < n\\}\\bigr| = \\tau(n) - 1',
            reason: 'Every proper divisor of $n$ divides $n^2$; only $d = n$ is excluded from the $\\tau(n)$ divisors of $n$.',
          },
          {
            math: '\\bigl|\\{d \\mid n^2 : d < n,\\; d \\nmid n\\}\\bigr| = \\frac{\\tau(n^2) - 1}{2} - \\bigl(\\tau(n) - 1\\bigr) = \\frac{\\tau(n^2) + 1}{2} - \\tau(n)',
            reason: 'Subtract the proper divisors of $n$ from the divisors of $n^2$ strictly below $n$.',
            highlight: true,
          },
        ],
        math: ['\\{d \\mid n : d < n\\} \\subseteq \\{d \\mid n^2 : d < n\\} \\implies \\bigl|\\{d \\mid n^2 : d < n,\\; d \\nmid n\\}\\bigr| = \\frac{\\tau(n^2) - 1}{2} - \\bigl(\\tau(n) - 1\\bigr)'],
        note: 'Every divisor of $n$ automatically divides $n^2$; excluding $d = n$ leaves exactly $\\tau(n) - 1$ divisors of $n$ that are strictly less than $n$.',
        isKeyManipulation: true,
        tag: 'subtract-n',
        chips: [{ text: 'Count $= \\frac{\\tau(n^2)-1}{2} - (\\tau(n)-1)$', tone: 'green', tag: 'subtract-n' }],
      },
      {
        label: '3. Compute τ(n) and τ(n²) for n = 2³¹ · 3¹⁹',
        lines: [
          {
            math: 'n = 2^{31} \\cdot 3^{19} \\implies \\tau(n) = (31 + 1)(19 + 1) = 32 \\cdot 20 = 640',
            reason: 'Apply Theorem 6.2(1) to the prime exponents $(31, 19)$ of $n$.',
          },
          {
            math: 'n^2 = 2^{62} \\cdot 3^{38} \\implies \\tau(n^2) = (62 + 1)(38 + 1) = 63 \\cdot 39 = 2457',
            reason: 'Squaring $n$ doubles both exponents to $(62, 38)$, giving $\\tau(n^2) = 63 \\cdot 39 = 2457$.',
            highlight: true,
          },
        ],
        math: [
          '\\tau(n) = (31 + 1)(19 + 1) = 32 \\cdot 20 = 640',
          '\\tau(n^2) = (62 + 1)(38 + 1) = 63 \\cdot 39 = 2457',
        ],
        note: 'Squaring $n = 2^{31} \\cdot 3^{19}$ doubles every prime exponent to $n^2 = 2^{62} \\cdot 3^{38}$.',
        tag: 'eval-tau',
        chips: [
          { text: '$\\tau(n) = 640$', tone: 'gold', tag: 'eval-tau' },
          { text: '$\\tau(n^2) = 2457$', tone: 'violet', tag: 'eval-tau' },
        ],
      },
      {
        label: '4. Final subtraction',
        lines: [
          {
            math: '\\bigl|\\{d \\mid n^2 : d < n,\\; d \\nmid n\\}\\bigr| = \\frac{2457 - 1}{2} - (640 - 1) = 1228 - 639 = 589',
            reason: 'Substitute $\\tau(n^2) = 2457$ and $\\tau(n) = 640$ into the formula from Step 2.',
            highlight: true,
          },
          {
            math: '\\text{Check for } n = p^a q^b:\\quad \\frac{(2a + 1)(2b + 1) - 1}{2} - \\bigl((a + 1)(b + 1) - 1\\bigr) = ab = 31 \\cdot 19 = 589',
            reason: 'Confirm algebraically that the two-prime count collapses to $ab = 31 \\cdot 19 = 589$.',
          },
        ],
        math: ['\\bigl|\\{d \\mid n^2 : d < n,\\; d \\nmid n\\}\\bigr| = \\frac{2457 - 1}{2} - (640 - 1) = 1228 - 639 = 589'],
        note: 'More generally, for $n = p^a q^b$ the count simplifies to $\\frac{(2a+1)(2b+1)-1}{2} - ((a+1)(b+1)-1) = ab$, which matches $31 \\cdot 19 = 589$.',
        tag: 'ans-589',
        chips: [{ text: 'Count $= 589 = 31 \\cdot 19$', tone: 'red', tag: 'ans-589' }],
      },
    ],
    takeaway:
      'For any two-prime number $n = p^a q^b$, the count of divisors of $n^2$ below $n$ not dividing $n$ collapses algebraically to $ab$; a great sanity check on the exact formula $\\frac{\\tau(n^2)+1}{2} - \\tau(n)$.',
    pitfall:
      'Subtracting $\\tau(n)$ instead of $\\tau(n) - 1$ causes an off-by-one error because $d = n$ was already excluded when counting divisors of $n^2$ strictly smaller than $n$.\n\nAlso note that the shortcut $N = ab$ applies only to two-prime numbers $n = p^a q^b$. For three or more primes, use the general formula $\\frac{\\tau(n^2) + 1}{2} - \\tau(n)$.',
    relations: [
      { kind: 'requires', target: '6/thm-6.2' },
      { kind: 'requires', target: '6/thm-6.3' },
    ],
  },
  {
    id: 'we-6.22',
    chapter: 6,
    badge: 'WE 6.22',
    title: 'Double-Counting Divisor Averages',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    source: 'Titu 104 Intro #27 & HMMT 2004 / Adv #33',
    page: 225,
    statement:
      'Prove that for every positive integer $n \\in \\mathbb{N}$: (a) $\\sum_{k=1}^n \\sigma(k) \\le n^2$; (b) $\\sum_{k=1}^n \\frac{\\sigma(k)}{k} \\le 2n - 1 < 2n$.',
    hint:
      'Reverse the order of summation in $\\sum_{k=1}^n \\sum_{d \\mid k}$ to count how many integers $k \\le n$ are divisible by a fixed $d$. Bound $\\lfloor n/d \\rfloor \\le n/d$ and compare the resulting sum with a telescoping series.',
    keyIdea:
      'Swap the order of summation to count how many times each divisor $d \\in \\{1, \\dots, n\\}$ divides $k \\le n$ (exactly $\\lfloor n/d \\rfloor$ times), then bound $\\lfloor n/d \\rfloor \\le n/d$ and telescope.',
    steps: [
      {
        label: '1. Master swap identity for ∑ σ(k)',
        whyMove:
          'Individual values $\\sigma(k)$ fluctuate with the prime factorization of $k$; reversing the double sum $\\sum_{k=1}^n \\sum_{d \\mid k} d$ replaces irregular factorizations with the smooth count $\\lfloor n/d \\rfloor$ of multiples.',
        lines: [
          {
            math: '\\sum_{k=1}^n \\sigma(k) = \\sum_{k=1}^n \\sum_{d \\mid k} d = \\sum_{d=1}^n d \\sum_{\\substack{1 \\le k \\le n \\\\ d \\mid k}} 1',
            reason: 'Expand $\\sigma(k)$ by definition and interchange the order of summation over pairs $(d, k)$ with $d \\mid k \\le n$.',
          },
          {
            math: '\\#\\{k \\in \\{1, \\dots, n\\} : d \\mid k\\} = \\left\\lfloor \\frac{n}{d} \\right\\rfloor \\implies \\sum_{k=1}^n \\sigma(k) = \\sum_{d=1}^n d \\left\\lfloor \\frac{n}{d} \\right\\rfloor',
            reason: 'The multiples of $d$ up to $n$ are $d, 2d, \\dots, \\lfloor n/d \\rfloor d$, so $d$ contributes $\\lfloor n/d \\rfloor$ times.',
            highlight: true,
          },
        ],
        math: ['\\sum_{k=1}^n \\sigma(k) = \\sum_{k=1}^n \\sum_{d \\mid k} d = \\sum_{d=1}^n d \\left\\lfloor \\frac{n}{d} \\right\\rfloor'],
        note: 'Each integer $d \\in \\{1, \\dots, n\\}$ occurs as a divisor of $k \\in \\{1, \\dots, n\\}$ precisely for $k = d, 2d, \\dots, \\lfloor n/d \\rfloor d$, i.e., $\\lfloor n/d \\rfloor$ times.',
        isKeyManipulation: true,
        tag: 'swap-sigma',
        chips: [{ text: '$\\sum_{k=1}^n \\sigma(k) = \\sum_{d=1}^n d\\lfloor n/d \\rfloor$', tone: 'blue', tag: 'swap-sigma' }],
      },
      {
        label: '2. Part (a): Drop the floor to get n²',
        whyMove:
          'Apply the elementary bound $\\lfloor n/d \\rfloor \\le n/d$ so the leading factor $d$ cancels the denominator $d$ in every single term.',
        lines: [
          {
            math: '\\left\\lfloor \\frac{n}{d} \\right\\rfloor \\le \\frac{n}{d} \\implies d \\left\\lfloor \\frac{n}{d} \\right\\rfloor \\le d \\cdot \\frac{n}{d} = n',
            reason: 'Bound each floor above by its argument; the factor $d$ cancels cleanly.',
          },
          {
            math: '\\sum_{k=1}^n \\sigma(k) = \\sum_{d=1}^n d \\left\\lfloor \\frac{n}{d} \\right\\rfloor \\le \\sum_{d=1}^n n = n^2',
            reason: 'Summing $n$ copies of $n$ establishes $\\sum_{k=1}^n \\sigma(k) \\le n^2$ (with equality iff $n \\in \\{1, 2\\}$, since $\\lfloor n/(n - 1) \\rfloor < n/(n - 1)$ for $n \\ge 3$).',
            highlight: true,
          },
        ],
        math: ['\\sum_{d=1}^n d \\left\\lfloor \\frac{n}{d} \\right\\rfloor \\le \\sum_{d=1}^n d \\cdot \\frac{n}{d} = \\sum_{d=1}^n n = n^2'],
        note: 'Using the trivial bound $\\lfloor n/d \\rfloor \\le n/d$, every summand cancels $d$ cleanly to $n$, summing to $n^2$. Equality holds if and only if $n \\in \\{1, 2\\}$, and asymptotically the sum behaves like $\\frac{\\pi^2}{12}n^2 \\approx 0.822n^2$.',
        isKeyManipulation: true,
        tag: 'bound-n2',
        chips: [{ text: '$\\sum_{k=1}^n \\sigma(k) \\le n^2$', tone: 'green', tag: 'bound-n2' }],
      },
      {
        label: '3. Part (b): Rewrite σ(k)/k = ∑ (d | k) 1/d and swap',
        whyMove:
          'Use Theorem 6.3(3) to replace $\\sigma(k)/k$ by $\\sum_{d \\mid k} 1/d$ so the summand $1/d$ depends only on $d$ and not on $k$, letting the same summation swap work again.',
        lines: [
          {
            math: '\\frac{\\sigma(k)}{k} = \\sum_{d \\mid k} \\frac{1}{d} \\implies \\sum_{k=1}^n \\frac{\\sigma(k)}{k} = \\sum_{k=1}^n \\sum_{d \\mid k} \\frac{1}{d}',
            reason: 'Apply the reciprocal-divisor identity $\\sigma(k)/k = \\sum_{d \\mid k} 1/d$ (Thm 6.3(3)).',
          },
          {
            math: '\\sum_{k=1}^n \\sum_{d \\mid k} \\frac{1}{d} = \\sum_{d=1}^n \\frac{1}{d} \\left\\lfloor \\frac{n}{d} \\right\\rfloor \\le \\sum_{d=1}^n \\frac{1}{d} \\cdot \\frac{n}{d} = n \\sum_{d=1}^n \\frac{1}{d^2}',
            reason: 'Reverse the order of summation and apply $\\lfloor n/d \\rfloor \\le n/d$ to pull out the common factor $n$.',
            highlight: true,
          },
        ],
        math: ['\\sum_{k=1}^n \\frac{\\sigma(k)}{k} = \\sum_{k=1}^n \\sum_{d \\mid k} \\frac{1}{d} = \\sum_{d=1}^n \\frac{1}{d} \\left\\lfloor \\frac{n}{d} \\right\\rfloor \\le \\sum_{d=1}^n \\frac{n}{d^2}'],
        note: 'By Thm 6.3(3), $\\sigma(k)/k = \\sum_{d \\mid k} 1/d$. Swapping sums produces $\\sum_{d=1}^n \\frac{1}{d}\\lfloor n/d \\rfloor \\le n \\sum_{d=1}^n \\frac{1}{d^2}$.',
        isKeyManipulation: true,
        tag: 'swap-recip',
        chips: [{ text: '$\\sum \\frac{\\sigma(k)}{k} \\le n\\sum \\frac{1}{d^2}$', tone: 'gold', tag: 'swap-recip' }],
      },
      {
        label: '4. Telescope ∑ 1/d² ≤ 2 − 1/n',
        whyMove:
          'Keep the $d = 1$ term outside and replace $1/d^2$ by the larger telescoping fraction $1/((d - 1)d)$ for $d \\ge 2$ so the reciprocal-square sum collapses into a closed bound.',
        lines: [
          {
            math: 'd \\ge 2 \\implies \\frac{1}{d^2} < \\frac{1}{(d - 1)d} = \\frac{1}{d - 1} - \\frac{1}{d}',
            reason: 'Decrease one factor of $d$ in the denominator to $d - 1$ to obtain a telescoping upper bound.',
          },
          {
            math: '\\sum_{d=1}^n \\frac{1}{d^2} \\le 1 + \\sum_{d=2}^n \\left(\\frac{1}{d - 1} - \\frac{1}{d}\\right) = 1 + \\left(1 - \\frac{1}{n}\\right) = 2 - \\frac{1}{n}',
            reason: 'Collapse the telescoping sum across $d = 2, \\dots, n$ (with equality at $n = 1$).',
          },
          {
            math: '\\sum_{k=1}^n \\frac{\\sigma(k)}{k} \\le n\\left(2 - \\frac{1}{n}\\right) = 2n - 1 < 2n',
            reason: 'Multiply the bound by $n$ to establish $2n - 1 < 2n$ for every $n \\ge 1$.',
            highlight: true,
          },
        ],
        math: ['\\sum_{d=1}^n \\frac{1}{d^2} \\le 1 + \\sum_{d=2}^n \\frac{1}{(d-1)d} = 1 + \\sum_{d=2}^n \\left(\\frac{1}{d-1} - \\frac{1}{d}\\right) = 2 - \\frac{1}{n}'],
        note: 'Multiplying by $n$ gives $\\sum_{k=1}^n \\frac{\\sigma(k)}{k} \\le n\\left(2 - \\frac{1}{n}\\right) = 2n - 1 < 2n$ for every $n \\ge 1$.',
        tag: 'tele-bound',
        chips: [{ text: '$\\sum_{k=1}^n \\sigma(k)/k \\le 2n - 1$', tone: 'violet', tag: 'tele-bound' }],
      },
    ],
    takeaway:
      'Double-counting $\\sum_{k=1}^n \\sum_{d\\mid k} f(d) = \\sum_{d=1}^n f(d)\\lfloor n/d \\rfloor$ is the master summation-swap lemma connecting Chapter 6 divisor sums to Chapter 7 floor identities.',
    pitfall:
      'In part (b), do not replace $1/d^2$ with $1/(d(d + 1))$ (which gives a lower bound rather than an upper bound); use $1/d^2 < 1/((d - 1)d)$ starting from $d = 2$ while keeping the $d = 1$ term separate so the telescoping sum avoids dividing by $0$.',
    relations: [
      { kind: 'requires', target: '6/thm-6.3' },
      { kind: 'appliesTo', target: '6/l2.8' },
      { kind: 'appliesTo', target: '6/l3.5' },
    ],
  },
  {
    id: 'we-6.23',
    chapter: 6,
    badge: 'WE 6.23',
    title: "Euler's Structure Theorem for Odd Perfect Numbers",
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    priority: 'essential',
    source: 'Burton 11.3 #15 / Titu 1.52',
    page: 226,
    statement:
      'Suppose $n > 1$ is an **odd perfect number** ($\\sigma(n) = 2n$ with $n$ odd). Prove that: (a) **Euler’s form**: $n = p^a m^2$, where $p$ is a prime not dividing $m$, and $p \\equiv a \\equiv 1 \\pmod{4}$; (b) **At least three distinct prime factors**: $\\omega(n) \\ge 3$.',
    hint:
      'In (a), compare the $2$-adic valuation of $\\sigma(n)$ against $v_2(2n) = 1$ to show that only one prime power $\\sigma(p^a)$ can be even and must satisfy $2 \\parallel \\sigma(p^a)$. In (b), bound $\\sigma(n)/n$ above by $\\prod_{p \\mid n} \\frac{p}{p - 1}$.',
    keyIdea:
      'Start with the $2$-adic valuation of $\\sigma(n) = 2n$: since $v_2(2n) = 1$, exactly one prime-power factor $\\sigma(p^a)$ can be even, and it must satisfy $\\sigma(p^a) \\equiv 2 \\pmod{4}$. This forces all other exponents to be even and pins $p \\equiv a \\equiv 1 \\pmod{4}$.\n\nFor part (b), compare $\\sigma(n)/n = 2$ against the strict upper bound $\\prod \\frac{p_i}{p_i - 1}$.',
    steps: [
      {
        label: '1. Part (a): Apply Euler’s Odd Perfect Structure (Thm 6.19)',
        whyMove:
          'Inspect the $2$-adic valuation of $\\sigma(n) = 2n$ first: because $n$ is odd, $\\sigma(n)$ carries only a single factor of $2$, which immediately splits all prime powers of $n$ into one special factor and a square.',
        lines: [
          {
            math: 'n \\text{ odd},\\; \\sigma(n) = 2n \\implies v_2(\\sigma(n)) = v_2(2n) = 1',
            reason: 'An odd integer has $v_2(n) = 0$, so multiplying by $2$ gives exact $2$-adic valuation $1$.',
          },
          {
            math: '\\sum_{q^e \\parallel n} v_2\\bigl(\\sigma(q^e)\\bigr) = 1 \\implies \\exists!\\, p^a \\parallel n:\\; 2 \\parallel \\sigma(p^a), \\quad \\forall q \\ne p:\\; 2 \\nmid \\sigma(q^e)',
            reason: 'Multiplicativity of $\\sigma$ forces a unique prime power $p^a$ to supply the lone factor of $2$ (so $\\sigma(p^a) \\equiv 2 \\pmod{4}$, Thm 6.19).',
          },
          {
            math: '\\sigma(q^e) = \\sum_{j=0}^e q^j \\equiv e + 1 \\pmod{2} \\implies 2 \\mid e \\; (\\forall q \\ne p),\\; 2 \\nmid a \\implies n = p^a m^2 \\; (p \\nmid m)',
            reason: 'For odd primes $q$, $\\sigma(q^e)$ is odd iff $e$ is even, collecting all non-special primes into $m^2$.',
            highlight: true,
          },
        ],
        math: [
          'v_2(\\sigma(n)) = v_2(2n) = 1 \\implies \\exists!\\, p^a \\parallel n:\\; 2 \\parallel \\sigma(p^a), \\quad \\forall q \\ne p:\\; 2 \\nmid \\sigma(q^e)',
          '\\sigma(q^e) \\equiv e + 1 \\pmod{2} \\implies n = p^a m^2 \\quad (p \\nmid m,\\; a \\text{ odd})',
        ],
        note: 'As proved in detail in Theorem 6.19, $n$ odd implies $v_2(\\sigma(n)) = v_2(2n) = 1$, so by multiplicativity of $\\sigma$ exactly one prime power $p^a \\parallel n$ contributes a factor of $2$ (with $\\sigma(p^a) \\equiv 2 \\pmod{4}$) while every other prime $q \\ne p$ has odd $\\sigma(q^e)$ and therefore an even exponent $e$.',
        isKeyManipulation: true,
        tag: 'v2-one',
        chips: [{ text: '$n = p^a m^2,\\; v_2(\\sigma(p^a)) = 1$', tone: 'blue', tag: 'v2-one' }],
      },
      {
        label: '2. Part (a): Pin p ≡ a ≡ 1 (mod 4)',
        whyMove:
          'Upgrade the parity check on $\\sigma(p^a)$ to modulo $4$: since $2 \\parallel \\sigma(p^a)$ forbids $4 \\mid \\sigma(p^a)$, testing $p \\pmod{4}$ and then $a \\pmod{4}$ pins both residues to $1 \\pmod{4}$.',
        lines: [
          {
            math: 'a \\text{ odd} \\implies \\sigma(p^a) = (1 + p)\\bigl(1 + p^2 + \\cdots + p^{a-1}\\bigr)',
            reason: 'Group consecutive powers of $p$ in $\\sigma(p^a)$ to factor out $(1 + p)$.',
          },
          {
            math: 'p \\equiv 3 \\pmod{4} \\implies 4 \\mid (1 + p) \\mid \\sigma(p^a) \\; (\\text{contradicts } v_2(\\sigma(p^a)) = 1) \\implies p \\equiv 1 \\pmod{4}',
            reason: 'Ruling out $p \\equiv 3 \\pmod{4}$ leaves $p \\equiv 1 \\pmod{4}$ as the only odd residue class.',
          },
          {
            math: 'p \\equiv 1 \\pmod{4} \\implies \\sigma(p^a) = \\sum_{j=0}^a p^j \\equiv a + 1 \\pmod{4}; \\quad \\sigma(p^a) \\equiv 2 \\pmod{4} \\implies a \\equiv 1 \\pmod{4}',
            reason: 'Since every power of $p$ is $1 \\pmod{4}$, $\\sigma(p^a) \\equiv 2 \\pmod{4}$ forces $a + 1 \\equiv 2 \\pmod{4}$.',
            highlight: true,
          },
        ],
        math: [
          'p \\equiv 3 \\pmod{4},\\; a \\text{ odd} \\implies 4 \\mid (1 + p) \\mid \\sigma(p^a) \\; (\\text{contradicts } v_2(\\sigma(p^a)) = 1)',
          'p \\equiv 1 \\pmod{4} \\implies \\sigma(p^a) = \\sum_{j=0}^a p^j \\equiv a + 1 \\pmod{4} \\implies a + 1 \\equiv 2 \\pmod{4} \\implies a \\equiv 1 \\pmod{4}',
        ],
        note: 'Because $a$ is odd, $(1 + p)$ divides $\\sigma(p^a) = (1 + p)(1 + p^2 + \\cdots + p^{a-1})$, ruling out $p \\equiv 3 \\pmod{4}$ (which would give $4 \\mid \\sigma(n)$). Hence $p \\equiv 1 \\pmod{4}$, forcing $\\sigma(p^a) \\equiv a + 1 \\equiv 2 \\pmod{4}$ and thus $a \\equiv 1 \\pmod{4}$.',
        tag: 'euler-mod4',
        chips: [{ text: '$p \\equiv a \\equiv 1 \\pmod{4}$', tone: 'gold', tag: 'euler-mod4' }],
      },
      {
        label: '3. Part (b): Bound the Prime-Power Abundancy Ratio σ(qᵉ) / qᵉ',
        whyMove:
          'To lower-bound the number of distinct primes $\\omega(n)$ without knowing the exponents, upper-bound each prime-power factor $\\sigma(q^e)/q^e$ by an exponent-free function of $q$ alone.',
        lines: [
          {
            math: '\\frac{\\sigma(q^e)}{q^e} = 1 + \\frac{1}{q} + \\frac{1}{q^2} + \\cdots + \\frac{1}{q^e} = \\frac{1 - q^{-(e+1)}}{1 - q^{-1}} < \\frac{1}{1 - 1/q} = \\frac{q}{q - 1}',
            reason: 'Extend the finite geometric series to the infinite geometric series to eliminate the exponent $e$ strictly.',
          },
          {
            math: '\\frac{\\sigma(n)}{n} = \\prod_{q^e \\parallel n} \\frac{\\sigma(q^e)}{q^e} < \\prod_{q \\mid n} \\frac{q}{q - 1}',
            reason: 'Multiply the strict prime-power bounds across all distinct prime divisors $q \\mid n$ using multiplicativity.',
            highlight: true,
          },
        ],
        math: [
          '\\frac{\\sigma(q^e)}{q^e} = 1 + \\frac{1}{q} + \\frac{1}{q^2} + \\cdots + \\frac{1}{q^e} = \\frac{1 - q^{-(e+1)}}{1 - q^{-1}} < \\frac{1}{1 - 1/q} = \\frac{q}{q - 1}',
          '\\frac{\\sigma(n)}{n} = \\prod_{q^e \\parallel n} \\frac{\\sigma(q^e)}{q^e} < \\prod_{q \\mid n} \\frac{q}{q - 1}',
        ],
        note: 'Dividing the geometric sum $\\sigma(q^e)$ by $q^e$ turns each prime-power factor into a finite geometric series strictly below its infinite sum $q/(q - 1)$. Notice that $q/(q - 1) = 1 + 1/(q - 1)$ strictly decreases as the prime $q$ increases.',
        isKeyManipulation: true,
        tag: 'other-even',
        chips: [{ text: '$\\frac{\\sigma(q^e)}{q^e} < \\frac{q}{q - 1}$', tone: 'green', tag: 'other-even' }],
      },
      {
        label: '4. Part (b): Eliminate ω(n) ≤ 2 Using p ≥ 5',
        whyMove:
          'Because $q/(q - 1) = 1 + 1/(q - 1)$ decreases as $q$ grows, maximize the product over $\\omega(n) \\le 2$ using the smallest odd primes compatible with part (a): $3$ and $p \\ge 5$.',
        lines: [
          {
            math: 'p \\equiv 1 \\pmod{4} \\implies p \\ge 5; \\qquad \\omega(n) = 1 \\implies \\frac{\\sigma(n)}{n} < \\frac{p}{p - 1} \\le \\frac{5}{4} < 2',
            reason: 'A single prime $p \\ge 5$ cannot reach abundancy $2$, ruling out $\\omega(n) = 1$.',
          },
          {
            math: '\\omega(n) = 2,\\; n \\text{ odd},\\; p \\ge 5 \\implies \\frac{\\sigma(n)}{n} < \\frac{3}{2} \\cdot \\frac{5}{4} = \\frac{15}{8} < 2',
            reason: 'Even pairing the smallest odd prime $3$ with $p \\ge 5$ keeps the product strictly below $2$.',
          },
          {
            math: '\\frac{\\sigma(n)}{n} = 2 \\text{ fails for } \\omega(n) \\le 2 \\implies \\omega(n) \\ge 3',
            reason: 'Both $\\omega(n) = 1$ and $\\omega(n) = 2$ contradict $\\sigma(n)/n = 2$, forcing at least three distinct prime factors.',
            highlight: true,
          },
        ],
        math: [
          'p \\equiv 1 \\pmod{4} \\implies p \\ge 5; \\qquad \\omega(n) = 1 \\implies \\frac{\\sigma(n)}{n} < \\frac{5}{4} < 2',
          '\\omega(n) = 2 \\implies \\frac{\\sigma(n)}{n} < \\frac{3}{2} \\cdot \\frac{5}{4} = \\frac{15}{8} < 2 \\; (\\text{contradiction}) \\implies \\omega(n) \\ge 3',
        ],
        note: 'By part (a), $n$ contains a prime $p \\equiv 1 \\pmod{4}$, so $p \\ge 5$. Since $q/(q - 1)$ decreases with $q$, any odd integer with $\\omega(n) \\le 2$ having a factor $p \\ge 5$ satisfies $\\sigma(n)/n < \\frac{3}{2} \\cdot \\frac{5}{4} = \\frac{15}{8} < 2$, contradicting $\\sigma(n)/n = 2$. Therefore $\\omega(n) \\ge 3$.',
        isKeyManipulation: true,
        tag: 'omega-ge-3',
        chips: [{ text: '$\\frac{3}{2} \\cdot \\frac{5}{4} = \\frac{15}{8} < 2 \\implies \\omega(n) \\ge 3$', tone: 'red', tag: 'omega-ge-3' }],
      },
    ],
    takeaway:
      'Two reusable ideas appear together here: tracking $v_2(\\sigma(n))$ restricts prime exponents modulo $2$ and $4$, and bounding $\\sigma(n)/n < \\prod_{p\\mid n} \\frac{p}{p-1}$ rules out small values of $\\omega(n)$.',
    pitfall:
      'Keep the strict inequality in $\\frac{\\sigma(q^e)}{q^e} = \\frac{q - q^{-e}}{q - 1} < \\frac{q}{q - 1}$.\n\nAlso note that this abundancy bound alone cannot rule out $\\omega(n) = 3$: we have $\\frac{3}{2} \\cdot \\frac{5}{4} \\cdot \\frac{7}{6} = \\frac{35}{16} > 2$, which is why odd abundant numbers like $945 = 3^3 \\cdot 5 \\cdot 7$ already exist with three prime factors.',
    relations: [
      { kind: 'requires', target: '6/def-6.4' },
      { kind: 'appliesTo', target: '6/l1.2' },
    ],
  },
  {
    id: 'l1.1',
    chapter: 6,
    badge: 'L1.1',
    title: 'Divisor Count and Divisor Sum Inversion',
    kind: 'L1',
    stage: 'L1',
    mode: 'algebraic',
    priority: 'essential',
    source: 'Burton 6.1',
    page: 228,
    statement:
      '(a) Find the smallest positive integer $n$ with $\\tau(n) = 12$. (b) Prove that there is no positive integer $n$ with $\\sigma(n) = 10$.',
    hint:
      'In (a), list all factorizations of $12$ into factors $\\ge 2$ and assign the largest exponents to the smallest primes $2, 3, 5$. In (b), use $\\sigma(n) \\ge n + 1$ for $n > 1$ to cap candidate values of $n$ below $10$.',
    keyIdea:
      'For (a), list all factorizations of $12$ into integers $\\ge 2$ and assign the largest exponents to the smallest primes $2, 3, 5$; for (b), observe $\\sigma(n) \\ge n + 1$ for $n > 1$, so any solution must satisfy $n \\le 9$, which we check exhaustively.',
    steps: [
      {
        label: '1. Part (a): Factor 12 into candidate exponent patterns',
        whyMove:
          'To minimize $n$ for a prescribed $\\tau(n) = 12$, enumerate every unordered factorization of $12$ into integers $\\ge 2$ and pair the largest exponents with the smallest primes $2, 3, 5$.',
        lines: [
          {
            math: '12 = 12 \\implies e_1 = 11 \\implies n = 2^{11} = 2048',
            reason: 'One prime power with $e_1 + 1 = 12$ minimizes at base $2$.',
          },
          {
            math: '12 = 6 \\cdot 2 \\implies (e_1, e_2) = (5, 1) \\implies n = 2^5 \\cdot 3 = 96',
            reason: 'Assign the larger exponent $5$ to $2$ and $1$ to $3$ for the $(6, 2)$ factorization.',
          },
          {
            math: '12 = 4 \\cdot 3 \\implies (e_1, e_2) = (3, 2) \\implies n = 2^3 \\cdot 3^2 = 72',
            reason: 'Pair exponents $(3, 2)$ with $(2, 3)$ for the $(4, 3)$ factorization.',
          },
          {
            math: '12 = 3 \\cdot 2 \\cdot 2 \\implies (e_1, e_2, e_3) = (2, 1, 1) \\implies n = 2^2 \\cdot 3 \\cdot 5 = 60',
            reason: 'Assign $(2, 1, 1)$ to the three smallest primes $2, 3, 5$ for the $(3, 2, 2)$ factorization.',
          },
          {
            math: '\\min\\{2048,\\; 96,\\; 72,\\; 60\\} = 60 \\implies n_{\\min} = 60',
            reason: 'Compare all four minimal candidates to identify $n = 60$ as the smallest integer with $\\tau(n) = 12$.',
            highlight: true,
          },
        ],
        math: [
          '12 = 12 \\implies 2^{11} = 2048, \\qquad 12 = 6 \\cdot 2 \\implies 2^5 \\cdot 3 = 96',
          '12 = 4 \\cdot 3 \\implies 2^3 \\cdot 3^2 = 72, \\qquad 12 = 3 \\cdot 2 \\cdot 2 \\implies 2^2 \\cdot 3 \\cdot 5 = 60',
        ],
        note: 'To minimize $n = \\prod p_i^{e_i}$ for a given exponent multiset $\\{e_1 \\ge e_2 \\ge \\cdots \\ge e_r\\}$, always pair the largest exponent with $2$, the next with $3$, then $5$, etc.',
        isKeyManipulation: true,
        tag: 'tau-12',
        chips: [{ text: '$\\min n = 2^2 \\cdot 3 \\cdot 5 = 60$', tone: 'blue', tag: 'tau-12' }],
      },
      {
        label: '2. Part (b): Upper-bound n from σ(n) = 10',
        whyMove:
          'Use the trivial lower bound $\\sigma(n) \\ge n + 1$ for $n > 1$ to turn the infinite search over $\\mathbb{N}$ into a finite check over $2 \\le n \\le 9$.',
        lines: [
          {
            math: 'n = 1 \\implies \\sigma(1) = 1 \\ne 10',
            reason: 'Eliminate $n = 1$ first since its only positive divisor is $1$.',
          },
          {
            math: 'n > 1 \\implies 1 \\text{ and } n \\text{ are distinct divisors of } n \\implies 10 = \\sigma(n) \\ge n + 1 \\implies 2 \\le n \\le 9',
            reason: 'Every integer $n > 1$ has at least two distinct divisors $1$ and $n$, capping $n$ at $\\sigma(n) - 1 = 9$.',
            highlight: true,
          },
        ],
        math: ['n > 1 \\implies \\sigma(n) \\ge n + 1 \\implies n \\le \\sigma(n) - 1 = 9'],
        note: 'For $n = 1$, $\\sigma(1) = 1 \\ne 10$. For any $n > 1$, both $1$ and $n$ are distinct divisors of $n$, so $10 = \\sigma(n) \\ge n + 1$, restricting candidates to $2 \\le n \\le 9$.',
        isKeyManipulation: true,
        tag: 'sigma-bound',
        chips: [{ text: '$n \\le 9$', tone: 'green', tag: 'sigma-bound' }],
      },
      {
        label: '3. Exhaustive check for 2 ≤ n ≤ 9',
        lines: [
          {
            math: '\\sigma(2) = 3,\\quad \\sigma(3) = 4,\\quad \\sigma(4) = 7,\\quad \\sigma(5) = 6',
            reason: 'Compute $\\sigma(n)$ directly for $n = 2, 3, 4, 5$; every value is strictly below $10$.',
          },
          {
            math: '\\sigma(6) = 12,\\quad \\sigma(7) = 8,\\quad \\sigma(8) = 15,\\quad \\sigma(9) = 13',
            reason: 'Evaluate the remaining candidates $n = 6, 7, 8, 9$; none hits $10$ (note $9$ is composite so $\\sigma(9) = 13$).',
          },
          {
            math: '\\forall n \\in \\mathbb{N}:\\; \\sigma(n) \\ne 10 \\implies 10 \\notin \\operatorname{Im}(\\sigma)',
            reason: 'With all $n \\le 9$ ruled out and $\\sigma(n) \\ge n + 1 \\ge 11$ for $n \\ge 10$, no solution exists.',
            highlight: true,
          },
        ],
        math: ['\\sigma(2)=3,\\; \\sigma(3)=4,\\; \\sigma(4)=7,\\; \\sigma(5)=6,\\; \\sigma(6)=12,\\; \\sigma(7)=8,\\; \\sigma(8)=15,\\; \\sigma(9)=13'],
        note: 'None of the values $\\sigma(1), \\dots, \\sigma(9)$ equals $10$ (note $n = 9$ is composite so $\\sigma(9) = 13 > 10$, and $10 - 1 = 9$ is not prime). Hence $\\sigma(n) = 10$ has no solution.',
        tag: 'check-9',
        chips: [{ text: '$10 \\notin \\operatorname{Im}(\\sigma)$', tone: 'red', tag: 'check-9' }],
      },
    ],
    takeaway:
      'Because $\\sigma(n) \\ge n + 1$ for every $n > 1$, solving $\\sigma(n) = K$ reduces to a finite search over $n \\le K - 1$ (with $n = K - 1$ working if and only if $K - 1$ is prime).',
    pitfall:
      'In part (a), do not assume that maximizing the number of distinct prime factors always minimizes $n$: here $2^2 \\cdot 3 \\cdot 5 = 60$ beats $2^3 \\cdot 3^2 = 72$, whereas for $\\tau(n) = 8$, $2^3 \\cdot 3 = 24$ is smaller than $2 \\cdot 3 \\cdot 5 = 30$. Always compare every candidate factorization of the target $\\tau(n)$.',
    relations: [
      { kind: 'requires', target: '6/thm-6.2' },
      { kind: 'motivates', target: '6/l2.6' },
    ],
  },
  {
    id: 'l1.2',
    chapter: 6,
    badge: 'L1.2',
    title: 'Parity of σ(n)',
    kind: 'L1',
    stage: 'L1',
    mode: 'algebraic',
    source: 'Burton 6.1 #17',
    page: 228,
    statement:
      'Prove that $\\sigma(n)$ is odd if and only if $n = m^2$ or $n = 2m^2$ for some positive integer $m$.',
    hint:
      'Write $n = 2^a \\prod p_i^{e_i}$ with distinct odd primes $p_i$ and factor $\\sigma(n)$ multiplicatively. Check the parity of $\\sigma(2^a)$ separately from the parity of $\\sigma(p_i^{e_i}) = 1 + p_i + \\dots + p_i^{e_i}$.',
    keyIdea:
      'Factor $\\sigma(n) = \\sigma(2^a) \\prod_{p_i \\text{ odd}} \\sigma(p_i^{e_i})$. The power-of-$2$ factor $\\sigma(2^a) = 2^{a+1} - 1$ is always odd, while each odd-prime factor $\\sigma(p_i^{e_i}) \\equiv e_i + 1 \\pmod{2}$ is odd if and only if $e_i$ is even.',
    steps: [
      {
        label: '1. Split σ(n) into its 2-part and odd-prime part',
        whyMove:
          'Separate the prime $2$ from all odd primes in the factorization of $n$: because $\\sigma$ is multiplicative, testing whether $\\sigma(n)$ is odd reduces to testing the parity of each prime-power factor independently.',
        lines: [
          {
            math: 'n = 2^a \\prod_{\\substack{p^e \\parallel n \\\\ p \\text{ odd}}} p^e \\qquad (a \\ge 0,\\; e \\ge 1)',
            reason: 'Write the canonical prime factorization of $n$ separating $2^a$ from the exact odd prime powers $p^e \\parallel n$.',
          },
          {
            math: '\\sigma(n) = \\sigma(2^a) \\prod_{\\substack{p^e \\parallel n \\\\ p \\text{ odd}}} \\sigma(p^e) \\implies \\Bigl(\\sigma(n) \\text{ odd} \\iff \\sigma(2^a) \\text{ odd and every } \\sigma(p^e) \\text{ odd}\\Bigr)',
            reason: 'By Theorem 6.2(2), $\\sigma$ factors across prime powers, and a product of integers is odd iff every factor is odd.',
            highlight: true,
          },
        ],
        math: ['n = 2^a \\prod_{\\substack{p^e \\parallel n \\\\ p \\text{ odd}}} p^e \\implies \\sigma(n) = \\sigma(2^a) \\prod_{\\substack{p^e \\parallel n \\\\ p \\text{ odd}}} \\sigma(p^e)'],
        note: 'Because $\\sigma$ is multiplicative, it factors across prime powers, and a product of integers is odd if and only if every factor is odd. This lets us test parity one prime power at a time.',
        tag: 'split-2',
        chips: [{ text: '$\\sigma(n) \\text{ odd} \\iff \\text{all factors odd}$', tone: 'blue', tag: 'split-2' }],
      },
      {
        label: '2. Check parity of σ(2ᵃ) and σ(pᵉ) for odd primes p',
        whyMove:
          'Reduce each prime-power sum $\\sigma(p^e)$ modulo $2$: the even prime $2$ behaves differently from odd primes because every positive power of $2$ is even, whereas every power of an odd prime $p$ is odd.',
        lines: [
          {
            math: '\\sigma(2^a) = 1 + 2 + 4 + \\cdots + 2^a = 2^{a+1} - 1 \\equiv 1 \\pmod{2} \\qquad (\\forall a \\ge 0)',
            reason: 'For $p = 2$, $\\sigma(2^a) = 2^{a+1} - 1$ is odd for every exponent $a \\ge 0$, leaving $a$ unrestricted.',
          },
          {
            math: 'p \\text{ odd} \\implies \\sigma(p^e) = 1 + p + p^2 + \\cdots + p^e \\equiv 1 + 1 + \\cdots + 1 = e + 1 \\pmod{2}',
            reason: 'Each power of an odd prime $p$ is odd, so the parity of $\\sigma(p^e)$ matches the parity of its term count $e + 1$.',
          },
          {
            math: '\\sigma(p^e) \\text{ odd} \\iff e + 1 \\equiv 1 \\pmod{2} \\iff 2 \\mid e \\quad (\\text{for every odd } p^e \\parallel n)',
            reason: 'Hence $\\sigma(n)$ is odd if and only if every odd prime exponent $e$ is even while $a$ is arbitrary.',
            highlight: true,
          },
        ],
        math: [
          '\\sigma(2^a) = 2^{a+1} - 1 \\equiv 1 \\pmod{2} \\quad (\\text{always odd for every } a \\ge 0)',
          '\\sigma(p^e) = 1 + p + p^2 + \\cdots + p^e \\equiv e + 1 \\pmod{2} \\quad (p \\text{ odd})',
        ],
        note: 'Thus the exponent $a$ of $2$ in $n$ is completely unrestricted, whereas every odd prime power $p^e \\parallel n$ must carry an even exponent $e$.',
        isKeyManipulation: true,
        tag: 'parity-crit',
        chips: [{ text: '$a \\text{ free},\\; 2 \\mid e$', tone: 'green', tag: 'parity-crit' }],
      },
      {
        label: '3. Recombine according to parity of a',
        whyMove:
          'Group the even odd-prime exponents $e$ into a square and split the free exponent $a$ into even and odd cases to recover the two exact families $m^2$ and $2m^2$.',
        lines: [
          {
            math: '2 \\mid a \\implies n = \\left(2^{a/2} \\prod_{\\substack{p^e \\parallel n \\\\ p \\text{ odd}}} p^{e/2}\\right)^2 = m^2',
            reason: 'When $a$ is even, every prime exponent of $n$ is even, making $n$ a perfect square $m^2$.',
          },
          {
            math: '2 \\nmid a \\implies n = 2\\left(2^{(a-1)/2} \\prod_{\\substack{p^e \\parallel n \\\\ p \\text{ odd}}} p^{e/2}\\right)^2 = 2m^2',
            reason: 'When $a$ is odd, factoring out a single $2$ leaves even exponents on every prime, giving $2m^2$.',
          },
          {
            math: '\\sigma(n) \\text{ is odd} \\iff n = m^2 \\text{ or } n = 2m^2 \\text{ for some } m \\in \\mathbb{N}',
            reason: 'Every step is an equivalence, establishing both directions simultaneously.',
            highlight: true,
          },
        ],
        math: [
          '2 \\mid a \\implies n = \\left(2^{a/2} \\prod_{\\substack{p^e \\parallel n \\\\ p \\text{ odd}}} p^{e/2}\\right)^2 = m^2, \\qquad 2 \\nmid a \\implies n = 2\\left(2^{(a-1)/2} \\prod_{\\substack{p^e \\parallel n \\\\ p \\text{ odd}}} p^{e/2}\\right)^2 = 2m^2',
        ],
        note: 'Conversely, if $n = m^2$ or $2m^2$, every odd prime enters with an even exponent, so $\\sigma(n)$ is a product of odd numbers and hence odd.',
        isKeyManipulation: true,
        tag: 'sq-or-2sq',
        chips: [{ text: '$\\sigma(n) \\text{ odd} \\iff n \\in \\{m^2, 2m^2\\}$', tone: 'gold', tag: 'sq-or-2sq' }],
      },
    ],
    takeaway:
      'Compare the two parity characterizations: $\\tau(n)$ is odd $\\iff n = m^2$, whereas $\\sigma(n)$ is odd $\\iff n = m^2$ or $n = 2m^2$, because $\\sigma(2^a) = 2^{a+1} - 1$ is always odd.',
    pitfall:
      'The parity rules for $\\sigma(n)$ and $\\tau(n)$ differ by a factor of $2$: $\\tau(n)$ is odd if and only if $n = m^2$, whereas $\\sigma(n)$ is odd if and only if $n = m^2$ or $n = 2m^2$.\n\nThe extra $2m^2$ family enters because $\\sigma(2^a) = 2^{a+1} - 1$ is odd for every $a \\ge 0$, whether $a$ is even or odd.',
    relations: [
      { kind: 'commonlyConfusedWith', target: '6/thm-6.3' },
    ],
  },
  {
    id: 'l1.3',
    chapter: 6,
    badge: 'L1.3',
    title: 'Base-10 Digits and Digital Root of Even Perfect Numbers',
    kind: 'L1',
    stage: 'L1',
    mode: 'algebraic',
    source: 'Burton 11.2 #3',
    page: 229,
    statement:
      'Prove that every even perfect number $n = 2^{p-1}(2^p - 1)$ satisfies: (a) $n$ ends in the digit $6$ or the two digits $28$ in base $10$; (b) if $n > 6$, then $n \\equiv 1 \\pmod{9}$ (i.e., its iterated digital root is $1$).',
    hint:
      'Check $p = 2$ separately, then split odd primes $p$ into $p \\equiv 1 \\pmod{4}$ and $p \\equiv 3 \\pmod{4}$ to inspect $2^{p-1}(2^p - 1)$ modulo $10$ and modulo $100$. For part (b), use the period of $2^k$ modulo $9$.',
    keyIdea:
      'For $p = 2$, $n = 6$. Every odd prime $p$ satisfies $p \\equiv 1$ or $3 \\pmod{4}$; plugging $p = 4k + 1$ and $p = 4k + 3$ into $2^{p-1}(2^p - 1)$ immediately pins $n \\pmod{10}$ (and $\\pmod{100}$ for $p = 4k + 3$), while $2^6 \\equiv 1 \\pmod{9}$ handles part (b).',
    steps: [
      {
        label: '1. Base case p = 2 and odd-prime split p mod 4',
        whyMove:
          'Start from the Euclid–Euler form $n = 2^{p-1}(2^p - 1)$ and isolate $p = 2$: every remaining prime $p$ is odd, so splitting modulo $4$ aligns with the period $4$ of powers of $2$ modulo $10$.',
        lines: [
          {
            math: 'n = 2^{p-1}(2^p - 1) \\qquad (p \\text{ and } 2^p - 1 \\text{ prime, Thm 6.5})',
            reason: 'Invoke the Euclid–Euler characterization of all even perfect numbers.',
          },
          {
            math: 'p = 2 \\implies n = 2^1(2^2 - 1) = 6 \\; (\\text{ends in } 6)',
            reason: 'Handle the sole even prime $p = 2$ directly; $n = 6$ satisfies part (a) and is excluded from part (b).',
          },
          {
            math: 'p \\text{ odd prime} \\implies p = 4k + 1 \\; (k \\ge 1) \\quad \\text{or} \\quad p = 4k + 3 \\; (k \\ge 0)',
            reason: 'Classify every odd prime $p \\ge 3$ modulo $4$ to control $2^{p-1}$ modulo $10$ and $100$.',
            highlight: true,
          },
        ],
        math: ['p = 2 \\implies n = 6, \\qquad p \\text{ odd prime} \\implies p = 4k + 1 \\; (k \\ge 1) \\text{ or } p = 4k + 3 \\; (k \\ge 0)'],
        note: 'By Euclid–Euler (Thm 6.5), every even perfect number has the form $n = 2^{p-1}(2^p - 1)$ with $p$ prime. The case $p = 2$ gives $n = 6$, which ends in $6$.',
        tag: 'split-p',
        chips: [{ text: '$p = 2,\\; 4k+1,\\; 4k+3$', tone: 'blue', tag: 'split-p' }],
      },
      {
        label: '2. Case p = 4k + 1: last digit is 6',
        whyMove:
          'Write $2^{p-1} = 2^{4k} = 16^k$ because $6$ is idempotent modulo $10$ ($6^k \\equiv 6 \\pmod{10}$ for all $k \\ge 1$), collapsing both factors of $n$ to constant residues mod $10$.',
        lines: [
          {
            math: 'p = 4k + 1 \\; (k \\ge 1) \\implies 2^{p-1} = 2^{4k} = 16^k \\equiv 6^k \\equiv 6 \\pmod{10}',
            reason: 'Since $6 \\cdot 6 = 36 \\equiv 6 \\pmod{10}$, every positive power of $16$ ends in $6$.',
          },
          {
            math: 'n = 2^{p-1}(2^p - 1) = 2^{4k}(2 \\cdot 2^{4k} - 1) \\equiv 6(2 \\cdot 6 - 1) = 6 \\cdot 11 = 66 \\equiv 6 \\pmod{10}',
            reason: 'Substitute $2^{4k} \\equiv 6 \\pmod{10}$ into both factors to prove $n$ ends in the digit $6$.',
            highlight: true,
          },
        ],
        math: ['p = 4k + 1 \\; (k \\ge 1) \\implies 2^{p-1} = 16^k \\equiv 6 \\pmod{10} \\implies n = 2^{p-1}(2^p - 1) \\equiv 6(2 \\cdot 6 - 1) = 66 \\equiv 6 \\pmod{10}'],
        note: 'For $p = 4k + 1$ ($k \\ge 1$), since $16^1 = 16$ and $6 \\cdot 6 = 36 \\equiv 6 \\pmod{10}$, every positive power $2^{p-1} = 16^k$ ends in $6$, making $n = 2^{4k}(2^{4k+1} - 1) \\equiv 6 \\cdot 1 = 6 \\pmod{10}$.',
        isKeyManipulation: true,
        tag: 'case-4k1',
        chips: [{ text: '$p = 4k+1 \\implies n \\equiv 6 \\pmod{10}$', tone: 'green', tag: 'case-4k1' }],
      },
      {
        label: '3. Case p = 4k + 3: last two digits are 28',
        whyMove:
          'Write $16^k = 1 + 5t$ (using $16 \\equiv 1 \\pmod{5}$) instead of tracking powers mod $100$: expanding $(4 + 20t)(7 + 40t)$ exposes a clean multiple of $100$ right away.',
        lines: [
          {
            math: '16 \\equiv 1 \\pmod{5} \\implies 16^k = 1 + 5t \\quad (t \\in \\mathbb{Z}_{\\ge 0})',
            reason: 'Every power of $16$ leaves remainder $1$ modulo $5$, letting us parametrize $16^k$ linearly in $t$.',
          },
          {
            math: '2^{4k+2} = 4 \\cdot 16^k = 4 + 20t, \\qquad 2^{4k+3} - 1 = 8 \\cdot 16^k - 1 = 7 + 40t',
            reason: 'Express both factors of $n = 2^{p-1}(2^p - 1)$ for $p = 4k + 3$ in terms of $t$.',
          },
          {
            math: 'n = (4 + 20t)(7 + 40t) = 28 + 300t + 800t^2 = 28 + 100(3t + 8t^2) \\equiv 28 \\pmod{100}',
            reason: 'Both the $t$-term ($160t + 140t = 300t$) and $t^2$-term ($800t^2$) are multiples of $100$, locking the last two digits at $28$.',
            highlight: true,
          },
        ],
        math: [
          '16 \\equiv 1 \\pmod{5} \\implies 16^k = 1 + 5t \\; (t \\in \\mathbb{Z}_{\\ge 0})',
          'n = 2^{4k+2}(2^{4k+3} - 1) = (4 + 20t)(7 + 40t) = 28 + 100(3t + 8t^2) \\equiv 28 \\pmod{100}',
        ],
        note: 'Because $16^k \\equiv 1 \\pmod{5}$, writing $16^k = 1 + 5t$ gives $2^{4k+2} = 4 \\cdot 16^k = 4 + 20t$ and $2^{4k+3} - 1 = 8 \\cdot 16^k - 1 = 7 + 40t$. Multiplying yields $28 + 300t + 800t^2 \\equiv 28 \\pmod{100}$ universally (e.g., $28, 8128, 137438691328$).',
        isKeyManipulation: true,
        tag: 'ends-28',
        chips: [{ text: '$n = 28 + 100(3t + 8t^2) \\equiv 28 \\pmod{100}$', tone: 'gold', tag: 'ends-28' }],
      },
      {
        label: '4. Part (b): Digital root n ≡ 1 (mod 9) for n > 6',
        whyMove:
          'Because $2^6 = 64 \\equiv 1 \\pmod{9}$ has period $6$, split odd primes $p > 2$ into $p = 3$ and $p = 6k \\pm 1$ so all powers $2^{6k}$ drop out modulo $9$.',
        lines: [
          {
            math: 'p = 3 \\implies n = 28 \\equiv 1 \\pmod{9}; \\qquad 2^{6k} = 64^k \\equiv 1^k = 1 \\pmod{9}',
            reason: 'Check $p = 3$ directly and use $2^6 = 64 = 7 \\cdot 9 + 1 \\equiv 1 \\pmod{9}$ for primes $p \\ge 5$.',
          },
          {
            math: 'p = 6k + 1 \\implies n = 2^{6k}(2 \\cdot 2^{6k} - 1) \\equiv 1(2 - 1) = 1 \\pmod{9}',
            reason: 'Substitute $2^{6k} \\equiv 1 \\pmod{9}$ into both factors for primes $p \\equiv 1 \\pmod{6}$.',
          },
          {
            math: 'p = 6k - 1 \\implies 2^{p-1} = 2^{6(k-1) + 4} \\equiv 16 \\equiv 7 \\pmod{9},\\; 2^p - 1 \\equiv 14 - 1 \\equiv 4 \\pmod{9}',
            reason: 'Reduce $2^{6k-2} \\equiv 2^4 \\equiv 7$ and $2^{6k-1} - 1 \\equiv 2 \\cdot 7 - 1 \\equiv 4 \\pmod{9}$ for $p \\equiv 5 \\pmod{6}$.',
          },
          {
            math: 'n \\equiv 7 \\cdot 4 = 28 \\equiv 1 \\pmod{9} \\implies \\text{digital root}(n) = 1 \\quad (\\forall \\text{ even perfect } n > 6)',
            reason: 'Every case with $p \\ge 3$ gives $n \\equiv 1 \\pmod{9}$, fixing the iterated digital root at $1$.',
            highlight: true,
          },
        ],
        math: [
          'p > 2 \\text{ prime} \\implies p = 3 \\text{ or } p = 6k \\pm 1, \\qquad 2^{6k} = 64^k \\equiv 1 \\pmod{9}',
          'p = 6k+1: n \\equiv 1(2-1) = 1 \\pmod{9}; \\qquad p = 6k-1: n \\equiv 7(5-1) = 28 \\equiv 1 \\pmod{9}',
        ],
        note: 'For $p = 3$, we have $n = 28 \\equiv 1 \\pmod{9}$. For $p = 6k + 1$, $2^{p-1} = 2^{6k} \\equiv 1 \\pmod{9}$ and $2^p - 1 \\equiv 1 \\pmod{9}$, so $n \\equiv 1 \\pmod{9}$.\n\nFor $p = 6k - 1$, $2^{p-1} = 2^{6k-2} \\equiv 2^4 = 16 \\equiv 7 \\pmod{9}$ and $2^p - 1 \\equiv 14 - 1 \\equiv 4 \\pmod{9}$, giving $n \\equiv 7 \\cdot 4 = 28 \\equiv 1 \\pmod{9}$. Thus every even perfect number $n > 6$ has digital root $1$.',
        isKeyManipulation: true,
        tag: 'mod-9',
        chips: [{ text: '$n > 6 \\implies n \\equiv 1 \\pmod{9}$', tone: 'violet', tag: 'mod-9' }],
      },
    ],
    altSolutions: [
      {
        title: 'Alternative Solution · CRT Modulo 4 and 25 for p = 4k + 3',
        summary: 'Prove n ≡ 28 (mod 100) for p = 4k + 3 by solving n ≡ 0 (mod 4) and n ≡ 3 (mod 25) separately via CRT.',
        steps: [
          {
            label: '1. Mod-4 congruence',
            whyMove:
              'To find $n \\pmod{100}$ without introducing an auxiliary parameter $t$, split $100 = 4 \\cdot 25$ into coprime prime powers via CRT; the mod-$4$ congruence follows from $2^{p-1}$.',
            lines: [
              {
                math: 'p = 4k + 3 \\ge 3 \\implies p - 1 = 4k + 2 \\ge 2 \\implies 4 \\mid 2^{p-1} \\mid n',
                reason: 'Even at $k = 0$, the power $2^{p-1}$ supplies at least $2^2 = 4$.',
              },
              {
                math: 'n \\equiv 0 \\pmod{4}',
                reason: 'Record the first CRT congruence modulo $4$.',
                highlight: true,
              },
            ],
            math: ['p = 4k + 3 \\ge 3 \\implies 2^{p-1} = 2^{4k+2} \\ge 4 \\implies n \\equiv 0 \\pmod{4}'],
            note: 'Since $p = 4k + 3 \\ge 3$, the exponent $p - 1 = 4k + 2$ is at least $2$, so $2^{p-1}$ always contains a factor of $4$ and forces $n \\equiv 0 \\pmod{4}$.',
            tag: 'crt-4',
            chips: [{ text: '$n \\equiv 0 \\pmod{4}$', tone: 'blue', tag: 'crt-4' }],
          },
          {
            label: '2. Mod-25 congruence via 16ᵏ = (1 + 15)ᵏ ≡ 1 + 15k (mod 25)',
            whyMove:
              'Expand $16^k = (1 + 15)^k$ modulo $25$: because $25 \\mid 15^2 = 225$, every binomial term past degree $1$ vanishes, leaving a linear congruence in $k$ whose $k$-terms cancel mod $25$.',
            lines: [
              {
                math: '16^k = (1 + 15)^k \\equiv 1 + 15k \\pmod{25} \\qquad (25 \\mid 15^2 = 225)',
                reason: 'Truncate the binomial expansion at degree $1$ because $15^j \\equiv 0 \\pmod{25}$ for all $j \\ge 2$.',
              },
              {
                math: 'n = 4 \\cdot 16^k (8 \\cdot 16^k - 1) \\equiv 4(1 + 15k)(7 + 120k) \\pmod{25}',
                reason: 'Substitute $16^k \\equiv 1 + 15k \\pmod{25}$ into $2^{4k+2} = 4 \\cdot 16^k$ and $2^{4k+3} - 1 = 8 \\cdot 16^k - 1$.',
              },
              {
                math: '4(1 + 15k)(7 + 120k) = 28 + 900k + 7200k^2 \\equiv 28 \\equiv 3 \\pmod{25}',
                reason: 'Both $900 = 36 \\cdot 25$ and $7200 = 288 \\cdot 25$ vanish modulo $25$, leaving $n \\equiv 3 \\pmod{25}$.',
                highlight: true,
              },
            ],
            math: ['16^k = (1 + 15)^k \\equiv 1 + 15k \\pmod{25} \\implies n \\equiv 4(1+15k)(7 + 120k) \\equiv 28 + 900k \\equiv 3 \\pmod{25}'],
            note: 'By binomial expansion $(1+15)^k \\equiv 1 + 15k \\pmod{25}$ because $25 \\mid 15^2$. Expanding modulo $25$ eliminates both the $k$-term ($4(120 + 105)k = 900k \\equiv 0 \\pmod{25}$) and the $k^2$-term ($4(15k)(120k) = 7200k^2 \\equiv 0 \\pmod{25}$).',
            isKeyManipulation: true,
            tag: 'crt-25',
            chips: [{ text: '$n \\equiv 3 \\pmod{25}$', tone: 'green', tag: 'crt-25' }],
          },
          {
            label: '3. Recombine by CRT (gcd(4, 25) = 1)',
            lines: [
              {
                math: '28 \\equiv 0 \\pmod{4}, \\qquad 28 \\equiv 3 \\pmod{25}, \\qquad \\gcd(4, 25) = 1',
                reason: 'Verify that $28$ satisfies both congruences modulo the coprime factors $4$ and $25$.',
              },
              {
                math: 'n \\equiv 28 \\pmod{100}',
                reason: 'Uniqueness in the Chinese Remainder Theorem (Thm 4.7) locks the last two digits at $28$.',
                highlight: true,
              },
            ],
            math: ['n \\equiv 0 \\pmod{4},\\; n \\equiv 3 \\pmod{25} \\implies n \\equiv 28 \\pmod{100}'],
            note: 'Since $28 \\equiv 0 \\pmod{4}$ and $28 \\equiv 3 \\pmod{25}$, CRT uniquely forces $n \\equiv 28 \\pmod{100}$.',
            tag: 'crt-100',
            chips: [{ text: '$n \\equiv 28 \\pmod{100}$', tone: 'gold', tag: 'crt-100' }],
          },
        ],
      },
    ],
    takeaway:
      'Writing $16^k = 1 + 5t$ turns the mod-$100$ check for $p = 4k + 3$ into a one-line polynomial expansion $(4+20t)(7+40t) = 28 + 100(3t+8t^2)$ with zero casework.',
    pitfall:
      'Watch two boundary details. First, $n = 6$ (from $p = 2$) ends in $6$ yet fails part (b) because $6 \\equiv 6 \\not\\equiv 1 \\pmod{9}$.\n\nSecond, when $p = 4k + 1$, such as $p = 5, 13, 17$, the tens digit is not fixed: $496$ ends in $96$ while $33550336$ ends in $36$. Only $p = 4k + 3$ fixes the last two digits at $28$.',
    relations: [
      { kind: 'requires', target: '6/thm-6.5' },
    ],
  },
  {
    id: 'l1.4',
    chapter: 6,
    badge: 'L1.4',
    title: 'Primes Making τ(p² + 11) = 6',
    kind: 'L1',
    stage: 'L1',
    mode: 'algebraic',
    priority: 'essential',
    source: 'Russia 1995 / Titu 104 Intro #19',
    page: 230,
    statement:
      'Find all prime numbers $p$ such that $p^2 + 11$ has exactly $6$ positive divisors (i.e., $\\tau(p^2 + 11) = 6$).',
    hint:
      'Check $p = 2$ and $p = 3$ by hand first. For every prime $p \\ge 5$, determine $p^2 + 11$ modulo $12$ and compare $\\tau(p^2 + 11)$ with $\\tau(12)$ when $p^2 + 11 > 12$.',
    keyIdea:
      'Test $p = 2, 3$ first; for every prime $p \\ge 5$, $\\gcd(p, 6) = 1$ forces $p^2 \\equiv 1 \\pmod{12}$ and hence $12 \\mid (p^2 + 11)$. Because $\\tau(12) = 6$ already, any strictly larger multiple of $12$ has at least $7$ divisors.',
    steps: [
      {
        label: '1. Test small primes p = 2 and p = 3',
        whyMove:
          'Before using modular restrictions for primes $p \\ge 5$ (coprime to $6$), test the two exceptional primes $p = 2$ and $p = 3$ directly so no valid solution is overlooked.',
        lines: [
          {
            math: 'p = 2 \\implies p^2 + 11 = 15 = 3 \\cdot 5 \\implies \\tau(15) = (1 + 1)(1 + 1) = 4 \\ne 6',
            reason: 'Compute $\\tau(2^2 + 11) = 4$ via Theorem 6.2(1); $p = 2$ is rejected.',
          },
          {
            math: 'p = 3 \\implies p^2 + 11 = 20 = 2^2 \\cdot 5 \\implies \\tau(20) = (2 + 1)(1 + 1) = 6 \\;\\checkmark',
            reason: 'Verify that $p = 3$ produces $20 = 2^2 \\cdot 5$, which has exactly $6$ positive divisors.',
            highlight: true,
          },
        ],
        math: ['p = 2: \\; p^2 + 11 = 15 = 3 \\cdot 5 \\implies \\tau(15) = 4 \\ne 6', 'p = 3: \\; p^2 + 11 = 20 = 2^2 \\cdot 5 \\implies \\tau(20) = 6 \\;\\checkmark'],
        note: 'Always check the exceptional primes $2$ and $3$ first before using mod-$6$ or mod-$12$ tricks: $p = 2$ yields only $4$ divisors, while $p = 3$ gives $20 = 2^2 \\cdot 5$ with exactly $6$ divisors.',
        tag: 'small-p',
        chips: [{ text: '$p = 3 \\implies \\tau(20) = 6$', tone: 'green', tag: 'small-p' }],
      },
      {
        label: '2. For p ≥ 5, show 12 divides p² + 11',
        whyMove:
          'Every prime $p \\ge 5$ is coprime to $6$, forcing $p^2 \\equiv 1 \\pmod{12}$ (and even $\\pmod{24}$); adding $11$ then guarantees the fixed divisor $12$, which already carries $6$ divisors of its own.',
        lines: [
          {
            math: 'p \\ge 5 \\text{ prime} \\implies \\gcd(p, 6) = 1 \\implies p = 6k \\pm 1',
            reason: 'Primes exceeding $3$ are divisible by neither $2$ nor $3$, so they fall in $\\pm 1 \\pmod{6}$.',
          },
          {
            math: 'p^2 = (6k \\pm 1)^2 = 36k^2 \\pm 12k + 1 \\equiv 1 \\pmod{12}',
            reason: 'Squaring $6k \\pm 1$ leaves remainder $1$ modulo $12$ (and in fact modulo $24$).',
          },
          {
            math: 'p^2 + 11 \\equiv 1 + 11 = 12 \\equiv 0 \\pmod{12} \\implies 12 \\mid (p^2 + 11)',
            reason: 'Adding $11$ forces $12$ to divide $p^2 + 11$ for every prime $p \\ge 5$.',
            highlight: true,
          },
        ],
        math: ['p \\ge 5 \\text{ prime} \\implies p \\equiv \\pm 1 \\pmod{6} \\implies p^2 \\equiv 1 \\pmod{12} \\implies 12 \\mid (p^2 + 11)'],
        note: 'More specifically, $p^2 \\equiv 1 \\pmod{24}$ for every prime $p \\ge 5$, so in fact $12 \\mid (p^2 + 11)$ (since $1 + 11 = 12$).',
        isKeyManipulation: true,
        tag: 'div-12',
        chips: [{ text: '$12 \\mid (p^2 + 11)$', tone: 'blue', tag: 'div-12' }],
      },
      {
        label: '3. Strict monotonicity of τ under divisibility eliminates p ≥ 5',
        whyMove:
          'Compare $p^2 + 11$ against its divisor $12$: because $12$ already has $\\tau(12) = 6$ divisors, strict inequality $p^2 + 11 > 12$ guarantees at least a seventh divisor, ruling out every $p \\ge 5$ at once.',
        lines: [
          {
            math: 'p \\ge 5 \\implies p^2 + 11 \\ge 25 + 11 = 36 > 12',
            reason: 'Confirm that $p^2 + 11$ is strictly larger than $12$, so it is a fresh divisor outside the six divisors of $12$.',
          },
          {
            math: '12 \\mid (p^2 + 11) \\implies 1, 2, 3, 4, 6, 12, p^2 + 11 \\text{ all divide } p^2 + 11 \\implies \\tau(p^2 + 11) \\ge \\tau(12) + 1 = 7 > 6',
            reason: 'All $6$ divisors of $12$ plus $p^2 + 11$ itself yield at least $7$ distinct divisors, contradicting $\\tau = 6$.',
          },
          {
            math: 'p = 3 \\text{ is the unique prime with } \\tau(p^2 + 11) = 6',
            reason: 'Combine Steps 1–3 to conclude that $p = 3$ is the sole solution.',
            highlight: true,
          },
        ],
        math: ['p \\ge 5 \\implies p^2 + 11 \\ge 36 > 12,\\quad 12 \\mid (p^2 + 11) \\implies \\tau(p^2 + 11) \\ge \\tau(12) + 1 = 7 > 6'],
        note: 'All six divisors of $12$ ($1, 2, 3, 4, 6, 12$) divide $p^2 + 11$, and $p^2 + 11 > 12$ itself provides a seventh distinct divisor. Thus $\\tau(p^2 + 11) \\ge 7$, contradiction. Hence $p = 3$ is the unique prime.',
        isKeyManipulation: true,
        tag: 'mono-tau',
        chips: [{ text: '$a \\mid b,\\; a < b \\implies \\tau(b) > \\tau(a)$', tone: 'gold', tag: 'mono-tau' }],
      },
    ],
    takeaway:
      'When $p$ is prime and $p^2 + c$ appears, check $p^2 \\equiv 1 \\pmod{24}$ for $p \\ge 5$: if some fixed divisor $d \\mid (1 + c)$ already has $\\tau(d) \\ge K$, monotonicity ($d \\mid N$ and $d < N \\implies \\tau(N) \\ge \\tau(d) + 1$) immediately rules out all $p \\ge 5$.',
    pitfall:
      'Do not jump straight to $p \\equiv \\pm 1 \\pmod{6}$ without testing the exceptional primes $p = 2$ and $p = 3$ first. In fact, $p = 3$ is the unique solution precisely because it escapes $p^2 \\equiv 1 \\pmod{12}$.\n\nAlso verify $p^2 + 11 > 12$ before invoking strict divisibility monotonicity: $d \\mid N$ and $d < N$ imply $\\tau(N) > \\tau(d)$.',
    relations: [
      { kind: 'requires', target: '6/thm-6.2' },
    ],
  },
  {
    id: 'l1.5',
    chapter: 6,
    badge: 'L1.5',
    title: 'Convolution Evaluation and Inequality',
    kind: 'L1',
    stage: 'L1',
    mode: 'algebraic',
    source: 'Burton 7.4 #1, #2b',
    page: 230,
    statement:
      '(a) Evaluate $F(n) = \\sum_{d \\mid n} \\mu(d)\\,\\varphi(d)$ in closed product form and verify your answer at $n = 12$. (b) Prove that $\\varphi(n)\\,\\tau(n) \\ge n$ for every positive integer $n \\in \\mathbb{N}$.',
    hint:
      'Reduce both parts to prime powers $n = p^e$ using multiplicativity. In (a), $\\mu(p^i) = 0$ for $i \\ge 2$ leaves only two terms; in (b), rewrite the inequality as $\\prod \\frac{\\varphi(p^e)\\tau(p^e)}{p^e} \\ge 1$ and bound each factor.',
    keyIdea:
      'Both parts are multiplicative: for (a), square-free truncation yields $\\prod_{p\\mid n}(1 - \\varphi(p)) = \\prod_{p\\mid n}(2 - p)$; for (b), reduce $\\varphi(n)\\tau(n)/n \\ge 1$ to a single prime power $p^e$, where $(1 - 1/p)(e + 1) \\ge \\frac{1}{2} \\cdot 2 = 1$.',
    steps: [
      {
        label: '1. Part (a): Collapse ∑ μ(d)φ(d) via square-free truncation',
        whyMove:
          'Apply Theorem 6.9 and square-free truncation (Def 6.13) to $F(n) = \\sum_{d \\mid n} \\mu(d)\\varphi(d)$: because $\\mu(p^i) = 0$ for $i \\ge 2$, each prime power collapses to two terms $1 - \\varphi(p)$.',
        lines: [
          {
            math: '\\mu,\\; \\varphi \\text{ multiplicative} \\implies \\mu \\cdot \\varphi \\text{ multiplicative} \\xrightarrow{\\text{Thm 6.9}} F(n) = \\sum_{d \\mid n} \\mu(d)\\,\\varphi(d) \\text{ multiplicative}',
            reason: 'Pointwise products and divisor sums of multiplicative functions remain multiplicative.',
          },
          {
            math: 'F(p^e) = \\mu(1)\\varphi(1) + \\mu(p)\\varphi(p) + \\sum_{i=2}^e 0 = 1 - (p - 1) = 2 - p \\qquad (e \\ge 1)',
            reason: 'Higher powers $p^i$ ($i \\ge 2$) vanish since $\\mu(p^i) = 0$, while $\\mu(p) = -1$ and $\\varphi(p) = p - 1$.',
          },
          {
            math: 'F(n) = \\prod_{p^e \\parallel n} F(p^e) = \\prod_{p \\mid n} (2 - p) \\qquad (\\text{with } F(1) = 1)',
            reason: 'Multiply the prime-power factors across all distinct primes dividing $n$ (empty product $= 1$ at $n = 1$).',
            highlight: true,
          },
        ],
        math: ['F(n) = \\sum_{d \\mid n} \\mu(d)\\,\\varphi(d) = \\prod_{p \\mid n} \\bigl(1 - \\varphi(p)\\bigr) = \\prod_{p \\mid n} (2 - p)'],
        note: 'Since $\\mu \\cdot \\varphi$ is multiplicative, $F$ is multiplicative (Thm 6.9). On $p^e$, only $d = 1$ and $d = p$ survive: $F(p^e) = \\mu(1)\\varphi(1) + \\mu(p)\\varphi(p) = 1 - (p - 1) = 2 - p$.',
        isKeyManipulation: true,
        tag: 'mu-phi-prod',
        chips: [{ text: '$F(n) = \\prod_{p \\mid n} (2 - p)$', tone: 'blue', tag: 'mu-phi-prod' }],
      },
      {
        label: '2. Verify Part (a) directly at n = 12',
        lines: [
          {
            math: '\\text{Product formula at } n = 12 = 2^2 \\cdot 3: \\quad F(12) = (2 - 2)(2 - 3) = 0 \\cdot (-1) = 0',
            reason: 'Any even $n$ supplies the factor $2 - 2 = 0$, making the entire product vanish.',
          },
          {
            math: '\\text{Direct sum: } \\mu(1)\\varphi(1) + \\mu(2)\\varphi(2) + \\mu(3)\\varphi(3) + \\mu(6)\\varphi(6) = 1(1) - 1(1) - 1(2) + 1(2) = 0',
            reason: 'Drop $d = 4, 12$ (where $\\mu = 0$) and sum the four square-free divisors of $12$ to confirm $0$.',
            highlight: true,
          },
        ],
        math: [
          '\\text{Product: } (2 - 2)(2 - 3) = 0 \\qquad (\\text{indeed } F(n) = 0 \\text{ for all even } n)',
          '\\text{Direct sum: } \\mu(1)\\varphi(1)+\\mu(2)\\varphi(2)+\\mu(3)\\varphi(3)+\\mu(6)\\varphi(6) = 1(1)-1(1)-1(2)+1(2) = 0',
        ],
        note: 'The prime-power product makes the cancellation transparent: whenever $n$ is even, the $p = 2$ factor equals $2 - 2 = 0$, forcing the entire divisor sum to vanish.',
        tag: 'verify-12',
        chips: [{ text: '$2 \\mid n \\implies F(n) = 0$', tone: 'green', tag: 'verify-12' }],
      },
      {
        label: '3. Part (b): Prime-power reduction of φ(n)τ(n) / n ≥ 1',
        whyMove:
          'Divide the target inequality $\\varphi(n)\\tau(n) \\ge n$ by $n$ so the left-hand side becomes a multiplicative ratio: proving each prime-power factor is $\\ge 1$ establishes the global inequality.',
        lines: [
          {
            math: 'n = 1:\\; \\varphi(1)\\tau(1) = 1 \\ge 1; \\qquad n > 1:\\; \\frac{\\varphi(n)\\,\\tau(n)}{n} = \\prod_{p^e \\parallel n} \\frac{\\varphi(p^e)\\,\\tau(p^e)}{p^e}',
            reason: 'Verify $n = 1$ separately and factor the multiplicative ratio across exact prime powers $p^e \\parallel n$.',
          },
          {
            math: '\\frac{\\varphi(p^e)\\,\\tau(p^e)}{p^e} = \\frac{p^{e-1}(p - 1) \\cdot (e + 1)}{p^e} = \\left(1 - \\frac{1}{p}\\right)(e + 1)',
            reason: 'Substitute $\\varphi(p^e) = p^{e-1}(p - 1)$ and $\\tau(p^e) = e + 1$ (Thm 6.2(1)) and cancel $p^{e-1}$.',
            highlight: true,
          },
        ],
        math: ['\\frac{\\varphi(n)\\,\\tau(n)}{n} = \\prod_{p^e \\parallel n} \\frac{\\varphi(p^e)\\,\\tau(p^e)}{p^e} = \\prod_{p^e \\parallel n} \\left(1 - \\frac{1}{p}\\right)(e + 1)'],
        note: 'Since $n \\mapsto \\varphi(n)\\tau(n)/n$ is multiplicative, it suffices to show each prime-power factor is $\\ge 1$.',
        isKeyManipulation: true,
        tag: 'ratio-split',
        chips: [{ text: '$\\left(1 - \\frac{1}{p}\\right)(e + 1) \\ge 1$', tone: 'gold', tag: 'ratio-split' }],
      },
      {
        label: '4. Bound each prime-power factor ≥ 1',
        lines: [
          {
            math: 'p \\ge 2 \\implies 1 - \\frac{1}{p} \\ge 1 - \\frac{1}{2} = \\frac{1}{2}, \\qquad e \\ge 1 \\implies e + 1 \\ge 2',
            reason: 'Bound each component from below using the smallest prime $p = 2$ and smallest exponent $e = 1$.',
          },
          {
            math: '\\left(1 - \\frac{1}{p}\\right)(e + 1) \\ge \\frac{1}{2} \\cdot 2 = 1 \\implies \\frac{\\varphi(n)\\,\\tau(n)}{n} \\ge 1 \\implies \\varphi(n)\\,\\tau(n) \\ge n',
            reason: 'Multiplying factors $\\ge 1$ keeps the product $\\ge 1$, with equality iff every factor hits $p = 2, e = 1$ (so $n \\in \\{1, 2\\}$).',
            highlight: true,
          },
        ],
        math: ['p \\ge 2,\\; e \\ge 1 \\implies \\left(1 - \\frac{1}{p}\\right)(e + 1) \\ge \\left(1 - \\frac{1}{2}\\right)(1 + 1) = \\frac{1}{2} \\cdot 2 = 1'],
        note: 'Every prime-power factor is at least $1$, so their product is at least $1$, proving $\\varphi(n)\\tau(n) \\ge n$ for all $n \\in \\mathbb{N}$. Equality holds if and only if $n = 1$ or $n = 2$.',
        tag: 'ineq-done',
        chips: [{ text: '$\\varphi(n)\\tau(n) \\ge n$', tone: 'violet', tag: 'ineq-done' }],
      },
    ],
    takeaway:
      'Write multiplicative inequalities such as $\\varphi(n)\\tau(n) \\ge n$ or $\\sigma(n)/n < \\prod p/(p-1)$ as a product over $p^e \\parallel n$, reducing the inequality to bounding a single two-variable factor in $(p, e)$.',
    pitfall:
      'In part (a), do not replace $\\varphi(p) = p - 1$ with $p$. Since $1 - \\varphi(p) = 1 - (p - 1) = 2 - p$ rather than $1 - p$, we get $F(n) = 0$ for every even $n$, and $F(n)$ is negative whenever $n$ has an odd number of distinct odd prime factors, such as $F(3) = -1$.\n\nIn part (b), check $n = 1$ directly because its prime-power product is empty.',
    relations: [
      { kind: 'requires', target: '6/def-6.13' },
      { kind: 'requires', target: '6/thm-6.2' },
      { kind: 'requires', target: '6/thm-6.9' },
    ],
  },
];
