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
    hint:
      'Translate both check amounts into cents to form one linear Diophantine equation, then compare the ratio of its two coefficients to shrink the search space using $0 \\le c, d \\le 99$.',
    keyIdea:
      'Writing the equation in cents gives $98c - 199d = 68$ with $0 \\le c, d \\le 99$. Notice $199$ is close to $2\\cdot 98$: rewriting $199 = 2\\cdot 98 + 3$ isolates a small parameter $k = c - 2d$ whose range is tiny.',
    steps: [
      {
        label: '1. Writing the condition in cents',
        math: [
          '(100c + d) - 68 = 2(100d + c)',
          '98c - 199d = 68 \\qquad (0 \\le c, d \\le 99)',
        ],
        note: 'Converting both amounts to cents avoids decimals: the original check is $100d + c$ cents, the swapped payout is $100c + d$ cents, and subtracting $68$ leaves $2(100d + c)$, which simplifies to $98c - 199d = 68$.',
        tag: 'smith-eq',
        chips: [{ text: '$98c - 199d = 68$', tone: 'blue', tag: 'smith-eq' }],
      },
      {
        label: '2. Isolating the quotient k = c - 2d',
        math: [
          '199 = 2\\cdot 98 + 3 \\implies 98(c - 2d) = 3d + 68',
          '\\text{Set } k = c - 2d \\in \\mathbb{Z}: \\quad 3d + 68 = 98k',
        ],
        note: 'Rewriting $199 = 2\\cdot 98 + 3$ puts the equation in the form $98(c - 2d) = 3d + 68$. Since $0 \\le d \\le 99$, we have $68 \\le 3d + 68 \\le 365$, so the integer $k = c - 2d$ must lie in $\\{1, 2, 3\\}$.',
        isKeyManipulation: true,
        tag: 'smith-k',
        chips: [{ text: '$98(c-2d) = 3d + 68$', tone: 'gold', tag: 'smith-k' }],
      },
      {
        label: '3. Filtering modulo 3 and checking the solution',
        math: [
          '98k \\equiv 68 \\pmod{3} \\implies 2k \\equiv 2 \\pmod{3} \\implies k \\equiv 1 \\pmod{3}',
          'k \\in \\{1,2,3\\} \\implies k = 1 \\implies 3d = 98 - 68 = 30 \\implies d = 10,\\; c = 2d + 1 = 21',
        ],
        note: 'Reducing $98k = 3d + 68$ modulo $3$ gives $2k \\equiv 2 \\pmod{3}$, so $k \\equiv 1 \\pmod{3}$. Among $\\{1, 2, 3\\}$ only $k = 1$ works, giving $d = 10$ and $c = 21$. Check: \\$21.10 minus \\$0.68 leaves \\$20.42, which is twice \\$10.21.',
        tag: 'smith-ans',
        chips: [{ text: 'Original check: \\$10.21', tone: 'green', tag: 'smith-ans' }],
      },
    ],
    altSolutions: [
      {
        title: 'Alt: Extended Euclidean Algorithm',
        summary: 'Solve $98c - 199d = 68$ directly via Extended Euclid and pin down the unique parameter $t = 23$.',
        steps: [
          {
            label: '1. Extended Euclid for (199, 98)',
            math: ['199 = 2\\cdot 98 + 3, \\quad 98 = 32\\cdot 3 + 2, \\quad 3 = 1\\cdot 2 + 1', '1 = 33\\cdot 199 - 67\\cdot 98'],
            note: 'Running Euclid on $(199, 98)$ gives $1 = 33\\cdot 199 - 67\\cdot 98$, or $98(-67) - 199(-33) = 1$. Multiplying through by $68$ yields the particular solution $c_0 = -67\\cdot 68 = -4556$ and $d_0 = -33\\cdot 68 = -2244$.',
          },
          {
            label: '2. Bounding the parameter t',
            math: [
              '98(-67) - 199(-33) = -6566 + 6567 = 1',
              'c_0 = -67\\cdot 68 = -4556, \\quad d_0 = -33\\cdot 68 = -2244',
              'c = -4556 + 199t,\\quad d = -2244 + 98t',
              '0 \\le -2244 + 98t \\le 99 \\implies \\frac{2244}{98} \\le t \\le \\frac{2343}{98} \\implies t = 23 \\implies (c, d) = (21, 10)',
            ],
            note: 'The bounds $0 \\le d = -2244 + 98t \\le 99$ restrict $t$ to $[2244/98, 2343/98] \\approx [22.90, 23.91]$, leaving $t = 23$. Substituting $t = 23$ yields $c = 21$ and $d = 10$, recovering \\$10.21.',
            isKeyManipulation: true,
          },
        ],
      },
    ],
    takeaway:
      'On a bounded linear Diophantine equation, divide the larger coefficient by the smaller ($199 = 2\\cdot 98 + 3$) before running Extended Euclid; substituting the quotient often reduces the search to a few values.',
    pitfall:
      'Leaving out the check-range bounds $0 \\le c, d \\le 99$ misses what pins down the unique answer: the unbounded equation $98c - 199d = 68$ admits infinitely many positive solutions (the next is $k = 4$, giving $d = 108, c = 220$), and only $k = 1$ keeps both entries below $100$.',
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
    hint:
      'Every common divisor of the whole sequence must already divide its first two terms. Use Lemma 1.9 to eliminate $2002$ between $2002 + 2$ and $2002^2 + 2$, then test what survives across all $k$.',
    keyIdea:
      'When asked for the $\\gcd$ of an infinite sequence, the first two terms already bound every common divisor. Comparing $2002 + 2$ with $2002^2 + 2$ suggests substituting $x = 2002$ into a polynomial remainder identity.',
    steps: [
      {
        label: '1. Bounding d using k = 1 and k = 2',
        math: [
          'd \\mid (2002 + 2) = 2004 \\;\\text{ and }\\; d \\mid (2002^2 + 2)',
          '2002^2 + 2 = (2002 - 2)(2002 + 2) + 6 \\implies d \\mid 6',
        ],
        note: 'Setting $x = 2002$ in the identity $x^2 + 2 = (x - 2)(x + 2) + 6$ expresses $2002^2 + 2$ as a multiple of $2002 + 2$ plus $6$. By Lemma 1.9, any common divisor $d$ of the sequence must divide $6$.',
        isKeyManipulation: true,
        tag: 'hmmt-bound',
        chips: [{ text: '$x^2+2 = (x-2)(x+2)+6 \\Rightarrow d \\mid 6$', tone: 'gold', tag: 'hmmt-bound' }],
      },
      {
        label: '2. Checking that 6 divides every term',
        math: [
          '2002 \\equiv 0 \\pmod{2} \\implies 2002^k + 2 \\equiv 0 \\pmod{2}',
          '2002 \\equiv 1 \\pmod{3} \\implies 2002^k + 2 \\equiv 1^k + 2 = 3 \\equiv 0 \\pmod{3}',
        ],
        note: 'Since $2002$ is even, $2002^k + 2$ is even for all $k \\ge 1$. Since $2002 \\equiv 1 \\pmod{3}$, we also have $2002^k + 2 \\equiv 1^k + 2 \\equiv 0 \\pmod{3}$. Because $\\gcd(2, 3) = 1$, Thm 1.8(c) gives $6 \\mid (2002^k + 2)$ for every $k \\ge 1$.',
        tag: 'hmmt-check',
        chips: [{ text: '$2002 \\equiv 4 \\pmod 6 \\Rightarrow 6 \\mid (2002^k+2)$', tone: 'blue', tag: 'hmmt-check' }],
      },
      {
        label: '3. Concluding d = 6',
        math: ['6 \\mid d \\;\\text{ and }\\; d \\mid 6 \\implies d = 6'],
        note: 'Step 1 shows $d \\mid 6$, and Step 2 shows $6$ is a common divisor of every term in the sequence, so $6 \\mid d$. Because $d > 0$, Thm 1.5(e) forces $d = 6$.',
        tag: 'hmmt-ans',
        chips: [{ text: '$d = 6$', tone: 'green', tag: 'hmmt-ans' }],
      },
    ],
    altSolutions: [
      {
        title: "Alt: Prime-Factor Sieve of the First Term a₁ = 2004",
        summary: "Factor $a_1 = 2004 = 2^2 \\cdot 3 \\cdot 167$ directly and test each prime power against $a_2 = 2002^2 + 2$ using modular arithmetic, bypassing polynomial division.",
        steps: [
          {
            label: "1. Factor a₁ = 2004 into prime powers",
            math: [
              "a_1 = 2002 + 2 = 2004 = 2^2 \\cdot 3 \\cdot 167"
            ],
            note: "Because $d = \\gcd(a_1, a_2, \\dots)$ divides the very first term $a_1 = 2004$, every prime-power divisor of $d$ must divide $2^2$, $3$, or $167$. This restricts the entire infinite sequence to three small moduli.",
            tag: "we-1.21-alt-1",
            chips: [
              {
                text: "$2004 = 2^2 \\cdot 3 \\cdot 167$",
                tone: "blue",
                tag: "we-1.21-alt-1"
              }
            ]
          },
          {
            label: "2. Eliminate 4 and 167 using a₂ = 2002² + 2",
            math: [
              "2002 \\equiv 2 \\pmod{4} \\implies 2002^2 + 2 \\equiv 4 + 2 \\equiv 2 \\not\\equiv 0 \\pmod{4}",
              "2002 = 12 \\cdot 167 - 2 \\equiv -2 \\pmod{167} \\implies 2002^2 + 2 \\equiv (-2)^2 + 2 = 6 \\not\\equiv 0 \\pmod{167}"
            ],
            note: "Testing $a_2 = 2002^2 + 2$ rules out $4$ because $2002^2$ is divisible by $4$ while $2$ is not. Modulo $167$, $2002 \\equiv -2$ gives $a_2 \\equiv 6 \\not\\equiv 0$, so $167 \\nmid d$ as well, leaving $d \\mid 6$.",
            isKeyManipulation: true,
            tag: "we-1.21-alt-2",
            chips: [
              {
                text: "$4 \\nmid a_2,\\; 167 \\nmid a_2$",
                tone: "red",
                tag: "we-1.21-alt-2"
              }
            ]
          },
          {
            label: "3. Verify 2 and 3 divide every term aₖ",
            math: [
              "2002^k + 2 \\equiv 0^k + 2 \\equiv 0 \\pmod{2}, \\qquad 2002^k + 2 \\equiv 1^k + 2 \\equiv 0 \\pmod{3} \\quad (k \\ge 1)"
            ],
            note: "Since $2002$ is even and congruent to $1 \\pmod{3}$, every term $2002^k + 2$ is divisible by both $2$ and $3$, hence by $6$. Combining $6 \\mid d$ with $d \\mid 6$ proves $d = 6$.",
            tag: "we-1.21-alt-3",
            chips: [
              {
                text: "$d = 6$",
                tone: "green",
                tag: "we-1.21-alt-3"
              }
            ]
          }
        ]
      }
    ],
    takeaway:
      'To find the $\\gcd$ of an infinite sequence $\\{a_k\\}$, eliminate the base between $a_1$ and $a_2$ to obtain a small constant divisor $D$, then check whether $D$ divides every term.',
    pitfall:
      'Showing $d \\mid 6$ from the first two terms gives only an upper bound, not the exact $\\gcd$: for $\\{3^k + 2\\}$, the same identity $x^2 + 2 = (x - 2)(x + 2) + 6$ gives $d \\mid 6$, yet $3^1 + 2 = 5$ is coprime to $6$ so the true $\\gcd$ is $1$. You must verify that $6$ divides every term.',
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
    hint:
      'Since every term has a clean degree in $(a, b)$, write $a = du$ and $b = dv$ with $d = \\gcd(a, b)$. Cancel $d^2$ from both sides and check whether $u^2 + uv + v^2$ can share a factor with $uv(u + v)$.',
    keyIdea:
      'The divisibility $(a^2 + ab + b^2) \\mid ab(a + b)$ is homogeneous of degree $2$ on the left and degree $3$ on the right. Pulling out $d = \\gcd(a, b)$ cancels $d^2$ and leaves a single factor of $d$ on the right, which should yield a lower bound on $d$.',
    steps: [
      {
        label: '1. Factoring out d = gcd(a, b)',
        math: [
          'd = \\gcd(a,b), \\quad a = du,\\; b = dv \\quad (\\gcd(u,v) = 1,\\; u \\neq v)',
          'd^2(u^2 + uv + v^2) \\mid d^3 uv(u + v) \\iff (u^2 + uv + v^2) \\mid d\\, uv(u + v)',
        ],
        note: 'Write $a = du$ and $b = dv$ with $\\gcd(u, v) = 1$; since $a \\neq b$, we have $u \\neq v$. Canceling $d^2$ from both sides of the divisibility leaves $(u^2 + uv + v^2) \\mid d\\, uv(u + v)$, exposing a single copy of $d$.',
        tag: 'rus-param',
        chips: [{ text: '$(u^2+uv+v^2) \\mid d\\,uv(u+v)$', tone: 'blue', tag: 'rus-param' }],
      },
      {
        label: '2. Proving u² + uv + v² is coprime to uv(u + v)',
        math: [
          '\\gcd(u^2+uv+v^2,\\; u) = \\gcd(v^2, u) = 1, \\qquad \\gcd(u^2+uv+v^2,\\; v) = \\gcd(u^2, v) = 1',
          'u^2 + uv + v^2 = (u+v)^2 - uv \\implies \\gcd(u^2+uv+v^2,\\; u+v) = \\gcd(uv, u+v) = 1',
          '\\therefore\\; \\gcd\\big(u^2+uv+v^2,\\; uv(u+v)\\big) = 1',
        ],
        note: 'Modulo $u$, we have $u^2 + uv + v^2 \\equiv v^2$, which is coprime to $u$, and symmetrically it is coprime to $v$. Writing $u^2 + uv + v^2 = (u + v)^2 - uv$ also shows coprimality with $u + v$ by Lem 1.16c.\n\nCombining these three relations via Lem 1.16a and applying Euclid’s Lemma (Thm 1.8d) yields $(u^2 + uv + v^2) \\mid d$.',
        isKeyManipulation: true,
        tag: 'rus-cop',
        chips: [{ text: '$(u^2+uv+v^2) \\mid d$', tone: 'gold', tag: 'rus-cop' }],
      },
      {
        label: '3. Applying the size bound to finish',
        math: [
          '(u^2 + uv + v^2) \\mid d \\implies d \\ge u^2 + uv + v^2 > uv',
          '|a - b|^3 = d^3 |u - v|^3 \\ge d^3 \\cdot 1 = d^2 \\cdot d > d^2 uv = ab',
          '\\therefore\\; |a - b| > \\sqrt[3]{ab}',
        ],
        note: 'Since $d > 0$ and $(u^2 + uv + v^2) \\mid d$, we obtain $d \\ge u^2 + uv + v^2 > uv$. Because $u \\neq v$ implies $|u - v| \\ge 1$, it follows that $|a - b|^3 = d^3|u - v|^3 \\ge d^3 = d^2\\cdot d > d^2 uv = ab$, and taking cube roots gives $|a - b| > \\sqrt[3]{ab}$.',
        isKeyManipulation: true,
        tag: 'rus-ineq',
        chips: [{ text: '$|a-b|^3 \\ge d^3 > d^2 uv = ab$', tone: 'green', tag: 'rus-ineq' }],
      },
    ],
    takeaway:
      'Whenever a homogeneous divisibility $P(a, b) \\mid Q(a, b)$ satisfies $\\deg Q = \\deg P + 1$, setting $a = du, b = dv$ with $\\gcd(u, v) = 1$ isolates one copy of $d$; if $P(u, v)$ is coprime to $Q(u, v)$, then $P(u, v) \\mid d$ gives a strong lower bound on $d$.',
    pitfall:
      'Do not overlook the distinctness hypothesis $a \\neq b$: when $a = b = 3$, the divisibility $27 \\mid 54$ holds, yet $|a - b| = 0 < \\sqrt[3]{9}$ because $|u - v| = 0$ breaks the final estimate $|a - b|^3 = d^3|u - v|^3 \\ge d^3$.',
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
    hint:
      'Introduce $d = \\gcd(m, n)$ and set $m = du, n = dv$ with $\\gcd(u, v) = 1$. Once you divide the entire equation by $d$, look for a simple two-factor grouping in $u$ and $v$.',
    keyIdea:
      'The appearance of both $\\gcd(m, n)$ and $\\operatorname{lcm}(m, n)$ points directly to $\\operatorname{lcm}(m, n) = mn/d$ (or $m = du, n = dv$). Clearing $d$ produces a bilinear expression $mn - dm - dn + d^2 = 0$ that factors immediately.',
    steps: [
      {
        label: '1. Replacing lcm(m, n) by mn / d',
        math: [
          'd = \\gcd(m, n) \\implies \\frac{mn}{d} + d = m + n',
          'mn + d^2 = dm + dn',
        ],
        note: 'Set $d = \\gcd(m, n)$. By Thm 1.11(b), $\\operatorname{lcm}(m, n) = mn/d$, so the equation becomes $mn/d + d = m + n$. Multiplying both sides by $d > 0$ clears the denominator and yields $mn + d^2 = dm + dn$.',
        tag: 'rus95-eq',
        chips: [{ text: '$mn + d^2 = d(m+n)$', tone: 'blue', tag: 'rus95-eq' }],
      },
      {
        label: '2. Factoring the quadratic relation',
        math: ['mn - dm - dn + d^2 = 0 \\iff (m - d)(n - d) = 0'],
        note: 'Moving all terms to the left gives $mn - dm - dn + d^2 = 0$, which factors cleanly as $(m - d)(n - d) = 0$. Hence at least one of $m$ or $n$ must equal their greatest common divisor $d$.',
        isKeyManipulation: true,
        tag: 'rus95-fac',
        chips: [{ text: '$(m - d)(n - d) = 0$', tone: 'gold', tag: 'rus95-fac' }],
      },
      {
        label: '3. Reading off all solutions',
        math: ['m = d \\;\\lor\\; n = d \\iff m \\mid n \\;\\lor\\; n \\mid m'],
        note: 'Since $d = \\gcd(m, n)$, we have $m = d$ if and only if $m \\mid n$, and $n = d$ if and only if $n \\mid m$. Conversely, if $m \\mid n$, then $\\operatorname{lcm}(m, n) = n$ and $\\gcd(m, n) = m$, which satisfies $n + m = m + n$.',
        tag: 'rus95-ans',
        chips: [{ text: '$m \\mid n$ or $n \\mid m$', tone: 'green', tag: 'rus95-ans' }],
      },
    ],
    altSolutions: [
      {
        title: 'Alt: Coprime parametrization (u, v)',
        summary: 'Write $m = du, n = dv$ with $\\gcd(u, v) = 1$ so that $d$ cancels across the equation.',
        steps: [
          {
            label: '1. Dividing through by d',
            math: ['duv + d = du + dv \\xrightarrow{\\div d} uv + 1 = u + v'],
            note: 'Substituting $m = du, n = dv$ with $\\gcd(u, v) = 1$ gives $\\operatorname{lcm}(m, n) = duv$, so the equation reads $duv + d = du + dv$. Dividing both sides by $d > 0$ leaves $uv + 1 = u + v$.',
          },
          {
            label: '2. Factoring (u - 1)(v - 1) = 0',
            math: ['(u - 1)(v - 1) = 0 \\implies u = 1 \\text{ or } v = 1 \\implies m \\mid n \\text{ or } n \\mid m'],
            note: 'Rearranging gives $uv - u - v + 1 = (u - 1)(v - 1) = 0$. Therefore $u = 1$ (so $m = d \\mid n$) or $v = 1$ (so $n = d \\mid m$), recovering the exact solution set.',
            isKeyManipulation: true,
          },
        ],
      },
    ],
    takeaway:
      'Equations combining $\\gcd(m, n)$ and $\\operatorname{lcm}(m, n)$ almost always simplify under $m = du, n = dv$ ($\\gcd(u, v) = 1$), since both $\\gcd = d$ and $\\operatorname{lcm} = duv$ become monomials (revisited via prime exponents and SFFT in WE 2.19).',
    pitfall:
      'Writing $mn$ in place of $\\operatorname{lcm}(m, n)$ drops the divisor $d = \\gcd(m, n)$ and throws away every solution with $m \\mid n$ or $n \\mid m$ (such as $(4, 12)$, where $d = 4 > 1$). In any "find all" problem, check the converse as well.',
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
    hint:
      'Pass from sums to differences by observing that $a^m + b^m$ divides $a^{2m} - b^{2m}$, then apply Lemma 1.17 (or Bézout on $mx - ny = 1$) to bound any common divisor modulo $d$.',
    keyIdea:
      'Because $\\gcd(m, n) = 1$, Bézout provides positive integers $x, y$ with $mx - ny = 1$. Raising $5^m \\equiv -7^m \\pmod{d}$ and $5^n \\equiv -7^n \\pmod{d}$ to the $x$-th and $y$-th powers cancels the exponents and reduces $d$ to a divisor of a small constant.',
    steps: [
      {
        label: '1. Relating the exponents via Bézout',
        math: [
          '\\gcd(m,n)=1 \\implies \\exists\\, x, y \\in \\mathbb{Z}_{>0}\\text{ with } mx - ny = 1',
          '5^m \\equiv -7^m \\pmod{d}, \\quad 5^n \\equiv -7^n \\pmod{d}',
          '5^{mx} \\equiv (-1)^x 7^{mx}, \\quad 5^{ny} \\equiv (-1)^y 7^{ny} \\pmod{d}',
        ],
        note: 'Since $\\gcd(m, n) = 1$, Bézout (Thm 1.7a) and the parametric shift $(x_0 + nt, y_0 + mt)$ of Thm 1.12 yield positive integers $x, y$ with $mx - ny = 1$. Notice also that $\\gcd(5, 7) = 1$ implies $\\gcd(5^m + 7^m, 5) = \\gcd(5^m + 7^m, 7) = 1$, so $\\gcd(d, 5) = \\gcd(d, 7) = 1$.',
        isKeyManipulation: true,
        tag: 'pow57-bez',
        chips: [{ text: '$mx - ny = 1$', tone: 'blue', tag: 'pow57-bez' }],
      },
      {
        label: '2. Canceling the exponents to bound d | 12',
        math: [
          '5 \\cdot 5^{ny} = 5^{mx} \\equiv (-1)^x 7^{mx} = (-1)^x 7 \\cdot 7^{ny} \\equiv (-1)^{x-y} 7 \\cdot 5^{ny} \\pmod{d}',
          '\\gcd(d, 5) = 1 \\implies d \\mid (5 - (-1)^{x-y} 7) \\in \\{-2, 12\\}',
          '\\text{Thus } d \\mid 2 \\text{ (if } x \\equiv y \\pmod{2}\\text{) or } d \\mid 12 \\text{ (if } x \\not\\equiv y \\pmod{2}\\text{); in all cases } d \\mid 12',
        ],
        note: 'Comparing $5^{mx} = 5\\cdot 5^{ny}$ with $(-1)^x 7^{mx} = (-1)^x 7\\cdot 7^{ny} \\equiv (-1)^{x-y} 7\\cdot 5^{ny} \\pmod{d}$ gives $5\\cdot 5^{ny} \\equiv (-1)^{x-y} 7\\cdot 5^{ny} \\pmod{d}$.\n\nBecause $\\gcd(d, 5) = 1$, Lem 1.16a and Thm 1.8d allow us to cancel $5^{ny}$, leaving $d \\mid (5 - (-1)^{x-y} 7) \\in \\{-2, 12\\}$. In either case, $d \\mid 12$.',
        isKeyManipulation: true,
        tag: 'pow57-div',
        chips: [{ text: '$d \\mid 12$ or $d \\mid 2$', tone: 'gold', tag: 'pow57-div' }],
      },
      {
        label: '3. Classifying d by the parity of m and n',
        math: [
          '5^k + 7^k \\equiv 1^k + (-1)^k = \\begin{cases} 0 & (k\\text{ odd}) \\\\ 2 & (k\\text{ even}) \\end{cases} \\pmod{4}',
          '5^k + 7^k \\equiv (-1)^k + 1^k = \\begin{cases} 0 & (k\\text{ odd}) \\\\ 2 & (k\\text{ even}) \\end{cases} \\pmod{3}',
          '\\therefore\\; d = \\begin{cases} 12 & \\text{if } m, n \\text{ are both odd} \\\\ 2 & \\text{if one of } m, n \\text{ is even} \\end{cases}',
        ],
        note: 'Since $\\gcd(m, n) = 1$, $m$ and $n$ cannot both be even, and $5^k + 7^k$ is always even so $2 \\mid d$. Checking modulo $4$ and modulo $3$ shows that both $4$ and $3$ divide $5^k + 7^k$ if and only if $k$ is odd.\n\nWhen $m$ and $n$ are both odd, Thm 1.8c gives $12 \\mid d$ and hence $d = 12$. When one of them is even, neither $4$ nor $3$ divides $d$, so $2 \\mid d \\mid 12$ forces $d = 2$.',
        tag: 'pow57-ans',
        chips: [{ text: '$d = 12$ (both odd), $d = 2$ (one even)', tone: 'green', tag: 'pow57-ans' }],
      },
    ],
    altSolutions: [
      {
        title: 'Alt: Squaring to a difference of powers via Lem 1.17',
        summary: 'Multiply each sum by its conjugate $7^m - 5^m$ to obtain $7^{2m} - 5^{2m}$ and apply Lemma 1.17.',
        steps: [
          {
            label: '1. Passing from sums to differences',
            math: [
              'd \\mid (7^m + 5^m) \\mid (7^{2m} - 5^{2m}) \\;\\text{ and }\\; d \\mid (7^n + 5^n) \\mid (7^{2n} - 5^{2n})',
              'd \\mid \\gcd(7^{2m} - 5^{2m},\\; 7^{2n} - 5^{2n}) \\stackrel{\\text{Lem 1.17}}{=} 7^{\\gcd(2m,2n)} - 5^{\\gcd(2m,2n)} = 7^2 - 5^2 = 24',
            ],
            note: 'Since $d$ divides both $7^m + 5^m$ and $7^n + 5^n$, it divides $(7^m + 5^m)(7^m - 5^m) = 7^{2m} - 5^{2m}$ and $7^{2n} - 5^{2n}$. By Lemma 1.17 with $\\gcd(2m, 2n) = 2$, this gives $d \\mid (7^2 - 5^2) = 24$.',
            isKeyManipulation: true,
          },
          {
            label: '2. Ruling out 8 and finishing modulo 4 and 3',
            math: [
              '5^k + 7^k \\equiv 5^k + (-1)^k \\equiv 2 \\text{ or } 4 \\pmod{8} \\implies 8 \\nmid (5^k + 7^k) \\implies d \\mid 12',
              '2 \\mid d; \\qquad \\text{both odd } \\Rightarrow 4, 3 \\mid d \\Rightarrow d = 12; \\qquad \\text{one even } \\Rightarrow 4, 3 \\nmid d \\Rightarrow d = 2',
            ],
            note: 'Modulo $8$, $5^k + 7^k \\equiv 5 - 1 = 4$ for odd $k$ and $1 + 1 = 2$ for even $k$, so $8 \\nmid d$ and hence $d \\mid 12$. Since $2 \\mid d$, checking modulo $4$ and $3$ as in Step 3 gives $d = 12$ when $m, n$ are both odd and $d = 2$ when one is even.',
          },
        ],
      },
    ],
    takeaway:
      'Multiplying $a^m + b^m$ by $a^m - b^m$ passes to $a^{2m} - b^{2m}$, where Lemma 1.17 immediately gives a constant bound on the $\\gcd$.',
    pitfall:
      'Two checks are mandatory here: justify $\\gcd(d, 5) = 1$ before canceling $5^{ny}$ modulo $d$, and do not stop at $d \\mid 12$ without classifying parity, since $(m, n) = (1, 2)$ gives $\\gcd(12, 74) = 2$ rather than $12$.',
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
      'Let $a, m, n$ be positive integers, $g = \\gcd(m, n)$, $u = m/g$, and $v = n/g$. Prove that $\\gcd(a^m + 1,\\; a^n + 1) = a^g + 1$ if $u$ and $v$ are both odd; otherwise (when one of $u, v$ is even) it equals $1$ if $a$ is even and $2$ if $a$ is odd.',
    hint:
      'Factor out $g = \\gcd(m, n)$ by setting $A = a^g$, $u = m/g$, and $v = n/g$. Embed $A^u + 1$ and $A^v + 1$ into $A^{2u} - 1$ and $A^{2v} - 1$ to pin down $A^2 \\pmod{d}$, then check parities of $u$ and $v$.',
    keyIdea:
      'After absorbing $g = \\gcd(m, n)$ into $A = a^g$, the reduced exponents $u = m/g$ and $v = n/g$ are coprime. As in WE 1.24, passing to $A^{2u} - 1$ and $A^{2v} - 1$ lets Lemma 1.17 force $A^2 \\equiv 1 \\pmod{d}$, after which $A^u \\equiv -1 \\pmod{d}$ splits cleanly according to the parity of $u$.',
    steps: [
      {
        label: '1. Handling a = 1 and setting A = a^g',
        math: [
          'a = 1 \\implies d = \\gcd(1^m + 1,\\; 1^n + 1) = \\gcd(2, 2) = 2 \\; (\\text{matches both } 1^g + 1 \\text{ and } 2)',
          'a \\ge 2:\\; A = a^g \\ge 2, \\quad u = \\frac{m}{g},\\; v = \\frac{n}{g} \\quad (\\gcd(u, v) = 1), \\quad d = \\gcd(A^u + 1,\\; A^v + 1)',
        ],
        note: 'If $a = 1$, then $d = \\gcd(2, 2) = 2$, which agrees with both $1^g + 1$ and the odd-$a$ branch. For $a \\ge 2$, set $A = a^g \\ge 2$, $u = m/g$, and $v = n/g$; then $\\gcd(u, v) = 1$, so $u$ and $v$ cannot both be even.',
        tag: 'plus-norm',
        chips: [{ text: '$A = a^g \\ge 2,\\; \\gcd(u,v) = 1$', tone: 'blue', tag: 'plus-norm' }],
      },
      {
        label: '2. Lifting to A² ≡ 1 (mod d)',
        math: [
          'd \\mid (A^{2u} - 1) \\;\\land\\; d \\mid (A^{2v} - 1) \\implies d \\mid \\gcd(A^{2u} - 1,\\; A^{2v} - 1) = A^2 - 1',
          'A^2 \\equiv 1 \\pmod{d}',
        ],
        note: 'Since $d$ divides $A^u + 1$ and $A^v + 1$, it divides $(A^u + 1)(A^u - 1) = A^{2u} - 1$ and similarly $A^{2v} - 1$. Because $A \\ge 2$ and $\\gcd(2u, 2v) = 2$, Lemma 1.17 yields $d \\mid (A^2 - 1)$, so $A^2 \\equiv 1 \\pmod{d}$.',
        isKeyManipulation: true,
        tag: 'plus-lift',
        chips: [{ text: '$A^2 \\equiv 1 \\pmod{d}$', tone: 'gold', tag: 'plus-lift' }],
      },
      {
        label: '3. Case 1: u and v both odd',
        math: [
          'u = 2r + 1 \\implies A^u = (A^2)^r A \\equiv 1^r A = A \\pmod{d}',
          'd \\mid (A^u + 1) \\implies A^u \\equiv -1 \\pmod{d} \\implies A \\equiv -1 \\pmod{d} \\implies d \\mid (A + 1)',
          '\\text{Conversely, } A \\equiv -1 \\pmod{A+1} \\implies A^u + 1 \\equiv (-1)^u + 1 = 0 \\pmod{A+1} \\implies (A + 1) \\mid d',
          '\\therefore\\; d \\mid (A + 1) \\;\\land\\; (A + 1) \\mid d \\implies d = A + 1 = a^g + 1',
        ],
        note: 'Write $u = 2r + 1$. From $A^2 \\equiv 1 \\pmod{d}$ we get $A^u = (A^2)^r A \\equiv A \\pmod{d}$, and combining with $A^u \\equiv -1 \\pmod{d}$ gives $d \\mid (A + 1)$. Conversely, since both $u$ and $v$ are odd, $A + 1$ divides both $A^u + 1$ and $A^v + 1$, so $d = A + 1 = a^g + 1$.',
        isKeyManipulation: true,
        tag: 'plus-case1',
        chips: [
          { text: '$A^{2r+1} \\equiv A \\equiv -1 \\pmod{d}$', tone: 'green', tag: 'plus-case1' },
          { text: '$v_2(m)=v_2(n) \\Rightarrow a^g+1$', tone: 'blue', tag: 'plus-case1' },
        ],
      },
      {
        label: '4. Case 2: one of u, v even',
        math: [
          '\\text{WLOG } u \\text{ even, } v \\text{ odd: } \\; A^u = (A^2)^{u/2} \\equiv 1 \\pmod{d}',
          '0 \\equiv A^u + 1 \\equiv 1 + 1 = 2 \\pmod{d} \\implies d \\mid 2',
          '\\therefore\\; d = \\begin{cases} a^g + 1 & (v_2(m) = v_2(n)) \\\\ 1 & (v_2(m) \\neq v_2(n),\\; a \\text{ even}) \\\\ 2 & (v_2(m) \\neq v_2(n),\\; a \\text{ odd}) \\end{cases}',
        ],
        note: 'Without loss of generality let $u$ be even. Then $A^2 \\equiv 1 \\pmod{d}$ gives $A^u = (A^2)^{u/2} \\equiv 1 \\pmod{d}$, so $0 \\equiv A^u + 1 \\equiv 2 \\pmod{d}$ and hence $d \\mid 2$. Because $A = a^g$ shares the parity of $a$, both $A^u + 1$ and $A^v + 1$ are odd when $a$ is even (forcing $d = 1$) and even when $a$ is odd (forcing $d = 2$).',
        isKeyManipulation: true,
        tag: 'plus-cases',
        chips: [
          { text: '$d \\mid 2$', tone: 'gold', tag: 'plus-cases' },
          { text: '$v_2(m)\\neq v_2(n) \\Rightarrow \\gcd(2, a+1)$', tone: 'violet', tag: 'plus-cases' },
        ],
      },
    ],
    altSolutions: [
      {
        title: "Alt: Direct Bézout Exponent Cancellation (Without Squaring to A² − 1)",
        summary: "After setting $A = a^g$ with coprime reduced exponents $u, v$, choose positive $x, y$ satisfying $ux - vy = 1$ and raise $A^u \\equiv -1$ and $A^v \\equiv -1$ directly.",
        steps: [
          {
            label: "1. Form a positive Bézout equation ux − vy = 1",
            math: [
              "g = \\gcd(m, n),\\; u = \\frac{m}{g},\\; v = \\frac{n}{g} \\implies \\exists\\, x, y \\in \\mathbb{Z}_{>0}:\\; ux - vy = 1"
            ],
            note: "Let $d = \\gcd(A^u + 1, A^v + 1)$ where $A = a^g$. Because $\\gcd(u, v) = 1$, Theorem 1.7 supplies positive integers $x, y$ with $ux - vy = 1$, letting us cancel exponents directly modulo $d$.",
            tag: "we-1.25-alt-1",
            chips: [
              {
                text: "$ux - vy = 1$",
                tone: "blue",
                tag: "we-1.25-alt-1"
              }
            ]
          },
          {
            label: "2. Raise A^u ≡ −1 and A^v ≡ −1 directly modulo d",
            math: [
              "(-1)^x \\equiv (A^u)^x = A^{ux} = A^{vy + 1} = (A^v)^y \\cdot A \\equiv (-1)^y A \\pmod{d}",
              "A \\equiv (-1)^{x - y} \\pmod{d}"
            ],
            note: "Substituting $A^u \\equiv -1$ and $A^v \\equiv -1 \\pmod{d}$ turns $A^{ux} = A^{vy} \\cdot A$ into $A \\equiv (-1)^{x-y} \\pmod{d}$. Thus $A$ is congruent directly to either $+1$ or $-1$ modulo $d$, depending on the parity of $x - y$.",
            isKeyManipulation: true,
            tag: "we-1.25-alt-2",
            chips: [
              {
                text: "$A \\equiv (-1)^{x-y} \\pmod{d}$",
                tone: "gold",
                tag: "we-1.25-alt-2"
              }
            ]
          },
          {
            label: "3. Read off both parity cases directly from ux − vy = 1",
            math: [
              "u, v \\text{ odd} \\implies x - y \\text{ odd} \\implies A \\equiv -1 \\pmod{d} \\implies d = A + 1 = a^g + 1",
              "u \\text{ even, } v \\text{ odd} \\implies (-1)^u = +1 \\implies d \\mid (1 + 1) = 2 \\implies d = \\gcd(2, a + 1)"
            ],
            note: "If $u$ and $v$ are both odd, reducing $ux - vy = 1$ modulo $2$ gives $x - y \\equiv 1 \\pmod{2}$, forcing $d \\mid (A + 1)$, which also divides both $A^u + 1$ and $A^v + 1$. If one of $u, v$ (say $u$) is even, then $A \\equiv \\pm 1$ forces $A^u \\equiv +1$, so $0 \\equiv A^u + 1 \\equiv 2 \\pmod{d}$, pinning $d = \\gcd(2, a + 1)$.",
            tag: "we-1.25-alt-3",
            chips: [
              {
                text: "Parity decides $d$",
                tone: "green",
                tag: "we-1.25-alt-3"
              }
            ]
          }
        ]
      }
    ],
    takeaway:
      'Once $A^2 \\equiv 1 \\pmod{d}$ is obtained via Lemma 1.17, parity decides everything: $v_2(m) = v_2(n)$ (both $u, v$ odd) yields $d = a^g + 1$, whereas $v_2(m) \\neq v_2(n)$ yields $d = \\gcd(2, a + 1)$.',
    pitfall:
      'Do not assume $\\gcd(a^m + 1, a^n + 1) = a^{\\gcd(m, n)} + 1$ by analogy with $a^m - 1$: that formula holds only when $m/g$ and $n/g$ are both odd (i.e., $v_2(m) = v_2(n)$); for $a = 2, m = 2, n = 1$, $\\gcd(5, 3) = 1 \\neq 2^1 + 1$.',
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
    hint:
      'Rewrite $z > 0$ as the inequality $ax + by < ab$ on positive integer pairs $(x, y)$, and pair each lattice point inside $(0, b) \\times (0, a)$ with its reflection across the center of the rectangle.',
    keyIdea:
      'Since $z = ab - ax - by$ is uniquely determined by $(x, y)$, the problem asks to count lattice points $(x, y) \\in \\mathbb{Z}_{>0}^2$ strictly below the diagonal $ax + by = ab$. Placing these points inside the $(b - 1) \\times (a - 1)$ rectangle invites a half-turn symmetry $(x, y) \\leftrightarrow (b - x, a - y)$.',
    steps: [
      {
        label: '1. Reducing triples to pairs (x, y)',
        math: [
          'z = ab - ax - by > 0 \\iff ax + by < ab \\quad (x, y \\in \\mathbb{Z}_{>0})',
        ],
        note: 'For any positive integers $x$ and $y$, the equation $ax + by + z = ab$ determines $z = ab - ax - by$ uniquely. Requiring $z > 0$ is therefore equivalent to the strict inequality $ax + by < ab$.',
        tag: 'pairs',
        chips: [{ text: '$z = ab - ax - by > 0$', tone: 'blue', tag: 'pairs' }],
      },
      {
        label: '2. Bounding (x, y) inside an open rectangle',
        math: [
          'ax + by < ab \\; (x, y \\ge 1) \\implies ax < ab - b < ab \\implies x \\le b - 1 \\quad (\\text{similarly } y \\le a - 1)',
          'R := \\{(x, y) \\in \\mathbb{Z}^2 : 1 \\le x \\le b - 1,\\; 1 \\le y \\le a - 1\\}, \\qquad |R| = (a - 1)(b - 1)',
        ],
        note: 'Since $y \\ge 1$, the inequality $ax + by < ab$ implies $ax < ab - b < ab$, forcing $x \\le b - 1$, and symmetrically $y \\le a - 1$.\n\nAll candidate pairs therefore lie in the $(b - 1) \\times (a - 1)$ lattice rectangle $R$, which is empty when $a = 1$ or $b = 1$ and gives $0$ triples. We need the points strictly below the diagonal from $(0, a)$ to $(b, 0)$.',
        tag: 'rect',
        chips: [{ text: '$|R| = (a-1)(b-1)$', tone: 'blue', tag: 'rect' }],
      },
      {
        label: '3. Pairing off-diagonal points by 180° reflection',
        math: [
          '(x, y) \\longleftrightarrow (b - x,\\; a - y) \\in R',
          'ax + by = S \\implies a(b - x) + b(a - y) = 2ab - S',
          '\\#\\{\\text{below}\\} = \\frac{\\text{total points} - \\text{points on the line}}{2}',
        ],
        note: 'The map $(x, y) \\mapsto (b - x, a - y)$ is an involution on $R$. If $ax + by = S$, then $a(b - x) + b(a - y) = 2ab - S$, so $S < ab$ if and only if $2ab - S > ab$. Hence points strictly below the diagonal pair bijectively with points strictly above it.',
        isKeyManipulation: true,
        tag: 'pair',
        chips: [{ text: '$a(b-x)+b(a-y)=2ab-S$', tone: 'violet', tag: 'pair' }],
      },
      {
        label: '4. Counting diagonal points and evaluating the formula',
        math: [
          'd = \\gcd(a, b), \\quad a = du,\\; b = dv \\quad (\\gcd(u, v) = 1)',
          'ax = b(a - y) \\implies ux = v(a - y) \\implies v \\mid x',
          'x = kv,\\; y = (d - k)u \\;\;(1 \\le k \\le d - 1) \\implies d - 1 \\text{ points on line}',
          '\\text{Answer} = \\frac{(a - 1)(b - 1) - (\\gcd(a, b) - 1)}{2}',
        ],
        note: 'Write $d = \\gcd(a, b)$ with $a = du$, $b = dv$, and $\\gcd(u, v) = 1$. The diagonal equation $ax + by = ab$ becomes $ux = v(a - y)$, forcing $v \\mid x$ by Thm 1.8d. Since $1 \\le x \\le dv - 1$, the $d - 1$ diagonal points are $(kv, (d - k)u)$ for $1 \\le k \\le d - 1$.\n\nHalving the remaining off-diagonal points gives $\\frac{1}{2}((a - 1)(b - 1) - (d - 1))$ triples, which also vanishes when $a = 1$ or $b = 1$. For $a = 4, b = 6$, this yields $(15 - 1)/2 = 7$.',
        isKeyManipulation: true,
        tag: 'ans',
        chips: [
          { text: 'On line $= d - 1$', tone: 'gold', tag: 'diag' },
          { text: '$\\frac{(a-1)(b-1)-(\\gcd(a,b)-1)}{2}$', tone: 'green', tag: 'ans' },
        ],
      },
    ],
    altSolutions: [
      {
        title: "Alt: Vertical Column Slicing & Floor Reflection Pairing",
        summary: "Count interior points column by column for $1 \\le x \\le b - 1$ using $\\lceil a - ax/b \\rceil - 1$, then pair column $x$ with column $b - x$ instead of rotating the full rectangle.",
        steps: [
          {
            label: "1. Count valid y in each column x ∈ {1, …, b − 1}",
            math: [
              "0 < y < a - \\frac{a}{b}x \\implies N_x = \\begin{cases} a - \\frac{ax}{b} - 1 & \\text{if } b \\mid ax, \\\\ \\left\\lfloor a - \\frac{ax}{b} \\right\\rfloor & \\text{if } b \\nmid ax \\end{cases}"
            ],
            note: "For each fixed $x \\in \\{1, \\dots, b - 1\\}$, the positive integers $y$ strictly below $a - \\frac{ax}{b}$ count to $a - \\frac{ax}{b} - 1$ when $\\frac{ax}{b}$ is an integer (hitting the diagonal) and $\\lfloor a - \\frac{ax}{b} \\rfloor$ otherwise.",
            tag: "we-1.26-alt-1",
            chips: [
              {
                text: "Slice over $1 \\le x \\le b - 1$",
                tone: "blue",
                tag: "we-1.26-alt-1"
              }
            ]
          },
          {
            label: "2. Pair column x with its mirror column b − x",
            math: [
              "b \\mid ax \\implies N_x + N_{b-x} = \\left(a - \\frac{ax}{b} - 1\\right) + \\left(\\frac{ax}{b} - 1\\right) = a - 2",
              "b \\nmid ax \\implies N_x + N_{b-x} = \\left\\lfloor a - \\frac{ax}{b} \\right\\rfloor + \\left\\lfloor \\frac{ax}{b} \\right\\rfloor = a - 1"
            ],
            note: "Summing $N_x + N_{b-x}$ exploits the reflection law $\\lfloor u \\rfloor + \\lfloor -u \\rfloor = -1$ for non-integers $u$. Every non-diagonal column pair contributes $a - 1$, while every diagonal column pair drops by $1$ to $a - 2$.",
            isKeyManipulation: true,
            tag: "we-1.26-alt-2",
            chips: [
              {
                text: "Diagonal drops pair sum by $1$",
                tone: "gold",
                tag: "we-1.26-alt-2"
              }
            ]
          },
          {
            label: "3. Sum over all b − 1 columns and divide by 2",
            math: [
              "2T = \\sum_{x=1}^{b-1} (N_x + N_{b-x}) = (b - 1)(a - 1) - (d - 1) \\implies T = \\frac{(a - 1)(b - 1) - d + 1}{2}"
            ],
            note: "The condition $b \\mid ax$ with $1 \\le x \\le b - 1$ holds precisely when $(b/d) \\mid x$, giving $d - 1$ diagonal columns where $d = \\gcd(a, b)$. Summing and dividing by $2$ recovers the exact count.",
            tag: "we-1.26-alt-3",
            chips: [
              {
                text: "$T = \\frac{(a-1)(b-1) - d + 1}{2}$",
                tone: "green",
                tag: "we-1.26-alt-3"
              }
            ]
          }
        ]
      }
    ],
    takeaway:
      'Counting lattice points below $ax + by = ab$ reduces via the involution $(x, y) \\leftrightarrow (b - x, a - y)$ to subtracting the $\\gcd(a, b) - 1$ interior diagonal points from $(a - 1)(b - 1)$ and halving.',
    pitfall:
      'Do not assume the open diagonal $ax + by = ab$ misses all lattice points: that holds only when $\\gcd(a, b) = 1$. For $(a, b) = (4, 6)$, the point $(3, 2)$ sits on the diagonal, and omitting the $-(\\gcd(a, b) - 1)$ correction yields the non-integer $15/2$ instead of $7$.',
    relations: [{ kind: 'requires', target: '1/thm-1.12' }],
  },

  // ---------- 6 LEVEL 1 FOUNDATION DRILLS (L1.1 – L1.6) ----------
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
    hint:
      'Start with the usual quotient and remainder $(q_0, r_0)$ from Theorem 1.3 with $0 \\le r_0 < |b|$. Ask how to adjust $q_0$ by $\\pm 1$ whenever $r_0$ lies in the upper half $(|b|/2, |b|)$.',
    keyIdea:
      'The standard Division Algorithm already places $r_0$ in $[0, |b|)$. When $r_0$ exceeds $|b|/2$, subtracting $|b|$ shifts the remainder into $(-|b|/2, 0)$ while a matching shift of $q_0$ by $\\pm 1$ preserves $bq + r = a$.',
    steps: [
      {
        label: '1. Existence by shifting the standard remainder',
        math: [
          'a = bq_0 + r_0, \\quad 0 \\le r_0 < |b|',
          '\\text{If } r_0 \\le \\frac{|b|}{2}:\\; (q, r) = (q_0, r_0). \\qquad \\text{If } r_0 > \\frac{|b|}{2}:\\; r = r_0 - |b| \\in \\left(-\\frac{|b|}{2}, 0\\right),\\; q = q_0 + \\operatorname{sgn}(b)',
        ],
        note: 'Start from the standard representation $a = bq_0 + r_0$ with $0 \\le r_0 < |b|$. If $r_0 > |b|/2$, adding $\\operatorname{sgn}(b)\\cdot b = |b|$ to $bq_0$ and subtracting $|b|$ from $r_0$ keeps $bq + r = a$ exact and places $r$ in $(-|b|/2, 0)$.',
        isKeyManipulation: true,
        tag: 'lar-shift',
        chips: [{ text: '$-|b|/2 < r \\le |b|/2$', tone: 'blue', tag: 'lar-shift' }],
      },
      {
        label: '2. Uniqueness from the strict left endpoint',
        math: [
          'bq_1 + r_1 = bq_2 + r_2 \\implies |b|\\cdot|q_1 - q_2| = |r_2 - r_1| < \\frac{|b|}{2} - \\left(-\\frac{|b|}{2}\\right) = |b|',
          '\\therefore\\; q_1 = q_2 \\;\\text{ and }\\; r_1 = r_2',
        ],
        note: 'Because the left endpoint $-|b|/2$ is strict while the right endpoint $+|b|/2$ is inclusive, any two valid remainders satisfy $|r_2 - r_1| < |b|$. From $|b|\\cdot|q_1 - q_2| = |r_2 - r_1| < |b|$, it follows that $q_1 = q_2$ and $r_1 = r_2$.',
        isKeyManipulation: true,
        tag: 'lar-uniq',
        chips: [{ text: '$|r_2 - r_1| < |b|$', tone: 'gold', tag: 'lar-uniq' }],
      },
      {
        label: '3. Numerical evaluations',
        math: [
          '(-23, 5): \\quad -23 = 5(-5) + 2 \\quad (-2.5 < 2 \\le 2.5) \\implies (q, r) = (-5, 2)',
          '(47, -10): \\quad 47 = (-10)(-4) + 7 = (-10)(-5) + (-3) \\quad (-5 < -3 \\le 5) \\implies (q, r) = (-5, -3)',
        ],
        note: 'For $(-23, 5)$, the standard remainder $2$ already lies in $(-2.5, 2.5]$. For $(47, -10)$, the standard remainder $7$ exceeds $5 = |-10|/2$, so we shift to $r = 7 - 10 = -3$ and $q = -4 + (-1) = -5$.',
        tag: 'lar-num',
        chips: [{ text: '$(-5,2)$ and $(-5,-3)$', tone: 'green', tag: 'lar-num' }],
      },
    ],
    takeaway:
      'Balanced remainders satisfying $|r| \\le |b|/2$ shorten Euclidean computations and simplify modular arithmetic by keeping residues small in magnitude.',
    pitfall:
      'If both endpoints were inclusive ($-|b|/2 \\le r \\le |b|/2$), uniqueness would fail for even $b$: for instance, $5 = 10(0) + 5 = 10(1) - 5$.',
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
    hint:
      'Pick small integer multipliers for the two linear expressions so that subtracting them cancels $n$ completely, leaving a tiny constant that every common divisor must divide.',
    keyIdea:
      'When two expressions are linear in the same variable $n$, cross-multiplying by their leading coefficients eliminates $n$ and leaves a constant (matching the $2 \\times 2$ determinant in Lem 1.19a) that any common divisor must divide.',
    steps: [
      {
        label: '1. Shifted integers (a)',
        math: ['d \\mid n,\\; d \\mid (n+k) \\implies d \\mid \\big((n+k) - n\\big) = k'],
        note: 'Any common divisor $d$ of $n$ and $n + k$ divides their difference $(n + k) - n = k$. Setting $k = 1$ gives the standard observation that every pair of consecutive integers $(n, n + 1)$ is coprime.',
        tag: 'lin-a',
        chips: [{ text: '$\\gcd(n,n+k) \\mid k$', tone: 'blue', tag: 'lin-a' }],
      },
      {
        label: '2. Explicit Bézout combination for (b)',
        math: ['9(2n+1) - 2(9n+4) = 18n + 9 - 18n - 8 = 1 \\implies \\gcd(2n+1, 9n+4) = 1'],
        note: 'Cross-multiplying by the leading coefficients $9$ and $2$ cancels the $18n$ terms and leaves $9 - 8 = 1$, matching the determinant $|2\\cdot 4 - 1\\cdot 9| = 1$. By Thm 1.8(a), $\\gcd(2n + 1, 9n + 4) = 1$.',
        isKeyManipulation: true,
        tag: 'lin-b',
        chips: [{ text: '$9(2n+1)-2(9n+4)=1$', tone: 'gold', tag: 'lin-b' }],
      },
      {
        label: '3. Explicit Bézout combination for (c)',
        math: ['5(7n+3) - 7(5n+2) = 35n + 15 - 35n - 14 = 1 \\implies \\gcd(5n+2, 7n+3) = 1'],
        note: 'Cross-multiplying by $5$ and $7$ cancels the $35n$ terms and leaves $15 - 14 = 1$, matching the determinant $|5\\cdot 3 - 2\\cdot 7| = 1$. By Thm 1.8(a), no divisor greater than $1$ can divide both forms.',
        tag: 'lin-c',
        chips: [{ text: '$5(7n+3)-7(5n+2)=1$', tone: 'green', tag: 'lin-c' }],
      },
    ],
    takeaway:
      'Whenever $|ad - bc| = 1$, the linear forms $an + b$ and $cn + d$ are coprime for every integer $n$; writing the explicit linear combination proves this in one step.',
    pitfall:
      'Eliminating $n$ via $d \\mid |ad - bc|$ proves $\\gcd(an + b, cn + d) = 1$ only when $|ad - bc| = 1$. When $|ad - bc| > 1$, the $\\gcd$ merely divides $|ad - bc|$ and need not attain it.\n\nFor instance, $2(2n + 3) - (4n + 2) = 4$ gives $\\gcd(2n + 3, 4n + 2) \\mid 4$, yet $2n + 3$ is always odd so the $\\gcd$ equals $1$ for every integer $n$.',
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
    hint:
      'Use linear combinations to eliminate $b$ (and then $a$) so any common divisor $d$ divides both $ka$ and $kb$ for a small integer $k$. In (c), relate $a^2 - ab + b^2$ to $(a + b)^2$.',
    keyIdea:
      'Given $\\gcd(a, b) = 1$, eliminate one variable at a time to obtain multiples $ka$ and $kb$, since $\\gcd(ka, kb) = |k|\\gcd(a, b) = |k|$. For the quadratic pair in (c), express $a^2 - ab + b^2$ in terms of $a + b$ and $ab$.',
    steps: [
      {
        label: '1. Sum and difference (a)',
        math: ['d = \\gcd(a+b, a-b) \\implies d \\mid (a+b)+(a-b) = 2a \\;\\land\\; d \\mid (a+b)-(a-b) = 2b', 'd \\mid \\gcd(2a, 2b) = 2\\gcd(a, b) = 2 \\implies d \\in \\{1, 2\\}'],
        note: 'Adding and subtracting $a + b$ and $a - b$ shows $d \\mid 2a$ and $d \\mid 2b$, so $d \\mid \\gcd(2a, 2b) = 2$. Because $a$ and $b$ cannot both be even, $d = 2$ when both are odd and $d = 1$ when they have opposite parity.',
        tag: 'form-a',
        chips: [{ text: '$d \\mid \\gcd(2a,2b) = 2$', tone: 'blue', tag: 'form-a' }],
      },
      {
        label: '2. Symmetric linear pair (b)',
        math: ['d = \\gcd(2a+b, a+2b) \\implies d \\mid 2(2a+b)-(a+2b) = 3a \\;\\land\\; d \\mid 2(a+2b)-(2a+b) = 3b', 'd \\mid \\gcd(3a, 3b) = 3 \\implies d \\in \\{1, 3\\}'],
        note: 'Eliminating $b$ gives $3a$ and eliminating $a$ gives $3b$, where $3 = \\det\\begin{pmatrix}2 & 1 \\\\ 1 & 2\\end{pmatrix}$. Hence $d \\mid \\gcd(3a, 3b) = 3$, giving $d \\in \\{1, 3\\}$ with $d = 3$ precisely when $3 \\mid (a - b)$.',
        isKeyManipulation: true,
        tag: 'form-b',
        chips: [{ text: '$d \\mid \\gcd(3a,3b) = 3$', tone: 'gold', tag: 'form-b' }],
      },
      {
        label: '3. Quadratic cyclotomic form (c)',
        math: [
          'a^2 - ab + b^2 = (a+b)^2 - 3ab',
          '\\gcd(a+b,\\; a^2-ab+b^2) = \\gcd(a+b,\\; 3ab) \\stackrel{\\gcd(a+b,ab)=1}{=} \\gcd(a+b, 3) \\in \\{1, 3\\}',
        ],
        note: 'Writing $a^2 - ab + b^2 = (a + b)^2 - 3ab$ reduces the problem to $\\gcd(a + b, 3ab)$. Since $\\gcd(a, b) = 1$ implies $\\gcd(a + b, ab) = 1$ by Lemma 1.16(c), Lemma 1.16(d) strips $ab$ and bounds the common factor of the two factors of $a^3 + b^3$ to $\\{1, 3\\}$.',
        isKeyManipulation: true,
        tag: 'form-c',
        chips: [{ text: '$a^2-ab+b^2 = (a+b)^2 - 3ab$', tone: 'green', tag: 'form-c' }],
      },
    ],
    takeaway:
      'For any integer linear transformation $(pa + qb, ra + sb)$ of a coprime pair $(a, b)$, the greatest common divisor always divides the determinant $|ps - qr|$.',
    pitfall:
      'All three bounds depend critically on $\\gcd(a, b) = 1$. If $\\gcd(a, b) = g > 1$, then $g$ scales every homogeneous combination: for example, $(a, b) = (5, 10)$ gives $\\gcd(15, -5) = 5 \\notin \\{1, 2\\}$.\n\nEven when $\\gcd(a, b) = 1$, both listed values occur depending on residues. For $(1, 2)$ we get $\\gcd(a + b, a^2 - ab + b^2) = \\gcd(3, 3) = 3$, whereas for $(1, 1)$ it equals $1$.',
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
    hint:
      'For (a), check that the set of all common multiples of $a$ and $b$ is closed under subtraction and invoke Theorem 1.15. For (b), show both sides share the exact same set of common divisors.',
    keyIdea:
      'The common multiples of $a$ and $b$ are closed under subtraction, so Thm 1.15 identifies them as the multiples of their least positive element $\\operatorname{lcm}(a, b)$. Part (b) follows directly from comparing common-divisor sets via Thm 1.8(e).',
    steps: [
      {
        label: '1. Universal property of lcm via ideals (a)',
        math: [
          'I = a\\mathbb{Z} \\cap b\\mathbb{Z} = \\{\\text{common multiples of } a, b\\}',
          '\\text{By Thm 1.15: } I = m\\mathbb{Z} \\text{ where } m = \\min(I \\cap \\mathbb{Z}_{>0}) = \\operatorname{lcm}(a, b)',
          'M \\in I \\implies M \\in m\\mathbb{Z} \\implies \\operatorname{lcm}(a, b) \\mid M',
        ],
        note: 'The intersection $I = a\\mathbb{Z} \\cap b\\mathbb{Z}$ of common multiples is closed under subtraction and contains $ab > 0$. By Thm 1.15, $I = m\\mathbb{Z}$ where $m = \\min(I \\cap \\mathbb{Z}_{>0}) = \\operatorname{lcm}(a, b)$, so every common multiple $M \\in I$ is divisible by $m$.',
        isKeyManipulation: true,
        tag: 'lcm-univ',
        chips: [{ text: '$a\\mathbb{Z} \\cap b\\mathbb{Z} = \\operatorname{lcm}(a,b)\\mathbb{Z}$', tone: 'blue', tag: 'lcm-univ' }],
      },
      {
        label: '2. Concrete check on (12, 18)',
        math: [
          '12 \\mid 108 \\; (108 = 12 \\cdot 9), \\quad 18 \\mid 108 \\; (108 = 18 \\cdot 6) \\implies \\operatorname{lcm}(12, 18) = 36 \\mid 108',
          '\\text{Generally: } M = q \\cdot \\operatorname{lcm}(a,b) + r \\implies a, b \\mid r \\implies r = 0',
        ],
        note: 'On $(a, b) = (12, 18)$, we have $\\operatorname{lcm}(12, 18) = 36$, which divides $72, 108, 144$, and every other common multiple. No remainder $0 < r < 36$ can be divisible by both $12$ and $18$.',
        tag: 'lcm-ex',
        chips: [{ text: '$36 \\mid 108$', tone: 'gold', tag: 'lcm-ex' }],
      },
      {
        label: '3. Associativity of gcd (b)',
        math: [
          'd_1 = \\gcd(a, b), \\quad d = \\gcd(d_1, c)',
          'x \\mid a, b, c \\iff (x \\mid a,\\, x \\mid b) \\land x \\mid c \\stackrel{\\text{Thm 1.8e}}{\\iff} x \\mid d_1 \\land x \\mid c \\iff x \\mid d',
        ],
        note: 'Since $a$ and $b$ are not both zero, $d_1 = \\gcd(a, b) > 0$ is defined. By Thm 1.8(e), the common divisors of $(a, b, c)$ coincide with those of $(d_1, c)$, so their greatest elements agree and multi-argument $\\gcd$ may be computed pairwise.',
        tag: 'gcd-assoc',
        chips: [{ text: '$\\gcd(a,b,c) = \\gcd(\\gcd(a,b),c)$', tone: 'green', tag: 'gcd-assoc' }],
      },
    ],
    altSolutions: [
      {
        title: 'Alt: Two-line Division Algorithm proof of (a)',
        summary: 'Divide $M$ by $L = \\operatorname{lcm}(a, b)$ directly without invoking ideals.',
        steps: [
          {
            label: '1. Remainder as a smaller common multiple',
            math: [
              'M = qL + r \\quad (0 \\le r < L)',
              'a \\mid M,\\; a \\mid L \\implies a \\mid (M - qL) = r \\quad (\\text{and similarly } b \\mid r)',
            ],
            note: 'Write $M = qL + r$ with $0 \\le r < L$. Because both $a$ and $b$ divide $M$ and $L$, they also divide $r = M - qL$. If $r > 0$, then $r$ would be a positive common multiple strictly smaller than $L = \\operatorname{lcm}(a, b)$, a contradiction; hence $r = 0$ and $L \\mid M$.',
            isKeyManipulation: true,
          },
        ],
      },
    ],
    takeaway:
      'Every common divisor of $a$ and $b$ divides $\\gcd(a, b)$, and $\\operatorname{lcm}(a, b)$ divides every common multiple of $a$ and $b$.',
    pitfall:
      'In part (b), watch the zero edge case. If $a = b = 0$ and $c \\neq 0$, then $\\gcd(a, b, c) = |c|$ is well-defined, yet $\\gcd(\\gcd(0, 0), c)$ breaks under Definition 1.6 unless a nonzero argument sits inside the inner pair or we adopt the ideal convention $\\gcd(0, 0) = 0$.\n\nIn part (a), remember that $\\operatorname{lcm}(a, b) \\mid M$ holds for $M = 0$ and negative common multiples as well, not just positive $M$.',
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
    hint:
      'Before filling an Extended Euclid table, check whether reducing one coefficient modulo the other yields a small particular solution $(x_0, y_0)$. Then use Theorem 1.12 and impose $x, y > 0$ in (b).',
    keyIdea:
      'Before running a full Extended Euclidean table, divide the larger coefficient by the smaller or reduce modulo the smaller coefficient to find a convenient particular solution $(x_0, y_0)$, then write the parametric family from Thm 1.12.',
    steps: [
      {
        label: '1. Part (a): solving 221x + 35y = 11',
        math: [
          '221 = 6\\cdot 35 + 11 \\implies 221(1) + 35(-6) = 11',
          '\\gcd(221, 35) = \\gcd(11, 35) = 1',
          '(x, y) = (1 + 35k,\\; -6 - 221k) \\qquad (k \\in \\mathbb{Z})',
        ],
        note: 'Dividing the larger coefficient by the smaller gives $221 = 6\\cdot 35 + 11$, which matches the right-hand side directly and yields $(x_0, y_0) = (1, -6)$. Since $\\gcd(221, 35) = 1$, Thm 1.12 gives $(1 + 35k, -6 - 221k)$ for all $k \\in \\mathbb{Z}$.',
        isKeyManipulation: true,
        tag: 'l15-a',
        chips: [{ text: '$(1+35k,\\, -6-221k)$', tone: 'blue', tag: 'l15-a' }],
      },
      {
        label: '2. Part (b): solving 158x - 57y = 7',
        math: [
          '158 = 2\\cdot 57 + 44, \\quad 57 = 1\\cdot 44 + 13, \\quad 44 = 3\\cdot 13 + 5, \\quad 13 = 2\\cdot 5 + 3, \\quad 5 = 1\\cdot 3 + 2, \\quad 3 = 1\\cdot 2 + 1',
          '\\text{Shortcut mod } 57:\\; 158x \\equiv 44x \\equiv -13x \\equiv 7 \\pmod{57}',
          '\\text{Multiply by } 4:\\; -52x \\equiv 5x \\equiv 28 \\equiv 85 \\pmod{57} \\implies x \\equiv 17 \\pmod{57};\\; \\text{take } x_0 = 17,\\; y_0 = \\frac{158(17)-7}{57} = 47',
        ],
        note: 'Reducing modulo $57$ gives $-13x \\equiv 7 \\pmod{57}$. Multiplying by $4$ (valid since $\\gcd(4, 57) = 1$) yields $5x \\equiv 28 \\equiv 85 \\pmod{57}$, and dividing by $5$ (since $\\gcd(5, 57) = 1$) gives $x_0 = 17$ and $y_0 = 47$ without back-substitution. Check: $158(17) - 57(47) = 2686 - 2679 = 7$.',
        isKeyManipulation: true,
        tag: 'l15-b',
        chips: [{ text: '$(x_0, y_0) = (17, 47)$', tone: 'gold', tag: 'l15-b' }],
      },
      {
        label: '3. Positive family and minimum x + y',
        math: [
          '(x, y) = (17 + 57t,\\; 47 + 158t) \\qquad (t \\in \\mathbb{Z}_{\\ge 0})',
          '\\min(x + y) = 17 + 47 = 64 \\quad (\\text{at } t = 0)',
        ],
        note: 'All integer solutions take the form $(17 + 57t, 47 + 158t)$ for $t \\in \\mathbb{Z}$. For $t \\le -1$, both $x$ and $y$ are negative; for $t \\ge 0$, both are positive and increase with $t$, so $x + y$ attains its minimum $64$ at $t = 0$.',
        tag: 'l15-min',
        chips: [{ text: '$\\min(x+y) = 64$ at $(17,47)$', tone: 'green', tag: 'l15-min' }],
      },
    ],
    altSolutions: [
      {
        title: 'Alt: Back-substitution via Extended Euclid',
        summary: 'Compute $1 = (-22)\\cdot 158 + 61\\cdot 57$ directly from the Euclidean divisions.',
        steps: [
          {
            label: '1. Bézout combination and shift',
            math: [
              '(-22)\\cdot 158 + 61\\cdot 57 = -3476 + 3477 = 1',
              '158(-154) - 57(-427) = 7 \\xrightarrow{t = 3} (x_0, y_0) = (-154 + 3\\cdot 57,\\; -427 + 3\\cdot 158) = (17, 47)',
            ],
            note: 'Back-substituting through the six Euclidean divisions yields $(-22)\\cdot 158 + 61\\cdot 57 = 1$. Multiplying by $7$ gives $(-154, -427)$, and shifting by $t = 3$ along $(57, 158)$ produces the minimal positive solution $(17, 47)$.',
            isKeyManipulation: true,
          },
        ],
      },
    ],
    takeaway:
      'For $ax - by = c$ with $a, b > 0$ and $d = \\gcd(a, b)$, both $x = x_0 + (b/d)t$ and $y = y_0 + (a/d)t$ increase together with $t$, so there are infinitely many positive solutions and the smallest occurs at the least valid $t$.',
    pitfall:
      'Watch the sign in the parametric shift when the equation has a minus sign. For $158x - 57y = 7$, where $a = 158$ and $b = -57$, both coordinates must shift in the same direction as $(17 + 57t, 47 + 158t)$ so that $158(57t) - 57(158t) = 0$.\n\nUsing opposite signs $(17 + 57t, 47 - 158t)$ shifts the left-hand side by $18012t$ and fails immediately.',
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
    hint:
      'Take each part directly from the core Chapter 1 tools: Euclidean division in (a), subtracting a multiple of $n + 5$ in (b), and checking the Bézout solvability test $\\gcd(a, b) \\mid c$ in (c).',
    keyIdea:
      'Each part exercises one standard Chapter 1 move: two Euclidean divisions for the first, matching leading coefficients to eliminate $n$ in the second, and checking whether $\\gcd(15, 21)$ divides $100$ before attempting to solve the third.',
    whyItWorks:
      'These three habits cover the opening step of most elementary divisibility problems: Euclidean division reduces numbers without factoring, linear combinations eliminate a variable $n$, and checking $\\gcd(a, b) \\mid c$ decides solvability of $ax + by = c$ right away.',
    steps: [
      {
        label: '1. Part (a): two-step Euclid and back-substitution',
        math: [
          '119 = 2 \\cdot 51 + 17, \\qquad 51 = 3 \\cdot 17 + 0 \\implies \\gcd(119, 51) = 17',
          '17 = 119(1) + 51(-2) \\implies (x, y) = (1, -2)',
        ],
        note: 'Because $17$ is the first nonzero remainder and divides $51$ evenly on the next line, $\\gcd(119, 51) = 17$. Solving the first equation $119 = 2\\cdot 51 + 17$ for $17$ directly gives the Bézout pair $(x, y) = (1, -2)$.',
        isKeyManipulation: true,
        tag: 'w16-a',
        chips: [{ text: '$\\gcd(119, 51) = 17$', tone: 'blue', tag: 'w16-a' }],
      },
      {
        label: '2. Part (b): eliminating n from gcd(n + 5, 2n + 17)',
        math: [
          'd \\mid (n + 5) \\text{ and } d \\mid (2n + 17) \\implies d \\mid \\bigl((2n + 17) - 2(n + 5)\\bigr) = 7',
          'd \\in \\{1, 7\\}; \\qquad n = 2 \\implies \\gcd(7, 21) = 7, \\qquad n = 1 \\implies \\gcd(6, 19) = 1',
        ],
        note: 'Multiplying $n + 5$ by $2$ matches the $2n$ term, so subtracting leaves the constant $7$ and forces $d \\mid 7$. Testing $n = 1$ (giving $1$) and $n = 2$ (giving $7$) confirms that both divisors actually occur.',
        isKeyManipulation: true,
        tag: 'w16-b',
        chips: [{ text: 'Possible values: $\\{1, 7\\}$', tone: 'gold', tag: 'w16-b' }],
      },
      {
        label: '3. Part (c): solvability check on 15x + 21y = 100',
        math: [
          '\\gcd(15, 21) = 3, \\qquad 3 \\nmid 100 \\implies \\text{no integer solutions } (x, y) \\in \\mathbb{Z}^2',
        ],
        note: 'Since $3$ divides both $15$ and $21$, every integer combination $15x + 21y = 3(5x + 7y)$ is divisible by $3$ and can never equal $100$. By Thm 1.12, the equation has no integer solutions.',
        tag: 'w16-c',
        chips: [{ text: '$3 \\nmid 100 \\implies$ No solution', tone: 'green', tag: 'w16-c' }],
      },
    ],
    takeaway:
      'Keep these three habits routine: compute $\\gcd$ via Euclid, eliminate $n$ by matching leading coefficients, and verify $\\gcd(a, b) \\mid c$ before solving $ax + by = c$.',
    pitfall:
      'In part (b), proving $d \\mid 7$ only restricts $\\gcd(n + 5, 2n + 17)$ to a subset of $\\{1, 7\\}$; you must still exhibit integers $n$ attaining each value (such as $n = 1$ for $1$ and $n = 2$ for $7$), because for other pairs like $\\gcd(2n + 1, 4n + 6)$ elimination gives $d \\mid 4$ yet $2$ and $4$ are never attained.',
    relations: [
      { kind: 'requires', target: '1/lem-1.9' },
      { kind: 'requires', target: '1/thm-1.10' },
      { kind: 'requires', target: '1/thm-1.12' },
    ],
  },
];
