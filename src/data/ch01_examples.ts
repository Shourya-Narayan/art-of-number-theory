import type { ProofItemData } from './types';

/**
 * Chapter 1: Worked Examples (WE 1.20–1.26, 7 items) & Level 1 Foundation Drills (L1.1–1.6, 6 items)
 * Total: 13 verified items from ch01.pdf
 */
export const CH01_EXAMPLES_ITEMS: ProofItemData[] = [
  // ---------- 7 WORKED EXAMPLES (WE 1.20 – WE 1.26) ----------
  {
    id: 'we-1.20',
    chapter: 1,
    badge: 'WE 1.20',
    title: "Burton: Mr. Smith's Swapped Check",
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    source: 'Burton §2.5',
    priority: 'essential',
    page: 28,
    statement:
      'Mr. Smith cashes a check for $d$ dollars and $c$ cents ($0 \\le d, c \\le 99$). The teller accidentally swaps dollars and cents, paying $c$ dollars and $d$ cents. After spending $68$ cents, Mr. Smith notices he has twice the original amount of the check. Determine the exact amount of the original check.',
    keyIdea:
      'Convert everything to cents to obtain $98c - 199d = 68$, then isolate the near-multiple $199 = 2\\cdot 98 + 3$ so $98(c - 2d) = 3d + 68$ collapses the search to $k = 1$!',
    steps: [
      {
        label: '1. Convert to Cents Equation',
        math: [
          '(100c + d) - 68 = 2(100d + c)',
          '98c - 199d = 68 \\qquad (0 \\le c, d \\le 99)',
        ],
        note: 'Working entirely in cents eliminates decimals: the true check is $100d + c$ cents, the swapped payout is $100c + d$ cents, and spending $68$ cents leaves twice the original amount.',
        tag: 'smith-eq',
        chips: [{ text: '$98c - 199d = 68$', tone: 'blue', tag: 'smith-eq' }],
      },
      {
        label: '2. Near-Multiple Quotient Isolation',
        math: [
          '199 = 2\\cdot 98 + 3 \\implies 98(c - 2d) = 3d + 68',
          '\\text{Set } k = c - 2d \\in \\mathbb{Z}: \\quad 3d + 68 = 98k',
        ],
        note: 'Since $0 \\le d \\le 99$, we have $68 \\le 3d + 68 \\le 365$, which immediately traps $k \\in \\{1, 2, 3\\}$!',
        isKeyManipulation: true,
        tag: 'smith-k',
        chips: [{ text: '$98(c-2d) = 3d + 68$', tone: 'gold', tag: 'smith-k' }],
      },
      {
        label: '3. Mod-3 Filter & Unique Answer',
        math: [
          '98k \\equiv 68 \\pmod{3} \\implies 2k \\equiv 2 \\pmod{3} \\implies k \\equiv 1 \\pmod{3}',
          'k \\in \\{1,2,3\\} \\implies k = 1 \\implies 3d = 98 - 68 = 30 \\implies d = 10,\\; c = 2d + 1 = 21',
        ],
        note: 'Check: swapped payout is \\$21.10; spending \\$0.68 leaves \\$20.42 = $2 \\times$ \\$10.21. Original check = \\$10.21.',
        tag: 'smith-ans',
        chips: [{ text: 'Original check: \\$10.21', tone: 'green', tag: 'smith-ans' }],
      },
    ],
    altSolutions: [
      {
        title: 'Alt: Extended Euclidean Algorithm',
        summary: 'Solve $98c - 199d = 68$ directly via Extended Euclid and trap $t = 23$.',
        steps: [
          {
            label: '1. Extended Euclid for (199, 98)',
            math: ['199 = 2\\cdot 98 + 3, \\quad 98 = 32\\cdot 3 + 2, \\quad 3 = 1\\cdot 2 + 1', '1 = 33\\cdot 199 - 67\\cdot 98'],
            note: 'Rewriting as $98(-67) - 199(-33) = 1$ and multiplying by $+68$ yields particular solution $c_0 = -67\\cdot 68 = -4556$, $d_0 = -33\\cdot 68 = -2244$.',
          },
          {
            label: '2. Bound the Parameter t',
            math: [
              '98(-67) - 199(-33) = -6566 + 6567 = 1',
              'c_0 = -67\\cdot 68 = -4556, \\quad d_0 = -33\\cdot 68 = -2244',
              'c = -4556 + 199t,\\quad d = -2244 + 98t',
              '0 \\le -2244 + 98t \\le 99 \\implies \\frac{2244}{98} \\le t \\le \\frac{2343}{98} \\implies t = 23 \\implies (c, d) = (21, 10)',
            ],
            note: 'For the unique valid parameter $t = 23$, $c = 4577 - 4556 = 21$ and $d = 2254 - 2244 = 10$, confirming \\$10.21!',
            isKeyManipulation: true,
          },
        ],
      },
    ],
    takeaway:
      'Before grinding through Extended Euclid on a bounded linear Diophantine equation, divide the larger coefficient by the smaller ($199 = 2\\cdot 98 + 3$); quotient isolation often reduces the entire problem to 2 lines!',
    relations: [
      { kind: 'requires', target: '1/thm-1.12' },
      { kind: 'appliesTo', target: '1/l1.5' },
    ],
  },
  {
    id: 'we-1.21',
    chapter: 1,
    badge: 'WE 1.21',
    title: 'Titu 104: Infinite Exponential Sequence GCD (HMMT 2002)',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    source: 'Titu 104 / HMMT 2002',
    page: 29,
    statement:
      'Find the greatest common divisor of all integers in the infinite sequence $\\{2002^k + 2 : k \\in \\mathbb{Z}_{>0}\\}$, i.e., $\\gcd(2002 + 2,\\; 2002^2 + 2,\\; 2002^3 + 2,\\; \\dots)$.',
    keyIdea:
      'Use two consecutive terms ($k=1, 2$) to bound $d$ tightly via Euclidean reduction, then verify the candidate divides EVERY term $2002^k + 2$ using $2002 \\equiv 4 \\pmod 6$.',
    steps: [
      {
        label: '1. Bound Using k = 1 and k = 2',
        math: [
          'd \\mid (2002 + 2) = 2004 \\;\\text{ and }\\; d \\mid (2002^2 + 2)',
          '2002^2 + 2 = (2002 - 2)(2002 + 2) + 6 \\implies d \\mid 6',
        ],
        note: 'Writing $x^2 + 2 = (x - 2)(x + 2) + 6$ at $x = 2002$ divides out the entire $2004$ factor in one shot, shrinking the unknown common divisor $d$ all the way down to a divisor of $6$!',
        isKeyManipulation: true,
        tag: 'hmmt-bound',
        chips: [{ text: '$x^2+2 = (x-2)(x+2)+6 \\Rightarrow d \\mid 6$', tone: 'gold', tag: 'hmmt-bound' }],
      },
      {
        label: '2. Verify 6 Divides Every Term',
        math: [
          '2002 \\equiv 0 \\pmod{2} \\implies 2002^k + 2 \\equiv 0 \\pmod{2}',
          '2002 \\equiv 1 \\pmod{3} \\implies 2002^k + 2 \\equiv 1^k + 2 = 3 \\equiv 0 \\pmod{3}',
        ],
        note: 'Checking $2$ and $3$ separately is immediate ($2002$ is even and $2002 = 3\\cdot 667 + 1$); because $\\gcd(2, 3) = 1$, Theorem 1.8(c) combines them to guarantee $6 \\mid (2002^k + 2)$ for every $k \\ge 1$.',
        tag: 'hmmt-check',
        chips: [{ text: '$2002 \\equiv 4 \\pmod 6 \\Rightarrow 6 \\mid (2002^k+2)$', tone: 'blue', tag: 'hmmt-check' }],
      },
      {
        label: '3. Conclude Exact GCD',
        math: ['6 \\mid d \\;\\text{ and }\\; d \\mid 6 \\implies d = 6'],
        note: 'Step 1 proved $d$ cannot exceed a divisor of $6$, and Step 2 proved $6$ divides every term (so $6 \\mid d$); together they squeeze $d$ to the exact value $d = 6$.',
        tag: 'hmmt-ans',
        chips: [{ text: '$d = 6$', tone: 'green', tag: 'hmmt-ans' }],
      },
    ],
    takeaway:
      'For the $\\gcd$ of an infinite family $\\{a_k\\}$, NEVER compute huge numbers: eliminate algebraically between $a_1$ and $a_2$ to get a tiny upper bound $D$, then check $D \\mid a_k$ for all $k$.',
    relations: [
      { kind: 'requires', target: '1/thm-1.5' },
      { kind: 'requires', target: '1/thm-1.8' },
      { kind: 'requires', target: '1/lem-1.9' },
    ],
  },
  {
    id: 'we-1.22',
    chapter: 1,
    badge: 'WE 1.22',
    title: 'Titu 104: Cyclotomic-Style Divisibility Inequality (Russia 2001)',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    source: 'Titu 104 / Russia 2001',
    priority: 'essential',
    page: 30,
    statement:
      'Let $a, b$ be distinct positive integers such that $(a^2 + ab + b^2) \\mid ab(a + b)$. Prove that $|a - b| > \\sqrt[3]{ab}$.',
    keyIdea:
      'Reduce to coprime variables $a = du, b = dv$ ($\\gcd(u,v)=1$); prove $\\gcd(u^2+uv+v^2, uv(u+v)) = 1$ so the entire denominator MUST divide $d$, then use $|a - b| = d|u - v| \\ge d$!',
    steps: [
      {
        label: '1. Coprime Parametrization',
        math: [
          'd = \\gcd(a,b), \\quad a = du,\\; b = dv \\quad (\\gcd(u,v) = 1,\\; u \\neq v)',
          'd^2(u^2 + uv + v^2) \\mid d^3 uv(u + v) \\iff (u^2 + uv + v^2) \\mid d\\, uv(u + v)',
        ],
        note: 'Because the left side has degree $2$ and the right side has degree $3$, pulling out $d = \\gcd(a, b)$ cancels $d^2$ and leaves ONE exposed copy of $d$; the exact handle we will bound!',
        tag: 'rus-param',
        chips: [{ text: '$(u^2+uv+v^2) \\mid d\\,uv(u+v)$', tone: 'blue', tag: 'rus-param' }],
      },
      {
        label: '2. Prove Complete Coprimality',
        math: [
          '\\gcd(u^2+uv+v^2,\\; u) = \\gcd(v^2, u) = 1, \\qquad \\gcd(u^2+uv+v^2,\\; v) = \\gcd(u^2, v) = 1',
          'u^2 + uv + v^2 = (u+v)^2 - uv \\implies \\gcd(u^2+uv+v^2,\\; u+v) = \\gcd(uv, u+v) = 1',
          '\\therefore\\; \\gcd\\big(u^2+uv+v^2,\\; uv(u+v)\\big) = 1',
        ],
        note: 'Since $u^2 + uv + v^2$ shares no prime factor with $u$, $v$, or $u + v$, Lemma 1.16(a) and Euclid\'s Lemma force the entire quadratic $u^2 + uv + v^2$ to divide $d$ itself!',
        isKeyManipulation: true,
        tag: 'rus-cop',
        chips: [{ text: '$(u^2+uv+v^2) \\mid d$', tone: 'gold', tag: 'rus-cop' }],
      },
      {
        label: '3. Size Bound & Cube Inequality',
        math: [
          '(u^2 + uv + v^2) \\mid d \\implies d \\ge u^2 + uv + v^2 > uv',
          '|a - b|^3 = d^3 |u - v|^3 \\ge d^3 \\cdot 1 = d^2 \\cdot d > d^2 uv = ab',
          '\\therefore\\; |a - b| > \\sqrt[3]{ab}',
        ],
        note: 'Because $a$ and $b$ are distinct, $u \\neq v$ gives $|u - v| \\ge 1$, so $|a - b|^3 \\ge d^3 = d^2 \\cdot d > d^2 uv = ab$; taking cube roots finishes the proof cleanly!',
        isKeyManipulation: true,
        tag: 'rus-ineq',
        chips: [{ text: '$|a-b|^3 \\ge d^3 > d^2 uv = ab$', tone: 'green', tag: 'rus-ineq' }],
      },
    ],
    takeaway:
      'Whenever a homogeneous divisibility $P(a,b) \\mid Q(a,b)$ has $\\deg Q = \\deg P + 1$, factor out $d = \\gcd(a,b)$: coprimality forces $P(u,v) \\mid d$, turning divisibility into a MASSIVE lower bound on $d$!',
    relations: [
      { kind: 'requires', target: '1/thm-1.5' },
      { kind: 'requires', target: '1/thm-1.8' },
      { kind: 'requires', target: '1/lem-1.16' },
    ],
  },
  {
    id: 'we-1.23',
    chapter: 1,
    badge: 'WE 1.23',
    title: 'Titu 104: Linear Equation in lcm and gcd (Russia 1995)',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    source: 'Titu 104 / Russia 1995',
    priority: 'essential',
    page: 31,
    statement:
      'Find all pairs of positive integers $(m, n)$ such that $\\operatorname{lcm}(m, n) + \\gcd(m, n) = m + n$.',
    keyIdea:
      'Rewrite the equation as a Simon\'s-style factored product $(u - 1)(v - 1) = 0$ after either clearing $\\gcd$ directly or substituting $m = du, n = dv$.',
    steps: [
      {
        label: '1. Substitute lcm = mn / d',
        math: [
          'd = \\gcd(m, n) \\implies \\frac{mn}{d} + d = m + n',
          'mn + d^2 = dm + dn',
        ],
        note: 'Using $\\operatorname{lcm}(m, n) = mn/d$ and clearing the denominator $d > 0$ turns a number-theory statement into a simple quadratic polynomial equation in $m, n, d$.',
        tag: 'rus95-eq',
        chips: [{ text: '$mn + d^2 = d(m+n)$', tone: 'blue', tag: 'rus95-eq' }],
      },
      {
        label: '2. Simon\'s Factorization',
        math: ['mn - dm - dn + d^2 = 0 \\iff (m - d)(n - d) = 0'],
        note: 'Moving every term to the left reveals an exact product $(m - d)(n - d) = 0$ with zero leftover constant, meaning one of the two numbers must already equal their $\\gcd$!',
        isKeyManipulation: true,
        tag: 'rus95-fac',
        chips: [{ text: '$(m - d)(n - d) = 0$', tone: 'gold', tag: 'rus95-fac' }],
      },
      {
        label: '3. Complete Solution Set',
        math: ['m = d \\;\\lor\\; n = d \\iff m \\mid n \\;\\lor\\; n \\mid m'],
        note: 'Checking: if $m \\mid n$, then $\\operatorname{lcm}(m,n)=n$ and $\\gcd(m,n)=m$, so $n + m = m + n$.',
        tag: 'rus95-ans',
        chips: [{ text: '$m \\mid n$ or $n \\mid m$', tone: 'green', tag: 'rus95-ans' }],
      },
    ],
    altSolutions: [
      {
        title: 'Alt: Coprime Parametrization (u, v)',
        summary: 'Set $m = du, n = dv$ with $\\gcd(u,v)=1$ so $d$ cancels immediately.',
        steps: [
          {
            label: '1. Cancel d',
            math: ['duv + d = du + dv \\xrightarrow{\\div d} uv + 1 = u + v'],
            note: 'Because every term carries a factor of $d = \\gcd(m, n)$, dividing both sides by $d > 0$ removes $d$ cleanly and leaves a pure coprime equation in $(u, v)$.',
          },
          {
            label: '2. Factor (u-1)(v-1) = 0',
            math: ['(u - 1)(v - 1) = 0 \\implies u = 1 \\text{ or } v = 1 \\implies m \\mid n \\text{ or } n \\mid m'],
            note: 'Simon’s Favorite Factoring Trick turns $uv - u - v + 1 = 0$ into $(u - 1)(v - 1) = 0$, forcing $u = 1$ (so $m \\mid n$) or $v = 1$ (so $n \\mid m$).',
            isKeyManipulation: true,
          },
        ],
      },
    ],
    takeaway:
      'Any equation mixing $\\gcd(m,n)$ and $\\operatorname{lcm}(m,n)$ immediately collapses under $m = du, n = dv$ ($\\gcd(u,v)=1$), turning $\\operatorname{lcm} = duv$ into a polynomial in $(d, u, v)$.',
    relations: [
      { kind: 'requires', target: '1/thm-1.11' },
      { kind: 'appliesTo', target: '1/l2.11' },
    ],
  },
  {
    id: 'we-1.24',
    chapter: 1,
    badge: 'WE 1.24',
    title: 'Titu 104: Coprime Exponents in 5^m + 7^m and 5^n + 7^n',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    source: 'Titu 104',
    priority: 'essential',
    page: 32,
    statement:
      'Let $m, n$ be coprime positive integers. Determine all possible values of $d = \\gcd(5^m + 7^m,\\; 5^n + 7^n)$ (and exactly when each occurs).',
    keyIdea:
      'Use the identity $(a^m + b^m)$ squared or Bézout on exponents $mx - ny = 1$ to show $d \\mid (7^2 - 5^2) = 24$, then check powers of $2$ and $3$ by parity of $m, n$!',
    steps: [
      {
        label: '1. Eliminate Exponents via Bézout',
        math: [
          '\\gcd(m,n)=1 \\implies \\exists\\, x, y \\in \\mathbb{Z}_{>0}\\text{ with } mx - ny = 1',
          '5^m \\equiv -7^m \\pmod{d}, \\quad 5^n \\equiv -7^n \\pmod{d}',
          '5^{mx} \\equiv (-1)^x 7^{mx}, \\quad 5^{ny} \\equiv (-1)^y 7^{ny} \\pmod{d}',
        ],
        note: 'Since $d$ divides $5^m + 7^m$ (which is coprime to $5$ and $7$), $\\gcd(d, 5) = \\gcd(d, 7) = 1$.',
        isKeyManipulation: true,
        tag: 'pow57-bez',
        chips: [{ text: '$mx - ny = 1$', tone: 'blue', tag: 'pow57-bez' }],
      },
      {
        label: '2. Collapse to d | 12',
        math: [
          '5 \\cdot 5^{ny} = 5^{mx} \\equiv (-1)^x 7^{mx} = (-1)^x 7 \\cdot 7^{ny} \\equiv (-1)^{x-y} 7 \\cdot 5^{ny} \\pmod{d}',
          '\\gcd(d, 5) = 1 \\implies d \\mid (5 - (-1)^{x-y} 7) \\in \\{-2, 12\\}',
          '\\text{Thus } d \\mid 2 \\text{ (if } x \\equiv y \\pmod{2}\\text{) or } d \\mid 12 \\text{ (if } x \\not\\equiv y \\pmod{2}\\text{); in all cases } d \\mid 12',
        ],
        note: 'Look at the parity of $x - y$: since $mx - ny = 1$, if $m, n$ are BOTH odd then $x, y$ have opposite parity ($d \\mid 12$); if one of $m, n$ is even then check mod $4$ and mod $3$ directly!',
        isKeyManipulation: true,
        tag: 'pow57-div',
        chips: [{ text: '$d \\mid 12$ or $d \\mid 2$', tone: 'gold', tag: 'pow57-div' }],
      },
      {
        label: '3. Exact Parity Classification',
        math: [
          '5^k + 7^k \\equiv 1^k + (-1)^k = \\begin{cases} 0 & (k\\text{ odd}) \\\\ 2 & (k\\text{ even}) \\end{cases} \\pmod{4}',
          '5^k + 7^k \\equiv (-1)^k + 1^k = \\begin{cases} 0 & (k\\text{ odd}) \\\\ 2 & (k\\text{ even}) \\end{cases} \\pmod{3}',
          '\\therefore\\; d = \\begin{cases} 12 & \\text{if } m, n \\text{ are both odd} \\\\ 2 & \\text{if one of } m, n \\text{ is even} \\end{cases}',
        ],
        note: 'Both $m, n$ cannot be even since $\\gcd(m, n) = 1$. If both are odd, $4 \\mid d$ and $3 \\mid d$ gives $12 \\mid d$, so $d = 12$; if one is even, $4 \\nmid d$ and $3 \\nmid d$ leaves $d = 2$!',
        tag: 'pow57-ans',
        chips: [{ text: '$d = 12$ (both odd), $d = 2$ (one even)', tone: 'green', tag: 'pow57-ans' }],
      },
    ],
    altSolutions: [
      {
        title: 'Alt: Difference Pairing via Lem 1.17',
        summary: 'Square up to $7^{2m} - 5^{2m}$ and invoke Exponential Repunit GCD (Lem 1.17).',
        steps: [
          {
            label: '1. Lift to Difference of Powers',
            math: [
              'd \\mid (7^m + 5^m) \\mid (7^{2m} - 5^{2m}) \\;\\text{ and }\\; d \\mid (7^n + 5^n) \\mid (7^{2n} - 5^{2n})',
              'd \\mid \\gcd(7^{2m} - 5^{2m},\\; 7^{2n} - 5^{2n}) \\stackrel{\\text{Lem 1.17}}{=} 7^{\\gcd(2m,2n)} - 5^{\\gcd(2m,2n)} = 7^2 - 5^2 = 24',
            ],
            note: 'Multiplying each sum by its conjugate $7^m - 5^m$ converts an awkward plus-sign GCD into a minus-sign GCD where Lemma 1.17 collapses $d$ into $7^2 - 5^2 = 24$ in two lines.',
            isKeyManipulation: true,
          },
          {
            label: '2. Rule Out 8 and Finish mod 4, 3',
            math: [
              '5^k + 7^k \\equiv 5^k + (-1)^k \\equiv 2 \\text{ or } 4 \\pmod{8} \\implies 8 \\nmid (5^k + 7^k) \\implies d \\mid 12',
              '2 \\mid d; \\qquad \\text{both odd } \\Rightarrow 4, 3 \\mid d \\Rightarrow d = 12; \\qquad \\text{one even } \\Rightarrow 4, 3 \\nmid d \\Rightarrow d = 2',
            ],
            note: 'For odd $k$, $5^k + 7^k \\equiv 5 - 1 = 4 \\pmod 8$; for even $k$, $5^k + 7^k \\equiv 1 + 1 = 2 \\pmod 8$. Thus $8 \\nmid d$ forces $d \\mid 12$; since $2 \\mid d$, mod $4$ and mod $3$ parity (as in Main Step 3) rules out $4$ and $6$, leaving $d = 12$ (both odd) or $d = 2$ (one even).',
          },
        ],
      },
    ],
    takeaway:
      'Multiplying $a^m + b^m$ by $a^m - b^m$ upgrades a PLUS-sign gcd into a MINUS-sign gcd $a^{2m} - b^{2m}$, where Lem 1.17 settles the problem in one step!',
    relations: [
      { kind: 'requires', target: '1/lem-1.17' },
      { kind: 'motivates', target: '1/we-1.25' },
    ],
  },
  {
    id: 'we-1.25',
    chapter: 1,
    badge: 'WE 1.25',
    title: 'MONT & Titu 104: Exact Formula for gcd(a^m + 1, a^n + 1)',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    source: 'MONT & Titu 104',
    priority: 'essential',
    page: 33,
    statement:
      'Let $a, m, n$ be positive integers, $g = \\gcd(m, n)$, $m\' = m/g$, and $n\' = n/g$. Prove that $\\gcd(a^m + 1,\\; a^n + 1) = a^g + 1$ if $m\'$ and $n\'$ are both odd; otherwise (when one of $m\', n\'$ is even) it equals $1$ if $a$ is even and $2$ if $a$ is odd.',
    keyIdea:
      'Replace $a^g$ by $A$ so $\\gcd(m\', n\') = 1$ and lift to $A^{2m\'} - 1, A^{2n\'} - 1$ to get $A^2 \\equiv 1 \\pmod{d}$. Then reducing $A^{m\'} \\equiv -1 \\pmod{d}$ immediately splits into $m\'$ odd ($A \\equiv -1 \\pmod{d}$) vs $m\'$ even ($1 \\equiv -1 \\pmod{d}$)!',
    steps: [
      {
        label: '1. Handle a = 1 and Normalize by g = gcd(m, n)',
        math: [
          'a = 1 \\implies d = \\gcd(1^m + 1,\\; 1^n + 1) = \\gcd(2, 2) = 2 \\; (\\text{matches both } 1^g + 1 \\text{ and } 2)',
          'a \\ge 2:\\; A = a^g \\ge 2, \\quad m\' = \\frac{m}{g},\\; n\' = \\frac{n}{g} \\quad (\\gcd(m\', n\') = 1), \\quad d = \\gcd(A^{m\'} + 1,\\; A^{n\'} + 1)',
        ],
        note: 'For $a = 1$, both terms equal $2$, so $d = 2$ (matching both branches since $1$ is odd). Assuming $a \\ge 2$ gives $A = a^g \\ge 2$ for Lem 1.17, and $\\gcd(m\', n\') = 1$ means $m\'$ and $n\'$ cannot both be even (at least one is odd).',
        tag: 'plus-norm',
        chips: [{ text: '$A = a^g \\ge 2,\\; \\gcd(m\',n\') = 1$', tone: 'blue', tag: 'plus-norm' }],
      },
      {
        label: '2. Lift to Minus-Sign GCD (A² ≡ 1 mod d)',
        math: [
          'd \\mid (A^{2m\'} - 1) \\;\\land\\; d \\mid (A^{2n\'} - 1) \\implies d \\mid \\gcd(A^{2m\'} - 1,\\; A^{2n\'} - 1) = A^2 - 1',
          'A^2 \\equiv 1 \\pmod{d}',
        ],
        note: 'Since $A^{2m\'} - 1 = (A^{m\'} + 1)(A^{m\'} - 1)$, $d$ divides both $A^{2m\'} - 1$ and $A^{2n\'} - 1$. Because $A \\ge 2$, Lem 1.17 applies cleanly and forces $d \\mid (A^2 - 1)$, giving $A^2 \\equiv 1 \\pmod{d}$!',
        isKeyManipulation: true,
        tag: 'plus-lift',
        chips: [{ text: '$A^2 \\equiv 1 \\pmod{d}$', tone: 'gold', tag: 'plus-lift' }],
      },
      {
        label: '3. Case 1: m\', n\' both odd → d = A + 1',
        math: [
          'm\' = 2r + 1 \\implies A^{m\'} = (A^2)^r A \\equiv 1^r A = A \\pmod{d}',
          'd \\mid (A^{m\'} + 1) \\implies A^{m\'} \\equiv -1 \\pmod{d} \\implies A \\equiv -1 \\pmod{d} \\implies d \\mid (A + 1)',
          '\\text{Conversely, } A \\equiv -1 \\pmod{A+1} \\implies A^{m\'} + 1 \\equiv (-1)^{m\'} + 1 = 0 \\pmod{A+1} \\implies (A + 1) \\mid d',
          '\\therefore\\; d \\mid (A + 1) \\;\\land\\; (A + 1) \\mid d \\implies d = A + 1 = a^g + 1',
        ],
        note: 'Step 2 gives $A^2 \\equiv 1 \\pmod{d}$, so writing $m\' = 2r + 1$ immediately yields $A^{m\'} = (A^2)^r A \\equiv A \\pmod{d}$, and combining with $A^{m\'} \\equiv -1 \\pmod{d}$ proves $d \\mid (A + 1)$. (Equivalently, Bézout $m\'x - n\'y = 1$ forces $x \\not\\equiv y \\pmod{2}$, so $(A^{m\'})^x = A(A^{n\'})^y \\implies (-1)^x \\equiv A(-1)^y \\pmod{d} \\implies A \\equiv -1 \\pmod{d}$.) Since both $m\', n\'$ are odd, $A + 1$ divides both $A^{m\'} + 1$ and $A^{n\'} + 1$, giving $d = A + 1$.',
        isKeyManipulation: true,
        tag: 'plus-case1',
        chips: [
          { text: '$A^{2r+1} \\equiv A \\equiv -1 \\pmod{d}$', tone: 'green', tag: 'plus-case1' },
          { text: '$v_2(m)=v_2(n) \\Rightarrow a^g+1$', tone: 'blue', tag: 'plus-case1' },
        ],
      },
      {
        label: '4. Case 2: One exponent even & Final Formula',
        math: [
          '\\text{WLOG } m\' \\text{ even, } n\' \\text{ odd: } \\; A^{m\'} = (A^2)^{m\'/2} \\equiv 1 \\pmod{d}',
          '0 \\equiv A^{m\'} + 1 \\equiv 1 + 1 = 2 \\pmod{d} \\implies d \\mid 2',
          '\\therefore\\; d = \\begin{cases} a^g + 1 & (v_2(m) = v_2(n)) \\\\ 1 & (v_2(m) \\neq v_2(n),\\; a \\text{ even}) \\\\ 2 & (v_2(m) \\neq v_2(n),\\; a \\text{ odd}) \\end{cases}',
        ],
        note: 'When $m\'$ is even, $A^2 \\equiv 1 \\pmod{d}$ forces $A^{m\'} \\equiv 1 \\pmod{d}$, so $0 \\equiv A^{m\'} + 1 \\equiv 2 \\pmod{d} \\implies d \\mid 2$. Checking parity of $a$ gives $d = 1$ ($a$ even, both terms odd) or $d = 2$ ($a$ odd, both terms even)!',
        isKeyManipulation: true,
        tag: 'plus-cases',
        chips: [
          { text: '$d \\mid 2$', tone: 'gold', tag: 'plus-cases' },
          { text: '$v_2(m)\\neq v_2(n) \\Rightarrow \\gcd(2, a+1)$', tone: 'violet', tag: 'plus-cases' },
        ],
      },
    ],
    takeaway:
      'Once Step 2 gives $A^2 \\equiv 1 \\pmod{d}$, parity of $m\'$ finishes everything in one line: odd $m\'$ gives $A \\equiv -1 \\pmod{d}$ ($d = a^g + 1$), while even $m\'$ gives $1 \\equiv -1 \\pmod{d}$ ($d \\mid 2$). Mnemonic: both odd $\\iff v_2(m) = v_2(n)$!',
    relations: [{ kind: 'requires', target: '1/lem-1.17' }],
  },
  {
    id: 'we-1.26',
    chapter: 1,
    badge: 'WE 1.26',
    title: 'Titu 104: Lattice Triangle Count for ax + by + z = ab',
    kind: 'WE',
    stage: 'Ex',
    mode: 'live',
    liveModuleId: 'lattice-triangle',
    source: 'Titu 104',
    priority: 'essential',
    page: 34,
    bookFigure: 'Fig 1.5 · Open Rectangle (0,b)×(0,a) Diagonal Reflection',
    statement:
      'Let $a, b$ be positive integers. Find the number of triples of positive integers $(x, y, z)$ satisfying $ax + by + z = ab$.',
    keyIdea:
      'Turn triples into pairs $(x, y)$ with $ax + by < ab$ inside the $(b-1) \\times (a-1)$ rectangle: pairing $(x, y) \\leftrightarrow (b - x, a - y)$ splits off-line points evenly half below and half above, while exactly $\\gcd(a, b) - 1$ points lie on the diagonal!',
    steps: [
      {
        label: '1. Turn the Triples into Pairs',
        math: [
          'z = ab - ax - by > 0 \\iff ax + by < ab \\quad (x, y \\in \\mathbb{Z}_{>0})',
        ],
        note: 'Once you choose positive integers $(x, y)$, the equation uniquely tells you $z = ab - ax - by$. The inequality $ax + by < ab$ is strict because equality would give $z = 0$.',
        tag: 'tri-pairs',
        chips: [{ text: '$z = ab - ax - by > 0$', tone: 'blue', tag: 'tri-pairs' }],
      },
      {
        label: '2. Count Points in the Rectangle First',
        math: [
          'ax + by < ab \\; (x, y \\ge 1) \\implies ax < ab - b < ab \\implies x \\le b - 1 \\quad (\\text{similarly } y \\le a - 1)',
          'R := \\{(x, y) \\in \\mathbb{Z}^2 : 1 \\le x \\le b - 1,\\; 1 \\le y \\le a - 1\\}, \\qquad |R| = (a - 1)(b - 1)',
        ],
        note: 'Since $y \\ge 1$, $ax + by < ab$ forces $ax \\le ab - b < ab$, so $x \\le b - 1$ (and symmetrically $y \\le a - 1$). Thus all $(a - 1)(b - 1)$ candidate integer points sit in $R$, and we want those strictly below the line from $(0, a)$ to $(b, 0)$.',
        tag: 'tri-box',
        chips: [{ text: '$|R| = (a-1)(b-1)$', tone: 'blue', tag: 'tri-box' }],
      },
      {
        label: '3. Pair Off-Line Points by 180° Symmetry',
        math: [
          '(x, y) \\longleftrightarrow (b - x,\\; a - y) \\in R',
          'ax + by = S \\implies a(b - x) + b(a - y) = 2ab - S',
          '\\#\\{\\text{below}\\} = \\frac{\\text{total points} - \\text{points on the line}}{2}',
        ],
        note: 'If $(x, y)$ sits below the line by $k$ ($S = ab - k$), its partner $(b - x, a - y)$ sits above the line by the exact same $k$ ($2ab - S = ab + k$). Pairing twice returns $(x, y)$, so exactly half the off-line points lie below!',
        isKeyManipulation: true,
        tag: 'tri-pair',
        chips: [{ text: '$a(b-x)+b(a-y)=2ab-S$', tone: 'violet', tag: 'tri-pair' }],
      },
      {
        label: '4. Count Points on the Line & Exact Formula',
        math: [
          'd = \\gcd(a, b), \\quad a = du,\\; b = dv \\quad (\\gcd(u, v) = 1)',
          'ax = b(a - y) \\implies ux = v(a - y) \\implies v \\mid x',
          'x = kv,\\; y = (d - k)u \\;\;(1 \\le k \\le d - 1) \\implies d - 1 \\text{ points on line}',
          '\\text{Answer} = \\frac{(a - 1)(b - 1) - (\\gcd(a, b) - 1)}{2}',
        ],
        note: 'Each $x = kv$ ($1 \\le k \\le d - 1$) yields $y = a - ku = (d - k)u \\in (0, a)$, giving exactly $d - 1$ points on the line. Example ($a = 4, b = 6$): the rectangle has $3 \\cdot 5 = 15$ points, only $(3, 2)$ lies on $4x + 6y = 24$, and the remaining $14$ split into $7$ below and $7$ above; giving $7$ triples!',
        isKeyManipulation: true,
        tag: 'tri-ans',
        chips: [
          { text: 'On line $= d - 1$', tone: 'gold', tag: 'tri-ans' },
          { text: '$\\frac{(a-1)(b-1)-(\\gcd(a,b)-1)}{2}$', tone: 'green', tag: 'tri-ans' },
        ],
      },
    ],
    takeaway:
      'Pair every interior lattice point $(x, y)$ with $(b - x, a - y)$: off-line points split symmetrically around $ax + by = ab$, while coprime reduction $a = du, b = dv$ pins down exactly $d - 1$ points on the diagonal!',
    relations: [{ kind: 'requires', target: '1/thm-1.12' }],
  },

  // ---------- 5 LEVEL 1 FOUNDATION DRILLS (L1.1 – L1.5) ----------
  {
    id: 'l1.1',
    chapter: 1,
    badge: 'L1.1',
    title: 'Least-Absolute-Remainder Division Algorithm',
    kind: 'L1',
    stage: 'L1',
    mode: 'algebraic',
    source: 'Burton §2.2',
    priority: 'both',
    page: 36,
    bookFigure: 'Fig 1.6 · Balanced Remainder Interval (-|b|/2, |b|/2]',
    statement:
      'Prove that for any integers $a, b$ with $b \\neq 0$, there exist unique integers $q, r$ such that $a = bq + r$ and $-\\frac{|b|}{2} < r \\le \\frac{|b|}{2}$. Compute $(q, r)$ for $(a, b) = (-23, 5)$ and $(47, -10)$.',
    keyIdea:
      'Start from the standard Division Algorithm $a = bq_0 + r_0$ ($0 \\le r_0 < |b|$); if $r_0 > |b|/2$, shift $r = r_0 - |b|$ and adjust $q_0$ by $\\pm 1$.',
    steps: [
      {
        label: '1. Existence by Shifting Standard Remainder',
        math: [
          'a = bq_0 + r_0, \\quad 0 \\le r_0 < |b|',
          '\\text{If } r_0 \\le \\frac{|b|}{2}:\\; (q, r) = (q_0, r_0). \\qquad \\text{If } r_0 > \\frac{|b|}{2}:\\; r = r_0 - |b| \\in \\left(-\\frac{|b|}{2}, 0\\right),\\; q = q_0 + \\operatorname{sgn}(b)',
        ],
        note: 'Adding $\\operatorname{sgn}(b)\\cdot b = |b|$ to $bq_0$ and subtracting $|b|$ from $r_0$ keeps $bq + r = a$ exact.',
        isKeyManipulation: true,
        tag: 'lar-shift',
        chips: [{ text: '$-|b|/2 < r \\le |b|/2$', tone: 'blue', tag: 'lar-shift' }],
      },
      {
        label: '2. Uniqueness (Strict Left Endpoint!)',
        math: [
          'bq_1 + r_1 = bq_2 + r_2 \\implies |b|\\cdot|q_1 - q_2| = |r_2 - r_1| < \\frac{|b|}{2} - \\left(-\\frac{|b|}{2}\\right) = |b|',
          '\\therefore\\; q_1 = q_2 \\;\\text{ and }\\; r_1 = r_2',
        ],
        note: 'Because the left endpoint $-|b|/2$ is STRICT while the right endpoint $+|b|/2$ is inclusive, $|r_2 - r_1|$ is strictly less than $|b|$!',
        isKeyManipulation: true,
        tag: 'lar-uniq',
        chips: [{ text: '$|r_2 - r_1| < |b|$', tone: 'gold', tag: 'lar-uniq' }],
      },
      {
        label: '3. Numerical Evaluations',
        math: [
          '(-23, 5): \\quad -23 = 5(-5) + 2 \\quad (-2.5 < 2 \\le 2.5) \\implies (q, r) = (-5, 2)',
          '(47, -10): \\quad 47 = (-10)(-4) + 7 = (-10)(-5) + (-3) \\quad (-5 < -3 \\le 5) \\implies (q, r) = (-5, -3)',
        ],
        note: 'For $(47, -10)$, standard remainder $7 > 5 = |-10|/2$, so we shift $r = 7 - 10 = -3$ and $q = -4 + (-1) = -5$.',
        tag: 'lar-num',
        chips: [{ text: '$(-5,2)$ and $(-5,-3)$', tone: 'green', tag: 'lar-num' }],
      },
    ],
    takeaway:
      'Using balanced remainders $|r| \\le |b|/2$ cuts the worst-case steps of the Euclidean Algorithm and speeds up mental modular arithmetic by keeping residues small in magnitude.',
    pitfall:
      'If BOTH endpoints were inclusive ($-|b|/2 \\le r \\le |b|/2$), uniqueness would fail for even $b$: e.g., $5 = 10(0) + 5 = 10(1) - 5$.',
    relations: [{ kind: 'requires', target: '1/thm-1.3' }],
  },
  {
    id: 'l1.2',
    chapter: 1,
    badge: 'L1.2',
    title: 'Linear Eliminations',
    kind: 'L1',
    stage: 'L1',
    mode: 'algebraic',
    source: 'Burton §2.3',
    priority: 'essential',
    page: 37,
    statement:
      'For any integer $n$: (a) prove $\\gcd(n, n+k) \\mid k$ (for $k \\neq 0$, or $n, k$ not both zero); (b) prove $\\gcd(2n+1, 9n+4) = 1$; (c) prove $\\gcd(5n+2, 7n+3) = 1$.',
    keyIdea:
      'Eliminate $n$ using an explicit integer linear combination (or $2 \\times 2$ determinant from Lem 1.19a) to expose a constant $\\pm 1$ or $k$.',
    steps: [
      {
        label: '1. Shifted Integers (a)',
        math: ['d \\mid n,\\; d \\mid (n+k) \\implies d \\mid \\big((n+k) - n\\big) = k'],
        note: 'Any common divisor of $n$ and $n + k$ must divide their difference $k$; when $k = 1$, this proves every pair of consecutive integers $(n, n + 1)$ is automatically coprime!',
        tag: 'lin-a',
        chips: [{ text: '$\\gcd(n,n+k) \\mid k$', tone: 'blue', tag: 'lin-a' }],
      },
      {
        label: '2. Explicit Bézout for (b)',
        math: ['9(2n+1) - 2(9n+4) = 18n + 9 - 18n - 8 = 1 \\implies \\gcd(2n+1, 9n+4) = 1'],
        note: 'To cancel $n$, cross-multiply by the leading coefficients $9$ and $2$: the $18n$ terms vanish and leave $9 - 8 = 1$ (matching determinant $|2\\cdot 4 - 1\\cdot 9| = 1$), forcing $\\gcd = 1$.',
        isKeyManipulation: true,
        tag: 'lin-b',
        chips: [{ text: '$9(2n+1)-2(9n+4)=1$', tone: 'gold', tag: 'lin-b' }],
      },
      {
        label: '3. Explicit Bézout for (c)',
        math: ['5(7n+3) - 7(5n+2) = 35n + 15 - 35n - 14 = 1 \\implies \\gcd(5n+2, 7n+3) = 1'],
        note: 'Again cross-multiplying by $5$ and $7$ kills $35n$ and leaves $15 - 14 = 1$ (determinant $|5\\cdot 3 - 2\\cdot 7| = 1$), so by Theorem 1.8(a) no prime can divide both forms.',
        tag: 'lin-c',
        chips: [{ text: '$5(7n+3)-7(5n+2)=1$', tone: 'green', tag: 'lin-c' }],
      },
    ],
    takeaway:
      'Whenever $|ad - bc| = 1$, the two linear forms $an + b$ and $cn + d$ are AUTOMATICALLY coprime for every integer $n$: write the explicit combination to prove it in one line.',
    relations: [
      { kind: 'requires', target: '1/thm-1.5' },
      { kind: 'motivates', target: '1/l2.13' },
    ],
  },
  {
    id: 'l1.3',
    chapter: 1,
    badge: 'L1.3',
    title: 'Coprime Linear & Quadratic Forms',
    kind: 'L1',
    stage: 'L1',
    mode: 'algebraic',
    source: 'Burton §2.3',
    priority: 'essential',
    page: 37,
    statement:
      'Assume $\\gcd(a, b) = 1$. Prove: (a) $\\gcd(a+b, a-b) \\in \\{1, 2\\}$; (b) $\\gcd(2a+b, a+2b) \\in \\{1, 3\\}$; (c) $\\gcd(a+b, a^2-ab+b^2) \\in \\{1, 3\\}$.',
    keyIdea:
      'Form linear combinations isolating $ka$ and $kb$ (where $k$ is the determinant or algebraic remainder), then apply $\\gcd(ka, kb) = |k|\\gcd(a, b) = |k|$.',
    steps: [
      {
        label: '1. Sum & Difference (a)',
        math: ['d = \\gcd(a+b, a-b) \\implies d \\mid (a+b)+(a-b) = 2a \\;\\land\\; d \\mid (a+b)-(a-b) = 2b', 'd \\mid \\gcd(2a, 2b) = 2\\gcd(a, b) = 2 \\implies d \\in \\{1, 2\\}'],
        note: 'Because $a$ and $b$ cannot both be even (they are coprime), there are only two parity cases: both odd makes $a \\pm b$ both even ($d = 2$), while opposite parities make both odd ($d = 1$).',
        tag: 'form-a',
        chips: [{ text: '$d \\mid \\gcd(2a,2b) = 2$', tone: 'blue', tag: 'form-a' }],
      },
      {
        label: '2. Symmetric Linear Pair (b)',
        math: ['d = \\gcd(2a+b, a+2b) \\implies d \\mid 2(2a+b)-(a+2b) = 3a \\;\\land\\; d \\mid 2(a+2b)-(2a+b) = 3b', 'd \\mid \\gcd(3a, 3b) = 3 \\implies d \\in \\{1, 3\\}'],
        note: 'Eliminating $b$ gives $3a$ and eliminating $a$ gives $3b$; that $3$ is the determinant $\\det\\begin{pmatrix}2 & 1 \\\\ 1 & 2\\end{pmatrix} = 3$, which caps the $\\gcd$ at $1$ or $3$ (with $d = 3$ iff $3 \\mid (a - b)$).',
        isKeyManipulation: true,
        tag: 'form-b',
        chips: [{ text: '$d \\mid \\gcd(3a,3b) = 3$', tone: 'gold', tag: 'form-b' }],
      },
      {
        label: '3. Quadratic Cyclotomic Form (c)',
        math: [
          'a^2 - ab + b^2 = (a+b)^2 - 3ab',
          '\\gcd(a+b,\\; a^2-ab+b^2) = \\gcd(a+b,\\; 3ab) \\stackrel{\\gcd(a+b,ab)=1}{=} \\gcd(a+b, 3) \\in \\{1, 3\\}',
        ],
        note: 'Notice $a^3 + b^3 = (a+b)(a^2-ab+b^2)$, so this gives the exact $\\gcd$ of the two factors of a sum of cubes!',
        isKeyManipulation: true,
        tag: 'form-c',
        chips: [{ text: '$a^2-ab+b^2 = (a+b)^2 - 3ab$', tone: 'green', tag: 'form-c' }],
      },
    ],
    takeaway:
      'For ANY $2 \\times 2$ integer transformation $(pa+qb, ra+sb)$ of a coprime pair $(a,b)$, its $\\gcd$ ALWAYS divides $|ps - qr|$.',
    relations: [
      { kind: 'requires', target: '1/thm-1.11' },
      { kind: 'requires', target: '1/lem-1.16' },
    ],
  },
  {
    id: 'l1.4',
    chapter: 1,
    badge: 'L1.4',
    title: 'Universal Property of lcm and Associativity of gcd',
    kind: 'L1',
    stage: 'L1',
    mode: 'algebraic',
    source: 'Burton §2.4',
    priority: 'both',
    page: 38,
    statement:
      '(a) Universal Property of LCM: Prove that for any $a, b > 0$ and any common multiple $M$ of $a$ and $b$, $\\operatorname{lcm}(a, b) \\mid M$. (b) Associativity of GCD: Prove that $\\gcd(a, b, c) = \\gcd(\\gcd(a, b), c)$ for integers $a, b, c$ (with $a, b$ not both zero).',
    keyIdea:
      'Use ideals (Thm 1.15) or the Order-Free GCD Criterion (Thm 1.8e), and see the slick 2-line Division Algorithm proof in Alt Solution!',
    steps: [
      {
        label: '1. Universal Property of LCM via Ideals (a)',
        math: [
          'I = a\\mathbb{Z} \\cap b\\mathbb{Z} = \\{\\text{common multiples of } a, b\\}',
          '\\text{By Thm 1.15: } I = m\\mathbb{Z} \\text{ where } m = \\min(I \\cap \\mathbb{Z}_{>0}) = \\operatorname{lcm}(a, b)',
          'M \\in I \\implies M \\in m\\mathbb{Z} \\implies \\operatorname{lcm}(a, b) \\mid M',
        ],
        note: 'Every common multiple lies in the intersection ideal $a\\mathbb{Z} \\cap b\\mathbb{Z}$, so it is automatically divisible by its minimal positive generator $\\operatorname{lcm}(a,b)$.',
        isKeyManipulation: true,
        tag: 'lcm-univ',
        chips: [{ text: '$a\\mathbb{Z} \\cap b\\mathbb{Z} = \\operatorname{lcm}(a,b)\\mathbb{Z}$', tone: 'blue', tag: 'lcm-univ' }],
      },
      {
        label: '2. Concrete Verification on (12, 18)',
        math: [
          '12 \\mid 108 \\; (108 = 12 \\cdot 9), \\quad 18 \\mid 108 \\; (108 = 18 \\cdot 6) \\implies \\operatorname{lcm}(12, 18) = 36 \\mid 108',
          '\\text{Generally: } M = q \\cdot \\operatorname{lcm}(a,b) + r \\implies a, b \\mid r \\implies r = 0',
        ],
        note: 'Testing $(a, b) = (12, 18)$ shows why $\\operatorname{lcm}(12, 18) = 36$ divides every larger common multiple like $72, 108, 144$; no remainder $0 < r < 36$ can be a common multiple.',
        tag: 'lcm-ex',
        chips: [{ text: '$36 \\mid 108$', tone: 'gold', tag: 'lcm-ex' }],
      },
      {
        label: '3. Associativity of GCD (b)',
        math: [
          'd_1 = \\gcd(a, b), \\quad d = \\gcd(d_1, c)',
          'x \\mid a, b, c \\iff (x \\mid a,\\, x \\mid b) \\land x \\mid c \\stackrel{\\text{Thm 1.8e}}{\\iff} x \\mid d_1 \\land x \\mid c \\iff x \\mid d',
        ],
        note: 'With $a, b$ not both zero so $\\gcd(a, b) > 0$ is defined, the common divisors of $(a, b, c)$ match those of $(\\gcd(a, b), c)$, so their maxima coincide and multi-argument $\\gcd$ computes pairwise.',
        tag: 'gcd-assoc',
        chips: [{ text: '$\\gcd(a,b,c) = \\gcd(\\gcd(a,b),c)$', tone: 'green', tag: 'gcd-assoc' }],
      },
    ],
    altSolutions: [
      {
        title: 'Alt: 2-Line Division Algorithm Proof of (a)',
        summary: 'Divide $M$ by $L = \\operatorname{lcm}(a,b)$ without invoking ideals.',
        steps: [
          {
            label: '1. Remainder is Also a Common Multiple',
            math: [
              'M = qL + r \\quad (0 \\le r < L)',
              'a \\mid M,\\; a \\mid L \\implies a \\mid (M - qL) = r \\quad (\\text{and similarly } b \\mid r)',
            ],
            note: 'If $r > 0$, then $r$ would be a positive common multiple strictly smaller than $L = \\operatorname{lcm}(a,b)$, contradiction! Hence $r = 0$ and $L \\mid M$.',
            isKeyManipulation: true,
          },
        ],
      },
    ],
    takeaway:
      'Notice the exact duality: every common divisor divides $\\gcd(a,b)$, and $\\operatorname{lcm}(a,b)$ divides every common multiple.',
    relations: [
      { kind: 'requires', target: '1/thm-1.8' },
      { kind: 'requires', target: '1/thm-1.11' },
      { kind: 'requires', target: '1/thm-1.15' },
    ],
  },
  {
    id: 'l1.5',
    chapter: 1,
    badge: 'L1.5',
    title: 'Linear Diophantine Equations',
    kind: 'L1',
    stage: 'L1',
    mode: 'algebraic',
    source: 'Burton §2.5',
    page: 39,
    statement:
      '(a) Find all integer solutions to $221x + 35y = 11$. (b) Find all positive integer solutions to $158x - 57y = 7$ and determine the minimum value of $x + y$.',
    keyIdea:
      'Reduce modulo the smaller coefficient to spot a tiny particular solution fast, then apply the parametric family $(x_0 + b\'t, y_0 - a\'t)$ from Thm 1.12.',
    steps: [
      {
        label: '1. Part (a): Solve 221x + 35y = 11',
        math: [
          '221 = 6\\cdot 35 + 11 \\implies 221(1) + 35(-6) = 11',
          '\\gcd(221, 35) = \\gcd(11, 35) = 1',
          '(x, y) = (1 + 35k,\\; -6 - 221k) \\qquad (k \\in \\mathbb{Z})',
        ],
        note: 'Before running a long Extended Euclid table, always divide the bigger coefficient by the smaller: $221 = 6\\cdot 35 + 11$ hands you the target $11$ on a silver platter, giving $(x_0, y_0) = (1, -6)$ instantly!',
        isKeyManipulation: true,
        tag: 'l15-a',
        chips: [{ text: '$(1+35k,\\, -6-221k)$', tone: 'blue', tag: 'l15-a' }],
      },
      {
        label: '2. Part (b): Solve 158x - 57y = 7',
        math: [
          '158 = 2\\cdot 57 + 44, \\quad 57 = 1\\cdot 44 + 13, \\quad 44 = 3\\cdot 13 + 5, \\quad 13 = 2\\cdot 5 + 3, \\quad 5 = 1\\cdot 3 + 2, \\quad 3 = 1\\cdot 2 + 1',
          '\\text{Shortcut mod } 57:\\; 158x \\equiv 44x \\equiv -13x \\equiv 7 \\pmod{57}',
          '\\text{Multiply by } 4:\\; -52x \\equiv 5x \\equiv 28 \\equiv 85 \\pmod{57} \\implies x \\equiv 17 \\pmod{57};\\; \\text{take } x_0 = 17,\\; y_0 = \\frac{158(17)-7}{57} = 47',
        ],
        note: 'Adding $57$ to $28$ hits $85 = 5 \\cdot 17$, giving $x_0 = 17$ and $y_0 = 47$ without painful back-substitution. Quick sanity check: $158(17) - 57(47) = 2686 - 2679 = 7$.',
        isKeyManipulation: true,
        tag: 'l15-b',
        chips: [{ text: '$(x_0, y_0) = (17, 47)$', tone: 'gold', tag: 'l15-b' }],
      },
      {
        label: '3. Positive Family & Minimum x + y',
        math: [
          '(x, y) = (17 + 57t,\\; 47 + 158t) \\qquad (t \\in \\mathbb{Z}_{\\ge 0})',
          '\\min(x + y) = 17 + 47 = 64 \\quad (\\text{at } t = 0)',
        ],
        note: 'For $t \\le -1$, both $x$ and $y$ become negative; for $t \\ge 0$, both are strictly positive and increase with $t$.',
        tag: 'l15-min',
        chips: [{ text: '$\\min(x+y) = 64$ at $(17,47)$', tone: 'green', tag: 'l15-min' }],
      },
    ],
    altSolutions: [
      {
        title: 'Alt: Back-Substitution via Extended Euclid',
        summary: 'Compute $1 = (-22)\\cdot 158 + 61\\cdot 57$ directly via the Euclidean table.',
        steps: [
          {
            label: '1. Bézout Combination',
            math: [
              '(-22)\\cdot 158 + 61\\cdot 57 = -3476 + 3477 = 1',
              '158(-154) - 57(-427) = 7 \\xrightarrow{t = 3} (x_0, y_0) = (-154 + 3\\cdot 57,\\; -427 + 3\\cdot 158) = (17, 47)',
            ],
            note: 'Multiplying the unit Bézout equation by $7$ and shifting by $t = 3$ gives the exact minimal positive pair $(17, 47)$.',
            isKeyManipulation: true,
          },
        ],
      },
    ],
    takeaway:
      'For $ax - by = c$ with $a, b > 0$, both $x = x_0 + b\'t$ and $y = y_0 + a\'t$ increase together with $t$, so there are INFINITELY many positive solutions and the smallest occurs at the smallest valid $t$.',
    relations: [
      { kind: 'requires', target: '1/thm-1.10' },
      { kind: 'requires', target: '1/thm-1.12' },
    ],
  },
  {
    id: 'l1.6',
    chapter: 1,
    badge: 'L1.6',
    title: 'Warm-Up: Three Everyday GCD & Linear Elimination Drills',
    kind: 'L1',
    stage: 'L1',
    mode: 'algebraic',
    source: 'Chapter 1 · Guided Warm-Up Drill',
    priority: 'essential',
    page: 39,
    statement:
      'Warm up your Euclidean reflexes on three quick checks: (a) Compute $\\gcd(119, 51)$ and write it as $119x + 51y$; (b) Find all possible values of $\\gcd(n + 5,\\; 2n + 17)$ as $n$ runs over $\\mathbb{Z}$; (c) Decide whether $15x + 21y = 100$ has any integer solutions.',
    keyIdea:
      'Run two Euclidean divisions for (a), eliminate $n$ with $2(n + 5) - (2n + 17) = -7$ for (b), and check whether $\\gcd(15, 21) = 3$ divides $100$ for (c)!',
    whyItWorks:
      'Every Chapter 1 problem starts from these three reflexes: Euclidean division shrinks numbers fast, linear elimination kills an unknown variable $n$ cleanly, and checking $\\gcd(a, b) \\mid c$ decides linear Diophantine solvability before you waste time hunting for $(x, y)$.',
    steps: [
      {
        label: '1. Part (a): Two-Step Euclid and Instant Back-Substitution',
        math: [
          '119 = 2 \\cdot 51 + 17, \\qquad 51 = 3 \\cdot 17 + 0 \\implies \\gcd(119, 51) = 17',
          '17 = 119(1) + 51(-2) \\implies (x, y) = (1, -2)',
        ],
        note: 'Because $17$ appears as the very first nonzero remainder and divides $51$ evenly on the next line, solving the first equation for $17$ hands you the Bézout pair $(1, -2)$ immediately with zero extra algebra!',
        isKeyManipulation: true,
        tag: 'w16-a',
        chips: [{ text: '$\\gcd(119, 51) = 17$', tone: 'blue', tag: 'w16-a' }],
      },
      {
        label: '2. Part (b): Eliminate n to Trap gcd(n + 5, 2n + 17)',
        math: [
          'd \\mid (n + 5) \\text{ and } d \\mid (2n + 17) \\implies d \\mid \\bigl((2n + 17) - 2(n + 5)\\bigr) = 7',
          'd \\in \\{1, 7\\}; \\qquad n = 2 \\implies \\gcd(7, 21) = 7, \\qquad n = 1 \\implies \\gcd(6, 19) = 1',
        ],
        note: 'Multiplying $(n + 5)$ by $2$ matches the $2n$ term so subtraction leaves the pure constant $7$. Always test one small $n$ for each divisor ($n = 1$ gives $1$, $n = 2$ gives $7$) to prove BOTH values actually occur!',
        isKeyManipulation: true,
        tag: 'w16-b',
        chips: [{ text: 'Possible values: $\\{1, 7\\}$', tone: 'gold', tag: 'w16-b' }],
      },
      {
        label: '3. Part (c): Five-Second Solvability Check on 15x + 21y = 100',
        math: [
          '\\gcd(15, 21) = 3, \\qquad 3 \\nmid 100 \\implies \\text{NO integer solutions } (x, y) \\in \\mathbb{Z}^2',
        ],
        note: 'Since $3$ divides both $15$ and $21$, every integer combination $15x + 21y = 3(5x + 7y)$ is a multiple of $3$, so it can NEVER equal $100$ (whose digit sum is $1$). By Theorem 1.12, the equation has zero integer solutions.',
        tag: 'w16-c',
        chips: [{ text: '$3 \\nmid 100 \\implies$ No solution', tone: 'green', tag: 'w16-c' }],
      },
    ],
    takeaway:
      'Practice these three reflexes until they feel automatic: shrink pairs with Euclid, cancel $n$ by matching leading coefficients, and always check $\\gcd(a, b) \\mid c$ before solving $ax + by = c$.',
    relations: [
      { kind: 'requires', target: '1/lem-1.9' },
      { kind: 'requires', target: '1/thm-1.10' },
      { kind: 'requires', target: '1/thm-1.12' },
    ],
  },
];
