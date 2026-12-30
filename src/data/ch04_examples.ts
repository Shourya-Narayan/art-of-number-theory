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
        whyMove:
          'Because $12, 20, 24$ are not pairwise coprime, factor each modulus into pairwise coprime prime powers first so every overlap at primes $2, 3, 5$ becomes visible.',
        lines: [
          {
            math: '12 = 2^2 \\cdot 3 \\implies \\bigl(x \\equiv 5 \\pmod{12} \\iff x \\equiv 1 \\pmod{4} \\;\\land\\; x \\equiv 2 \\pmod{3}\\bigr)',
            reason: 'Split mod $12$ into coprime prime powers $4$ and $3$ using Thm 4.7.',
          },
          {
            math: '20 = 2^2 \\cdot 5 \\implies \\bigl(x \\equiv 13 \\pmod{20} \\iff x \\equiv 1 \\pmod{4} \\;\\land\\; x \\equiv 3 \\pmod{5}\\bigr)',
            reason: 'Split mod $20$ into coprime prime powers $4$ and $5$ using Thm 4.7.',
          },
          {
            math: '24 = 2^3 \\cdot 3 \\implies \\bigl(x \\equiv 17 \\pmod{24} \\iff x \\equiv 1 \\pmod{8} \\;\\land\\; x \\equiv 2 \\pmod{3}\\bigr)',
            reason: 'Split mod $24$ into coprime prime powers $8$ and $3$ using Thm 4.7.',
            highlight: true,
          },
        ],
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
        whyMove:
          'Before solving, verify that shared prime powers agree with the highest power of each prime (Thm 4.8) so redundant constraints drop cleanly and we know the true modulus $L$.',
        lines: [
          {
            math: '\\gcd(12, 20) = 4 \\mid (13 - 5), \\quad \\gcd(12, 24) = 12 \\mid (17 - 5), \\quad \\gcd(20, 24) = 4 \\mid (17 - 13)',
            reason: 'All three pairwise compatibility checks of Thm 4.8 pass.',
          },
          {
            math: 'x \\equiv 1 \\pmod{8} \\implies x \\equiv 1 \\pmod{4}, \\qquad x \\equiv 2 \\pmod{3} \\text{ matches both}',
            reason: 'By Thm 4.2(2), the stronger $\\bmod 8$ congruence implies both $\\bmod 4$ conditions.',
          },
          {
            math: '\\begin{aligned} &x \\equiv 1 \\pmod{8},\\quad x \\equiv 2 \\pmod{3},\\quad x \\equiv 3 \\pmod{5}, \\\\ &L = \\operatorname{lcm}(12, 20, 24) = 8 \\cdot 3 \\cdot 5 = 120 \\end{aligned}',
            reason: 'Keeping the maximal power of each prime leaves a pairwise coprime system modulo $120$.',
            highlight: true,
          },
        ],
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
        whyMove:
          'Notice that $x \\equiv 1 \\pmod{8}$ and $x \\equiv 2 \\pmod{3}$ are already merged inside the given congruence $x \\equiv 17 \\pmod{24}$, leaving only a single substitution into mod $5$.',
        lines: [
          {
            math: 'x \\equiv 1 \\pmod{8} \\;\\land\\; x \\equiv 2 \\pmod{3} \\iff x \\equiv 17 \\pmod{24} \\implies x = 17 + 24t',
            reason: 'Reuse the original mod $24$ congruence to merge mod $8$ and mod $3$ at once.',
          },
          {
            math: '17 + 24t \\equiv 2 - t \\equiv 3 \\pmod{5} \\implies t \\equiv -1 \\equiv 4 \\pmod{5}',
            reason: 'Reduce $17 \\equiv 2$ and $24 \\equiv -1 \\pmod{5}$, then solve for $t$ modulo $5$.',
          },
          {
            math: 'x \\equiv 17 + 24 \\cdot 4 = 113 \\pmod{120}',
            reason: 'Back-substitute $t = 5s + 4$; verify $113 = 9\\cdot 12 + 5 = 5\\cdot 20 + 13 = 4\\cdot 24 + 17$.',
            highlight: true,
          },
        ],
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
            whyMove:
              "Start with the largest modulus $24$ because $12 \\mid 24$, allowing us to check and absorb the mod $12$ congruence before touching mod $20$.",
            lines: [
              {
                math: "x \\equiv 17 \\pmod{24} \\iff x = 24t + 17 \\quad (t \\in \\mathbb{Z})",
                reason: "Parametrize all solutions of the strongest congruence modulo $24$."
              },
              {
                math: "x = 24t + 17 = 12(2t + 1) + 5 \\equiv 5 \\pmod{12}",
                reason: "Since $12 \\mid 24$ and $17 \\equiv 5 \\pmod{12}$, the first congruence holds for every $t$.",
                highlight: true
              }
            ],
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
            whyMove:
              "Substitute $x = 24t + 17$ into the last remaining congruence modulo $20$, remembering to divide the modulus by $\\gcd(4, 20) = 4$ when canceling $4$.",
            lines: [
              {
                math: "24t + 17 \\equiv 13 \\pmod{20} \\iff 24t \\equiv -4 \\pmod{20} \\iff 4t \\equiv -4 \\pmod{20}",
                reason: "Subtract $17$ and reduce $24 \\equiv 4 \\pmod{20}$."
              },
              {
                math: "\\gcd(4, 20) = 4 \\mid (-4) \\implies t \\equiv -1 \\equiv 4 \\pmod{5}",
                reason: "Divide coefficient, right-hand side, and modulus by $4$ via Thm 4.3 and Thm 4.5.",
                highlight: true
              }
            ],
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
            lines: [
              {
                math: "t = 5s + 4 \\implies x = 24(5s + 4) + 17 = 120s + 113 \\iff x \\equiv 113 \\pmod{120}",
                reason: "Substituting $t$ back yields the unique residue class modulo $\\operatorname{lcm}(12, 20, 24) = 120$.",
                highlight: true
              }
            ],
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
        whyMove:
          'Check $\\gcd(\\Delta, 16) = 1$ before doing elimination: an invertible determinant guarantees a unique solution modulo $16$ via modular Cramer’s rule (Lem 4.6).',
        lines: [
          {
            math: '\\Delta = 7 \\cdot 5 - 3 \\cdot 2 = 35 - 6 = 29 \\equiv 13 \\pmod{16}',
            reason: 'Evaluate the $2 \\times 2$ determinant $\\Delta = ad - bc$ modulo $16$.',
          },
          {
            math: '\\gcd(13, 16) = 1, \\qquad 13 \\cdot 5 = 65 = 4 \\cdot 16 + 1 \\equiv 1 \\pmod{16}',
            reason: 'Since $13$ is odd, it is coprime to $16 = 2^4$, with modular inverse $\\Delta^{-1} \\equiv 5 \\pmod{16}$ (Thm 4.5).',
            highlight: true,
          },
        ],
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
        lines: [
          {
            math: 'x \\equiv \\Delta^{-1}(5 \\cdot 10 - 3 \\cdot 9) = 5(50 - 27) = 5 \\cdot 23 \\equiv 5 \\cdot 7 = 35 \\equiv 3 \\pmod{16}',
            reason: 'Apply $x \\equiv \\Delta^{-1}(dr - bs) \\pmod{16}$ (Lem 4.6) and reduce $23 \\equiv 7 \\pmod{16}$.',
          },
          {
            math: 'y \\equiv \\Delta^{-1}(7 \\cdot 9 - 2 \\cdot 10) = 5(63 - 20) = 5 \\cdot 43 \\equiv 5 \\cdot 11 = 55 \\equiv 7 \\pmod{16}',
            reason: 'Apply $y \\equiv \\Delta^{-1}(as - cr) \\pmod{16}$ (Lem 4.6) and reduce $43 \\equiv 11 \\pmod{16}$.',
            highlight: true,
          },
        ],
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
        lines: [
          {
            math: '7(3) + 3(7) = 21 + 21 = 42 = 2 \\cdot 16 + 10 \\equiv 10 \\pmod{16}',
            reason: 'Check that $(3, 7)$ satisfies the first original congruence.',
          },
          {
            math: '2(3) + 5(7) = 6 + 35 = 41 = 2 \\cdot 16 + 9 \\equiv 9 \\pmod{16}',
            reason: 'Check the second congruence, confirming $(x, y) \\equiv (3, 7) \\pmod{16}$ is the unique solution.',
            highlight: true,
          },
        ],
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
            whyMove:
              "Spot that $7^2 = 49 = 3 \\cdot 16 + 1 \\equiv 1 \\pmod{16}$, so multiplying the first congruence by $7$ isolates $x$ reversibly without running Extended Euclid.",
            lines: [
              {
                math: "7^2 = 49 = 3 \\cdot 16 + 1 \\equiv 1 \\pmod{16} \\implies \\gcd(7, 16) = 1,\\; 7^{-1} \\equiv 7 \\pmod{16}",
                reason: "Because $7$ is its own inverse modulo $16$, multiplying by $7$ is a reversible step (Thm 4.3)."
              },
              {
                math: "7x \\equiv 10 - 3y \\pmod{16} \\iff x \\equiv 7(10 - 3y) = 70 - 21y \\equiv 6 - 5y \\pmod{16}",
                reason: "Reduce $70 = 4 \\cdot 16 + 6 \\equiv 6$ and $-21 = -16 - 5 \\equiv -5 \\pmod{16}$.",
                highlight: true
              }
            ],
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
            whyMove:
              "Eliminate $x$ from the second congruence to obtain a single-variable linear congruence in $y$ whose odd coefficient $5$ is invertible modulo $16$.",
            lines: [
              {
                math: "2(6 - 5y) + 5y \\equiv 9 \\pmod{16} \\iff 12 - 5y \\equiv 9 \\pmod{16} \\iff 5y \\equiv 3 \\pmod{16}",
                reason: "Substitute $x \\equiv 6 - 5y \\pmod{16}$ and collect the $y$ terms."
              },
              {
                math: "5 \\cdot 13 = 65 = 4 \\cdot 16 + 1 \\equiv 1 \\pmod{16} \\implies y \\equiv 13 \\cdot 3 = 39 \\equiv 7 \\pmod{16}",
                reason: "Multiply by $5^{-1} \\equiv 13 \\pmod{16}$ (Thm 4.5) and reduce $39 = 2 \\cdot 16 + 7$.",
                highlight: true
              }
            ],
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
            lines: [
              {
                math: "x \\equiv 6 - 5(7) = 6 - 35 = -29 = -2 \\cdot 16 + 3 \\equiv 3 \\pmod{16}",
                reason: "Recover $x \\equiv 3 \\pmod{16}$, matching Cramer’s rule and both original congruences.",
                highlight: true
              }
            ],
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
        whyMove:
          'Because the pairing indices $i$ are unknown, choose a symmetric function of a CRS that ignores ordering: the sum of all $m$ residues modulo $m$.',
        lines: [
          {
            math: '\\{c_1, \\dots, c_m\\} \\text{ is a CRS mod } m \\implies \\{c_i \\bmod m\\} = \\{0, 1, \\dots, m - 1\\}',
            reason: 'By Def 4.4(1), every CRS hits each canonical residue class once in some order.',
          },
          {
            math: '\\sum_{i=1}^{m} c_i \\equiv \\sum_{r=0}^{m-1} r = \\frac{m(m - 1)}{2} \\pmod{m}',
            reason: 'Summing modulo $m$ (Thm 4.2(2)) gives an order-independent invariant depending only on $m$.',
            highlight: true,
          },
        ],
        math: ['\\sum_{i=1}^{m} c_i \\equiv \\sum_{r=0}^{m-1} r = \\frac{m(m - 1)}{2} \\pmod{m}'],
        note: 'Because a complete residue system contains one representative from each residue class modulo $m$, its total sum modulo $m$ is invariant under reordering and equals $\\frac{m(m - 1)}{2} \\pmod{m}$.',
        tag: 'inv',
        chips: [{ text: '$\\sum c_i \\equiv \\frac{m(m-1)}{2} \\pmod{m}$', tone: 'blue', tag: 'inv' }],
      },
      {
        label: '2. Necessity: m Must Be Odd',
        whyMove:
          'Apply the sum invariant to all three CRSs simultaneously so the right-hand side doubles to $m(m - 1) \\equiv 0 \\pmod{m}$, forcing $m$ to divide $\\frac{m(m - 1)}{2}$.',
        lines: [
          {
            math: '\\begin{aligned} \\frac{m(m - 1)}{2} &\\equiv \\sum_{i=1}^{m} (a_i + b_i) = \\sum_{i=1}^{m} a_i + \\sum_{i=1}^{m} b_i \\\\ &\\equiv 2 \\cdot \\frac{m(m - 1)}{2} = m(m - 1) \\equiv 0 \\pmod{m} \\end{aligned}',
            reason: 'Evaluate the sum of $\\{a_i + b_i\\}$ directly and by linearity across $\\{a_i\\}$ and $\\{b_i\\}$.',
          },
          {
            math: 'm \\Bigm| \\frac{m(m - 1)}{2} \\iff \\frac{m(m - 1)}{2} = km \\; (k \\in \\mathbb{Z}) \\iff \\frac{m - 1}{2} = k \\in \\mathbb{Z}',
            reason: 'Canceling $m > 0$ forces $(m - 1)/2$ to be an integer, so $m = 2k + 1$ must be odd.',
            highlight: true,
          },
        ],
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
        whyMove:
          'To prove every odd $m \\ge 1$ works, pick the simplest pairing $a_i = b_i = i$ so the sum becomes scaling by $2$, which is a bijection whenever $\\gcd(2, m) = 1$.',
        lines: [
          {
            math: 'm \\text{ odd} \\implies \\gcd(2, m) = 1; \\qquad a_i = b_i = i \\quad (1 \\le i \\le m)',
            reason: 'Both $\\{1, \\dots, m\\}$ and $\\{1, \\dots, m\\}$ are complete residue systems modulo $m$.',
          },
          {
            math: '\\{a_i + b_i\\}_{i=1}^{m} = \\{2i\\}_{i=1}^{m} \\text{ is a CRS modulo } m \\iff m \\text{ is odd}',
            reason: 'By Lem 4.9(2), scaling a CRS by $2$ stays a CRS whenever $\\gcd(2, m) = 1$, giving all odd positive integers $m \\ge 1$ as the complete answer.',
            highlight: true,
          },
        ],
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
        whyMove:
          'Pair opposite fractions $\\frac{1}{k} + \\frac{1}{p - k}$ in $\\mathbb{Q}$ before reducing modulo $p^2$, so the numerator exposes an explicit factor of $p$ and drops the remaining target to modulo $p$.',
        lines: [
          {
            math: 'H_{p-1} = \\sum_{k=1}^{(p-1)/2} \\left(\\frac{1}{k} + \\frac{1}{p - k}\\right) = p \\sum_{k=1}^{(p-1)/2} \\frac{1}{k(p - k)} =: pA',
            reason: 'Because $p$ is odd, the $p - 1$ terms partition cleanly into $(p - 1)/2$ symmetric pairs.',
          },
          {
            math: '\\forall k \\in \\{1, \\dots, p - 1\\}:\\; \\gcd(k, p) = 1 \\implies A \\in \\mathbb{Z}_{(p)} = \\mathbb{Z}_{(p^2)}',
            reason: 'Every denominator is coprime to $p$, so $A$ reduces safely modulo $p$ and $p^2$ via Lem 4.12(3).',
          },
          {
            math: 'p^2 \\mid \\operatorname{num}(H_{p-1}) \\iff pA \\equiv 0 \\pmod{p^2} \\iff A \\equiv 0 \\pmod{p}',
            reason: 'Since $H_{p-1} = pA \\in \\mathbb{Z}_{(p^2)}$ has denominator coprime to $p$, letting $a \\in \\mathbb{Z}$ represent $A \\pmod{p^2}$ and dividing $pa \\equiv 0 \\pmod{p^2}$ by $\\gcd(p, p^2) = p$ (Thm 4.3) drops the target to $A \\equiv 0 \\pmod{p}$.',
            highlight: true,
          },
        ],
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
        whyMove:
          'Now that we only need $A \\equiv 0 \\pmod{p}$, simplify $p - k \\equiv -k \\pmod{p}$, double the half-sum into a full sum, and turn reciprocals $k^{-2}$ into plain squares $j^2$ via the inverse bijection.',
        lines: [
          {
            math: 'p - k \\equiv -k \\pmod{p} \\implies \\frac{1}{k(p - k)} \\equiv -\\frac{1}{k^2} \\pmod{p}',
            reason: 'Replace the denominator modulo $p$ using Lem 4.12(1) since $\\gcd(k, p) = 1$.',
          },
          {
            math: '\\begin{aligned} 2A &\\equiv -\\sum_{k=1}^{(p-1)/2} \\left(\\frac{1}{k^2} + \\frac{1}{(p - k)^2}\\right) \\\\ &= -\\sum_{k=1}^{p-1} \\frac{1}{k^2} \\pmod{p} \\end{aligned}',
            reason: 'Since $(p - k)^2 \\equiv k^2 \\pmod{p}$, symmetry doubles the half-sum into the full reciprocal-squares sum over $\\{1, \\dots, p - 1\\}$.',
          },
          {
            math: '\\sum_{k=1}^{p-1} \\frac{1}{k^2} \\equiv \\sum_{j=1}^{p-1} j^2 = \\frac{(p - 1)p(2p - 1)}{6} \\pmod{p}',
            reason: 'Because $k \\mapsto k^{-1} \\bmod p$ permutes $\\{1, \\dots, p - 1\\}$ (Lem 4.10), summing $k^{-2}$ equals summing $j^2$.',
            highlight: true,
          },
        ],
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
        whyMove:
          'Check that the denominator $6$ and doubling factor $2$ are both coprime to $p$; this is the exact step where the hypothesis $p \\ge 5$ is required.',
        lines: [
          {
            math: 'p \\ge 5 \\text{ prime} \\implies \\gcd(6, p) = 1 \\implies 6 \\mid (p - 1)(2p - 1)',
            reason: 'Since $6 \\mid (p - 1)p(2p - 1)$ and $\\gcd(6, p) = 1$, Euclid’s Lemma (Thm 1.8(d)) cancels $p$.',
          },
          {
            math: '-2A \\equiv \\frac{(p - 1)(2p - 1)}{6} \\cdot p \\equiv 0 \\pmod{p} \\implies A \\equiv 0 \\pmod{p}',
            reason: 'Because $\\gcd(2, p) = 1$, Thm 4.3 cancels $-2$ to leave $A \\equiv 0 \\pmod{p}$.',
          },
          {
            math: 'H_{p-1} = pA \\equiv 0 \\pmod{p^2} \\implies p^2 \\mid \\operatorname{num}(H_{p-1})',
            reason: 'Writing $H_{p-1}$ in lowest terms has denominator coprime to $p$, so $p^2$ divides its numerator.',
            highlight: true,
          },
        ],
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
        whyMove:
          'We want to multiply all entries modulo $p$, so strip out the unique index giving $0 \\pmod{p}$ first; otherwise multiplying all $p$ terms collapses both sides to $0$.',
        lines: [
          {
            math: '\\text{Assume } \\{a_1 b_1, \\dots, a_p b_p\\} \\text{ is a CRS mod } p \\implies \\exists!\\, i_0:\\; p \\mid a_{i_0} b_{i_0}',
            reason: 'By Def 4.4(1), a CRS modulo $p$ contains a unique entry congruent to $0 \\pmod{p}$.',
          },
          {
            math: 'a_{i_a} = p,\\; b_{i_b} = p \\implies p \\mid a_{i_a} b_{i_a} \\;\\land\\; p \\mid a_{i_b} b_{i_b} \\implies i_a = i_b =: i_0',
            reason: 'If $p$ sat at two distinct indices, two products would be divisible by $p$; thus $a_{i_0} = b_{i_0} = p$.',
            highlight: true,
          },
        ],
        math: ['\\{a_1 b_1, \\dots, a_p b_p\\} \\text{ CRS} \\implies \\exists!\\, i_0:\\; p \\mid a_{i_0} b_{i_0} \\implies a_{i_0} = b_{i_0} = p'],
        note: 'Because $p$ is prime and appears once in $(a_i)$ and once in $(b_i)$, placing the two copies of $p$ at different indices would produce two multiples of $p$ in the alleged CRS, which is impossible.',
        tag: 'zero',
        chips: [{ text: '$a_{i_0} = b_{i_0} = p$', tone: 'blue', tag: 'zero' }],
      },
      {
        label: '2. Compute the Nonzero Product via Wilson’s Theorem',
        whyMove:
          'Once index $i_0$ is removed, both remaining lists are permutations of $\\{1, \\dots, p - 1\\}$, so multiplying their products evaluates directly by Wilson’s Theorem (Lem 4.10).',
        lines: [
          {
            math: '\\{a_i : i \\ne i_0\\} = \\{b_i : i \\ne i_0\\} = \\{1, 2, \\dots, p - 1\\}',
            reason: 'Deleting $a_{i_0} = b_{i_0} = p$ leaves all $p - 1$ nonzero residues in each permutation (and for $i \\neq i_0$, $p \\nmid a_i, b_i$ forces $p \\nmid a_i b_i$ by Lem 2.6).',
          },
          {
            math: '\\begin{aligned} \\prod_{i \\ne i_0} (a_i b_i) &= \\left(\\prod_{i \\ne i_0} a_i\\right)\\left(\\prod_{i \\ne i_0} b_i\\right) \\\\ &= \\bigl((p - 1)!\\bigr)^2 \\equiv (-1)^2 = 1 \\pmod{p} \\end{aligned}',
            reason: 'Apply Wilson’s Theorem $(p - 1)! \\equiv -1 \\pmod{p}$ (Lem 4.10) to each factor.',
            highlight: true,
          },
        ],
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
        lines: [
          {
            math: '\\{a_i b_i : i \\ne i_0\\} \\text{ is an RRS mod } p \\implies \\prod_{i \\ne i_0} (a_i b_i) \\equiv (p - 1)! \\equiv -1 \\pmod{p}',
            reason: 'Removing the $0$ class from a CRS leaves all $p - 1$ nonzero classes, whose product is $-1 \\pmod{p}$ (Lem 4.10).',
          },
          {
            math: '1 \\equiv -1 \\pmod{p} \\implies p \\mid 2 \\quad (\\text{contradiction, since } p \\ge 3 \\text{ is odd})',
            reason: 'Comparing $+1$ and $-1$ modulo an odd prime $p$ yields an impossibility.',
            highlight: true,
          },
        ],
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
        whyMove:
          'Give each offset $n + i$ its own distinct prime square $p_i^2$ so the divisibilities $p_i^2 \\mid (n + i)$ have pairwise coprime moduli and can be solved simultaneously by CRT.',
        lines: [
          {
            math: '\\text{Choose } k \\text{ distinct primes } p_1, \\dots, p_k \\implies \\gcd(p_i^2, p_j^2) = 1 \\; (i \\ne j)',
            reason: 'Infinitude of primes (Thm 2.9) supplies $k$ distinct primes with pairwise coprime squares.',
          },
          {
            math: 'n \\equiv -i \\pmod{p_i^2} \\quad (1 \\le i \\le k) \\xrightarrow{\\text{Thm 4.7}} \\exists\\, n \\in \\mathbb{Z}_{>0}',
            reason: 'CRT yields a unique residue class modulo $\\prod p_i^2$, from which we pick a positive representative $n$.',
          },
          {
            math: 'n \\equiv -i \\pmod{p_i^2} \\iff p_i^2 \\mid (n + i) \\implies n + 1, \\dots, n + k \\text{ are all non-squarefree}',
            reason: 'Each consecutive integer carries a prime square divisor, so none is squarefree.',
            highlight: true,
          },
        ],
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
        whyMove:
          'Merge the two smallest prime-square moduli ($4$ and $9$) first by spotting $7$ directly, cutting the remaining CRT work down to one linear congruence modulo $25$.',
        lines: [
          {
            math: '\\begin{aligned} &4 \\mid (n + 1),\\; 9 \\mid (n + 2),\\; 25 \\mid (n + 3) \\\\ \\iff\\; &n \\equiv 3 \\pmod{4},\\; n \\equiv 7 \\pmod{9},\\; n \\equiv 22 \\pmod{25} \\end{aligned}',
            reason: 'Translate each divisibility $p_i^2 \\mid (n + i)$ into its least nonnegative residue for $n$.',
          },
          {
            math: '\\begin{aligned} 7 \\equiv 3 \\pmod{4},\\; 7 \\equiv 7 \\pmod{9} \\implies n \\equiv 7 \\pmod{36} \\iff n = 7 + 36t \\end{aligned}',
            reason: 'Because $\\gcd(4, 9) = 1$, Thm 4.7 makes $n = 7$ the unique solution modulo $4 \\cdot 9 = 36$.',
            highlight: true,
          },
        ],
        math: ['n \\equiv 3 \\pmod{4},\\; n \\equiv 7 \\pmod{9} \\implies n \\equiv 7 \\pmod{36}'],
        note: 'The triple requires $n \\equiv -1 \\equiv 3 \\pmod{4}$, $n \\equiv -2 \\equiv 7 \\pmod{9}$, and $n \\equiv -3 \\equiv 22 \\pmod{25}$. Checking $7$ directly satisfies both mod $4$ and mod $9$, merging them into $n = 7 + 36t$.',
        tag: 'mod36',
        chips: [{ text: '$n = 7 + 36t$', tone: 'violet', tag: 'mod36' }],
      },
      {
        label: '3. Solve Modulo 25 and Read Off the Triple',
        lines: [
          {
            math: '7 + 36t \\equiv 22 \\pmod{25} \\iff 11t \\equiv 15 \\pmod{25}',
            reason: 'Subtract $7$ and reduce $36 \\equiv 11 \\pmod{25}$.',
          },
          {
            math: '\\begin{aligned} 9 \\cdot 11 = 99 \\equiv -1 \\pmod{25} &\\implies -t \\equiv 9 \\cdot 15 = 135 \\equiv 10 \\pmod{25} \\\\ &\\implies t \\equiv 15 \\pmod{25} \\end{aligned}',
            reason: 'Multiply by $9$ ($\\gcd(9, 25) = 1$, Thm 4.3) to isolate $t$ modulo $25$.',
          },
          {
            math: 'n = 7 + 36 \\cdot 15 = 547 \\in [1, 900] \\implies (548, 549, 550) = (4 \\cdot 137,\\; 9 \\cdot 61,\\; 25 \\cdot 22)',
            reason: 'Since $547 < 4 \\cdot 9 \\cdot 25 = 900$, $n = 547$ is the smallest positive solution.',
            highlight: true,
          },
        ],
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
        whyMove:
          'We need a difference of two numbers whose decimal digits are only $0$ and $1$: two repunits $R_j > R_i$ have that exact difference, so list $n + 1$ of them to force a collision modulo $n$.',
        lines: [
          {
            math: 'R_k := \\sum_{t=0}^{k-1} 10^t = \\underbrace{11\\dots 1}_{k \\text{ ones}} \\qquad (k = 1, 2, \\dots, n + 1)',
            reason: 'Define $n + 1$ strictly increasing repunits as candidate pigeons.',
          },
          {
            math: '|\\{R_1, \\dots, R_{n+1}\\}| = n + 1 > n = |\\mathbb{Z}/n\\mathbb{Z}| \\implies \\exists\\, 1 \\le i < j \\le n + 1:\\; R_j \\equiv R_i \\pmod{n}',
            reason: 'By the Pigeonhole Principle, two repunits fall into the same residue class modulo $n$.',
            highlight: true,
          },
        ],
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
        lines: [
          {
            math: '\\begin{aligned} R_j - R_i &= \\sum_{t=i}^{j-1} 10^t = 10^i \\sum_{t=0}^{j-i-1} 10^t = R_{j-i} \\cdot 10^i \\\\ &= \\underbrace{11\\dots 1}_{j-i \\text{ ones}}\\underbrace{00\\dots 0}_{i \\text{ zeros}} \\end{aligned}',
            reason: 'The trailing $i$ ones cancel cleanly, leaving $j - i \\ge 1$ ones followed by $i$ zeros.',
          },
          {
            math: 'R_j \\equiv R_i \\pmod{n} \\implies n \\mid (R_j - R_i) = R_{j-i} \\cdot 10^i > 0',
            reason: 'This exhibits a positive $0$–$1$ decimal multiple of $n$ for every $n \\ge 1$.',
            highlight: true,
          },
        ],
        math: ['R_j - R_i = \\underbrace{11\\dots 1}_{j-i \\text{ ones}}\\underbrace{00\\dots 0}_{i \\text{ zeros}} = R_{j-i} \\cdot 10^i \\equiv 0 \\pmod{n}'],
        note: 'Since $j > i$, the difference $R_j - R_i = R_{j-i} \\cdot 10^i$ is a positive multiple of $n$ whose decimal representation uses only the digits $1$ and $0$, proving the first statement for every $n \\ge 1$.',
        tag: 'diff',
        chips: [{ text: '$R_{j-i} \\cdot 10^i \\equiv 0 \\pmod{n}$', tone: 'green', tag: 'diff' }],
      },
      {
        label: '3. Cancel 10ⁱ When gcd(n, 10) = 1',
        whyMove:
          'To strip the trailing zeros $10^i$ safely without altering $n$, use coprimality $\\gcd(n, 10) = 1$ to cancel $10^i$ via Euclid’s Lemma / Thm 4.3.',
        lines: [
          {
            math: '\\gcd(n, 10) = 1 \\implies \\gcd(10^i, n) = 1',
            reason: 'Iterated Lem 1.16(a) keeps every power $10^i$ coprime to $n$.',
          },
          {
            math: 'm = j - i \\in \\{1, 2, \\dots, n\\}:\\qquad n \\mid R_m \\cdot 10^i \\xrightarrow{\\text{Thm 4.3}} n \\mid R_m',
            reason: 'Canceling $10^i$ leaves $n \\mid R_m$, and $1 \\le i < j \\le n + 1$ guarantees $1 \\le m \\le n$.',
            highlight: true,
          },
        ],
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
            whyMove:
              "Rewrite $R_m = (10^m - 1)/9$ so $n \\mid R_m$ becomes $9n \\mid (10^m - 1)$, which Euler’s Theorem solves explicitly once we check $\\gcd(9n, 10) = 1$.",
            lines: [
              {
                math: "\\gcd(n, 10) = 1 \\;\\land\\; \\gcd(9, 10) = 1 \\implies \\gcd(9n, 10) = 1",
                reason: "By Lem 1.16(a), $10$ is invertible modulo $9n$."
              },
              {
                math: "10^{\\varphi(9n)} \\equiv 1 \\pmod{9n} \\implies 9n \\mid (10^{\\varphi(9n)} - 1) \\implies n \\mid \\frac{10^{\\varphi(9n)} - 1}{9} = R_{\\varphi(9n)}",
                reason: "Euler’s Theorem (proved later in Ch. 5) exhibits the concrete repunit $R_{\\varphi(9n)}$ divisible by $n$.",
                highlight: true
              }
            ],
            math: [
              "\\gcd(n, 10) = 1 \\implies \\gcd(9n, 10) = 1 \\implies 10^{\\varphi(9n)} \\equiv 1 \\pmod{9n} \\implies n \\mid \\frac{10^{\\varphi(9n)} - 1}{9} = R_{\\varphi(9n)}"
            ],
            note: "Because $10$ is coprime to $9$ and to $n$, Euler’s Theorem (proved later in Ch. 5) gives $9n \\mid (10^{\\varphi(9n)} - 1)$. Dividing both sides by $9$ exhibits the concrete repunit $R_{\\varphi(9n)}$ divisible by $n$.",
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
            lines: [
              {
                math: "n = 2^a 5^b n' \\quad (a, b \\ge 0,\\; \\gcd(n', 10) = 1)",
                reason: "Factor out all powers of $2$ and $5$ so Step 1 applies to $n'$."
              },
              {
                math: "2^a 5^b \\mid 10^{\\max(a, b)} \\;\\land\\; n' \\mid R_{\\varphi(9n')} \\implies n \\mid 10^{\\max(a, b)} R_{\\varphi(9n')}",
                reason: "Multiplying the two divisibilities (Thm 1.5(c)) appends $\\max(a, b)$ trailing zeros to yield a $0$–$1$ multiple of $n$.",
                highlight: true
              }
            ],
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
            lines: [
              {
                math: "\\text{Euler length: } \\varphi(9n) \\le 6n \\quad (n = 7 \\implies \\varphi(63) = 36 > 7) \\quad \\text{vs.} \\quad \\text{Pigeonhole: } m \\le n",
                reason: "Euler’s formula is constructive, whereas Pigeonhole is required to guarantee the sharper bound $m \\le n$.",
                highlight: true
              }
            ],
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
        whyMove:
          'Always compute $d = \\gcd(a, m)$ first: dividing $a, b,$ and $m$ by $d = 4$ confirms solvability, predicts the exact solution count ($4$), and shrinks the modulus to $7$.',
        lines: [
          {
            math: 'd = \\gcd(12, 28) = 4, \\qquad 4 \\mid 20 \\implies 4 \\text{ incongruent solutions modulo } 28',
            reason: 'Check the solvability criterion and solution count via Thm 4.5.',
          },
          {
            math: '12x \\equiv 20 \\pmod{28} \\iff 3x \\equiv 5 \\pmod{7}',
            reason: 'Divide coefficient, right-hand side, and modulus by $4$ (Thm 4.3).',
          },
          {
            math: '3 \\cdot 5 = 15 \\equiv 1 \\pmod{7} \\implies x \\equiv 5 \\cdot 5 = 25 \\equiv 4 \\pmod{7}',
            reason: 'Multiply by $3^{-1} \\equiv 5 \\pmod{7}$ to isolate the base residue $x_0 = 4$.',
            highlight: true,
          },
        ],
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
        lines: [
          {
            math: 'x \\equiv 4 + 7k \\pmod{28} \\quad (k = 0, 1, 2, 3)',
            reason: 'Add multiples of $m/d = 28/4 = 7$ per Thm 4.5 to generate all $d = 4$ lifts.',
          },
          {
            math: 'x \\equiv 4,\\; 11,\\; 18,\\; 25 \\pmod{28}',
            reason: 'List all four incongruent classes modulo $28$ (check $12 \\cdot 4 = 48 \\equiv 20 \\pmod{28}$).',
            highlight: true,
          },
        ],
        math: ['x \\equiv 4 + 7k \\pmod{28} \\; (k = 0, 1, 2, 3) \\implies x \\equiv 4, 11, 18, 25 \\pmod{28}'],
        note: 'Each shift by $m/d = 7$ preserves $3x \\equiv 5 \\pmod{7}$, so the unique class $x \\equiv 4 \\pmod{7}$ lifts to the four incongruent classes $4, 11, 18, 25$ modulo $28$.',
        tag: 'lifta',
        chips: [{ text: '$x \\equiv 4, 11, 18, 25 \\pmod{28}$', tone: 'green', tag: 'lifta' }],
      },
      {
        label: '3. Part (b): Cancel 2 and Invert 17 (mod 89)',
        whyMove:
          'Cancel the common factor $2$ between $34$ and $18$ before running Extended Euclid; because $\\gcd(2, 89) = 1$, the modulus $89$ stays unchanged while the arithmetic gets smaller.',
        lines: [
          {
            math: '\\gcd(2, 89) = 1 \\implies \\bigl(34x \\equiv 18 \\pmod{89} \\iff 17x \\equiv 9 \\pmod{89}\\bigr)',
            reason: 'Cancel $2$ at no cost to the modulus using Thm 4.3.',
          },
          {
            math: '89 = 5 \\cdot 17 + 4, \\qquad 17 = 4 \\cdot 4 + 1',
            reason: 'Run the Euclidean Algorithm (Thm 1.10) to verify $\\gcd(17, 89) = 1$.',
          },
          {
            math: '1 = 17 - 4(89 - 5 \\cdot 17) = 21 \\cdot 17 - 4 \\cdot 89 \\implies 17^{-1} \\equiv 21 \\pmod{89}',
            reason: 'Back-substitute to obtain Bézout’s coefficient $21$ as $17^{-1} \\pmod{89}$ (Thm 1.7).',
            highlight: true,
          },
        ],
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
        lines: [
          {
            math: 'x \\equiv 9 \\cdot 21 = 189 = 2 \\cdot 89 + 11 \\equiv 11 \\pmod{89}',
            reason: 'Multiply $17x \\equiv 9 \\pmod{89}$ by $17^{-1} \\equiv 21$ and reduce modulo $89$.',
          },
          {
            math: '34 \\cdot 11 = 374 = 4 \\cdot 89 + 18 \\equiv 18 \\pmod{89} \\implies x = 11',
            reason: 'Verify in the original congruence; $11 \\in [1, 88]$ is the least positive solution.',
            highlight: true,
          },
        ],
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
        whyMove:
          'Before building three CRT idempotents, check if a simple affine expression like $2x$ takes the same constant residue across all moduli; here doubling hits $-1$ everywhere.',
        lines: [
          {
            math: 'x \\equiv 3 \\pmod{7},\\quad x \\equiv 4 \\pmod{9},\\quad x \\equiv 5 \\pmod{11}',
            reason: 'Write the three given remainder conditions.',
          },
          {
            math: '2x \\equiv 6 \\equiv -1 \\pmod{7},\\quad 2x \\equiv 8 \\equiv -1 \\pmod{9},\\quad 2x \\equiv 10 \\equiv -1 \\pmod{11}',
            reason: 'Doubling each congruence exposes the shared residue $-1$ across all three moduli.',
          },
          {
            math: '7, 9, 11 \\text{ pairwise coprime} \\implies 2x \\equiv -1 \\equiv 692 \\pmod{693} \\qquad (7 \\cdot 9 \\cdot 11 = 693)',
            reason: 'Merge all three congruences at once into a single congruence modulo $693$ via Thm 4.7.',
            highlight: true,
          },
        ],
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
        lines: [
          {
            math: '\\gcd(2, 693) = 1 \\implies \\bigl(2x \\equiv 692 \\pmod{693} \\iff x \\equiv 346 \\pmod{693}\\bigr)',
            reason: 'Because $693$ is odd, Thm 4.3 divides by $2$ without altering the modulus.',
          },
          {
            math: '346 = 49 \\cdot 7 + 3 = 38 \\cdot 9 + 4 = 31 \\cdot 11 + 5 \\implies x = 346',
            reason: 'Verify all three remainders; $346 \\in [1, 692]$ is the smallest positive solution.',
            highlight: true,
          },
        ],
        math: ['\\gcd(2, 693) = 1 \\implies x \\equiv \\frac{692}{2} = 346 \\pmod{693}'],
        note: 'Since $693$ is odd, $\\gcd(2, 693) = 1$, so Theorem 4.3 permits dividing $2x \\equiv 692 \\pmod{693}$ by $2$ without changing the modulus, giving the smallest positive solution $x = 346$.',
        tag: 'xval',
        chips: [{ text: '$x = 346$', tone: 'green', tag: 'xval' }],
      },
      {
        label: '3. Evaluate x² + x (mod 693) via Modular Fractions',
        whyMove:
          'Since $2x \\equiv -1 \\pmod{693}$, treating $x \\equiv -1/2 \\pmod{693}$ as a modular fraction (Def 4.11, Lem 4.12) shrinks $x^2 + x$ to $-1/4$ and leaves a single division by $4$.',
        lines: [
          {
            math: '\\gcd(2, 693) = 1 \\implies x \\equiv -\\frac{1}{2} \\pmod{693}',
            reason: 'Express $2x \\equiv -1 \\pmod{693}$ as a valid modular fraction by Def 4.11.',
          },
          {
            math: 'x^2 + x \\equiv \\left(-\\frac{1}{2}\\right)^2 - \\frac{1}{2} = \\frac{1}{4} - \\frac{1}{2} = -\\frac{1}{4} \\pmod{693}',
            reason: 'Use fraction arithmetic in $\\mathbb{Z}_{(693)}$ (Lem 4.12(2)); $\\gcd(4, 693) = 1$ keeps $-1/4$ valid.',
          },
          {
            math: '4(x^2 + x) \\equiv -1 \\equiv 692 \\pmod{693} \\implies x^2 + x \\equiv \\frac{692}{4} = 173 \\pmod{693}',
            reason: 'Adjust $-1$ by $+693$ to make it divisible by $4$ (since $\\gcd(4, 693) = 1$, Def 4.11), yielding remainder $173$.',
            highlight: true,
          },
        ],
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
        whyMove:
          'Recognize $r \\mapsto 2r + 5$ as an affine map with $\\gcd(2, m) = 1$; by Lem 4.9 it merely permutes the CRS modulo $m$, collapsing the sum to $\\sum_{k=0}^{m-1} k$.',
        lines: [
          {
            math: 'm \\text{ odd} \\implies \\gcd(2, m) = 1 \\implies \\{2r_1 + 5, \\dots, 2r_m + 5\\} \\text{ is a CRS mod } m',
            reason: 'Scaling by $2$ and shifting by $5$ preserve a CRS by Lem 4.9(1)–(2).',
          },
          {
            math: '\\sum_{i=1}^{m} (2r_i + 5) \\equiv \\sum_{k=0}^{m-1} k = m \\cdot \\frac{m - 1}{2} \\equiv 0 \\pmod{m}',
            reason: 'Because $m$ is odd, $(m - 1)/2$ is an integer, so the closed form is a multiple of $m$.',
            highlight: true,
          },
        ],
        math: ['\\gcd(2, m) = 1 \\implies \\sum_{i=1}^{m} (2r_i + 5) \\equiv \\sum_{k=0}^{m-1} k = \\frac{m(m - 1)}{2} \\equiv 0 \\pmod{m}'],
        note: 'Because $m$ is odd, $\\gcd(2, m) = 1$, so Lemma 4.9(1)–(2) shows that $\\{2r_1 + 5, \\dots, 2r_m + 5\\}$ is also a CRS modulo $m$. Its sum is $\\frac{m(m - 1)}{2}$, which is a multiple of $m$ since $(m - 1)/2 \\in \\mathbb{Z}$.',
        tag: 'linear',
        chips: [{ text: '$\\{2r_i + 5\\} \\text{ is a CRS}$', tone: 'blue', tag: 'linear' }],
      },
      {
        label: '2. Second Congruence: Replace by the Canonical CRS',
        whyMove:
          'Since squaring is well-defined on residue classes (Thm 4.2(2)), swap the unknown CRS $\\{r_i\\}$ for $\\{0, 1, \\dots, m - 1\\}$ so we can apply the closed-form sum of squares.',
        lines: [
          {
            math: '\\{r_1 \\bmod m, \\dots, r_m \\bmod m\\} = \\{0, 1, \\dots, m - 1\\} \\implies \\sum_{i=1}^{m} r_i^2 \\equiv \\sum_{k=0}^{m-1} k^2 \\pmod{m}',
            reason: 'Replacing each $r_i$ by its least nonnegative residue preserves squares modulo $m$ (Thm 4.2(2)).',
          },
          {
            math: '\\sum_{k=0}^{m-1} k^2 = \\frac{(m - 1)m(2m - 1)}{6}',
            reason: 'Evaluate the canonical sum of squares explicitly to expose the factor $m$ and denominator $6$.',
            highlight: true,
          },
        ],
        math: ['\\sum_{i=1}^{m} r_i^2 \\equiv \\sum_{k=0}^{m-1} k^2 = \\frac{(m - 1)m(2m - 1)}{6} \\pmod{m}'],
        note: 'By Theorem 4.2(2), squaring depends only on the residue class modulo $m$, so the sum of squares over any CRS is congruent modulo $m$ to $\\sum_{k=0}^{m-1} k^2 = \\frac{(m - 1)m(2m - 1)}{6}$.',
        isKeyManipulation: true,
        tag: 'squares',
        chips: [{ text: '$\\frac{(m-1)m(2m-1)}{6}$', tone: 'gold', tag: 'squares' }],
      },
      {
        label: '3. Cancel 6 Using gcd(6, m) = 1',
        lines: [
          {
            math: '\\gcd(2, m) = \\gcd(3, m) = 1 \\implies \\gcd(6, m) = 1',
            reason: 'Combine the two coprimality hypotheses via Lem 1.16(a).',
          },
          {
            math: '6 \\mid (m - 1)m(2m - 1) \\;\\land\\; \\gcd(6, m) = 1 \\implies 6 \\mid (m - 1)(2m - 1)',
            reason: 'Because $\\sum_{k=0}^{m-1} k^2 \\in \\mathbb{Z}$ gives $6 \\mid (m - 1)m(2m - 1)$, Euclid’s Lemma (Thm 1.8(d)) forces $6$ to divide the complementary factor.',
          },
          {
            math: '\\sum_{i=1}^{m} r_i^2 \\equiv m \\cdot \\frac{(m - 1)(2m - 1)}{6} \\equiv 0 \\pmod{m}',
            reason: 'Because $(m - 1)(2m - 1)/6 \\in \\mathbb{Z}$, the whole sum is a multiple of $m$.',
            highlight: true,
          },
        ],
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
        whyMove:
          'Reduce modulo $7$ to eliminate the $7y^2$ term completely, turning a two-variable Diophantine equation into a single-variable square check modulo $7$.',
        lines: [
          {
            math: 'x^2 - 7y^2 = 5 \\implies x^2 \\equiv 5 \\pmod{7}',
            reason: 'Projecting modulo $7$ (Thm 4.2(2)) eliminates $7y^2$.',
          },
          {
            math: '0^2 = 0,\\quad (\\pm 1)^2 = 1,\\quad (\\pm 2)^2 = 4,\\quad (\\pm 3)^2 = 9 \\equiv 2 \\pmod{7}',
            reason: 'Square the least-absolute CRS $\\{0, \\pm 1, \\pm 2, \\pm 3\\}$ (Def 4.4) to list every square modulo $7$.',
          },
          {
            math: 'x^2 \\bmod 7 \\in \\{0, 1, 2, 4\\} \\not\\ni 5 \\implies \\text{no integer solution } (x, y)',
            reason: 'Because $5$ never appears as a square modulo $7$, $x^2 - 7y^2 = 5$ has no integer solutions.',
            highlight: true,
          },
        ],
        math: ['x^2 - 7y^2 = 5 \\implies x^2 \\equiv 5 \\pmod{7}, \\qquad \\{r^2 \\bmod 7 : r \\in \\{0, \\pm 1, \\pm 2, \\pm 3\\}\\} = \\{0, 1, 2, 4\\}'],
        note: 'Reducing modulo $7$ drops the $7y^2$ term and leaves $x^2 \\equiv 5 \\pmod{7}$. Testing the symmetric CRS $\\{0, \\pm 1, \\pm 2, \\pm 3\\}$ shows squares modulo $7$ lie in $\\{0, 1, 2, 4\\}$, excluding $5$.',
        tag: 'mod7',
        chips: [{ text: '$x^2 \\bmod 7 \\in \\{0, 1, 2, 4\\}$', tone: 'blue', tag: 'mod7' }],
      },
      {
        label: '2. Part 2: Restrict Cubes Modulo 9',
        whyMove:
          'Mod $3$ gives no obstruction because $u^3 \\equiv u \\pmod{3}$ hits all classes, so step up to $3^2 = 9$ where cubing collapses all $9$ residues into just $\\{-1, 0, 1\\}$.',
        lines: [
          {
            math: 'u = 3q + r \\quad (q \\in \\mathbb{Z},\\; r \\in \\{-1, 0, 1\\})',
            reason: 'Write any integer by Division Algorithm with centered remainder $r \\in \\{-1, 0, 1\\}$.',
          },
          {
            math: 'u^3 = 27q^3 + 27q^2 r + 9qr^2 + r^3 \\equiv r^3 \\pmod{9}',
            reason: 'Every term containing $q$ carries a factor of $9$ and drops out modulo $9$.',
          },
          {
            math: 'r \\in \\{-1, 0, 1\\} \\implies u^3 \\bmod 9 \\in \\{0, 1, 8\\} \\quad (\\text{i.e., } u^3 \\equiv -1, 0, \\text{ or } 1 \\pmod{9})',
            reason: 'All integer cubes are confined to just three residue classes modulo $9$.',
            highlight: true,
          },
        ],
        math: ['u = 3q + r \\; (r \\in \\{-1, 0, 1\\}) \\implies u^3 = 27q^3 + 27q^2 r + 9qr^2 + r^3 \\equiv r^3 \\pmod{9}, \\qquad r^3 \\in \\{-1, 0, 1\\}'],
        note: 'Writing any integer as $u = 3q + r$ with $r \\in \\{-1, 0, 1\\}$ makes every cross-term in $(3q + r)^3$ divisible by $9$, so every integer cube is congruent to $-1, 0,$ or $1$ modulo $9$.',
        isKeyManipulation: true,
        tag: 'mod9',
        chips: [{ text: '$u^3 \\bmod 9 \\in \\{-1, 0, 1\\}$', tone: 'gold', tag: 'mod9' }],
      },
      {
        label: '3. Compare Sums of Three Cubes Against 2021 (mod 9)',
        lines: [
          {
            math: 'x^3, y^3, z^3 \\equiv \\pm 1 \\text{ or } 0 \\pmod{9} \\implies (x^3 + y^3 + z^3) \\bmod 9 \\in \\{0, 1, 2, 3, 6, 7, 8\\}',
            reason: 'Adding three numbers from $\\{-1, 0, 1\\}$ lands in $[-3, 3]$, missing $4$ and $5 \\pmod{9}$.',
          },
          {
            math: '2021 \\equiv 2 + 0 + 2 + 1 = 5 \\pmod{9} \\implies \\text{no integer solution } (x, y, z)',
            reason: 'By the digit-sum rule (Thm 3.8(a)), $2021$ falls in the forbidden residue class $5 \\pmod{9}$.',
            highlight: true,
          },
        ],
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
        whyMove:
          'Split modulo $100$ into the coprime prime powers $4$ and $25$ via Thm 4.7; modulo $4$ is fast because both odd bases $3$ and $7$ sit at $-1 \\pmod{4}$.',
        lines: [
          {
            math: '100 = 4 \\cdot 25, \\qquad \\gcd(4, 25) = 1',
            reason: 'Factor $100$ into pairwise coprime moduli so CRT applies.',
          },
          {
            math: '3 \\equiv 7 \\equiv -1 \\pmod{4} \\implies 3^{2026} + 7^{2026} \\equiv (-1)^{2026} + (-1)^{2026} = 2 \\pmod{4}',
            reason: 'Because the exponent $2026$ is even, each $(-1)^{2026}$ evaluates to $+1$ (Thm 4.2(2)), summing to $2$.',
            highlight: true,
          },
        ],
        math: ['3 \\equiv -1,\\; 7 \\equiv -1 \\pmod{4} \\implies 3^{2026} + 7^{2026} \\equiv (-1)^{2026} + (-1)^{2026} = 2 \\pmod{4}'],
        note: 'Since both $3$ and $7$ are congruent to $-1 \\pmod{4}$ and the exponent $2026$ is even, both powers reduce to $+1 \\pmod{4}$, giving $3^{2026} + 7^{2026} \\equiv 2 \\pmod{4}$.',
        tag: 'mod4',
        chips: [{ text: '$\\equiv 2 \\pmod{4}$', tone: 'blue', tag: 'mod4' }],
      },
      {
        label: '2. Find Powers Congruent to -1 Modulo 25',
        whyMove:
          'Without invoking Euler’s Theorem, compute tiny powers of $3$ and $7$ modulo $25$ until hitting $\\pm 1$ so the large exponent $2026$ collapses by quotient-remainder division.',
        lines: [
          {
            math: '3^3 = 27 \\equiv 2 \\implies 3^9 \\equiv 2^3 = 8 \\implies 3^{10} \\equiv 3 \\cdot 8 = 24 \\equiv -1 \\pmod{25}',
            reason: 'Reach $3^{10} \\equiv -1 \\pmod{25}$ in three tiny steps.',
          },
          {
            math: '3^{2026} = (3^{10})^{202} \\cdot (3^3)^2 \\equiv (-1)^{202} \\cdot 2^2 = 4 \\pmod{25}',
            reason: 'Divide $2026 = 10 \\cdot 202 + 6$ and note $202$ is even.',
          },
          {
            math: '7^2 = 49 \\equiv -1 \\pmod{25} \\implies 7^{2026} = (7^2)^{1013} \\equiv (-1)^{1013} = -1 \\pmod{25}',
            reason: 'Divide $2026 = 2 \\cdot 1013$; the odd exponent $1013$ preserves the minus sign.',
          },
          {
            math: '3^{2026} + 7^{2026} \\equiv 4 + (-1) = 3 \\pmod{25}',
            reason: 'Combine the two reduced powers modulo $25$.',
            highlight: true,
          },
        ],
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
        lines: [
          {
            math: 'x \\equiv 3 \\pmod{25} \\implies x \\bmod 100 \\in \\{3,\\; 28,\\; 53,\\; 78\\}',
            reason: 'List the four lifts $3 + 25t$ ($t = 0, 1, 2, 3$) inside $[0, 99]$.',
          },
          {
            math: '(3, 28, 53, 78) \\equiv (3, 0, 1, 2) \\pmod{4} \\implies 3^{2026} + 7^{2026} \\equiv 78 \\pmod{100}',
            reason: 'Only $78$ satisfies $x \\equiv 2 \\pmod{4}$, so by Thm 4.7 the last two digits are $78$.',
            highlight: true,
          },
        ],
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
        whyMove:
          'Find the multiplicative period of $2$ modulo $7$ first: since $2^3 \\equiv 1 \\pmod{7}$, the exponent $100$ reduces modulo the period $3$ rather than modulo $7$.',
        lines: [
          {
            math: '2^3 = 8 \\equiv 1 \\pmod{7}, \\qquad 100 = 3 \\cdot 33 + 1',
            reason: 'Spot $2^3 \\equiv 1 \\pmod{7}$ and divide the exponent $100$ by the period $3$.',
          },
          {
            math: '2^{100} = (2^3)^{33} \\cdot 2^1 \\equiv 1^{33} \\cdot 2 = 2 \\pmod{7}',
            reason: 'Replace $2^3$ by $1$ via Thm 4.2(2), leaving remainder $2$.',
            highlight: true,
          },
        ],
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
        whyMove:
          'Compute $d = \\gcd(4, 14) = 2$ first so we divide the modulus $14$ by $2$ while solving and remember to lift the base solution back to $d = 2$ classes modulo $14$.',
        lines: [
          {
            math: 'd = \\gcd(4, 14) = 2 \\mid 6 \\implies \\bigl(4x \\equiv 6 \\pmod{14} \\iff 2x \\equiv 3 \\pmod{7}\\bigr)',
            reason: 'Divide $4, 6,$ and $14$ by $d = 2$ (Thm 4.3, Thm 4.5); expect $2$ solutions modulo $14$.',
          },
          {
            math: '2x \\equiv 3 \\equiv 10 \\pmod{7} \\iff x \\equiv 5 \\pmod{7}',
            reason: 'Adjust $3$ by $+7$ to make it even, then cancel $2$ since $\\gcd(2, 7) = 1$ (Thm 4.3).',
          },
          {
            math: 'x \\equiv 5 + 7k \\pmod{14} \\; (k = 0, 1) \\implies x \\equiv 5 \\text{ or } 12 \\pmod{14}',
            reason: 'Lift $x \\equiv 5 \\pmod{7}$ by $14/2 = 7$ to obtain both incongruent solutions modulo $14$.',
            highlight: true,
          },
        ],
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
        whyMove:
          'Practice both standard CRT moves on a small system: parametrize the larger modulus ($x = 5t + 4$), and also notice the shortcut $x \\equiv -1$ modulo both $3$ and $5$.',
        lines: [
          {
            math: 'x = 5t + 4 \\equiv 2t + 1 \\equiv 2 \\pmod{3} \\iff 2t \\equiv 4 \\pmod{3} \\iff t \\equiv 2 \\pmod{3}',
            reason: 'Substitute $x = 5t + 4$ into mod $3$, shift $1 \\equiv 4 \\pmod{3}$, and cancel $2$ using $\\gcd(2, 3) = 1$.',
          },
          {
            math: 'x \\equiv 5(2) + 4 = 14 \\pmod{15}',
            reason: 'Back-substituting $t \\equiv 2 \\pmod{3}$ yields the smallest positive solution $x = 14$.',
          },
          {
            math: 'x \\equiv -1 \\pmod{3},\\; x \\equiv -1 \\pmod{5} \\xrightarrow{\\text{Thm 4.7}} x \\equiv -1 \\equiv 14 \\pmod{15}',
            reason: 'Shortcut: spotting the common deficit $-1$ modulo both $3$ and $5$ recovers $x = 14$ immediately.',
            highlight: true,
          },
        ],
        math: [
          'x \\equiv 4 \\pmod{5} \\implies x = 5t + 4 \\equiv 2 \\pmod{3} \\implies 2t + 1 \\equiv 2 \\pmod{3}',
          '2t \\equiv 1 \\equiv 4 \\pmod{3} \\implies t \\equiv 2 \\pmod{3} \\implies x = 5(2) + 4 = 14',
          'x \\equiv -1 \\pmod{3} \\text{ and } x \\equiv -1 \\pmod{5} \\implies x \\equiv -1 \\equiv 14 \\pmod{15}',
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
