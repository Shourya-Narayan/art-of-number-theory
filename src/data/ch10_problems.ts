import type { ProofItemData } from './types';

/**
 * Chapter 10: Part 3: Tiered Practice Problems (18 items total)
 * - Level 1 (Core Drills): 5 items (l1.1–l1.5)
 * - Level 2 (Official ISI/CMI PYQs): 8 items (l2.1–l2.8, ALL isPyq: true)
 * - Level 3 (Olympiad & Challenge): 5 items (l3.1–l3.5)
 * Original PDF pages 382–395.
 */
export const CH10_PROBLEM_ITEMS: ProofItemData[] = [
  // =========================================================================
  // LEVEL 1: CORE DRILLS (5 items)
  // =========================================================================
  {
    id: 'l1.1',
    chapter: 10,
    badge: 'L1.1',
    title: 'Difference Divisibility & Congruence Squeeze',
    kind: 'L1',
    stage: 'L1',
    mode: 'algebraic',
    source: 'Chapter 10 · Level 1 Drill',
    priority: 'essential',
    page: 382,
    statement:
      'Let $P \\in \\mathbb{Z}[X]$ satisfy $P(2) = 5$ and $P(5) = 23$.\n(a) Prove that there is no integer $n$ such that $P(n) = 12$.\n(b) Determine all possible remainders of $P(11)$ upon division by $18$, and exhibit a polynomial realizing every possible remainder.',
    hint:
      'Apply $(a - b) \\mid (P(a) - P(b))$ from Theorem 10.4 at both $a = 2$ and $a = 5$. For (a), compare the divisors of $12 - 5$ and $12 - 23$ with $n - 2$ and $n - 5$; for (b), merge the congruences modulo $9$ and $6$ and construct witnesses.',
    keyIdea:
      'Given two evaluations $P(2) = 5$ and $P(5) = 23$ of an integer polynomial, start by applying $(a - b) \\mid (P(a) - P(b))$ to both anchor points.\n\nIn part (a), intersecting the divisor lists of $7$ and $11$ rules out $P(n) = 12$. In part (b), combining congruences modulo $9$ and $6$ pins down $P(11)$ modulo $\\operatorname{lcm}(9, 6) = 18$.',
    steps: [
      {
        label: '1. Apply Master Law to P(n) = 12',
        whyMove:
          'With no formula for $P \\in \\mathbb{Z}[X]$ except two anchor values $P(2) = 5$ and $P(5) = 23$, invoke the Master Polynomial Divisibility Law (Thm 10.4) at both anchors simultaneously to trap $n - 2$ and $n - 5$ inside small finite divisor lists.',
        lines: [
          {
            math: '(n - 2) \\mid (P(n) - P(2)) = 12 - 5 = 7 \\implies n - 2 \\in \\{-7, -1, 1, 7\\}',
            reason: 'Apply Theorem 10.4 at the anchor $b = 2$ and list all positive and negative integer divisors of $7$.',
          },
          {
            math: '(n - 5) \\mid (P(n) - P(5)) = 12 - 23 = -11 \\implies n - 5 \\in \\{-11, -1, 1, 11\\}',
            reason: 'Apply Theorem 10.4 at the second anchor $b = 5$ and list all signed divisors of $-11$.',
            highlight: true,
          },
        ],
        math: [
          '(n - 2) \\mid (P(n) - P(2)) = 7, \\qquad (n - 5) \\mid (P(n) - P(5)) = -11',
        ],
        note: 'Applying Theorem 10.4 to the pairs $(n, 2)$ and $(n, 5)$ forces $n - 2 \\in \\{\\pm 1, \\pm 7\\}$ and $n - 5 \\in \\{\\pm 1, \\pm 11\\}$ simultaneously for any integer solution $n$.',
        isKeyManipulation: true,
        tag: 'l1.1-div',
        chips: [{ text: '(n−2) | 7 and (n−5) | 11', tone: 'blue', tag: 'l1.1-div' }],
      },
      {
        label: '2. Intersect the Candidate Sets for n',
        whyMove:
          'Shift each divisor list back to $n$ and intersect the two finite sets: if no integer $n$ appears in both lists, $P(n) = 12$ is ruled out for every polynomial $P \\in \\mathbb{Z}[X]$ matching those two values.',
        lines: [
          {
            math: 'n \\in 2 + \\{-7, -1, 1, 7\\} = \\{-5, 1, 3, 9\\}',
            reason: 'Translate the divisors of $7$ by $+2$ to list all integer candidates permitted by $P(2) = 5$.',
          },
          {
            math: 'n \\in 5 + \\{-11, -1, 1, 11\\} = \\{-6, 4, 6, 16\\}',
            reason: 'Translate the divisors of $-11$ by $+5$ to list all integer candidates permitted by $P(5) = 23$.',
          },
          {
            math: '\\{-5, 1, 3, 9\\} \\cap \\{-6, 4, 6, 16\\} = \\emptyset \\implies \\nexists\\, n \\in \\mathbb{Z} \\text{ with } P(n) = 12',
            reason: 'Because the two candidate sets are disjoint, no integer $n$ can satisfy both divisibility constraints simultaneously.',
            highlight: true,
          },
        ],
        math: [
          'n \\in \\{-5, 1, 3, 9\\} \\cap \\{-6, 4, 6, 16\\} = \\emptyset \\quad (\\bot)',
        ],
        note: 'Adding $2$ to $\\{\\pm 1, \\pm 7\\}$ and $5$ to $\\{\\pm 1, \\pm 11\\}$ produces two completely disjoint finite sets, so no integer $n$ can satisfy $P(n) = 12$.',
        isKeyManipulation: true,
        tag: 'l1.1-empty',
        chips: [{ text: 'Empty intersection ⇒ impossible', tone: 'red', tag: 'l1.1-empty' }],
      },
      {
        label: '3. Congruence Squeeze for P(11) mod 18',
        whyMove:
          'Evaluating Theorem 10.4 at $a = 11$ against both anchors $2$ and $5$ produces congruences modulo $9$ and $6$; since those moduli share factor $3$, merge them modulo $\\operatorname{lcm}(9, 6) = 18$.',
        lines: [
          {
            math: '(11 - 2) = 9 \\mid (P(11) - 5) \\implies P(11) \\equiv 5 \\pmod{9}',
            reason: 'Apply Theorem 10.4 to the pair $(11, 2)$ to pin down $P(11)$ modulo $9$.',
          },
          {
            math: '(11 - 5) = 6 \\mid (P(11) - 23) \\implies P(11) \\equiv 23 \\equiv 5 \\pmod{6}',
            reason: 'Apply Theorem 10.4 to the pair $(11, 5)$ and reduce $23 \\equiv 5 \\pmod{6}$.',
          },
          {
            math: '9 \\mid (P(11) - 5) \\text{ and } 6 \\mid (P(11) - 5) \\implies \\operatorname{lcm}(9, 6) = 18 \\mid (P(11) - 5) \\implies P(11) \\equiv 5 \\pmod{18}',
            reason: 'Both $9$ and $6$ divide the same difference $P(11) - 5$, so their least common multiple $18$ divides it as well.',
            highlight: true,
          },
        ],
        math: [
          '(11 - 2) = 9 \\mid (P(11) - 5), \\qquad (11 - 5) = 6 \\mid (P(11) - 23)',
          'P(11) \\equiv 5 \\pmod{9}, \\quad P(11) \\equiv 23 \\equiv 5 \\pmod{6} \\implies P(11) \\equiv 5 \\pmod{\\operatorname{lcm}(9, 6) = 18}',
        ],
        note: 'Because $P(11) - 5$ is divisible by both $9$ and $6$, it is divisible by $\\operatorname{lcm}(9, 6) = 18$, leaving $5$ as the unique candidate remainder modulo $18$.',
        isKeyManipulation: true,
        tag: 'l1.1-mod18',
        chips: [{ text: 'P(11) ≡ 5 (mod 18)', tone: 'green', tag: 'l1.1-mod18' }],
      },
      {
        label: '4. Explicit Polynomial Witness',
        lines: [
          {
            math: 'P(X) := 6X - 7 \\in \\mathbb{Z}[X] \\implies P(2) = 5,\\qquad P(5) = 23',
            reason: 'Form the linear interpolant through $(2, 5)$ and $(5, 23)$, whose slope $(23 - 5)/(5 - 2) = 6$ is an integer.',
          },
          {
            math: 'P(11) = 6(11) - 7 = 59 = 3 \\cdot 18 + 5 \\equiv 5 \\pmod{18}',
            reason: 'Confirm directly that $P(X) = 6X - 7$ realizes the unique candidate remainder $5$ modulo $18$.',
            highlight: true,
          },
        ],
        math: [
          'P(X) = 6X - 7 \\implies P(2) = 5,\\; P(5) = 23,\\; P(11) = 59 = 3 \\cdot 18 + 5',
        ],
        note: 'The linear polynomial $P(X) = 6X - 7 \\in \\mathbb{Z}[X]$ satisfies $P(2) = 5$ and $P(5) = 23$ with $P(11) = 59 \\equiv 5 \\pmod{18}$, confirming that remainder $5$ is realized.',
        tag: 'l1.1-wit',
        chips: [{ text: 'Witness: P(X) = 6X − 7', tone: 'gold', tag: 'l1.1-wit' }],
      },
    ],
    takeaway:
      'With two known integer evaluations $P(a)$ and $P(b)$, intersecting divisor lists eliminates unreachable values, while taking $\\operatorname{lcm}(c - a, c - b)$ restricts $P(c)$ modulo the combined modulus.',
    pitfall:
      'First, do not list only positive divisors of $7$ and $-11$ in part (a), or you will miss valid negative candidates for $n - 2$ and $n - 5$.\n\nSecond, do not stop after proving $P(11) \\equiv 5 \\pmod{18}$ in part (b): exhibit a concrete witness polynomial such as $6X - 7$ to confirm the remainder is actually realized.',
    relations: [
      { kind: 'requires', target: '10/thm-10.4' },
    ],
  },
  {
    id: 'l1.2',
    chapter: 10,
    badge: 'L1.2',
    title: 'Prime vs. Composite Moduli in 𝔽ₚ[X]',
    kind: 'L1',
    stage: 'L1',
    mode: 'algebraic',
    source: 'Chapter 10 · Level 1 Drill',
    page: 382,
    statement:
      '(a) Find all solutions to $x^2 \\equiv 1 \\pmod{24}$ in $\\{0, 1, \\dots, 23\\}$ and explain why this does not contradict Lagrange’s Theorem (Thm 10.7).\n(b) Find the unique polynomial $R(X) \\in \\mathbb{F}_5[X]$ of degree $\\le 4$ such that $R(x) \\equiv x^5 - 2x^2 + 3 \\pmod{5}$ for all $x \\in \\mathbb{Z}$.',
    hint:
      'For (a), split modulo $24 = 8 \\cdot 3$ via CRT and count roots modulo $8$ and modulo $3$ separately. For (b), use Fermat’s Little Theorem ($x^5 \\equiv x \\pmod{5}$) to drop the degree of $X^5 - 2X^2 + 3$ to at most $4$.',
    keyIdea:
      'Composite moduli fail the domain hypothesis of Lagrange’s Theorem, so for (a) splitting modulo $24 = 8 \\cdot 3$ via CRT counts solutions across the prime-power factors; for (b), reducing modulo the prime $5$ lets us replace $X^5$ with $X$ via Fermat’s Little Theorem to reach the unique representative of degree at most $4$.',
    steps: [
      {
        label: '1. Split x² ≡ 1 (mod 24) via CRT',
        whyMove:
          'Factoring $24 = 8 \\cdot 3$ into coprime prime powers lets CRT decompose $x^2 \\equiv 1 \\pmod{24}$ into independent congruences modulo $8$ and modulo $3$, revealing how composite moduli multiply root counts.',
        lines: [
          {
            math: '24 = 8 \\cdot 3,\\; \\gcd(8, 3) = 1 \\xLeftrightarrow{\\text{Thm 4.7}} \\bigl(x^2 \\equiv 1 \\pmod{8} \\text{ and } x^2 \\equiv 1 \\pmod{3}\\bigr)',
            reason: 'Split the congruence modulo $24$ into two independent prime-power congruences by CRT (Thm 4.7).',
          },
          {
            math: 'x^2 \\equiv 1 \\pmod{8} \\iff x \\equiv 1, 3, 5, \\text{ or } 7 \\pmod{8} \\qquad (4 \\text{ roots})',
            reason: 'Every odd residue squares to $1 \\pmod{8}$, while even residues square to $0$ or $4 \\pmod{8}$.',
          },
          {
            math: 'x^2 \\equiv 1 \\pmod{3} \\iff x \\equiv 1 \\text{ or } 2 \\pmod{3} \\qquad (2 \\text{ roots})',
            reason: 'Modulo the prime $3$, $(x - 1)(x + 1) \\equiv 0$ has exactly two roots, $1$ and $2$.',
          },
          {
            math: '\\text{Total solutions modulo } 24 = 4 \\times 2 = 8',
            reason: 'Each choice of one root modulo $8$ and one root modulo $3$ combines uniquely modulo $24$ by CRT.',
            highlight: true,
          },
        ],
        math: [
          '24 = 8 \\cdot 3, \\quad \\gcd(8, 3) = 1 \\implies x^2 \\equiv 1 \\pmod{8} \\text{ and } x^2 \\equiv 1 \\pmod{3}',
        ],
        note: 'Modulo $8$, every odd residue $x \\in \\{1, 3, 5, 7\\}$ squares to $1$ ($4$ solutions); modulo $3$, the solutions are $x \\in \\{1, 2\\}$ ($2$ solutions). By CRT, these combine into $4 \\times 2 = 8$ incongruent solutions modulo $24$.',
        isKeyManipulation: true,
        tag: 'l1.2-crt',
        chips: [{ text: '4 × 2 = 8 solutions', tone: 'blue', tag: 'l1.2-crt' }],
      },
      {
        label: '2. List All 8 Roots & Explain Lagrange Non-Contradiction',
        lines: [
          {
            math: 'x \\equiv 1, 5, 7, 11, 13, 17, 19, \\text{ or } 23 \\pmod{24} \\qquad (\\text{all } x \\text{ with } \\gcd(x, 24) = 1)',
            reason: 'Combine the $4$ odd residues modulo $8$ with the $2$ nonzero residues modulo $3$ to enumerate all $8$ solutions in $\\{0, \\dots, 23\\}$.',
          },
          {
            math: '6 \\cdot 4 = 24 \\equiv 0 \\pmod{24} \\implies \\mathbb{Z}/24\\mathbb{Z} \\text{ has zero divisors} \\implies \\text{Thm 10.7 does not apply}',
            reason: 'Lagrange’s Theorem requires a prime modulus so $\\mathbb{F}_p$ is a field without zero divisors; composite moduli admit $8 > 2$ roots with no contradiction.',
            highlight: true,
          },
        ],
        math: [
          'x \\equiv 1, 5, 7, 11, 13, 17, 19, \\text{ or } 23 \\pmod{24}',
        ],
        note: 'Lagrange’s Theorem requires a prime modulus so that $\\mathbb{F}_p$ is a field without zero divisors. In $\\mathbb{Z}/24\\mathbb{Z}$, zero divisors such as $6 \\cdot 4 \\equiv 0$ break Euclid’s Lemma and allow $8 > 2$ roots.',
        tag: 'l1.2-roots',
        chips: [{ text: 'Zero divisors break Lagrange', tone: 'red', tag: 'l1.2-roots' }],
      },
      {
        label: '3. Function Collapse Modulo 5',
        whyMove:
          'On $\\mathbb{F}_5$, Fermat’s Little Theorem makes $X^5 - X$ vanish identically as a function, so subtract $X^5 - X$ from $X^5 - 2X^2 + 3$ to drop the degree below $5$; Theorem 10.8(c) then guarantees uniqueness of the reduced representative.',
        lines: [
          {
            math: '\\forall x \\in \\mathbb{F}_5:\\; x^5 \\equiv x \\pmod{5} \\implies (X^5 - X) \\text{ vanishes everywhere on } \\mathbb{F}_5',
            reason: 'Use Fermat’s Little Theorem to replace $X^5$ by $X$ without changing any evaluation on $\\mathbb{F}_5$.',
          },
          {
            math: 'X^5 - 2X^2 + 3 = (X^5 - X) + (-2X^2 + X + 3) \\equiv 3X^2 + X + 3 \\pmod{5}',
            reason: 'Reduce the remaining coefficients into $\\{0, 1, 2, 3, 4\\}$ using $-2 \\equiv 3 \\pmod{5}$.',
          },
          {
            math: 'R(X) = 3X^2 + X + 3 \\in \\mathbb{F}_5[X], \\qquad \\deg R = 2 \\le 4 \\quad (\\text{unique by Thm 10.8(c)})',
            reason: 'By Theorem 10.8(c), two polynomials of degree $\\le 4$ agreeing on all of $\\mathbb{F}_5$ are identical, pinning down $R(X)$.',
            highlight: true,
          },
        ],
        math: [
          'X^5 - 2X^2 + 3 = (X^5 - X) + (-2X^2 + X + 3) \\equiv 3X^2 + X + 3 \\pmod{5}',
        ],
        note: 'Since $x^5 \\equiv x \\pmod{5}$ for every $x \\in \\mathbb{F}_5$ and $-2 \\equiv 3 \\pmod{5}$, the polynomial $R(X) = 3X^2 + X + 3$ agrees with $X^5 - 2X^2 + 3$ everywhere on $\\mathbb{F}_5$, and is unique of degree $\\le 4$ by Theorem 10.8(c).',
        isKeyManipulation: true,
        tag: 'l1.2-mod5',
        chips: [{ text: 'R(X) = 3X² + X + 3', tone: 'green', tag: 'l1.2-mod5' }],
      },
    ],
    takeaway:
      'Over a composite modulus, split into prime powers via CRT and multiply root counts; over a prime modulus $p$, reduce modulo $X^p - X$ (replacing $X^p$ by $X$) to obtain the unique representative of degree at most $p - 1$.',
    pitfall:
      'Do not misapply Lagrange’s Theorem to composite moduli, which would wrongly cap $x^2 \\equiv 1 \\pmod{24}$ at $2$ roots instead of $8$.\n\nIn part (b), do not treat $X^5 - 2X^2 + 3$ and $3X^2 + X + 3$ as identical formal polynomials in $\\mathbb{F}_5[X]$: they agree as functions on $\\mathbb{F}_5$ and modulo $X^5 - X$, not in degree.',
    relations: [
      { kind: 'requires', target: '10/thm-10.7' },
      { kind: 'requires', target: '10/thm-10.8' },
    ],
  },
  {
    id: 'l1.3',
    chapter: 10,
    badge: 'L1.3',
    title: 'Rational Root Theorem & Algebraic Irrationality',
    kind: 'L1',
    stage: 'L1',
    mode: 'algebraic',
    source: 'Chapter 10 · Level 1 Drill',
    page: 383,
    statement:
      '(a) Factor $P(X) = 6X^3 - 11X^2 - 4X + 4$ completely over $\\mathbb{Z}[X]$ using the Rational Root Theorem.\n(b) Prove that $\\alpha = \\sqrt[3]{2} + \\sqrt[3]{4}$ is irrational.',
    hint:
      'In (a), list rational root candidates via Theorem 10.6 and prune quickly using $P(1)$ and $P(-1)$. In (b), cube $\\alpha = \\sqrt[3]{2} + \\sqrt[3]{4}$ directly and simplify $\\sqrt[3]{2}\\sqrt[3]{4} = 2$ to obtain a monic cubic in $\\mathbb{Z}[X]$.',
    keyIdea:
      'For (a), the Rational Root Theorem with $P(\\pm 1)$ filtering narrows candidates for $6X^3 - 11X^2 - 4X + 4$ to a quick test; for (b), noticing that $\\sqrt[3]{2}\\cdot\\sqrt[3]{4} = 2$ suggests cubing $\\alpha = \\sqrt[3]{2} + \\sqrt[3]{4}$ to obtain the monic cubic $X^3 - 6X - 6 = 0$, whose rational roots would have to be integers.',
    steps: [
      {
        label: '1. Find Rational Roots of 6X³ − 11X² − 4X + 4',
        whyMove:
          'The Rational Root Theorem limits rational roots of $6X^3 - 11X^2 - 4X + 4$ to fractions $u/v$ with $u \\mid 4$ and $v \\mid 6$; spotting a single integer root immediately drops the cubic to a factorable quadratic.',
        lines: [
          {
            math: 'P(X) = 6X^3 - 11X^2 - 4X + 4 \\xRightarrow{\\text{Thm 10.6(a)}} \\text{rational roots } \\tfrac{u}{v} \\text{ satisfy } u \\mid 4,\\; v \\mid 6',
            reason: 'Apply Theorem 10.6(a) to narrow candidate rational roots to divisors of $4$ over divisors of $6$.',
          },
          {
            math: 'P(2) = 6(8) - 11(4) - 4(2) + 4 = 48 - 44 - 8 + 4 = 0 \\implies (X - 2) \\mid P(X)',
            reason: 'Confirm $X = 2$ is an integer root and divide out $(X - 2)$ by polynomial division.',
          },
          {
            math: 'P(X) = (X - 2)(6X^2 + X - 2) = (X - 2)(2X - 1)(3X + 2)',
            reason: 'Factor the remaining quadratic $6X^2 + X - 2$ over $\\mathbb{Z}[X]$ to complete the factorization.',
            highlight: true,
          },
        ],
        math: [
          'P(2) = 48 - 44 - 8 + 4 = 0 \\implies P(X) = (X - 2)(6X^2 + X - 2)',
          '6X^2 + X - 2 = (2X - 1)(3X + 2) \\implies P(X) = (X - 2)(2X - 1)(3X + 2)',
        ],
        note: 'Candidates $u/v$ have $u \\mid 4$ and $v \\mid 6$; testing small integers immediately finds $P(2) = 0$. Dividing out $(X - 2)$ leaves $6X^2 + X - 2 = (2X - 1)(3X + 2)$.',
        isKeyManipulation: true,
        tag: 'l1.3-fac',
        chips: [{ text: '(X−2)(2X−1)(3X+2)', tone: 'blue', tag: 'l1.3-fac' }],
      },
      {
        label: '2. Build Monic Cubic for α = ∛2 + ∛4',
        whyMove:
          'Notice that the product of the two summands is $\\sqrt[3]{2} \\cdot \\sqrt[3]{4} = \\sqrt[3]{8} = 2 \\in \\mathbb{Z}$, so expanding $\\alpha^3$ directly via the sum-of-cubes identity closes onto a monic cubic in $\\alpha$ with integer coefficients.',
        lines: [
          {
            math: '(\\sqrt[3]{2})^3 = 2,\\qquad (\\sqrt[3]{4})^3 = 4,\\qquad \\sqrt[3]{2}\\cdot\\sqrt[3]{4} = \\sqrt[3]{8} = 2',
            reason: 'Evaluate the elementary cube and product pieces of the two cube roots before expanding $\\alpha^3$.',
          },
          {
            math: '\\alpha^3 = (\\sqrt[3]{2} + \\sqrt[3]{4})^3 = 2 + 4 + 3\\sqrt[3]{2}\\sqrt[3]{4}\\,(\\sqrt[3]{2} + \\sqrt[3]{4}) = 6 + 6\\alpha',
            reason: 'Substitute $\\sqrt[3]{2}\\sqrt[3]{4} = 2$ and replace $\\sqrt[3]{2} + \\sqrt[3]{4}$ back by $\\alpha$.',
          },
          {
            math: 'M(X) := X^3 - 6X - 6 \\in \\mathbb{Z}[X] \\text{ monic}, \\qquad M(\\alpha) = 0',
            reason: 'Move all terms to one side to exhibit a monic integer polynomial vanishing at $\\alpha$.',
            highlight: true,
          },
        ],
        math: [
          '\\alpha^3 = 2 + 4 + 3\\sqrt[3]{2}\\sqrt[3]{4}\\,(\\sqrt[3]{2} + \\sqrt[3]{4}) = 6 + 6\\alpha \\implies \\alpha^3 - 6\\alpha - 6 = 0',
        ],
        note: 'Expanding $(\\sqrt[3]{2} + \\sqrt[3]{4})^3$ with $\\sqrt[3]{2}\\sqrt[3]{4} = \\sqrt[3]{8} = 2$ closes onto the monic integer polynomial $M(X) = X^3 - 6X - 6 \\in \\mathbb{Z}[X]$ with $M(\\alpha) = 0$.',
        isKeyManipulation: true,
        tag: 'l1.3-cubic',
        chips: [{ text: 'M(X) = X³ − 6X − 6', tone: 'violet', tag: 'l1.3-cubic' }],
      },
      {
        label: '3. Trap α Between Consecutive Integers (or Use Eisenstein)',
        whyMove:
          'Because $M(X) = X^3 - 6X - 6$ is monic in $\\mathbb{Z}[X]$, Theorem 10.6(c) restricts its rational roots to integers; bracketing $\\alpha$ strictly between $2$ and $3$ rules out integrality and hence rationality without testing every divisor of $6$.',
        lines: [
          {
            math: '1^3 < 2 < \\left(\\tfrac{4}{3}\\right)^3 = \\tfrac{64}{27}, \\quad 1^3 < 4 < \\left(\\tfrac{5}{3}\\right)^3 = \\tfrac{125}{27} \\implies 1 < \\sqrt[3]{2} < \\tfrac{4}{3},\\; 1 < \\sqrt[3]{4} < \\tfrac{5}{3}',
            reason: 'Compare $2$ and $4$ against cubes of simple fractions to bound each cube root cleanly.',
          },
          {
            math: '2 = 1 + 1 < \\alpha = \\sqrt[3]{2} + \\sqrt[3]{4} < \\tfrac{4}{3} + \\tfrac{5}{3} = 3 \\implies \\alpha \\notin \\mathbb{Z}',
            reason: 'Add the two inequalities to trap $\\alpha$ strictly inside $(2, 3)$, ruling out any integer value.',
          },
          {
            math: 'M(X) = X^3 - 6X - 6 \\text{ monic},\\; M(\\alpha) = 0,\\; \\alpha \\notin \\mathbb{Z} \\xRightarrow{\\text{Thm 10.6(c)}} \\alpha \\notin \\mathbb{Q}',
            reason: 'By the Monic Rational Root Theorem (or Eisenstein’s Criterion at the prime $2$ or $3$), $\\alpha$ is irrational.',
            highlight: true,
          },
        ],
        math: [
          '1 < 2 < (\\tfrac{4}{3})^3,\\; 1 < 4 < (\\tfrac{5}{3})^3 \\implies 1 < \\sqrt[3]{2} < \\tfrac{4}{3},\\; 1 < \\sqrt[3]{4} < \\tfrac{5}{3} \\implies 2 < \\alpha < 3',
        ],
        note: 'By the Monic Rational Root Theorem in Theorem 10.6(c), any rational root of $M(X) = X^3 - 6X - 6$ must be an integer. Since $1 < \\sqrt[3]{2} < 4/3$ and $1 < \\sqrt[3]{4} < 5/3$, we obtain $2 < \\alpha < 3$, so $\\alpha \\notin \\mathbb{Z}$ and hence $\\alpha \\notin \\mathbb{Q}$.\n\nAlternatively, $M(X)$ is irreducible over $\\mathbb{Q}$ by Eisenstein’s Criterion at the prime $2$ or $3$.',
        isKeyManipulation: true,
        tag: 'l1.3-irrat',
        chips: [
          { text: '2 < α < 3 ⇒ α ∉ ℤ', tone: 'green', tag: 'l1.3-irrat' },
          { text: 'Also Eisenstein at p = 2, 3', tone: 'gold', tag: 'l1.3-irrat' },
        ],
      },
    ],
    takeaway:
      'To prove a nested radical such as $\\sqrt[3]{2} + \\sqrt[3]{4}$ is irrational, construct a monic polynomial $M \\in \\mathbb{Z}[X]$ vanishing at $\\alpha$, then either trap $\\alpha$ strictly between two consecutive integers or apply Eisenstein’s Criterion.',
    pitfall:
      'In part (a), ignoring the leading coefficient $6$ in the Rational Root Theorem misses the fractional roots $\\frac{1}{2}$ and $-\\frac{2}{3}$.\n\nIn part (b), trapping $2 < \\alpha < 3$ rules out rational roots only because $M(X) = X^3 - 6X - 6$ is monic in $\\mathbb{Z}[X]$; for a non-monic polynomial, a root in $(2, 3)$ can still be a rational fraction.',
    relations: [
      { kind: 'requires', target: '10/thm-10.6' },
    ],
  },
  {
    id: 'l1.4',
    chapter: 10,
    badge: 'L1.4',
    title: 'Integer-Valued Polynomials & Finite Differences',
    kind: 'L1',
    stage: 'L1',
    mode: 'algebraic',
    source: 'Chapter 10 · Level 1 Drill',
    priority: 'essential',
    page: 384,
    statement:
      'Find the unique polynomial $P(X) \\in \\mathbb{Q}[X]$ of degree $\\le 3$ satisfying $P(0) = 1,\\; P(1) = 4,\\; P(2) = 11,\\; P(3) = 26$. Prove that $P(n) \\in \\mathbb{Z}$ for every $n \\in \\mathbb{Z}$ and compute $P(10)$.',
    hint:
      'Build the forward-difference table for $P(0), P(1), P(2), P(3)$ and read the left edge into Newton’s binomial basis $P(X) = \\sum c_k \\binom{X}{k}$ (Theorem 10.11). Check uniqueness by Theorem 10.10 before evaluating $P(10)$.',
    keyIdea:
      'Values at the four consecutive integers $0, 1, 2, 3$ signal Newton’s forward-difference basis rather than a $4 \\times 4$ linear system: the left edge of the difference triangle directly gives the coefficients $c_k$ in $P(X) = \\sum c_k \\binom{X}{k}$, proving integer-valuedness and simplifying $P(10)$ at the same time.',
    steps: [
      {
        label: '1. Construct the Forward Difference Triangle',
        whyMove:
          'Because $P$ is specified at the four consecutive integers $0, 1, 2, 3$, successive forward differences form a triangle whose left diagonal reads off the exact Newton binomial coefficients directly.',
        lines: [
          {
            math: '\\Delta^0 P:\\; 1,\\; 4,\\; 11,\\; 26 \\qquad \\Delta^1 P:\\; 3,\\; 7,\\; 15',
            reason: 'Subtract adjacent values $P(k + 1) - P(k)$ to form the first-difference row.',
          },
          {
            math: '\\Delta^2 P:\\; 4,\\; 8 \\qquad \\Delta^3 P:\\; 4',
            reason: 'Subtract adjacent entries twice more until reaching the constant third-difference row.',
          },
          {
            math: 'c_0 = 1,\\quad c_1 = 3,\\quad c_2 = 4,\\quad c_3 = 4 \\qquad \\bigl(c_k = (\\Delta^k P)(0),\\; \\text{Thm 10.11(a)}\\bigr)',
            reason: 'Read off the left diagonal of the triangle to obtain all four Newton coefficients by Theorem 10.11(a).',
            highlight: true,
          },
        ],
        math: [
          '\\Delta^0:\\; 1,\\; 4,\\; 11,\\; 26 \\qquad \\Delta^1:\\; 3,\\; 7,\\; 15 \\qquad \\Delta^2:\\; 4,\\; 8 \\qquad \\Delta^3:\\; 4',
        ],
        note: 'Each successive row subtracts adjacent entries from the row above; the leading entries read off $c_0 = 1$, $c_1 = 3$, $c_2 = 4$, and $c_3 = 4$ by Theorem 10.11(a).',
        isKeyManipulation: true,
        tag: 'l1.4-tri',
        chips: [{ text: 'Left edge = (1, 3, 4, 4)', tone: 'blue', tag: 'l1.4-tri' }],
      },
      {
        label: '2. Write Newton Form and Expand',
        whyMove:
          'Assemble the degree-$3$ Newton interpolant from the left diagonal, invoke Theorem 10.10 for uniqueness on the four nodes $0, 1, 2, 3$, and expand to standard monomial form to verify the simplified formula.',
        lines: [
          {
            math: 'P(X) = 1 + 3\\binom{X}{1} + 4\\binom{X}{2} + 4\\binom{X}{3} \\qquad (\\text{unique of } \\deg \\le 3 \\text{ by Thm 10.10})',
            reason: 'Substitute $c_0, c_1, c_2, c_3$ into Newton’s binomial basis; four distinct nodes pin down $P$ uniquely.',
          },
          {
            math: 'P(X) = 1 + 3X + 2X(X - 1) + \\frac{2}{3}X(X - 1)(X - 2)',
            reason: 'Replace $\\binom{X}{2} = \\frac{X(X-1)}{2}$ and $\\binom{X}{3} = \\frac{X(X-1)(X-2)}{6}$.',
          },
          {
            math: 'P(X) = 1 + 3X + (2X^2 - 2X) + \\left(\\frac{2}{3}X^3 - 2X^2 + \\frac{4}{3}X\\right) = \\frac{2}{3}X^3 + \\frac{7}{3}X + 1',
            reason: 'Collect like powers of $X$; the quadratic terms $+2X^2 - 2X^2$ cancel cleanly.',
            highlight: true,
          },
        ],
        math: [
          'P(X) = 1 + 3\\binom{X}{1} + 4\\binom{X}{2} + 4\\binom{X}{3} = 1 + 3X + 2X(X-1) + \\frac{2}{3}X(X-1)(X-2)',
          'P(X) = \\frac{2}{3}X^3 + \\frac{7}{3}X + 1',
        ],
        note: 'Expanding the falling factorials cancels the $X^2$ terms ($2X^2 - 2X^2 = 0$), leaving $P(X) = \\frac{2}{3}X^3 + \\frac{7}{3}X + 1$, which is unique of degree $\\le 3$ by Theorem 10.10.',
        isKeyManipulation: true,
        tag: 'l1.4-exp',
        chips: [{ text: 'P(X) = (2X³ + 7X + 3)/3', tone: 'violet', tag: 'l1.4-exp' }],
      },
      {
        label: '3. Integer-Valuedness & Rapid Evaluation at X = 10',
        whyMove:
          'The Newton binomial form has purely integer coefficients, so Pólya’s Theorem (Thm 10.11) certifies integer-valuedness directly and evaluates $P(10)$ using integer arithmetic alone.',
        lines: [
          {
            math: 'c_0, c_1, c_2, c_3 \\in \\mathbb{Z} \\xRightarrow{\\text{Thm 10.11}} P(n) = 1 + 3\\binom{n}{1} + 4\\binom{n}{2} + 4\\binom{n}{3} \\in \\mathbb{Z} \\quad (\\forall n \\in \\mathbb{Z})',
            reason: 'Because every Newton coefficient is an integer and $\\binom{n}{k} \\in \\mathbb{Z}$ for all $n \\in \\mathbb{Z}$, $P$ is integer-valued.',
          },
          {
            math: 'P(10) = 1 + 3\\binom{10}{1} + 4\\binom{10}{2} + 4\\binom{10}{3} = 1 + 3(10) + 4(45) + 4(120) = 691',
            reason: 'Evaluate at $X = 10$ without fractions (cross-check: $(2 \\cdot 1000 + 7 \\cdot 10 + 3)/3 = 2073/3 = 691$).',
            highlight: true,
          },
        ],
        math: [
          'P(n) = 1 + 3\\binom{n}{1} + 4\\binom{n}{2} + 4\\binom{n}{3} \\in \\mathbb{Z} \\quad (\\forall n \\in \\mathbb{Z})',
          'P(10) = 1 + 3(10) + 4(45) + 4(120) = 1 + 30 + 180 + 480 = 691',
        ],
        note: 'Because every Newton coefficient $(1, 3, 4, 4)$ is an integer, Pólya’s Theorem (Thm 10.11) guarantees $P(n) \\in \\mathbb{Z}$ for all $n \\in \\mathbb{Z}$, and substituting $X = 10$ into the binomial expansion gives $P(10) = 691$ without fractions.',
        isKeyManipulation: true,
        tag: 'l1.4-eval',
        chips: [
          { text: 'All cₖ ∈ ℤ ⇒ P(ℤ) ⊆ ℤ', tone: 'green', tag: 'l1.4-eval' },
          { text: 'P(10) = 691', tone: 'gold', tag: 'l1.4-eval' },
        ],
      },
    ],
    takeaway:
      'For evaluations at consecutive integers $0, 1, \\dots, d$, prefer the forward-difference triangle over a linear system: it yields the unique interpolant, verifies integer-valuedness via Pólya’s criterion, and makes evaluation at large integers fraction-free.',
    pitfall:
      'Do not doubt that $P(X) = \\frac{2}{3}X^3 + \\frac{7}{3}X + 1$ is integer-valued just because it has fractional coefficients. Integer-valuedness depends on the Newton coefficients $\\Delta^k P(0)$ lying in $\\mathbb{Z}$, not the monomial coefficients.\n\nAlso remember to justify uniqueness via Theorem 10.10, since $\\deg P \\le 3$ is pinned down by four distinct nodes.',
    relations: [
      { kind: 'requires', target: '10/def-10.9' },
      { kind: 'requires', target: '10/thm-10.10' },
      { kind: 'requires', target: '10/thm-10.11' },
    ],
  },
  {
    id: 'l1.5',
    chapter: 10,
    badge: 'L1.5',
    title: "Gauss's Lemma & Shifted Eisenstein",
    kind: 'L1',
    stage: 'L1',
    mode: 'algebraic',
    source: 'Chapter 10 · Level 1 Drill',
    priority: 'essential',
    page: 385,
    statement:
      'Prove that both of the following polynomials are irreducible in $\\mathbb{Q}[X]$:\n(a) $P(X) = 3X^5 - 10X^3 + 20X^2 - 15X + 5$,\n(b) $Q(X) = X^3 - 3X - 1$.',
    hint:
      'In (a), scan the coefficients for a single prime dividing every coefficient except the leading one so Theorem 10.15 applies directly. In (b), shift $X = Y + 1$ to expose a prime for Eisenstein (or rule out integer roots via Theorem 10.6).',
    keyIdea:
      'Checking divisibility of coefficients by small primes immediately suggests direct Eisenstein at $p = 5$ for (a); in (b), the constant term $-1$ blocks direct Eisenstein, so shifting $X = Y + 1$ cancels the linear term and exposes Eisenstein at $p = 3$.',
    steps: [
      {
        label: '1. Direct Eisenstein on P(X) at p = 5',
        whyMove:
          'Every non-leading coefficient of $P(X)$ is a visible multiple of $5$ (including $0$ for the missing $X^4$ term), while $5 \\nmid 3$ and $25 \\nmid 5$, matching Eisenstein’s Criterion at $p = 5$ immediately.',
        lines: [
          {
            math: 'P(X) = 3X^5 + 0X^4 - 10X^3 + 20X^2 - 15X + 5 \\in \\mathbb{Z}[X]',
            reason: 'Display the zero coefficient of $X^4$ explicitly so every degree term is accounted for.',
          },
          {
            math: 'p = 5:\\quad 5 \\nmid 3, \\qquad 5 \\mid 0, -10, 20, -15, 5, \\qquad 5^2 = 25 \\nmid 5',
            reason: 'Check all three hypotheses of Eisenstein’s Criterion (Thm 10.15) at $p = 5$.',
          },
          {
            math: 'P(X) \\text{ is irreducible in } \\mathbb{Q}[X]',
            reason: 'Theorem 10.15 (built on Gauss’s Lemma, Lem 10.14) certifies irreducibility over $\\mathbb{Q}$.',
            highlight: true,
          },
        ],
        math: [
          'P(X) = 3X^5 + 0X^4 - 10X^3 + 20X^2 - 15X + 5',
          '5 \\nmid 3, \\qquad 5 \\mid 0, -10, 20, -15, 5, \\qquad 25 \\nmid 5',
        ],
        note: 'All three conditions of Theorem 10.15 hold at $p = 5$, including $5 \\mid 0$ for the missing $X^4$ term. Therefore $P(X)$ is irreducible in $\\mathbb{Q}[X]$.',
        isKeyManipulation: true,
        tag: 'l1.5-a',
        chips: [{ text: 'Direct Eisenstein at p = 5', tone: 'blue', tag: 'l1.5-a' }],
      },
      {
        label: '2. Shift Q(X) = X³ − 3X − 1 by X = Y + 1',
        whyMove:
          'No prime divides the constant term $-1$ of $Q(X) = X^3 - 3X - 1$, blocking direct Eisenstein; apply the invertible shift $X = Y + 1$ so the constant term becomes $Q(1) = -3$, matching the prime $3$ already visible in $-3X$.',
        lines: [
          {
            math: 'Q(Y + 1) = (Y + 1)^3 - 3(Y + 1) - 1 = (Y^3 + 3Y^2 + 3Y + 1) - 3Y - 3 - 1',
            reason: 'Expand $(Y + 1)^3$ by the binomial theorem and distribute $-3(Y + 1)$.',
          },
          {
            math: 'Q(Y + 1) = Y^3 + 3Y^2 + 0Y - 3',
            reason: 'Cancel the linear terms $+3Y - 3Y$, leaving every non-leading coefficient divisible by $3$.',
            highlight: true,
          },
        ],
        math: [
          'Q(Y + 1) = (Y + 1)^3 - 3(Y + 1) - 1 = (Y^3 + 3Y^2 + 3Y + 1) - 3Y - 3 - 1 = Y^3 + 3Y^2 - 3',
        ],
        note: 'Substituting $X = Y + 1$ cancels the linear terms $3Y - 3Y$ and produces $Y^3 + 3Y^2 - 3$, where every non-leading coefficient is divisible by $3$ while $9 \\nmid (-3)$.',
        isKeyManipulation: true,
        tag: 'l1.5-shift',
        chips: [{ text: 'Q(Y+1) = Y³ + 3Y² − 3', tone: 'violet', tag: 'l1.5-shift' }],
      },
      {
        label: '3. Apply Eisenstein at p = 3 (Plus RRT Check)',
        whyMove:
          'Apply Eisenstein’s Criterion to $Q(Y + 1)$ at $p = 3$ and pull irreducibility back to $Q(X)$ via invertibility of $X = Y + 1$, then cross-check with the cubic Rational Root Theorem.',
        lines: [
          {
            math: 'p = 3:\\quad 3 \\nmid 1, \\qquad 3 \\mid 3, 0, -3, \\qquad 3^2 = 9 \\nmid (-3)',
            reason: 'Verify all three conditions of Theorem 10.15 for $Q(Y + 1)$ at $p = 3$.',
          },
          {
            math: 'Q(Y + 1) \\text{ irreducible in } \\mathbb{Q}[Y] \\implies Q(X) \\text{ irreducible in } \\mathbb{Q}[X]',
            reason: 'Pull irreducibility back along the invertible substitution $Y = X - 1$.',
          },
          {
            math: '\\text{Check (degree 3): } Q(1) = -3 \\neq 0,\\; Q(-1) = 1 \\neq 0 \\implies \\text{no rational roots}',
            reason: 'For a monic cubic, Theorem 10.6(c) confirms irreducibility independently since $\\pm 1$ are the only rational root candidates.',
            highlight: true,
          },
        ],
        math: [
          '3 \\nmid 1, \\qquad 3 \\mid 3, 0, -3, \\qquad 9 \\nmid (-3) \\implies Q(Y + 1) \\text{ irreducible} \\implies Q(X) \\text{ irreducible}',
        ],
        note: 'Because $X \\mapsto Y + 1$ is invertible over $\\mathbb{Q}$, irreducibility of $Q(Y + 1)$ implies irreducibility of $Q(X)$. Since $Q$ is cubic, this can also be confirmed by checking $Q(\\pm 1) = -3, 1 \\neq 0$.',
        isKeyManipulation: true,
        tag: 'l1.5-b',
        chips: [
          { text: 'Shifted Eisenstein at p = 3', tone: 'green', tag: 'l1.5-b' },
          { text: 'Also verified by cubic RRT', tone: 'gold', tag: 'l1.5-b' },
        ],
      },
    ],
    takeaway:
      'For degree $2$ or $3$ polynomials, ruling out rational roots already proves irreducibility over $\\mathbb{Q}$; for higher degrees (or cleaner proofs), check direct Eisenstein and shifts $X \\mapsto Y \\pm 1$.',
    pitfall:
      'First, a missing $X^4$ term never blocks Eisenstein, because its coefficient is $0$, which every prime $p$ divides. Second, always verify both $p \\nmid a_n$ and $p^2 \\nmid a_0$.\n\nThird, explicitly note that the shift $X = Y + 1$ is invertible over $\\mathbb{Q}$ and therefore preserves irreducibility.',
    relations: [
      { kind: 'requires', target: '10/lem-10.14' },
      { kind: 'requires', target: '10/thm-10.15' },
    ],
  },

  // =========================================================================
  // LEVEL 2: OFFICIAL ISI / CMI PYQs (8 items, ALL isPyq: true)
  // =========================================================================
  {
    id: 'l2.1',
    chapter: 10,
    badge: 'L2.1',
    title: 'Zero-Returning Integer Polynomial Orbit (ISI UGB 2019)',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGB 2019, Q7',
    isPyq: true,
    page: 385,
    statement:
      'Let $f(x)$ be a polynomial with integer coefficients. Define a sequence of integers by $a_1 = f(0)$ and $a_n = f(a_{n-1})$ for $n \\ge 2$. Suppose there exists $k \\ge 3$ such that $a_k = 0$. Prove that either $a_1 = 0$ or $a_2 = 0$.',
    hint:
      'Set $a_0 = 0$ so $a_n = f^{(n)}(0)$ returns to $0$ at step $k$. Let $m \\ge 1$ be the smallest positive index with $a_m = 0$ so the cycle elements are pairwise distinct, then invoke Theorem 10.5.',
    keyIdea:
      'Recognizing $a_1 = f(0), a_n = f(a_{n-1})$ as the forward orbit of $a_0 := 0$ under an integer polynomial links the problem directly to the cycle-length bound (Thm 10.5); to apply it rigorously, pass to the minimal index $m \\ge 1$ with $a_m = 0$ so that $a_0, \\dots, a_{m-1}$ are pairwise distinct.',
    steps: [
      {
        label: '1. Adjoin a₀ = 0 and Select Minimal Return Index m',
        whyMove:
          'Adjoin $a_0 := 0$ so the sequence becomes the forward orbit $a_n = f^{(n)}(0)$ returning to $0$ at step $k$; before invoking Theorem 10.5, choose the smallest positive return index $m$ via Well-Ordering so no earlier term hits $0$.',
        lines: [
          {
            math: 'a_0 := 0, \\qquad a_n = f(a_{n-1}) \\quad (\\forall n \\ge 1), \\qquad a_k = 0 \\text{ for some } k \\ge 3',
            reason: 'Anchor the orbit at $a_0 = 0$ so $a_1 = f(a_0)$ and $a_k = a_0$ forms a return loop.',
          },
          {
            math: 'm := \\min\\{n \\in \\mathbb{Z}_{\\ge 1} : a_n = 0\\} \\le k',
            reason: 'Since $k$ lies in the nonempty set of positive return indices, Well-Ordering supplies a minimal return index $m \\ge 1$.',
            highlight: true,
          },
        ],
        math: [
          'a_0 := 0, \\quad a_{n} = f(a_{n-1}) \\; (n \\ge 1), \\qquad m := \\min\\{n \\ge 1 : a_n = 0\\}',
        ],
        note: 'Because $a_k = 0$ for some $k \\ge 3$, the set $\\{n \\ge 1 : a_n = 0\\}$ is nonempty, so by the Well-Ordering Principle there exists a smallest positive return index $m \\le k$.',
        tag: 'l2.1-min',
        chips: [{ text: 'a₀ = 0, m minimal', tone: 'blue', tag: 'l2.1-min' }],
      },
      {
        label: '2. Prove a₀, a₁, …, aₘ₋₁ Are Pairwise Distinct',
        whyMove:
          'Theorem 10.5 applies only to a cycle of pairwise distinct integers; rule out any repeat $a_i = a_j$ strictly before index $m$ by iterating $f$ forward $(m - j)$ times to hit $0$ earlier than $m$.',
        lines: [
          {
            math: '\\text{Suppose } 0 \\le i < j < m \\text{ with } a_i = a_j',
            reason: 'Assume for contradiction that two orbit terms among $a_0, \\dots, a_{m-1}$ coincide.',
          },
          {
            math: 'a_{m - (j - i)} = f^{(m - j)}(a_i) = f^{(m - j)}(a_j) = a_m = 0',
            reason: 'Apply $f^{(m - j)}$ to both sides of $a_i = a_j$ to advance index $j$ to $m$.',
          },
          {
            math: '0 < m - (j - i) < m \\implies \\text{contradicts minimality of } m \\implies a_0, a_1, \\dots, a_{m-1} \\text{ are pairwise distinct}',
            reason: 'Since $m - (j - i)$ is a smaller positive return index, no repetition can occur before step $m$.',
            highlight: true,
          },
        ],
        math: [
          '0 \\le i < j < m,\\; a_i = a_j \\implies a_{m - (j - i)} = f^{(m - j)}(a_i) = f^{(m - j)}(a_j) = a_m = 0',
        ],
        note: 'Since $0 < m - (j - i) < m$, any repetition $a_i = a_j$ among $a_0, \\dots, a_{m-1}$ would produce an earlier zero strictly before index $m$, contradicting the minimality of $m$.',
        isKeyManipulation: true,
        tag: 'l2.1-dist',
        chips: [{ text: 'Pure m-cycle of distinct integers', tone: 'violet', tag: 'l2.1-dist' }],
      },
      {
        label: '3. Invoke Cycle-Length Theorem (Thm 10.5)',
        whyMove:
          'Now that $a_0, a_1, \\dots, a_{m-1}$ form a genuine cycle of pairwise distinct integers under $f \\in \\mathbb{Z}[x]$, invoke Theorem 10.5 to bound $m \\le 2$ and conclude $a_1 = 0$ or $a_2 = 0$.',
        lines: [
          {
            math: 'f(a_0) = a_1,\\; f(a_1) = a_2,\\; \\dots,\\; f(a_{m-1}) = a_m = a_0 \\qquad (a_0, \\dots, a_{m-1} \\text{ distinct})',
            reason: 'Record the verified $m$-cycle of pairwise distinct integers under $f \\in \\mathbb{Z}[x]$.',
          },
          {
            math: 'm \\le 2 \\quad (\\text{by Thm 10.5}) \\implies m = 1 \\text{ or } m = 2 \\implies a_1 = 0 \\text{ or } a_2 = 0',
            reason: 'Theorem 10.5 forbids integer polynomial cycles of length $\\ge 3$, leaving only $a_1 = 0$ or $a_2 = 0$.',
            highlight: true,
          },
        ],
        math: [
          'f(a_0) = a_1,\\; f(a_1) = a_2,\\; \\dots,\\; f(a_{m-1}) = a_0 \\implies m \\le 2 \\implies a_1 = 0 \\text{ or } a_2 = 0',
        ],
        note: 'Now $a_0, a_1, \\dots, a_{m-1}$ are $m$ pairwise distinct integers forming a cycle under $f \\in \\mathbb{Z}[x]$, so Theorem 10.5 forces $m \\le 2$, meaning either $a_1 = 0$ (when $m = 1$) or $a_2 = 0$ (when $m = 2$).',
        isKeyManipulation: true,
        tag: 'l2.1-done',
        chips: [{ text: 'm ≤ 2 ⇒ a₁ = 0 or a₂ = 0', tone: 'green', tag: 'l2.1-done' }],
      },
    ],
    takeaway:
      'ISI UGB 2019 Q7 reduces directly to Theorem 10.5 once you pass to the minimal return index $m$ to establish that the cycle elements $a_0, \\dots, a_{m-1}$ are pairwise distinct.',
    pitfall:
      'Invoking Theorem 10.5 on $a_0, a_1, \\dots, a_{k-1}$ without first choosing the minimal positive index $m$ with $a_m = 0$ leaves a logical gap: earlier terms can repeat (or hit $0$ before index $k$), violating the pairwise-distinct hypothesis required by Theorem 10.5. Also remember to adjoin $a_0 = 0$ so the cycle closes.',
    relations: [
      { kind: 'requires', target: '10/thm-10.5' },
    ],
  },
  {
    id: 'l2.2',
    chapter: 10,
    badge: 'L2.2',
    title: 'Two Integer Power Differences Force Integrality (CMI 2014)',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'CMI 2014, B2',
    isPyq: true,
    priority: 'essential',
    page: 386,
    statement:
      'Let $x$ be a real number such that both $x^{2014} - x^{2004}$ and $x^{2009} - x^{2004}$ are integers. Prove that $x$ must be an integer.',
    hint:
      'Handle $x = 0$ and $x^5 = 1$ separately, then factor $x^{2004}$ out of both differences and divide them to express $x^5 + 1$ as a ratio of integers. Use Bézout on $\\gcd(5, 2004) = 1$ to show $x \\in \\mathbb{Q}$, then apply Theorem 10.6(c).',
    keyIdea:
      'Factoring out the shared power $x^{2004}$ exposes $x^{2004}(x^{10} - 1)$ and $x^{2004}(x^5 - 1)$, whose ratio simplifies cleanly to $x^5 + 1 \\in \\mathbb{Q}$.\n\nFrom $x^5 \\in \\mathbb{Q}$ and $x^{2004} \\in \\mathbb{Q}$, the relation $5 \\cdot 401 - 2004 = 1$ yields $x \\in \\mathbb{Q}$, and the Monic Rational Root Theorem upgrades rationality to integrality.',
    steps: [
      {
        label: '1. Name the Integers and Handle Edge Case n = 0',
        whyMove:
          'Factor out the shared lowest power $x^{2004}$ from both integer differences to expose a clean ratio in $x^5$, but isolate the zero-denominator branch $n = 0$ first using the hypothesis $x \\in \\mathbb{R}$.',
        lines: [
          {
            math: 'm := x^{2014} - x^{2004} = x^{2004}(x^{10} - 1) \\in \\mathbb{Z}, \\qquad n := x^{2009} - x^{2004} = x^{2004}(x^5 - 1) \\in \\mathbb{Z}',
            reason: 'Name both given integers and factor out the shared power $x^{2004}$.',
          },
          {
            math: 'n = 0 \\implies x^{2004} = 0 \\text{ or } x^5 = 1 \\xRightarrow{x \\in \\mathbb{R}} x = 0 \\text{ or } x = 1 \\implies x \\in \\mathbb{Z}',
            reason: 'When $n = 0$, the real-number hypothesis excludes non-real $5$-th roots of unity and forces $x \\in \\{0, 1\\}$.',
            highlight: true,
          },
        ],
        math: [
          'm := x^{2014} - x^{2004} = x^{2004}(x^{10} - 1) \\in \\mathbb{Z}, \\qquad n := x^{2009} - x^{2004} = x^{2004}(x^5 - 1) \\in \\mathbb{Z}',
        ],
        note: 'Handle the degenerate case first: if $n = 0$, then $x^{2004} = 0$ or $x^5 = 1$. Since $x$ is real, this forces $x = 0$ or $x = 1$, both of which are integers.',
        tag: 'l2.2-edge',
        chips: [{ text: 'n = 0 ⇒ x ∈ {0, 1}', tone: 'ink', tag: 'l2.2-edge' }],
      },
      {
        label: '2. Divide m by n to Force x⁵ ∈ ℚ',
        whyMove:
          'With $n \\neq 0$ guaranteed, divide $m$ by $n$ so the common factor $x^{2004}(x^5 - 1)$ cancels via $x^{10} - 1 = (x^5 - 1)(x^5 + 1)$, yielding $x^5 \\in \\mathbb{Q}$.',
        lines: [
          {
            math: 'n \\neq 0 \\implies x^{2004}(x^5 - 1) \\neq 0 \\implies \\frac{m}{n} = \\frac{x^{2004}(x^{10} - 1)}{x^{2004}(x^5 - 1)}',
            reason: 'Form the rational quotient $m/n \\in \\mathbb{Q}$ safely because $n \\neq 0$.',
          },
          {
            math: '\\frac{x^{10} - 1}{x^5 - 1} = x^5 + 1 \\implies x^5 + 1 = \\frac{m}{n} \\in \\mathbb{Q} \\implies x^5 \\in \\mathbb{Q}',
            reason: 'Cancel $x^{2004}(x^5 - 1)$ and subtract $1$ to establish $x^5 \\in \\mathbb{Q}$.',
            highlight: true,
          },
        ],
        math: [
          'n \\neq 0 \\implies \\frac{m}{n} = \\frac{x^{2004}(x^{10} - 1)}{x^{2004}(x^5 - 1)} = x^5 + 1 \\in \\mathbb{Q} \\implies x^5 \\in \\mathbb{Q}',
        ],
        note: 'When $n \\neq 0$, we know $x \\neq 0$ and $x^5 \\neq 1$, so canceling the common factor $x^{2004}(x^5 - 1)$ is valid and yields $x^5 + 1 = m/n \\in \\mathbb{Q}$, hence $x^5 \\in \\mathbb{Q}$.',
        isKeyManipulation: true,
        tag: 'l2.2-x5',
        chips: [{ text: 'm / n = x⁵ + 1 ∈ ℚ', tone: 'blue', tag: 'l2.2-x5' }],
      },
      {
        label: '3. Cascade x²⁰⁰⁴ ∈ ℚ and Use gcd(5, 2004) = 1 to Force x ∈ ℚ',
        whyMove:
          'Knowing $x^5 \\in \\mathbb{Q}$ recovers $x^{2004} = n / (x^5 - 1) \\in \\mathbb{Q}$ as well; since $\\gcd(5, 2004) = 1$, combine those two rational powers via Bézout ($5 \\cdot 401 - 2004 = 1$) to isolate $x \\in \\mathbb{Q}$.',
        lines: [
          {
            math: 'n \\neq 0,\\; x^5 \\in \\mathbb{Q} \\setminus \\{1\\} \\implies x^{2004} = \\frac{n}{x^5 - 1} \\in \\mathbb{Q} \\setminus \\{0\\}',
            reason: 'Since $n \\neq 0$ (Step 2) and $x^5 \\in \\mathbb{Q} \\setminus \\{1\\}$, substituting into $n = x^{2004}(x^5 - 1)$ proves $x^{2004}$ is a nonzero rational number.',
          },
          {
            math: '5 \\cdot 401 - 2004 = 1 \\implies x = x^{2005 - 2004} = \\frac{(x^5)^{401}}{x^{2004}} \\in \\mathbb{Q}',
            reason: 'Express exponent $1$ from $5$ and $2004$ (Lem 10.20 / Bézout) so $x$ is a quotient of two rational numbers, proving $x \\in \\mathbb{Q}$.',
            highlight: true,
          },
        ],
        math: [
          'x^{2004} = \\frac{n}{x^5 - 1} \\in \\mathbb{Q} \\implies x = \\frac{x^{2005}}{x^{2004}} = \\frac{(x^5)^{401}}{x^{2004}} \\in \\mathbb{Q}',
        ],
        note: 'Since $x^5 - 1 \\in \\mathbb{Q} \\setminus \\{0\\}$, we also get $x^{2004} = n / (x^5 - 1) \\in \\mathbb{Q} \\setminus \\{0\\}$. Using $5 \\cdot 401 - 2004 = 1$, dividing $(x^5)^{401}$ by $x^{2004}$ proves $x \\in \\mathbb{Q}$.',
        isKeyManipulation: true,
        tag: 'l2.2-rat',
        chips: [{ text: '5·401 − 2004 = 1 ⇒ x ∈ ℚ', tone: 'violet', tag: 'l2.2-rat' }],
      },
      {
        label: '4. Upgrade x ∈ ℚ to x ∈ ℤ via Monic RRT',
        whyMove:
          'Rationality alone does not finish the proof; observe that $x$ already satisfies a monic integer polynomial equation, so Theorem 10.6(c) upgrades $x \\in \\mathbb{Q}$ straight to $x \\in \\mathbb{Z}$.',
        lines: [
          {
            math: 'P(X) := X^{2014} - X^{2004} - m \\in \\mathbb{Z}[X] \\text{ is monic}, \\qquad P(x) = 0',
            reason: 'Rewrite $x^{2014} - x^{2004} = m \\in \\mathbb{Z}$ as a monic integer polynomial vanishing at $x$.',
          },
          {
            math: 'x \\in \\mathbb{Q} \\text{ and } P(x) = 0 \\xRightarrow{\\text{Thm 10.6(c)}} x \\in \\mathbb{Z}',
            reason: 'By the Monic Rational Root Theorem (Thm 10.6(c)), every rational root of a monic polynomial in $\\mathbb{Z}[X]$ is an integer.',
            highlight: true,
          },
        ],
        math: [
          'P(X) := X^{2014} - X^{2004} - m \\in \\mathbb{Z}[X] \\text{ monic}, \\qquad P(x) = 0 \\implies x \\in \\mathbb{Z}',
        ],
        note: 'Because the leading coefficient is $1$, clearing a reduced denominator $v \\ge 1$ in $x = u/v$ forces $v \\mid 1$, eliminating non-integer fractions and forcing $x \\in \\mathbb{Z}$ (the same argument also works on $X^{2009} - X^{2004} - n$).',
        isKeyManipulation: true,
        tag: 'l2.2-int',
        chips: [{ text: 'Monic RRT ⇒ x ∈ ℤ', tone: 'green', tag: 'l2.2-int' }],
      },
    ],
    takeaway:
      'A reliable two-step strategy for proving $x \\in \\mathbb{Z}$ from polynomial power relations: first establish $x \\in \\mathbb{Q}$ using algebraic ratios and Bézout on exponents, then promote $x \\in \\mathbb{Q}$ to $x \\in \\mathbb{Z}$ via the Monic Rational Root Theorem (Thm 10.6(c)).',
    pitfall:
      'Dividing $m = x^{2014} - x^{2004}$ by $n = x^{2009} - x^{2004}$ without isolating $n = 0$ risks division by zero. The hypothesis $x \\in \\mathbb{R}$ is genuinely needed there: over $\\mathbb{C}$, $x = e^{2\\pi i/5}$ makes both differences $0 \\in \\mathbb{Z}$ yet $x \\notin \\mathbb{Z}$.\n\nAlso avoid stopping at $x \\in \\mathbb{Q}$: invoking the Monic Rational Root Theorem is essential to conclude $x \\in \\mathbb{Z}$.',
    relations: [
      { kind: 'requires', target: '10/lem-10.20' },
      { kind: 'requires', target: '10/thm-10.6' },
    ],
  },
  {
    id: 'l2.3',
    chapter: 10,
    badge: 'L2.3',
    title: 'Periodic Zero Divisibility in Linear Recurrences (CMI 2012)',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'CMI 2012, B7',
    isPyq: true,
    priority: 'essential',
    page: 387,
    statement:
      'Let $a, b$ be integers, and define a sequence by $c_0 = 0$, $c_1$ any integer, and $c_{n+2} = a c_{n+1} + b c_n$ for all $n \\ge 0$. Let $k \\ge 1$ be any positive integer with $\\gcd(k, b) = 1$. Prove that $k \\mid c_n$ for infinitely many $n \\ge 0$.',
    hint:
      'Track consecutive residue pairs $(c_n, c_{n+1}) \\bmod k$ in $(\\mathbb{Z}/k\\mathbb{Z})^2$. Use Pigeonhole to find a repeat, then use $\\gcd(k, b) = 1$ to invert the recurrence step by step back to index $0$.',
    keyIdea:
      'Proving $k \\mid c_n$ for infinitely many $n$ starting from $c_0 = 0$ suggests showing that the sequence is purely periodic modulo $k$: tracking consecutive pairs $(c_n, c_{n+1}) \\bmod k$ forces a repeat by Pigeonhole, and $\\gcd(k, b) = 1$ makes the recurrence invertible so we can step backward to index $0$.',
    steps: [
      {
        label: '1. Pigeonhole on Finite State Pairs mod k',
        whyMove:
          'Each term $c_{n+2} \\bmod k$ depends solely on the two preceding residues $(c_n, c_{n+1}) \\bmod k$; since only $k^2$ such residue pairs exist, Pigeonhole forces a repeat within the first $k^2 + 1$ steps.',
        lines: [
          {
            math: 'u_n := (c_n \\bmod k,\\; c_{n+1} \\bmod k) \\in (\\mathbb{Z}/k\\mathbb{Z})^2 \\qquad \\bigl(|(\\mathbb{Z}/k\\mathbb{Z})^2| = k^2\\bigr)',
            reason: 'Pack consecutive residue pairs into a finite state space of size $k^2$.',
          },
          {
            math: '\\text{Among } u_0, u_1, \\dots, u_{k^2} \\; (k^2 + 1 \\text{ pairs}),\\; \\exists\\, 0 \\le n_1 < n_2 \\le k^2:\\; u_{n_1} = u_{n_2}',
            reason: 'Apply the Pigeonhole Principle to force two identical state pairs.',
          },
          {
            math: 'd := n_2 - n_1 \\ge 1 \\implies u_{n_1} = u_{n_1+d}',
            reason: 'Record the positive shift $d \\ge 1$ giving eventual periodicity from index $n_1$ onward.',
            highlight: true,
          },
        ],
        math: [
          'u_n := (c_n \\bmod k,\\; c_{n+1} \\bmod k) \\in (\\mathbb{Z}/k\\mathbb{Z})^2 \\quad (k^2 \\text{ total states})',
        ],
        note: 'Because $(\\mathbb{Z}/k\\mathbb{Z})^2$ has only $k^2$ elements, among the $k^2 + 1$ state pairs $u_0, u_1, \\dots, u_{k^2}$ two must coincide: $u_{n_1} = u_{n_2}$ for some $0 \\le n_1 < n_2 \\le k^2$. Set $d := n_2 - n_1 \\ge 1$.',
        tag: 'l2.3-php',
        chips: [{ text: 'k² + 1 pairs ⇒ u(n₁) = u(n₁+d)', tone: 'blue', tag: 'l2.3-php' }],
      },
      {
        label: '2. Invert b mod k to Run the Recurrence Backward',
        whyMove:
          'Eventual periodicity $u_{n_1} = u_{n_1+d}$ does not guarantee that $c_0 = 0$ ever repeats if $n_1 > 0$; use the hypothesis $\\gcd(k, b) = 1$ to invert $b \\bmod k$ so every state pair uniquely determines its predecessor.',
        lines: [
          {
            math: '\\gcd(k, b) = 1 \\xRightarrow{\\text{Thm 4.5}} \\exists\\, b^{-1} \\in \\mathbb{Z} \\text{ with } b \\cdot b^{-1} \\equiv 1 \\pmod{k}',
            reason: 'Coprimality guarantees a modular inverse $b^{-1} \\bmod k$.',
          },
          {
            math: 'c_{n+2} = a c_{n+1} + b c_n \\implies c_n \\equiv b^{-1}(c_{n+2} - a c_{n+1}) \\pmod{k}',
            reason: 'Solve the recurrence for $c_n \\bmod k$ in terms of $(c_{n+1}, c_{n+2}) \\bmod k$, making the transition $u_n \\mapsto u_{n+1}$ injective.',
            highlight: true,
          },
        ],
        math: [
          '\\gcd(k, b) = 1 \\implies \\exists\\, b^{-1} \\bmod k: \\quad c_n \\equiv b^{-1}(c_{n+2} - a c_{n+1}) \\pmod{k}',
        ],
        note: 'Because $\\gcd(k, b) = 1$, $b$ has a modular inverse $b^{-1} \\bmod k$. Hence each pair $u_{n+1} = (c_{n+1}, c_{n+2}) \\bmod k$ uniquely determines the preceding pair $u_n = (c_n, c_{n+1}) \\bmod k$.',
        isKeyManipulation: true,
        tag: 'l2.3-back',
        chips: [{ text: '$\\gcd(k, b) = 1 \\implies$ reversible', tone: 'violet', tag: 'l2.3-back' }],
      },
      {
        label: '3. Rewind to Pure Periodicity Starting at Index 0',
        whyMove:
          'Use backward determinism from Step 2 to peel off the pre-period $n_1$ one step at a time until $u_0 = u_d$, turning eventual periodicity into pure periodicity starting right at $c_0 = 0$.',
        lines: [
          {
            math: 'u_n = u_{n+d} \\xRightarrow{\\text{Step 2}} u_{n-1} = u_{n+d-1} \\qquad (\\forall n \\ge 1)',
            reason: 'Reversibility of the state transition lets us step both indices down by $1$.',
          },
          {
            math: 'u_{n_1} = u_{n_1+d} \\implies u_{n_1-1} = u_{n_1+d-1} \\implies \\dots \\implies u_0 = u_d',
            reason: 'Repeat the backward step $n_1$ times to reach index $0$.',
          },
          {
            math: 'u_{n+d} = u_n \\qquad (\\forall n \\ge 0)',
            reason: 'Forward induction from $u_0 = u_d$ via the recurrence establishes pure periodicity with period $d$.',
            highlight: true,
          },
        ],
        math: [
          'u_{n_1} = u_{n_1+d} \\implies u_{n_1-1} = u_{n_1+d-1} \\implies \\dots \\implies u_0 = u_d',
        ],
        note: 'Stepping backward $n_1$ times from $u_{n_1} = u_{n_1+d}$ reaches $u_0 = u_d$, and stepping forward by induction gives $u_{n+d} = u_n$ for all $n \\ge 0$ (pure periodicity with no pre-period tail).',
        isKeyManipulation: true,
        tag: 'l2.3-pure',
        chips: [{ text: 'Purely periodic: uₙ₊d = uₙ', tone: 'green', tag: 'l2.3-pure' }],
      },
      {
        label: '4. Harvest Infinitely Many Multiples of k',
        lines: [
          {
            math: '\\forall m \\ge 0:\\; u_{md} = u_0 \\implies c_{md} \\equiv c_0 = 0 \\pmod{k}',
            reason: 'Read off the first coordinate of $u_{md} = u_0$ for every nonnegative integer $m$.',
          },
          {
            math: 'k \\mid c_{md} \\qquad (\\forall m \\in \\mathbb{Z}_{\\ge 0})',
            reason: 'Since $d \\ge 1$, the indices $n = 0, d, 2d, 3d, \\dots$ provide infinitely many terms divisible by $k$.',
            highlight: true,
          },
        ],
        math: [
          'c_{md} \\equiv c_0 = 0 \\pmod{k} \\implies k \\mid c_{md} \\quad (\\forall m \\ge 0)',
        ],
        note: 'In particular, $c_{md} \\equiv c_0 = 0 \\pmod{k}$ for every integer $m \\ge 0$, producing infinitely many indices $n = md$ with $k \\mid c_n$.',
        tag: 'l2.3-done',
        chips: [{ text: 'k | c(md) for all m ≥ 0', tone: 'gold', tag: 'l2.3-done' }],
      },
    ],
    takeaway:
      'Whenever a linear recurrence modulo $k$ has its trailing coefficient coprime to $k$, the state-transition map on residue tuples is bijective, forcing pure periodicity from index $0$ with no pre-period.',
    pitfall:
      'Pigeonhole alone gives only eventual periodicity, $u_{i+d} = u_i$ for some $i \\ge 0$, which never guarantees that $c_0 = 0$ repeats until you rewind to index $0$ using $\\gcd(k, b) = 1$.\n\nWhen $\\gcd(k, b) > 1$, the statement actually fails: for $c_{n+2} = c_{n+1} + 2c_n$ with $c_0 = 0, c_1 = 1$, every $c_n$ with $n \\ge 1$ is odd, so $2 \\nmid c_n$ for all $n \\ge 1$.',
    relations: [
      { kind: 'requires', target: '10/thm-10.4' },
      { kind: 'motivates', target: '10/l2.8' },
    ],
  },
  {
    id: 'l2.4',
    chapter: 10,
    badge: 'L2.4',
    title: 'Integer Polynomial Vanishing at i + ω (ISI UGB 2020)',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGB 2020, Q1',
    isPyq: true,
    page: 387,
    statement:
      'Let $i = \\sqrt{-1}$ and let $\\omega = e^{2\\pi i/3}$ be a primitive cube root of unity (so $\\omega^2 + \\omega + 1 = 0$). Construct a nonzero polynomial $f(x) \\in \\mathbb{Z}[x]$ such that $f(i + \\omega) = 0$.',
    hint:
      'Set $\\alpha = i + \\omega$, isolate $i = \\alpha - \\omega$, and square both sides to eliminate $i$ via $i^2 = -1$. Use $\\omega^2 = -\\omega - 1$ to solve linearly for $\\omega$ in terms of $\\alpha$, then plug back into $\\omega^2 + \\omega + 1 = 0$.',
    keyIdea:
      'Rather than expanding high powers of $\\alpha = i + \\omega$, isolate $i = \\alpha - \\omega$ and square once to eliminate $i$ via $i^2 = -1$; replacing $\\omega^2 = -\\omega - 1$ then turns the equation linear in $\\omega$, expressing $\\omega$ rationally in $\\alpha$ for substitution back into $\\omega^2 + \\omega + 1 = 0$.',
    steps: [
      {
        label: '1. Isolate i and Square to Eliminate It',
        whyMove:
          'Because $i$ satisfies the pure quadratic $i^2 = -1$, isolating $i = \\alpha - \\omega$ and squaring once eliminates $i$ cleanly, leaving an algebraic relation in $\\alpha$ and $\\omega$ alone.',
        lines: [
          {
            math: '\\alpha := i + \\omega \\implies i = \\alpha - \\omega',
            reason: 'Move $\\omega$ to the left so $i$ stands alone on one side of the equation.',
          },
          {
            math: 'i^2 = (\\alpha - \\omega)^2 \\implies -1 = \\alpha^2 - 2\\alpha\\omega + \\omega^2',
            reason: 'Square both sides and substitute $i^2 = -1$ to leave an algebraic relation involving only $\\alpha$ and $\\omega$.',
            highlight: true,
          },
        ],
        math: [
          '\\alpha = i + \\omega \\implies i = \\alpha - \\omega \\implies -1 = \\alpha^2 - 2\\alpha\\omega + \\omega^2',
        ],
        note: 'Isolating $i = \\alpha - \\omega$ and squaring uses $i^2 = -1$ to eliminate $i$ in one step, leaving an equation involving only $\\alpha$ and $\\omega$.',
        tag: 'l2.4-iso',
        chips: [{ text: 'i = α − ω ⇒ square', tone: 'blue', tag: 'l2.4-iso' }],
      },
      {
        label: '2. Replace ω² = −ω − 1 to Express ω Rationally in α',
        whyMove:
          'Use the defining relation $\\omega^2 + \\omega + 1 = 0$ to lower $\\omega^2$ to $-\\omega - 1$; the constant $-1$ cancels on both sides, turning the relation linear in $\\omega$ and isolating $(2\\alpha + 1)\\omega = \\alpha^2$.',
        lines: [
          {
            math: '\\omega^2 + \\omega + 1 = 0 \\implies \\omega^2 = -\\omega - 1',
            reason: 'Express $\\omega^2$ linearly in $\\omega$ from the minimal polynomial of the primitive cube root of unity.',
          },
          {
            math: '-1 = \\alpha^2 - 2\\alpha\\omega + (-\\omega - 1) \\implies 0 = \\alpha^2 - (2\\alpha + 1)\\omega',
            reason: 'Substitute $\\omega^2 = -\\omega - 1$ into Step 1 and cancel $-1$ from both sides.',
          },
          {
            math: '(2\\alpha + 1)\\omega = \\alpha^2 \\qquad \\bigl(\\text{note } 2\\alpha + 1 = (2 + \\sqrt{3})i \\neq 0\\bigr)',
            reason: 'Isolate $(2\\alpha + 1)\\omega = \\alpha^2$ while keeping denominators clear for the next step.',
            highlight: true,
          },
        ],
        math: [
          '-1 = \\alpha^2 - 2\\alpha\\omega + (-\\omega - 1) \\implies (2\\alpha + 1)\\omega = \\alpha^2',
        ],
        note: 'Substituting $\\omega^2 = -\\omega - 1$ cancels $-1$ from both sides and leaves $(2\\alpha + 1)\\omega = \\alpha^2$. Notice $2\\alpha + 1 = 2i + (2\\omega + 1) = (2 + \\sqrt{3})i \\neq 0$.',
        isKeyManipulation: true,
        tag: 'l2.4-lin',
        chips: [{ text: '(2α + 1)ω = α²', tone: 'violet', tag: 'l2.4-lin' }],
      },
      {
        label: '3. Substitute into (2α + 1)²(ω² + ω + 1) = 0',
        whyMove:
          'Multiply $\\omega^2 + \\omega + 1 = 0$ by $(2\\alpha + 1)^2$ before substituting $(2\\alpha + 1)\\omega = \\alpha^2$ so denominators clear cleanly and $\\omega$ disappears in a single step.',
        lines: [
          {
            math: '(2\\alpha + 1)^2(\\omega^2 + \\omega + 1) = \\bigl((2\\alpha + 1)\\omega\\bigr)^2 + (2\\alpha + 1)\\bigl((2\\alpha + 1)\\omega\\bigr) + (2\\alpha + 1)^2 = 0',
            reason: 'Scale the quadratic relation for $\\omega$ by $(2\\alpha + 1)^2$ so every copy of $\\omega$ appears as $(2\\alpha + 1)\\omega$.',
          },
          {
            math: '\\alpha^4 + (2\\alpha + 1)\\alpha^2 + (2\\alpha + 1)^2 = 0',
            reason: 'Substitute $(2\\alpha + 1)\\omega = \\alpha^2$ to eliminate $\\omega$ and obtain a monic quartic relation in $\\alpha$.',
            highlight: true,
          },
        ],
        math: [
          '\\bigl((2\\alpha + 1)\\omega\\bigr)^2 + (2\\alpha + 1)\\bigl((2\\alpha + 1)\\omega\\bigr) + (2\\alpha + 1)^2 = 0',
          '\\alpha^4 + (2\\alpha + 1)\\alpha^2 + (2\\alpha + 1)^2 = 0',
        ],
        note: 'Multiplying $\\omega^2 + \\omega + 1 = 0$ by $(2\\alpha + 1)^2$ and substituting $(2\\alpha + 1)\\omega = \\alpha^2$ clears denominators and yields a monic degree-$4$ polynomial equation in $\\alpha$ with integer coefficients.',
        isKeyManipulation: true,
        tag: 'l2.4-sub',
        chips: [{ text: 'Substitute (2α+1)ω = α²', tone: 'green', tag: 'l2.4-sub' }],
      },
      {
        label: '4. Expand to Obtain the Monic Quartic f(x)',
        lines: [
          {
            math: 'f(x) := x^4 + (2x^3 + x^2) + (4x^2 + 4x + 1) = x^4 + 2x^3 + 5x^2 + 4x + 1 \\in \\mathbb{Z}[x]',
            reason: 'Expand both products and collect like powers of $x$ to read off the integer coefficients.',
          },
          {
            math: 'f(i + \\omega) = 0, \\qquad [\\mathbb{Q}(i + \\omega) : \\mathbb{Q}] = [\\mathbb{Q}(i, \\sqrt{3}) : \\mathbb{Q}] = 4 \\implies f = m_{i + \\omega}',
            reason: 'Confirm $f \\in \\mathbb{Z}[x]$ is nonzero with $f(i + \\omega) = 0$; moreover $\\omega = \\alpha^2/(2\\alpha + 1) \\in \\mathbb{Q}(\\alpha)$ yields $i = \\alpha - \\omega \\in \\mathbb{Q}(\\alpha)$ and $\\sqrt{3} = -i(2\\omega + 1) \\in \\mathbb{Q}(\\alpha)$, so $\\sqrt{3} \\notin \\mathbb{Q}(i)$ forces $[\\mathbb{Q}(\\alpha) : \\mathbb{Q}] = 4$ and $f = m_{i + \\omega}$.',
            highlight: true,
          },
        ],
        math: [
          'f(x) = x^4 + (2x^3 + x^2) + (4x^2 + 4x + 1) = x^4 + 2x^3 + 5x^2 + 4x + 1',
        ],
        note: 'Direct evaluation confirms $f(i + \\omega) = 0$. Moreover, Step 2 gives $\\omega = \\alpha^2/(2\\alpha + 1) \\in \\mathbb{Q}(\\alpha)$, so $i \\in \\mathbb{Q}(\\alpha)$ as well.\n\nBecause $\\sqrt{3} \\notin \\mathbb{Q}(i)$, we have $[\\mathbb{Q}(\\alpha) : \\mathbb{Q}] = [\\mathbb{Q}(i, \\sqrt{3}) : \\mathbb{Q}] = 4$, proving that $f$ is in fact the minimal polynomial of $i + \\omega$.',
        tag: 'l2.4-exp',
        chips: [{ text: 'x⁴ + 2x³ + 5x² + 4x + 1', tone: 'gold', tag: 'l2.4-exp' }],
      },
    ],
    takeaway:
      'To construct an integer polynomial vanishing at a sum $\\alpha = \\beta + \\gamma$ of two quadratic algebraic numbers, isolate one summand, apply its quadratic relation, solve linearly for the other summand, and substitute into the second quadratic relation.',
    pitfall:
      'Squaring $\\alpha = i + \\omega$ directly without isolating $i$ mixes $i$, $\\omega$, and $i\\omega$ across multiple steps and invites sign slips.\n\nAlso verify $2\\alpha + 1 \\neq 0$ before writing $\\omega = \\alpha^2 / (2\\alpha + 1)$, or bypass division altogether by multiplying $\\omega^2 + \\omega + 1 = 0$ by $(2\\alpha + 1)^2$ as in Step 3.',
    relations: [
      { kind: 'requires', target: '10/def-10.17' },
      { kind: 'requires', target: '10/thm-10.18' },
    ],
  },
  {
    id: 'l2.5',
    chapter: 10,
    badge: 'L2.5',
    title: 'Parity Obstruction to Integer Roots (ISI Sample UGB)',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI 2016 Sample UGB, Q29',
    isPyq: true,
    priority: 'essential',
    page: 388,
    statement:
      'Let $P(x) \\in \\mathbb{Z}[x]$ be a monic polynomial such that both $P(0)$ and $P(1)$ are odd integers. Prove that $P(x) = 0$ has no integer root (in fact, no rational root).',
    hint:
      'Evaluate $P(r) \\bmod 2$ for an arbitrary integer $r$: since $r \\equiv 0$ or $1 \\pmod{2}$, compare $P(r) \\pmod{2}$ against $P(0)$ and $P(1)$ via Theorem 10.4, then apply the Monic Rational Root Theorem.',
    keyIdea:
      'When asked to rule out integer roots of $P \\in \\mathbb{Z}[x]$ given only the parities of $P(0)$ and $P(1)$, working modulo $2$ is the natural first check: every integer $r$ is congruent to $0$ or $1$ modulo $2$, so $P(r) \\equiv P(r \\bmod 2) \\equiv 1 \\pmod{2}$ can never vanish.',
    steps: [
      {
        label: '1. Split Any Candidate Integer Root by Parity',
        whyMove:
          'Since we are given only the parities of $P(0)$ and $P(1)$, reduce the problem modulo $2$, where every integer falls into one of two residue classes: $0 \\pmod{2}$ or $1 \\pmod{2}$.',
        lines: [
          {
            math: 'r \\in \\mathbb{Z} \\implies r \\equiv 0 \\pmod{2} \\quad \\text{or} \\quad r \\equiv 1 \\pmod{2}',
            reason: 'Partition all integers into even and odd residue classes modulo $2$.',
          },
          {
            math: 'P(0) \\equiv 1 \\pmod{2} \\quad \\text{and} \\quad P(1) \\equiv 1 \\pmod{2}',
            reason: 'Restate the given oddness hypothesis on $P(0)$ and $P(1)$ as congruences modulo $2$.',
            highlight: true,
          },
        ],
        math: [
          'r \\in \\mathbb{Z} \\implies r \\equiv 0 \\pmod{2} \\quad \\text{or} \\quad r \\equiv 1 \\pmod{2}',
        ],
        note: 'Every integer $r$ falls into one of two residue classes modulo $2$: either $r$ is even ($r \\equiv 0 \\pmod{2}$) or $r$ is odd ($r \\equiv 1 \\pmod{2}$).',
        tag: 'l2.5-par',
        chips: [{ text: 'r ≡ 0 or 1 (mod 2)', tone: 'blue', tag: 'l2.5-par' }],
      },
      {
        label: '2. Apply Master Law Modulo 2',
        whyMove:
          'Apply Theorem 10.4 modulo $2$ to compare $P(r)$ against $P(0)$ or $P(1)$: because $P(r)$ must be odd in both branches while $0$ is even, no integer root can exist.',
        lines: [
          {
            math: 'r \\equiv 0 \\pmod{2} \\xRightarrow{\\text{Thm 10.4}} P(r) \\equiv P(0) \\equiv 1 \\pmod{2}',
            reason: 'For even $r$, $2 \\mid (r - 0) \\mid (P(r) - P(0))$ forces $P(r)$ to be odd.',
          },
          {
            math: 'r \\equiv 1 \\pmod{2} \\xRightarrow{\\text{Thm 10.4}} P(r) \\equiv P(1) \\equiv 1 \\pmod{2}',
            reason: 'For odd $r$, $2 \\mid (r - 1) \\mid (P(r) - P(1))$ likewise forces $P(r)$ to be odd.',
          },
          {
            math: '\\forall r \\in \\mathbb{Z}:\\; P(r) \\equiv 1 \\not\\equiv 0 \\pmod{2} \\implies P(r) \\neq 0',
            reason: 'Because $0$ is even, $P(r)$ can never vanish for any integer $r$.',
            highlight: true,
          },
        ],
        math: [
          'r \\equiv 0 \\pmod{2} \\implies P(r) \\equiv P(0) \\equiv 1 \\pmod{2}',
          'r \\equiv 1 \\pmod{2} \\implies P(r) \\equiv P(1) \\equiv 1 \\pmod{2}',
        ],
        note: 'By Theorem 10.4, $r \\equiv b \\pmod{2}$ implies $P(r) \\equiv P(b) \\pmod{2}$. In both parity cases $P(r)$ is odd, whereas $0$ is even, so $P(r) \\neq 0$ for every $r \\in \\mathbb{Z}$.',
        isKeyManipulation: true,
        tag: 'l2.5-mod2',
        chips: [{ text: 'P(r) ≡ 1 ≢ 0 (mod 2)', tone: 'green', tag: 'l2.5-mod2' }],
      },
      {
        label: '3. Extend to All Rational Roots via Monic RRT',
        lines: [
          {
            math: 'P \\in \\mathbb{Z}[x] \\text{ monic} \\xRightarrow{\\text{Thm 10.6(c)}} \\text{every rational root of } P \\text{ lies in } \\mathbb{Z}',
            reason: 'Invoke the Monic Rational Root Theorem (Thm 10.6(c)) to rule out non-integer rational fractions.',
          },
          {
            math: '\\text{Step 2 rules out all } r \\in \\mathbb{Z} \\implies P(x) = 0 \\text{ has no integer (or rational) root}',
            reason: 'Combine the parity obstruction (which already rules out all integer roots even without monicity) with Theorem 10.6(c) to rule out all rational roots as well.',
            highlight: true,
          },
        ],
        math: [
          'P(r) \\neq 0 \\; (\\forall r \\in \\mathbb{Z}) \\quad \\text{and} \\quad P \\text{ monic} \\implies P \\text{ has no rational root}',
        ],
        note: 'Because $P$ is monic, any rational root would have to be an integer by Theorem 10.6(c), so $P$ has no rational roots either. Note that even without monicity, $P(0)$ and $P(1)$ odd already rules out all integer roots.',
        tag: 'l2.5-rrt',
        chips: [{ text: 'No integer (or rational) root', tone: 'gold', tag: 'l2.5-rrt' }],
      },
    ],
    takeaway:
      'Before testing specific factors or bounding roots of $P \\in \\mathbb{Z}[X]$, check $P(0)$ and $P(1)$ modulo $2$: if both are odd, $P$ has no integer roots, and if $P$ is monic, no rational roots either.',
    pitfall:
      'First, having $P(0)$ and $P(1)$ both odd does not imply $P$ is irreducible over $\\mathbb{Q}$. For degree $\\ge 4$, $(X^2 + X + 1)^2$ is monic with $P(0) = 1$ and $P(1) = 9$ both odd yet reducible in $\\mathbb{Z}[X]$.\n\nSecond, remember that monicity is needed to exclude fractional rational roots: $2X - 1$ has $P(0) = -1$ and $P(1) = 1$ both odd yet vanishes at $X = \\frac{1}{2}$.',
    relations: [
      { kind: 'requires', target: '10/thm-10.4' },
      { kind: 'requires', target: '10/thm-10.6' },
    ],
  },
  {
    id: 'l2.6',
    chapter: 10,
    badge: 'L2.6',
    title: 'Unique Irrational Root of x⁵ + x = 10 (ISI Sample UGB)',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI 2016 Sample UGB, Q46(c)',
    isPyq: true,
    page: 388,
    statement:
      'Prove that the equation $x^5 + x = 10$ has a unique real root $r$, and prove that $r$ is irrational.',
    hint:
      'Check that $g(x) = x^5 + x - 10$ is strictly increasing on $\\mathbb{R}$ and evaluate $g(1)$ and $g(2)$ to pin the unique real root $r$ strictly inside $(1, 2)$. Why does that immediately imply $r \\notin \\mathbb{Q}$ by Theorem 10.6(c)?',
    keyIdea:
      'Testing all divisors of $10$ works, but spotting that $g(x) = x^5 + x - 10$ is strictly increasing with $g(1) < 0 < g(2)$ is cleaner: this proves both existence and uniqueness of the real root $r$ and traps it in $(1, 2)$, where it cannot be an integer and hence cannot be rational by the Monic Rational Root Theorem.',
    steps: [
      {
        label: '1. Existence and Uniqueness via Calculus',
        whyMove:
          'Move $10$ to one side to define $g(x) = x^5 + x - 10$; checking the derivative $g\'(x) = 5x^4 + 1 > 0$ on $\\mathbb{R}$ establishes strict monotonicity so both existence (by IVT) and uniqueness of the real root $r$ follow together.',
        lines: [
          {
            math: 'g(x) := x^5 + x - 10 \\implies \\lim_{x \\to -\\infty} g(x) = -\\infty,\\quad \\lim_{x \\to +\\infty} g(x) = +\\infty',
            reason: 'Continuity and opposite signs at $\\pm\\infty$ guarantee at least one real root by the Intermediate Value Theorem.',
          },
          {
            math: 'g\'(x) = 5x^4 + 1 \\ge 1 > 0 \\quad (\\forall x \\in \\mathbb{R}) \\implies g \\text{ is strictly increasing on } \\mathbb{R}',
            reason: 'A strictly positive derivative ensures $g$ crosses $0$ at most once on $\\mathbb{R}$.',
          },
          {
            math: '\\exists!\\, r \\in \\mathbb{R} \\text{ such that } g(r) = 0',
            reason: 'Combine IVT and strict monotonicity to establish a unique real root $r$.',
            highlight: true,
          },
        ],
        math: [
          'g(x) := x^5 + x - 10, \\qquad g\'(x) = 5x^4 + 1 \\ge 1 > 0 \\quad (\\forall x \\in \\mathbb{R})',
        ],
        note: 'Because $g$ is continuous with $\\lim_{x \\to -\\infty} g(x) = -\\infty$, $\\lim_{x \\to +\\infty} g(x) = +\\infty$, and $g\'(x) > 0$ everywhere, the Intermediate Value Theorem and strict monotonicity guarantee a unique real root $r$.',
        isKeyManipulation: true,
        tag: 'l2.6-uniq',
        chips: [{ text: 'g′(x) = 5x⁴ + 1 > 0', tone: 'blue', tag: 'l2.6-uniq' }],
      },
      {
        label: '2. Trap r Strictly Between 1 and 2',
        whyMove:
          'Because $g$ is strictly increasing, a sign change between two consecutive integers traps the unique real root $r$ strictly between them, ruling out integrality in one step.',
        lines: [
          {
            math: 'g(1) = 1^5 + 1 - 10 = -8 < 0, \\qquad g(2) = 2^5 + 2 - 10 = 24 > 0',
            reason: 'Evaluate $g$ at the consecutive integers $1$ and $2$ to identify a sign change.',
          },
          {
            math: 'g(1) < g(r) = 0 < g(2) \\text{ and } g \\text{ strictly increasing} \\implies 1 < r < 2 \\implies r \\notin \\mathbb{Z}',
            reason: 'No integer lies strictly between $1$ and $2$, proving that $r$ is not an integer.',
            highlight: true,
          },
        ],
        math: [
          'g(1) = 1 + 1 - 10 = -8 < 0 < 24 = 32 + 2 - 10 = g(2) \\implies 1 < r < 2',
        ],
        note: 'Since $g(1) < 0 < g(2)$ and $g$ is strictly increasing, the unique real root satisfies $1 < r < 2$, which implies directly that $r$ is not an integer.',
        isKeyManipulation: true,
        tag: 'l2.6-trap',
        chips: [{ text: '1 < r < 2 ⇒ r ∉ ℤ', tone: 'violet', tag: 'l2.6-trap' }],
      },
      {
        label: '3. Monic Rational Root Theorem Forces Irrationality',
        whyMove:
          'Because $g(x) = x^5 + x - 10$ is monic with integer coefficients, Theorem 10.6(c) upgrades $r \\notin \\mathbb{Z}$ directly to $r \\notin \\mathbb{Q}$.',
        lines: [
          {
            math: 'g(x) = x^5 + x - 10 \\in \\mathbb{Z}[x] \\text{ is monic}, \\qquad g(r) = 0',
            reason: 'Verify both hypotheses (monic and integer coefficients) required by Theorem 10.6(c).',
          },
          {
            math: 'r \\notin \\mathbb{Z} \\xRightarrow{\\text{Thm 10.6(c)}} r \\notin \\mathbb{Q} \\quad (\\text{unique real root } r \\text{ is irrational})',
            reason: 'Every rational root of a monic integer polynomial is an integer, so $r \\in (1, 2)$ must be irrational.',
            highlight: true,
          },
        ],
        math: [
          'g(x) = x^5 + x - 10 \\in \\mathbb{Z}[x] \\text{ monic}, \\quad g(r) = 0, \\quad r \\notin \\mathbb{Z} \\implies r \\notin \\mathbb{Q}',
        ],
        note: 'By Theorem 10.6(c), any rational root of a monic integer polynomial must be an integer. Since $r \\in (1, 2)$ is not an integer, $r$ must be irrational.',
        isKeyManipulation: true,
        tag: 'l2.6-irrat',
        chips: [{ text: 'r irrational (Q.E.D.)', tone: 'green', tag: 'l2.6-irrat' }],
      },
    ],
    takeaway:
      'Instead of testing every divisor of the constant term, bracket a real root of a monic $\\mathbb{Z}[X]$ polynomial between two consecutive integers: lying strictly inside $(k, k + 1)$ rules out integrality and hence rationality at once.',
    pitfall:
      'Checking only $g(1) < 0 < g(2)$ proves existence of a root in $(1, 2)$, not uniqueness. Without showing $g\'(x) = 5x^4 + 1 > 0$ on $\\mathbb{R}$, another real root outside $(1, 2)$ is not ruled out.\n\nAlso remember that $r \\in (1, 2) \\implies r \\notin \\mathbb{Q}$ relies strictly on $X^5 + X - 10$ being monic in $\\mathbb{Z}[X]$.',
    relations: [
      { kind: 'requires', target: '10/thm-10.6' },
    ],
  },
  {
    id: 'l2.7',
    chapter: 10,
    badge: 'L2.7',
    title: 'Distinct Integer Roots of X³ − X + n = 0 (ISI UGA 2019)',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGA 2019, Q28',
    isPyq: true,
    priority: 'essential',
    page: 389,
    statement:
      'The number of integers $n$ for which the polynomial $X^3 - X + n = 0$ has three distinct integer roots is:\n(A) $0$  (B) $1$  (C) $2$  (D) infinitely many.',
    hint:
      'Let $r_1, r_2, r_3 \\in \\mathbb{Z}$ be the three distinct roots and write Vieta’s formulas for $r_1 + r_2 + r_3$ and $r_1 r_2 + r_2 r_3 + r_3 r_1$. Compute $r_1^2 + r_2^2 + r_3^2$ from those two symmetric sums to bound all three roots.',
    keyIdea:
      'Because the $X^2$ coefficient is $0$ and the $X$ coefficient is $-1$, Vieta’s formulas fix both the sum and pairwise sum of the three integer roots; computing $r_1^2 + r_2^2 + r_3^2 = e_1^2 - 2e_2 = 2$ restricts every root to $\\{-1, 0, 1\\}$ and leaves only $n = 0$.',
    steps: [
      {
        label: '1. Write Vieta’s Elementary Symmetric Sums',
        whyMove:
          'The unknown parameter $n$ sits solely in the constant term while the $X^2$ and $X$ coefficients are fixed at $0$ and $-1$; extract Vieta’s formulas for the three roots so those two fixed coefficients constrain the roots independently of $n$.',
        lines: [
          {
            math: 'X^3 + 0X^2 - X + n = (X - r_1)(X - r_2)(X - r_3) \\qquad (r_1, r_2, r_3 \\in \\mathbb{Z} \\text{ distinct})',
            reason: 'Factor the monic cubic over $\\mathbb{Z}$ via Theorem 10.3(c) for its three distinct integer roots.',
          },
          {
            math: 'e_1 := r_1 + r_2 + r_3 = 0, \\qquad e_2 := r_1 r_2 + r_2 r_3 + r_3 r_1 = -1, \\qquad e_3 := r_1 r_2 r_3 = -n',
            reason: 'Match coefficients of $X^2$, $X$, and $1$ to read off Vieta’s elementary symmetric sums.',
            highlight: true,
          },
        ],
        math: [
          'r_1 + r_2 + r_3 = 0, \\qquad r_1 r_2 + r_2 r_3 + r_3 r_1 = -1, \\qquad r_1 r_2 r_3 = -n',
        ],
        note: 'For three distinct integer roots $r_1 < r_2 < r_3$ of $X^3 + 0X^2 - X + n = 0$, Vieta’s formulas fix the sum $e_1 = 0$ and the pairwise product sum $e_2 = -1$, with $n = -r_1 r_2 r_3$.',
        tag: 'l2.7-vieta',
        chips: [{ text: 'e₁ = 0, e₂ = −1, e₃ = −n', tone: 'blue', tag: 'l2.7-vieta' }],
      },
      {
        label: '2. Compute the Sum of Squares r₁² + r₂² + r₃²',
        whyMove:
          'Because $e_1 = 0$ and $e_2 = -1$ do not depend on $n$, form $r_1^2 + r_2^2 + r_3^2 = e_1^2 - 2e_2$ to turn those sign-indefinite relations into a nonnegative upper bound on every $|r_i|$.',
        lines: [
          {
            math: 'r_1^2 + r_2^2 + r_3^2 = (r_1 + r_2 + r_3)^2 - 2(r_1 r_2 + r_2 r_3 + r_3 r_1) = e_1^2 - 2e_2',
            reason: 'Express the sum of squared roots in terms of $e_1$ and $e_2$ using the symmetric square identity.',
          },
          {
            math: 'r_1^2 + r_2^2 + r_3^2 = 0^2 - 2(-1) = 2',
            reason: 'Substitute $e_1 = 0$ and $e_2 = -1$ to pin the sum of three integer squares at $2$.',
            highlight: true,
          },
        ],
        math: [
          'r_1^2 + r_2^2 + r_3^2 = (r_1 + r_2 + r_3)^2 - 2(r_1 r_2 + r_2 r_3 + r_3 r_1) = 0^2 - 2(-1) = 2',
        ],
        note: 'Using the identity $\\sum r_i^2 = e_1^2 - 2e_2$ gives $r_1^2 + r_2^2 + r_3^2 = 2$. Because each $r_i^2$ is a nonnegative integer, every root must satisfy $|r_i| \\le 1$.',
        isKeyManipulation: true,
        tag: 'l2.7-sq',
        chips: [{ text: 'r₁² + r₂² + r₃² = 2', tone: 'green', tag: 'l2.7-sq' }],
      },
      {
        label: '3. Pin Down the Unique Root Triple and Value of n',
        whyMove:
          'A sum of three nonnegative integer squares equal to $2$ allows no integer of magnitude $\\ge 2$; list the surviving set $\\{-1, 0, 1\\}$, solve for $n$, and verify sufficiency explicitly.',
        lines: [
          {
            math: '\\forall i:\\; r_i^2 \\le r_1^2 + r_2^2 + r_3^2 = 2 \\implies r_i \\in \\{-1, 0, 1\\}',
            reason: 'Since $2^2 = 4 > 2$, every integer root must belong to the three-element set $\\{-1, 0, 1\\}$.',
          },
          {
            math: 'r_1, r_2, r_3 \\text{ distinct} \\implies \\{r_1, r_2, r_3\\} = \\{-1, 0, 1\\} \\implies n = -r_1 r_2 r_3 = 0',
            reason: 'Three distinct elements chosen from a $3$-element set must exhaust $\\{-1, 0, 1\\}$, pinning down $n = 0$.',
          },
          {
            math: '\\text{Verify: } X^3 - X + 0 = X(X - 1)(X + 1) \\implies \\text{count of } n \\text{ is } 1 \\text{ (Option B)}',
            reason: 'Confirm directly that $n = 0$ produces three distinct integer roots, giving $1$ valid integer $n$.',
            highlight: true,
          },
        ],
        math: [
          'r_i^2 \\le 2 \\implies r_i \\in \\{-1, 0, 1\\} \\implies \\{r_1, r_2, r_3\\} = \\{-1, 0, 1\\} \\implies n = -r_1 r_2 r_3 = 0',
        ],
        note: 'Since the three roots are distinct elements of $\\{-1, 0, 1\\}$, they must be $-1, 0, 1$, forcing $n = 0$. Checking $X^3 - X = X(X - 1)(X + 1)$ confirms this works, so there is exactly $1$ such integer $n$, giving Option (B).',
        isKeyManipulation: true,
        tag: 'l2.7-ans',
        chips: [
          { text: 'Unique n = 0', tone: 'violet', tag: 'l2.7-ans' },
          { text: 'Answer: (B) 1', tone: 'gold', tag: 'l2.7-ans' },
        ],
      },
    ],
    takeaway:
      'When an integer-root polynomial has fixed small $X^{n-1}$ and $X^{n-2}$ coefficients, computing $\\sum r_i^2 = e_1^2 - 2e_2$ bounds all roots simultaneously and narrows the search to a small finite set.',
    pitfall:
      'Watch both the sign of $e_2 = -1$ (so $e_1^2 - 2e_2 = +2$, not $-2$) and the necessity of verifying the final candidate: solving $r_1^2 + r_2^2 + r_3^2 = 2$ only gives a necessary condition, so confirm directly that $n = 0$ produces $X^3 - X = X(X - 1)(X + 1)$ with three distinct integer roots.',
    relations: [
      { kind: 'requires', target: '10/thm-10.3' },
    ],
  },
  {
    id: 'l2.8',
    chapter: 10,
    badge: 'L2.8',
    title: 'Lucas-Chebyshev Functional Equation on ℤ (ISI UGA 2022)',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGA 2022, Q6',
    isPyq: true,
    priority: 'essential',
    page: 390,
    statement:
      'Suppose $f : \\mathbb{Z} \\to \\mathbb{Z}$ satisfies $f(x)f(y) = f(x + y) + f(x - y)$ for all $x, y \\in \\mathbb{Z}$, and $f(1) = 3$. Then $f(7)$ equals:\n(A) $123$  (B) $322$  (C) $843$  (D) $2207$.',
    hint:
      'Plug $y = 0$ (with $x = 1$) into $f(x)f(y) = f(x + y) + f(x - y)$ to find $f(0)$, then set $y = 1$ to derive a second-order linear recurrence for $f(n)$ and step up to $f(7)$.',
    keyIdea:
      'In a functional equation of the form $f(x)f(y) = f(x + y) + f(x - y)$ with $f(1) = 3$, substituting $y = 0$ and $y = 1$ is the natural entry point: $y = 0$ pins down $f(0) = 2$, and $y = 1$ yields the linear recurrence $f(n + 1) = 3f(n) - f(n - 1)$ leading straight to $f(7)$.',
    steps: [
      {
        label: '1. Set y = 0 to Determine f(0)',
        whyMove:
          'To turn the functional equation into a recurrence starting from $f(1) = 3$, find $f(0)$ first; substituting $(x, y) = (1, 0)$ multiplies $f(0)$ by the known nonzero value $f(1) = 3$, pinning down $f(0) = 2$ uniquely without introducing an extraneous $f(0) = 0$ branch.',
        lines: [
          {
            math: 'f(x)f(y) = f(x + y) + f(x - y) \\xrightarrow{x = 1,\\; y = 0} f(1)f(0) = f(1) + f(1) = 2f(1)',
            reason: 'Specialize $(x, y) = (1, 0)$ so $f(1)$ appears linearly on both sides.',
          },
          {
            math: '3\\,f(0) = 6 \\implies f(0) = 2',
            reason: 'Divide safely by $f(1) = 3 \\neq 0$ to pin down the initial term $f(0) = 2$.',
            highlight: true,
          },
        ],
        math: [
          'f(1)f(0) = f(1) + f(1) \\implies 3 f(0) = 6 \\implies f(0) = 2',
        ],
        note: 'Setting $x = 1$ and $y = 0$ avoids dividing by an unknown $f(x)$: because $f(1) = 3 \\neq 0$, we immediately obtain $f(0) = 2$.',
        isKeyManipulation: true,
        tag: 'l2.8-f0',
        chips: [{ text: 'f(0) = 2', tone: 'blue', tag: 'l2.8-f0' }],
      },
      {
        label: '2. Set y = 1 to Extract the Chebyshev-Lucas Recurrence',
        whyMove:
          'Holding the shift fixed at $y = 1$ couples three consecutive values $f(n - 1), f(n), f(n + 1)$ into a constant-coefficient linear recurrence driven by $f(1) = 3$.',
        lines: [
          {
            math: 'f(n)f(1) = f(n + 1) + f(n - 1) \\qquad (x = n,\\; y = 1)',
            reason: 'Substitute $x = n$ and $y = 1$ into the functional equation for every integer $n$.',
          },
          {
            math: 'f(n + 1) = 3f(n) - f(n - 1) \\qquad (\\forall n \\ge 1)',
            reason: 'Substitute $f(1) = 3$ and isolate $f(n + 1)$ to obtain the second-order Chebyshev-Lucas recurrence.',
            highlight: true,
          },
        ],
        math: [
          'f(n)f(1) = f(n + 1) + f(n - 1) \\implies f(n + 1) = 3f(n) - f(n - 1)',
        ],
        note: 'Setting $x = n$ and $y = 1$ produces the linear recurrence $f(n + 1) = 3f(n) - f(n - 1)$, matching the Chebyshev polynomials $2T_n(3/2)$ and the even Lucas sequence $L_{2n} = \\phi^{2n} + \\phi^{-2n}$.',
        isKeyManipulation: true,
        tag: 'l2.8-rec',
        chips: [{ text: 'f(n+1) = 3f(n) − f(n−1)', tone: 'violet', tag: 'l2.8-rec' }],
      },
      {
        label: '3. March Forward to f(7)',
        whyMove:
          'Step the recurrence from $(f(0), f(1)) = (2, 3)$ up to $f(7)$, then cross-check the final value with the splitting identity $f(4)f(3) = f(7) + f(1)$ to guard against arithmetic slips on an MCQ.',
        lines: [
          {
            math: 'f(2) = 3(3) - 2 = 7, \\qquad f(3) = 3(7) - 3 = 18, \\qquad f(4) = 3(18) - 7 = 47',
            reason: 'Compute $f(2), f(3), f(4)$ sequentially from $f(0) = 2$ and $f(1) = 3$.',
          },
          {
            math: 'f(5) = 3(47) - 18 = 123, \\qquad f(6) = 3(123) - 47 = 322, \\qquad f(7) = 3(322) - 123 = 843',
            reason: 'Advance three more steps through the recurrence to obtain $f(7) = 843$.',
          },
          {
            math: '\\text{Check } (x = 4, y = 3):\\; f(4)f(3) - f(1) = 47 \\cdot 18 - 3 = 846 - 3 = 843 \\implies \\text{Option (C)}',
            reason: 'Independently verify $f(7) = 843$ using the original functional equation at $(4, 3)$.',
            highlight: true,
          },
        ],
        math: [
          'f(0) = 2,\\; f(1) = 3,\\; f(2) = 7,\\; f(3) = 18,\\; f(4) = 47',
          'f(5) = 3(47) - 18 = 123, \\quad f(6) = 3(123) - 47 = 322, \\quad f(7) = 3(322) - 123 = 843',
        ],
        note: 'Cross-check with $f(3)f(4) = f(7) + f(1)$: $18 \\cdot 47 = 846 = 843 + 3$, confirming $f(7) = 843$, which is Option (C).',
        isKeyManipulation: true,
        tag: 'l2.8-val',
        chips: [
          { text: 'Check: 18·47 − 3 = 843', tone: 'green', tag: 'l2.8-val' },
          { text: 'Answer: (C) 843', tone: 'gold', tag: 'l2.8-val' },
        ],
      },
    ],
    takeaway:
      'For multiplicative-additive recurrences on MCQ papers, cross-check the final term with a doubling or splitting identity such as $f(7) = f(3)f(4) - f(1)$ to verify every arithmetic step.',
    pitfall:
      'First, setting $x = y = 0$ gives $f(0)^2 = 2f(0)$, which admits the extraneous branch $f(0) = 0$. You rule it out only by substituting $x = 1, y = 0$ and using $f(1) = 3 \\neq 0$.\n\nSecond, watch for sign slips that turn $-f(n - 1)$ into $+f(n - 1)$, and do not stop early at $f(5) = 123$ or $f(6) = 322$, both planted as MCQ distractors.',
  },

  // =========================================================================
  // LEVEL 3: OLYMPIAD & CHALLENGE (5 items)
  // =========================================================================
  {
    id: 'l3.1',
    chapter: 10,
    badge: 'L3.1',
    title: 'Bounding Periodic Integer Points of P⁽ᵏ⁾(t) = t (IMO 2006 Q5)',
    kind: 'L3',
    stage: 'L3',
    mode: 'algebraic',
    source: 'IMO 2006, Problem 5',
    page: 390,
    bookFigure: 'Fig 10.7 · Cross-Divisibility & Shared Midpoint Mirror Lock for IMO 2006 Q5',
    statement:
      'Let $P(X) \\in \\mathbb{Z}[X]$ be a polynomial of degree $n > 1$, and let $k \\ge 1$ be a positive integer. Define $Q(X) := P(P(\\cdots P(X)\\cdots))$ ($k$ times). Prove that there are at most $n$ integers $t$ such that $Q(t) = t$.',
    hint:
      'Use Theorem 10.5 to reduce every integer solution of $P^{(k)}(t) = t$ to $P(P(t)) = t$. If a $2$-cycle $\\{t_0, t_1\\}$ exists, apply Theorem 10.4 between any periodic point $t$ and both $t_0, t_1$ to pin $t + P(t) = t_0 + t_1$.',
    keyIdea:
      'An arbitrary iterate $P^{(k)}(t) = t$ has degree $n^k$, so the first move is to invoke Theorem 10.5 to collapse every integer solution to $P(P(t)) = t$.\n\nIf a genuine $2$-cycle $\\{t_0, t_1\\}$ exists, cross-divisibility against $t_0$ and $t_1$ forces every periodic point $t$ to share the midpoint $P(t) + t = t_0 + t_1$, reducing the count to a degree-$n$ equation.',
    steps: [
      {
        label: '1. Collapse Every Solution to P(P(t)) = t via Thm 10.5',
        whyMove:
          'The polynomial $P^{(k)}(X) - X$ has degree $n^k$, far above $n$, so we exploit integer arithmetic first: WE 10.26 (from Thm 10.5) collapses every integer periodic point to a $1$-cycle or $2$-cycle satisfying $P(P(t)) = t$ regardless of $k$.',
        lines: [
          {
            math: 'S := \\{t \\in \\mathbb{Z} : P^{(k)}(t) = t\\}',
            reason: 'Name the set of integer solutions to $Q(t) = P^{(k)}(t) = t$.',
          },
          {
            math: '\\forall t \\in S:\\; \\text{minimal period is } 1 \\text{ or } 2 \\xRightarrow{\\text{Thm 10.5 / WE 10.26}} P(P(t)) = t',
            reason: 'Applying WE 10.26 (from Theorem 10.5), $t$ lies in a $1$-cycle ($P(t) = t$) or $2$-cycle ($P(P(t)) = t$); both obey $P(P(t)) = t$, eliminating the arbitrary iterate $k$.',
            highlight: true,
          },
        ],
        math: [
          'S := \\{t \\in \\mathbb{Z} : P^{(k)}(t) = t\\} \\implies \\forall t \\in S:\\; P(P(t)) = t',
        ],
        note: 'By WE 10.26 (from Theorem 10.5), every periodic integer point of $P$ has minimal period $1$ or $2$, so $P(P(t)) = t$ holds for every $t \\in S$ regardless of $k$.',
        isKeyManipulation: true,
        tag: 'l3.1-collapse',
        chips: [{ text: 'All t ∈ S satisfy P(P(t)) = t', tone: 'blue', tag: 'l3.1-collapse' }],
      },
      {
        label: '2. Case 1: Every t ∈ S Is a Fixed Point',
        whyMove:
          'Split according to whether $S$ contains any genuine $2$-cycle: when every $t \\in S$ is fixed by $P$, the degree-$n$ polynomial $P(X) - X$ bounds $|S|$ directly (using $n > 1$ to ensure it is nonzero).',
        lines: [
          {
            math: '\\forall t \\in S:\\; P(t) = t \\implies P(t) - t = 0',
            reason: 'Every element of $S$ is a root of the polynomial $P(X) - X \\in \\mathbb{Z}[X]$.',
          },
          {
            math: '\\deg P = n > 1 \\implies \\deg(P(X) - X) = n \\ge 2 \\implies |S| \\le n',
            reason: 'Because $n > 1$, subtracting $X$ cannot cancel the leading term of $P$, capping the root count at $n$ by Theorem 10.3(c).',
            highlight: true,
          },
        ],
        math: [
          '\\forall t \\in S:\\; P(t) - t = 0 \\implies |S| \\le \\deg(P(X) - X) = n',
        ],
        note: 'If no genuine $2$-cycle occurs in $S$, then every $t \\in S$ satisfies $P(t) - t = 0$. Since $\\deg P = n > 1$, $P(X) - X$ is nonzero of degree $n$ and therefore has at most $n$ roots.',
        tag: 'l3.1-c1',
        chips: [{ text: 'deg(P(X) − X) = n ⇒ |S| ≤ n', tone: 'ink', tag: 'l3.1-c1' }],
      },
      {
        label: '3. Case 2: Cross-Divisibility Against a 2-Cycle {t₀, t₁}',
        whyMove:
          'When $S$ contains a genuine $2$-cycle $\\{t_0, t_1\\}$, $P(P(X)) - X$ has degree $n^2 > n$, which is too large; apply Theorem 10.4 back and forth between any $t \\in S$ (with image $P(t)$) and both $t_0, t_1$ to produce two exact magnitude equalities.',
        lines: [
          {
            math: 't_0 \\in S,\\; t_1 := P(t_0) \\neq t_0,\\; P(t_1) = t_0; \\qquad t \\in S,\\; P(P(t)) = t',
            reason: 'Fix one genuine $2$-cycle $\\{t_0, t_1\\}$ and pair any $t \\in S$ with its image $P(t)$.',
          },
          {
            math: '(t - t_0) \\mid (P(t) - P(t_0)) = (P(t) - t_1) \\mid (P(P(t)) - P(t_1)) = (t - t_0) \\implies |t - t_0| = |P(t) - t_1|',
            reason: 'Apply Theorem 10.4 twice to $(t, t_0)$ and $(P(t), t_1)$ (noting $t = t_0 \\iff P(t) = t_1$) to prove mutual divisibility.',
          },
          {
            math: '(t - t_1) \\mid (P(t) - t_0) \\mid (t - t_1) \\implies |t - t_1| = |P(t) - t_0|',
            reason: 'Swap the roles of $t_0$ and $t_1$ symmetrically to obtain the second exact distance equality.',
            highlight: true,
          },
        ],
        math: [
          't_1 = P(t_0) \\neq t_0, \\; P(t_1) = t_0 \\implies (t - t_0) \\mid (P(t) - t_1) \\mid (t - t_0)',
          '|t - t_0| = |P(t) - t_1| \\qquad \\text{and} \\qquad |t - t_1| = |P(t) - t_0|',
        ],
        note: 'Suppose $t_0 \\in S$ has $t_1 := P(t_0) \\neq t_0$. For any $t \\in S$ (so $P(P(t)) = t$), applying Theorem 10.4 to $(t, t_0)$ and $(P(t), t_1)$ yields mutual divisibility $|t - t_0| = |P(t) - t_1|$ (note $t = t_0 \\iff P(t) = t_1$), and symmetrically $|t - t_1| = |P(t) - t_0|$.',
        isKeyManipulation: true,
        tag: 'l3.1-cross',
        chips: [{ text: '|t−t₀|=|P(t)−t₁|, |t−t₁|=|P(t)−t₀|', tone: 'violet', tag: 'l3.1-cross' }],
      },
      {
        label: '4. Sign Analysis Forces Shared Midpoint P(t) + t = t₀ + t₁',
        whyMove:
          'Check every sign combination of $|t - t_0| = |P(t) - t_1|$ and $|t - t_1| = |P(t) - t_0|$: all consistent branches force the shared midpoint equation $P(t) + t = t_0 + t_1$, collapsing all of $S$ into the roots of a single degree-$n$ polynomial.',
        lines: [
          {
            math: '\\text{Branch } (+,+):\\; t - t_0 = P(t) - t_1 \\text{ and } t - t_1 = P(t) - t_0 \\implies t_1 - t_0 = t_0 - t_1 \\implies t_0 = t_1 \\; (\\bot)',
            reason: 'Subtracting the two equations contradicts $t_0 \\neq t_1$, ruling out the $(+, +)$ sign pair.',
          },
          {
            math: '\\text{Branch } (+,-):\\; t - t_0 = P(t) - t_1 \\text{ and } t - t_1 = -(P(t) - t_0) \\implies 2t = 2t_0 \\implies t = t_0 \\implies P(t) + t = t_1 + t_0',
            reason: 'Adding the two equations forces $t = t_0$ and $P(t) = t_1$, which already satisfies $P(t) + t = t_0 + t_1$.',
          },
          {
            math: '\\text{Branch } (-,\\pm):\\; t - t_0 = -(P(t) - t_1) \\implies P(t) + t = t_0 + t_1',
            reason: 'Whenever the first equation takes the minus sign, rearranging yields $P(t) + t = t_0 + t_1$ directly.',
          },
          {
            math: '\\forall t \\in S:\\; P(t) + t - (t_0 + t_1) = 0, \\quad \\deg\\bigl(P(X) + X - (t_0 + t_1)\\bigr) = n > 1 \\implies |S| \\le n',
            reason: 'Every $t \\in S$ is a root of the same nonzero degree-$n$ polynomial, proving $|S| \\le n$ by Theorem 10.3(c).',
            highlight: true,
          },
        ],
        math: [
          't - t_0 = P(t) - t_1 \\;\\text{and}\\; t - t_1 = P(t) - t_0 \\implies t_1 - t_0 = t_0 - t_1 \\implies t_0 = t_1 \\; (\\bot)',
          '\\text{Therefore } t - t_0 = -(P(t) - t_1) \\implies P(t) + t = t_0 + t_1 \\quad (\\forall t \\in S)',
        ],
        note: 'Check the sign combinations in turn. If both signs are $+$, subtracting gives $t_1 - t_0 = t_0 - t_1$, contradicting $t_0 \\neq t_1$. If $t - t_0 = P(t) - t_1$ and $t - t_1 = -(P(t) - t_0)$, adding gives $t = t_0$, which already satisfies $P(t) + t = t_1 + t_0$.\n\nFinally, if $t - t_0 = -(P(t) - t_1)$, then $P(t) + t = t_0 + t_1$ directly. Since $\\deg P = n > 1$, every $t \\in S$ is a root of the nonzero degree-$n$ polynomial $P(X) + X - (t_0 + t_1)$, proving $|S| \\le n$.',
        isKeyManipulation: true,
        tag: 'l3.1-mirror',
        chips: [
          { text: 'P(t) + t = t₀ + t₁ (∀ t ∈ S)', tone: 'green', tag: 'l3.1-mirror' },
          { text: 'deg = n ⇒ |S| ≤ n', tone: 'gold', tag: 'l3.1-mirror' },
        ],
      },
    ],
    takeaway:
      'In IMO 2006 Q5, mutual divisibility against a single $2$-cycle forces all periodic integer points of $P \\in \\mathbb{Z}[X]$ to share the same midpoint $(t + P(t))/2 = (t_0 + t_1)/2$, reducing a degree-$n^k$ root count to a single degree-$n$ polynomial.',
    pitfall:
      'First, never forget where $\\deg P = n > 1$ enters the proof. At $n = 1$, $P(X) = X$ makes $P(X) - X \\equiv 0$ and $P(X) = t_0 + t_1 - X$ makes $P(X) + X - (t_0 + t_1) \\equiv 0$, admitting infinitely many periodic integers.\n\nSecond, do not overlook the mixed-sign branch $t - t_0 = P(t) - t_1$ with $t - t_1 = -(P(t) - t_0)$: it forces $t = t_0$, which already satisfies $P(t) + t = t_0 + t_1$, rather than a contradiction.',
    relations: [
      { kind: 'requires', target: '10/thm-10.4' },
      { kind: 'requires', target: '10/thm-10.5' },
      { kind: 'requires', target: '10/we-10.26' },
    ],
  },
  {
    id: 'l3.2',
    chapter: 10,
    badge: 'L3.2',
    title: 'Schur + CRT Block Construction for Polynomial Values',
    kind: 'L3',
    stage: 'L3',
    mode: 'algebraic',
    source: 'Chapter 10 · Olympiad Synthesis',
    page: 391,
    statement:
      'Let $P(X) \\in \\mathbb{Z}[X]$ be any non-constant polynomial, and let $k, m \\ge 1$ be positive integers. Prove that there exist infinitely many positive integers $n$ such that each of the $k$ consecutive polynomial values $P(n + 1), P(n + 2), \\dots, P(n + k)$ is nonzero and has at least $m$ distinct prime divisors.',
    hint:
      'Invoke Schur’s Theorem (Theorem 10.12) to choose $km$ distinct primes $p_{i,j}$ together with witnesses $P(n_{i,j}) \\equiv 0 \\pmod{p_{i,j}}$. Combine $n \\equiv n_{i,j} - i \\pmod{p_{i,j}}$ by CRT and choose $n$ larger than every real root of $P$.',
    keyIdea:
      'Wanting $k$ consecutive polynomial values $P(n + i)$ to each carry at least $m$ distinct prime factors echoes the CRT pool construction of WE 10.31, except the primes must actually divide values of $P$.\n\nSchur’s Theorem (Thm 10.12) supplies $km$ distinct primes $p_{i,j}$ with roots $P(n_{i,j}) \\equiv 0 \\pmod{p_{i,j}}$, and CRT aligns them via $n \\equiv n_{i,j} - i \\pmod{p_{i,j}}$.',
    steps: [
      {
        label: '1. Harvest km Distinct Prime Divisors via Schur’s Theorem',
        whyMove:
          'Every prime assigned to $P(n + i)$ must actually divide some value of $P$; Schur’s Theorem (Thm 10.12) guarantees that $\\mathcal{P}(P)$ is infinite, supplying $km$ distinct primes paired with modular root witnesses $n_{i,j}$.',
        lines: [
          {
            math: 'P \\in \\mathbb{Z}[X] \\text{ non-constant} \\xRightarrow{\\text{Thm 10.12}} \\mathcal{P}(P) = \\{p \\text{ prime} : \\exists\\, n \\in \\mathbb{Z},\\; P(n) \\neq 0 \\;\\land\\; p \\mid P(n)\\} \\text{ is infinite}',
            reason: 'Schur’s Theorem (Thm 10.12) supplies infinitely many primes dividing nonzero values of $P$.',
          },
          {
            math: '\\text{Pick } km \\text{ pairwise distinct primes } p_{i,j} \\in \\mathcal{P}(P) \\text{ and } n_{i,j} \\in \\mathbb{Z} \\text{ with } P(n_{i,j}) \\equiv 0 \\pmod{p_{i,j}}',
            reason: 'Index the $km$ distinct primes and their root witnesses by $1 \\le i \\le k$ and $1 \\le j \\le m$.',
            highlight: true,
          },
        ],
        math: [
          '\\mathcal{P}(P) \\text{ infinite (Thm 10.12)} \\implies \\exists\\text{ distinct primes } p_{i,j} \\text{ and } n_{i,j} \\in \\mathbb{Z}:\\; p_{i,j} \\mid P(n_{i,j})',
        ],
        note: 'By Schur’s Theorem, $\\mathcal{P}(P)$ is infinite, so we can select $km$ pairwise distinct primes $p_{i,j}$ ($1 \\le i \\le k$, $1 \\le j \\le m$), each paired with an integer $n_{i,j}$ satisfying $p_{i,j} \\mid P(n_{i,j})$.',
        isKeyManipulation: true,
        tag: 'l3.2-schur',
        chips: [{ text: 'km distinct primes from Schur', tone: 'blue', tag: 'l3.2-schur' }],
      },
      {
        label: '2. Align All km Roots with CRT',
        whyMove:
          'Shift each witness congruence by $-i$ so that $n + i \\equiv n_{i,j} \\pmod{p_{i,j}}$ holds across all $km$ pairs simultaneously; distinctness of all $km$ primes makes the CRT moduli pairwise coprime.',
        lines: [
          {
            math: 'n \\equiv n_{i,j} - i \\pmod{p_{i,j}} \\qquad (1 \\le i \\le k,\\; 1 \\le j \\le m)',
            reason: 'Set up $km$ linear congruences aligning $n + i$ with each modular root witness $n_{i,j}$ modulo $p_{i,j}$.',
          },
          {
            math: 'p_{i,j} \\text{ pairwise distinct primes} \\xRightarrow{\\text{Thm 4.7}} \\exists\\text{ unique residue class } n \\equiv n_0 \\pmod{\\prod_{i=1}^k \\prod_{j=1}^m p_{i,j}}',
            reason: 'Pairwise distinct primes are pairwise coprime, so CRT (Thm 4.7) yields an infinite progression of positive solutions $n$.',
            highlight: true,
          },
        ],
        math: [
          'n \\equiv n_{i,j} - i \\pmod{p_{i,j}} \\quad (1 \\le i \\le k,\\; 1 \\le j \\le m)',
        ],
        note: 'Because the $km$ moduli $p_{i,j}$ are pairwise distinct primes (hence pairwise coprime), the Chinese Remainder Theorem yields a unique residue class $n \\equiv n_0 \\pmod{\\prod_{i,j} p_{i,j}}$, giving infinitely many arbitrarily large positive integers $n$.',
        isKeyManipulation: true,
        tag: 'l3.2-crt',
        chips: [{ text: 'n + i ≡ nᵢⱼ (mod pᵢⱼ)', tone: 'violet', tag: 'l3.2-crt' }],
      },
      {
        label: '3. Verify Divisibility via Master Law & Lift Past Roots',
        whyMove:
          'Transfer the modular roots to $P(n + i)$ via Theorem 10.4, and choose $n$ large enough in the CRT residue class to clear all real roots of $P$ so no value $P(n + i)$ degenerates to $0$.',
        lines: [
          {
            math: 'n + i \\equiv n_{i,j} \\pmod{p_{i,j}} \\xRightarrow{\\text{Thm 10.4}} P(n + i) \\equiv P(n_{i,j}) \\equiv 0 \\pmod{p_{i,j}}',
            reason: 'Apply the Master Polynomial Divisibility Law to prove $p_{i,j} \\mid P(n + i)$ for every $1 \\le j \\le m$.',
          },
          {
            math: '\\deg P \\ge 1 \\implies P \\text{ has at most } \\deg P \\text{ real roots}',
            reason: 'By Theorem 10.3(c) over $\\mathbb{R}$, non-constant $P$ has finitely many real roots, so every sufficiently large $n$ in the CRT class keeps every $n + i$ strictly above all real roots.',
          },
          {
            math: '\\text{For all sufficiently large } n \\equiv n_0 \\pmod{\\prod_{i,j} p_{i,j}}:\\; P(n + i) \\neq 0 \\;\\land\\; \\prod_{j=1}^{m} p_{i,j} \\mid P(n + i) \\quad (1 \\le i \\le k)',
            reason: 'Infinitely many positive integers $n$ yield $k$ consecutive nonzero values each carrying at least $m$ distinct prime divisors.',
            highlight: true,
          },
        ],
        math: [
          'P(n + i) \\equiv P(n_{i,j}) \\equiv 0 \\pmod{p_{i,j}} \\implies \\prod_{j=1}^m p_{i,j} \\mid P(n + i)',
        ],
        note: 'By Theorem 10.4, every $n$ in the CRT class makes each $P(n + i)$ divisible by the $m$ distinct primes $p_{i,1}, \\dots, p_{i,m}$. Since non-constant $P$ has at most $\\deg P$ real roots, taking $n$ above the largest real root ensures $P(n + i) \\neq 0$ for all $1 \\le i \\le k$.',
        isKeyManipulation: true,
        tag: 'l3.2-lift',
        chips: [
          { text: 'Lift n past all real roots', tone: 'red', tag: 'l3.2-lift' },
          { text: 'Infinitely many n in CRT class', tone: 'green', tag: 'l3.2-lift' },
        ],
      },
    ],
    takeaway:
      'In polynomial CRT constructions, always include the non-zero safeguard explicitly: $0$ is divisible by every prime, so lift $n$ past the largest real root of $P$ before counting prime divisors.',
    pitfall:
      'First, remember to lift $n$ past the largest real root of $P$ so that $P(n + i) \\neq 0$: zero is divisible by every prime and violates the nonzero requirement.\n\nSecond, never reuse any Schur prime across two indices $(i, j)$, or you break pairwise coprimality of the CRT moduli.',
    relations: [
      { kind: 'requires', target: '10/thm-10.12' },
      { kind: 'requires', target: '10/thm-10.4' },
    ],
  },
  {
    id: 'l3.3',
    chapter: 10,
    badge: 'L3.3',
    title: 'Universal Prime-Repelling Sequence (Titu Advanced 12)',
    kind: 'L3',
    stage: 'L3',
    mode: 'algebraic',
    source: 'Titu Andreescu · Advanced Problem 12',
    page: 392,
    statement:
      'Construct a strictly increasing sequence of positive integers $a_1 < a_2 < a_3 < \\dots$ such that for **every** integer $c \\in \\mathbb{Z}$ (positive, zero, or negative), the shifted sequence $\\{a_k + c : k \\ge 1\\}$ contains at most finitely many prime numbers.',
    hint:
      'Pick $a_k$ inside a growing factorial gap whose margins on both sides exceed $k$, such as $a_k = (2k + 2)! + k + 2$. Check that for any fixed $c \\in \\mathbb{Z}$, once $k \\ge |c|$, the shifted offset $k + 2 + c$ divides $(2k + 2)!$.',
    keyIdea:
      'A single sequence whose shift $a_k + c$ becomes composite for every fixed $c \\in \\mathbb{Z}$ once $k$ is large suggests centering $a_k$ inside a growing factorial gap: setting $a_k = (2k + 2)! + k + 2$ places the offset $k + 2 + c$ inside $[2, 2k + 2]$ whenever $k \\ge |c|$, so it automatically divides $(2k + 2)!$.',
    steps: [
      {
        label: '1. Define the Factorial-Shifted Sequence aₖ',
        whyMove:
          'One fixed sequence must force $a_k + c$ composite for every integer shift $c$ (positive, zero, or negative) once $k$ is large enough; place the offset $k + 2$ at the midpoint of $[2, 2k + 2]$ inside $(2k + 2)!$ so the safety margin equals $k$ in both directions.',
        lines: [
          {
            math: 'a_k := (2k + 2)! + k + 2 \\qquad (k = 1, 2, 3, \\dots)',
            reason: 'Define $a_k$ by pairing $(2k + 2)!$ with the centered offset $k + 2$.',
          },
          {
            math: 'a_{k+1} - a_k = (2k + 4)! - (2k + 2)! + 1 > 0 \\implies a_1 < a_2 < a_3 < \\dots',
            reason: 'Confirm that the sequence consists of positive integers and is strictly increasing.',
            highlight: true,
          },
        ],
        math: [
          'a_k := (2k + 2)! + k + 2 \\qquad (k = 1, 2, 3, \\dots)',
        ],
        note: 'Because both $(2k + 2)!$ and $k + 2$ grow strictly with $k$, the sequence satisfies $a_1 < a_2 < \\dots$. Placing $k + 2$ at the center of the interval $[2, 2k + 2]$ leaves room of radius $k$ on both sides, so any shift $c$ is eventually absorbed once $k \\ge |c|$.',
        isKeyManipulation: true,
        tag: 'l3.3-def',
        chips: [{ text: 'aₖ = (2k + 2)! + k + 2', tone: 'blue', tag: 'l3.3-def' }],
      },
      {
        label: '2. Trap the Offset d = k + 2 + c Inside [2, 2k + 2]',
        whyMove:
          'For any fixed shift $c \\in \\mathbb{Z}$, wait until $k \\ge \\max(1, |c|)$ so $-k \\le c \\le k$ holds; the centered offset $k + 2$ then absorbs $c$ while remaining inside the factorial window $[2, 2k + 2]$.',
        lines: [
          {
            math: 'd := k + 2 + c, \\qquad k \\ge \\max(1, |c|) \\implies -k \\le c \\le k',
            reason: 'Name the shifted offset $d$ and impose the threshold $k \\ge \\max(1, |c|)$.',
          },
          {
            math: '2 = (k + 2) - k \\le d = k + 2 + c \\le (k + 2) + k = 2k + 2',
            reason: 'Add $k + 2$ across $-k \\le c \\le k$ to trap $d$ inside the interval $[2, 2k + 2]$.',
          },
          {
            math: '2 \\le d \\le 2k + 2 \\implies d \\mid (2k + 2)!',
            reason: 'Because $d$ is an integer between $2$ and $2k + 2$, it appears explicitly as a factor in $(2k + 2)!$.',
            highlight: true,
          },
        ],
        math: [
          'k \\ge \\max(1, |c|) \\implies 2 = k + 2 - k \\le k + 2 + c \\le k + 2 + k = 2k + 2',
        ],
        note: 'Set $d := k + 2 + c$. For every integer $k \\ge \\max(1, |c|)$, we have $-k \\le c \\le k$, which forces $2 \\le d \\le 2k + 2$ and therefore $d \\mid (2k + 2)!$.',
        isKeyManipulation: true,
        tag: 'l3.3-trap',
        chips: [{ text: '2 ≤ d ≤ 2k + 2 ⇒ d | (2k+2)!', tone: 'violet', tag: 'l3.3-trap' }],
      },
      {
        label: '3. Verify Proper Divisibility Forces Compositeness',
        whyMove:
          'Factor $d$ out of $(2k + 2)! + d$ and verify both factors are $\\ge 2$ so $a_k + c$ cannot equal a prime $d$, proving at most finitely many shifted terms are prime.',
        lines: [
          {
            math: 'a_k + c = (2k + 2)! + d = d \\cdot \\left(\\frac{(2k + 2)!}{d} + 1\\right)',
            reason: 'Factor the divisor $d \\ge 2$ out of both terms of $a_k + c$.',
          },
          {
            math: 'd \\le 2k + 2 \\implies \\frac{(2k + 2)!}{d} \\ge 1 \\implies \\frac{(2k + 2)!}{d} + 1 \\ge 2',
            reason: 'Confirm that the integer cofactor is at least $2$, so $a_k + c$ is a product of two integers $\\ge 2$.',
          },
          {
            math: '\\forall k \\ge \\max(1, |c|):\\; a_k + c \\text{ is composite} \\implies \\#\\{k \\ge 1 : a_k + c \\text{ prime}\\} \\le \\max(0, |c| - 1) < \\infty',
            reason: 'Only indices $k < |c|$ can possibly yield primes, leaving at most finitely many primes for every $c \\in \\mathbb{Z}$.',
            highlight: true,
          },
        ],
        math: [
          'a_k + c = (2k + 2)! + d = d\\Bigl(\\frac{(2k + 2)!}{d} + 1\\Bigr), \\qquad 2 \\le d < a_k + c',
        ],
        note: 'Since $(2k + 2)!/d \\ge 1$, the cofactor is at least $2$ while $d \\ge 2$, proving that $a_k + c$ is composite for every $k \\ge \\max(1, |c|)$. Thus at most $\\max(0, |c| - 1)$ terms of $\\{a_k + c\\}$ can be prime.',
        isKeyManipulation: true,
        tag: 'l3.3-comp',
        chips: [
          { text: 'Composite ∀ k ≥ max(1, |c|)', tone: 'green', tag: 'l3.3-comp' },
          { text: 'No CRT needed', tone: 'gold', tag: 'l3.3-comp' },
        ],
      },
    ],
    takeaway:
      'When one construction must handle every fixed integer shift $c \\in \\mathbb{Z}$ simultaneously, center the offset inside a factorial window whose radius grows with $k$ (such as $(2k + 2)! + k + 2$) so every $c$ is eventually captured.',
    pitfall:
      'Choosing an uncentered sequence like $a_k = k! + 2$ fails for every negative shift $c \\le -1$ (at $c = -1$, $a_k - 1 = k! + 1$ is coprime to $2, \\dots, k$ and cannot be forced composite this way). Also verify explicitly that the cofactor $(2k + 2)!/d + 1 \\ge 2$ so that $a_k + c$ strictly exceeds $d$ and cannot equal a prime.',
  },
  {
    id: 'l3.4',
    chapter: 10,
    badge: 'L3.4',
    title: "Niven's Theorem via Algebraic Integers",
    kind: 'L3',
    stage: 'L3',
    mode: 'algebraic',
    source: 'Chapter 10 · Algebraic Number Theory',
    page: 393,
    statement:
      'Let $r \\in \\mathbb{Q}$ be a rational number.\n(a) Prove that $2\\cos(r\\pi)$ is an algebraic integer ($2\\cos(r\\pi) \\in \\overline{\\mathbb{Z}}$).\n(b) Deduce **Niven’s Theorem**: if $\\cos(r\\pi) \\in \\mathbb{Q}$, then $\\cos(r\\pi) \\in \\{0, \\pm\\tfrac{1}{2}, \\pm 1\\}$.\n(c) Deduce the complete rational values of $\\sin(r\\pi)$ and $\\tan(r\\pi)$ for $r \\in \\mathbb{Q}$.',
    hint:
      'Choose a positive denominator $b \\ge 1$ with $br \\in \\mathbb{Z}$ and set $\\zeta = e^{i\\pi r}$ so $2\\cos(r\\pi) = \\zeta + \\zeta^{-1}$. Since $\\zeta^{2b} = 1$, use ring closure of $\\overline{\\mathbb{Z}}$ (Theorem 10.19) to deduce $2\\cos(r\\pi) \\in \\overline{\\mathbb{Z}} \\cap \\mathbb{Q} = \\mathbb{Z}$ inside $[-2, 2]$.',
    keyIdea:
      'Relating $\\cos(r\\pi)$ to roots of unity via $2\\cos(r\\pi) = \\zeta + \\zeta^{-1}$ moves the problem into the ring of algebraic integers $\\overline{\\mathbb{Z}}$.\n\nBecause $\\zeta$ and $\\zeta^{-1}$ satisfy $X^{2b} - 1 = 0$, ring closure puts $2\\cos(r\\pi)$ in $\\overline{\\mathbb{Z}}$, so rationality forces $2\\cos(r\\pi) \\in \\overline{\\mathbb{Z}} \\cap \\mathbb{Q} = \\mathbb{Z} \\cap [-2, 2]$.',
    steps: [
      {
        label: '1. Express 2 cos(rπ) Using a Root of Unity ζ',
        whyMove:
          'Euler’s identity writes $2\\cos(r\\pi) = \\zeta + \\zeta^{-1}$ as a sum of two roots of unity (keeping the factor of $2$, since $\\cos(\\pi/3) = \\tfrac{1}{2}$ itself is not an algebraic integer), bringing ring closure of $\\overline{\\mathbb{Z}}$ directly into play.',
        lines: [
          {
            math: 'r = \\frac{a}{b} \\; (a \\in \\mathbb{Z},\\; b \\in \\mathbb{Z}_{\\ge 1}), \\qquad \\zeta := e^{i\\pi r}',
            reason: 'Write the rational number $r$ with a positive integer denominator $b$ (so $br = a \\in \\mathbb{Z}$) and introduce the root of unity $\\zeta$.',
          },
          {
            math: '\\zeta^{2b} = e^{2\\pi i(br)} = 1, \\quad (\\zeta^{-1})^{2b} = 1 \\implies \\zeta, \\zeta^{-1} \\in \\overline{\\mathbb{Z}}',
            reason: 'Both $\\zeta$ and $\\zeta^{-1}$ vanish in the monic integer polynomial $X^{2b} - 1$, so both are algebraic integers (Def 10.17).',
          },
          {
            math: '2\\cos(r\\pi) = \\zeta + \\zeta^{-1} \\in \\overline{\\mathbb{Z}} \\qquad (\\text{ring closure, Thm 10.19(c)})',
            reason: 'Since $\\overline{\\mathbb{Z}}$ is closed under addition (Thm 10.19(c)), $2\\cos(r\\pi)$ is an algebraic integer.',
            highlight: true,
          },
        ],
        math: [
          'b \\in \\mathbb{Z}_{\\ge 1},\\; br \\in \\mathbb{Z},\\; \\zeta := e^{i\\pi r} \\implies \\zeta^{2b} - 1 = 0, \\quad (\\zeta^{-1})^{2b} - 1 = 0',
          '2\\cos(r\\pi) = \\zeta + \\zeta^{-1} \\in \\overline{\\mathbb{Z}}',
        ],
        note: 'Both $\\zeta$ and $\\zeta^{-1}$ are roots of the monic integer polynomial $X^{2b} - 1$, so $\\zeta, \\zeta^{-1} \\in \\overline{\\mathbb{Z}}$. By ring closure of $\\overline{\\mathbb{Z}}$ (Thm 10.19(c)), their sum $2\\cos(r\\pi)$ is an algebraic integer.',
        isKeyManipulation: true,
        tag: 'l3.4-alg',
        chips: [{ text: '2 cos(rπ) = ζ + ζ⁻¹ ∈ ℤ̄', tone: 'blue', tag: 'l3.4-alg' }],
      },
      {
        label: '2. Intersect with ℚ and Bound Inside [−2, 2]',
        whyMove:
          'Once $2\\cos(r\\pi) \\in \\overline{\\mathbb{Z}}$ is established, combine the hypothesis $\\cos(r\\pi) \\in \\mathbb{Q}$ with $\\overline{\\mathbb{Z}} \\cap \\mathbb{Q} = \\mathbb{Z}$ (Thm 10.19(b)) and the real bound $|2\\cos(r\\pi)| \\le 2$ to collapse the candidates to five integers.',
        lines: [
          {
            math: '\\cos(r\\pi) \\in \\mathbb{Q} \\implies 2\\cos(r\\pi) \\in \\overline{\\mathbb{Z}} \\cap \\mathbb{Q} = \\mathbb{Z} \\qquad (\\text{Thm 10.19(b)})',
            reason: 'By Theorem 10.19(b), the only rational algebraic integers are ordinary integers.',
          },
          {
            math: '|2\\cos(r\\pi)| \\le 2 \\implies 2\\cos(r\\pi) \\in \\{-2, -1, 0, 1, 2\\}',
            reason: 'Intersect $\\mathbb{Z}$ with the real range $[-2, 2]$ of $2\\cos$.',
          },
          {
            math: '\\cos(r\\pi) \\in \\left\\{0, \\pm\\tfrac{1}{2}, \\pm 1\\right\\}',
            reason: 'Divide by $2$ to obtain Niven’s complete list of rational cosine values (all attained at $r = 0, \\tfrac{1}{3}, \\tfrac{1}{2}, \\tfrac{2}{3}, 1$).',
            highlight: true,
          },
        ],
        math: [
          '\\cos(r\\pi) \\in \\mathbb{Q} \\implies 2\\cos(r\\pi) \\in \\overline{\\mathbb{Z}} \\cap \\mathbb{Q} = \\mathbb{Z}',
          '|2\\cos(r\\pi)| \\le 2 \\implies 2\\cos(r\\pi) \\in \\{-2, -1, 0, 1, 2\\} \\implies \\cos(r\\pi) \\in \\{0, \\pm\\tfrac{1}{2}, \\pm 1\\}',
        ],
        note: 'By Theorem 10.19(b), $\\overline{\\mathbb{Z}} \\cap \\mathbb{Q} = \\mathbb{Z}$. Since $|2\\cos(r\\pi)| \\le 2$, the integer $2\\cos(r\\pi)$ lies in $\\{-2, -1, 0, 1, 2\\}$, leaving $\\cos(r\\pi) \\in \\{0, \\pm \\tfrac{1}{2}, \\pm 1\\}$.',
        isKeyManipulation: true,
        tag: 'l3.4-cos',
        chips: [{ text: 'cos(rπ) ∈ {0, ±½, ±1}', tone: 'green', tag: 'l3.4-cos' }],
      },
      {
        label: '3. Deduce sin(rπ) and tan(rπ) Rational Values',
        whyMove:
          'Shift the angle by $\\tfrac{1}{2}$ to reduce $\\sin(r\\pi)$ to Niven’s cosine list, and use the double-angle rational identity $\\cos(2r\\pi) = (1 - \\tan^2(r\\pi))/(1 + \\tan^2(r\\pi))$ to pull $\\tan(r\\pi)$ back into the same five-value classification.',
        lines: [
          {
            math: '\\sin(r\\pi) = \\cos\\bigl((\\tfrac{1}{2} - r)\\pi\\bigr),\\quad \\tfrac{1}{2} - r \\in \\mathbb{Q} \\implies \\sin(r\\pi) \\in \\left\\{0, \\pm\\tfrac{1}{2}, \\pm 1\\right\\}',
            reason: 'Since $\\tfrac{1}{2} - r$ is rational whenever $r$ is, part (b) classifies all rational values of $\\sin(r\\pi)$.',
          },
          {
            math: '\\tan(r\\pi) \\in \\mathbb{Q} \\implies \\cos(2r\\pi) = \\frac{1 - \\tan^2(r\\pi)}{1 + \\tan^2(r\\pi)} \\in \\mathbb{Q} \\implies \\frac{1 - \\tan^2(r\\pi)}{1 + \\tan^2(r\\pi)} \\in \\left\\{0, \\pm\\tfrac{1}{2}, \\pm 1\\right\\}',
            reason: 'Apply part (b) to the rational multiple $2r$ via the tangent double-angle formula (for $r \\notin \\mathbb{Z} + \\tfrac{1}{2}$).',
          },
          {
            math: '\\cos(2r\\pi) = 1 \\implies \\tan(r\\pi) = 0; \\qquad \\cos(2r\\pi) = 0 \\implies \\tan(r\\pi) = \\pm 1; \\qquad \\cos(2r\\pi) = -1 \\implies 1 = -1 \\; (\\bot)',
            reason: 'Solve $\\frac{1 - t^2}{1 + t^2} = \\cos(2r\\pi)$ for $t = \\tan(r\\pi)$ across the three integer candidates $1, 0, -1$.',
          },
          {
            math: '\\cos(2r\\pi) = \\pm\\tfrac{1}{2} \\implies \\tan^2(r\\pi) \\in \\left\\{\\tfrac{1}{3},\\, 3\\right\\} \\implies \\tan(r\\pi) \\notin \\mathbb{Q}',
            reason: 'At $\\cos(2r\\pi) = \\pm\\tfrac{1}{2}$, irrationality of $\\sqrt{3}$ rules out both rational-square candidates $\\tfrac{1}{3}$ and $3$.',
          },
          {
            math: '\\sin(r\\pi) \\in \\left\\{0, \\pm\\tfrac{1}{2}, \\pm 1\\right\\}, \\qquad \\tan(r\\pi) \\in \\{0, \\pm 1\\}',
            reason: 'Every surviving value is attained at $r \\in \\{0, \\pm\\tfrac{1}{6}, \\pm\\tfrac{1}{2}\\}$ for sine and $r \\in \\{0, \\pm\\tfrac{1}{4}\\}$ for tangent.',
            highlight: true,
          },
        ],
        math: [
          '\\sin(r\\pi) = \\cos\\bigl((\\tfrac{1}{2} - r)\\pi\\bigr) \\in \\{0, \\pm\\tfrac{1}{2}, \\pm 1\\}',
          '\\tan(r\\pi) \\in \\mathbb{Q} \\implies \\cos(2r\\pi) = \\frac{1 - \\tan^2(r\\pi)}{1 + \\tan^2(r\\pi)} \\in \\{0, \\pm\\tfrac{1}{2}, \\pm 1\\} \\implies \\tan(r\\pi) \\in \\{0, \\pm 1\\}',
        ],
        note: 'Test each candidate value of $\\frac{1 - \\tan^2(r\\pi)}{1 + \\tan^2(r\\pi)}$ in turn. Taking $1$ gives $\\tan(r\\pi) = 0$, taking $0$ gives $\\tan(r\\pi) = \\pm 1$, taking $-1$ has no real solution, and taking $\\pm \\frac{1}{2}$ gives $\\tan^2(r\\pi) = \\frac{1}{3}$ or $3$, both irrational.\n\nEvery remaining value is attained: $\\sin(r\\pi)$ hits $0, \\pm\\frac{1}{2}, \\pm 1$ at $r = 0, \\pm\\frac{1}{6}, \\pm\\frac{1}{2}$, and $\\tan(r\\pi)$ hits $0, \\pm 1$ at $r = 0, \\pm\\frac{1}{4}$.',
        isKeyManipulation: true,
        tag: 'l3.4-tan',
        chips: [
          { text: 'sin(rπ) ∈ {0, ±½, ±1}', tone: 'violet', tag: 'l3.4-tan' },
          { text: 'tan(rπ) ∈ {0, ±1}', tone: 'gold', tag: 'l3.4-tan' },
        ],
      },
    ],
    takeaway:
      'Algebraic integers turn Niven’s Theorem into a three-line argument, and the same method classifies rational values of any bounded integer linear combination of roots of unity.',
    pitfall:
      'Trying to prove $\\cos(r\\pi) \\in \\overline{\\mathbb{Z}}$ directly fails because $\\cos(\\pi/3) = \\frac{1}{2} \\notin \\overline{\\mathbb{Z}}$. Doubling to $2\\cos(r\\pi) = \\zeta + \\zeta^{-1}$ is essential to land inside $\\overline{\\mathbb{Z}}$.\n\nIn part (c), also note that $\\tan(r\\pi)$ is undefined when $r \\in \\mathbb{Z} + \\frac{1}{2}$, and explicitly rule out $\\cos(2r\\pi) = \\pm\\frac{1}{2}$ using the irrationality of $\\sqrt{3}$.',
    relations: [
      { kind: 'requires', target: '10/def-10.17' },
      { kind: 'requires', target: '10/thm-10.19' },
    ],
  },
  {
    id: 'l3.5',
    chapter: 10,
    badge: 'L3.5',
    title: 'Arithmetic Progression of Proper Perfect Powers',
    kind: 'L3',
    stage: 'L3',
    mode: 'algebraic',
    source: 'Chapter 10 · Exponent-Level CRT Classic',
    priority: 'essential',
    page: 394,
    statement:
      'Prove that for every positive integer $n \\ge 1$, there exists a strictly increasing $n$-term arithmetic progression $M, 2M, 3M, \\dots, nM$ consisting entirely of **proper perfect powers** (integers of the form $m^k$ with integers $m \\ge 2$ and $k \\ge 2$).',
    hint:
      'Instead of picking new primes for each multiple, let $M$ be supported solely on the primes $p \\le n$ and choose $n$ distinct primes $q_1, \\dots, q_n$. For each prime $p \\le n$, solve a CRT system for $e_p = v_p(M)$ so $q_i \\mid (e_p + v_p(i))$.',
    keyIdea:
      'Assigning primes directly to $M, 2M, \\dots, nM$ fails because the multipliers $1, 2, \\dots, n$ share small prime factors.\n\nInstead, build $M$ purely from primes $p \\le n$ and apply exponent-level CRT to $e_p = v_p(M)$ modulo $n$ distinct prime target exponents $q_1, \\dots, q_n$.',
    steps: [
      {
        label: '1. Parametrize M Over the Primes ≤ n',
        whyMove:
          'Every prime factor of the multipliers $1, 2, \\dots, n$ is at most $n$; building $M$ purely from those same primes $p \\le n$ (handling $n = 1$ with $M = 4$) keeps the prime support of every term $iM$ inside one closed finite set of exponents.',
        lines: [
          {
            math: 'M := \\prod_{p \\le n} p^{e_p} \\qquad (n \\ge 2,\\; p \\text{ prime},\\; e_p \\in \\mathbb{Z}_{\\ge 1})',
            reason: 'Restrict $M$ to primes $p \\le n$ (using $M = 2^2 = 4$ for $n = 1$) and require $e_p \\ge 1$ so $M \\ge 2$.',
          },
          {
            math: '\\forall i \\in \\{1, \\dots, n\\}:\\; v_p(iM) = \\begin{cases} e_p + v_p(i), & p \\le n, \\\\ 0, & p > n \\end{cases}',
            reason: 'Because no multiplier $i \\le n$ has a prime factor exceeding $n$, every valuation of $iM$ is governed solely by the exponents $e_p$ ($p \\le n$).',
            highlight: true,
          },
        ],
        math: [
          'M := \\prod_{p \\le n} p^{e_p} \\quad (e_p \\ge 1) \\implies v_p(iM) = e_p + v_p(i) \\; (p \\le n), \\quad v_p(iM) = 0 \\; (p > n)',
        ],
        note: 'Because every prime factor of $i \\in \\{1, \\dots, n\\}$ satisfies $p \\le n$, we have $v_p(iM) = e_p + v_p(i)$ for every prime $p \\le n$ and $v_p(iM) = 0$ for all primes $p > n$.',
        isKeyManipulation: true,
        tag: 'l3.5-param',
        chips: [{ text: 'Only primes p ≤ n appear', tone: 'blue', tag: 'l3.5-param' }],
      },
      {
        label: '2. Assign Distinct Target Exponents q₁, …, qₙ',
        whyMove:
          'Making every $iM$ a perfect power for a single shared exponent fails because $v_p(i)$ varies with $i$; assign each term $iM$ its own distinct prime target exponent $q_i$ so the divisibility conditions become coprime CRT congruences on $e_p$.',
        lines: [
          {
            math: '\\text{Choose } n \\text{ distinct primes } q_1 < q_2 < \\dots < q_n \\quad (q_i \\ge 2,\\; \\gcd(q_{i_1}, q_{i_2}) = 1 \\text{ for } i_1 \\neq i_2)',
            reason: 'Infinitude of primes supplies $n$ pairwise distinct prime target exponents.',
          },
          {
            math: 'iM \\text{ is a perfect } q_i\\text{-th power} \\iff q_i \\mid v_p(iM) = e_p + v_p(i) \\quad (\\forall\\text{ prime } p \\le n)',
            reason: 'A positive integer is a $q_i$-th power if and only if $q_i$ divides every $p$-adic valuation in its prime factorization.',
            highlight: true,
          },
        ],
        math: [
          'q_1 < q_2 < \\dots < q_n \\text{ distinct primes (all } \\ge 2\\text{)}',
        ],
        note: 'We will make each term $iM$ a perfect $q_i$-th power for $1 \\le i \\le n$. Since $q_i \\ge 2$ and $iM \\ge M \\ge 2$ (for $n \\ge 2$), every term will automatically be a proper perfect power.',
        tag: 'l3.5-qs',
        chips: [{ text: 'Goal: $iM = m_i^{q_i}$', tone: 'violet', tag: 'l3.5-qs' }],
      },
      {
        label: '3. Solve Exponent-Level CRT Independently for Each Prime p ≤ n',
        whyMove:
          'Notice that the primes $p \\le n$ decouple completely: for each fixed prime $p \\le n$, solve one independent CRT system on the exponent $e_p$ modulo the pairwise coprime primes $q_1, \\dots, q_n$.',
        lines: [
          {
            math: '\\text{Fix prime } p \\le n:\\quad e_p \\equiv -v_p(i) \\pmod{q_i} \\qquad (1 \\le i \\le n)',
            reason: 'Translate $q_i \\mid (e_p + v_p(i))$ into a simultaneous congruence system for the unknown exponent $e_p$.',
          },
          {
            math: 'q_1, \\dots, q_n \\text{ distinct primes} \\xRightarrow{\\text{Thm 4.7}} \\exists\\, e_p \\in \\mathbb{Z}_{\\ge 1} \\text{ solving all } n \\text{ congruences}',
            reason: 'Apply CRT (Thm 4.7) independently for each prime $p \\le n$ and pick a positive representative $e_p \\ge 1$.',
            highlight: true,
          },
        ],
        math: [
          'e_p \\equiv -v_p(i) \\pmod{q_i} \\qquad (1 \\le i \\le n)',
        ],
        note: 'For each fixed prime $p \\le n$, the target exponents $q_1, \\dots, q_n$ are pairwise distinct primes (hence pairwise coprime), so CRT yields a positive integer solution $e_p \\ge 1$.',
        isKeyManipulation: true,
        tag: 'l3.5-crt',
        chips: [{ text: 'CRT applied to the exponents', tone: 'green', tag: 'l3.5-crt' }],
      },
      {
        label: '4. Verify Every Term iM Is a Proper Perfect Power',
        whyMove:
          'Assemble the explicit $q_i$-th root of every term $iM$ and check the base-size safeguard $m_i \\ge 2$ (plus the trivial edge case $n = 1$) so every term is strictly a proper perfect power.',
        lines: [
          {
            math: '\\forall i \\in \\{1, \\dots, n\\},\\; \\forall\\text{ prime } p \\le n:\\; \\frac{e_p + v_p(i)}{q_i} \\in \\mathbb{Z}_{\\ge 0}',
            reason: 'Step 3 guarantees every exponent quotient $(e_p + v_p(i))/q_i$ is a nonnegative integer.',
          },
          {
            math: 'm_i := \\prod_{p \\le n} p^{(e_p + v_p(i))/q_i} \\in \\mathbb{Z} \\implies iM = m_i^{q_i} \\quad (1 \\le i \\le n)',
            reason: 'Reconstruct each integer base $m_i$ directly from its prime factorization.',
          },
          {
            math: 'n = 1:\\; M = 2^2 = 4; \\qquad n \\ge 2:\\; e_2 \\ge 1 \\implies iM \\ge M \\ge 2 \\implies m_i \\ge 2,\\; q_i \\ge 2',
            reason: 'Confirm $m_i \\ge 2$ and $q_i \\ge 2$ for every term, so $M < 2M < \\dots < nM$ is an $n$-term arithmetic progression of proper perfect powers.',
            highlight: true,
          },
        ],
        math: [
          'q_i \\mid \\bigl(e_p + v_p(i)\\bigr) = v_p(iM) \\; (\\forall p \\le n) \\implies iM = \\Bigl(\\prod_{p \\le n} p^{(e_p + v_p(i))/q_i}\\Bigr)^{q_i}',
        ],
        note: 'For $n = 1$, $M = 2^2 = 4$ suffices; for $n \\ge 2$, the prime $2 \\le n$ has $e_2 \\ge 1$, ensuring $M \\ge 2$, so $M < 2M < \\dots < nM$ is a strictly increasing $n$-term arithmetic progression of proper perfect powers.',
        isKeyManipulation: true,
        tag: 'l3.5-ver',
        chips: [{ text: 'M, 2M, …, nM are perfect powers', tone: 'gold', tag: 'l3.5-ver' }],
      },
    ],
    takeaway:
      'When a construction requires several related multiples $iM$ to be perfect powers simultaneously, move CRT up into the $p$-adic exponents $e_p = v_p(M)$ modulo distinct prime target exponents $q_i$.',
    pitfall:
      'First, assigning primes directly to $iM$ via ordinary CRT fails because $1, 2, \\dots, n$ share small prime factors. Second, allowing $e_p = 0$ can yield $M = 1$, violating $m \\ge 2$. Give an explicit witness like $M = 4$ for $n = 1$, since no prime is $\\le 1$.\n\nThird, remember that the target exponents $q_1, \\dots, q_n$ must be pairwise coprime for CRT to apply.',
  },
];
