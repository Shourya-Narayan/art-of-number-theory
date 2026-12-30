import type { ProofItemData } from './types';

/**
 * Chapter 5: Fermat's Little Theorem, Euler's, Wilson's & Binomial Congruences
 * Worked Examples (7 items: WE 5.17–5.23) + Level 1 Problems (5 items: L1.1–L1.5)
 */
export const CH05_EXAMPLE_L1_ITEMS: ProofItemData[] = [
  {
    id: 'we-5.17',
    chapter: 5,
    badge: 'WE 5.17',
    title: 'Simultaneous Divisibility via FLT & CRT (Burton)',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    source: 'Burton',
    page: 189,
    statement: 'Prove that for every integer $n$, $42 \\mid (n^7 - n)$.',
    hint:
      'Factor $42$ into distinct primes and test $n^7 - n$ modulo each prime separately. Check how each $p - 1$ divides $7 - 1 = 6$ so Theorem 5.1 applies to every prime factor before merging via CRT.',
    keyIdea:
      'To prove a polynomial $n^k - n$ is divisible by a composite number, factor the modulus into prime powers first. Here $42 = 2 \\cdot 3 \\cdot 7$ is square-free, and $p - 1$ divides $7 - 1 = 6$ for each prime $p \\in \\{2, 3, 7\\}$, so Fermat’s Little Theorem settles each factor separately.',
    steps: [
      {
        label: '1. Factor 42 into pairwise coprime primes',
        whyMove:
          'Split the composite divisor $42$ into pairwise coprime primes $2 \\cdot 3 \\cdot 7$ so CRT converts one composite divisibility into three independent prime checks, each matching $(p - 1) \\mid (7 - 1)$.',
        lines: [
          {
            math: '42 = 2 \\cdot 3 \\cdot 7, \\qquad \\gcd(2, 3) = \\gcd(2, 7) = \\gcd(3, 7) = 1',
            reason: 'Factor $42$ into pairwise coprime prime moduli so CRT (Theorem 4.7) applies cleanly.',
          },
          {
            math: '42 \\mid (n^7 - n) \\iff 2 \\mid (n^7 - n),\\; 3 \\mid (n^7 - n),\\; \\text{and } 7 \\mid (n^7 - n)',
            reason: 'Equivalently, we verify $n^7 \\equiv n$ modulo $2$, $3$, and $7$ independently.',
            highlight: true,
          },
        ],
        math: ['42 = 2 \\cdot 3 \\cdot 7, \\qquad \\operatorname{lcm}(2, 3, 7) = 42'],
        note: 'By Theorem 4.7 (CRT), it suffices to show $n^7 \\equiv n$ modulo $7$, modulo $3$, and modulo $2$ independently.',
        tag: 'factor',
        chips: [{ text: '$42 = 2 \\cdot 3 \\cdot 7$', tone: 'blue', tag: 'factor' }],
      },
      {
        label: '2. Check modulo 7 and modulo 3 using Fermat’s Little Theorem',
        whyMove:
          'Invoke the unconditional form $n^p \\equiv n \\pmod{p}$ rather than $n^{p-1} \\equiv 1 \\pmod{p}$ so we never split cases on $p \\mid n$, then iterate $n^3 \\equiv n \\pmod{3}$ twice to reduce $n^7$ down to $n$.',
        lines: [
          {
            math: 'n^7 \\equiv n \\pmod{7}',
            reason: 'Apply the unconditional form of Fermat’s Little Theorem (Theorem 5.1(b)) directly at $p = 7$ (for every integer $n$, whether or not $7 \\mid n$).',
          },
          {
            math: 'n^3 \\equiv n \\pmod{3} \\implies n^7 = (n^3)^2 \\cdot n \\equiv n^2 \\cdot n = n^3 \\pmod{3}',
            reason: 'Apply Theorem 5.1(b) at $p = 3$ (whether or not $3 \\mid n$) and replace each $n^3$ factor by $n$ modulo $3$.',
          },
          {
            math: 'n^7 \\equiv n^3 \\equiv n \\pmod{3} \\implies 7 \\mid (n^7 - n) \\text{ and } 3 \\mid (n^7 - n)',
            reason: 'One final reduction $n^3 \\equiv n \\pmod{3}$ settles both odd prime factors.',
            highlight: true,
          },
        ],
        math: [
          'n^7 \\equiv n \\pmod{7}',
          'n^3 \\equiv n \\pmod{3} \\implies n^7 = (n^3)^2 \\cdot n \\equiv n^2 \\cdot n = n^3 \\equiv n \\pmod{3}',
        ],
        note: 'Theorem 5.1(b) gives $n^7 \\equiv n \\pmod{7}$ directly and $n^3 \\equiv n \\pmod{3}$ for every integer $n$ (whether or not $3 \\mid n$), which iterates to $n^7 \\equiv n \\pmod{3}$.',
        isKeyManipulation: true,
        tag: 'mod73',
        chips: [
          { text: '$n^7 \\equiv n \\pmod{7}$', tone: 'gold', tag: 'mod73' },
          { text: '$n^7 \\equiv n \\pmod{3}$', tone: 'violet', tag: 'mod73' },
        ],
      },
      {
        label: '3. Check modulo 2 and combine by CRT',
        lines: [
          {
            math: 'n^2 \\equiv n \\pmod{2} \\implies n^7 \\equiv n \\pmod{2}',
            reason: 'Raising $n$ to any positive power preserves parity (Theorem 5.1(b) at $p = 2$).',
          },
          {
            math: '2 \\mid (n^7 - n),\\; 3 \\mid (n^7 - n),\\; 7 \\mid (n^7 - n) \\implies 42 \\mid (n^7 - n)',
            reason: 'Since $2, 3,$ and $7$ are pairwise coprime, CRT (Theorem 4.7) merges all three divisibilities.',
            highlight: true,
          },
        ],
        math: ['n^2 \\equiv n \\pmod{2} \\implies n^7 \\equiv n \\pmod{2} \\implies 42 \\mid (n^7 - n)'],
        note: '$n$ and $n^7$ have the same parity, so $2 \\mid (n^7 - n)$. Since $2, 3,$ and $7$ are pairwise coprime and each divides $n^7 - n$, their product $42$ divides $n^7 - n$.',
        tag: 'merge',
        chips: [{ text: '$42 \\mid (n^7 - n)$', tone: 'green', tag: 'merge' }],
      },
    ],
    altSolutions: [
      {
        title: "Alt: Algebraic Factorization into Consecutive Integers & Mod-7 Residue Check",
        summary: "Factor $n^7 - n$ completely over $\\mathbb{Z}[n]$ so $6 \\mid (n-1)n(n+1)$ holds immediately without FLT, and verify $7 \\mid (n^7 - n)$ by the three nonzero square classes mod $7$.",
        steps: [
          {
            label: "1. Factor n⁷ − n completely over ℤ",
            whyMove:
              "Factor $n^7 - n$ over $\\mathbb{Z}[n]$ so the three consecutive integers $(n - 1)n(n + 1)$ settle divisibility by $6$ algebraically, leaving only a degree-$4$ factor to test modulo $7$.",
            lines: [
              {
                math: "n^7 - n = n(n^6 - 1) = n(n^3 - 1)(n^3 + 1)",
                reason: "Pull out $n$ and split $n^6 - 1$ as a difference of squares."
              },
              {
                math: "n^7 - n = n(n - 1)(n + 1)(n^2 + n + 1)(n^2 - n + 1)",
                reason: "Factor $n^3 - 1$ and $n^3 + 1$ to expose the consecutive triple $(n - 1)n(n + 1)$.",
                highlight: true
              }
            ],
            math: [
              "n^7 - n = n(n^6 - 1) = n(n - 1)(n + 1)(n^2 + n + 1)(n^2 - n + 1)"
            ],
            note: "Applying difference of squares and sum/difference of cubes splits $n^7 - n$ into five integer factors, immediately exposing the product of three consecutive integers $(n - 1)n(n + 1)$.",
            tag: "we-5.17-alt-1",
            chips: [
              {
                text: "$(n - 1)n(n + 1)$ appears",
                tone: "blue",
                tag: "we-5.17-alt-1"
              }
            ]
          },
          {
            label: "2. Read off divisibility by 6 immediately",
            lines: [
              {
                math: "2 \\mid (n - 1)n(n + 1) \\quad \\text{and} \\quad 3 \\mid (n - 1)n(n + 1)",
                reason: "Among any three consecutive integers, at least one is even and one is divisible by $3$."
              },
              {
                math: "6 = 3! \\mid (n - 1)n(n + 1) \\implies 6 \\mid (n^7 - n)",
                reason: "Because $\\gcd(2, 3) = 1$, $6$ divides $(n - 1)n(n + 1)$ and therefore divides $n^7 - n$.",
                highlight: true
              }
            ],
            math: [
              "6 = 3! \\mid (n - 1)n(n + 1) \\implies 6 \\mid (n^7 - n)"
            ],
            note: "Among any three consecutive integers, at least one is even and one is divisible by $3$, so $6 \\mid (n^7 - n)$ holds purely algebraically without invoking Fermat’s Little Theorem.",
            tag: "we-5.17-alt-2",
            chips: [
              {
                text: "$6 \\mid (n^7 - n)$",
                tone: "green",
                tag: "we-5.17-alt-2"
              }
            ]
          },
          {
            label: "3. Verify 7 | (n⁷ − n) via quadratic residues mod 7",
            whyMove:
              "Recombine the two quadratic factors into $n^4 + n^2 + 1$ so the mod-$7$ check depends only on $n^2 \\bmod 7$, collapsing the four remaining residue classes $\\pm 2, \\pm 3$ into just two squares $4$ and $2$.",
            lines: [
              {
                math: "(n^2 + n + 1)(n^2 - n + 1) = (n^2 + 1)^2 - n^2 = n^4 + n^2 + 1",
                reason: "Multiply the two quadratics to obtain a polynomial purely in $t = n^2$."
              },
              {
                math: "n \\equiv 0, \\pm 1 \\pmod{7} \\implies 7 \\mid n(n - 1)(n + 1)",
                reason: "The three classes $0, 1, -1 \\pmod{7}$ already make the linear triple vanish modulo $7$."
              },
              {
                math: "n \\equiv \\pm 2 \\implies n^2 \\equiv 4 \\implies n^4 + n^2 + 1 \\equiv 16 + 4 + 1 = 21 \\equiv 0 \\pmod{7}",
                reason: "Evaluating $t^2 + t + 1$ at $t = 4$ gives a multiple of $7$ for $n \\equiv \\pm 2 \\pmod{7}$."
              },
              {
                math: "n \\equiv \\pm 3 \\implies n^2 \\equiv 2 \\implies n^4 + n^2 + 1 \\equiv 4 + 2 + 1 = 7 \\equiv 0 \\pmod{7} \\implies 42 \\mid (n^7 - n)",
                reason: "At $t = 2$, $t^2 + t + 1 = 7 \\equiv 0 \\pmod{7}$; merging with $6 \\mid (n^7 - n)$ via $\\gcd(6, 7) = 1$ finishes the proof.",
                highlight: true
              }
            ],
            math: [
              "(n^2 + n + 1)(n^2 - n + 1) = n^4 + n^2 + 1",
              "n \\equiv 0, \\pm 1 \\pmod{7} \\implies 7 \\mid n(n^2 - 1); \\qquad n \\equiv \\pm 2, \\pm 3 \\implies n^2 \\equiv 4, 2 \\implies n^4 + n^2 + 1 \\equiv 21, 7 \\equiv 0 \\pmod{7}"
            ],
            note: "Multiplying the two quadratics gives $n^4 + n^2 + 1$, which depends only on $n^2 \\bmod 7$. For $n \\not\\equiv 0, \\pm 1 \\pmod{7}$, we have $n^2 \\in \\{2, 4\\}$, both roots of $t^2 + t + 1 \\equiv 0 \\pmod{7}$. Combining $\\gcd(6, 7) = 1$ yields $42 \\mid (n^7 - n)$.",
            isKeyManipulation: true,
            tag: "we-5.17-alt-3",
            chips: [
              {
                text: "$42 \\mid (n^7 - n)$",
                tone: "gold",
                tag: "we-5.17-alt-3"
              }
            ]
          }
        ]
      }
    ],
    takeaway:
      'Whenever a polynomial $n^k - n$ must be divisible by a square-free product $p_1 \\cdots p_r$, verify $(p_i - 1) \\mid (k - 1)$ at each prime $p_i$ (using $n^{p_i} \\equiv n \\pmod{p_i}$) and merge via CRT.',
    pitfall:
      'Use the unrestricted form $n^p \\equiv n \\pmod{p}$ rather than $n^{p-1} \\equiv 1 \\pmod{p}$, which fails when $p \\mid n$. Also note that the divisibility test $(p - 1) \\mid (k - 1)$ applies only to square-free moduli: $4 \\nmid (2^7 - 2) = 126$ even though $2 \\mid (n^7 - n)$.',
    relations: [
      { kind: 'requires', target: '4/thm-4.7' },
      { kind: 'requires', target: '5/thm-5.1' },
    ],
  },
  {
    id: 'we-5.18',
    chapter: 5,
    badge: 'WE 5.18',
    title: 'Power Towers Modulo 100 via Euler Cascade',
    kind: 'WE',
    stage: 'Ex',
    mode: 'live',
    liveModuleId: 'euler-power-tower',
    priority: 'essential',
    page: 190,
    bookFigure: 'Fig 5.5 · Euler Power-Tower Cascade Modulo 100 for 7↑(7⁷)',
    statement: 'Find the last two digits of $7^{7^7}$.',
    hint:
      'Working modulo $100$, verify $\\gcd(7, 100) = 1$ and compute the first few powers of $7$ modulo $100$ before jumping straight to $\\varphi(100) = 40$. Spot a tiny exponent $k$ with $7^k \\equiv 1 \\pmod{100}$, then reduce $7^7 \\bmod k$.',
    keyIdea:
      'Finding the last two digits means working modulo $100$. Since $\\gcd(7, 100) = 1$, Euler’s Theorem gives $7^{40} \\equiv 1 \\pmod{100}$, and checking small powers of $7$ first reveals the much shorter period $7^4 = 2401 \\equiv 1 \\pmod{100}$.',
    steps: [
      {
        label: '1. Check coprimality and find a small period dividing φ(100)',
        whyMove:
          'Verify $\\gcd(7, 100) = 1$ so Euler’s Theorem applies, then test small divisors of $\\varphi(100) = 40$ first: spotting the much shorter period $7^4 \\equiv 1 \\pmod{100}$ shrinks the upper exponent modulus from $40$ to $4$.',
        lines: [
          {
            math: '\\gcd(7, 100) = 1, \\qquad \\varphi(100) = \\varphi(4)\\varphi(25) = 2 \\cdot 20 = 40',
            reason: 'Confirm coprimality with $100 = 2^2 \\cdot 5^2$ and compute $\\varphi(100)$ by Theorem 5.8 so Euler’s Theorem (Theorem 5.10) applies.',
          },
          {
            math: '7^2 = 49, \\qquad 7^4 = 49^2 = 2401 = 24 \\cdot 100 + 1 \\equiv 1 \\pmod{100}',
            reason: 'Squaring $7^2 = 49$ reveals the small period $4 \\mid 40$, reducing the whole problem to finding $7^7 \\bmod 4$.',
            highlight: true,
          },
        ],
        math: ['\\gcd(7, 100) = 1, \\quad \\varphi(100) = \\varphi(4)\\varphi(25) = 40, \\qquad 7^2 = 49, \\quad 7^4 = 49^2 = 2401 \\equiv 1 \\pmod{100}'],
        note: 'Theorem 5.10 gives $7^{40} \\equiv 1 \\pmod{100}$, and checking small divisors of $40$ finds $7^4 = 2401 \\equiv 1 \\pmod{100}$. This reduces the whole problem to knowing the exponent $7^7$ modulo $4$.',
        isKeyManipulation: true,
        tag: 'period',
        chips: [
          { text: '$\\varphi(100) = 40$', tone: 'blue', tag: 'period' },
          { text: '$7^4 = 2401 \\equiv 1 \\pmod{100}$', tone: 'gold', tag: 'period' },
        ],
      },
      {
        label: '2. Reduce the exponent 7⁷ modulo 4',
        whyMove:
          'Because $7^4 \\equiv 1 \\pmod{100}$, only the residue $7^7 \\bmod 4$ affects $7^{7^7} \\bmod 100$, and replacing $7$ by $-1 \\pmod{4}$ evaluates that residue in one mental step.',
        lines: [
          {
            math: '7 \\equiv -1 \\pmod{4} \\implies 7^7 \\equiv (-1)^7 = -1 \\equiv 3 \\pmod{4}',
            reason: 'Reduce the base $7$ modulo $4$ first so the odd seventh power flips $-1$ back to $-1 \\equiv 3$.',
          },
          {
            math: '7^7 = 4k + 3 \\qquad (k \\in \\mathbb{Z}_{>0})',
            reason: 'Write the congruence as an explicit integer decomposition for substituting into $7^{7^7}$.',
            highlight: true,
          },
        ],
        math: ['7 \\equiv -1 \\pmod{4} \\implies 7^7 \\equiv (-1)^7 = -1 \\equiv 3 \\pmod{4}'],
        note: 'Because $7^4 \\equiv 1 \\pmod{100}$, the exponent $7^7$ only matters modulo $4$. Since $7 \\equiv -1 \\pmod{4}$, we get $7^7 \\equiv (-1)^7 \\equiv 3 \\pmod{4}$, so $7^7 = 4k + 3$ for some positive integer $k$.',
        tag: 'exp',
        chips: [{ text: '$7^7 \\equiv 3 \\pmod{4}$', tone: 'violet', tag: 'exp' }],
      },
      {
        label: '3. Evaluate modulo 100',
        lines: [
          {
            math: '7^{7^7} = 7^{4k+3} = (7^4)^k \\cdot 7^3 \\equiv 1^k \\cdot 7^3 \\pmod{100}',
            reason: 'Substitute $7^7 = 4k + 3$ and replace $7^4$ by $1 \\pmod{100}$ from Step 1.',
          },
          {
            math: '7^3 = 343 \\equiv 43 \\pmod{100}',
            reason: 'Compute $7^3 = 343$ and read off its last two digits: $43$.',
            highlight: true,
          },
        ],
        math: ['7^{7^7} = (7^4)^k \\cdot 7^3 \\equiv 1^k \\cdot 343 \\equiv 43 \\pmod{100}'],
        note: 'Substituting $7^7 = 4k + 3$ gives $7^{7^7} = (7^4)^k \\cdot 7^3 \\equiv 7^3 = 343 \\equiv 43 \\pmod{100}$, so the last two digits of $7^{7^7}$ are $43$.',
        tag: 'lift',
        chips: [{ text: 'Last two digits: $43$', tone: 'green', tag: 'lift' }],
      },
    ],
    takeaway:
      'On power-tower congruences $a^{b^c} \\bmod n$, test small divisors of $\\varphi(n)$ before running a full Euler cascade: finding $7^4 \\equiv 1 \\pmod{100}$ shortens the reduction to a single step modulo $4$.',
    pitfall:
      'Two standard errors derail power-tower problems: exponents reduce modulo $\\varphi(n)$ (or the multiplicative order $\\operatorname{ord}_n(a)$), not modulo $n$, and exponentiation associates from the top down, so $7^{7^7}$ means $7^{(7^7)}$, not $(7^7)^7 = 7^{49}$.',
    relations: [
      { kind: 'requires', target: '5/thm-5.10' },
      { kind: 'requires', target: '5/thm-5.8' },
    ],
  },
  {
    id: 'we-5.19',
    chapter: 5,
    badge: 'WE 5.19',
    title: 'Wilson Pairing of Odd Squares (Burton / Titu 104)',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    source: 'Burton / Titu 104',
    priority: 'essential',
    page: 191,
    statement:
      'Let $p$ be an odd prime. Prove that $1^2 \\cdot 3^2 \\cdot 5^2 \\cdots (p - 2)^2 \\equiv (-1)^{(p+1)/2} \\pmod{p}$.',
    hint:
      'Start from Wilson’s congruence $(p - 1)! \\equiv -1 \\pmod{p}$ and separate the product into odd factors and even factors. Replace each even factor $2k$ by $-(p - 2k)$ modulo $p$ and count how many minus signs appear.',
    keyIdea:
      'A product of half the nonzero residues modulo $p$ squared suggests folding Wilson’s product $(p - 1)! \\equiv -1 \\pmod{p}$. Splitting $(p - 1)!$ into odd and even factors and rewriting each even factor $2k$ as $-(p - 2k)$ turns the even half into a second copy of the odd factors.',
    steps: [
      {
        label: '1. Split (p − 1)! into odd and even factors',
        whyMove:
          'Start from $(p - 1)!$ and separate its odd and even factors: Wilson’s Theorem pins down the full product to $-1 \\pmod{p}$, and folding the even half onto the odd half will square the odd residues.',
        lines: [
          {
            math: '\\{1, 2, \\dots, p - 1\\} = \\{1, 3, \\dots, p - 2\\} \\sqcup \\{2, 4, \\dots, p - 1\\}',
            reason: 'Because $p$ is odd, the $p - 1$ nonzero residues partition into $(p - 1)/2$ odd and $(p - 1)/2$ even integers.',
          },
          {
            math: '(p - 1)! = \\left(\\prod_{k=1}^{(p-1)/2} (2k - 1)\\right)\\left(\\prod_{k=1}^{(p-1)/2} (2k)\\right)',
            reason: 'Group all odd factors into the first product and all even factors into the second.',
            highlight: true,
          },
        ],
        math: ['(p - 1)! = \\prod_{k=1}^{(p-1)/2} (2k - 1) \\cdot \\prod_{k=1}^{(p-1)/2} (2k)'],
        note: 'Because $p$ is odd, $\\{1, 2, \\dots, p - 1\\}$ partitions into $(p - 1)/2$ odd integers and $(p - 1)/2$ even integers.',
        tag: 'split',
        chips: [{ text: '$(p - 1)/2$ odds $\\times$ evens', tone: 'blue', tag: 'split' }],
      },
      {
        label: '2. Rewrite each even factor as a negated odd factor',
        whyMove:
          'Reflect each even residue $2k$ to $-(p - 2k)$ modulo $p$: subtracting an even integer from the odd prime $p$ yields an odd integer, turning the even product into a signed second copy of the odd factors.',
        lines: [
          {
            math: '2k \\equiv -(p - 2k) \\pmod{p} \\qquad \\left(1 \\le k \\le \\frac{p - 1}{2}\\right)',
            reason: 'Reflect every even factor across $p$; since $p$ is odd, $p - 2k$ is odd.',
          },
          {
            math: '\\prod_{k=1}^{(p-1)/2} (2k) \\equiv (-1)^{(p-1)/2}\\prod_{k=1}^{(p-1)/2} (p - 2k) = (-1)^{(p-1)/2}\\bigl(1 \\cdot 3 \\cdots (p - 2)\\bigr) \\pmod{p}',
            reason: 'As $2k$ runs from $2$ to $p - 1$, $p - 2k$ runs over $p - 2, \\dots, 1$ and pulls out $(p - 1)/2$ minus signs.',
          },
          {
            math: '(p - 1)! \\equiv (-1)^{(p-1)/2}\\bigl(1 \\cdot 3 \\cdot 5 \\cdots (p - 2)\\bigr)^2 \\pmod{p}',
            reason: 'Multiply by the original odd product from Step 1 to form the square of the odd residues.',
            highlight: true,
          },
        ],
        math: ['2k \\equiv -(p - 2k) \\pmod{p} \\implies (p - 1)! \\equiv (-1)^{(p-1)/2}\\bigl(1 \\cdot 3 \\cdot 5 \\cdots (p - 2)\\bigr)^2 \\pmod{p}'],
        note: 'As $2k$ runs over $2, 4, \\dots, p - 1$, the complement $p - 2k$ runs over the odd integers $p - 2, p - 4, \\dots, 1$ in reverse order, producing $(p - 1)/2$ factors of $-1$.',
        isKeyManipulation: true,
        tag: 'flip',
        chips: [{ text: '$2k \\equiv -(p - 2k) \\pmod{p}$', tone: 'gold', tag: 'flip' }],
      },
      {
        label: '3. Apply Wilson’s Theorem and solve for the product of odd squares',
        lines: [
          {
            math: '(p - 1)! \\equiv -1 \\pmod{p}',
            reason: 'Apply Wilson’s Theorem (Theorem 5.4) to the prime modulus $p$.',
          },
          {
            math: '(-1)^{(p-1)/2}\\bigl(1^2 \\cdot 3^2 \\cdots (p - 2)^2\\bigr) \\equiv -1 \\pmod{p}',
            reason: 'Equate the folded expression from Step 2 with $-1 \\pmod{p}$.',
          },
          {
            math: '1^2 \\cdot 3^2 \\cdot 5^2 \\cdots (p - 2)^2 \\equiv (-1)\\cdot(-1)^{(p-1)/2} = (-1)^{(p+1)/2} \\pmod{p}',
            reason: 'Multiply both sides by $(-1)^{(p-1)/2}$ (its own inverse) to isolate the odd-square product.',
            highlight: true,
          },
        ],
        math: ['(p - 1)! \\equiv -1 \\pmod{p} \\implies 1^2 \\cdot 3^2 \\cdot 5^2 \\cdots (p - 2)^2 \\equiv (-1)\\cdot(-1)^{(p-1)/2} = (-1)^{(p+1)/2} \\pmod{p}'],
        note: 'By Theorem 5.4, $(p - 1)! \\equiv -1 \\pmod{p}$. Multiplying both sides of the congruence from Step 2 by $(-1)^{(p-1)/2}$ isolates the product of odd squares as $(-1)^{(p+1)/2} \\pmod{p}$.',
        tag: 'wilson',
        chips: [{ text: '$\\equiv (-1)^{(p+1)/2} \\pmod{p}$', tone: 'green', tag: 'wilson' }],
      },
    ],
    altSolutions: [
      {
        title: "Alt: Double-Factorial Cancellation via Midpoint Folding (Thm 5.5)",
        summary: "Factor $2^{(p-1)/2} ((p-1)/2)!$ out of the even terms of $(p - 1)!$, square the quotient, and invoke Wilson’s Theorem, Fermat’s Little Theorem, and Theorem 5.5.",
        steps: [
          {
            label: "1. Express the odd product using factorials of p − 1 and (p − 1)/2",
            whyMove:
              "Pull a factor of $2$ out of each of the $(p - 1)/2$ even factors in $(p - 1)!$ to express the even half via $((p - 1)/2)!$, connecting the problem directly to Theorem 5.5.",
            lines: [
              {
                math: "2 \\cdot 4 \\cdot 6 \\cdots (p - 1) = 2^{(p-1)/2}\\left(1 \\cdot 2 \\cdots \\frac{p - 1}{2}\\right) = 2^{(p-1)/2}\\left(\\frac{p - 1}{2}\\right)!",
                reason: "Factor one $2$ from each of the $(p - 1)/2$ even terms in $(p - 1)!$."
              },
              {
                math: "(p - 1)! = \\bigl(1 \\cdot 3 \\cdots (p - 2)\\bigr) \\cdot 2^{(p-1)/2}\\left(\\frac{p - 1}{2}\\right)!",
                reason: "Combine with the odd factors to link the odd product to $(p - 1)!$ and $((p - 1)/2)!$.",
                highlight: true
              }
            ],
            math: [
              "(p - 1)! = \\bigl(1 \\cdot 3 \\cdots (p - 2)\\bigr) \\cdot 2^{(p-1)/2} \\left(\\frac{p - 1}{2}\\right)!"
            ],
            note: "Pulling a factor of $2$ out of each of the $(p - 1)/2$ even factors $2, 4, \\dots, p - 1$ writes the even product cleanly as $2^{(p-1)/2} ((p - 1)/2)!$.",
            tag: "we-5.19-alt-1",
            chips: [
              {
                text: "Factor $2^{(p-1)/2}$ from evens",
                tone: "blue",
                tag: "we-5.19-alt-1"
              }
            ]
          },
          {
            label: "2. Square both sides modulo p and apply Wilson + FLT",
            whyMove:
              "Square the factorial identity so the half-exponent $2^{(p-1)/2}$ becomes $2^{p-1} \\equiv 1 \\pmod{p}$ by Fermat’s Little Theorem, removing the power of $2$ while forming both target squares simultaneously.",
            lines: [
              {
                math: "\\bigl((p - 1)!\\bigr)^2 = \\bigl(1^2 \\cdot 3^2 \\cdots (p - 2)^2\\bigr) \\cdot 2^{p-1} \\cdot \\left(\\left(\\frac{p - 1}{2}\\right)!\\right)^2",
                reason: "Square every factor in Step 1 so the exponent $(p - 1)/2$ doubles to $p - 1$."
              },
              {
                math: "\\bigl((p - 1)!\\bigr)^2 \\equiv (-1)^2 = 1 \\pmod{p}, \\qquad 2^{p-1} \\equiv 1 \\pmod{p}",
                reason: "Apply Wilson’s Theorem (Thm 5.4) and Fermat’s Little Theorem (Thm 5.1(a), since $p$ is odd)."
              },
              {
                math: "1 \\equiv \\bigl(1^2 \\cdot 3^2 \\cdots (p - 2)^2\\bigr) \\cdot \\left(\\left(\\frac{p - 1}{2}\\right)!\\right)^2 \\pmod{p}",
                reason: "Substitute both unit congruences to pair the odd-square product with $((p - 1)/2)!^2$.",
                highlight: true
              }
            ],
            math: [
              "1 \\equiv \\bigl((p - 1)!\\bigr)^2 = \\bigl(1^2 \\cdot 3^2 \\cdots (p - 2)^2\\bigr) \\cdot 2^{p-1} \\cdot \\left(\\left(\\frac{p - 1}{2}\\right)!\\right)^2 \\pmod{p}"
            ],
            note: "Squaring removes the half-exponent on $2$ so Fermat’s Little Theorem replaces $2^{p-1}$ by $1 \\pmod{p}$, while Wilson’s Theorem replaces $((p - 1)!)^2$ by $(-1)^2 = 1 \\pmod{p}$.",
            isKeyManipulation: true,
            tag: "we-5.19-alt-2",
            chips: [
              {
                text: "$2^{p-1} \\equiv 1,\\; (p-1)!^2 \\equiv 1$",
                tone: "gold",
                tag: "we-5.19-alt-2"
              }
            ]
          },
          {
            label: "3. Substitute Theorem 5.5 to isolate the product of odd squares",
            lines: [
              {
                math: "\\left(\\left(\\frac{p - 1}{2}\\right)!\\right)^2 \\equiv (-1)^{(p+1)/2} \\pmod{p}",
                reason: "Recall the midpoint-folding congruence established in Theorem 5.5."
              },
              {
                math: "1^2 \\cdot 3^2 \\cdots (p - 2)^2 \\equiv (-1)^{(p+1)/2} \\pmod{p}",
                reason: "Multiply both sides by $(-1)^{(p+1)/2}$, which is its own inverse modulo $p$.",
                highlight: true
              }
            ],
            math: [
              "\\left(\\left(\\frac{p - 1}{2}\\right)!\\right)^2 \\equiv (-1)^{(p+1)/2} \\pmod{p} \\implies 1^2 \\cdot 3^2 \\cdots (p - 2)^2 \\equiv (-1)^{(p+1)/2} \\pmod{p}"
            ],
            note: "Because $(-1)^{(p+1)/2}$ is its own multiplicative inverse modulo $p$, dividing both sides by $((p - 1)/2)!^2 \\equiv (-1)^{(p+1)/2}$ recovers the exact congruence immediately.",
            tag: "we-5.19-alt-3",
            chips: [
              {
                text: "$\\equiv (-1)^{(p+1)/2} \\pmod{p}$",
                tone: "green",
                tag: "we-5.19-alt-3"
              }
            ]
          }
        ]
      }
    ],
    takeaway:
      'When a product runs over every second residue in $\\{1, \\dots, p - 1\\}$ (odds or evens), rewriting the complementary half via $x \\equiv -(p - x) \\pmod{p}$ turns $(p - 1)!$ into a signed square.',
    pitfall:
      'Dropping the extra factor of $-1$ from Wilson’s Theorem $(p - 1)! \\equiv -1 \\pmod{p}$ leaves the sign off by one step: combining it with $(-1)^{(p-1)/2}$ shifts the exponent to $(p + 1)/2$. Testing $p = 5$ catches sign errors right away ($1^2 \\cdot 3^2 = 9 \\equiv -1 = (-1)^3 \\pmod{5}$).',
    relations: [
      { kind: 'requires', target: '5/thm-5.4' },
    ],
  },
  {
    id: 'we-5.20',
    chapter: 5,
    badge: 'WE 5.20',
    title: 'Euler–CRT Reciprocal Identity (Titu 104 / Burton)',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    source: 'Titu 104 / Burton',
    priority: 'essential',
    page: 192,
    statement:
      'Let $m$ and $n$ be relatively prime positive integers ($\\gcd(m, n) = 1$). Prove that $m^{\\varphi(n)} + n^{\\varphi(m)} \\equiv 1 \\pmod{mn}$.',
    hint:
      'Because $\\gcd(m, n) = 1$, CRT splits a congruence modulo $mn$ into two independent checks modulo $m$ and modulo $n$. Evaluate $m^{\\varphi(n)} + n^{\\varphi(m)}$ modulo each factor using Theorem 5.10.',
    keyIdea:
      'Seeing a congruence modulo a coprime product $mn$ with exponents $\\varphi(n)$ and $\\varphi(m)$ points straight to CRT: check the sum modulo $m$ and modulo $n$ separately, where one term drops out and the other is $1$ by Euler’s Theorem.',
    steps: [
      {
        label: '1. Apply Euler’s Theorem modulo n and modulo m',
        whyMove:
          'Because $\\gcd(m, n) = 1$ and the exponents are $\\varphi(n)$ and $\\varphi(m)$, apply Euler’s Theorem in both directions first so each term is already evaluated modulo the opposite factor.',
        lines: [
          {
            math: '\\gcd(m, n) = 1 \\implies m^{\\varphi(n)} \\equiv 1 \\pmod{n}',
            reason: 'Apply Euler’s Theorem (Theorem 5.10) with base $m$ and modulus $n$.',
          },
          {
            math: '\\gcd(n, m) = 1 \\implies n^{\\varphi(m)} \\equiv 1 \\pmod{m}',
            reason: 'Apply Theorem 5.10 symmetrically with base $n$ and modulus $m$.',
            highlight: true,
          },
        ],
        math: ['\\gcd(m, n) = 1 \\implies m^{\\varphi(n)} \\equiv 1 \\pmod{n} \\quad\\text{and}\\quad n^{\\varphi(m)} \\equiv 1 \\pmod{m}'],
        note: 'Because $m$ and $n$ are coprime, Theorem 5.10 applies symmetrically to both $m \\bmod n$ and $n \\bmod m$.',
        tag: 'euler',
        chips: [
          { text: '$m^{\\varphi(n)} \\equiv 1 \\pmod{n}$', tone: 'blue', tag: 'euler' },
          { text: '$n^{\\varphi(m)} \\equiv 1 \\pmod{m}$', tone: 'gold', tag: 'euler' },
        ],
      },
      {
        label: '2. Evaluate S modulo m and modulo n',
        whyMove:
          'Project $S = m^{\\varphi(n)} + n^{\\varphi(m)}$ onto each factor $m$ and $n$ separately: since every totient is at least $1$, one power is divisible by the modulus and drops out while the other equals $1$.',
        lines: [
          {
            math: '\\varphi(n) \\ge 1 \\implies m \\mid m^{\\varphi(n)} \\implies S = m^{\\varphi(n)} + n^{\\varphi(m)} \\equiv 0 + 1 = 1 \\pmod{m}',
            reason: 'Modulo $m$, the first term vanishes and the second equals $1$ by Step 1.',
          },
          {
            math: '\\varphi(m) \\ge 1 \\implies n \\mid n^{\\varphi(m)} \\implies S = m^{\\varphi(n)} + n^{\\varphi(m)} \\equiv 1 + 0 = 1 \\pmod{n}',
            reason: 'Modulo $n$, the second term vanishes and the first equals $1$ by Step 1.',
            highlight: true,
          },
        ],
        math: [
          'S = m^{\\varphi(n)} + n^{\\varphi(m)} \\equiv 0 + 1 = 1 \\pmod{m} \\qquad (\\varphi(n) \\ge 1 \\implies m \\mid m^{\\varphi(n)})',
          'S = m^{\\varphi(n)} + n^{\\varphi(m)} \\equiv 1 + 0 = 1 \\pmod{n} \\qquad (\\varphi(m) \\ge 1 \\implies n \\mid n^{\\varphi(m)})',
        ],
        note: 'Since $\\varphi(n) \\ge 1$ and $\\varphi(m) \\ge 1$, the first term is divisible by $m$ and the second by $n$, leaving $S \\equiv 1 \\pmod{m}$ and $S \\equiv 1 \\pmod{n}$.',
        isKeyManipulation: true,
        tag: 'proj',
        chips: [{ text: 'Evaluate mod $m$ and mod $n$', tone: 'violet', tag: 'proj' }],
      },
      {
        label: '3. Combine modulo mn using coprimality',
        lines: [
          {
            math: 'm \\mid (S - 1) \\quad \\text{and} \\quad n \\mid (S - 1)',
            reason: 'Rewrite both Step 2 congruences as divisibilities of $S - 1$.',
          },
          {
            math: '\\gcd(m, n) = 1 \\implies mn \\mid (S - 1) \\implies m^{\\varphi(n)} + n^{\\varphi(m)} \\equiv 1 \\pmod{mn}',
            reason: 'Merge the coprime divisors via Thm 1.8(c) (equivalently CRT, Thm 4.7).',
            highlight: true,
          },
        ],
        math: ['m \\mid (S - 1),\\; n \\mid (S - 1),\\; \\gcd(m, n) = 1 \\implies mn \\mid (S - 1) \\implies m^{\\varphi(n)} + n^{\\varphi(m)} \\equiv 1 \\pmod{mn}'],
        note: 'Because $m$ and $n$ both divide $S - 1$ and $\\gcd(m, n) = 1$, Theorem 1.8(c) (equivalently CRT, Theorem 4.7) implies $mn \\mid (S - 1)$, yielding $m^{\\varphi(n)} + n^{\\varphi(m)} \\equiv 1 \\pmod{mn}$.',
        tag: 'merge',
        chips: [{ text: '$m^{\\varphi(n)} + n^{\\varphi(m)} \\equiv 1 \\pmod{mn}$', tone: 'green', tag: 'merge' }],
      },
    ],
    takeaway:
      'An expression of the form $A + B$ with $m \\mid A$ and $n \\mid B$ ($\\gcd(m, n) = 1$) behaves like an orthogonal CRT projection: modulo $m$ only $B$ survives, and modulo $n$ only $A$ survives.',
    pitfall:
      'The coprimality condition $\\gcd(m, n) = 1$ is used twice: once for Euler’s Theorem modulo $m$ and $n$, and once to merge the two congruences modulo $mn$. For $(m, n) = (2, 4)$, $2^{\\varphi(4)} + 4^{\\varphi(2)} = 4 + 4 = 8 \\equiv 0 \\not\\equiv 1 \\pmod{8}$.',
    relations: [
      { kind: 'requires', target: '4/thm-4.7' },
      { kind: 'requires', target: '5/thm-5.10' },
    ],
  },
  {
    id: 'we-5.21',
    chapter: 5,
    badge: 'WE 5.21',
    title: 'Non-Coprime Euler Reduction',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    page: 192,
    statement: 'Find the last two digits of $6^{2025}$.',
    hint:
      'Check $\\gcd(6, 100)$ first: since $6$ is even, you cannot reduce the exponent directly modulo $\\varphi(100) = 40$. Split modulo $100$ into modulo $4$ and modulo $25$ via CRT (or apply Lemma 5.15).',
    keyIdea:
      'First check $\\gcd(6, 100) = 2 > 1$: because $6$ and $100$ are not coprime, Euler’s Theorem cannot be applied directly modulo $100$. Split $100 = 4 \\cdot 25$ via CRT (or use the shifted reduction of Lemma 5.15).',
    steps: [
      {
        label: '1. Evaluate modulo 4',
        whyMove:
          'Because $\\gcd(6, 100) = 2 > 1$ blocks direct Euler reduction modulo $100$, split $100 = 4 \\cdot 25$ into coprime prime powers and settle the non-coprime factor $4$ first.',
        lines: [
          {
            math: '100 = 4 \\cdot 25, \\qquad \\gcd(4, 25) = 1, \\qquad \\gcd(6, 100) = 2 > 1',
            reason: 'Separate the $2$-part from the $5$-part so Euler’s Theorem applies cleanly to the coprime modulus $25$.',
          },
          {
            math: '2 \\mid 6 \\text{ and } 2025 \\ge 2 \\implies 2^2 \\mid 6^{2025} \\implies 6^{2025} \\equiv 0 \\pmod{4}',
            reason: 'Any power $6^k$ with $k \\ge 2$ carries at least $2^2 = 4$, fixing the mod-$4$ residue.',
            highlight: true,
          },
        ],
        math: ['2025 \\ge 2 \\implies 4 \\mid 6^{2025} \\implies 6^{2025} \\equiv 0 \\pmod{4}'],
        note: 'Because $2 \\mid 6$, any power $6^k$ with $k \\ge 2$ is divisible by $2^2 = 4$, so $6^{2025} \\equiv 0 \\pmod{4}$.',
        tag: 'mod4',
        chips: [{ text: '$6^{2025} \\equiv 0 \\pmod{4}$', tone: 'blue', tag: 'mod4' }],
      },
      {
        label: '2. Apply Euler’s Theorem modulo 25',
        whyMove:
          'Switch to the coprime modulus $25$: now $\\gcd(6, 25) = 1$ lets Euler’s Theorem cut $2025$ modulo $\\varphi(25) = 20$ down to $5$, which repeated squaring evaluates in two lines.',
        lines: [
          {
            math: '\\gcd(6, 25) = 1, \\qquad \\varphi(25) = 25 - 5 = 20 \\implies 6^{20} \\equiv 1 \\pmod{25}',
            reason: 'Compute $\\varphi(5^2) = 20$ via Lemma 5.7 and apply Euler’s Theorem (Theorem 5.10).',
          },
          {
            math: '2025 = 101 \\cdot 20 + 5 \\implies 6^{2025} = (6^{20})^{101} \\cdot 6^5 \\equiv 6^5 \\pmod{25}',
            reason: 'Drop $101$ full $20$-cycles modulo $25$ to leave $6^5$.',
          },
          {
            math: '6^2 = 36 \\equiv 11, \\quad 6^4 \\equiv 121 \\equiv -4 \\implies 6^5 \\equiv (-4) \\cdot 6 = -24 \\equiv 1 \\pmod{25}',
            reason: 'Square twice with signed residues to obtain $6^{2025} \\equiv 1 \\pmod{25}$.',
            highlight: true,
          },
        ],
        math: [
          '\\gcd(6, 25) = 1,\\; \\varphi(25) = 20 \\implies 6^{2025} \\equiv 6^{2025 \\bmod 20} = 6^5 \\pmod{25}',
          '6^2 = 36 \\equiv 11,\\; 6^4 \\equiv 121 \\equiv -4 \\implies 6^5 \\equiv (-4) \\cdot 6 = -24 \\equiv 1 \\pmod{25}',
        ],
        note: 'Since $\\gcd(6, 25) = 1$, Theorem 5.10 reduces the exponent modulo $\\varphi(25) = 20$, giving $6^{2025} \\equiv 6^5 \\equiv 1 \\pmod{25}$.',
        isKeyManipulation: true,
        tag: 'mod25',
        chips: [{ text: '$6^{2025} \\equiv 1 \\pmod{25}$', tone: 'gold', tag: 'mod25' }],
      },
      {
        label: '3. Recombine modulo 100 via CRT',
        lines: [
          {
            math: 'x \\equiv 1 \\pmod{25} \\text{ and } 0 \\le x < 100 \\implies x \\in \\{1, 26, 51, 76\\}',
            reason: 'List all four residues in $[0, 99]$ congruent to $1 \\pmod{25}$.',
          },
          {
            math: 'x \\equiv 0 \\pmod{4} \\implies x = 76 \\implies 6^{2025} \\equiv 76 \\pmod{100}',
            reason: 'Among the four candidates, only $76 = 4 \\cdot 19$ is divisible by $4$ (Thm 4.7), fixing the last two digits as $76$.',
            highlight: true,
          },
        ],
        math: ['x \\equiv 0 \\pmod{4},\\; x \\equiv 1 \\pmod{25} \\implies x \\equiv 76 \\pmod{100}'],
        note: 'Among $1, 26, 51, 76 \\pmod{100}$, the unique multiple of $4$ is $76$. Thus the last two digits of $6^{2025}$ are $76$.',
        tag: 'crt',
        chips: [{ text: 'Last two digits: $76$', tone: 'green', tag: 'crt' }],
      },
    ],
    altSolutions: [
      {
        title: 'Universal Shifted Reduction (Lemma 5.15)',
        summary: 'Apply $a^k \\equiv a^{\\varphi(n) + (k \\bmod \\varphi(n))} \\pmod{n}$ directly modulo $100$ and use $76^2 \\equiv 76 \\pmod{100}$.',
        steps: [
          {
            label: '1. Shift the exponent by +φ(100) = +40 via Lemma 5.15',
            whyMove:
              'Avoid splitting $100$ into $4 \\cdot 25$ by invoking Lemma 5.15 directly: keeping the $+\\varphi(100) = +40$ buffer stays strictly past the non-coprime preperiod modulo $100$.',
            lines: [
              {
                math: '\\varphi(100) = 40, \\qquad 2025 \\ge 40, \\qquad 2025 = 50 \\cdot 40 + 25 \\equiv 25 \\pmod{40}',
                reason: 'Check the threshold $k \\ge \\varphi(100)$ required by Lemma 5.15 and reduce $2025$ modulo $40$.',
              },
              {
                math: '6^{2025} \\equiv 6^{40 + 25} = 6^{65} \\pmod{100}',
                reason: 'Apply the shifted reduction $a^k \\equiv a^{\\varphi(n) + (k \\bmod \\varphi(n))} \\pmod{n}$ (Lem 5.15).',
                highlight: true,
              },
            ],
            math: ['\\varphi(100) = 40,\\; 2025 \\ge 40,\\; 2025 \\equiv 25 \\pmod{40} \\implies 6^{2025} \\equiv 6^{40 + 25} = 6^{65} \\pmod{100}'],
            note: 'Lemma 5.15 gives $6^{2025} \\equiv 6^{65} \\pmod{100}$ directly without splitting into $4$ and $25$.',
            isKeyManipulation: true,
            tag: 'shift',
            chips: [{ text: '$6^{2025} \\equiv 6^{65} \\pmod{100}$', tone: 'blue', tag: 'shift' }],
          },
          {
            label: '2. Simplify using 76² ≡ 76 (mod 100)',
            lines: [
              {
                math: '6^5 = 7776 \\equiv 76 \\pmod{100}, \\qquad 76^2 = 5776 \\equiv 76 \\pmod{100}',
                reason: 'Compute $6^5 \\bmod 100$ and verify that $76$ is idempotent modulo $100$.',
              },
              {
                math: '6^{65} = (6^5)^{13} \\equiv 76^{13} \\equiv 76 \\pmod{100}',
                reason: 'Repeatedly applying $76^2 \\equiv 76 \\pmod{100}$ collapses any positive power of $76$ to $76$.',
                highlight: true,
              },
            ],
            math: ['6^5 = 7776 \\equiv 76 \\pmod{100}, \\quad 76^2 = 5776 \\equiv 76 \\pmod{100} \\implies 6^{65} = (6^5)^{13} \\equiv 76^{13} \\equiv 76 \\pmod{100}'],
            note: 'Because $4 \\mid 76$ and $76 \\equiv 1 \\pmod{25}$, $76$ is idempotent modulo $100$, so $76^{13} \\equiv 76 \\pmod{100}$.',
            tag: 'idemp',
            chips: [{ text: '$76^m \\equiv 76 \\pmod{100}$', tone: 'green', tag: 'idemp' }],
          },
        ],
      },
    ],
    takeaway:
      'Whenever $\\gcd(a, n) > 1$, split $n$ into coprime prime powers via CRT or shift the reduced exponent by $+\\varphi(n)$ (Lemma 5.15); for last two digits of even powers, $76$ is idempotent (mod $100$) because $4 \\mid 76$ and $76 \\equiv 1 \\pmod{25}$.',
    pitfall:
      'Applying Euler’s Theorem directly to $6^k \\bmod 100$ fails because $\\gcd(6, 100) = 2 > 1$: in fact $6^{40} \\equiv 76 \\not\\equiv 1 \\pmod{100}$. Reducing $6^{2000}$ blindly to $6^{2000 \\bmod 40} = 6^0 = 1$ predicts $01$ instead of the true last two digits $76$.',
    relations: [
      { kind: 'requires', target: '4/thm-4.7' },
      { kind: 'requires', target: '5/lem-5.15' },
      { kind: 'requires', target: '5/thm-5.10' },
    ],
  },
  {
    id: 'we-5.22',
    chapter: 5,
    badge: 'WE 5.22',
    title: "Lucas's Theorem Computations",
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    priority: 'essential',
    page: 193,
    statement:
      'Compute: (a) $\\binom{2026}{1013} \\bmod 3$; (b) $\\binom{1000}{400} \\bmod 7$; (c) all integers $n \\ge 0$ for which every binomial coefficient $\\binom{n}{k}$ ($0 \\le k \\le n$) is odd.',
    hint:
      'Convert the upper and lower indices into base $p$ and apply Theorem 5.13 digit by digit for (a) and (b). In (c), ask what binary expansion of $n$ ensures no base-$2$ digit of $k$ can ever exceed the matching digit of $n$.',
    keyIdea:
      'Large binomial coefficients modulo a small prime $p$ call for Lucas’s Theorem (Theorem 5.13): convert both arguments to base $p$ and compare digits. In (c), choosing $k = 2^j$ detects any $0$-bit in the binary expansion of $n$.',
    steps: [
      {
        label: '1. Part (a): base-3 expansion shows a zero factor at the units digit',
        whyMove:
          'Convert $2026$ and $1013$ to base $3$ for Lucas’s Theorem (Thm 5.13): if any base-$3$ digit of $1013$ exceeds the matching digit of $2026$, a single zero factor settles the entire congruence.',
        lines: [
          {
            math: '2026 = 2 \\cdot 729 + 2 \\cdot 243 + 1 \\cdot 81 + 1 = (2210001)_3, \\qquad 1013 = (1101112)_3',
            reason: 'Expand both indices in base $3$ using Thm 3.1 (checking $2026 \\equiv 1$ and $1013 \\equiv 2 \\pmod{3}$).',
          },
          {
            math: 'n_0 = 1 < 2 = m_0 \\implies \\binom{n_0}{m_0} = \\binom{1}{2} = 0',
            reason: 'Compare the units digits in base $3$: since $m_0 > n_0$, the units factor vanishes.',
          },
          {
            math: '\\binom{2026}{1013} \\equiv \\prod_{i=0}^{6} \\binom{n_i}{m_i} = 0 \\pmod{3}',
            reason: 'By Lucas’s Theorem (Thm 5.13), one zero factor forces the whole product to be $0 \\pmod{3}$.',
            highlight: true,
          },
        ],
        math: [
          '2026 = (2210001)_3, \\qquad 1013 = (1101112)_3',
          'm_0 = 2 > 1 = n_0 \\implies \\binom{1}{2} = 0 \\implies \\binom{2026}{1013} \\equiv 0 \\pmod{3}',
        ],
        note: 'Because the units digit satisfies $m_0 = 2 > 1 = n_0$, the factor $\\binom{1}{2} = 0$ makes the entire product vanish modulo $3$.',
        tag: 'parta',
        chips: [{ text: '$\\binom{2026}{1013} \\equiv 0 \\pmod{3}$', tone: 'red', tag: 'parta' }],
      },
      {
        label: '2. Part (b): base-7 digitwise product',
        whyMove:
          'Convert $1000$ and $400$ to base $7$ using $7^3 = 343$ and $7^2 = 49$ so Theorem 5.13 splits $\\binom{1000}{400} \\bmod 7$ into four single-digit binomial factors.',
        lines: [
          {
            math: '1000 = 2 \\cdot 343 + 6 \\cdot 49 + 2 \\cdot 7 + 6 = (2626)_7, \\qquad 400 = 1 \\cdot 343 + 1 \\cdot 49 + 1 \\cdot 7 + 1 = (1111)_7',
            reason: 'Write both $1000$ and $400$ in base $7$ (Thm 3.1).',
          },
          {
            math: '\\binom{1000}{400} \\equiv \\binom{2}{1}\\binom{6}{1}\\binom{2}{1}\\binom{6}{1} = 2 \\cdot 6 \\cdot 2 \\cdot 6 \\pmod{7}',
            reason: 'Apply Lucas’s Theorem (Thm 5.13) digit by digit modulo $7$.',
          },
          {
            math: '2 \\cdot 6 \\cdot 2 \\cdot 6 = 144 = 20 \\cdot 7 + 4 \\equiv 4 \\pmod{7}',
            reason: 'Reduce the product modulo $7$ (or note $6 \\equiv -1 \\pmod{7}$, giving $(-2)^2 = 4$).',
            highlight: true,
          },
        ],
        math: [
          '1000 = 2\\cdot 343 + 6\\cdot 49 + 2\\cdot 7 + 6 = (2626)_7, \\qquad 400 = (1111)_7',
          '\\binom{1000}{400} \\equiv \\binom{2}{1}\\binom{6}{1}\\binom{2}{1}\\binom{6}{1} = 2 \\cdot 6 \\cdot 2 \\cdot 6 = 144 \\equiv 4 \\pmod{7}',
        ],
        note: 'Because $400 = (1111)_7$ consists entirely of $1$-digits, each factor simplifies to $\\binom{n_i}{1} = n_i$, and replacing $6$ by $-1 \\pmod{7}$ gives $(2)(-1)(2)(-1) = 4$ without computing $144$.',
        tag: 'partb',
        chips: [{ text: '$\\binom{1000}{400} \\equiv 4 \\pmod{7}$', tone: 'blue', tag: 'partb' }],
      },
      {
        label: '3. Part (c): characterizing rows of Pascal’s triangle with all odd entries',
        whyMove:
          'Test single-bit probes $k = 2^j \\le n$ in base $2$: by Lucas’s Theorem modulo $2$, a row has an even entry if and only if some $k \\le n$ puts a $1$-bit where $n$ has a $0$-bit, and $k = 2^j$ detects any $0$-bit of $n$.',
        lines: [
          {
            math: '\\binom{n}{k} \\equiv \\prod_{i \\ge 0} \\binom{n_i}{k_i} \\pmod{2}, \\qquad \\binom{n_i}{k_i} = 0 \\iff (n_i, k_i) = (0, 1)',
            reason: 'At $p = 2$, Thm 5.13 makes $\\binom{n}{k}$ even precisely when some binary position has $n_i = 0$ and $k_i = 1$.',
          },
          {
            math: '\\exists\\, j \\text{ with } 2^j < n,\\; n_j = 0 \\implies \\binom{n}{2^j} \\equiv \\binom{0}{1} \\cdots = 0 \\pmod{2}',
            reason: 'Probing with $k = 2^j \\le n$ forces an even entry whenever $n$ has any $0$-bit below its leading bit.',
          },
          {
            math: '\\binom{n}{k} \\equiv 1 \\pmod{2} \\; (\\forall\\, 0 \\le k \\le n) \\iff n_i = 1 \\; (\\forall\\, i) \\iff n = 2^m - 1 \\quad (m \\ge 0)',
            reason: 'Including $n = 0 = 2^0 - 1$, all-odd rows occur if and only if $n$ consists entirely of $1$-bits.',
            highlight: true,
          },
        ],
        math: ['\\binom{n}{k} \\equiv 1 \\pmod{2} \\; (\\forall\\, 0 \\le k \\le n) \\iff n_i = 1 \\; (\\forall\\, i) \\iff n = 2^m - 1 \\; (m \\ge 0)'],
        note: 'If $n$ had any zero binary digit $n_j = 0$, choosing $k = 2^j \\le n$ forces $k_j = 1 > 0 = n_j$, making $\\binom{n}{2^j}$ even. Conversely, if all binary digits of $n$ are $1$ (or $n = 0$), every $k \\le n$ satisfies $k_i \\le 1 = n_i$, so every entry in row $n$ is odd.',
        isKeyManipulation: true,
        tag: 'partc',
        chips: [{ text: 'All-odd rows: $n = 2^m - 1$', tone: 'green', tag: 'partc' }],
      },
    ],
    takeaway:
      'In base $p$, a single digit inequality $m_i > n_i$ makes $\\binom{n}{m} \\equiv 0 \\pmod{p}$; for $p = 2$, testing $k = 2^j$ detects any $0$-bit of $n$, showing all-odd Pascal rows occur precisely at $n = 2^m - 1$.',
    pitfall:
      'Lucas’s Theorem requires a prime modulus $p$: it fails modulo prime powers such as $4$ (for example, $\\binom{4}{2} = 6 \\equiv 2 \\pmod{4}$, whereas base-$4$ digits $(10)_4, (02)_4$ would give $\\binom{1}{0}\\binom{0}{2} = 0$). In part (c), also remember the boundary case $n = 0 = 2^0 - 1$.',
    relations: [
      { kind: 'requires', target: '3/thm-3.1' },
      { kind: 'requires', target: '5/thm-5.13' },
      { kind: 'appliesTo', target: '5/l1.4' },
      { kind: 'appliesTo', target: '5/l2.10' },
    ],
  },
  {
    id: 'we-5.23',
    chapter: 5,
    badge: 'WE 5.23',
    title: 'Smallest Prime Factor Argument for n | (2ⁿ − 1) (Titu 104 / Classic Olympiad)',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    source: 'Titu 104 / Classic Olympiad',
    priority: 'essential',
    page: 194,
    statement: 'Prove that no integer $n > 1$ divides $2^n - 1$.',
    hint:
      'Assume $n > 1$ divides $2^n - 1$ and let $p$ be the smallest prime factor of $n$. Compare $2^n \\equiv 1 \\pmod{p}$ with $2^{p-1} \\equiv 1 \\pmod{p}$ using $\\gcd(n, p - 1)$: why must that greatest common divisor equal $1$?',
    keyIdea:
      'When $n$ appears both as the modulus and in the exponent, pass to the smallest prime factor $p$ of $n$. Because no prime dividing $n$ is smaller than $p$, we automatically have $\\gcd(n, p - 1) = 1$, forcing $2^1 \\equiv 1 \\pmod{p}$.',
    steps: [
      {
        label: '1. Choose the smallest prime factor p of n',
        whyMove:
          'Pass to the smallest prime factor $p$ of $n$ rather than an arbitrary prime divisor: $p \\mid n$ pairs $2^n \\equiv 1 \\pmod{p}$ with Fermat’s $2^{p-1} \\equiv 1 \\pmod{p}$, while minimality of $p$ will force $\\gcd(n, p - 1) = 1$.',
        lines: [
          {
            math: 'p := \\min\\{q \\text{ prime} : q \\mid n\\}; \\qquad n \\mid (2^n - 1) \\implies n \\text{ is odd} \\implies p \\ge 3',
            reason: 'Because $2^n - 1$ is odd for $n > 1$, every prime divisor of $n$ is odd, so its smallest prime divisor satisfies $p \\ge 3$.',
          },
          {
            math: 'p \\mid n \\mid (2^n - 1) \\implies 2^n \\equiv 1 \\pmod{p}, \\qquad \\gcd(2, p) = 1 \\implies 2^{p-1} \\equiv 1 \\pmod{p}',
            reason: 'Combine the divisibility hypothesis with Fermat’s Little Theorem (Theorem 5.1(a)) modulo $p$.',
            highlight: true,
          },
        ],
        math: ['n \\mid (2^n - 1) \\implies n \\text{ odd}, \\quad p = \\min\\{q \\text{ prime} : q \\mid n\\} \\ge 3 \\implies 2^n \\equiv 1 \\pmod{p}, \\quad 2^{p-1} \\equiv 1 \\pmod{p}'],
        note: 'Because $2^n - 1$ is odd, $n$ is odd and its smallest prime divisor satisfies $p \\ge 3$. Then $p \\mid n \\mid (2^n - 1)$ gives $2^n \\equiv 1 \\pmod{p}$, while Theorem 5.1(a) gives $2^{p-1} \\equiv 1 \\pmod{p}$.',
        tag: 'minp',
        chips: [
          { text: '$2^n \\equiv 1 \\pmod{p}$', tone: 'blue', tag: 'minp' },
          { text: '$2^{p-1} \\equiv 1 \\pmod{p}$', tone: 'gold', tag: 'minp' },
        ],
      },
      {
        label: '2. Combine exponents n and p − 1 via Bézout',
        whyMove:
          'Express $d = \\gcd(n, p - 1)$ as $nx - (p - 1)y$ with positive integers $x, y$: keeping both multipliers positive avoids negative exponents modulo $p$ and compresses both congruences into $2^d \\equiv 1 \\pmod{p}$.',
        lines: [
          {
            math: 'd := \\gcd(n, p - 1) = nx - (p - 1)y \\qquad (x, y \\in \\mathbb{Z}_{>0})',
            reason: 'Shift any Bézout pair (Theorem 1.7) by adding a large enough multiple of $(p - 1, n)$ to $(x, y)$ so $x > 0$ and $y > 0$.',
          },
          {
            math: '2^d \\cdot (2^{p-1})^y = 2^{d + (p - 1)y} = 2^{nx} = (2^n)^x',
            reason: 'Rewrite $nx = d + (p - 1)y$ as an identity of positive powers of $2$.',
          },
          {
            math: '2^d \\cdot 1^y \\equiv 1^x = 1 \\pmod{p} \\implies 2^d \\equiv 1 \\pmod{p}',
            reason: 'Substitute $2^{p-1} \\equiv 1$ and $2^n \\equiv 1 \\pmod{p}$ to pull the exponent down to $d$.',
            highlight: true,
          },
        ],
        math: [
          'd = \\gcd(n, p - 1) = nx - (p - 1)y \\quad (x, y \\in \\mathbb{Z}_{>0})',
          '2^d \\cdot (2^{p-1})^y = 2^{nx} = (2^n)^x \\equiv 1^x = 1 \\pmod{p} \\implies 2^d \\equiv 1 \\pmod{p}',
        ],
        note: 'Starting from any Bézout pair for $\\gcd(n, p - 1) = d$ (Theorem 1.7) and shifting by a sufficiently large multiple of $(p - 1, n)$ yields positive integers $x, y$ with $nx - (p - 1)y = d$. Since $2^n \\equiv 1$ and $2^{p-1} \\equiv 1 \\pmod{p}$, it follows that $2^d \\equiv 1 \\pmod{p}$.',
        isKeyManipulation: true,
        tag: 'bezout',
        chips: [{ text: '$2^{\\gcd(n, p - 1)} \\equiv 1 \\pmod{p}$', tone: 'violet', tag: 'bezout' }],
      },
      {
        label: '3. Minimality of p forces gcd(n, p − 1) = 1',
        lines: [
          {
            math: 'q \\text{ prime},\\; q \\mid n \\implies q \\ge p > p - 1 \\implies q \\nmid (p - 1)',
            reason: 'By minimality of $p$, no prime factor of $n$ can divide the smaller positive integer $p - 1$.',
          },
          {
            math: 'd = \\gcd(n, p - 1) = 1 \\implies 2^1 \\equiv 1 \\pmod{p} \\implies p \\mid 1 \\quad (\\text{contradiction})',
            reason: 'No prime divides $1$, so no integer $n > 1$ can divide $2^n - 1$.',
            highlight: true,
          },
        ],
        math: [
          'q \\text{ prime},\\; q \\mid n \\implies q \\ge p > p - 1 \\implies q \\nmid (p - 1)',
          'd = \\gcd(n, p - 1) = 1 \\implies 2^1 \\equiv 1 \\pmod{p} \\implies p \\mid 1 \\; (\\text{contradiction})',
        ],
        note: 'Every prime divisor $q$ of $n$ satisfies $q \\ge p > p - 1$, so $q \\nmid (p - 1)$. Hence $d = \\gcd(n, p - 1) = 1$, giving $2 \\equiv 1 \\pmod{p}$, which is impossible. Thus no $n > 1$ divides $2^n - 1$.',
        tag: 'contra',
        chips: [{ text: '$d = 1 \\implies p \\mid 1$ (contradiction)', tone: 'red', tag: 'contra' }],
      },
    ],
    altSolutions: [
      {
        title: "Alt: Multiplicative Order Lock on ordₚ(2) (Chapter 9 Preview)",
        summary: "Instead of running Bézout on $n$ and $p - 1$, let $d = \\operatorname{ord}_p(2)$ divide both $n$ and $p - 1$ so any prime factor $q \\mid d$ contradicts the minimality of $p$.",
        steps: [
          {
            label: "1. Pin down d = ordₚ(2) dividing both n and p − 1",
            whyMove:
              "Introduce $d = \\operatorname{ord}_p(2)$, the smallest positive exponent with $2^d \\equiv 1 \\pmod{p}$: its divisibility property replaces the Bézout shift with two clean conditions $d \\mid n$ and $d \\mid (p - 1)$.",
            lines: [
              {
                math: "p := \\min\\{q \\text{ prime} : q \\mid n\\} \\ge 3 \\implies 2^n \\equiv 1 \\pmod{p} \\text{ and } 2^{p-1} \\equiv 1 \\pmod{p}",
                reason: "Because $2^n - 1$ is odd, $p$ is an odd prime dividing $n$, so Thm 5.1(a) gives $2^{p-1} \\equiv 1 \\pmod{p}$."
              },
              {
                math: "d := \\operatorname{ord}_p(2) \\implies d \\mid n \\quad \\text{and} \\quad d \\mid (p - 1)",
                reason: "The multiplicative order divides every exponent $k$ satisfying $2^k \\equiv 1 \\pmod{p}$.",
                highlight: true
              }
            ],
            math: [
              "d := \\operatorname{ord}_p(2); \\qquad p \\mid (2^n - 1) \\text{ and } p \\mid (2^{p-1} - 1) \\implies d \\mid n \\text{ and } d \\mid (p - 1)"
            ],
            note: "Let $p$ be the smallest prime factor of $n > 1$; since $2^n - 1$ is odd, $p$ is odd and $\\gcd(2, p) = 1$. The order $d = \\operatorname{ord}_p(2)$ divides every exponent $k$ with $2^k \\equiv 1 \\pmod{p}$, hence divides both $n$ and $p - 1$.",
            tag: "we-5.23-alt-1",
            chips: [
              {
                text: "$d \\mid n$ and $d \\mid (p - 1)$",
                tone: "blue",
                tag: "we-5.23-alt-1"
              }
            ]
          },
          {
            label: "2. Rule out any prime factor q of d via minimality of p",
            whyMove:
              "Suppose $d > 1$ and pick any prime divisor $q \\mid d$: chaining $q \\mid d \\mid n$ against $q \\mid d \\mid (p - 1)$ traps $q$ strictly below $p$, contradicting the minimality of $p$ and forcing $d = 1$.",
            lines: [
              {
                math: "\\text{Suppose } d > 1 \\implies \\exists\\, \\text{prime } q \\mid d",
                reason: "Every integer greater than $1$ admits at least one prime divisor."
              },
              {
                math: "q \\mid d \\mid n \\implies q \\mid n, \\qquad q \\mid d \\mid (p - 1) \\implies q \\le p - 1 < p",
                reason: "Chain both divisibilities to obtain a prime factor of $n$ strictly smaller than $p$."
              },
              {
                math: "\\text{Contradicts } p = \\min\\{q \\text{ prime} : q \\mid n\\} \\implies d = 1",
                reason: "Since no prime can divide $d$, the order must equal $1$.",
                highlight: true
              }
            ],
            math: [
              "d > 1 \\implies \\exists\\, \\text{prime } q \\mid d \\implies q \\mid n \\text{ and } q \\le d \\le p - 1 < p \\quad (\\text{contradiction})"
            ],
            note: "If $d > 1$, pick any prime divisor $q$ of $d$. Since $d \\mid n$, $q$ also divides $n$, yet $d \\mid (p - 1)$ bounds $q \\le p - 1 < p$, contradicting the choice of $p$ as the smallest prime factor of $n$.",
            isKeyManipulation: true,
            tag: "we-5.23-alt-2",
            chips: [
              {
                text: "Minimality forces $d = 1$",
                tone: "gold",
                tag: "we-5.23-alt-2"
              }
            ]
          },
          {
            label: "3. Order d = 1 yields the impossibility p | (2 − 1)",
            lines: [
              {
                math: "\\operatorname{ord}_p(2) = 1 \\implies 2^1 \\equiv 1 \\pmod{p} \\implies p \\mid (2 - 1) = 1 \\quad (\\text{impossible})",
                reason: "No prime divides $1$, proving that no integer $n > 1$ divides $2^n - 1$.",
                highlight: true
              }
            ],
            math: [
              "d = 1 \\implies 2^1 \\equiv 1 \\pmod{p} \\implies p \\mid 1 \\quad (\\text{impossible})"
            ],
            note: "Having $\\operatorname{ord}_p(2) = 1$ forces $p \\mid (2 - 1) = 1$, which is impossible for any prime $p$. Thus no $n > 1$ can divide $2^n - 1$.",
            tag: "we-5.23-alt-3",
            chips: [
              {
                text: "No $n > 1$ divides $2^n - 1$",
                tone: "green",
                tag: "we-5.23-alt-3"
              }
            ]
          }
        ]
      }
    ],
    takeaway:
      'Whenever an integer $n$ divides $a^n - 1$, passing to the smallest prime divisor $p \\mid n$ guarantees $\\gcd(n, p - 1) = 1$, which combines with Fermat’s Little Theorem to force $a \\equiv 1 \\pmod{p}$.',
    pitfall:
      'Choosing the smallest prime factor $p$ of $n$ is essential: an arbitrary or largest prime factor can share factors with $p - 1$. For instance, with $n = 21 = 3 \\cdot 7$, choosing $p = 7$ gives $\\gcd(21, 6) = 3 > 1$, and indeed $7$ does divide $2^{21} - 1$.',
    relations: [
      { kind: 'requires', target: '1/thm-1.7' },
      { kind: 'requires', target: '5/thm-5.1' },
      { kind: 'appliesTo', target: '5/l2.9' },
    ],
  },
  {
    id: 'l1.1',
    chapter: 5,
    badge: 'L1.1',
    title: 'Simultaneous FLT Exponent Reduction',
    kind: 'L1',
    stage: 'L1',
    mode: 'algebraic',
    page: 194,
    statement: 'Find the remainder when $2^{1000} + 3^{1000}$ is divided by $13$.',
    hint:
      'Use Fermat’s Little Theorem modulo the prime $13$ to reduce the exponent $1000$ modulo $12$. Check whether $3$ already hits $1 \\pmod{13}$ at an even smaller divisor of $12$ to shorten the calculation.',
    keyIdea:
      'Because $13$ is prime and divides neither $2$ nor $3$, reduce the exponent $1000$ modulo $12$ using Fermat’s Little Theorem, and note that $3^3 = 27 \\equiv 1 \\pmod{13}$ cuts the work for $3^{1000}$ even further.',
    steps: [
      {
        label: '1. Find periods of 2 and 3 modulo 13',
        whyMove:
          'Verify coprimality with the prime $13$ so Fermat’s Little Theorem gives period $12$ for both bases, then inspect small powers of $3$ first to catch the much shorter cycle $3^3 \\equiv 1 \\pmod{13}$.',
        lines: [
          {
            math: '13 \\text{ prime},\\; 13 \\nmid 2,\\; 13 \\nmid 3 \\implies 2^{12} \\equiv 1 \\pmod{13} \\text{ and } 3^{12} \\equiv 1 \\pmod{13}',
            reason: 'Apply Fermat’s Little Theorem (Thm 5.1(a)) modulo $13$ to both bases.',
          },
          {
            math: '3^3 = 27 = 2 \\cdot 13 + 1 \\equiv 1 \\pmod{13}',
            reason: 'Spot a smaller divisor $3 \\mid 12$ that already brings $3^k$ back to $1 \\pmod{13}$.',
            highlight: true,
          },
        ],
        math: ['2^{12} \\equiv 1 \\pmod{13}, \\qquad 3^{12} \\equiv 1 \\pmod{13}, \\qquad 3^3 = 27 = 2 \\cdot 13 + 1 \\equiv 1 \\pmod{13}'],
        note: 'While $2^6 = 64 \\equiv -1 \\pmod{13}$ keeps base $2$ at the full Fermat period $12$, spotting $3^3 = 27 \\equiv 1 \\pmod{13}$ immediately cuts the exponent modulus for $3^{1000}$ down from $12$ to $3$.',
        tag: 'periods',
        chips: [
          { text: '$2^{12} \\equiv 1 \\pmod{13}$', tone: 'blue', tag: 'periods' },
          { text: '$3^3 \\equiv 1 \\pmod{13}$', tone: 'gold', tag: 'periods' },
        ],
      },
      {
        label: '2. Reduce both powers by dividing 1000',
        whyMove:
          'Divide the exponent $1000$ by each base’s own period ($12$ for $2$, and $3$ for $3$): discarding complete $1$-cycles collapses $2^{1000}$ and $3^{1000}$ to tiny powers $2^4$ and $3^1$.',
        lines: [
          {
            math: '1000 = 83 \\cdot 12 + 4 \\implies 2^{1000} = (2^{12})^{83} \\cdot 2^4 \\equiv 1^{83} \\cdot 16 \\equiv 3 \\pmod{13}',
            reason: 'Divide $1000$ by $12$ and reduce $2^4 = 16 = 13 + 3$ modulo $13$.',
          },
          {
            math: '1000 = 333 \\cdot 3 + 1 \\implies 3^{1000} = (3^3)^{333} \\cdot 3^1 \\equiv 1^{333} \\cdot 3 = 3 \\pmod{13}',
            reason: 'Divide $1000$ by the shorter period $3$ to evaluate $3^{1000} \\bmod 13$ in one line.',
            highlight: true,
          },
        ],
        math: [
          '1000 = 83 \\cdot 12 + 4 \\implies 2^{1000} = (2^{12})^{83} \\cdot 2^4 \\equiv 16 \\equiv 3 \\pmod{13}',
          '1000 = 333 \\cdot 3 + 1 \\implies 3^{1000} = (3^3)^{333} \\cdot 3^1 \\equiv 3 \\pmod{13}',
        ],
        note: 'Dividing $1000$ by $12$ leaves remainder $4$, so $2^{1000} \\equiv 2^4 \\equiv 3 \\pmod{13}$; dividing $1000$ by $3$ leaves remainder $1$, so $3^{1000} \\equiv 3 \\pmod{13}$.',
        isKeyManipulation: true,
        tag: 'collapse',
        chips: [
          { text: '$2^{1000} \\equiv 3$', tone: 'violet', tag: 'collapse' },
          { text: '$3^{1000} \\equiv 3$', tone: 'violet', tag: 'collapse' },
        ],
      },
      {
        label: '3. Add the two residues modulo 13',
        lines: [
          {
            math: '2^{1000} + 3^{1000} \\equiv 3 + 3 = 6 \\pmod{13}',
            reason: 'Add the two reduced residues modulo $13$; since $0 \\le 6 < 13$, the remainder is $6$.',
            highlight: true,
          },
        ],
        math: ['2^{1000} + 3^{1000} \\equiv 3 + 3 = 6 \\pmod{13}'],
        note: 'Since both $2^{1000}$ and $3^{1000}$ are congruent to $3 \\pmod{13}$, their sum is congruent to $3 + 3 = 6 \\pmod{13}$, so the remainder is $6$.',
        tag: 'sum',
        chips: [{ text: 'Remainder $= 6$', tone: 'green', tag: 'sum' }],
      },
    ],
    takeaway:
      'Before computing $a^r \\bmod p$ from $r = E \\bmod (p - 1)$, check small divisors of $p - 1$: noticing $3^3 \\equiv 1 \\pmod{13}$ reduces $3^{1000}$ modulo $3$ in one division.',
    pitfall:
      'Reducing the exponent $1000$ modulo $13$ instead of $p - 1 = 12$ yields $1000 \\equiv 12 \\pmod{13}$ and predicts $2^{12} + 3^{12} \\equiv 2 \\pmod{13}$ instead of $6$.\n\nLikewise, avoid rewriting $2^{1000} + 3^{1000}$ as $(2 + 3)^{1000}$: Freshman’s Dream $(a + b)^E \\equiv a^E + b^E \\pmod{p}$ holds when $E$ is a power of $p$, not for an arbitrary exponent.',
    relations: [
      { kind: 'requires', target: '5/thm-5.1' },
      { kind: 'motivates', target: '5/l2.1' },
    ],
  },
  {
    id: 'l1.2',
    chapter: 5,
    badge: 'L1.2',
    title: "Stepping Backward from Wilson's Theorem",
    kind: 'L1',
    stage: 'L1',
    mode: 'algebraic',
    priority: 'essential',
    page: 195,
    statement: 'Find the remainder when $15! + 16! + 17!$ is divided by $19$.',
    hint:
      'Factor $15!$ out of the sum $15! + 16! + 17!$ first so only one factorial remains. Then relate $15!$ to $18! \\equiv -1 \\pmod{19}$ by multiplying by $16 \\cdot 17 \\cdot 18 \\equiv (-3)(-2)(-1) \\pmod{19}$.',
    keyIdea:
      'Factorials just below a prime $p$ point straight to Wilson’s Theorem ($18! \\equiv -1 \\pmod{19}$). Pull out the smallest factorial $15!$ first so only one factorial needs to be computed modulo $19$.',
    steps: [
      {
        label: '1. Factor out 15! using negative residues',
        whyMove:
          'Pull out the smallest factorial $15!$ first and swap $16, 17$ for negative residues $-3, -2 \\pmod{19}$: collapsing all three terms into one multiple of $15!$ avoids repeating Wilson back-steps.',
        lines: [
          {
            math: '15! + 16! + 17! = 15!\\,(1 + 16 + 16 \\cdot 17)',
            reason: 'Factor out $15!$ so only a single factorial needs to be computed modulo $19$.',
          },
          {
            math: '16 \\equiv -3 \\pmod{19}, \\qquad 17 \\equiv -2 \\pmod{19}',
            reason: 'Replace numbers just below $19$ by small negative residues to simplify the bracket.',
          },
          {
            math: '15! + 16! + 17! \\equiv 15!\\,\\bigl(1 + (-3) + (-3)(-2)\\bigr) = 4 \\cdot 15! \\pmod{19}',
            reason: 'Evaluate $1 - 3 + 6 = 4$ modulo $19$ to leave $4 \\cdot 15!$.',
            highlight: true,
          },
        ],
        math: ['15! + 16! + 17! = 15!(1 + 16 + 16 \\cdot 17) \\equiv 15!\\bigl(1 - 3 + (-3)(-2)\\bigr) = 4 \\cdot 15! \\pmod{19}'],
        note: 'Replacing $16 \\equiv -3$ and $17 \\equiv -2 \\pmod{19}$ simplifies the bracket directly to $1 - 3 + 6 = 4$, leaving $4 \\cdot 15! \\pmod{19}$.',
        tag: 'factor',
        chips: [{ text: '$\\equiv 4 \\cdot 15! \\pmod{19}$', tone: 'blue', tag: 'factor' }],
      },
      {
        label: '2. Step backward from 18! ≡ −1 (mod 19)',
        whyMove:
          'Multiply $15!$ up to $18!$ using the negative residues $(-3)(-2)(-1)$: Wilson’s Theorem anchors $18! \\equiv -1 \\pmod{19}$, turning $15! \\bmod 19$ into a one-step modular inverse.',
        lines: [
          {
            math: '18! = 15! \\cdot 16 \\cdot 17 \\cdot 18 \\equiv 15! \\cdot (-3)(-2)(-1) = -6 \\cdot 15! \\pmod{19}',
            reason: 'Complete $15!$ up to $18!$ and reduce $16, 17, 18$ to $-3, -2, -1 \\pmod{19}$.',
          },
          {
            math: '18! \\equiv -1 \\pmod{19} \\implies -6 \\cdot 15! \\equiv -1 \\pmod{19} \\implies 6 \\cdot 15! \\equiv 1 \\pmod{19}',
            reason: 'Invoke Wilson’s Theorem (Thm 5.4) at the prime $19$ and cancel the minus sign.',
          },
          {
            math: '6 \\cdot (-3) = -18 \\equiv 1 \\pmod{19} \\implies 15! \\equiv -3 \\pmod{19}',
            reason: 'Multiply both sides by $6^{-1} \\equiv -3 \\pmod{19}$ to isolate $15!$.',
            highlight: true,
          },
        ],
        math: ['15! \\cdot (-3)(-2)(-1) \\equiv 18! \\equiv -1 \\pmod{19} \\implies -6 \\cdot 15! \\equiv -1 \\implies 6 \\cdot 15! \\equiv 1 \\pmod{19}'],
        note: 'Since $6 \\cdot (-3) = -18 \\equiv 1 \\pmod{19}$, multiplying both sides by $-3$ gives $15! \\equiv -3 \\pmod{19}$.',
        isKeyManipulation: true,
        tag: 'backstep',
        chips: [{ text: '$15! \\equiv -3 \\pmod{19}$', tone: 'gold', tag: 'backstep' }],
      },
      {
        label: '3. Substitute and reduce modulo 19',
        lines: [
          {
            math: '15! + 16! + 17! \\equiv 4 \\cdot (-3) = -12 \\equiv 7 \\pmod{19}',
            reason: 'Substitute $15! \\equiv -3 \\pmod{19}$ into Step 1 and add $19$ to read off the remainder $7$.',
            highlight: true,
          },
        ],
        math: ['15! + 16! + 17! \\equiv 4 \\cdot (-3) = -12 \\equiv 7 \\pmod{19}'],
        note: 'Multiplying the bracket value $4$ by $15! \\equiv -3 \\pmod{19}$ gives $-12$, and adding $19$ yields the remainder $7$.',
        tag: 'final',
        chips: [{ text: 'Remainder $= 7$', tone: 'green', tag: 'final' }],
      },
    ],
    takeaway:
      'Always factor $(p - k)!$ out of linear factorial sums near $p$, then compute $(p - k)! \\pmod{p}$ in one step from $(p - 1)! \\equiv -1 \\pmod{p}$ using small negative residues.',
    pitfall:
      'Dropping a minus sign when stepping backward from $18! \\equiv -1 \\pmod{19}$ (counting three negative factors $(-3)(-2)(-1) = -6$ is crucial; writing $+6 \\cdot 15! \\equiv -1$ flips the remainder from $7$ to $12$), or stopping at the negative residue $-12$ instead of converting to the standard remainder $7 \\in \\{0, \\dots, 18\\}$.',
    relations: [
      { kind: 'requires', target: '5/thm-5.4' },
    ],
  },
  {
    id: 'l1.3',
    chapter: 5,
    badge: 'L1.3',
    title: 'Totient Equation φ(n) = 12',
    kind: 'L1',
    stage: 'L1',
    mode: 'algebraic',
    page: 195,
    statement: 'Find all positive integers $n$ such that $\\varphi(n) = 12$.',
    hint:
      'For any odd prime $p$ dividing $n$, $(p - 1)$ must divide $\\varphi(n) = 12$. List every odd prime with $(p - 1) \\mid 12$, check which prime squares can divide $n$, and branch systematically from the largest prime downward.',
    keyIdea:
      'In an equation $\\varphi(n) = M$, every odd prime $p \\mid n$ contributes a factor $p - 1$ to $M$. Listing all primes with $(p - 1) \\mid 12$ yields a tiny finite pool, and branching from the largest odd prime downward prevents missed or duplicate cases.',
    steps: [
      {
        label: '1. List candidate odd primes and bound their exponents',
        whyMove:
          'Use the prime-power product formula for $\\varphi(n)$ to filter candidate odd primes first: every odd prime $p \\mid n$ forces $(p - 1) \\mid 12$, and $p^2 \\mid n$ forces $p \\mid 12$, cutting an infinite search down to four odd primes.',
        lines: [
          {
            math: 'n = 2^a \\prod_{p^e \\parallel n,\\; p \\text{ odd}} p^e \\implies \\varphi(n) = \\varphi(2^a) \\prod_{p^e \\parallel n,\\; p \\text{ odd}} p^{e-1}(p - 1) = 12',
            reason: 'Factor $\\varphi(n)$ via multiplicativity (Thm 5.8) and the prime-power formula (Lem 5.7).',
          },
          {
            math: '(p - 1) \\mid 12 \\implies p - 1 \\in \\{2, 4, 6, 12\\} \\implies p \\in \\{3, 5, 7, 13\\}',
            reason: 'Keep even divisors of $12$ whose successor is an odd prime ($1 + 1 = 2$ is even, $3 + 1 = 4$ is composite).',
          },
          {
            math: 'p^2 \\mid n \\implies p \\mid 12 \\implies p = 3, \\qquad \\varphi(3^3) = 18 > 12 \\implies e \\le 2',
            reason: 'Among odd primes only $3$ divides $12$, and $\\varphi(27) = 18 > 12$ caps its exponent at $2$.',
            highlight: true,
          },
        ],
        math: ['(p - 1) \\mid 12 \\implies p - 1 \\in \\{2, 4, 6, 12\\} \\implies p \\in \\{3, 5, 7, 13\\}'],
        note: 'Write $n = 2^a \\prod p^e$ over odd prime powers $p^e \\parallel n$. If $p^2 \\mid n$, then $p \\mid \\varphi(n) = 12$, so among odd primes only $p = 3$ can have exponent $e \\ge 2$, and at most $e = 2$ since $\\varphi(27) = 18 > 12$.',
        isKeyManipulation: true,
        tag: 'cands',
        chips: [{ text: 'Odd primes $\\subseteq \\{3, 5, 7, 13\\}$', tone: 'blue', tag: 'cands' }],
      },
      {
        label: '2. Branch by largest odd prime: 13, 7, and 5',
        whyMove:
          'Branch downward from the largest odd prime dividing $n$: dividing out $\\varphi(p) = p - 1$ reduces each branch to a tiny target totient, and parity of $\\varphi$ prunes odd targets above $1$ right away.',
        lines: [
          {
            math: '13 \\mid n: \\quad \\varphi(n/13) = \\frac{12}{12} = 1 \\implies \\frac{n}{13} \\in \\{1, 2\\} \\implies n \\in \\{13, 26\\}',
            reason: 'Since $13^2 \\nmid n$, $\\gcd(13, n/13) = 1$; the only integers with totient $1$ are $1$ and $2$.',
          },
          {
            math: '7 \\mid n\\; (13 \\nmid n): \\quad \\varphi(n/7) = \\frac{12}{6} = 2 \\implies \\frac{n}{7} \\in \\{3, 4, 6\\} \\implies n \\in \\{21, 28, 42\\}',
            reason: 'Since $7^2 \\nmid n$, solving $\\varphi(n/7) = 2$ (odd primes need $(p - 1) \\mid 2 \\implies p = 3$, and $\\varphi(2^a) \\le 2 \\implies a \\le 2$) gives $n/7 \\in \\{3, 4, 6\\}$, all coprime to $7$.',
          },
          {
            math: '5 \\mid n\\; (7, 13 \\nmid n): \\quad \\varphi(n/5) = \\frac{12}{4} = 3 \\quad (\\text{no solution})',
            reason: 'Because $\\varphi$ never takes an odd value greater than $1$ (Thm 5.8), $\\varphi(n/5) = 3$ is impossible, eliminating $5 \\mid n$.',
            highlight: true,
          },
        ],
        math: [
          '13 \\mid n: \\quad \\varphi(n/13) = 1 \\implies n/13 \\in \\{1, 2\\} \\implies n \\in \\{13, 26\\}',
          '7 \\mid n\\; (13 \\nmid n): \\quad \\varphi(n/7) = 2 \\implies n/7 \\in \\{3, 4, 6\\} \\implies n \\in \\{21, 28, 42\\}',
          '5 \\mid n\\; (7, 13 \\nmid n): \\quad \\varphi(n/5) = 3 \\; (\\text{impossible, since } \\varphi \\text{ is even above } 2)',
        ],
        note: 'Because $\\varphi$ is always even on integers at least $3$ (Thm 5.8), the condition $\\varphi(n/5) = 3$ has no solutions, ruling out $5 \\mid n$ without further casework.',
        tag: 'branch1',
        chips: [
          { text: '$13 \\mid n \\to 13, 26$', tone: 'gold', tag: 'branch1' },
          { text: '$7 \\mid n \\to 21, 28, 42$', tone: 'gold', tag: 'branch1' },
        ],
      },
      {
        label: '3. Check {2, 3}-smooth integers and collect all 6 solutions',
        lines: [
          {
            math: 'n = 2^a \\cdot 3^e \\; (e \\in \\{0, 1, 2\\}): \\quad e \\le 1 \\implies \\varphi(2^a) \\in \\{6, 12\\} \\quad (\\text{impossible})',
            reason: 'Since $\\varphi(2^a)$ is $1$ or $2^{a-1}$, it cannot equal $6$ or $12$, ruling out $e = 0$ and $e = 1$.',
          },
          {
            math: 'e = 2: \\quad \\varphi(9) = 6 \\implies \\varphi(2^a) = 2 \\implies a = 2 \\implies n = 2^2 \\cdot 3^2 = 36',
            reason: 'With $9 \\mid n$, $\\varphi(2^a) = 2$ forces $a = 2$, contributing the sole prime-power-square solution $36$.',
          },
          {
            math: 'n \\in \\{13,\\; 21,\\; 26,\\; 28,\\; 36,\\; 42\\}',
            reason: 'Collect all $6$ solutions across the disjoint branches ($2 + 3 + 0 + 1 = 6$).',
            highlight: true,
          },
        ],
        math: [
          '9 \\mid n \\implies \\varphi(9) = 6 \\implies \\varphi(2^a) = 2',
          '\\varphi(2^a) = 2 \\implies a = 2 \\implies n = 2^2 \\cdot 3^2 = 36',
          'n \\in \\{13,\\; 21,\\; 26,\\; 28,\\; 36,\\; 42\\}',
        ],
        note: 'If $3 \\parallel n$, then $\\varphi(2^a) = 6$, which is impossible since $\\varphi(2^a)$ is a power of $2$; if $3 \\nmid n$, $\\varphi(2^a) = 12$ fails for the same reason. Together the branches give $6$ solutions.',
        tag: 'collect',
        chips: [{ text: '$n \\in \\{13, 21, 26, 28, 36, 42\\}$', tone: 'green', tag: 'collect' }],
      },
    ],
    takeaway:
      'To solve $\\varphi(n) = M$, list all primes $p$ with $(p - 1) \\mid M$, bound exponents $e \\ge 2$ via $p^{e-1} \\mid M$, and branch downward from the largest odd prime (using parity of $\\varphi$ to prune odd targets $> 1$).',
    pitfall:
      'Forgetting that every odd solution $n$ pairs with $2n$ because $\\varphi(2) = 1$ (dropping $26 = 2 \\cdot 13$ or $42 = 2 \\cdot 21$), or assuming $n$ must be square-free and missing prime-power solutions such as $36 = 2^2 \\cdot 3^2$ (whenever $p \\mid M$, higher powers $p^e$ with $p^{e-1}(p - 1) \\mid M$ must be checked).',
    relations: [
      { kind: 'requires', target: '5/lem-5.7' },
      { kind: 'requires', target: '5/thm-5.8' },
    ],
  },
  {
    id: 'l1.4',
    chapter: 5,
    badge: 'L1.4',
    title: 'Units Digit of a Huge Binomial Coefficient',
    kind: 'L1',
    stage: 'L1',
    mode: 'algebraic',
    priority: 'essential',
    page: 196,
    statement:
      'Using Lucas’s Theorem and the Chinese Remainder Theorem, find the units digit of $\\binom{2024}{1387}$.',
    hint:
      'Split modulo $10$ into the two prime moduli $2$ and $5$ before invoking Theorem 5.13. Expand $2024$ and $1387$ in base $2$ and base $5$, evaluate both residues, and combine them modulo $10$.',
    keyIdea:
      'Lucas’s Theorem requires a prime modulus, so split $\\bmod 10$ into $\\bmod 2$ and $\\bmod 5$, compute each residue via base-$2$ and base-$5$ digits, and recombine using CRT.',
    steps: [
      {
        label: '1. Evaluate modulo 2 via binary digits',
        whyMove:
          'Split modulo $10$ into the primes $2$ and $5$ because Lucas’s Theorem applies only modulo primes, and check $p = 2$ first since comparing the units bits alone decides parity at a glance.',
        lines: [
          {
            math: '2024 = (11111101000)_2, \\qquad 1387 = (10101101011)_2',
            reason: 'Convert both indices to binary (in particular $2024$ is even so $n_0 = 0$, while $1387$ is odd so $m_0 = 1$).',
          },
          {
            math: 'n_0 = 0 < 1 = m_0 \\implies \\binom{n_0}{m_0} = \\binom{0}{1} = 0 \\implies \\binom{2024}{1387} \\equiv 0 \\pmod{2}',
            reason: 'By Lucas’s Theorem (Theorem 5.13) at $p = 2$, the units-bit mismatch forces divisibility by $2$.',
            highlight: true,
          },
        ],
        math: [
          '2024 = (11111101000)_2, \\qquad 1387 = (10101101011)_2',
          'n_0 = 0 < 1 = m_0 \\implies \\binom{0}{1} = 0 \\implies \\binom{2024}{1387} \\equiv 0 \\pmod{2}',
        ],
        note: 'At the $2^0$ place (and also $2^1$), $1387$ has bit $1$ while $2024$ has bit $0$, so Theorem 5.13 gives $0 \\pmod{2}$.',
        tag: 'mod2',
        chips: [{ text: '$\\binom{2024}{1387} \\equiv 0 \\pmod{2}$', tone: 'blue', tag: 'mod2' }],
      },
      {
        label: '2. Evaluate modulo 5 via base-5 digits',
        whyMove:
          'Expand $2024$ and $1387$ in base $5$ using $5^4 = 625, 5^3 = 125,$ and $5^2 = 25$: aligning their five base-$5$ digits turns $\\binom{2024}{1387} \\bmod 5$ into a product of five small binomials.',
        lines: [
          {
            math: '2024 = 3 \\cdot 625 + 1 \\cdot 125 + 0 \\cdot 25 + 4 \\cdot 5 + 4 = (31044)_5',
            reason: 'Convert $2024$ to base $5$ via repeated division (Thm 3.1).',
          },
          {
            math: '1387 = 2 \\cdot 625 + 1 \\cdot 125 + 0 \\cdot 25 + 2 \\cdot 5 + 2 = (21022)_5',
            reason: 'Convert $1387$ to base $5$ and align digits by place value.',
          },
          {
            math: '\\binom{2024}{1387} \\equiv \\binom{3}{2}\\binom{1}{1}\\binom{0}{0}\\binom{4}{2}\\binom{4}{2} = 3 \\cdot 1 \\cdot 1 \\cdot 6 \\cdot 6 = 108 \\equiv 3 \\pmod{5}',
            reason: 'Apply Lucas’s Theorem (Theorem 5.13) digit by digit modulo $5$ and reduce $108 \\equiv 3 \\pmod{5}$.',
            highlight: true,
          },
        ],
        math: [
          '2024 = (31044)_5, \\qquad 1387 = (21022)_5',
          '\\binom{2024}{1387} \\equiv \\binom{3}{2}\\binom{1}{1}\\binom{0}{0}\\binom{4}{2}\\binom{4}{2} = 3 \\cdot 1 \\cdot 1 \\cdot 6 \\cdot 6 = 108 \\equiv 3 \\pmod{5}',
        ],
        note: 'Writing both numbers in base $5$ (using $5^4 = 625, 5^3 = 125, 5^2 = 25$) lets Theorem 5.13 express $\\binom{2024}{1387} \\bmod 5$ as a product of five single-digit binomial coefficients.',
        isKeyManipulation: true,
        tag: 'mod5',
        chips: [{ text: '$\\binom{2024}{1387} \\equiv 3 \\pmod{5}$', tone: 'gold', tag: 'mod5' }],
      },
      {
        label: '3. Recombine modulo 10 via CRT',
        lines: [
          {
            math: 'x \\equiv 0 \\pmod{2} \\quad \\text{and} \\quad x \\equiv 3 \\pmod{5} \\implies x \\equiv 8 \\pmod{10}',
            reason: 'Between $3$ and $8$ (the two mod-$10$ residues congruent to $3 \\pmod{5}$), only $8$ is even (Thm 4.7), so the units digit is $8$.',
            highlight: true,
          },
        ],
        math: ['x \\equiv 0 \\pmod{2},\\; x \\equiv 3 \\pmod{5} \\implies x \\equiv 8 \\pmod{10}'],
        note: 'The unique even residue modulo $10$ congruent to $3 \\pmod{5}$ is $8$, so the units digit is $8$.',
        tag: 'crt10',
        chips: [{ text: 'Units digit $= 8$', tone: 'green', tag: 'crt10' }],
      },
    ],
    takeaway:
      'Because $10 = 2 \\cdot 5$ is square-free, finding the last decimal digit of any binomial coefficient reduces cleanly to two independent base-$p$ Lucas calculations (mod $2$ and mod $5$) merged by CRT.',
    pitfall:
      'Applying Lucas’s Theorem directly in base $10$ fails because $10$ is composite: comparing decimal digits of $2024$ and $1387$ gives $\\binom{2}{1}\\binom{0}{3}\\binom{2}{8}\\binom{4}{7} = 0$, predicting units digit $0$ instead of $8$.\n\nSplit square-free composite moduli into prime factors first, and align base-$p$ digits from the units place.',
    relations: [
      { kind: 'requires', target: '4/thm-4.7' },
      { kind: 'requires', target: '5/thm-5.13' },
    ],
  },
  {
    id: 'l1.5',
    chapter: 5,
    badge: 'L1.5',
    title: 'Verifying and Ruling Out Carmichael Numbers',
    kind: 'L1',
    stage: 'L1',
    mode: 'algebraic',
    priority: 'essential',
    page: 197,
    statement:
      'Verify that $561 = 3 \\cdot 11 \\cdot 17$, $1729 = 7 \\cdot 13 \\cdot 19$, and $2821 = 7 \\cdot 13 \\cdot 31$ are all Carmichael numbers, and prove that no number of the form $3p$ ($p$ prime) can be a Carmichael number.',
    hint:
      'Apply Theorem 5.3 (Korselt’s Criterion) by verifying both square-freeness and $(p - 1) \\mid (n - 1)$ at every prime divisor. For $n = 3p$, reduce $3p - 1$ modulo $p - 1$ to test $(p - 1) \\mid (3p - 1)$.',
    keyIdea:
      'Korselt’s Criterion (Theorem 5.3) turns Carmichael verification into pure divisibility checks: test square-freeness and $(p - 1) \\mid (n - 1)$ for each prime factor, and for $n = 3p$ simplify $3p - 1 = 3(p - 1) + 2$.',
    steps: [
      {
        label: '1. Verify Korselt’s Criterion on 561, 1729, and 2821',
        whyMove:
          'Apply Korselt’s Criterion (Thm 5.3) instead of testing every coprime base $a$: checking square-freeness and $(p_i - 1) \\mid (n - 1)$ at each prime factor certifies all three Carmichael numbers in three divisions each.',
        lines: [
          {
            math: '561 = 3 \\cdot 11 \\cdot 17: \\quad 561 - 1 = 560 = 2 \\cdot 280 = 10 \\cdot 56 = 16 \\cdot 35',
            reason: 'Square-free product of three distinct primes with $2, 10, 16 \\mid 560$.',
          },
          {
            math: '1729 = 7 \\cdot 13 \\cdot 19: \\quad 1729 - 1 = 1728 = 6 \\cdot 288 = 12 \\cdot 144 = 18 \\cdot 96',
            reason: 'Square-free product of three distinct primes with $6, 12, 18 \\mid 1728$.',
          },
          {
            math: '2821 = 7 \\cdot 13 \\cdot 31: \\quad 2821 - 1 = 2820 = 6 \\cdot 470 = 12 \\cdot 235 = 30 \\cdot 94',
            reason: 'Square-free product of three distinct primes with $6, 12, 30 \\mid 2820$; by Theorem 5.3 all three are Carmichael.',
            highlight: true,
          },
        ],
        math: [
          '561 - 1 = 560 = 2 \\cdot 280 = 10 \\cdot 56 = 16 \\cdot 35',
          '1729 - 1 = 1728 = 6 \\cdot 288 = 12 \\cdot 144 = 18 \\cdot 96',
          '2821 - 1 = 2820 = 6 \\cdot 470 = 12 \\cdot 235 = 30 \\cdot 94',
        ],
        note: 'Each number is composite and square-free (a product of three distinct primes), and every $(p_i - 1)$ divides $n - 1$. By Theorem 5.3, all three are Carmichael numbers.',
        tag: 'verify',
        chips: [{ text: '561, 1729, 2821 pass Korselt', tone: 'blue', tag: 'verify' }],
      },
      {
        label: '2. Apply Korselt’s condition to n = 3p',
        whyMove:
          'Rewrite $3p - 1$ as $3(p - 1) + 2$ to isolate the multiple of $p - 1$: this collapses Korselt’s divisibility condition $(p - 1) \\mid (3p - 1)$ into $(p - 1) \\mid 2$, leaving only two primes to test.',
        lines: [
          {
            math: 'n = 3p \\text{ Carmichael} \\implies (p - 1) \\mid (3p - 1)',
            reason: 'Apply Korselt’s divisibility condition (Theorem 5.3) at the prime factor $p$.',
          },
          {
            math: '3p - 1 = 3(p - 1) + 2 \\implies (p - 1) \\mid 2',
            reason: 'Subtract the multiple $3(p - 1)$ from $3p - 1$ to expose the constant remainder $2$.',
          },
          {
            math: 'p - 1 \\in \\{1, 2\\} \\implies p \\in \\{2, 3\\}',
            reason: 'The positive divisors of $2$ are $1$ and $2$, narrowing all candidates to $p = 2$ or $p = 3$.',
            highlight: true,
          },
        ],
        math: ['(p - 1) \\mid (3p - 1) = 3(p - 1) + 2 \\implies (p - 1) \\mid 2 \\implies p - 1 \\in \\{1, 2\\}'],
        note: 'By Theorem 5.3, any Carmichael number $n = 3p$ must satisfy $(p - 1) \\mid (3p - 1)$, which reduces to $(p - 1) \\mid 2$ and restricts $p$ to $\\{2, 3\\}$.',
        isKeyManipulation: true,
        tag: 'kill3p',
        chips: [{ text: '$(p - 1) \\mid 2 \\implies p \\in \\{2, 3\\}$', tone: 'gold', tag: 'kill3p' }],
      },
      {
        label: '3. Rule out p = 2 and p = 3',
        lines: [
          {
            math: 'p = 2 \\implies 3p = 6: \\quad (3 - 1) = 2 \\nmid (6 - 1) = 5 \\quad (\\text{fails Korselt})',
            reason: 'For $n = 6$, the prime factor $3$ fails $(3 - 1) \\mid (n - 1)$ (equivalently $5^5 \\equiv 5 \\not\\equiv 1 \\pmod{6}$).',
          },
          {
            math: 'p = 3 \\implies 3p = 9 = 3^2 \\quad (\\text{not square-free, and } 2^8 \\equiv 4 \\not\\equiv 1 \\pmod{9})',
            reason: 'Square-freeness in Theorem 5.3 fails at $n = 9$, ruling out every integer of the form $3p$.',
            highlight: true,
          },
        ],
        math: ['p = 3 \\implies 3p = 9 \\text{ (not square-free: } 3^2 \\mid 9,\\text{ and } 2^8 \\equiv 4 \\not\\equiv 1 \\pmod{9}\\text{)}; \\qquad p = 2 \\implies 3p = 6 \\text{ (even, } 2 \\nmid 5\\text{)}'],
        note: 'Neither $6$ nor $9$ is a Carmichael number, so no integer of the form $3p$ is Carmichael (consistent with the fact that every Carmichael number has at least three distinct prime factors).',
        tag: 'elim',
        chips: [{ text: 'No $3p$ is Carmichael', tone: 'green', tag: 'elim' }],
      },
    ],
    takeaway:
      'For a candidate family $kp$, writing $kp - 1 = k(p - 1) + (k - 1)$ reduces Korselt’s condition $(p - 1) \\mid (kp - 1)$ directly to $(p - 1) \\mid (k - 1)$.',
    pitfall:
      'Checking $(p - 1) \\mid (n - 1)$ without testing square-freeness lets prime squares sneak through: in the family $3p$, $p = 3$ gives $n = 9$, which satisfies $(3 - 1) \\mid 8$ yet fails because $3^2 \\mid 9$ ($2^8 \\equiv 4 \\not\\equiv 1 \\pmod{9}$).\n\nVerify that every factor in the product is genuinely prime before running Korselt’s checks.',
    relations: [
      { kind: 'requires', target: '5/def-5.2' },
      { kind: 'requires', target: '5/thm-5.3' },
    ],
  },
];
