import type { ProofItemData } from './types';

/**
 * Chapter 5: Fermat's Little Theorem, Euler's, Wilson's & Binomial Congruences
 * Theory Inventory (20 items): Thm 5.1 through Thm 5.20 (original PDF pp. 172–187 + curriculum pillars)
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
    interactiveBridge: 'concept-whiteboard',
    priority: 'essential',
    page: 172,
    statement:
      'Let $p$ be a prime and let $a \\in \\mathbb{Z}$. (a) If $p \\nmid a$, then $a^{p-1} \\equiv 1 \\pmod{p}$. (b) In full generality (for every integer $a \\in \\mathbb{Z}$, whether or not $p \\mid a$), $a^p \\equiv a \\pmod{p}$.',
    keyIdea:
      'Multiply the nonzero residues $1, 2, \\dots, p - 1$ by $a$: because $p \\nmid a$, the scaled list $a, 2a, \\dots, (p - 1)a$ permutes $1, 2, \\dots, p - 1$ modulo $p$ (Lemma 4.9(2)), so taking products and cancelling $(p - 1)!$ yields $a^{p-1} \\equiv 1 \\pmod{p}$.',
    whyItWorks:
      'Because $p$ is prime and $p \\nmid a$, multiplication by $a$ bijects the $p - 1$ nonzero residue classes modulo $p$ onto themselves.\n\nTaking the product of all classes before and after scaling pulls out a factor of $a^{p-1}$ while leaving $(p - 1)!$ unchanged. Cancelling $(p - 1)!$ then leaves $a^{p-1} \\equiv 1 \\pmod{p}$.',
    steps: [
      {
        label: '1. Form the Scaled Nonzero Multiples',
        math: ['\\{a,\\; 2a,\\; 3a,\\; \\dots,\\; (p - 1)a\\}'],
        note: 'Assume $p \\nmid a$. None of these multiples is divisible by $p$: if $p \\mid ka$ ($1 \\le k \\le p - 1$), Euclid’s Lemma (Lemma 2.6) forces $p \\mid k$, impossible.',
        tag: 'set',
        chips: [{ text: 'Multiples $ka$ ($1 \\le k < p$)', tone: 'blue', tag: 'set' }],
      },
      {
        label: '2. Prove the Multiples Permute {1, 2, …, p − 1} (mod p)',
        math: ['k_1 a \\equiv k_2 a \\pmod{p} \\implies p \\mid (k_1 - k_2)a \\implies p \\mid (k_1 - k_2) \\implies k_1 = k_2'],
        note: 'Since $p \\nmid a$, Lemma 2.6 converts $p \\mid (k_1 - k_2)a$ to $p \\mid (k_1 - k_2)$, and $|k_1 - k_2| < p$ forces $k_1 = k_2$. Thus the $p - 1$ multiples $a, 2a, \\dots, (p - 1)a$ are pairwise incongruent and nonzero modulo $p$, permuting $\\{1, 2, \\dots, p - 1\\}$ modulo $p$ (Lemma 4.9(2)).',
        isKeyManipulation: true,
        tag: 'perm',
        chips: [{ text: 'Permutes $1, \\dots, p - 1$ mod $p$', tone: 'gold', tag: 'perm' }],
      },
      {
        label: '3. Multiply All Elements and Cancel (p − 1)!',
        math: [
          'a \\cdot (2a) \\cdots ((p - 1)a) \\equiv 1 \\cdot 2 \\cdots (p - 1) \\pmod{p}',
          '(p - 1)!\\,a^{p-1} \\equiv (p - 1)! \\pmod{p} \\implies a^{p-1} \\equiv 1 \\pmod{p}',
        ],
        note: 'Multiplying the $p - 1$ scaled multiples yields $(p - 1)!\\,a^{p-1} \\equiv (p - 1)! \\pmod{p}$. Since $p$ is prime and every factor in $(p - 1)!$ is smaller than $p$, Lemma 1.16(a) gives $\\gcd((p - 1)!, p) = 1$.\n\nModular Cancellation from Theorem 4.3 therefore cancels $(p - 1)!$ and proves part (a).',
        tag: 'cancel',
        chips: [
          { text: '$a^{p-1} \\equiv 1 \\pmod{p}$', tone: 'green', tag: 'cancel' },
        ],
      },
      {
        label: '4. Upgrade to Unconditional Form aᵖ ≡ a (mod p)',
        math: ['p \\nmid a \\implies a^p = a \\cdot a^{p-1} \\equiv a \\pmod{p}; \\qquad p \\mid a \\implies a^p \\equiv 0 \\equiv a \\pmod{p}'],
        note: 'Multiplying (a) by $a$ handles $p \\nmid a$, while both sides vanish modulo $p$ when $p \\mid a$, proving (b) for all $a \\in \\mathbb{Z}$.',
        tag: 'uncond',
        chips: [{ text: '$a^p \\equiv a \\pmod{p}$', tone: 'violet', tag: 'uncond' }],
      },
    ],
    altSolutions: [
      {
        title: "Proof 2: Induction & Freshman's Dream",
        summary: 'Use $p \\mid \\binom{p}{k}$ for $1 \\le k \\le p - 1$ to establish $(x + y)^p \\equiv x^p + y^p \\pmod{p}$ and induct on $a$.',
        steps: [
          {
            label: '1. Interior Binomial Divisibility & Freshman’s Dream',
            whyMove: 'Show $p$ divides every middle binomial coefficient $\\binom{p}{k}$ ($1 \\le k \\le p - 1$) so the binomial expansion collapses to $(x + y)^p \\equiv x^p + y^p \\pmod{p}$.',
            lines: [
              {
                math: 'k!\\binom{p}{k} = p(p - 1)\\cdots(p - k + 1), \\qquad \\gcd(k!, p) = 1 \\xrightarrow{\\text{Thm 1.8(d)}} p \\mid \\binom{p}{k}',
                reason: 'Every factor of $k!$ is smaller than prime $p$, so $p$ cannot cancel out of the numerator.',
              },
              {
                math: '(x + y)^p = x^p + \\sum_{k=1}^{p-1} \\binom{p}{k} x^{p-k} y^k + y^p \\equiv x^p + y^p \\pmod{p}',
                reason: 'Every interior term $1 \\le k \\le p - 1$ carries a factor of $p$ and vanishes modulo $p$.',
                highlight: true,
              },
            ],
            math: [
              'k!\\binom{p}{k} = p(p - 1)\\cdots(p - k + 1) \\implies p \\mid \\binom{p}{k} \\quad (1 \\le k \\le p - 1)',
              '(x + y)^p = x^p + \\sum_{k=1}^{p-1} \\binom{p}{k} x^{p-k} y^k + y^p \\equiv x^p + y^p \\pmod{p}',
            ],
            note: 'Because $p$ is prime and $1 \\le k \\le p - 1$, $p$ divides the numerator of $\\binom{p}{k}$ while $\\gcd(k!, p) = 1$, so Theorem 1.8(d) (Euclid’s Lemma) forces $p \\mid \\binom{p}{k}$ and every interior binomial term vanishes modulo $p$.',
            isKeyManipulation: true,
            tag: 'fd',
            chips: [{ text: '$(x + y)^p \\equiv x^p + y^p$', tone: 'blue', tag: 'fd' }],
          },
          {
            label: '2. Induction on a ≥ 0 and Extension to a < 0',
            whyMove: 'Step upward from $a = 0$ by setting $x = a, y = 1$ in Freshman’s Dream, then flip signs for negative integers and cancel $a$ when $p \\nmid a$.',
            lines: [
              {
                math: '0^p = 0 \\equiv 0 \\pmod{p}; \\qquad (a + 1)^p \\equiv a^p + 1^p \\equiv a + 1 \\pmod{p}',
                reason: 'The inductive hypothesis $a^p \\equiv a \\pmod{p}$ advances $a \\mapsto a + 1$ in one line.',
              },
              {
                math: 'a = -b < 0:\\; p = 2 \\Rightarrow (-b)^2 = b^2 \\equiv b \\equiv -b \\pmod{2}; \\qquad p \\text{ odd} \\Rightarrow (-b)^p = -b^p \\equiv -b \\pmod{p}',
                reason: 'Both parity cases extend $a^p \\equiv a \\pmod{p}$ to negative integers, and Thm 4.3 cancels $a$ when $p \\nmid a$.',
                highlight: true,
              },
            ],
            math: ['0^p \\equiv 0, \\qquad (a + 1)^p \\equiv a^p + 1^p \\equiv a + 1 \\pmod{p}'],
            note: 'For $a = -b < 0$: if $p = 2$, $(-b)^2 = b^2 \\equiv b \\equiv -b \\pmod{2}$; if $p$ is odd, $(-b)^p = -b^p \\equiv -b \\pmod{p}$. Cancelling $a$ when $p \\nmid a$ yields (a).',
            tag: 'ind',
            chips: [{ text: '$a^p \\equiv a \\pmod{p}$', tone: 'green', tag: 'ind' }],
          },
        ],
      },
      {
        title: 'Proof 3: Combinatorial Necklace Counting',
        summary: 'Partition the $a^p - a$ non-monochromatic color strings of length $p$ into cyclic orbits of exact size $p$.',
        steps: [
          {
            label: '1. Remove Monochromatic Strings',
            whyMove: 'Count ordered length-$p$ strings over $a$ colors and discard the $a$ constant strings so cyclic rotation acts without fixed points.',
            lines: [
              {
                math: '\\#\\{\\text{all length-}p \\text{ strings over } a \\text{ colors}\\} = a^p, \\qquad \\#\\{\\text{monochromatic strings}\\} = a',
                reason: 'Each of the $p$ bead positions independently picks one of $a \\ge 1$ colors, and $a$ strings use one color throughout.',
              },
              {
                math: '\\#\\{\\text{non-monochromatic strings}\\} = a^p - a',
                reason: 'Subtracting the $a$ single-color strings isolates the set on which cyclic shifts have nontrivial period.',
                highlight: true,
              },
            ],
            math: ['\\#\\{\\text{non-monochromatic strings of length } p \\text{ over } a \\text{ colors}\\} = a^p - a'],
            note: 'Let $a \\ge 1$. Among all $a^p$ ordered bead strings of length $p$, exactly $a$ have all $p$ beads the same color.',
            tag: 'neck1',
            chips: [{ text: '$a^p - a$ strings', tone: 'blue', tag: 'neck1' }],
          },
          {
            label: '2. Minimal Rotation Period Forces Orbit Size p',
            whyMove: 'Apply the Division Algorithm to the minimal positive rotation period $d$ of a string $w$ to show $d \\mid p$, forcing $d = p$ because $p$ is prime.',
            lines: [
              {
                math: 'd := \\min\\{t \\ge 1 : \\operatorname{shift}_t(w) = w\\}, \\qquad p = qd + r \\; (0 \\le r < d)',
                reason: 'Since rotating by $p$ returns $w$ to itself, the minimal positive period $d$ exists and satisfies $1 \\le d \\le p$.',
              },
              {
                math: '\\operatorname{shift}_r(w) = \\operatorname{shift}_{p - qd}(w) = w \\implies r = 0 \\implies d \\mid p \\implies d \\in \\{1, p\\}',
                reason: 'Any remainder $0 < r < d$ would violate minimality of $d$; since $w$ is non-monochromatic, $d \\ne 1$, forcing $d = p$.',
                highlight: true,
              },
            ],
            math: ['d = \\min\\{t \\ge 1 : \\text{shift}_t(w) = w\\} \\implies d \\mid p \\implies d \\in \\{1, p\\}'],
            note: 'By the Division Algorithm (Theorem 1.3), write $p = qd + r$ ($0 \\le r < d$). Since shifting by $p$ or $q$ times by $d$ leaves $w$ unchanged, we get $\\text{shift}_r(w) = \\text{shift}_p(w) = w$, contradicting minimality of $d$ unless $r = 0$. Because $w$ is non-monochromatic, $d \\ne 1$, so $d = p$.',
            isKeyManipulation: true,
            tag: 'neck2',
            chips: [{ text: 'Every orbit has size $p$', tone: 'gold', tag: 'neck2' }],
          },
          {
            label: '3. Partition Count Gives p | (aᵖ − a)',
            whyMove: 'Group the $a^p - a$ non-monochromatic strings into disjoint cyclic necklaces of uniform size $p$ so $p$ divides their total count.',
            lines: [
              {
                math: 'a^p - a = p \\cdot \\#\\{\\text{non-monochromatic } p\\text{-bead necklaces}\\} \\implies p \\mid (a^p - a)',
                reason: 'Disjoint orbits of uniform size $p$ divide the total count $a^p - a$ evenly for every $a \\ge 1$.',
              },
              {
                math: '\\forall\\, a \\in \\mathbb{Z},\\; \\exists\\, a\' \\ge 1:\\; a \\equiv a\' \\pmod{p} \\implies a^p \\equiv (a\')^p \\equiv a\' \\equiv a \\pmod{p}',
                reason: 'Replacing any integer $a$ by a positive congruent representative extends part (b) to all of $\\mathbb{Z}$.',
                highlight: true,
              },
            ],
            math: ['p \\mid (a^p - a) \\implies a^p \\equiv a \\pmod{p}'],
            note: 'Every cyclic equivalence class has size $p$, proving (b) for $a \\ge 1$, and by congruence reduction $a\' \\equiv a \\pmod{p}$ for all $a \\in \\mathbb{Z}$.',
            tag: 'neck3',
            chips: [{ text: '$p \\mid (a^p - a)$', tone: 'green', tag: 'neck3' }],
          },
        ],
      },
    ],
    takeaway:
      'When a prime $p$ does not divide $a$, reduce exponents modulo $p - 1$ rather than modulo $p$; for example, $5^{2026} = (5^{12})^{168} \\cdot 5^{10} \\equiv 5^{10} \\equiv 12 \\pmod{13}$.',
    pitfall:
      'Reducing exponents modulo $p$ instead of $p - 1$ (modulo $11$, $2^{11} \\equiv 2^{11 \\bmod 10} = 2^1 \\equiv 2 \\pmod{11}$, not $2^{11 \\bmod 11} = 1$), or applying $a^{p-1} \\equiv 1 \\pmod{p}$ when $p \\mid a$ (where $a^{p-1} \\equiv 0$, not $1$; use the unconditional form $a^p \\equiv a \\pmod{p}$ instead).',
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
    interactiveBridge: 'concept-whiteboard',
    page: 174,
    statement:
      'Let $n > 1$ be a composite integer. (1) $n$ is a pseudoprime to base $a$ (where $\\gcd(a, n) = 1$) if $a^{n-1} \\equiv 1 \\pmod{n}$. When $a = 2$, it is simply called a pseudoprime (equivalently, an odd composite $n$ satisfying $2^n \\equiv 2 \\pmod{n}$). (2) $n$ is an absolute pseudoprime, or Carmichael number, if $a^{n-1} \\equiv 1 \\pmod{n}$ for every integer $a$ with $\\gcd(a, n) = 1$.',
    keyIdea:
      'Fermat’s Little Theorem is necessary but not sufficient for primality: composite integers such as $341 = 11 \\cdot 31$ satisfy $2^{n-1} \\equiv 1 \\pmod{n}$, while Carmichael numbers such as $561 = 3 \\cdot 11 \\cdot 17$ satisfy $a^{n-1} \\equiv 1 \\pmod{n}$ for every coprime base $a$.',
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
        math: ['n \\mid (2^n - 2) \\implies 2^{(2^n - 1) - 1} \\equiv 1 \\pmod{2^n - 1}'],
        note: 'If $n$ is an odd base-$2$ pseudoprime with proper divisor $1 < d < n$, then $1 < 2^d - 1 < 2^n - 1$ and $(2^d - 1) \\mid (2^n - 1)$ make $2^n - 1$ odd composite, while $2^n \\equiv 1 \\pmod{2^n - 1}$ and $n \\mid (2^n - 2)$ give $2^{(2^n - 1) - 1} = (2^n)^{(2^n - 2)/n} \\equiv 1 \\pmod{2^n - 1}$.',
        isKeyManipulation: true,
        tag: 'mersenne',
        chips: [{ text: '$2^n - 1$ is base-2 psp', tone: 'gold', tag: 'mersenne' }],
      },
      {
        label: '3. Absolute Pseudoprimes (Carmichael Numbers): n = 561',
        math: ['n = 561 = 3 \\cdot 11 \\cdot 17, \\qquad (3 - 1),\\; (11 - 1),\\; (17 - 1) \\mid (n - 1) = 560'],
        note: 'Because $2, 10,$ and $16$ all divide $n - 1 = 560$, Fermat’s Little Theorem combined with CRT forces $a^{560} \\equiv 1 \\pmod{561}$ for every integer $a$ coprime to $n = 561$.',
        tag: 'carm',
        chips: [{ text: '$561 = 3 \\cdot 11 \\cdot 17$', tone: 'violet', tag: 'carm' }],
      },
    ],
    takeaway:
      'Passing $2^{n-1} \\equiv 1 \\pmod{n}$ does not prove primality ($341$ fails at base $3$), and even passing the Fermat congruence for every coprime base admits composite solutions, namely the Carmichael numbers ($561, 1105, 1729, 2465, 2821, \\dots$).',
    pitfall:
      'Confusing a base-$2$ pseudoprime with a Carmichael number ($341 = 11 \\cdot 31$ passes base $2$ yet fails base $3$), or treating the congruence $a^{n-1} \\equiv 1 \\pmod{n}$ as a sufficient test for primality.',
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
      'For sufficiency, apply Fermat’s Little Theorem at each prime $p_i \\mid n$ and combine by CRT; for necessity, the coprime witness $a = 1 + n/p$ rules out any repeated prime factor $p^k \\parallel n$ ($k \\ge 2$), and lifting a primitive root $g \\bmod p$ via CRT forces $(p - 1) \\mid (n - 1)$.',
    steps: [
      {
        label: '1. Sufficiency (⇐): Lift FLT Across Distinct Primes via CRT',
        whyMove: 'Because $n$ is square-free, its prime divisors are pairwise coprime; check $a^{n-1} \\equiv 1$ at each prime $p \\mid n$ via Fermat’s Little Theorem and glue them with CRT.',
        lines: [
          {
            math: 'n \\text{ square-free},\\; \\gcd(a, n) = 1 \\implies \\forall\\, p \\mid n,\\; p \\nmid a',
            reason: 'Any base coprime to $n$ is coprime to each individual prime factor $p \\mid n$.',
          },
          {
            math: '(p - 1) \\mid (n - 1) \\xrightarrow{\\text{Thm 5.1(a)}} a^{n-1} = \\bigl(a^{p-1}\\bigr)^{(n-1)/(p-1)} \\equiv 1 \\pmod{p}',
            reason: 'Condition (2) makes $(n - 1)/(p - 1)$ an integer, so Fermat’s Little Theorem (Theorem 5.1(a)) turns $a^{n-1}$ into a power of $a^{p-1} \\equiv 1 \\pmod{p}$.',
          },
          {
            math: '\\forall\\, p \\mid n,\\; a^{n-1} \\equiv 1 \\pmod{p} \\xrightarrow{\\text{Thm 4.7}} a^{n-1} \\equiv 1 \\pmod{n}',
            reason: 'Because $n$ is square-free, its pairwise coprime prime factors merge via CRT (Theorem 4.7) into $a^{n-1} \\equiv 1 \\pmod{n}$ for every coprime $a$, proving $n$ is Carmichael.',
            highlight: true,
          },
        ],
        math: ['(p - 1) \\mid (n - 1) \\implies a^{n-1} = \\bigl(a^{p-1}\\bigr)^{(n-1)/(p-1)} \\equiv 1 \\pmod{p} \\implies a^{n-1} \\equiv 1 \\pmod{n}'],
        note: 'When $n$ is square-free and $\\gcd(a, n) = 1$, Theorem 5.1(a) gives $a^{p-1} \\equiv 1 \\pmod{p}$ at each prime divisor $p \\mid n$, and Theorem 4.7 merges them modulo $n$.',
        tag: 'suff',
        chips: [{ text: 'CRT merges $a^{n-1} \\equiv 1 \\pmod{p}$', tone: 'blue', tag: 'suff' }],
      },
      {
        label: '2. Necessity (⇒): Witness a = 1 + n/p Forces Square-Freeness',
        whyMove: 'Suppose $p^k \\parallel n$ with $k \\ge 2$ and test the tailor-made witness $a = 1 + n/p$: every higher binomial power vanishes modulo $p^k$, leaving a contradiction in the linear term.',
        lines: [
          {
            math: 'p^k \\parallel n \\; (k \\ge 2), \\quad a := 1 + \\frac{n}{p} \\implies \\text{every prime dividing } n \\text{ divides } \\frac{n}{p} \\implies \\gcd(a, n) = 1',
            reason: 'Because $k \\ge 2$, every prime factor of $n$ (including $p$) still divides $n/p$, so $a$ is a legal Carmichael base.',
          },
          {
            math: '2(k - 1) \\ge k \\implies p^k \\mid \\left(\\frac{n}{p}\\right)^2, \\qquad 2k - 1 \\ge k \\implies p^k \\mid n \\cdot \\frac{n}{p}',
            reason: 'Because $k \\ge 2$, Theorem 2.13 ensures $p^k$ divides $(n/p)^2$ (and every higher power) as well as $n(n/p)$.',
          },
          {
            math: '1 \\equiv a^{n-1} = \\left(1 + \\frac{n}{p}\\right)^{n-1} \\equiv 1 + (n - 1)\\frac{n}{p} \\equiv 1 - \\frac{n}{p} \\pmod{p^k} \\implies p^k \\mid \\frac{n}{p}',
            reason: 'This contradicts $p^{k-1} \\parallel (n/p)$, proving $p^2 \\nmid n$ for every prime $p$.',
            highlight: true,
          },
        ],
        math: [
          'p^k \\parallel n \\; (k \\ge 2), \\quad a = 1 + \\frac{n}{p} \\implies \\gcd(a, n) = 1',
          '1 \\equiv a^{n-1} = \\left(1 + \\frac{n}{p}\\right)^{n-1} \\equiv 1 + (n - 1)\\frac{n}{p} \\equiv 1 - \\frac{n}{p} \\pmod{p^k}',
        ],
        note: 'Since $k \\ge 2$, every prime dividing $n$ (including $p$) divides $n/p$, so $\\gcd(a, n) = 1$. Moreover $2(k - 1) \\ge k$ and $2k - 1 \\ge k$ (Theorem 2.13) make every quadratic-or-higher binomial term and $n(n/p)$ vanish modulo $p^k$, leaving $p^k \\mid (n/p)$ and contradicting $p^{k-1} \\parallel (n/p)$.',
        isKeyManipulation: true,
        tag: 'sqfree',
        chips: [
          { text: '$a = 1 + n/p$', tone: 'gold', tag: 'sqfree' },
          { text: '$p^2 \\nmid n$', tone: 'green', tag: 'sqfree' },
        ],
      },
      {
        label: '3. Necessity (⇒): Lift Primitive Root g mod p via CRT',
        whyMove: 'Use square-freeness ($\\gcd(p, n/p) = 1$) to lift a primitive root $g \\bmod p$ to a global unit $a \\pmod{n}$ so $a^{n-1} \\equiv 1 \\pmod{n}$ forces $(p - 1) \\mid (n - 1)$.',
        lines: [
          {
            math: '\\operatorname{ord}_p(g) = p - 1 \\; (\\text{Ch. 9 preview, Thm 9.8}); \\qquad \\text{CRT: } a \\equiv g \\pmod{p},\\; a \\equiv 1 \\pmod{n/p}',
            reason: 'Pick $g$ of exact order $p - 1$ mod $p$ (proved independently later in Ch. 9, Thm 9.8); square-freeness gives $\\gcd(p, n/p) = 1$, so Theorem 4.7 and Lemma 1.16(a) build $a$ with $\\gcd(a, n) = 1$.',
          },
          {
            math: 'a^{n-1} \\equiv 1 \\pmod{n} \\implies g^{n-1} \\equiv 1 \\pmod{p}',
            reason: 'Reducing the Carmichael congruence modulo the divisor $p \\mid n$ gives $g^{n-1} \\equiv 1 \\pmod{p}$.',
          },
          {
            math: 'n - 1 = q(p - 1) + r \\; (0 \\le r < p - 1) \\implies g^r \\equiv g^{n-1} \\equiv 1 \\pmod{p} \\implies r = 0 \\implies (p - 1) \\mid (n - 1)',
            reason: 'Dividing $n - 1$ by $p - 1$ yields a power of $g$ congruent to $1 \\pmod{p}$ with exponent below $p - 1$; minimality of the order $p - 1$ forces $r = 0$, proving condition (2).',
            highlight: true,
          },
        ],
        math: ['a \\equiv g \\pmod{p}, \\quad a \\equiv 1 \\pmod{n/p} \\implies \\gcd(a, n) = 1 \\implies g^{n-1} \\equiv 1 \\pmod{p}'],
        note: 'Let $g$ have exact multiplicative order $p - 1$ modulo $p$ (proved independently later in Ch. 9, Thm 9.8). Since $n$ is square-free, $\\gcd(p, n/p) = 1$, so Theorem 4.7 and Lemma 1.16(a) build an integer $a$ with $\\gcd(a, n) = 1$.\n\nReducing $n - 1$ modulo $p - 1$ yields a power of $g$ congruent to $1 \\pmod{p}$ with exponent below $p - 1$. By minimality of the order $p - 1$, that remainder must be $0$, so $(p - 1) \\mid (n - 1)$.',
        tag: 'primroot',
        chips: [{ text: '$(p - 1) \\mid (n - 1)$', tone: 'violet', tag: 'primroot' }],
      },
      {
        label: '4. Two Structural Consequences: Odd & ≥ 3 Prime Factors',
        whyMove: 'Apply Korselt’s two divisibility constraints immediately to eliminate all even composites and all semiprimes $n = pq$.',
        lines: [
          {
            math: 'n \\text{ composite and square-free} \\implies \\exists\\, p \\ge 3,\\; p \\mid n \\implies 2 \\mid (p - 1) \\mid (n - 1) \\implies n \\text{ is odd}',
            reason: 'No composite power of $2$ is square-free, so $n$ has an odd prime factor $p$, forcing $n - 1$ even.',
          },
          {
            math: 'n = pq \\; (p < q) \\implies pq - 1 = p(q - 1) + (p - 1) \\implies (q - 1) \\mid (p - 1)',
            reason: 'Since $0 < p - 1 < q - 1$, this is impossible, forcing every Carmichael number to have at least three distinct odd prime factors.',
            highlight: true,
          },
        ],
        math: ['2 \\mid (p - 1) \\mid (n - 1) \\implies n \\text{ odd}; \\qquad n = pq \\; (p < q) \\implies (q - 1) \\mid (p - 1) \\; (\\text{contra.})'],
        note: 'Since $n > 1$ is both composite and square-free, it cannot be a power of $2$ and therefore has an odd prime factor $p \\mid n$, forcing $2 \\mid (p - 1) \\mid (n - 1)$, so $n$ is odd; moreover $n$ cannot be a semiprime $pq$ ($p < q$), since $pq - 1 = p(q - 1) + (p - 1)$ forces $(q - 1) \\mid (p - 1)$, contradicting $0 < p - 1 < q - 1$.',
        tag: 'conseq',
        chips: [{ text: 'Odd & $\\ge 3$ prime factors', tone: 'red', tag: 'conseq' }],
      },
    ],
    takeaway:
      'Korselt’s criterion characterizes Carmichael numbers completely by two divisibility checks: $n$ is square-free ($p^2 \\nmid n$) and $(p - 1) \\mid (n - 1)$ for every prime $p \\mid n$. As a direct consequence, every Carmichael number is odd and has at least three distinct prime factors.',
    pitfall:
      'Checking $(p - 1) \\mid (n - 1)$ without checking square-freeness: $n = 9 = 3^2$ satisfies $(3 - 1) \\mid 8$, yet $2^8 = 256 \\equiv 4 \\not\\equiv 1 \\pmod{9}$. Remember also that a Carmichael number satisfies $a^{n-1} \\equiv 1 \\pmod{n}$ only for bases with $\\gcd(a, n) = 1$, not for bases sharing a factor with $n$.',
    relations: [
      { kind: 'requires', target: '2/thm-2.13' },
      { kind: 'requires', target: '4/thm-4.7' },
      { kind: 'requires', target: '5/def-5.2' },
      { kind: 'requires', target: '5/thm-5.1' },
    ],
  },
  {
    id: 'thm-5.20',
    chapter: 5,
    badge: 'Thm 5.20',
    title: 'Strong Pseudoprimes & the Miller-Rabin Witness Theorem',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    source: 'Burton §16.2 Thm 16.4 (Strong Pseudoprimes)',
    statement:
      'Let $n > 1$ be an odd integer and write $n - 1 = 2^h m$ with $h \\ge 1$ and $m$ odd. (1) **Strong Fermat Necessary Condition**: If $n$ is prime and $n \\nmid a$, then either $a^m \\equiv 1 \\pmod{n}$ or $a^{2^j m} \\equiv -1 \\pmod{n}$ for some $0 \\le j \\le h - 1$. (2) **Strong Pseudoprime & Witness**: An odd composite $n$ satisfying this condition for a coprime base $a$ is a **strong pseudoprime to base $a$**; any base $a \\in \\{1, \\dots, n - 1\\}$ failing it (including any non-coprime base, which automatically fails $a^{n-1} \\equiv 1 \\pmod{n}$) is a **Miller-Rabin witness** proving $n$ is composite. (3) **No Strong Carmichael Numbers (Rabin)**: Every odd composite $n$ (including every Carmichael number such as $561 = 3 \\cdot 11 \\cdot 17$) has strong witnesses; by Rabin’s theorem (stated here without proof), at least $\\frac{3}{4}(n - 1)$ bases in $\\{1, \\dots, n - 1\\}$ expose compositeness.',
    keyIdea:
      'Instead of jumping straight to $a^{n-1} \\bmod n$, factor out the $2$-part $n - 1 = 2^h m$ and track the repeated-squaring chain $a^m, a^{2m}, \\dots, a^{2^h m} \\pmod{n}$.\n\nIn the field $\\mathbb{F}_p$, the last residue before $1$ must be $-1$. Composite moduli, however, admit nontrivial square roots of $1$ that expose compositeness even for Carmichael numbers.',
    whyItWorks:
      'Carmichael numbers such as $561$ pass the ordinary Fermat test because every prime factor reaches $1$ by exponent $n - 1$.\n\nTracking the squaring chain $a^m, a^{2m}, \\dots, a^{n-1}$ catches them because distinct prime factors can hit $1$ at different steps. This gives $x \\not\\equiv \\pm 1$ with $x^2 \\equiv 1 \\pmod{n}$, proving compositeness and yielding a nontrivial factor $\\gcd(x - 1, n)$.',
    steps: [
      {
        label: '1. Factor Out the 2-Part of n − 1 and Build the Squaring Chain',
        math: [
          'n - 1 = 2^h m \\quad (h \\ge 1,\\; m \\text{ odd}), \\qquad x_j := a^{2^j m} \\bmod n \\quad (0 \\le j \\le h)',
          'x_0 = a^m, \\qquad x_{j+1} \\equiv x_j^2 \\pmod{n}, \\qquad x_h = a^{n-1}',
        ],
        note: 'Write the even number $n - 1$ uniquely as $2^h m$ with $m$ odd. Computing $x_0 = a^m \\bmod n$ and squaring $h$ times reaches $x_h = a^{n-1} \\bmod n$ at the same computational cost as Fermat’s test while inspecting every intermediate square root of $1$ along the way.',
        tag: 'mr-chain',
        chips: [{ text: '$n - 1 = 2^h m$, squaring chain $x_j$', tone: 'blue', tag: 'mr-chain' }],
      },
      {
        label: '2. Prime Field Dichotomy: Only ±1 Can Square to 1 mod p',
        math: [
          'x_0 \\not\\equiv 1 \\pmod{p},\\; x_h \\equiv 1 \\pmod{p} \\implies \\exists\\, j < h:\\; x_j \\not\\equiv 1 \\text{ and } x_j^2 = x_{j+1} \\equiv 1 \\pmod{p}',
          'p \\mid (x_j - 1)(x_j + 1),\\; p \\nmid (x_j - 1) \\xrightarrow{\\text{Lem 4.15}} x_j \\equiv -1 \\pmod{p}',
        ],
        note: 'If $n = p$ is prime and $p \\nmid a$, Fermat’s Little Theorem (Theorem 5.1) gives $x_h \\equiv 1 \\pmod{p}$. Unless the chain starts at $x_0 \\equiv 1$, let $j$ be the largest index with $x_j \\not\\equiv 1 \\pmod{p}$.\n\nThen $x_j^2 \\equiv 1 \\pmod{p}$. Since $\\mathbb{F}_p$ has no zero divisors (Lemma 4.15), the only non-$1$ square root of $1$ is $-1$, forcing $x_j \\equiv -1 \\pmod{p}$.',
        isKeyManipulation: true,
        tag: 'mr-prime',
        chips: [{ text: '$x_j^2 \\equiv 1 \\implies x_j \\equiv \\pm 1 \\pmod{p}$', tone: 'gold', tag: 'mr-prime' }],
      },
      {
        label: '3. Detecting Carmichael Number n = 561 with Base a = 2',
        math: [
          '561 - 1 = 560 = 2^4 \\cdot 35 \\; (h = 4,\\; m = 35): \\quad 2^{35} \\equiv 263,\\; 2^{70} \\equiv 166,\\; 2^{140} \\equiv 67,\\; 2^{280} \\equiv 1 \\pmod{561}',
          '67^2 \\equiv 1 \\pmod{561},\\; 67 \\not\\equiv \\pm 1 \\pmod{561} \\implies \\gcd(67 - 1, 561) = \\gcd(66, 561) = 33',
        ],
        note: 'Although $561 = 3 \\cdot 11 \\cdot 17$ satisfies $a^{560} \\equiv 1 \\pmod{561}$ for every coprime base, base $a = 2$ jumps to $1$ at $2^{280}$ directly from $67 \\not\\equiv -1 \\pmod{561}$.\n\nWhenever $n \\mid (x - 1)(x + 1)$ with $n \\nmid (x \\pm 1)$, Theorem 1.8(d) ensures $1 < \\gcd(x - 1, n) < n$. Here $\\gcd(67 - 1, 561) = 33$ splits $561 = 33 \\cdot 17$ nontrivially.',
        isKeyManipulation: true,
        tag: 'mr-561',
        chips: [
          { text: '$2^{140} \\equiv 67 \\not\\equiv -1 \\pmod{561}$', tone: 'red', tag: 'mr-561' },
          { text: '$\\gcd(66, 561) = 33$', tone: 'green', tag: 'mr-561' },
        ],
      },
      {
        label: '4. Strong Pseudoprimes Exist, Yet Every Composite Has ≥ 3/4 Witnesses',
        math: [
          'n = 2047 = 23 \\cdot 89:\\; 2046 = 2 \\cdot 1023,\\quad 2^{1023} = (2^{11})^{93} \\equiv 1 \\pmod{2047} \\; (\\text{base-2 strong psp})',
          '\\#\\{\\text{strong liars } a \\in [1, n - 1]\\} \\le \\frac{n - 1}{4} \\implies k \\text{ independent bases: error } \\le 4^{-k}',
        ],
        note: 'Single-base strong pseudoprimes do exist. The smallest for base $2$ is $2047 = 23 \\cdot 89$, which fails at base $3$ because $3^{1023} \\equiv 1565 \\not\\equiv \\pm 1 \\pmod{2047}$.\n\nBy Rabin’s theorem, cited here without proof via the group structure of $(\\mathbb{Z}/n\\mathbb{Z})^\\times$ from Chapter 9, at most $\\frac{1}{4}(n - 1)$ bases in $\\{1, \\dots, n - 1\\}$ can be strong liars, eliminating Carmichael-type exceptions.',
        tag: 'mr-rabin',
        chips: [{ text: 'Strong liars $\\le (n - 1)/4$', tone: 'violet', tag: 'mr-rabin' }],
      },
    ],
    takeaway:
      'The Miller-Rabin test strengthens Fermat’s test at no extra cost by checking the squaring chain $a^m, a^{2m}, \\dots, a^{n-1}$: reaching $1$ without passing through $-1$ exhibits a nontrivial square root of $1$, which certifies compositeness and splits Carmichael numbers.',
    pitfall:
      'Passing the strong Fermat test for one base does not prove primality ($2047 = 23 \\cdot 89$ is a base-$2$ strong pseudoprime). Also check the index range carefully: the condition $a^{2^j m} \\equiv -1 \\pmod{n}$ must hold for some $0 \\le j \\le h - 1$, since $x_h = a^{n-1} \\equiv -1$ already violates Fermat’s Little Theorem.',
    relations: [
      { kind: 'requires', target: '5/thm-5.1' },
      { kind: 'requires', target: '4/lem-4.15' },
      { kind: 'motivates', target: '5/thm-5.3' },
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
      'Extending Lemma 4.10 into an exact primality criterion, every element of $(\\mathbb{Z}/p\\mathbb{Z})^\\times$ except the self-inverses $1$ and $p - 1$ pairs with a distinct inverse $a\'$ satisfying $aa\' \\equiv 1 \\pmod{p}$, reducing $(p - 1)!$ to $-1 \\pmod{p}$.\n\nConversely, for any composite $n > 4$, the factors of $n$ already appear distinctly inside $(n - 1)!$, forcing $(n - 1)! \\equiv 0 \\pmod{n}$.',
    whyItWorks:
      'In the unit group $(\\mathbb{Z}/p\\mathbb{Z})^\\times$, every residue pairs with its multiplicative inverse so that each pair contributes $1$ to the product.\n\nBecause $p$ is prime, $a^2 \\equiv 1 \\pmod{p}$ has only the two roots $a \\equiv 1$ and $a \\equiv p - 1 \\equiv -1$. Only those two factors remain unpaired, leaving $(p - 1)! \\equiv 1 \\cdot (-1) = -1 \\pmod{p}$.',
    steps: [
      {
        label: '1. Inspect Units (Z/pZ)ˣ and Small Cases',
        whyMove: 'Verify the tiny primes $p = 2, 3$ directly so the main inverse-pairing argument applies cleanly to primes $p \\ge 5$ with interior elements $\\{2, \\dots, p - 2\\}$.',
        lines: [
          {
            math: 'p = 2:\\; 1! = 1 \\equiv -1 \\pmod{2}; \\qquad p = 3:\\; 2! = 2 \\equiv -1 \\pmod{3}',
            reason: 'Both smallest primes satisfy $(p - 1)! \\equiv -1 \\pmod{p}$ by direct evaluation.',
          },
          {
            math: 'p \\ge 5,\\; a \\in (\\mathbb{Z}/p\\mathbb{Z})^\\times = \\{1, 2, \\dots, p - 1\\} \\xrightarrow{\\text{Thm 4.5}} \\exists!\\, a\' \\in \\{1, \\dots, p - 1\\}:\\; aa\' \\equiv 1 \\pmod{p}',
            reason: 'Since $\\gcd(a, p) = 1$ for every $1 \\le a \\le p - 1$, Theorem 4.5 supplies a unique modular inverse for each factor of $(p - 1)!$.',
            highlight: true,
          },
        ],
        math: ['(\\mathbb{Z}/p\\mathbb{Z})^\\times = \\{1, 2, \\dots, p - 1\\}, \\qquad 1! \\equiv -1 \\pmod{2}, \\quad 2! \\equiv -1 \\pmod{3}'],
        note: 'First verify $p = 2$ ($1 \\equiv -1 \\pmod 2$) and $p = 3$ ($2 \\equiv -1 \\pmod 3$) directly; for any prime $p \\ge 5$, Theorem 4.5 supplies a unique multiplicative inverse $a\'$ for every unit $a \\in \\{1, \\dots, p - 1\\}$.',
        tag: 'wheel',
        chips: [{ text: '$(p - 1)$ units in $(\\mathbb{Z}/p\\mathbb{Z})^\\times$', tone: 'blue', tag: 'wheel' }],
      },
      {
        label: '2. Locate Self-Inverse Poles a² ≡ 1 (mod p)',
        whyMove: 'Before pairing $a$ with $a\'$, find all residues equal to their own inverse so we know which factors stay unpaired.',
        lines: [
          {
            math: 'a \\equiv a\' \\pmod{p} \\iff a^2 \\equiv 1 \\pmod{p} \\iff p \\mid (a - 1)(a + 1)',
            reason: 'Self-inverse units are precisely the roots of $a^2 - 1 = (a - 1)(a + 1) \\equiv 0 \\pmod{p}$.',
          },
          {
            math: 'p \\mid (a - 1)(a + 1) \\xrightarrow{\\text{Lem 2.6}} p \\mid (a - 1) \\;\\text{ or }\\; p \\mid (a + 1) \\iff a \\in \\{1,\\; p - 1\\}',
            reason: 'Primality via Euclid’s Lemma (Lemma 2.6) restricts the self-inverse poles to $1$ and $p - 1 \\equiv -1$.',
            highlight: true,
          },
        ],
        math: [
          'a^2 \\equiv 1 \\pmod{p} \\iff p \\mid (a - 1)(a + 1)',
          '\\iff a \\equiv 1 \\;\\text{ or }\\; a \\equiv p - 1 \\pmod{p}',
        ],
        note: 'By Euclid’s Lemma (Lemma 2.6), a prime $p$ dividing $(a - 1)(a + 1)$ must divide $a - 1$ or $a + 1$, so $a = 1$ and $a = p - 1 \\equiv -1$ are the only elements equal to their own inverse modulo $p$.',
        isKeyManipulation: true,
        tag: 'poles',
        chips: [{ text: 'Self-inverses: $a \\in \\{1, p - 1\\}$', tone: 'red', tag: 'poles' }],
      },
      {
        label: '3. Pair Middle Residues into Inverse Chords',
        whyMove: 'Partition the $p - 3$ interior units into $(p - 3)/2$ disjoint inverse pairs $\\{a, a\'\\}$ so their product collapses to $1$.',
        lines: [
          {
            math: '\\{2, 3, \\dots, p - 2\\} = \\bigsqcup_{\\text{chords}} \\{a, a\'\\} \\quad \\Bigl(\\frac{p - 3}{2} \\text{ pairs, each } aa\' \\equiv 1 \\pmod{p}\\Bigr)',
            reason: 'Because Step 2 excluded self-inverses from $\\{2, \\dots, p - 2\\}$, every interior residue pairs with a distinct inverse.',
          },
          {
            math: '(p - 1)! = 1 \\cdot (p - 1) \\prod_{\\{a, a\'\\}} (aa\') \\equiv 1 \\cdot (-1) \\cdot 1^{(p-3)/2} = -1 \\pmod{p}',
            reason: 'Only the two poles $1$ and $p - 1 \\equiv -1$ survive the product, proving Wilson’s congruence.',
            highlight: true,
          },
        ],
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
        whyMove: 'Factor composite $n$ as $ab$ with $a$ its smallest prime divisor to show both factors appear inside $(n - 1)!$ whenever $n > 4$, separating $n = 4$ explicitly.',
        lines: [
          {
            math: 'n = 4:\\; 3! = 6 \\equiv 2 \\not\\equiv -1 \\pmod{4}; \\qquad a := \\min\\{p \\text{ prime} : p \\mid n\\},\\; b := \\frac{n}{a} \\; (1 < a \\le b < n)',
            reason: 'Direct check rules out $n = 4$; for any composite $n > 4$, taking its smallest prime divisor $a$ and $b = n/a$ separates $a < b$ from $n = a^2$ ($a$ prime) exhaustively.',
          },
          {
            math: '1 < a < b < n \\implies a, b \\text{ distinct in } \\{1, \\dots, n - 1\\} \\implies n = ab \\mid (n - 1)!',
            reason: 'Whenever $a < b$, both factors appear separately inside $(n - 1)!$, giving $(n - 1)! \\equiv 0 \\pmod{n}$.',
          },
          {
            math: 'n = a^2 \\; (a \\ge 3 \\text{ prime}) \\implies 1 < a < 2a < n \\implies a(2a) \\mid (n - 1)! \\implies n \\mid (n - 1)!',
            reason: 'For any prime square $a^2 > 4$, both $a$ and $2a$ lie below $n$, so $(n - 1)! \\equiv 0 \\not\\equiv -1 \\pmod{n}$ for every composite $n > 4$; hence $(p - 1)! \\equiv -1 \\pmod{p}$ characterizes primality exactly.',
            highlight: true,
          },
        ],
        math: [
          'n = ab \\; (1 < a < b < n) \\implies ab \\mid (n - 1)!',
          'n = a^2 \\; (a \\ge 3) \\implies a < 2a < n \\implies a^2 \\mid 2a^2 \\mid (n - 1)!',
        ],
        note: 'If $n = 4$, direct inspection gives $3! = 6 \\equiv 2 \\not\\equiv -1 \\pmod{4}$. For any composite $n > 4$, let $a$ be its smallest prime factor and set $b = n/a$.\n\nEither $1 < a < b < n$, giving $n = ab \\mid (n - 1)!$, or $n = a^2$ with $a \\ge 3$, where $a < 2a < n$ also gives $n \\mid (n - 1)!$. Hence $(p - 1)! \\equiv -1 \\pmod{p}$ characterizes primality exactly.',
        tag: 'result',
        chips: [
          { text: 'Composite $n > 4 \\implies 0$', tone: 'gold', tag: 'result' },
          { text: '$n = 4 \\implies 3! \\equiv 2 \\pmod{4}$', tone: 'red', tag: 'result' },
        ],
      },
    ],
    altSolutions: [
      {
        title: 'Proof 2 · Polynomial Identity in 𝔽ₚ[X] Evaluated at X = 0 (MONT Thm 5.9.2)',
        summary: 'Factor $X^{p-1} - 1 \\equiv \\prod_{a=1}^{p-1}(X - a)$ in $\\mathbb{F}_p[X]$ using FLT and Lagrange’s root bound, then evaluate both sides at $X = 0$.',
        steps: [
          {
            label: '1. Form the Monic Difference Polynomial F(X) in 𝔽ₚ[X]',
            whyMove: 'Subtract two monic degree-$(p - 1)$ polynomials that share all $p - 1$ nonzero residues as roots so their leading terms cancel and drop the degree to at most $p - 2$.',
            lines: [
              {
                math: 'F(X) := (X^{p-1} - 1) - \\prod_{a=1}^{p-1}(X - a) \\in \\mathbb{F}_p[X]',
                reason: 'Both $X^{p-1} - 1$ and $\\prod_{a=1}^{p-1}(X - a)$ are monic of degree $p - 1$.',
              },
              {
                math: '\\deg F \\le p - 2',
                reason: 'Subtracting matching leading terms $X^{p-1} - X^{p-1} = 0$ caps the degree of $F$ strictly below $p - 1$.',
                highlight: true,
              },
            ],
            math: [
              'F(X) := (X^{p-1} - 1) - \\prod_{a=1}^{p-1}(X - a) \\in \\mathbb{F}_p[X], \\qquad \\deg F \\le p - 2',
            ],
            note: 'Over the field $\\mathbb{F}_p$, both $X^{p-1} - 1$ and $\\prod_{a=1}^{p-1}(X - a)$ have leading term $X^{p-1}$, so $F(X)$ sits in degree at most $p - 2$ and is ready for the root-count contradiction in Step 2.',
            tag: 'poly-diff',
            chips: [{ text: '$\\deg F \\le p - 2$', tone: 'blue', tag: 'poly-diff' }],
          },
          {
            label: '2. Force F(X) ≡ 0 via FLT and Lagrange’s Root Bound',
            whyMove: 'Verify $F(a) \\equiv 0 \\pmod{p}$ at all $p - 1$ nonzero residues so Lemma 4.15 forces $F$ to be the zero polynomial in $\\mathbb{F}_p[X]$.',
            lines: [
              {
                math: '\\forall\\, a \\in \\{1, \\dots, p - 1\\}:\\; F(a) \\equiv (a^{p-1} - 1) - 0 \\equiv 0 \\pmod{p}',
                reason: 'Fermat’s Little Theorem (Thm 5.1) annihilates $a^{p-1} - 1$, while the linear factor $(a - a)$ makes the product vanish.',
              },
              {
                math: '\\#\\text{roots}(F) = p - 1 > p - 2 \\ge \\deg F \\xrightarrow{\\text{Lem 4.15}} X^{p-1} - 1 \\equiv \\prod_{a=1}^{p-1}(X - a) \\pmod{p}',
                reason: 'A nonzero polynomial of degree at most $p - 2$ over $\\mathbb{F}_p$ cannot have $p - 1$ distinct roots.',
                highlight: true,
              },
            ],
            math: [
              '\\forall\\, a \\in \\{1, \\dots, p - 1\\}:\\; F(a) \\equiv (a^{p-1} - 1) - 0 \\equiv 0 \\pmod{p} \\implies X^{p-1} - 1 \\equiv \\prod_{a=1}^{p-1}(X - a) \\pmod{p}',
            ],
            note: 'By Fermat’s Little Theorem (Thm 5.1), every nonzero residue $a \\in \\mathbb{F}_p^\\times$ is a root of both $X^{p-1} - 1$ and $\\prod(X - a)$, giving $p - 1$ distinct roots in $\\mathbb{F}_p$.\n\nSince a nonzero polynomial of degree at most $p - 2$ has at most $p - 2$ roots over a field (Lem 4.15), $F(X)$ vanishes identically in $\\mathbb{F}_p[X]$.',
            isKeyManipulation: true,
            tag: 'poly-split',
            chips: [{ text: '$X^{p-1} - 1 \\equiv \\prod_{a=1}^{p-1}(X - a)$', tone: 'gold', tag: 'poly-split' }],
          },
          {
            label: '3. Evaluate at X = 0 to Extract (p − 1)! ≡ −1 (mod p)',
            whyMove: 'Plug $X = 0$ into the polynomial identity to equate the constant terms directly.',
            lines: [
              {
                math: 'X = 0:\\quad -1 \\equiv \\prod_{a=1}^{p-1}(-a) = (-1)^{p-1}(p - 1)! \\pmod{p}',
                reason: 'Evaluating identical polynomials in $\\mathbb{F}_p[X]$ at $X = 0$ equates their constant coefficients.',
              },
              {
                math: 'p \\text{ odd} \\implies (-1)^{p-1} = +1 \\implies (p - 1)! \\equiv -1 \\pmod{p}; \\qquad p = 2:\\; 1! = 1 \\equiv -1 \\pmod{2}',
                reason: 'Both odd primes and $p = 2$ yield Wilson’s congruence immediately.',
                highlight: true,
              },
            ],
            math: [
              '-1 \\equiv \\prod_{a=1}^{p-1}(-a) = (-1)^{p-1}(p - 1)! \\pmod{p} \\implies (p - 1)! \\equiv -1 \\pmod{p}',
            ],
            note: 'Plugging $X = 0$ compares the constant terms of both polynomials in $\\mathbb{F}_p[X]$. For every odd prime $p$, $p - 1$ is even so $(-1)^{p-1} = +1$ gives $(p - 1)! \\equiv -1 \\pmod{p}$; for $p = 2$, $1! = 1 \\equiv -1 \\pmod{2}$ holds directly.',
            tag: 'poly-eval',
            chips: [{ text: '$(p - 1)! \\equiv -1 \\pmod{p}$', tone: 'green', tag: 'poly-eval' }],
          },
        ],
      },
    ],
    takeaway:
      'Wilson’s Theorem upgrades Lemma 4.10 into an exact primality characterization, evaluates nearby factorials $(p - k)! \\pmod{p}$ by stepping backward from $(p - 1)! \\equiv -1$, and separates primes from composite $n > 4$ (where $(n - 1)! \\equiv 0 \\pmod{n}$), with $n = 4$ as the sole composite exception.',
    pitfall:
      'Forgetting the sole composite exception $n = 4$: $(n - 1)! \\equiv 0 \\pmod{n}$ holds for every composite $n > 4$, whereas $3! = 6 \\equiv 2 \\not\\equiv 0 \\pmod{4}$.',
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
    interactiveBridge: 'concept-whiteboard',
    priority: 'essential',
    page: 177,
    statement:
      'Let $p$ be an odd prime. The congruence $x^2 \\equiv -1 \\pmod{p}$ has a solution if and only if $p \\equiv 1 \\pmod{4}$. In that case, the two incongruent solutions modulo $p$ are $x \\equiv \\pm \\left(\\frac{p - 1}{2}\\right)! \\pmod{p}$.',
    keyIdea:
      'Necessity raises $x_0^2 \\equiv -1$ to the $(p - 1)/2$-th power inside Theorem 5.1(a); sufficiency folds $(p - 1)!$ in half via $p - k \\equiv -k \\pmod{p}$ and invokes Wilson’s Theorem (Theorem 5.4).',
    steps: [
      {
        label: '1. Necessity (⇒): Apply FLT to x₀² ≡ −1 (mod p)',
        math: ['1 \\equiv x_0^{p-1} = (x_0^2)^{(p-1)/2} \\equiv (-1)^{(p-1)/2} \\pmod{p}'],
        note: 'Since $x_0^2 \\equiv -1 \\not\\equiv 0 \\pmod{p}$, we have $p \\nmid x_0$, so Fermat’s Little Theorem (Thm 5.1(a)) gives $1 \\equiv x_0^{p-1} \\equiv (-1)^{(p-1)/2} \\pmod{p}$. Because $p \\ge 3$, $1 \\not\\equiv -1 \\pmod{p}$, forcing $(p - 1)/2$ to be even and hence $p \\equiv 1 \\pmod{4}$.',
        tag: 'nec',
        chips: [{ text: '$1 \\equiv (-1)^{(p-1)/2} \\pmod{p}$', tone: 'blue', tag: 'nec' }],
      },
      {
        label: '2. Sufficiency (⇐): Fold (p − 1)! at the Midpoint',
        math: ['(p - 1)! = \\prod_{k=1}^{(p-1)/2} k(p - k) \\equiv (-1)^{(p-1)/2} \\left(\\left(\\frac{p - 1}{2}\\right)!\\right)^2 \\pmod{p}'],
        note: 'Pair each $k \\in \\{1, \\dots, (p - 1)/2\\}$ with $p - k \\equiv -k \\pmod{p}$ to extract $(p - 1)/2$ minus signs and the square of $((p - 1)/2)!$.',
        isKeyManipulation: true,
        tag: 'fold',
        chips: [{ text: 'Fold $k \\leftrightarrow p - k$', tone: 'gold', tag: 'fold' }],
      },
      {
        label: '3. Invoke Wilson’s Theorem & Count Roots',
        math: [
          'p \\equiv 1 \\pmod{4} \\implies -1 \\equiv (p - 1)! \\equiv \\left(\\left(\\frac{p - 1}{2}\\right)!\\right)^2 \\pmod{p}',
          'x^2 - x_0^2 = (x - x_0)(x + x_0) \\equiv 0 \\pmod{p} \\implies x \\equiv \\pm \\left(\\frac{p - 1}{2}\\right)! \\pmod{p}',
        ],
        note: 'Since $(p - 1)/2$ is even, $(-1)^{(p-1)/2} = 1$, giving an explicit root $x_0 = ((p - 1)/2)!$. Because $p$ is odd and $p \\nmid x_0$, we have $x_0 \\not\\equiv -x_0 \\pmod{p}$, and primality of $p$ ensures $\\pm x_0$ are the only two incongruent solutions (e.g., for $p = 13$, $6! = 720 \\equiv 5$, and $5^2 \\equiv -1 \\pmod{13}$).',
        tag: 'roots',
        chips: [{ text: '$x \\equiv \\pm ((p - 1)/2)! \\pmod{p}$', tone: 'green', tag: 'roots' }],
      },
    ],
    altSolutions: [
      {
        title: 'Proof 2 · Primitive Root Order-4 Witness (MONT Thm 5.3.1)',
        summary: 'Use a primitive root $g$ modulo $p$ to build the explicit order-$4$ element $x \\equiv g^{(p-1)/4} \\pmod{p}$ whenever $p \\equiv 1 \\pmod{4}$.',
        steps: [
          {
            label: '1. Pin the Halfway Power of a Primitive Root g to −1 (mod p)',
            whyMove: 'Choose a generator $g$ of $(\\mathbb{Z}/p\\mathbb{Z})^\\times$ (proved independently later in Ch. 9, Thm 9.8) so its halfway power $g^{(p-1)/2}$ must square to $1$ without equaling $1$, pinning it to $-1$.',
            lines: [
              {
                math: '\\operatorname{ord}_p(g) = p - 1 \\implies \\bigl(g^{(p-1)/2}\\bigr)^2 = g^{p-1} \\equiv 1 \\pmod{p}, \\qquad g^{(p-1)/2} \\not\\equiv 1 \\pmod{p}',
                reason: 'Minimality of the order $p - 1$ prevents the smaller positive exponent $(p - 1)/2$ from giving $1$.',
              },
              {
                math: 'p \\mid \\bigl(g^{(p-1)/2} - 1\\bigr)\\bigl(g^{(p-1)/2} + 1\\bigr) \\xrightarrow{\\text{Lem 2.6}} g^{(p-1)/2} \\equiv -1 \\pmod{p}',
                reason: 'Modulo prime $p$, the only square root of $1$ other than $+1$ is $-1$.',
                highlight: true,
              },
            ],
            math: [
              '\\operatorname{ord}_p(g) = p - 1 \\implies \\bigl(g^{(p-1)/2}\\bigr)^2 = g^{p-1} \\equiv 1 \\pmod{p}, \\quad g^{(p-1)/2} \\not\\equiv 1 \\pmod{p} \\implies g^{(p-1)/2} \\equiv -1 \\pmod{p}',
            ],
            note: 'Because $(\\mathbb{Z}/p\\mathbb{Z})^\\times$ is cyclic of order $p - 1$ (proved independently later in Ch. 9, Thm 9.8), pick a primitive root $g$ modulo $p$. The residue $y = g^{(p-1)/2}$ satisfies $y^2 \\equiv 1 \\pmod{p}$ without being $1$, and since $p$ is prime the only non-$1$ square root of $1$ is $-1$.',
            tag: 'prim-neg1',
            chips: [{ text: '$g^{(p-1)/2} \\equiv -1 \\pmod{p}$', tone: 'blue', tag: 'prim-neg1' }],
          },
          {
            label: '2. Construct the Order-4 Witness x₀ for p ≡ 1 (mod 4)',
            whyMove: 'Halve the exponent $(p - 1)/2$ once more when $4 \\mid (p - 1)$ to obtain an explicit square root of $-1$ inside the cyclic group.',
            lines: [
              {
                math: 'p \\equiv 1 \\pmod{4} \\implies \\frac{p - 1}{4} \\in \\mathbb{Z}_{\\ge 1}; \\qquad \\text{set } x_0 = g^{(p-1)/4}',
                reason: 'Divisibility by $4$ makes $(p - 1)/4$ an integer exponent.',
              },
              {
                math: 'x_0^2 = g^{(p-1)/2} \\equiv -1 \\pmod{p}, \\qquad \\text{both roots: } \\pm x_0 \\equiv g^{(p-1)/4},\\; g^{3(p-1)/4} \\pmod{p}',
                reason: 'Squaring $x_0$ hits $-1$ directly, and $x^2 - x_0^2 \\equiv 0 \\pmod{p}$ has only $\\pm x_0$ as roots.',
                highlight: true,
              },
            ],
            math: [
              'p \\equiv 1 \\pmod{4} \\implies \\frac{p - 1}{4} \\in \\mathbb{Z}; \\qquad x_0 = g^{(p-1)/4} \\implies x_0^2 = g^{(p-1)/2} \\equiv -1 \\pmod{p}',
            ],
            note: 'When $4 \\mid (p - 1)$, halving the exponent once more yields the integer power $x_0 = g^{(p-1)/4}$ whose square is immediately $g^{(p-1)/2} \\equiv -1 \\pmod{p}$. The only two solutions modulo $p$ are $\\pm x_0 \\equiv g^{(p-1)/4}, g^{3(p-1)/4} \\pmod{p}$.',
            isKeyManipulation: true,
            tag: 'prim-witness',
            chips: [{ text: '$x_0 = g^{(p-1)/4}$ solves $x^2 \\equiv -1$', tone: 'gold', tag: 'prim-witness' }],
          },
          {
            label: '3. Converse via Exact Multiplicative Order 4',
            whyMove: 'Show any root $x$ of $x^2 \\equiv -1 \\pmod{p}$ has exact multiplicative order $4$, forcing $4 \\mid (p - 1)$ by dividing $p - 1$ by $4$.',
            lines: [
              {
                math: 'x^2 \\equiv -1 \\not\\equiv 1 \\pmod{p}, \\qquad x^4 \\equiv (-1)^2 = 1 \\pmod{p} \\implies \\operatorname{ord}_p(x) = 4',
                reason: 'Since $p$ is odd, $x^2 \\equiv -1 \\not\\equiv 1$ also rules out $x \\equiv 1$ and $x^3 \\equiv -x \\equiv 1$ (which would force $x^2 \\equiv 1$), pinning $\\operatorname{ord}_p(x) = 4$.',
              },
              {
                math: 'p - 1 = 4q + r \\; (0 \\le r < 4) \\xrightarrow{\\text{Thm 5.1(a)}} 1 \\equiv x^{p-1} = (x^4)^q x^r \\equiv x^r \\pmod{p} \\implies r = 0 \\implies 4 \\mid (p - 1)',
                reason: 'Any nonzero remainder $r \\in \\{1, 2, 3\\}$ would contradict $\\operatorname{ord}_p(x) = 4$, proving $p \\equiv 1 \\pmod{4}$.',
                highlight: true,
              },
            ],
            math: [
              'x^2 \\equiv -1 \\not\\equiv 1 \\pmod{p}, \\; x^4 \\equiv 1 \\pmod{p} \\implies \\operatorname{ord}_p(x) = 4 \\implies 4 \\mid (p - 1)',
            ],
            note: 'Conversely, for an odd prime $p$, any root $x$ of $x^2 \\equiv -1 \\pmod{p}$ satisfies $p \\nmid x$, $x^2 \\not\\equiv 1$, and $x^4 \\equiv 1$, forcing $\\operatorname{ord}_p(x) = 4$.\n\nWrite $p - 1 = 4q + r$ with $0 \\le r < 4$. Because Theorem 5.1(a) gives $x^{p-1} \\equiv 1 \\pmod{p}$, we obtain $x^r \\equiv 1 \\pmod{p}$, forcing $r = 0$ and $p \\equiv 1 \\pmod{4}$.',
            tag: 'prim-conv',
            chips: [{ text: '$\\operatorname{ord}_p(x) = 4 \\implies 4 \\mid (p - 1)$', tone: 'green', tag: 'prim-conv' }],
          },
        ],
      },
    ],
    takeaway:
      'An odd prime $p$ admits a square root of $-1$ if and only if $p \\equiv 1 \\pmod{4}$, and folding $(p - 1)!$ at the midpoint gives the explicit solution $x \\equiv \\pm((p - 1)/2)! \\pmod{p}$.',
    pitfall:
      'Dropping the hypothesis that $p$ is odd (for $p = 2$, $x = 1$ solves $x^2 \\equiv -1 \\pmod{2}$ even though $2 \\not\\equiv 1 \\pmod{4}$), or using $x_0 = ((p - 1)/2)!$ when $p \\equiv 3 \\pmod{4}$, where $\\bigl(((p - 1)/2)!\\bigr)^2 \\equiv +1 \\pmod{p}$ rather than $-1$.',
    relations: [
      { kind: 'requires', target: '5/thm-5.1' },
      { kind: 'requires', target: '5/thm-5.4' },
      { kind: 'appliesTo', target: '5/we-5.19' },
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
    interactiveBridge: 'concept-whiteboard',
    priority: 'essential',
    source: 'Classic Euclid-Style Proof · After Thm 5.5',
    statement:
      'There are infinitely many prime numbers $p$ congruent to $1 \\pmod{4}$ (such as $5, 13, 17, 29, 37, 41, \\dots$).',
    keyIdea:
      'Unlike the $4k + 3$ proof using $4P - 1$, a linear expression $4P + 1$ need not have a $4k + 1$ prime divisor, because two primes congruent to $3 \\pmod{4}$ multiply to $1 \\pmod{4}$.\n\nForming $M = (2p_1 p_2 \\cdots p_r)^2 + 1$ instead forces every prime divisor $q \\mid M$ to satisfy $x^2 \\equiv -1 \\pmod{q}$, and hence $q \\equiv 1 \\pmod{4}$ by Theorem 5.5.',
    whyItWorks:
      'Squaring an even multiple of $p_1 \\cdots p_r$ and adding $1$ produces an odd integer $M$ coprime to every $p_i$ such that $-1$ is a quadratic residue modulo every prime factor $q$ of $M$. Since $-1$ is a square modulo an odd prime $q$ only when $q \\equiv 1 \\pmod{4}$, any prime divisor of $M$ is a new prime of the form $4k + 1$.',
    steps: [
      {
        label: '1. Assume Only Finitely Many 4k + 1 Primes Exist',
        math: [
          '\\text{Suppose } p_1, p_2, \\dots, p_r \\; (r \\ge 1) \\text{ are all primes } \\equiv 1 \\pmod{4}, \\qquad P := p_1 p_2 \\cdots p_r, \\qquad M := (2P)^2 + 1',
        ],
        note: 'The list is nonempty since $5 \\equiv 1 \\pmod{4}$ is prime. Putting the factor $2$ inside $M = (2P)^2 + 1$ ensures $2P$ is even, so $(2P)^2$ is divisible by $4$ and $M \\equiv 1 \\pmod{4}$ is odd and strictly greater than $1$.',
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
        label: '3. Apply Theorem 5.5 to Force q ≡ 1 (mod 4) and Finish',
        math: [
          'x^2 \\equiv -1 \\pmod{q} \\xrightarrow{\\text{Thm 5.5}} q \\equiv 1 \\pmod{4}, \\qquad \\gcd(M, p_i) = 1 \\implies q \\notin \\{p_1, \\dots, p_r\\}',
        ],
        note: 'By Theorem 5.5, any odd prime $q$ solving $x^2 \\equiv -1 \\pmod{q}$ must satisfy $q \\equiv 1 \\pmod{4}$. Because $q$ cannot equal any $p_i$ (otherwise $p_i$ would divide $M - (2P)^2 = 1$), this contradicts the assumption that $p_1, \\dots, p_r$ exhausted all primes congruent to $1 \\pmod{4}$.',
        isKeyManipulation: true,
        tag: 'p41-fin',
        chips: [{ text: 'New prime $q \\equiv 1 \\pmod{4}$', tone: 'green', tag: 'p41-fin' }],
      },
    ],
    takeaway:
      'To prove there are infinitely many primes in a residue class like $1 \\pmod{4}$ or $1 \\pmod{2^k}$ where linear products fail to obstruct other classes, replace Euclid’s $P + 1$ with a polynomial $f(P)$ such as $(2P)^2 + 1$ whose prime divisors are constrained by quadratic residues or multiplicative orders.',
    pitfall:
      'Trying to imitate the $4k + 3$ proof with $M = 4p_1 \\cdots p_r + 1$: for example, $4(5) + 1 = 21 = 3 \\cdot 7$, whose prime factors are both congruent to $3 \\pmod{4}$.',
    relations: [
      { kind: 'requires', target: '5/thm-5.1' },
      { kind: 'requires', target: '5/thm-5.5' },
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
    interactiveBridge: 'concept-whiteboard',
    priority: 'essential',
    page: 178,
    statement:
      'For a positive integer $n$, Euler’s totient function $\\varphi(n)$ is defined as the number of positive integers not exceeding $n$ that are relatively prime to $n$: $\\varphi(n) := \\#\\{k \\in \\mathbb{Z} : 1 \\le k \\le n \\text{ and } \\gcd(k, n) = 1\\}$. Equivalently, $\\varphi(n) = |(\\mathbb{Z}/n\\mathbb{Z})^\\times|$ is the order of the multiplicative group of units modulo $n$. A reduced residue system (RRS) modulo $n$ is any set $R = \\{r_1, r_2, \\dots, r_{\\varphi(n)}\\}$ of $\\varphi(n)$ integers pairwise incongruent modulo $n$, each satisfying $\\gcd(r_i, n) = 1$.',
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
        note: 'Any RRS modulo $n$ has cardinality $\\varphi(n)$ and is permuted by multiplication by any coprime $a$, by Lemma 4.9(2). This scaling invariance lays the direct foundation for Euler’s Theorem in Theorem 5.10.',
        isKeyManipulation: true,
        tag: 'rrs',
        chips: [{ text: '$|R| = \\varphi(n)$', tone: 'green', tag: 'rrs' }],
      },
    ],
    takeaway:
      'View $\\varphi(n)$ both as the count of integers in $\\{1, \\dots, n\\}$ coprime to $n$ and as the order of the unit group $(\\mathbb{Z}/n\\mathbb{Z})^\\times$. Note also that $\\varphi(n)$ is even for every $n \\ge 3$.',
    pitfall:
      'Setting $\\varphi(1) = 0$ (since $\\gcd(1, 1) = 1$, $\\varphi(1) = 1$), or forgetting that a reduced residue system requires both $\\gcd(r_i, n) = 1$ and pairwise incongruence modulo $n$ (for example, $\\{1, 3, 5, 9\\}$ has size $\\varphi(8) = 4$ yet fails modulo $8$ because $9 \\equiv 1 \\pmod{8}$).',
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
    interactiveBridge: 'concept-whiteboard',
    priority: 'essential',
    page: 178,
    statement:
      'For any prime $p$ and integer $k \\ge 1$, $\\varphi(p^k) = p^k - p^{k-1} = p^{k-1}(p - 1) = p^k\\left(1 - \\frac{1}{p}\\right)$.',
    keyIdea:
      'Among $\\{1, 2, \\dots, p^k\\}$, an integer fails $\\gcd(m, p^k) = 1$ if and only if $p \\mid m$; subtract the exact $p^{k-1}$ multiples of $p$ from $p^k$.',
    steps: [
      {
        label: '1. Characterize Non-Coprime Integers in [1, pᵏ]',
        math: ['\\gcd(m, p^k) > 1 \\iff p \\mid m \\qquad (1 \\le m \\le p^k)'],
        note: 'Because $p$ is the sole prime divisor of $p^k$, an integer $m \\in \\{1, \\dots, p^k\\}$ shares a common factor greater than $1$ with $p^k$ if and only if $p \\mid m$. Thus counting coprime integers reduces to subtracting the multiples of $p$.',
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
        label: '3. Subtract Complement to Obtain φ(pᵏ)',
        math: ['\\varphi(p^k) = p^k - p^{k-1} = p^{k-1}(p - 1) = p^k\\left(1 - \\frac{1}{p}\\right)'],
        note: 'Factoring out $p^{k-1}$ or $p^k$ gives both the divisibility form $p^{k-1}(p - 1)$ and the Euler-product factor $(1 - 1/p)$.',
        tag: 'sub',
        chips: [{ text: '$\\varphi(p^k) = p^{k-1}(p - 1)$', tone: 'green', tag: 'sub' }],
      },
    ],
    takeaway:
      'For any prime power $p^k$ ($k \\ge 1$), $\\varphi(p^k) = p^{k-1}(p - 1)$. In particular, $p \\mid \\varphi(n)$ whenever $p^2 \\mid n$, which sharply constrains prime-power exponents when solving $\\varphi(n) = M$.',
    pitfall:
      'Writing $\\varphi(p^k) = p^k - 1$ for $k \\ge 2$ (for example, $\\varphi(9) = 9 - 3 = 6$, not $8$, since $3$ and $6$ share a factor with $9$), or substituting $k = 0$ into $p^{k-1}(p - 1)$ instead of using $\\varphi(1) = 1$.',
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
    interactiveBridge: 'concept-whiteboard',
    priority: 'essential',
    page: 178,
    statement:
      'Euler’s totient function $\\varphi$ is multiplicative: if $\\gcd(m, n) = 1$, then $\\varphi(mn) = \\varphi(m)\\varphi(n)$. Consequently, if $n = p_1^{e_1} p_2^{e_2} \\cdots p_r^{e_r}$ is the canonical prime factorization of $n > 1$, then $\\varphi(n) = \\prod_{i=1}^{r}(p_i^{e_i} - p_i^{e_i - 1}) = n\\prod_{p \\mid n}\\left(1 - \\frac{1}{p}\\right)$. In particular, $\\varphi(n)$ is even for every $n \\ge 3$.',
    keyIdea:
      'Restrict the CRT ring bijection $\\Psi: \\mathbb{Z}/mn\\mathbb{Z} \\xrightarrow{\\sim} \\mathbb{Z}/m\\mathbb{Z} \\times \\mathbb{Z}/n\\mathbb{Z}$ to units: $\\gcd(x, mn) = 1 \\iff \\gcd(x, m) = \\gcd(x, n) = 1$, so $(\\mathbb{Z}/mn\\mathbb{Z})^\\times \\cong (\\mathbb{Z}/m\\mathbb{Z})^\\times \\times (\\mathbb{Z}/n\\mathbb{Z})^\\times$.',
    steps: [
      {
        label: '1. Split Coprimality Across Coprime Moduli m, n',
        math: ['\\gcd(m, n) = 1 \\implies \\bigl(\\gcd(x, mn) = 1 \\iff \\gcd(x, m) = 1 \\text{ and } \\gcd(x, n) = 1\\bigr)'],
        note: 'Because $m$ and $n$ share no prime factors, an integer $x$ is coprime to $mn$ if and only if it is coprime to $m$ and coprime to $n$ separately (Lemma 1.16).',
        tag: 'split',
        chips: [{ text: 'Coprime split (Lem 1.16)', tone: 'blue', tag: 'split' }],
      },
      {
        label: '2. Restrict the CRT Bijection to Unit Groups',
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
        math: ['p \\ge 3,\\; p \\mid n \\implies 2 \\mid (p - 1) \\mid \\varphi(n); \\qquad n = 2^e \\; (e \\ge 2) \\implies 2 \\mid 2^{e-1} = \\varphi(2^e)'],
        note: 'Because every $n \\ge 3$ is divisible either by $4$ or by an odd prime $p$, the factor $2$ always divides $\\varphi(n)$. This immediately rules out odd target values greater than $1$ in totient equations such as $\\varphi(m) = 3$.',
        tag: 'even',
        chips: [{ text: '$2 \\mid \\varphi(n)$ for $n \\ge 3$', tone: 'violet', tag: 'even' }],
      },
    ],
    altSolutions: [
      {
        title: 'Proof 2 · Rectangular a × b Coprime Grid Counting (Burton §7.2 / 104 NT Prop 1.32)',
        summary: 'Arrange {1, …, ab} into a b × a grid, filter the φ(a) columns coprime to a, and count the φ(b) entries coprime to b in each column.',
        steps: [
          {
            label: '1. Arrange {1, 2, …, ab} in a b × a Rectangular Table',
            whyMove: 'Lay out $\\{1, \\dots, ab\\}$ with width $a$ so every column shares one residue modulo $a$, letting us filter coprimality to $a$ column by column.',
            lines: [
              {
                math: 'T_{i, j} := ia + j \\qquad (0 \\le i \\le b - 1,\\; 1 \\le j \\le a)',
                reason: 'The $b \\times a$ entries partition $\\{1, 2, \\dots, ab\\}$ without overlap.',
              },
              {
                math: '\\gcd(ia + j, a) = \\gcd(j, a) \\implies \\text{column } j \\text{ is coprime to } a \\iff \\gcd(j, a) = 1',
                reason: 'Subtracting $ia$ preserves GCD with $a$ (Lem 1.9), so $\\varphi(a)$ full columns survive.',
                highlight: true,
              },
            ],
            math: [
              'T_{i, j} := ia + j \\qquad (0 \\le i \\le b - 1,\\; 1 \\le j \\le a), \\qquad \\gcd(ia + j, a) = \\gcd(j, a)',
            ],
            note: 'Place the integers $1, 2, \\dots, ab$ row by row into $b$ rows and $a$ columns. Because subtracting $ia$ preserves $\\gcd$ with $a$, every entry in column $j$ shares the exact same $\\gcd$ with $a$ as its header $j$, so exactly $\\varphi(a)$ columns consist entirely of integers coprime to $a$.',
            tag: 'grid-cols',
            chips: [{ text: '$\\varphi(a)$ surviving columns', tone: 'blue', tag: 'grid-cols' }],
          },
          {
            label: '2. Prove Each Surviving Column Is a Complete Residue System mod b',
            whyMove: 'Use $\\gcd(a, b) = 1$ to show the $b$ entries in any fixed column $j$ hit every residue class modulo $b$ once, forcing $\\varphi(b)$ of them to be coprime to $b$.',
            lines: [
              {
                math: 'i_1 a + j \\equiv i_2 a + j \\pmod{b} \\implies b \\mid (i_1 - i_2)a \\xrightarrow{\\text{Thm 4.3}} i_1 \\equiv i_2 \\pmod{b} \\implies i_1 = i_2',
                reason: 'Since $\\gcd(a, b) = 1$ and $0 \\le i_1, i_2 < b$, modular cancellation rules out collisions modulo $b$.',
              },
              {
                math: '\\{j, a + j, \\dots, (b - 1)a + j\\} \\text{ is a CRS mod } b \\implies \\#\\{i : \\gcd(ia + j, b) = 1\\} = \\varphi(b)',
                reason: 'Every complete residue system modulo $b$ contains $\\varphi(b)$ integers coprime to $b$.',
                highlight: true,
              },
            ],
            math: [
              'i_1 a + j \\equiv i_2 a + j \\pmod{b} \\implies b \\mid (i_1 - i_2)a \\xrightarrow{\\gcd(a, b) = 1} b \\mid (i_1 - i_2) \\implies i_1 = i_2',
            ],
            note: 'Fix any surviving column $j$ with $\\gcd(j, a) = 1$. Because $\\gcd(a, b) = 1$, modular cancellation (Thm 4.3) guarantees its $b$ entries $j, a + j, \\dots, (b - 1)a + j$ are pairwise incongruent modulo $b$, forming a full CRS modulo $b$ and hence containing exactly $\\varphi(b)$ entries coprime to $b$.',
            isKeyManipulation: true,
            tag: 'grid-crs',
            chips: [{ text: '$\\varphi(b)$ coprime hits per column', tone: 'gold', tag: 'grid-crs' }],
          },
          {
            label: '3. Multiply Surviving Columns by Surviving Entries per Column',
            whyMove: 'Combine the two independent filters (surviving columns $\\times$ surviving rows per column) via Lemma 1.16.',
            lines: [
              {
                math: '\\gcd(a, b) = 1 \\xrightarrow{\\text{Lem 1.16}} \\bigl(\\gcd(x, ab) = 1 \\iff \\gcd(x, a) = 1 \\;\\land\\; \\gcd(x, b) = 1\\bigr)',
                reason: 'An entry $x$ in the table is coprime to $ab$ iff it sits in a surviving column and is coprime to $b$.',
              },
              {
                math: '\\varphi(ab) = \\varphi(a) \\cdot \\varphi(b)',
                reason: 'Multiplying $\\varphi(a)$ columns by $\\varphi(b)$ coprime entries per column completes the direct grid proof.',
                highlight: true,
              },
            ],
            math: [
              '\\gcd(x, ab) = 1 \\iff \\bigl(\\gcd(x, a) = 1 \\text{ and } \\gcd(x, b) = 1\\bigr) \\implies \\varphi(ab) = \\varphi(a)\\varphi(b)',
            ],
            note: 'An entry in the $b \\times a$ grid is coprime to $ab$ if and only if it sits in one of the $\\varphi(a)$ coprime-to-$a$ columns and is one of the $\\varphi(b)$ coprime-to-$b$ entries in that column, proving $\\varphi(ab) = \\varphi(a)\\varphi(b)$ directly by elementary counting without CRT.',
            tag: 'grid-prod',
            chips: [{ text: '$\\varphi(ab) = \\varphi(a)\\varphi(b)$', tone: 'green', tag: 'grid-prod' }],
          },
        ],
      },
    ],
    takeaway:
      'CRT turns multiplicativity of $\\varphi$ into a one-line unit-group bijection, and gives $\\varphi(n) = \\prod p_i^{e_i - 1}(p_i - 1)$, showing $\\varphi(n)$ is always even for $n \\ge 3$.',
    pitfall:
      'Never drop the coprimality hypothesis $\\gcd(m, n) = 1$ in $\\varphi(mn) = \\varphi(m)\\varphi(n)$. For example, $\\varphi(4 \\cdot 6) = \\varphi(24) = 8 \\neq 4 = \\varphi(4)\\varphi(6)$.\n\nIn general, $\\varphi(mn) = \\varphi(m)\\varphi(n) \\cdot \\frac{d}{\\varphi(d)}$ where $d = \\gcd(m, n)$, which strictly exceeds $\\varphi(m)\\varphi(n)$ whenever $d > 1$.',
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
    interactiveBridge: 'concept-whiteboard',
    priority: 'essential',
    page: 179,
    statement: 'For every positive integer $n$, $\\sum_{d \\mid n} \\varphi(d) = n$.',
    keyIdea:
      'Partition $\\{1, 2, \\dots, n\\}$ (equivalently the fractions $1/n, \\dots, n/n$) into disjoint fibers $S_d = \\{1 \\le k \\le n : \\gcd(k, n) = d\\}$ of size $\\varphi(n/d)$, summing their cardinalities to $n$ and laying the groundwork for Chapter 6’s convolution identity $\\varphi * \\mathbf{1} = \\operatorname{id}$ (Thm 6.10).',
    steps: [
      {
        label: '1. Partition {1, 2, …, n} by d = gcd(k, n)',
        math: ['S_d := \\{k \\in \\mathbb{Z} : 1 \\le k \\le n \\text{ and } \\gcd(k, n) = d\\}, \\qquad \\{1, \\dots, n\\} = \\bigsqcup_{d \\mid n} S_d'],
        note: 'Every $k \\in \\{1, \\dots, n\\}$ has a unique greatest common divisor $d = \\gcd(k, n)$ dividing $n$, so the sets $S_d$ are pairwise disjoint and cover $\\{1, \\dots, n\\}$.',
        tag: 'part',
        chips: [{ text: 'Disjoint fibers $S_d$', tone: 'blue', tag: 'part' }],
      },
      {
        label: '2. Count Each Fiber via Scaling k = dm',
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
    altSolutions: [
      {
        title: 'Proof 2 · Multiplicativity & Prime-Power Telescoping (Burton Thm 7.6)',
        summary: 'Prove F(n) = ∑ (d | n) φ(d) is multiplicative via coprime divisor splitting, then telescope F(pᵏ) = 1 + ∑ (pʲ − pʲ⁻¹) = pᵏ.',
        steps: [
          {
            label: '1. Prove F(n) = ∑ (d | n) φ(d) Is Multiplicative',
            whyMove: 'Factor every divisor of $mn$ uniquely as $d_1 d_2$ ($d_1 \\mid m, d_2 \\mid n$) so $F(n)$ splits into a product over prime powers.',
            lines: [
              {
                math: '\\gcd(m, n) = 1 \\implies \\{d : d \\mid mn\\} = \\{d_1 d_2 : d_1 \\mid m,\\; d_2 \\mid n\\} \\quad (\\gcd(d_1, d_2) = 1)',
                reason: 'Because $m$ and $n$ share no prime factors, divisors of $mn$ correspond bijectively to pairs $(d_1, d_2)$.',
              },
              {
                math: 'F(mn) = \\sum_{d_1 \\mid m} \\sum_{d_2 \\mid n} \\varphi(d_1 d_2) = \\left(\\sum_{d_1 \\mid m} \\varphi(d_1)\\right)\\left(\\sum_{d_2 \\mid n} \\varphi(d_2)\\right) = F(m)F(n)',
                reason: 'Thm 5.8 splits $\\varphi(d_1 d_2) = \\varphi(d_1)\\varphi(d_2)$, separating the double sum into $F(m)F(n)$.',
                highlight: true,
              },
            ],
            math: [
              '\\gcd(m, n) = 1 \\implies F(mn) = \\sum_{d_1 \\mid m} \\sum_{d_2 \\mid n} \\varphi(d_1 d_2) = \\left(\\sum_{d_1 \\mid m} \\varphi(d_1)\\right)\\left(\\sum_{d_2 \\mid n} \\varphi(d_2)\\right) = F(m)F(n)',
            ],
            note: 'When $\\gcd(m, n) = 1$, every positive divisor $d \\mid mn$ factors uniquely as $d = d_1 d_2$ with $d_1 \\mid m$, $d_2 \\mid n$, and $\\gcd(d_1, d_2) = 1$. Multiplicativity of $\\varphi$ (Thm 5.8) splits $\\varphi(d_1 d_2) = \\varphi(d_1)\\varphi(d_2)$, factoring $F(mn) = F(m)F(n)$ cleanly (previewing the general divisor-sum law proved later in Ch. 6, Thm 6.9).',
            tag: 'tele-mult',
            chips: [{ text: '$F(mn) = F(m)F(n)$', tone: 'blue', tag: 'tele-mult' }],
          },
          {
            label: '2. Telescope F(pᵏ) on Any Prime Power Using Lemma 5.7',
            whyMove: 'Write $\\varphi(p^j) = p^j - p^{j-1}$ on the divisor chain $1, p, \\dots, p^k$ so adjacent powers cancel in pairs.',
            lines: [
              {
                math: 'F(p^k) = \\varphi(1) + \\sum_{j=1}^{k} \\varphi(p^j) = 1 + \\sum_{j=1}^{k} (p^j - p^{j-1})',
                reason: 'Substitute $\\varphi(1) = 1$ (Def 5.6) and $\\varphi(p^j) = p^j - p^{j-1}$ (Lem 5.7) for $1 \\le j \\le k$.',
              },
              {
                math: 'F(p^k) = 1 + (p - 1) + (p^2 - p) + \\cdots + (p^k - p^{k-1}) = p^k',
                reason: 'Every term $1, p, \\dots, p^{k-1}$ cancels with the negative term right after it, leaving $p^k$.',
                highlight: true,
              },
            ],
            math: [
              'F(p^k) = \\sum_{j=0}^{k} \\varphi(p^j) = 1 + \\sum_{j=1}^{k} (p^j - p^{j-1}) = 1 + (p - 1) + (p^2 - p) + \\cdots + (p^k - p^{k-1}) = p^k',
            ],
            note: 'The divisors of $p^k$ are precisely $1, p, p^2, \\dots, p^k$. Substituting $\\varphi(1) = 1$ and $\\varphi(p^j) = p^j - p^{j-1}$ (Lem 5.7) collapses every intermediate power $p^j$ ($0 \\le j \\le k - 1$), leaving the single top term $p^k$.',
            isKeyManipulation: true,
            tag: 'tele-sum',
            chips: [{ text: '$\\sum_{j=0}^k \\varphi(p^j) = p^k$', tone: 'gold', tag: 'tele-sum' }],
          },
          {
            label: '3. Reassemble Across All Prime Powers Dividing n',
            whyMove: 'Multiply the prime-power evaluations $F(p_i^{e_i}) = p_i^{e_i}$ across the canonical factorization of $n$ using Step 1.',
            lines: [
              {
                math: 'F(1) = \\varphi(1) = 1; \\qquad n = \\prod_{i=1}^{r} p_i^{e_i} \\implies F(n) = \\prod_{i=1}^{r} F(p_i^{e_i})',
                reason: 'Pairwise coprime prime powers multiply via Step 1.',
              },
              {
                math: '\\sum_{d \\mid n} \\varphi(d) = F(n) = \\prod_{i=1}^{r} p_i^{e_i} = n',
                reason: 'Substituting Step 2 on each prime power recovers $n$ for every $n \\ge 1$.',
                highlight: true,
              },
            ],
            math: [
              'n = \\prod_{i=1}^{r} p_i^{e_i} \\implies \\sum_{d \\mid n} \\varphi(d) = F(n) = \\prod_{i=1}^{r} F(p_i^{e_i}) = \\prod_{i=1}^{r} p_i^{e_i} = n',
            ],
            note: 'For $n = 1$, $F(1) = \\varphi(1) = 1$ directly; for $n > 1$, unique factorization splits $n$ into pairwise coprime prime powers, so combining Steps 1 and 2 yields $\\sum_{d \\mid n} \\varphi(d) = n$.',
            tag: 'tele-fin',
            chips: [{ text: '$F(n) = \\prod p_i^{e_i} = n$', tone: 'green', tag: 'tele-fin' }],
          },
        ],
      },
    ],
    takeaway:
      'Partitioning $\\{1, \\dots, n\\}$ by $\\gcd(k, n)$ gives a direct combinatorial proof of $\\sum_{d \\mid n} \\varphi(d) = n$; Chapter 6 (Theorem 6.10) recasts the same identity as the Dirichlet convolution $\\varphi * \\mathbf{1} = \\operatorname{id}$, leading to Möbius inversion $\\varphi = \\mu * \\operatorname{id}$.',
    pitfall:
      'Omitting either endpoint divisor $d = 1$ (contributing $\\varphi(1) = 1$) or $d = n$ from $\\sum_{d \\mid n} \\varphi(d) = n$: summing only over proper divisors $d < n$ yields $n - \\varphi(n)$ rather than $n$.',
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
    interactiveBridge: 'concept-whiteboard',
    priority: 'essential',
    page: 180,
    statement:
      'If $n \\ge 1$ and $a \\in \\mathbb{Z}$ satisfy $\\gcd(a, n) = 1$, then $a^{\\varphi(n)} \\equiv 1 \\pmod{n}$.',
    keyIdea:
      'Scale a reduced residue system $R = \\{r_1, \\dots, r_{\\varphi(n)}\\}$ by $a$: because $\\gcd(a, n) = 1$, $aR$ permutes $R$ modulo $n$ (Lemma 4.9(2)), so multiplying all elements and cancelling $\\prod r_i$ leaves $a^{\\varphi(n)} \\equiv 1 \\pmod{n}$.',
    whyItWorks:
      'The proof is the same permutation argument as Fermat’s Little Theorem, restricted to the $\\varphi(n)$ residue classes coprime to $n$.\n\nMultiplying a reduced residue system by a coprime $a$ permutes its elements without repetition. Taking the product of all elements and cancelling their coprime product then leaves $a^{\\varphi(n)} \\equiv 1 \\pmod{n}$.',
    steps: [
      {
        label: '1. Form the Scaled Reduced Residue System aR',
        math: ['R = \\{r_1, r_2, \\dots, r_{\\varphi(n)}\\}, \\qquad aR = \\{ar_1, ar_2, \\dots, ar_{\\varphi(n)}\\}'],
        note: 'Let $R = \\{r_1, \\dots, r_{\\varphi(n)}\\}$ be a reduced residue system modulo $n$. Since $\\gcd(a, n) = 1$ and $\\gcd(r_i, n) = 1$, Lemma 1.16(a) gives $\\gcd(ar_i, n) = 1$ for every $i$, so every element of $aR$ remains in the unit classes modulo $n$.',
        tag: 'scale',
        chips: [{ text: '$\\gcd(ar_i, n) = 1$', tone: 'blue', tag: 'scale' }],
      },
      {
        label: '2. Verify Bijection aR ≡ R (mod n)',
        math: ['ar_{i_1} \\equiv ar_{i_2} \\pmod{n} \\xrightarrow{\\gcd(a,n)=1} r_{i_1} \\equiv r_{i_2} \\pmod{n} \\implies i_1 = i_2'],
        note: 'By Modular Cancellation (Theorem 4.3), the $\\varphi(n)$ elements of $aR$ are pairwise incongruent modulo $n$. Lemma 4.9(2) then confirms that $aR$ is a permutation of $R$ modulo $n$.',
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
        summary: 'Prove $a^{\\varphi(p^k)} \\equiv 1 \\pmod{p^k}$ by binomial induction on $k \\ge 1$, then combine via Theorem 4.7.',
        steps: [
          {
            label: '1. Reduce to Prime Powers pᵏ ∥ n via CRT',
            whyMove: 'Use CRT (Thm 4.7) and $\\varphi(p^k) \\mid \\varphi(n)$ (Thm 5.8) so proving $a^{\\varphi(p^k)} \\equiv 1 \\pmod{p^k}$ for each prime power solves arbitrary $n$ at once.',
            lines: [
              {
                math: 'p^k \\parallel n \\xrightarrow{\\text{Thm 5.8}} \\varphi(p^k) \\mid \\varphi(n), \\qquad \\gcd(a, n) = 1 \\implies p \\nmid a',
                reason: 'Multiplicativity of $\\varphi$ guarantees each prime-power totient divides $\\varphi(n)$.',
              },
              {
                math: '\\forall\\, p^k \\parallel n:\\; a^{\\varphi(p^k)} \\equiv 1 \\pmod{p^k} \\implies a^{\\varphi(n)} \\equiv 1 \\pmod{p^k} \\xrightarrow{\\text{Thm 4.7}} a^{\\varphi(n)} \\equiv 1 \\pmod{n}',
                reason: 'Raising to the integer quotient $\\varphi(n)/\\varphi(p^k)$ and recombining via CRT reduces the theorem to prime powers.',
                highlight: true,
              },
            ],
            math: ['\\varphi(p^k) \\mid \\varphi(n) \\;\\text{ and }\\; a^{\\varphi(p^k)} \\equiv 1 \\pmod{p^k} \\implies a^{\\varphi(n)} \\equiv 1 \\pmod{n}'],
            note: 'By CRT (Theorem 4.7), $a^{\\varphi(n)} \\equiv 1 \\pmod{n}$ holds if and only if it holds modulo every prime-power factor $p^k \\parallel n$. Since $\\varphi(p^k) \\mid \\varphi(n)$ by Theorem 5.8, proving the prime-power case settles the general theorem.',
            tag: 'crt',
            chips: [{ text: 'Reduce to $p^k \\parallel n$', tone: 'blue', tag: 'crt' }],
          },
          {
            label: '2. Inductive Lift from pᵏ to pᵏ⁺¹',
            whyMove: 'Since $\\varphi(p^{k+1}) = p\\varphi(p^k)$, raise the inductive equation $a^{\\varphi(p^k)} = 1 + mp^k$ to the $p$-th power so every error term picks up at least one more factor of $p$.',
            lines: [
              {
                math: 'k = 1:\\; a^{\\varphi(p)} = a^{p-1} \\equiv 1 \\pmod{p}; \\qquad \\text{IH: } a^{\\varphi(p^k)} = 1 + mp^k \\; (m \\in \\mathbb{Z})',
                reason: 'Base case is Fermat’s Little Theorem (Thm 5.1(a)); the inductive hypothesis writes the congruence as an integer shift.',
              },
              {
                math: 'a^{\\varphi(p^{k+1})} = (1 + mp^k)^p = 1 + \\binom{p}{1}mp^k + \\sum_{j=2}^{p} \\binom{p}{j} m^j p^{jk} \\equiv 1 \\pmod{p^{k+1}}',
                reason: 'The $j = 1$ term is $mp^{k+1}$, and for $j \\ge 2$ we have $jk \\ge 2k \\ge k + 1$, lifting the congruence to $p^{k+1}$.',
                highlight: true,
              },
            ],
            math: [
              'a^{\\varphi(p^k)} = 1 + mp^k \\implies a^{\\varphi(p^{k+1})} = (1 + mp^k)^p = 1 + \\binom{p}{1}mp^k + \\sum_{j=2}^{p} \\binom{p}{j} m^j p^{jk}',
            ],
            note: 'The base case $k = 1$ is Theorem 5.1(a), and for $k \\ge 1$ we have $\\varphi(p^{k+1}) = p\\varphi(p^k)$. For $j = 1$, $\\binom{p}{1}mp^k = mp^{k+1} \\equiv 0 \\pmod{p^{k+1}}$; for every $j \\ge 2$, $jk \\ge 2k \\ge k + 1$, so $p^{jk} \\equiv 0 \\pmod{p^{k+1}}$ as well.',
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
    interactiveBridge: 'concept-whiteboard',
    priority: 'essential',
    page: 181,
    statement:
      'Let $p$ be a prime. (1) For $1 \\le k \\le p - 1$, $p \\mid \\binom{p}{k}$. (2) For $0 \\le k \\le p - 1$, $\\binom{p - 1}{k} \\equiv (-1)^k \\pmod{p}$. (3) For all integers $a \\ge b \\ge 0$, $\\binom{ap}{bp} \\equiv \\binom{a}{b} \\pmod{p}$. (4) For every integer $k \\ge 0$, $\\binom{k}{p} \\equiv \\lfloor k/p \\rfloor \\pmod{p}$. (5) For every $1 \\le k \\le p - 1$, the integer quotient satisfies $\\frac{1}{p}\\binom{p}{k} \\equiv \\frac{(-1)^{k-1}}{k} \\pmod{p}$ (where $1/k$ denotes the modular inverse of $k$ modulo $p$).',
    keyIdea:
      'Cancel $k!$ modulo $p$ for parts 1 and 2, and use the exact quotient $\\frac{1}{p}\\binom{p}{k} = \\frac{1}{k}\\binom{p-1}{k-1}$ for part 5.\n\nFor parts 3 and 4, compare polynomial coefficients inside $(1 + X)^p \\equiv 1 + X^p \\pmod{p}$ over $\\mathbb{F}_p[X]$.',
    steps: [
      {
        label: '1. Interior Divisibility p | C(p, k)',
        math: ['k!\\binom{p}{k} = p(p - 1)\\cdots(p - k + 1), \\qquad \\gcd(k!, p) = 1 \\implies p \\mid \\binom{p}{k}'],
        note: 'Proved in Theorem 5.1 (Proof 2) via Theorem 1.8(d) / Lemma 2.6, since every factor of $k!$ is strictly less than $p$ and therefore $\\gcd(k!, p) = 1$.',
        tag: 'part1',
        chips: [{ text: '$p \\mid \\binom{p}{k}$', tone: 'blue', tag: 'part1' }],
      },
      {
        label: '2. Alternating Row Congruence C(p − 1, k) ≡ (−1)ᵏ (mod p)',
        math: ['k!\\binom{p - 1}{k} = (p - 1)(p - 2)\\cdots(p - k) \\equiv (-1)(-2)\\cdots(-k) = (-1)^k k! \\pmod{p}'],
        note: 'For $k = 0$, $\\binom{p - 1}{0} = 1 = (-1)^0$ holds directly. For $1 \\le k \\le p - 1$, $\\gcd(k!, p) = 1$, so cancelling $k!$ via Theorem 4.3 yields $\\binom{p - 1}{k} \\equiv (-1)^k \\pmod{p}$.',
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
      {
        label: '4. Floor-Quotient Congruence C(k, p) ≡ ⌊k/p⌋ (mod p)',
        math: [
          'k = ap + r \\; (a = \\lfloor k/p \\rfloor,\\; 0 \\le r < p) \\implies (1 + X)^k \\equiv (1 + X^p)^a (1 + X)^r \\pmod{p}',
          '[X^p](1 + X)^k \\equiv \\binom{a}{1}\\binom{r}{0} = a = \\left\\lfloor \\frac{k}{p} \\right\\rfloor \\pmod{p}',
        ],
        note: 'Write $k = ap + r$ with $a = \\lfloor k/p \\rfloor$ and $0 \\le r \\le p - 1$. Because $(1 + X)^r$ has degree $r < p$, the only way to assemble $X^p$ in $(1 + X^p)^a(1 + X)^r$ is choosing $X^p$ once from $(1 + X^p)^a$ and $1$ from $(1 + X)^r$, yielding $\\binom{k}{p} \\equiv \\lfloor k/p \\rfloor \\pmod{p}$ for all $k \\ge 0$.',
        tag: 'part4',
        chips: [{ text: '$\\binom{k}{p} \\equiv \\lfloor k/p \\rfloor \\pmod{p}$', tone: 'violet', tag: 'part4' }],
      },
      {
        label: '5. Exact p-Quotient Congruence (1/p) C(p, k) ≡ (−1)ᵏ⁻¹/k (mod p)',
        math: [
          '\\frac{1}{p}\\binom{p}{k} = \\frac{(p - 1)!}{k\\,(k - 1)!(p - k)!} = \\frac{1}{k}\\binom{p - 1}{k - 1} \\equiv \\frac{(-1)^{k-1}}{k} \\pmod{p} \\qquad (1 \\le k \\le p - 1)',
        ],
        note: 'Cancelling $p$ once via the absorption identity rewrites $\\frac{1}{p}\\binom{p}{k}$ as $\\frac{1}{k}\\binom{p - 1}{k - 1}$, and Step 2 with index $k - 1$ yields $\\frac{(-1)^{k-1}}{k} \\pmod{p}$.\n\nThis congruence holds modulo $p$ rather than modulo $p^2$: lifting to $\\pmod{p^2}$ multiplies the right-hand side by $(1 - p H_{k-1})$, which leads directly to Wolstenholme’s Theorem (Theorem 5.12).',
        isKeyManipulation: true,
        tag: 'part5',
        chips: [{ text: '$\\frac{1}{p}\\binom{p}{k} \\equiv \\frac{(-1)^{k-1}}{k} \\pmod{p}$', tone: 'gold', tag: 'part5' }],
      },
    ],
    takeaway:
      'Working in $\\mathbb{F}_p[X]$ with $(1 + X)^p \\equiv 1 + X^p \\pmod{p}$ alongside factorial cancellation yields all five binomial congruences directly, providing the ingredients for Babbage, Wolstenholme, Lucas, and Ljunggren.',
    pitfall:
      'Upgrading $\\frac{1}{p}\\binom{p}{k} \\equiv \\frac{(-1)^{k-1}}{k} \\pmod{p}$ to $\\pmod{p^2}$ fails. For $p = 7$ and $k = 2$, $2 \\cdot \\frac{1}{7}\\binom{7}{2} = 6 \\equiv -1 \\pmod{7}$, yet $6 \\not\\equiv -1 \\pmod{49}$.\n\nLifting to $\\pmod{p^2}$ requires the extra factor $(1 - p H_{k-1})$, giving $\\frac{1}{p}\\binom{p}{k} \\equiv \\frac{(-1)^{k-1}}{k}(1 - p H_{k-1}) \\pmod{p^2}$. Also note that $\\binom{p}{k} \\equiv 0 \\pmod{p}$ fails at the endpoints $k = 0$ and $k = p$.',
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
    interactiveBridge: 'concept-whiteboard',
    priority: 'low-prob',
    page: 182,
    statement:
      'Let $p$ be a prime. (1) (Babbage, 1819) If $p \\ge 3$, then $\\binom{2p - 1}{p - 1} \\equiv 1 \\pmod{p^2}$, or equivalently $\\binom{2p}{p} \\equiv 2 \\pmod{p^2}$. (2) (Wolstenholme, 1862) If $p \\ge 5$, then the congruence holds modulo $p^3$: $\\binom{2p - 1}{p - 1} \\equiv 1 \\pmod{p^3}$ and $\\binom{2p}{p} \\equiv 2 \\pmod{p^3}$. Equivalently, for every prime $p \\ge 5$, $p^2$ divides the numerator of the harmonic sum $H_{p-1} = \\sum_{k=1}^{p-1} \\frac{1}{k}$ (written in lowest terms).',
    keyIdea:
      'For Babbage’s congruence modulo $p^2$, Vandermonde’s identity $\\binom{2p}{p} = 2 + \\sum_{k=1}^{p-1} \\binom{p}{k}^2$ eliminates every interior square via $p \\mid \\binom{p}{k}$.\n\nFor Wolstenholme’s congruence modulo $p^3$, work in $\\mathbb{Z}_{(p)}$ to prove $H_{p-1} \\equiv 0 \\pmod{p^2}$ and expand $\\prod_{k=1}^{p-1}(1 + p/k) \\pmod{p^3}$.',
    steps: [
      {
        label: '1. Babbage (mod p²) via Vandermonde’s Identity',
        math: [
          '\\binom{2p}{p} = \\sum_{k=0}^{p} \\binom{p}{k}\\binom{p}{p - k} = 2 + \\sum_{k=1}^{p-1} \\binom{p}{k}^2 \\equiv 2 \\pmod{p^2}',
          '\\binom{2p}{p} = 2\\binom{2p - 1}{p - 1} \\xrightarrow{\\gcd(2, p^2) = 1} \\binom{2p - 1}{p - 1} \\equiv 1 \\pmod{p^2}',
        ],
        note: 'By Lemma 5.11(1), $p \\mid \\binom{p}{k}$ for every $1 \\le k \\le p - 1$, so $p^2 \\mid \\binom{p}{k}^2$ makes every interior term vanish modulo $p^2$ for every prime $p \\ge 3$.',
        tag: 'babbage',
        chips: [{ text: '$\\binom{2p}{p} \\equiv 2 \\pmod{p^2}$', tone: 'blue', tag: 'babbage' }],
      },
      {
        label: '2. Wolstenholme Harmonic Congruence H(p − 1) ≡ 0 (mod p²)',
        math: [
          '2H_{p-1} = \\sum_{k=1}^{p-1} \\left(\\frac{1}{k} + \\frac{1}{p - k}\\right) = \\sum_{k=1}^{p-1} \\frac{p}{k(p - k)} \\equiv -p\\sum_{k=1}^{p-1} \\frac{1}{k^2} \\pmod{p^2}',
          '\\sum_{k=1}^{p-1} \\frac{1}{k^2} \\equiv \\sum_{k=1}^{p-1} k^2 = \\frac{(p - 1)p(2p - 1)}{6} \\equiv 0 \\pmod{p} \\quad (p \\ge 5)',
        ],
        note: 'Working in the modular localization $\\mathbb{Z}_{(p)}$ by Lemma 4.12(3), $k(p - k) \\equiv -k^2 \\pmod{p}$ lifts upon multiplying by $p$ to $\\frac{p}{k(p - k)} \\equiv -\\frac{p}{k^2} \\pmod{p^2}$.\n\nSince $k \\mapsto k^{-1}$ permutes $(\\mathbb{Z}/p\\mathbb{Z})^\\times$ and $p \\ge 5$ makes $6$ invertible modulo $p$, cancelling $2$ gives $H_{p-1} \\equiv 0 \\pmod{p^2}$.',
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
      'Babbage’s congruence ($\\bmod p^2$ for $p \\ge 3$) and Wolstenholme’s theorem ($\\bmod p^3$ and $p^2 \\mid \\operatorname{num}(H_{p-1})$ for $p \\ge 5$) are the standard tools for prime-power binomial congruences.\n\nThe hypothesis $p \\ge 5$ enters precisely because $\\gcd(6, p) = 1$ is needed in $\\sum_{k=1}^{p-1} k^2 = \\frac{(p-1)p(2p-1)}{6}$.',
    pitfall:
      'Never apply Wolstenholme’s $\\pmod{p^3}$ upgrade or $p^2 \\mid \\operatorname{num}(H_{p-1})$ at $p = 3$ or $p = 2$. At $p = 3$, Babbage holds since $\\binom{6}{3} = 20 \\equiv 2 \\pmod{9}$, yet $\\binom{6}{3} \\not\\equiv 2 \\pmod{27}$.\n\nMoreover, $H_2 = 3/2$ has only one factor of $3$ because $6$ is not invertible modulo $3$, and at $p = 2$ even $\\binom{3}{1} = 3 \\not\\equiv 1 \\pmod{4}$ fails.',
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
      'Modulo $p$, the identity $(1 + X)^{p^i} \\equiv 1 + X^{p^i} \\pmod{p}$ decouples the base-$p$ digits of $n$ into independent factors $(1 + X^{p^i})^{n_i}$. Because each integer $m$ has a unique base-$p$ representation, only one digit combination contributes to the coefficient of $X^m$, giving the product $\\prod \\binom{n_i}{m_i}$.',
    steps: [
      {
        label: '1. Iterated Freshman’s Dream in ℤ[X]',
        whyMove: 'Prove $(1 + X)^{p^i} \\equiv 1 + X^{p^i} \\pmod{p}$ by induction on $i$ so each base-$p$ digit block $n_i p^i$ decouples cleanly.',
        lines: [
          {
            math: 'i = 0:\\; (1 + X)^{p^0} = 1 + X; \\qquad \\text{IH: } (1 + X)^{p^i} \\equiv 1 + X^{p^i} \\pmod{p}',
            reason: 'The base case is an identity, and the inductive hypothesis gives a congruence in $\\mathbb{Z}[X]$ modulo $p$.',
          },
          {
            math: '(1 + X)^{p^{i+1}} = \\bigl((1 + X)^{p^i}\\bigr)^p \\equiv (1 + X^{p^i})^p \\equiv 1 + X^{p^{i+1}} \\pmod{p}',
            reason: 'Take the $p$-th power of both sides and drop every middle binomial coefficient via Lemma 5.11(1).',
            highlight: true,
          },
        ],
        math: [
          '(1 + X)^{p^i} \\equiv 1 + X^{p^i} \\pmod{p}',
          '(1 + X)^{p^{i+1}} = \\bigl((1 + X)^{p^i}\\bigr)^p \\equiv (1 + X^{p^i})^p \\equiv 1 + X^{p^{i+1}} \\pmod{p}',
        ],
        note: 'The base case $i = 0$ is immediate. Raising the inductive congruence $(1 + X)^{p^i} \\equiv 1 + X^{p^i} \\pmod{p}$ to the $p$-th power preserves congruence in $\\mathbb{Z}[X]$ modulo $p$, and Lemma 5.11(1) eliminates the interior terms of $(1 + X^{p^i})^p$ modulo $p$.',
        tag: 'odd',
        chips: [{ text: '$(1 + X)^{p^i} \\equiv 1 + X^{p^i}$', tone: 'blue', tag: 'odd' }],
      },
      {
        label: '2. Factor (1 + X)ⁿ by Base-p Digits',
        whyMove: 'Substitute the base-$p$ expansion $n = \\sum_{i=0}^r n_i p^i$ into $(1 + X)^n$ and apply Step 1 to each digit block independently.',
        lines: [
          {
            math: '\\sum_{m=0}^{n} \\binom{n}{m} X^m = (1 + X)^n = \\prod_{i=0}^{r} \\bigl((1 + X)^{p^i}\\bigr)^{n_i} \\equiv \\prod_{i=0}^{r} (1 + X^{p^i})^{n_i} \\pmod{p}',
            reason: 'Step 1 replaces each $(1 + X)^{p^i}$ by $1 + X^{p^i}$, factoring $(1 + X)^n$ across independent base-$p$ places.',
          },
          {
            math: '\\prod_{i=0}^{r} (1 + X^{p^i})^{n_i} = \\prod_{i=0}^{r} \\left(\\sum_{j_i = 0}^{n_i} \\binom{n_i}{j_i} X^{j_i p^i}\\right)',
            reason: 'Expanding each small factor ($0 \\le n_i \\le p - 1$) exposes every possible digit selection $(j_0, \\dots, j_r)$.',
            highlight: true,
          },
        ],
        math: [
          '\\sum_{m=0}^{n} \\binom{n}{m} X^m = \\prod_{i=0}^{r} \\bigl((1 + X)^{p^i}\\bigr)^{n_i}',
          '\\equiv \\prod_{i=0}^{r} \\left(\\sum_{j_i = 0}^{n_i} \\binom{n_i}{j_i} X^{j_i p^i}\\right) \\pmod{p}',
        ],
        note: 'Expanding each small binomial factor $(1 + X^{p^i})^{n_i}$ ($0 \\le n_i \\le p - 1$) expresses the product modulo $p$ as a sum over all digit choices $(j_0, \\dots, j_r)$ with $0 \\le j_i \\le n_i$, isolating each base-$p$ place.',
        isKeyManipulation: true,
        tag: 'solid',
        chips: [{ text: '$\\prod_i (1 + X^{p^i})^{n_i}$', tone: 'gold', tag: 'solid' }],
      },
      {
        label: '3. Match Coefficient via Base-p Uniqueness',
        whyMove: 'Compare the coefficient of $X^m$ on both sides: uniqueness of base-$p$ representation (Thm 3.1) allows at most one choice of $(j_0, \\dots, j_r)$.',
        lines: [
          {
            math: '0 \\le j_i \\le n_i \\le p - 1 \\;\\land\\; \\sum_{i=0}^{r} j_i p^i = m = \\sum_{i=0}^{r} m_i p^i \\xrightarrow{\\text{Thm 3.1}} \\forall i,\\; j_i = m_i',
            reason: 'Uniqueness of base-$p$ representation (Theorem 3.1) locks every index $j_i$ to the $i$-th base-$p$ digit $m_i$ of $m$.',
          },
          {
            math: '\\binom{n}{m} \\equiv \\prod_{i=0}^{r} \\binom{n_i}{m_i} \\pmod{p} \\qquad \\Bigl(\\exists i:\\; m_i > n_i \\implies \\binom{n_i}{m_i} = 0\\Bigr)',
            reason: 'If any digit satisfies $m_i > n_i$, no valid $j_i \\le n_i$ matches $m_i$ and the coefficient of $X^m$ vanishes modulo $p$.',
            highlight: true,
          },
        ],
        math: [
          '\\sum_{i=0}^{r} j_i p^i = m \\iff j_i = m_i \\; (\\forall\\, i)',
          '\\binom{n}{m} \\equiv \\prod_{i=0}^{r} \\binom{n_i}{m_i} \\pmod{p}',
        ],
        note: 'By uniqueness of base-$p$ expansion (Theorem 3.1), $X^m$ arises from the unique digit choice $j_i = m_i$. If any base-$p$ digit satisfies $m_i > n_i$, the factor $\\binom{n_i}{m_i} = 0$ forces the entire product to vanish modulo $p$.',
        tag: 'row',
        chips: [
          { text: '$\\binom{n}{m} \\equiv \\prod \\binom{n_i}{m_i}$', tone: 'green', tag: 'row' },
          { text: 'Any $m_i > n_i \\implies 0$', tone: 'red', tag: 'row' },
        ],
      },
      {
        label: '4. Modulo 2 Sierpiński Parity & Odd Row Count',
        whyMove: 'Specialize Lucas’s product to $p = 2$ so each bit $n_i \\in \\{0, 1\\}$ dictates whether $m_i$ has $1$ or $2$ legal choices, counting odd entries in row $n$ immediately.',
        lines: [
          {
            math: 'p = 2:\\quad \\binom{n}{m} \\equiv 1 \\pmod{2} \\iff \\forall i,\\; \\binom{n_i}{m_i} = 1 \\iff \\forall i,\\; m_i \\le n_i',
            reason: 'The only vanishing single-bit binomial coefficient is $\\binom{0}{1} = 0$, so $m$ must be a submask of $n$ in binary.',
          },
          {
            math: 'S_2(n) := \\sum_{i=0}^{r} n_i \\implies \\#\\left\\{0 \\le m \\le n : \\binom{n}{m} \\text{ odd}\\right\\} = 2^{S_2(n)} \\qquad (\\text{all } n + 1 \\text{ odd} \\iff n = 2^r - 1)',
            reason: 'Each $1$-bit of $n$ offers two choices $m_i \\in \\{0, 1\\}$ while each $0$-bit forces $m_i = 0$, generating the Sierpiński pattern.',
            highlight: true,
          },
        ],
        math: [
          '\\binom{n}{m} \\text{ odd} \\iff \\forall\\, i,\\; m_i \\le n_i \\quad (\\text{bit mask } m \\subseteq n)',
          'S_2(n) := \\sum_{i=0}^{r} n_i \\implies \\#\\{0 \\le m \\le n : \\binom{n}{m} \\text{ odd}\\} = 2^{S_2(n)} \\qquad (\\text{all odd iff } n = 2^r - 1,\\; r \\ge 0)',
        ],
        note: 'At $p = 2$, $\\binom{n_i}{m_i} \\bmod 2$ is nonzero if and only if $m_i \\le n_i$ at every binary digit. Let $S_2(n) = \\sum n_i$ denote the binary digit sum, which counts the $1$-bits of $n$ as in Theorem 3.9.\n\nEach $1$-bit allows two choices $m_i \\in \\{0, 1\\}$ while each $0$-bit forces $m_i = 0$, giving $2^{S_2(n)}$ odd entries in row $n$ and the fractal Sierpiński pattern.',
        isKeyManipulation: true,
        tag: 'solid',
        chips: [{ text: '$2^{S_2(n)}$ odd entries in row $n$', tone: 'violet', tag: 'row' }],
      },
    ],
    altSolutions: [
      {
        title: 'Proof 2 · One-Digit Frobenius Reduction in 𝔽ₚ[X] (MONT §5.9)',
        summary: 'Prove the one-step base-$p$ recurrence $\\binom{qp + r}{sp + t} \\equiv \\binom{q}{s}\\binom{r}{t} \\pmod{p}$ via Freshman’s Dream in $\\mathbb{F}_p[X]$, then unroll to $(1 + X)^n \\equiv \\prod_i (1 + X^{p^i})^{n_i}$.',
        steps: [
          {
            label: '1. Split n = qp + r and m = sp + t in 𝔽ₚ[X]',
            whyMove: 'Separate the units digit $r$ from the higher digits $qp$ inside the characteristic-$p$ ring $\\mathbb{F}_p[X]$ where $(1 + X)^p = 1 + X^p$ is exact.',
            lines: [
              {
                math: 'n = qp + r,\\; m = sp + t \\qquad (0 \\le r, t \\le p - 1)',
                reason: 'The Division Algorithm (Thm 1.3) strips off the last base-$p$ digits $r$ and $t$ of $n$ and $m$.',
              },
              {
                math: '(1 + X)^{qp + r} = \\bigl((1 + X)^p\\bigr)^q (1 + X)^r = (1 + X^p)^q (1 + X)^r \\qquad (\\text{in } \\mathbb{F}_p[X])',
                reason: 'In $\\mathbb{F}_p[X]$, Freshman’s Dream holds as an exact polynomial equality without carrying error terms.',
                highlight: true,
              },
            ],
            math: [
              '(1 + X)^{qp + r} = \\bigl((1 + X)^p\\bigr)^q (1 + X)^r = (1 + X^p)^q (1 + X)^r \\quad \\text{in } \\mathbb{F}_p[X]',
            ],
            note: 'Write $n = qp + r$ and $m = sp + t$ with $0 \\le r, t \\le p - 1$. In the polynomial ring $\\mathbb{F}_p[X]$ of characteristic $p$, Freshman’s Dream $(1 + X)^p = 1 + X^p$ is an exact identity requiring zero auxiliary error polynomials.',
            tag: 'frob-split',
            chips: [{ text: '$(1 + X)^p = 1 + X^p$ in $\\mathbb{F}_p[X]$', tone: 'blue', tag: 'frob-split' }],
          },
          {
            label: '2. Compare the Degree-(sp + t) Coefficient to Peel One Digit',
            whyMove: 'Match exponents $jp + u = sp + t$ with $0 \\le u \\le r < p$ so uniqueness of division quotient and remainder leaves a single product term.',
            lines: [
              {
                math: '(1 + X^p)^q (1 + X)^r = \\left(\\sum_{j=0}^{q} \\binom{q}{j} X^{jp}\\right)\\left(\\sum_{u=0}^{r} \\binom{r}{u} X^u\\right)',
                reason: 'Expanding both factors displays every term $X^{jp + u}$ with $0 \\le u \\le r < p$.',
              },
              {
                math: 'jp + u = sp + t \\; (0 \\le u, t < p) \\xrightarrow{\\text{Thm 1.3}} j = s,\\; u = t \\implies \\binom{qp + r}{sp + t} \\equiv \\binom{q}{s}\\binom{r}{t} \\pmod{p}',
                reason: 'Uniqueness of remainder forces a single match (yielding $0$ if $t > r$), peeling off the units digit cleanly.',
                highlight: true,
              },
            ],
            math: [
              '\\sum_{j=0}^{q} \\binom{q}{j} X^{jp} \\sum_{u=0}^{r} \\binom{r}{u} X^u \\implies \\binom{qp + r}{sp + t} \\equiv \\binom{q}{s}\\binom{r}{t} \\pmod{p}',
            ],
            note: 'Because $0 \\le u \\le r < p$, the division algorithm guarantees $jp + u = sp + t$ holds if and only if $j = s$ and $u = t$. Reading off the coefficient of $X^{sp + t}$ yields the one-step recurrence $\\binom{qp + r}{sp + t} \\equiv \\binom{q}{s}\\binom{r}{t} \\pmod{p}$ immediately (with $\\binom{r}{t} = 0$ if $t > r$).',
            isKeyManipulation: true,
            tag: 'frob-peel',
            chips: [{ text: '$\\binom{qp+r}{sp+t} \\equiv \\binom{q}{s}\\binom{r}{t}$', tone: 'gold', tag: 'frob-peel' }],
          },
          {
            label: '3. Induct Across Digits to Obtain ∏ C(nᵢ, mᵢ) (mod p)',
            whyMove: 'Iterate the one-digit reduction $(n, m) \\mapsto (q, s)$ until both quotients drop to $0$.',
            lines: [
              {
                math: '\\binom{n}{m} \\equiv \\binom{\\lfloor n/p \\rfloor}{\\lfloor m/p \\rfloor}\\binom{n_0}{m_0} \\equiv \\cdots \\equiv \\prod_{i=0}^{d} \\binom{n_i}{m_i} \\pmod{p}',
                reason: 'Each recursive call strips one base-$p$ digit off both $n$ and $m$ until reaching $\\binom{0}{0} = 1$.',
                highlight: true,
              },
            ],
            math: [
              '(1 + X)^n \\equiv \\prod_{i=0}^{d} (1 + X^{p^i})^{n_i} \\pmod{p} \\implies \\binom{n}{m} \\equiv \\prod_{i=0}^{d} \\binom{n_i}{m_i} \\pmod{p}',
            ],
            note: 'Repeating the one-digit peel inductively on $(q, s)$ (equivalently expanding $(1 + X)^n \\equiv \\prod_{i=0}^d (1 + X^{p^i})^{n_i}$ in $\\mathbb{F}_p[X]$ and comparing coefficients of $X^m$) strips off every base-$p$ digit until $q = s = 0$, giving $\\prod_{i=0}^d \\binom{n_i}{m_i} \\pmod{p}$.',
            tag: 'frob-ind',
            chips: [{ text: 'Induct on $(q, s) \\to (0, 0)$', tone: 'green', tag: 'frob-ind' }],
          },
        ],
      },
    ],
    takeaway:
      'Lucas’s Theorem reduces large binomial coefficients modulo $p$ to products of single-digit binomial coefficients in base $p$; any digit with $m_i > n_i$ forces $\\binom{n}{m} \\equiv 0 \\pmod{p}$, and for $p = 2$ rows of Pascal’s triangle are all odd precisely when $n = 2^r - 1$.',
    pitfall:
      'Lucas’s Theorem holds only for a prime modulus $p$ and fails for prime powers or composites: $\\binom{4}{2} = 6 \\equiv 2 \\pmod{4}$, whereas base-$4$ digits $(10)_4$ and $(02)_4$ would give $\\binom{1}{0}\\binom{0}{2} = 0$.\n\nAlso pad the shorter base-$p$ expansion with leading zeros up to the highest power of $p$ in $\\max(n, m)$ so no $m_i > n_i = 0$ mismatch is missed.',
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
    interactiveBridge: 'concept-whiteboard',
    priority: 'essential',
    page: 185,
    statement:
      'Let $p$ be a prime. Over $\\mathbb{Z}$ (equivalently in $\\mathbb{F}_p[X]$), $X^p - X \\equiv \\prod_{a=0}^{p-1} (X - a) \\pmod{p}$ and $X^{p-1} - 1 \\equiv \\prod_{a=1}^{p-1} (X - a) \\pmod{p}$. Consequently, for every integer $k \\ge 1$, the power sum $S_k := \\sum_{a=1}^{p-1} a^k$ satisfies $S_k \\equiv -1 \\pmod{p}$ if $(p - 1) \\mid k$, and $S_k \\equiv 0 \\pmod{p}$ if $(p - 1) \\nmid k$.',
    keyIdea:
      'A nonzero polynomial of degree $d$ in $\\mathbb{F}_p[X]$ has at most $d$ roots. Since $F(X) = (X^{p-1} - 1) - \\prod_{a=1}^{p-1}(X - a)$ has degree at most $p - 2$ yet $p - 1$ roots, it vanishes identically.\n\nFor power sums $S_k$ with $(p - 1) \\nmid k$, scale by $c \\in \\mathbb{F}_p^\\times$ with $c^k \\not\\equiv 1 \\pmod{p}$ to force $(c^k - 1)S_k \\equiv 0 \\pmod{p}$.',
    steps: [
      {
        label: '1. Root Bound in Fp[X] (Lagrange’s Polynomial Principle)',
        math: ['p \\nmid \\operatorname{lc}(f),\\; f(r) \\equiv 0 \\pmod{p} \\implies f(X) \\equiv (X - r)q(X) \\pmod{p}, \\qquad \\deg(f \\bmod p) = d \\implies \\#\\text{roots} \\le d'],
        note: 'By induction on $d = \\deg(f \\bmod p)$ (base case $d = 0$: a nonzero constant modulo $p$ has $0$ roots), polynomial division by $X - r$ drops the degree by $1$ while each other root $s \\not\\equiv r \\pmod{p}$ must be a root of $q(X)$ since $\\mathbb{F}_p$ has no zero divisors (Lemma 4.15).',
        tag: 'roots',
        chips: [{ text: 'Degree $d \\implies \\le d$ roots', tone: 'blue', tag: 'roots' }],
      },
      {
        label: '2. Split Xᵖ⁻¹ − 1 and Xᵖ − X Identically Modulo p',
        math: [
          'F(X) = (X^{p-1} - 1) - \\prod_{a=1}^{p-1}(X - a), \\qquad \\deg F \\le p - 2',
          'F(1) \\equiv \\dots \\equiv F(p - 1) \\equiv 0 \\pmod{p} \\implies F(X) \\equiv 0 \\pmod{p}',
        ],
        note: 'Both terms are monic of degree $p - 1$, so $\\deg F \\le p - 2$, yet Theorem 5.1(a) gives $p - 1$ distinct roots in $\\mathbb{F}_p$. Hence $X^{p-1} - 1 \\equiv \\prod_{a=1}^{p-1}(X - a) \\pmod{p}$, and multiplying by $X$ gives $X^p - X$ (comparing constant terms also recovers Wilson’s Theorem).',
        isKeyManipulation: true,
        tag: 'split',
        chips: [
          { text: '$X^{p-1} - 1 \\equiv \\prod (X - a)$', tone: 'gold', tag: 'split' },
        ],
      },
      {
        label: '3. Power Sums Sₖ = ∑ aᵏ via Scaling Trick',
        math: [
          'S_k := \\sum_{a=1}^{p-1} a^k: \\qquad (p - 1) \\mid k \\implies S_k \\equiv \\sum_{a=1}^{p-1} 1 = p - 1 \\equiv -1 \\pmod{p}',
          '(p - 1) \\nmid k \\implies \\exists\\, c:\\; c^k \\not\\equiv 1 \\pmod{p} \\implies (c^k - 1)S_k \\equiv 0 \\pmod{p} \\implies S_k \\equiv 0 \\pmod{p}',
        ],
        note: 'When $(p - 1) \\nmid k$, set $r = k \\bmod (p - 1)$ with $1 \\le r \\le p - 2$. Since $X^r - 1$ has at most $r < p - 1$ roots in $\\mathbb{F}_p^\\times$, choose $c$ with $c^k \\equiv c^r \\not\\equiv 1 \\pmod{p}$.\n\nPermuting $\\mathbb{F}_p^\\times$ by $c$ via Lemma 4.9(2) then gives $c^k S_k \\equiv S_k \\pmod{p}$, forcing $S_k \\equiv 0 \\pmod{p}$.',
        tag: 'powsum',
        chips: [
          { text: '$(p - 1) \\mid k \\implies -1$', tone: 'violet', tag: 'powsum' },
          { text: '$(p - 1) \\nmid k \\implies 0$', tone: 'green', tag: 'powsum' },
        ],
      },
    ],
    takeaway:
      'The power-sum evaluation $\\sum_{a=1}^{p-1} a^k \\equiv -1 \\pmod{p}$ when $(p - 1) \\mid k$ and $0 \\pmod{p}$ otherwise requires no primitive roots: it follows directly from the $\\mathbb{F}_p[X]$ root bound and the scaling bijection $a \\mapsto ca$.',
    pitfall:
      'Applying the degree-$d$ root bound modulo a composite modulus (for example, $X^2 - 1 \\equiv 0 \\pmod{8}$ has $4$ roots rather than at most $2$), or misremembering the value of $\\sum_{a=1}^{p-1} a^k$ when $(p - 1) \\mid k$ (it equals $p - 1 \\equiv -1 \\pmod{p}$, not $0$ or $+1$).',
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
    bookFigure: 'Fig 5.4 · Non-Coprime Euler Stabilization Lasso (6ᵏ mod 100)',
    statement:
      'Let $n \\ge 1$ and $a \\in \\mathbb{Z}$ be arbitrary integers (not necessarily satisfying $\\gcd(a, n) = 1$). Then for every prime power $p^e \\parallel n$ ($e \\ge 1$), $\\varphi(n) \\ge \\varphi(p^e) \\ge e$. Consequently, for all integers $k \\ge \\varphi(n)$, $a^k \\equiv a^{\\varphi(n) + (k \\bmod \\varphi(n))} \\pmod{n}$, where $k \\bmod \\varphi(n) \\in \\{0, 1, \\dots, \\varphi(n) - 1\\}$ denotes the least non-negative remainder of $k$ modulo $\\varphi(n)$.',
    keyIdea:
      'Split $n$ into prime powers $p^e \\parallel n$ via CRT: if $p \\nmid a$, Euler’s Theorem reduces $k$ modulo $\\varphi(n)$; if $p \\mid a$, the bound $\\varphi(n) \\ge \\varphi(p^e) \\ge e$ forces both $a^k$ and $a^{\\varphi(n) + r}$ to vanish modulo $p^e$.',
    steps: [
      {
        label: '1. Preperiod Tail From Prime Powers pᵉ ∥ n',
        whyMove: 'Factor $n$ into prime powers $p^e \\parallel n$ to separate the primes that divide $a$ (which create a transient tail) from those coprime to $a$.',
        lines: [
          {
            math: 'n = \\prod_{p^e \\parallel n} p^e, \\qquad \\gcd(a, n) > 1 \\implies \\exists\\, p^e \\parallel n:\\; p \\mid a',
            reason: 'Any prime shared by $a$ and $n$ prevents $a^k$ from ever returning to $1 \\pmod{n}$ for $k \\ge 1$.',
          },
          {
            math: 'p \\mid a \\implies \\text{at most } e \\text{ initial terms } (a^0, \\dots, a^{e-1}) \\text{ precede } 0; \\qquad k \\ge e \\implies p^e \\mid a^k \\iff a^k \\equiv 0 \\pmod{p^e}',
            reason: 'Once the exponent reaches $e$ (or earlier if $p^2 \\mid a$), the prime power $p^e$ annihilates $a^k$ permanently.',
            highlight: true,
          },
        ],
        math: ['n = \\prod p^e, \\qquad \\gcd(a, n) > 1 \\implies a^0, a^1, \\dots \\text{ enters loop once } p^e \\mid a^k'],
        note: 'Unlike coprime bases where $a^0 = 1$ immediately sits inside the multiplicative cycle, primes dividing $\\gcd(a, n)$ create a short transient preperiod tail before $a^k$ zeros out modulo those $p^e \\parallel n$.',
        tag: 'tail',
        chips: [{ text: '$\\gcd(a, n) > 1$', tone: 'red', tag: 'tail' }],
      },
      {
        label: '2. Pure Periodic Cycle After Entering Lasso Loop',
        whyMove: 'Analyze both prime-power cases ($p \\nmid a$ vs. $p \\mid a$) simultaneously so we see the exact stabilization threshold and cycle period.',
        lines: [
          {
            math: 'p \\nmid a:\\; \\varphi(p^e) \\mid \\varphi(n) \\xrightarrow{\\text{Thm 5.10}} a^{\\varphi(n)} \\equiv 1 \\pmod{p^e} \\implies a^{k + \\varphi(n)} \\equiv a^k \\pmod{p^e}',
            reason: 'By Theorem 5.8, $\\varphi(p^e) \\mid \\varphi(n)$, so Euler’s Theorem (Theorem 5.10) forces periodicity dividing $\\varphi(n)$ from $k = 0$ onward.',
          },
          {
            math: 'p \\mid a:\\; k \\ge e \\implies a^{k + \\varphi(n)} \\equiv 0 \\equiv a^k \\pmod{p^e}',
            reason: 'Once $k \\ge \\max\\{e : p^e \\parallel n,\\; p \\mid a\\}$, both sides vanish on shared prime powers and repeat with period dividing $\\varphi(n)$.',
            highlight: true,
          },
        ],
        math: [
          'p \\nmid a: \\quad a^{\\varphi(n)} \\equiv 1 \\pmod{p^e} \\implies \\text{period } L \\mid \\varphi(n)',
          'p \\mid a: \\quad k \\ge e \\implies a^k \\equiv 0 \\pmod{p^e}',
        ],
        note: 'Once the exponent reaches or exceeds the maximum prime-power exponent $e$ among primes dividing $\\gcd(a, n)$, the sequence becomes purely periodic with a period dividing $\\varphi(n)$.',
        isKeyManipulation: true,
        tag: 'cycle',
        chips: [
          { text: 'Period $L \\mid \\varphi(n)$', tone: 'blue', tag: 'cycle' },
        ],
      },
      {
        label: '3. Prove Universal Threshold φ(n) ≥ φ(pᵉ) ≥ e',
        whyMove: 'Bound every prime-power exponent $e$ uniformly from above by $\\varphi(n)$ so we never need to factor $n$ just to find the tail length.',
        lines: [
          {
            math: 'e = 1:\\; 2^0 = 1 \\ge 1; \\qquad 2^{e-1} \\ge e \\implies 2^e = 2 \\cdot 2^{e-1} \\ge 2e \\ge e + 1 \\; (e \\ge 1)',
            reason: 'Simple induction establishes $2^{e-1} \\ge e$ for every integer $e \\ge 1$.',
          },
          {
            math: 'p \\ge 2 \\implies \\varphi(p^e) = p^{e-1}(p - 1) \\ge 2^{e-1} \\cdot 1 \\ge e; \\qquad \\varphi(n) = \\varphi(p^e)\\varphi(n/p^e) \\ge \\varphi(p^e) \\ge e',
            reason: 'By Lemma 5.7 and multiplicativity (Theorem 5.8, with $\\varphi(n/p^e) \\ge 1$), any exponent $k \\ge \\varphi(n)$ automatically clears every prime-power tail.',
            highlight: true,
          },
        ],
        math: ['2^{e-1} \\ge e \\; (e \\ge 1) \\implies \\varphi(p^e) = p^{e-1}(p - 1) \\ge 2^{e-1} \\cdot 1 \\ge e'],
        note: 'Verify $e = 1, 2$ directly and induct ($2^e = 2 \\cdot 2^{e-1} \\ge 2e \\ge e + 1$). By multiplicativity (Theorem 5.8), $\\varphi(n) = \\varphi(p^e)\\varphi(n/p^e) \\ge \\varphi(p^e) \\ge e$, guaranteeing any $k \\ge \\varphi(n)$ clears the tail.',
        tag: 'thresh',
        chips: [{ text: '$\\varphi(n) \\ge \\varphi(p^e) \\ge e$', tone: 'green', tag: 'thresh' }],
      },
      {
        label: '4. Combine by CRT into the Universal Formula',
        whyMove: 'Set $r = k \\bmod \\varphi(n)$ and check $a^k \\equiv a^{\\varphi(n) + r} \\pmod{p^e}$ on every prime power $p^e \\parallel n$, then merge via CRT.',
        lines: [
          {
            math: 'r := k \\bmod \\varphi(n), \\qquad k \\ge \\varphi(n) \\implies k - \\bigl(\\varphi(n) + r\\bigr) \\ge 0 \\text{ and } \\varphi(n) \\mid \\bigl(k - (\\varphi(n) + r)\\bigr)',
            reason: 'Because $k \\ge \\varphi(n)$ and $r \\equiv k \\pmod{\\varphi(n)}$ with $0 \\le r < \\varphi(n)$, the difference $k - (\\varphi(n) + r)$ is a nonnegative multiple of $\\varphi(n)$.',
          },
          {
            math: 'p \\nmid a:\\; a^{\\varphi(n)} \\equiv 1 \\pmod{p^e} \\implies a^k \\equiv a^{\\varphi(n) + r} \\pmod{p^e}; \\qquad p \\mid a:\\; k,\\; \\varphi(n) + r \\ge e \\implies 0 \\equiv 0 \\pmod{p^e}',
            reason: 'Coprime prime powers drop the nonnegative multiple of $\\varphi(n)$ by Euler’s Theorem (Theorem 5.10), while shared prime powers annihilate both sides by Step 3.',
          },
          {
            math: '\\xrightarrow{\\text{Thm 4.7}} a^k \\equiv a^{\\varphi(n) + (k \\bmod \\varphi(n))} \\pmod{n} \\qquad (\\forall\\, k \\ge \\varphi(n))',
            reason: 'CRT (Theorem 4.7) recombines all prime powers modulo $n$ (e.g., $6^{2025} \\equiv 6^{40 + 25} = 6^{65} \\equiv 76 \\pmod{100}$).',
            highlight: true,
          },
        ],
        math: ['a^k \\equiv a^{\\varphi(n) + (k \\bmod \\varphi(n))} \\pmod{n} \\qquad (\\forall\\, k \\ge \\varphi(n))'],
        note: 'Set $r = k \\bmod \\varphi(n)$. Since $k \\ge \\varphi(n)$, the difference $k - (\\varphi(n) + r)$ is a nonnegative multiple of $\\varphi(n)$. Fix any prime power $p^e \\parallel n$: if $p \\nmid a$, Euler’s Theorem reduces $a^k \\equiv a^{\\varphi(n) + r} \\pmod{p^e}$.\n\nIf $p \\mid a$, Step 3 gives $k \\ge \\varphi(n) + r \\ge \\varphi(n) \\ge e$, so both sides vanish modulo $p^e$. Theorem 4.7 combines these modulo $n$, as in $6^{2025} \\equiv 6^{40 + 25} = 6^{65} \\equiv 76 \\pmod{100}$.',
        tag: 'eval',
        chips: [{ text: '$a^k \\equiv a^{\\varphi(n) + (k \\bmod \\varphi(n))}$', tone: 'green', tag: 'eval' }],
      },
    ],
    takeaway:
      'When $\\gcd(a, n) > 1$ and $k \\ge \\varphi(n)$, do not reduce $k$ directly to $k \\bmod \\varphi(n)$, which may fall inside the preperiod $k < e$; adding $+\\varphi(n)$ ensures the reduced exponent lies in the periodic range.',
    pitfall:
      'Dropping the $+\\varphi(n)$ buffer or applying the reduction to $k < \\varphi(n)$ fails on the preperiod tail: for $n = 20$ ($\\varphi(20) = 8$), $2^8 = 256 \\equiv 16 \\not\\equiv 1 = 2^0 \\pmod{20}$ and $2^9 = 512 \\equiv 12 \\not\\equiv 2 = 2^1 \\pmod{20}$.',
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
    interactiveBridge: 'concept-whiteboard',
    priority: 'low-prob',
    page: 187,
    statement:
      'For any integer $n \\ge 2$, let $P_n := \\prod_{\\substack{1 \\le a \\le n \\\\ \\gcd(a, n) = 1}} a$ denote the product of all positive integers at most $n$ that are relatively prime to $n$. Then $P_n \\equiv -1 \\pmod{n}$ if $n \\in \\{2, 4, p^k, 2p^k\\}$ for an odd prime $p$ and $k \\ge 1$, and $P_n \\equiv +1 \\pmod{n}$ otherwise.',
    keyIdea:
      'Inverse pairing collapses $P_n$ to the product of the 2-torsion subgroup $S_n = \\{a \\in (\\mathbb{Z}/n\\mathbb{Z})^\\times : a^2 \\equiv 1 \\pmod{n}\\}$. CRT then splits $S_n \\cong \\prod_{p^k \\parallel n} S_{p^k}$, yielding $-1$ if and only if $|S_n| = 2$ or $n = 2$, and $+1$ whenever $|S_n| \\ge 4$.',
    steps: [
      {
        label: '1. Reduce Product to the 2-Torsion Subgroup Sₙ',
        math: ['S_n = \\{a \\in (\\mathbb{Z}/n\\mathbb{Z})^\\times : a^2 \\equiv 1 \\pmod{n}\\}, \\qquad P_n \\equiv \\prod_{a \\in S_n} a \\pmod{n}'],
        note: 'Every element $a \\in (\\mathbb{Z}/n\\mathbb{Z})^\\times$ with $a \\not\\equiv a^{-1}$ cancels with its distinct inverse, leaving only the self-inverse roots of $a^2 \\equiv 1 \\pmod{n}$.',
        tag: 'torsion',
        chips: [{ text: '$P_n \\equiv \\prod_{a \\in S_n} a$', tone: 'blue', tag: 'torsion' }],
      },
      {
        label: '2. Classify Prime Powers: Odd pᵏ vs. Powers of 2',
        math: [
          'p \\text{ odd}: \\quad S_{p^k} = \\{1, -1\\} \\implies P_{p^k} \\equiv -1 \\pmod{p^k}',
          '2^k \\; (k \\ge 3): \\quad S_{2^k} = \\{\\pm 1,\\; 2^{k-1} \\pm 1\\} \\implies P_{2^k} \\equiv -(2^{2k-2} - 1) \\equiv +1 \\pmod{2^k}',
        ],
        note: 'For odd $p$, $\\gcd(a - 1, a + 1) \\mid 2$ forces $p^k \\mid (a - 1)$ or $p^k \\mid (a + 1)$. At $p = 2$, direct checks give $P_2 = 1 \\equiv -1 \\pmod{2}$ and $P_4 = 3 \\equiv -1 \\pmod{4}$.\n\nFor $k \\ge 3$ and odd $a$, $\\gcd(a - 1, a + 1) = 2$ forces $2^{k-1} \\mid (a - 1)$ or $2^{k-1} \\mid (a + 1)$. This yields four distinct roots $\\{\\pm 1, 2^{k-1} \\pm 1\\}$ whose product is $-(2^{2k-2} - 1) \\equiv +1 \\pmod{2^k}$, since $2k - 2 \\ge k$.',
        isKeyManipulation: true,
        tag: 'ppow',
        chips: [
          { text: '$S_{p^k} = \\{\\pm 1\\}$', tone: 'gold', tag: 'ppow' },
          { text: '$P_{2^k} \\equiv +1 \\; (k \\ge 3)$', tone: 'red', tag: 'ppow' },
        ],
      },
      {
        label: '3. Combine Across Prime Powers via CRT',
        math: [
          'n = 2p^k: \\quad S_{2p^k} \\cong S_2 \\times S_{p^k} = \\{\\pm 1\\} \\implies P_{2p^k} \\equiv -1 \\pmod{2p^k}',
          '\\text{otherwise}: \\quad P_n \\equiv \\left(P_{p^k}\\right)^{|S_{n/p^k}|} \\equiv (\\pm 1)^{\\text{even}} = +1 \\pmod{p^k}',
        ],
        note: 'By CRT (Theorem 4.7), $S_n \\cong S_{p^k} \\times S_{n/p^k}$ for each prime power $p^k \\parallel n$. As $a$ ranges over $S_n$, each residue in $S_{p^k}$ appears $|S_{n/p^k}|$ times modulo $p^k$, giving $P_n \\equiv (P_{p^k})^{|S_{n/p^k}|} \\pmod{p^k}$.\n\nWhen $n \\notin \\{2, 4, p^k, 2p^k\\}$, either $n = 2^k$ ($k \\ge 3$) or $n$ has at least two prime powers $p^k \\ge 3$. Every complementary group $S_{n/p^k}$ then has even $2$-power order $\\ge 2$, forcing $P_n \\equiv +1 \\pmod{p^k}$ for every $p^k \\parallel n$ and hence modulo $n$.',
        tag: 'crt',
        chips: [
          { text: '$n \\in \\{2, 4, p^k, 2p^k\\} \\iff -1$', tone: 'green', tag: 'crt' },
        ],
      },
    ],
    takeaway:
      'The Gauss–Wilson classification gives $P_n \\equiv -1 \\pmod{n}$ if and only if $n \\in \\{2, 4, p^k, 2p^k\\}$ ($p$ an odd prime), which are precisely the moduli that admit primitive roots in Chapter 9.',
    pitfall:
      'Assuming $P_n \\equiv -1 \\pmod{n}$ for every prime power $2^k$ or every composite $n$ fails as soon as $|S_n| \\ge 4$: for $n = 8 = 2^3$, $P_8 = 1 \\cdot 3 \\cdot 5 \\cdot 7 = 105 \\equiv +1 \\pmod{8}$, and for $n = 15 = 3 \\cdot 5$, $P_{15} \\equiv +1 \\pmod{15}$ because $|S_n| = 4$ pairs involutions into $(-1)(-1) = +1$.',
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
    interactiveBridge: 'concept-whiteboard',
    priority: 'essential',
    page: 187,
    source: 'Curriculum Pillar · Sharp Euler Exponent',
    statement:
      'Define Carmichael’s function $\\lambda(n)$ as the smallest positive integer $m$ such that $a^m \\equiv 1 \\pmod{n}$ for every integer $a$ with $\\gcd(a, n) = 1$. Then $\\lambda(1) = \\lambda(2) = 1$, $\\lambda(4) = 2$, $\\lambda(2^k) = 2^{k-2}$ for $k \\ge 3$, $\\lambda(p^k) = \\varphi(p^k) = p^{k-1}(p - 1)$ for every odd prime $p$, and for $n = \\prod_{i=1}^r p_i^{e_i}$: $\\lambda(n) = \\operatorname{lcm}\\!\\bigl(\\lambda(p_1^{e_1}), \\dots, \\lambda(p_r^{e_r})\\bigr)$. Moreover, $\\lambda(n) \\mid \\varphi(n)$ always, with $\\lambda(n) = \\varphi(n)$ iff $n \\in \\{1, 2, 4, p^k, 2p^k\\}$ ($p$ an odd prime, $k \\ge 1$).',
    keyIdea:
      'Euler’s $\\varphi(n)$ multiplies the prime-power group orders, whereas CRT combines simultaneous congruences $a^m \\equiv 1 \\pmod{p_i^{e_i}}$ through their least common multiple $\\operatorname{lcm}$, tightening Euler’s exponent whenever prime-power periods share common factors or $8 \\mid n$.',
    steps: [
      {
        label: '1. Sharp Prime-Power Exponent: λ(2ᵏ) = 2ᵏ⁻² vs. λ(pᵏ) = φ(pᵏ)',
        math: [
          'a \\text{ odd}: \\quad a^2 \\equiv 1 \\pmod{8} \\xrightarrow{\\text{ind.}} a^{2^{k-2}} \\equiv 1 \\pmod{2^k} \\; (k \\ge 3), \\quad 5^{2^{k-3}} \\equiv 1 + 2^{k-1} \\not\\equiv 1 \\pmod{2^k}',
          'p \\text{ odd}: \\quad (\\mathbb{Z}/p^k\\mathbb{Z})^{\\times} \\text{ has an element of order } \\varphi(p^k) \\implies \\lambda(p^k) = p^{k-1}(p - 1)',
        ],
        note: 'Squaring $a^{2^{k-2}} = 1 + 2^k t$ yields $a^{2^{k-1}} = 1 + 2^{k+1}t + 2^{2k}t^2 \\equiv 1 \\pmod{2^{k+1}}$, while $5 = 1 + 4$ maintains $v_2(5^{2^j} - 1) = j + 2$, so $5$ has exact order $2^{k-2}$ modulo $2^k$.\n\nFor an odd prime power $p^k$, a primitive root of exact order $\\varphi(p^k)$ exists (proved independently later in Ch. 9, Thm 9.9), giving $\\lambda(p^k) = \\varphi(p^k)$.',
        isKeyManipulation: true,
        tag: 'ppow-exp',
        chips: [
          { text: '$\\lambda(2^k) = 2^{k-2}$ ($k \\ge 3$)', tone: 'gold', tag: 'ppow-exp' },
          { text: '$\\lambda(p^k) = \\varphi(p^k)$', tone: 'blue', tag: 'ppow-exp' },
        ],
      },
      {
        label: '2. Combine Across Prime Powers by CRT Using lcm',
        math: [
          '\\bigl(\\forall a \\text{ with } \\gcd(a, n) = 1,\\; a^m \\equiv 1 \\pmod{n}\\bigr) \\iff \\bigl(\\forall i,\\; \\forall a_i \\text{ coprime to } p_i^{e_i},\\; a_i^m \\equiv 1 \\pmod{p_i^{e_i}}\\bigr) \\iff \\bigl(\\forall i,\\; \\lambda(p_i^{e_i}) \\mid m\\bigr) \\iff \\operatorname{lcm}_i \\lambda(p_i^{e_i}) \\mid m',
        ],
        note: 'The necessity of $\\operatorname{lcm}_i \\lambda(p_i^{e_i}) \\mid m$ follows by choosing, for each $i$, an element $g_i$ of exact order $\\lambda(p_i^{e_i})$ modulo $p_i^{e_i}$ and combining them via CRT (Theorem 4.7) into a single residue $g \\pmod{n}$ of exact order $\\operatorname{lcm}_i \\lambda(p_i^{e_i})$.',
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
        note: 'Using $\\lambda(n)$ significantly reduces exponent arithmetic on composite moduli: modulo $1000$, $a^{100} \\equiv 1$ already holds for every $a$ coprime to $10$, four times smaller than Euler’s exponent $\\varphi(1000) = 400$.',
        tag: 'examples',
        chips: [{ text: '$\\lambda(1000) = 100 \\ll 400 = \\varphi(1000)$', tone: 'violet', tag: 'examples' }],
      },
      {
        label: '4. Divisibility λ(n) | φ(n), Equality Criterion & Carmichael Numbers',
        math: [
          '\\forall\\, i:\\; \\lambda(p_i^{e_i}) \\mid \\varphi(p_i^{e_i}) \\mid \\varphi(n) \\implies \\lambda(n) = \\operatorname{lcm}_i \\lambda(p_i^{e_i}) \\mid \\varphi(n)',
          '\\lambda(n) = \\varphi(n) \\iff n \\in \\{1, 2, 4, p^k, 2p^k\\}; \\qquad \\lambda(561) = \\operatorname{lcm}(2, 10, 16) = 80 \\mid 560',
        ],
        note: 'Because each $\\lambda(p_i^{e_i})$ divides $\\varphi(p_i^{e_i})$ and hence $\\varphi(n)$, their least common multiple satisfies $\\lambda(n) \\mid \\varphi(n)$.\n\nEquality $\\lambda(n) = \\varphi(n)$ fails when $8 \\mid n$, since $\\lambda(2^k) = 2^{k-2} < \\varphi(2^k)$, or when $n$ has at least two prime powers $p_i^{e_i} \\ge 3$, where $2 \\mid \\lambda(p_i^{e_i})$ makes their $\\operatorname{lcm}$ strictly smaller than their product.\n\nA composite $n$ is a Carmichael number if and only if $\\lambda(n) \\mid (n - 1)$, as in $n = 561$.',
        tag: 'carmichael',
        chips: [{ text: '$561$: $\\lambda(561) = 80 \\mid 560$', tone: 'gold', tag: 'carmichael' }],
      },
    ],
    takeaway:
      'For the sharpest universal exponent of $a^k \\bmod n$ when $\\gcd(a, n) = 1$, replace $\\varphi(n)$ with $\\lambda(n) = \\operatorname{lcm}_i \\lambda(p_i^{e_i})$; unlike $\\varphi(n)$, the exponent $\\lambda(n)$ is always attained by an actual residue modulo $n$.',
    pitfall:
      'Treating $\\lambda$ as product-multiplicative for coprime $m, n$: $\\lambda$ is $\\operatorname{lcm}$-multiplicative instead (for example, $\\lambda(3 \\cdot 5) = \\operatorname{lcm}(2, 4) = 4 \\neq 8 = \\lambda(3)\\lambda(5)$), and for $k \\ge 3$, $\\lambda(2^k) = 2^{k-2}$ rather than $2^{k-1}$.',
    relations: [
      { kind: 'requires', target: '4/thm-4.7' },
      { kind: 'requires', target: '5/thm-5.10' },
      { kind: 'commonlyConfusedWith', target: '5/lem-5.15' },
    ],
  },
  {
    id: 'thm-5.19',
    chapter: 5,
    badge: 'Thm 5.19',
    title: 'Lucas & Pocklington Primality Certificates (Converse of FLT)',
    kind: 'Thm',
    stage: 'Thm',
    mode: 'algebraic',
    interactiveBridge: 'concept-whiteboard',
    source: 'Burton §16.2 Thm 16.1–16.3 (Converse of Fermat)',
    statement:
      'Let $n > 1$ be an integer. (1) **Lucas’s Converse of Fermat’s Little Theorem**: If there exists $a \\in \\mathbb{Z}$ such that $a^{n-1} \\equiv 1 \\pmod{n}$ and $a^{(n-1)/q} \\not\\equiv 1 \\pmod{n}$ for every prime $q \\mid (n - 1)$, then $n$ is prime. (2) **Pocklington’s Partial-Factorization Theorem**: Write $n - 1 = FR$ where the prime factorization of $F$ is known and $F > \\sqrt{n}$. If there exists $a \\in \\mathbb{Z}$ with $a^{n-1} \\equiv 1 \\pmod{n}$ and $\\gcd(a^{(n-1)/q} - 1, n) = 1$ for every prime $q \\mid F$, then every prime divisor $p \\mid n$ satisfies $p \\equiv 1 \\pmod{F}$, and consequently $n$ is prime. (3) **Proth’s Test**: If $n = k \\cdot 2^m + 1$ with $k$ odd, $0 < k < 2^m$ ($m \\ge 1$), and $a^{(n-1)/2} \\equiv -1 \\pmod{n}$ for some $a \\in \\mathbb{Z}$, then $n$ is prime.',
    keyIdea:
      'Fermat’s Little Theorem alone cannot certify primality because Carmichael numbers also satisfy $a^{n-1} \\equiv 1 \\pmod{n}$.\n\nAdding the divisor-exponent checks $a^{(n-1)/q} \\not\\equiv 1$ forces the multiplicative order of $a$ to equal $n - 1$, or to exceed $\\sqrt{n}$ modulo every prime factor $p \\mid n$, leaving no room for a proper divisor of $n$.',
    whyItWorks:
      'Every integer $n > 1$ has at most $\\varphi(n) \\le n - 1$ units modulo $n$, with equality if and only if $n$ is prime.\n\nExhibiting a witness $a$ whose multiplicative order reaches $n - 1$ (Lucas), or forces every prime divisor $p \\mid n$ above $F + 1 > \\sqrt{n}$ (Pocklington), proves primality by a short algebraic check rather than trial division.',
    steps: [
      {
        label: '1. Lucas’s Full Converse: Force Exact Order n − 1',
        math: [
          'd := \\operatorname{ord}_n(a); \\qquad a^{n-1} \\equiv 1 \\pmod{n} \\implies d \\mid (n - 1), \\qquad \\forall q \\mid (n - 1):\\; d \\nmid \\frac{n - 1}{q} \\implies d = n - 1',
          'n - 1 = d \\mid \\varphi(n) \\le n - 1 \\implies \\varphi(n) = n - 1 \\implies n \\text{ is prime}',
        ],
        note: 'From $a^{n-1} \\equiv 1 \\pmod{n}$, we have $\\gcd(a, n) = 1$. By the Well-Ordering Principle, let $d = \\operatorname{ord}_n(a)$ be the least positive exponent with $a^d \\equiv 1 \\pmod{n}$; dividing any exponent $m$ with $a^m \\equiv 1 \\pmod{n}$ by $d$ leaves remainder $0$, so $d \\mid (n - 1)$ and $d \\mid \\varphi(n)$ (Thm 5.10).\n\nIf $d < n - 1$, then $(n - 1)/d > 1$ has a prime divisor $q \\mid (n - 1)$, forcing $d \\mid (n - 1)/q$ and $a^{(n-1)/q} \\equiv 1 \\pmod{n}$, a contradiction. Thus $d = n - 1 \\le \\varphi(n) \\le n - 1$, forcing $\\varphi(n) = n - 1$ and hence $n$ prime.',
        isKeyManipulation: true,
        tag: 'lucas-conv',
        chips: [{ text: '$\\operatorname{ord}_n(a) = n - 1 \\implies n$ prime', tone: 'blue', tag: 'lucas-conv' }],
      },
      {
        label: '2. Pocklington’s Local Order Bound: F | (p − 1) for Every p | n',
        math: [
          'p \\mid n,\\; d_p := \\operatorname{ord}_p(a) \\mid (n - 1), \\qquad \\gcd\\!\\bigl(a^{(n-1)/q} - 1, n\\bigr) = 1 \\implies a^{(n-1)/q} \\not\\equiv 1 \\pmod{p}',
          '\\forall q \\mid F:\\; v_q(d_p) = v_q(n - 1) \\ge v_q(F) \\implies F \\mid d_p \\mid (p - 1) \\implies p \\equiv 1 \\pmod{F}',
        ],
        note: 'Let $p$ be any prime divisor of $n$. Since $a^{n-1} \\equiv 1 \\pmod{n}$, we have $p \\nmid a$, so $d_p = \\operatorname{ord}_p(a)$ divides both $n - 1$ and $p - 1$ by Theorem 5.1.\n\nFor each prime $q \\mid F$, the coprimality condition prevents $p \\mid (a^{(n-1)/q} - 1)$, so $d_p \\nmid (n - 1)/q$. This forces $v_q(d_p) = v_q(n - 1) \\ge v_q(F)$ and hence $F \\mid d_p \\mid (p - 1)$.',
        isKeyManipulation: true,
        tag: 'pock-lock',
        chips: [{ text: '$p \\equiv 1 \\pmod{F}$ for all $p \\mid n$', tone: 'gold', tag: 'pock-lock' }],
      },
      {
        label: '3. Square-Root Threshold F > √n Forces n Prime',
        math: [
          'p \\equiv 1 \\pmod{F} \\implies p \\ge F + 1 > \\sqrt{n} \\quad (\\forall\\, p \\mid n) \\implies n \\text{ is prime}',
        ],
        note: 'Every composite integer $n$ has at least one prime divisor $p \\le \\sqrt{n}$ (Theorem 2.4). Because Step 2 forces every prime factor of $n$ to satisfy $p \\ge F + 1 > \\sqrt{n}$, $n$ cannot have two prime factors and must be prime using only a partial factorization of $n - 1$.',
        tag: 'pock-sqrt',
        chips: [{ text: '$F > \\sqrt{n} \\implies$ no prime $p \\le \\sqrt{n}$', tone: 'green', tag: 'pock-sqrt' }],
      },
      {
        label: '4. Proth’s Test as the F = 2ᵐ Specialization of Pocklington',
        math: [
          'F := 2^m; \\qquad n = k \\cdot 2^m + 1 \\; (0 < k < 2^m) \\implies F > \\sqrt{n}, \\qquad a^{(n-1)/2} \\equiv -1 \\pmod{n}',
          'a^{n-1} \\equiv (-1)^2 = 1 \\pmod{n}, \\qquad \\gcd\\!\\bigl(a^{(n-1)/2} - 1, n\\bigr) = \\gcd(-2, n) = 1 \\implies n \\text{ is prime}',
        ],
        note: 'Since $k \\le 2^m - 1$ and $m \\ge 1$, we have $(2^m)^2 \\ge (k + 1)2^m > k \\cdot 2^m + 1 = n$, so $F = 2^m > \\sqrt{n}$ has the single prime divisor $q = 2$.\n\nSquaring $a^{(n-1)/2} \\equiv -1 \\pmod{n}$ yields $a^{n-1} \\equiv 1 \\pmod{n}$, while $a^{(n-1)/2} - 1 \\equiv -2$ is coprime to the odd integer $n$, certifying primality in a single modular exponentiation.',
        tag: 'proth',
        chips: [{ text: 'Proth: $a^{(n-1)/2} \\equiv -1 \\pmod{n}$', tone: 'violet', tag: 'proth' }],
      },
    ],
    takeaway:
      'To turn Fermat’s Little Theorem into a primality proof, either factor all of $n - 1$ (Lucas) or factor a divisor $F > \\sqrt{n}$ with $\\gcd(a^{(n-1)/q} - 1, n) = 1$ (Pocklington).\n\nFor Proth numbers $k \\cdot 2^m + 1$ with $k < 2^m$, the single congruence $a^{(n-1)/2} \\equiv -1 \\pmod{n}$ suffices.',
    pitfall:
      'In Pocklington’s Theorem, checking only $a^{(n-1)/q} \\not\\equiv 1 \\pmod{n}$ is not enough. You must verify $\\gcd(a^{(n-1)/q} - 1, n) = 1$ so that $a^{(n-1)/q} \\not\\equiv 1 \\pmod{p}$ holds for every prime factor $p \\mid n$ simultaneously.\n\nOtherwise the congruence could hold modulo one prime factor and fail modulo another. Likewise, Proth’s test requires $k < 2^m$ so that $2^m > \\sqrt{n}$.',
    relations: [
      { kind: 'requires', target: '5/thm-5.1' },
      { kind: 'requires', target: '5/thm-5.10' },
      { kind: 'motivates', target: '9/def-9.1' },
    ],
  },
];
