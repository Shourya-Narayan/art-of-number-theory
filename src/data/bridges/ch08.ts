import type { ProofItemData } from '../types';

export const CH08_BRIDGES: ProofItemData[] = [
  {
    id: 'bridge-8.0',
    chapter: 8,
    badge: 'Bridge 8.0',
    title: 'Intuition for p-adic Valuations vₚ(n) and LTE Conditions',
    kind: 'Bridge',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'essential',
    source: 'Foundation Bridge · Before Def 8.1 & Thm 8.9',
    statement:
      'For a prime $p$ and nonzero integer $n$, the **$p$-adic valuation** $v_p(n)$ is the exponent of $p$ in the prime factorization of $|n|$, i.e., the number of times $p$ divides $n$ (with $v_p(0) := +\\infty$). Treating $v_p$ as an additive exponent turns divisibility into inequalities, and **Lifting the Exponent (LTE)** computes $v_p(x^n \\mp y^n)$ directly once its three hypotheses are checked.',
    keyIdea:
      'The valuation $v_p$ turns multiplication into addition, $v_p(xy) = v_p(x) + v_p(y)$, and obeys the ultrametric strict-equality rule: whenever two summands have unequal $p$-adic valuations, the smaller one fixes the valuation of their sum.\n\nIn symbols, $v_p(x + y) = \\min(v_p(x), v_p(y))$ whenever $v_p(x) \\neq v_p(y)$, a rule that extends to any finite sum via the Unique Minimum Principle.',
    whyItWorks:
      'For a positive integer $n$, $v_p(n)$ counts its trailing zeros in base $p$. Adding a number with $2$ trailing zeros to one with $5$ trailing zeros yields a sum with $2$ trailing zeros; extra trailing zeros can arise only when two terms tie at the minimum valuation.',
    steps: [
      {
        label: '1. Trailing zeros in base p and extension to Q',
        whyMove: 'Read $v_p(n)$ as the count of trailing base-$p$ zeros and extend it to fractions by subtraction so integrality reduces to checking $v_p(x/y) \\ge 0$ one prime at a time.',
        lines: [
          {
            math: '72 = 2^3 \\cdot 3^2 \\implies v_2(72) = 3,\\; v_3(72) = 2,\\; v_5(72) = 0, \\qquad v_p(0) = +\\infty',
            reason: 'Factoring $72$ isolates the exact exponent of each prime $p$, and $v_p(0) = +\\infty$ keeps $v_p(0 \\cdot y) = +\\infty$ consistent.',
          },
          {
            math: 'v_p\\!\\left(\\frac{x}{y}\\right) := v_p(x) - v_p(y) \\implies \\left(\\frac{x}{y} \\in \\mathbb{Z} \\iff \\forall\\, p \\text{ prime},\\; v_p\\!\\left(\\frac{x}{y}\\right) \\ge 0\\right)',
            reason: 'Subtracting denominator exponents (for $y \\neq 0$, alongside $v_p(0) = +\\infty \\ge 0$) tracks whether $p$ survives in the reduced denominator, giving a prime-by-prime integrality test.',
            highlight: true,
          },
        ],
        math: [
          'v_2(72) = v_2(2^3 \\cdot 9) = 3, \\qquad v_3(72) = 2, \\qquad v_5(72) = 0, \\qquad v_p\\!\\left(\\frac{x}{y}\\right) = v_p(x) - v_p(y)',
        ],
        note: 'Extending $v_p$ to rational numbers by $v_p(x/y) = v_p(x) - v_p(y)$ (with $v_p(0) := +\\infty$) gives a prime-by-prime integrality criterion: a rational number $x/y$ is an integer if and only if $v_p(x/y) \\ge 0$ for every prime $p$.',
        tag: 'b80-rat',
        chips: [{ text: '$x/y \\in \\mathbb{Z} \\iff \\forall p,\\; v_p(x/y) \\ge 0$', tone: 'blue', tag: 'b80-rat' }],
      },
      {
        label: '2. Unique Minimum Principle: why a single lowest valuation dominates',
        whyMove: 'Factor out the strictly smaller prime power $p^\\alpha$ so the remaining integer cofactor equals a $p$-free unit $x_0$ plus a multiple of $p$, making cancellation modulo $p$ impossible.',
        lines: [
          {
            math: 'x = p^\\alpha x_0,\\; y = p^\\beta y_0 \\; (\\alpha < \\beta,\\; p \\nmid x_0, y_0) \\implies x + y = p^\\alpha\\bigl(x_0 + p^{\\beta - \\alpha} y_0\\bigr)',
            reason: 'Because $\\beta - \\alpha \\ge 1$, the shifted term $p^{\\beta - \\alpha} y_0$ is divisible by $p$ while $x_0$ is not.',
          },
          {
            math: 'x_0 + p^{\\beta - \\alpha} y_0 \\equiv x_0 \\not\\equiv 0 \\pmod{p} \\implies v_p(x + y) = \\alpha = \\min\\bigl(v_p(x), v_p(y)\\bigr)',
            reason: 'No extra power of $p$ can divide the cofactor, locking the valuation at $\\alpha$; clearing a common denominator lifts this to $\\mathbb{Q}$ and to any finite sum with a unique minimum.',
            highlight: true,
          },
        ],
        math: [
          'x = p^\\alpha x_0,\\; y = p^\\beta y_0 \\; (\\alpha < \\beta,\\; p \\nmid x_0, y_0) \\implies x + y = p^\\alpha\\bigl(x_0 + p^{\\beta - \\alpha} y_0\\bigr) \\implies v_p(x + y) = \\alpha = v_p(x)',
        ],
        note: 'Factoring out $p^\\alpha$, where $\\alpha = v_p(x) < v_p(y)$, leaves a unit $x_0$ with $p \\nmid x_0$ plus a multiple of $p$, so the quotient is not divisible by $p$. Clearing a common denominator lifts this property to all of $\\mathbb{Q}$.\n\nFor instance, among $\\{1, 2, \\dots, n\\}$ with $n \\ge 2$, the largest power of $2$ appears once, so $1 + 1/2 + \\dots + 1/n$ has negative $2$-adic valuation and cannot be an integer.',
        isKeyManipulation: true,
        tag: 'b80-min',
        chips: [{ text: 'Unique minimum determines $v_p$ of the sum', tone: 'gold', tag: 'b80-min' }],
      },
      {
        label: '3. Three hypotheses to verify before applying LTE',
        whyMove: 'Audit divisibility of the base difference, coprimality of $x$ and $y$ to $p$, and parity of $p$ (plus parity of $n$ for sums) before lifting exponents so no hidden trap invalidates the formula.',
        lines: [
          {
            math: '\\text{(1) } p \\mid (x - y), \\qquad \\text{(2) } p \\nmid x \\text{ and } p \\nmid y, \\qquad \\text{(3) } p \\ge 3 \\text{ odd vs. } p = 2',
            reason: 'All three preconditions are required: dropping $p \\mid (x - y)$ or $p \\nmid x, y$ breaks the binomial valuation gap.',
          },
          {
            math: 'p \\ge 3:\\; v_p(x^n - y^n) = v_p(x - y) + v_p(n); \\qquad n \\text{ odd},\\; p \\mid (x + y) \\implies v_p(x^n + y^n) = v_p(x + y) + v_p(n)',
            reason: 'Once verified for odd $p$, LTE reads off the exact $p$-adic valuation of $x^n \\mp y^n$ directly from the base and exponent valuations.',
            highlight: true,
          },
        ],
        math: [
          '\\text{(1) } p \\mid (x - y), \\qquad \\text{(2) } p \\nmid x \\text{ and } p \\nmid y, \\qquad \\text{(3) } p \\text{ odd vs. } p = 2',
        ],
        note: 'Check all three hypotheses before citing LTE. For an odd prime $p$, $v_p(x^n - y^n) = v_p(x - y) + v_p(n)$ whenever $p \\mid (x - y)$ and $p \\nmid x, y$; for sums $x^n + y^n$, you also need $n$ odd and $p \\mid (x + y)$.',
        isKeyManipulation: true,
        tag: 'b80-lte',
        chips: [{ text: 'Check $p \\mid (x - y)$, $p \\nmid x, y$, and $p$ odd', tone: 'violet', tag: 'b80-lte' }],
      },
      {
        label: '4. The p = 2 case and the −1 adjustment',
        whyMove: 'Branch on the parity of $n$ at $p = 2$ and pull out $x^2 - y^2 = (x - y)(x + y)$ for even $n$ so the extra factor $v_2(x + y) - 1$ accounts for $4 \\mid (x + y)$.',
        lines: [
          {
            math: 'x, y \\text{ odd},\\; n \\text{ even} \\implies v_2(x^n - y^n) = v_2(x - y) + v_2(x + y) + v_2(n) - 1',
            reason: 'Factoring $x^2 - y^2 = (x - y)(x + y)$ and passing to $(x^2)^{n/2} - (y^2)^{n/2}$ guarantees $8 \\mid (x^2 - y^2)$, adding $v_2(x + y) - 1$ (which vanishes when $4 \\mid (x - y)$ since $v_2(x + y) = 1$, reducing to $v_2(x - y) + v_2(n)$).',
            highlight: true,
          },
          {
            math: 'n \\text{ odd}:\\; v_2(x^n \\mp y^n) = v_2(x \\mp y); \\qquad n \\text{ even}:\\; x^n + y^n \\equiv 2 \\pmod{4} \\implies v_2(x^n + y^n) = 1',
            reason: 'Odd exponents produce zero lift at $p = 2$, while sums of even powers of odd numbers are always $1 + 1 \\equiv 2 \\pmod{4}$.',
          },
        ],
        math: [
          'x, y \\text{ odd, } n \\text{ even} \\implies v_2(x^n - y^n) = v_2(x - y) + v_2(x + y) + v_2(n) - 1',
        ],
        note: 'For $p = 2$ and even $n$, factoring $x^2 - y^2 = (x - y)(x + y)$ brings $x + y$ into play at the first doubling step. The simpler formula $v_2(x - y) + v_2(n)$ holds for even $n$ only when $4 \\mid (x - y)$, where $v_2(x + y) = 1$.\n\nFor odd $n$, we get $v_2(x^n \\mp y^n) = v_2(x \\mp y)$ with no lift at all, while for even $n$ the sum $x^n + y^n$ always satisfies $v_2(x^n + y^n) = 1$.',
        tag: 'b80-p2',
        chips: [{ text: '$p = 2$, even $n$: include $v_2(x+y) - 1$', tone: 'green', tag: 'b80-p2' }],
      },
    ],
    takeaway:
      'Use $v_p$ to convert divisibility into addition, the Unique Minimum Principle to isolate a dominant prime power in a sum, and the three LTE checks before lifting exponents.',
    pitfall:
      'Applying odd-prime LTE to $v_2(3^2 - 1^2)$ (giving $1 + 1 = 2$ instead of the true value $v_2(8) = 3$), or applying sum-LTE to $v_p(x^n + y^n)$ when $n$ is even.',
    relations: [
      { kind: 'motivates', target: '8/def-8.1' },
      { kind: 'motivates', target: '8/lem-8.4' },
      { kind: 'motivates', target: '8/thm-8.10' },
      { kind: 'motivates', target: '8/thm-8.5' },
      { kind: 'motivates', target: '8/thm-8.9' },
    ],
  },
  {
    id: 'bridge-8.1',
    chapter: 8,
    badge: 'Bridge 8.1',
    title: 'Base-p Carries, Digit Sums, and Why p = 2 Differs in LTE',
    kind: 'Bridge',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'essential',
    source: 'Foundation Bridge · Before Thm 8.5, Thm 8.6 & Thm 8.10',
    statement:
      'Two observations tie Chapter 8 together: (1) each carry when adding $m + n$ in base $p$ decreases the digit sum by $p - 1$, connecting Legendre’s formula $v_p(n!) = \\frac{n - S_p(n)}{p - 1}$ directly to Kummer’s carry count $v_p\\!\\binom{m + n}{m} = \\frac{S_p(m) + S_p(n) - S_p(m + n)}{p - 1}$; and (2) $p = 2$ needs separate care in LTE because $(x^2 - y^2)/(x - y) = x + y$ can be divisible by $4$ when $x \\equiv -y \\pmod{4}$.',
    keyIdea:
      'Every base-$p$ carry replaces $p$ units in one column by $1$ unit in the next column (a net drop of $p - 1$ in $S_p$), while in LTE odd primes satisfy $(x^p - y^p)/(x - y) \\equiv p x^{p-1} \\pmod{p^2}$ because $p - 1 \\ge 2$, whereas at $p = 2$ we have $p - 1 = 1$.',
    whyItWorks:
      'In base $p$, carrying $1$ from one column to the next subtracts $p$ from the lower digit and adds $1$ to the next digit, lowering the sum of digits by $p - 1$.\n\nIn $(y + (x - y))^p - y^p = p y^{p-1}(x - y) + \\dots + (x - y)^p$ with $p \\mid (x - y)$ and $p \\nmid y$, odd $p$ forces $v_p((x - y)^p) = p \\cdot v_p(x - y) \\ge v_p(x - y) + 2 > v_p(x - y) + 1$. When $p = 2$ and $v_2(x - y) = 1$, however, $2y(x - y)$ and $(x - y)^2$ tie at valuation $2$.',
    steps: [
      {
        label: '1. Why each base-p carry reduces the digit sum by p − 1',
        whyMove: 'Track each column overflow in the base-$p$ addition of $m + n$ so the net digit-sum drop exposes $(p - 1)$ times the carry count directly.',
        lines: [
          {
            math: '\\text{Carry at column } i:\\; p \\cdot p^i \\mapsto 1 \\cdot p^{i+1} \\implies \\text{digit sum drops by } p - 1',
            reason: 'Each carry subtracts $p$ from column $i$ and deposits $1$ in column $i + 1$, lowering the total digit sum by $p - 1$.',
          },
          {
            math: 'S_p(m) + S_p(n) - S_p(m + n) = (p - 1)\\cdot\\#\\{\\text{base-}p\\text{ carries in } m + n\\}',
            reason: 'Summing the $(p - 1)$ drop across every carry equates the digit-sum defect divided by $p - 1$ to the exact carry count.',
            highlight: true,
          },
        ],
        math: [
          'S_p(m) + S_p(n) - S_p(m + n) = (p - 1)\\cdot\\#\\{\\text{base-}p\\text{ carries in } m + n\\} \\iff \\#\\{\\text{base-}p\\text{ carries in } m + n\\} = \\frac{S_p(m) + S_p(n) - S_p(m + n)}{p - 1}',
        ],
        note: 'Whenever column $i$ overflows in the base-$p$ addition of $m + n$, we subtract $p$ from column $i$ and add $1$ to column $i + 1$, decreasing the sum of digits by $p - 1$. Summing this net change over all carries shows the carry count equals $\\frac{S_p(m) + S_p(n) - S_p(m + n)}{p - 1}$.',
        isKeyManipulation: true,
        tag: 'b81-carry',
        chips: [{ text: '1 base-$p$ carry $\\iff$ digit sum drops by $p - 1$', tone: 'blue', tag: 'b81-carry' }],
      },
      {
        label: '2. Deriving Kummer’s theorem from Legendre’s digit formula',
        whyMove: 'Substitute Legendre’s base-$p$ digit-sum formula into $v_p\\!\\binom{m + n}{m} = v_p((m + n)!) - v_p(m!) - v_p(n!)$ so the linear terms cancel and leave Step 1’s carry count.',
        lines: [
          {
            math: 'v_p(n!) = \\frac{n - S_p(n)}{p - 1} \\implies v_p\\!\\binom{m + n}{m} = \\frac{\\bigl(m + n - S_p(m + n)\\bigr) - \\bigl(m - S_p(m)\\bigr) - \\bigl(n - S_p(n)\\bigr)}{p - 1}',
            reason: 'Valuation additivity splits the binomial quotient into three Legendre digit-sum expressions (Thm 8.5).',
          },
          {
            math: 'v_p\\!\\binom{m + n}{m} = \\frac{S_p(m) + S_p(n) - S_p(m + n)}{p - 1} = \\#\\{\\text{base-}p\\text{ carries in } m + n\\}',
            reason: 'Canceling $(m + n) - m - n = 0$ leaves the exact carry count derived in Step 1 (Thm 8.6).',
            highlight: true,
          },
        ],
        math: [
          'v_p(n!) = \\frac{n - S_p(n)}{p - 1} \\implies v_p\\!\\binom{m + n}{m} = v_p((m + n)!) - v_p(m!) - v_p(n!) = \\frac{S_p(m) + S_p(n) - S_p(m + n)}{p - 1}',
        ],
        note: 'Substituting Legendre’s base-$p$ formula (Thm 8.5) into $\\binom{m + n}{m} = \\frac{(m + n)!}{m!\\,n!}$ cancels $(m + n) - m - n = 0$. The surviving expression is $\\frac{S_p(m) + S_p(n) - S_p(m + n)}{p - 1}$, which Step 1 identified as the carry count in $m + n$ in base $p$ (Thm 8.6).',
        isKeyManipulation: true,
        tag: 'b81-kummer',
        chips: [{ text: '$v_p\\binom{m+n}{m} = \\#$ base-$p$ carries in $m + n$', tone: 'green', tag: 'b81-kummer' }],
      },
      {
        label: '3. Why odd primes give exact valuation 1 for (xᵖ − yᵖ)/(x − y)',
        whyMove: 'Expand $\\bigl((y + (x - y))^p - y^p\\bigr)/(x - y)$ modulo $p^2$ to see why $p - 1 \\ge 2$ eliminates every higher term $i \\ge 2$ and leaves the single nonzero residue $p y^{p-1} \\pmod{p^2}$.',
        lines: [
          {
            math: 'p \\ge 3,\\; p \\mid (x - y),\\; p \\nmid x, y,\\; x \\neq y: \\quad \\frac{x^p - y^p}{x - y} = p y^{p-1} + \\sum_{i=2}^{p-1} \\binom{p}{i} y^{p-i}(x - y)^{i-1} + (x - y)^{p-1}',
            reason: 'Dividing the binomial expansion of $(y + (x - y))^p - y^p$ by $x - y$ isolates the cofactor directly.',
          },
          {
            math: 'p^2 \\mid \\binom{p}{i}(x - y)^{i-1} \\; (2 \\le i \\le p - 1), \\qquad p^2 \\mid (x - y)^{p-1} \\; (p - 1 \\ge 2) \\implies \\frac{x^p - y^p}{x - y} \\equiv p y^{p-1} \\not\\equiv 0 \\pmod{p^2}',
            reason: 'Because $p \\mid \\binom{p}{i}$, $p \\mid (x - y)$, and $p - 1 \\ge 2$, every $i \\ge 2$ term vanishes mod $p^2$, while $p \\nmid y$ fixes $v_p = 1$.',
            highlight: true,
          },
        ],
        math: [
          'p \\ge 3,\\; p \\mid (x - y),\\; p \\nmid x, y,\\; x \\neq y: \\quad \\frac{x^p - y^p}{x - y} = p y^{p-1} + \\sum_{i=2}^{p-1} \\binom{p}{i} y^{p-i}(x - y)^{i-1} + (x - y)^{p-1} \\equiv p y^{p-1} \\pmod{p^2}',
        ],
        note: 'For an odd prime $p \\ge 3$ with $p \\nmid x, y$ and $x \\neq y$, every middle term with $2 \\le i \\le p - 1$ picks up a factor of $p^2$ from $\\binom{p}{i}$ and $(x - y)^{i-1}$, while the final term $(x - y)^{p-1}$ is divisible by $p^2$ since $p - 1 \\ge 2$.\n\nBecause $p \\nmid y$, this leaves $\\frac{x^p - y^p}{x - y} \\equiv p y^{p-1} \\not\\equiv 0 \\pmod{p^2}$, fixing $v_p = 1$.',
        tag: 'b81-odd',
        chips: [{ text: 'Odd $p$: $v_p((x^p - y^p)/(x - y)) = 1$', tone: 'violet', tag: 'b81-odd' }],
      },
      {
        label: '4. Why p = 2 behaves differently and how 4 | (x − y) restores the lift',
        whyMove: 'Compare the $p = 2$ cofactor $(x^2 - y^2)/(x - y) = x + y = 2y + (x - y)$ with Step 3: because $p - 1 = 1$, $x - y$ need not vanish mod $4$ unless $4 \\mid (x - y)$, so general even $n$ adds $v_2(x + y) - 1$.',
        lines: [
          {
            math: 'p = 2,\\; x, y \\text{ odd } (x \\neq y): \\quad \\frac{x^2 - y^2}{x - y} = x + y = 2y + (x - y) \\quad \\bigl(x \\equiv -y \\pmod{4} \\implies v_2(x + y) \\ge 2\\bigr)',
            reason: 'When $v_2(x - y) = 1$, $2y$ and $x - y$ are both $2 \\pmod{4}$, so their sum is divisible by $4$ and lifts $v_2$ by at least $+2$ (as in $3^2 - 1^2 = 8$).',
          },
          {
            math: '4 \\mid (x - y) \\implies v_2(x + y) = 1; \\qquad \\text{even } n:\\; v_2(x^n - y^n) = v_2(x - y) + v_2(x + y) + v_2(n) - 1',
            reason: 'Assuming $4 \\mid (x - y)$ restores $2y + (x - y) \\equiv 2 \\pmod{4}$ ($v_2 = 1$), while for general even $n$ the extra $v_2(x + y) - 1$ absorbs the first doubling step.',
            highlight: true,
          },
        ],
        math: [
          'p = 2,\\; x, y \\text{ odd } (x \\neq y):\\; \\frac{x^2 - y^2}{x - y} = x + y \\;\\; \\bigl(x \\equiv -y \\pmod{4} \\implies v_2(x + y) \\ge 2\\bigr)',
          '4 \\mid (x - y) \\implies v_2(x + y) = 1; \\qquad \\text{even } n:\\; v_2(x^n - y^n) = v_2(x - y) + v_2(x + y) + v_2(n) - 1',
        ],
        note: 'At $p = 2$, $p - 1 = 1$, so $(x - y)^{p-1} = x - y$ need not be divisible by $4$: when $x \\equiv -y \\pmod{4}$ (such as $x = 3, y = 1$), $v_2(x + y) \\ge 2$, raising $v_2(3^2 - 1^2)$ to $3$ rather than $2$. Assuming $4 \\mid (x - y)$ forces $v_2(x + y) = 1$, while for general even $n$ the term $v_2(x + y) - 1$ accounts for the extra factor.',
        isKeyManipulation: true,
        tag: 'b81-sad2',
        chips: [{ text: '$p = 2$: check $4 \\mid (x - y)$ or add $v_2(x + y) - 1$', tone: 'gold', tag: 'b81-sad2' }],
      },
    ],
    takeaway:
      'Base-$p$ carries link Legendre’s formula directly to Kummer’s theorem via the $(p - 1)$ digit-sum drop, and $p = 2$ requires separate handling in LTE solely because $p - 1 = 1$ does not force $p^2 \\mid (x - y)^{p-1}$.',
    pitfall:
      'Counting carries in $(m + n) + m$ instead of $m + n$ for $v_p\\!\\binom{m + n}{m}$, or assuming $v_2((x^2 - y^2)/(x - y)) = 1$ for odd $x, y$ without checking $4 \\mid (x - y)$ (at $x = 3, y = 1$, $(3^2 - 1^2)/(3 - 1) = 4$ has $v_2 = 2$).',
    relations: [
      { kind: 'motivates', target: '8/thm-8.5' },
      { kind: 'motivates', target: '8/thm-8.6' },
      { kind: 'motivates', target: '8/thm-8.10' },
    ],
  },
];
