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
        whyMove: 'Convert everything into cents first so every quantity is an integer with no decimal point.',
        lines: [
          {
            math: '\\text{Original check} = 100d + c, \\qquad \\text{Swapped payout} = 100c + d \\qquad (0 \\le c, d \\le 99)',
            reason: 'One dollar equals $100$ cents, and both $d$ and $c$ are two-digit integers.',
          },
          {
            math: '(100c + d) - 68 = 2(100d + c) \\implies 98c - 199d = 68',
            reason: 'Expand $200d + 2c$ and collect $c$ and $d$ on the left.',
            highlight: true,
          },
        ],
        math: [
          '(100c + d) - 68 = 2(100d + c)',
          '98c - 199d = 68 \\qquad (0 \\le c, d \\le 99)',
        ],
        note: 'Working in cents turns the word problem into a single bounded linear Diophantine equation $98c - 199d = 68$ with $0 \\le c, d \\le 99$.',
        tag: 'smith-eq',
        chips: [{ text: '$98c - 199d = 68$', tone: 'blue', tag: 'smith-eq' }],
      },
      {
        label: '2. Isolating the quotient k = c - 2d',
        whyMove: 'Notice $199$ is barely above $2 \\cdot 98 = 196$. Splitting $199d = 2(98d) + 3d$ groups $98(c - 2d)$ together and slashes the big coefficient $199$ down to $3$.',
        lines: [
          {
            math: '199 = 2 \\cdot 98 + 3 \\implies 98c - (2 \\cdot 98 + 3)d = 68 \\implies 98(c - 2d) = 3d + 68',
            reason: 'Factor $98$ out of the first two terms.',
          },
          {
            math: 'k := c - 2d \\in \\mathbb{Z} \\implies 98k = 3d + 68',
            reason: 'Name the integer quotient $k = c - 2d$.',
            highlight: true,
          },
          {
            math: '0 \\le d \\le 99 \\implies 68 \\le 3d + 68 \\le 365 \\implies 68 \\le 98k \\le 365 \\implies k \\in \\{1, 2, 3\\}',
            reason: 'Because $98(0) = 0 < 68$ and $98(4) = 392 > 365$, only three integers $k$ survive.',
          },
        ],
        math: [
          '199 = 2\\cdot 98 + 3 \\implies 98(c - 2d) = 3d + 68',
          '\\text{Set } k = c - 2d \\in \\mathbb{Z}: \\quad 3d + 68 = 98k',
        ],
        note: 'Dividing the larger coefficient $199$ by $98$ shrinks the entire search space from $100$ values of $d$ down to just $k \\in \\{1, 2, 3\\}$.',
        isKeyManipulation: true,
        tag: 'smith-k',
        chips: [{ text: '$98(c-2d) = 3d + 68$', tone: 'gold', tag: 'smith-k' }],
      },
      {
        label: '3. Divisibility by 3 and checking the solution',
        whyMove: 'Solve $3d = 98k - 68$ by asking which $k \\in \\{1, 2, 3\\}$ makes $98k - 68$ divisible by $3$.',
        lines: [
          {
            math: '3d = 98k - 68 = (3 \\cdot 32 + 2)k - (3 \\cdot 22 + 2) = 3(32k - 22) + 2(k - 1)',
            reason: 'Pull out the multiples of $3$ from $98$ and $68$ via the Division Algorithm (Thm 1.3).',
          },
          {
            math: '3 \\mid 2(k - 1) \\;\\land\\; \\gcd(3, 2) = 1 \\xrightarrow{\\text{Thm 1.8(d)}} 3 \\mid (k - 1)',
            reason: 'Euclid’s Lemma forces $k - 1$ to be a multiple of $3$.',
          },
          {
            math: 'k \\in \\{1, 2, 3\\} \\implies k = 1 \\implies 3d = 98 - 68 = 30 \\implies d = 10,\\; c = 2(10) + 1 = 21',
            reason: 'Only $k = 1$ makes $k - 1$ divisible by $3$, giving original check $\\$10.21$.',
            highlight: true,
          },
        ],
        math: [
          '3d = 98k - 68 = 3(32k - 22) + 2(k - 1) \\implies 3 \\mid (k - 1)',
          'k \\in \\{1,2,3\\} \\implies k = 1 \\implies 3d = 98 - 68 = 30 \\implies d = 10,\\; c = 2d + 1 = 21',
        ],
        note: 'Sanity check: the teller pays $\\$21.10$, and after spending $68$ cents Mr. Smith holds $\\$21.10 - \\$0.68 = \\$20.42 = 2 \\times \\$10.21$, with both $10$ and $21$ in $[0, 99]$.',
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
            lines: [
              {
                math: '199 = 2 \\cdot 98 + 3, \\qquad 98 = 32 \\cdot 3 + 2, \\qquad 3 = 1 \\cdot 2 + 1',
                reason: 'Three Euclidean divisions reach remainder $1 = \\gcd(199, 98)$.',
              },
              {
                math: '1 = 3 - 2 = 3 - (98 - 32 \\cdot 3) = 33 \\cdot 3 - 98 = 33(199 - 2 \\cdot 98) - 98 = 33 \\cdot 199 - 67 \\cdot 98',
                reason: 'Back-substitute to get $98(-67) - 199(-33) = 1$, then multiply by $68$.',
                highlight: true,
              },
            ],
            math: ['199 = 2\\cdot 98 + 3, \\quad 98 = 32\\cdot 3 + 2, \\quad 3 = 1\\cdot 2 + 1', '1 = 33\\cdot 199 - 67\\cdot 98'],
            note: 'Multiplying $98(-67) - 199(-33) = 1$ by $68$ gives the particular solution $c_0 = -67 \\cdot 68 = -4556$ and $d_0 = -33 \\cdot 68 = -2244$.',
          },
          {
            label: '2. Bounding the parameter t',
            lines: [
              {
                math: 'c = -4556 + 199t, \\qquad d = -2244 + 98t \\qquad (t \\in \\mathbb{Z})',
                reason: 'General solution from Thm 1.12 (both step signs match because the equation has a minus sign).',
              },
              {
                math: '0 \\le -2244 + 98t \\le 99 \\implies \\frac{2244}{98} \\le t \\le \\frac{2343}{98} \\implies t = 23 \\implies (c, d) = (21, 10)',
                reason: 'Since $2244/98 \\approx 22.90$ and $2343/98 \\approx 23.91$, only $t = 23$ is an integer.',
                highlight: true,
              },
            ],
            math: [
              'c = -4556 + 199t,\\quad d = -2244 + 98t',
              '0 \\le -2244 + 98t \\le 99 \\implies \\frac{2244}{98} \\le t \\le \\frac{2343}{98} \\implies t = 23 \\implies (c, d) = (21, 10)',
            ],
            note: 'Substituting $t = 23$ yields $c = -4556 + 4577 = 21$ and $d = -2244 + 2254 = 10$, confirming $\\$10.21$.',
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
        whyMove: 'Any common divisor $d$ of the entire sequence must divide its $k = 1$ term ($2002 + 2$) and its $k = 2$ term ($2002^2 + 2$). Treat $2002$ as a variable $x$ and split $x^2 + 2$ by $x + 2$ to isolate a small constant.',
        lines: [
          {
            math: 'x^2 + 2 = (x^2 - 4) + 6 = (x - 2)(x + 2) + 6',
            reason: 'Use difference of squares $x^2 - 4 = (x - 2)(x + 2)$ to pull out a multiple of $x + 2$.',
          },
          {
            math: 'x = 2002:\\; 2002^2 + 2 = 2000(2002 + 2) + 6',
            reason: 'Substitute $x = 2002$.',
          },
          {
            math: 'd \\mid (2002 + 2) \\;\\land\\; d \\mid (2002^2 + 2) \\implies d \\mid \\bigl((2002^2 + 2) - 2000(2002 + 2)\\bigr) = 6',
            reason: 'By Thm 1.5(g) (or Lem 1.9), every common divisor of the sequence must divide $6$.',
            highlight: true,
          },
        ],
        math: [
          'd \\mid (2002 + 2) = 2004 \\;\\text{ and }\\; d \\mid (2002^2 + 2)',
          '2002^2 + 2 = (2002 - 2)(2002 + 2) + 6 \\implies d \\mid 6',
        ],
        note: 'Using only the first two terms ($k = 1$ and $k = 2$) narrows the infinite $\\gcd$ down to a positive divisor of $6$, namely $1, 2, 3,$ or $6$.',
        isKeyManipulation: true,
        tag: 'hmmt-bound',
        chips: [{ text: '$x^2+2 = (x-2)(x+2)+6 \\Rightarrow d \\mid 6$', tone: 'gold', tag: 'hmmt-bound' }],
      },
      {
        label: '2. Checking that 2 and 3 divide every term',
        whyMove: 'Since $d \\mid 6$ is only an upper bound, test whether $2$ and $3$ genuinely divide $2002^k + 2$ for every $k \\ge 1$.',
        lines: [
          {
            math: '2 \\mid 2002 \\implies 2 \\mid 2002^k \\; (k \\ge 1) \\implies 2 \\mid (2002^k + 2)',
            reason: 'Both $2002^k$ and $2$ are even, so their sum is even by Thm 1.5(g).',
          },
          {
            math: '2002 - 1 = 2001 = 3 \\cdot 667 \\implies 3 \\mid (2002 - 1) \\mid (2002^k - 1)',
            reason: 'For every $k \\ge 1$, $(x - 1)$ divides $x^k - 1 = (x - 1)(x^{k-1} + \\dots + 1)$.',
          },
          {
            math: '2002^k + 2 = (2002^k - 1) + 3 \\implies 3 \\mid (2002^k + 2)',
            reason: 'Adding $3$ to a multiple of $3$ keeps it divisible by $3$ (Thm 1.5(g)).',
          },
          {
            math: '2 \\mid (2002^k + 2),\\; 3 \\mid (2002^k + 2),\\; \\gcd(2, 3) = 1 \\xrightarrow{\\text{Thm 1.8(c)}} 6 \\mid (2002^k + 2)',
            reason: 'Product divisibility for coprime divisors upgrades $2$ and $3$ to $6$ for every $k \\ge 1$.',
            highlight: true,
          },
        ],
        math: [
          '2 \\mid 2002 \\implies 2 \\mid (2002^k + 2)',
          '3 \\mid (2002 - 1) \\mid (2002^k - 1) \\implies 3 \\mid \\bigl((2002^k - 1) + 3\\bigr) = 2002^k + 2',
        ],
        note: 'Using $2002^k + 2 = (2002^k - 1) + 3$ proves divisibility by $3$ for all $k \\ge 1$ using purely Chapter 1 algebra, and Thm 1.8(c) combines $2$ and $3$ into $6$.',
        tag: 'hmmt-check',
        chips: [{ text: '$6 \\mid (2002^k + 2)$ for all $k \\ge 1$', tone: 'blue', tag: 'hmmt-check' }],
      },
      {
        label: '3. Concluding d = 6',
        lines: [
          {
            math: 'd \\mid 6 \\; (\\text{Step 1}) \\implies d \\le 6; \\qquad 6 \\mid (2002^k + 2) \\; (\\forall\\, k \\ge 1) \\implies d \\ge 6',
            reason: 'Step 1 bounds $d \\le 6$ by Thm 1.5(f), while Step 2 shows $6$ is a common divisor of every term so the greatest common divisor satisfies $d \\ge 6$.',
          },
          {
            math: '6 \\le d \\le 6 \\implies d = 6',
            reason: 'Combining the lower and upper bounds forces $d = 6$.',
            highlight: true,
          },
        ],
        math: ['d \\mid 6 \\implies d \\le 6, \\qquad 6 \\mid (2002^k + 2) \\;(\\forall\\, k \\ge 1) \\implies d \\ge 6 \\implies d = 6'],
        note: 'Combining the upper bound $d \\le 6$ with the universal divisibility $6 \\mid (2002^k + 2)$ pins the greatest common divisor of the entire infinite sequence at $d = 6$.',
        tag: 'hmmt-ans',
        chips: [{ text: '$d = 6$', tone: 'green', tag: 'hmmt-ans' }],
      },
    ],
    altSolutions: [
      {
        title: "Alt: Direct Divisor Test on the First Term a₁ = 2004",
        summary: "Factor $a_1 = 2004 = 2^2 \\cdot 3 \\cdot 167$ directly and rule out $4$ and $167$ against $a_2 = 2002^2 + 2$, bypassing polynomial division.",
        steps: [
          {
            label: "1. Factor a₁ = 2004",
            lines: [
              {
                math: "a_1 = 2002 + 2 = 2004 = 4 \\cdot 501 = 2^2 \\cdot 3 \\cdot 167",
                reason: "Any common divisor $d$ of the sequence must divide $a_1 = 2004$.",
              },
            ],
            math: [
              "a_1 = 2002 + 2 = 2004 = 2^2 \\cdot 3 \\cdot 167"
            ],
            note: "Because $d$ divides the first term $2004 = 2^2 \\cdot 3 \\cdot 167$, only the factors $2, 4, 3,$ and $167$ need to be tested against $a_2$.",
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
            label: "2. Rule out 4 and 167 using a₂ = 2002² + 2",
            lines: [
              {
                math: "2002 = 2 \\cdot 1001 \\implies 4 \\mid 2002^2, \\quad 4 \\nmid 2 \\implies 4 \\nmid (2002^2 + 2)",
                reason: "A multiple of $4$ plus $2$ is never divisible by $4$.",
              },
              {
                math: "2002 = 12 \\cdot 167 - 2 \\implies 2002^2 + 2 = (12 \\cdot 167 - 2)^2 + 2 = 167(\\cdots) + 6",
                reason: "Because $167 \\nmid 6$, we get $167 \\nmid a_2$, leaving only $d \\mid 6$.",
                highlight: true,
              },
            ],
            math: [
              "4 \\mid 2002^2,\\; 4 \\nmid 2 \\implies 4 \\nmid (2002^2 + 2)",
              "2002 = 12 \\cdot 167 - 2 \\implies 2002^2 + 2 = 167(\\cdots) + 6 \\implies 167 \\nmid (2002^2 + 2)"
            ],
            note: "Testing $a_2 = 2002^2 + 2$ directly rules out both $4$ and $167$, reducing the candidates for $d$ to divisors of $6$.",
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
            label: "3. Verify 6 divides every term aₖ",
            lines: [
              {
                math: "2 \\mid (2002^k + 2) \\quad \\text{and} \\quad 3 \\mid \\bigl((2002^k - 1) + 3\\bigr) \\implies 6 \\mid (2002^k + 2) \\implies d = 6",
                reason: "Combining $6 \\mid d$ with $d \\mid 6$ gives $d = 6$.",
                highlight: true,
              },
            ],
            math: [
              "2 \\mid (2002^k + 2) \\;\\land\\; 3 \\mid (2002^k + 2) \\implies 6 \\mid (2002^k + 2) \\implies d = 6"
            ],
            note: "Since both $2$ and $3$ divide $2002^k + 2$ for every $k \\ge 1$, Thm 1.8(c) shows $6$ divides every term (so $d \\ge 6$), and with $d \\mid 6$ (so $d \\le 6$) we conclude $d = 6$.",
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
        whyMove: 'The left side has degree $2$ in $(a, b)$ and the right side has degree $3$. Writing $a = du, b = dv$ cancels $d^2$ and exposes one spare factor of $d$ on the right.',
        lines: [
          {
            math: 'd = \\gcd(a, b), \\qquad a = du,\\; b = dv \\quad (\\gcd(u, v) = 1,\\; u \\neq v)',
            reason: 'Normalize via Thm 1.8(b); since $a \\neq b$, we must have $u \\neq v$.',
          },
          {
            math: 'd^2(u^2 + uv + v^2) \\mid d^3 uv(u + v) \\iff (u^2 + uv + v^2) \\mid d\\, uv(u + v)',
            reason: 'Cancel $d^2 > 0$ from both sides of the divisibility.',
            highlight: true,
          },
        ],
        math: [
          'd = \\gcd(a,b), \\quad a = du,\\; b = dv \\quad (\\gcd(u,v) = 1,\\; u \\neq v)',
          'd^2(u^2 + uv + v^2) \\mid d^3 uv(u + v) \\iff (u^2 + uv + v^2) \\mid d\\, uv(u + v)',
        ],
        note: 'Passing to coprime quotients $(u, v)$ turns the degree mismatch into a single isolated factor of $d$ waiting on the right-hand side.',
        tag: 'rus-param',
        chips: [{ text: '$(u^2+uv+v^2) \\mid d\\,uv(u+v)$', tone: 'blue', tag: 'rus-param' }],
      },
      {
        label: '2. Proving u² + uv + v² is coprime to uv(u + v)',
        whyMove: 'If we can show $u^2 + uv + v^2$ is coprime to $u$, to $v$, and to $u + v$, Euclid’s Lemma will send the entire factor $u^2 + uv + v^2$ straight into $d$.',
        lines: [
          {
            math: 'u^2 + uv + v^2 = u(u + v) + v^2 \\xrightarrow{\\text{Lem 1.9}} \\gcd(u^2 + uv + v^2,\\; u) = \\gcd(v^2, u) = 1',
            reason: 'Drop the $u$-multiple; $\\gcd(v^2, u) = 1$ by Lem 1.16(a) (symmetrically coprime to $v$).',
          },
          {
            math: 'u^2 + uv + v^2 = (u + v)^2 - uv \\xrightarrow{\\text{Lem 1.9}} \\gcd(u^2 + uv + v^2,\\; u + v) = \\gcd(uv, u + v) = 1',
            reason: 'Drop $(u + v)^2$; $\\gcd(uv, u + v) = 1$ by Lem 1.16(c).',
          },
          {
            math: '\\gcd\\bigl(u^2 + uv + v^2,\\; uv(u + v)\\bigr) = 1 \\xrightarrow{\\text{Thm 1.8(d)}} (u^2 + uv + v^2) \\mid d',
            reason: 'Combine all three coprimalities via Lem 1.16(a), then apply Euclid’s Lemma.',
            highlight: true,
          },
        ],
        math: [
          '\\gcd(u^2+uv+v^2,\\; u) = \\gcd(v^2, u) = 1, \\qquad \\gcd(u^2+uv+v^2,\\; v) = \\gcd(u^2, v) = 1',
          'u^2 + uv + v^2 = (u+v)^2 - uv \\implies \\gcd(u^2+uv+v^2,\\; u+v) = \\gcd(uv, u+v) = 1',
          '\\therefore\\; \\gcd\\big(u^2+uv+v^2,\\; uv(u+v)\\big) = 1',
        ],
        note: 'Using only Lemma 1.9 and Lemma 1.16, $u^2 + uv + v^2$ shares no factor with $uv(u + v)$, forcing $(u^2 + uv + v^2) \\mid d$.',
        isKeyManipulation: true,
        tag: 'rus-cop',
        chips: [{ text: '$(u^2+uv+v^2) \\mid d$', tone: 'gold', tag: 'rus-cop' }],
      },
      {
        label: '3. Applying the size bound to finish',
        whyMove: 'Convert $(u^2 + uv + v^2) \\mid d$ into a lower bound on $d$ using Thm 1.5(f), then cube $|a - b| = d|u - v|$ to eliminate the cube root.',
        lines: [
          {
            math: '(u^2 + uv + v^2) \\mid d \\;(d > 0) \\implies d \\ge u^2 + uv + v^2 > uv',
            reason: 'Thm 1.5(f) gives $d \\ge u^2 + uv + v^2$, and $u^2 + v^2 > 0$ makes $d > uv$ strict.',
          },
          {
            math: 'u \\neq v \\implies |u - v| \\ge 1 \\implies |a - b|^3 = d^3 |u - v|^3 \\ge d^3 = d^2 \\cdot d > d^2 uv = ab',
            reason: 'Distinct integers differ by at least $1$, and $(du)(dv) = d^2 uv = ab$.',
            highlight: true,
          },
          {
            math: '|a - b|^3 > ab \\implies |a - b| > \\sqrt[3]{ab}',
            reason: 'Take cube roots of both positive sides.',
          },
        ],
        math: [
          '(u^2 + uv + v^2) \\mid d \\implies d \\ge u^2 + uv + v^2 > uv',
          '|a - b|^3 = d^3 |u - v|^3 \\ge d^3 \\cdot 1 = d^2 \\cdot d > d^2 uv = ab',
          '\\therefore\\; |a - b| > \\sqrt[3]{ab}',
        ],
        note: 'Notice where every hypothesis entered: $d > 0$ gave the size bound, $u^2 + v^2 > 0$ gave strictness, and $a \\neq b$ guaranteed $|u - v| \\ge 1$.',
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
        whyMove: 'Whenever an equation mixes $\\gcd$ and $\\operatorname{lcm}$ of two numbers, eliminate $\\operatorname{lcm}$ immediately with Thm 1.11(b).',
        lines: [
          {
            math: 'd := \\gcd(m, n) > 0 \\implies \\operatorname{lcm}(m, n) = \\frac{mn}{d}',
            reason: 'Apply the LCM–GCD Identity (Thm 1.11(b)).',
          },
          {
            math: '\\frac{mn}{d} + d = m + n \\xrightarrow{\\times d} mn + d^2 = dm + dn',
            reason: 'Multiply both sides by $d > 0$ to clear the fraction.',
            highlight: true,
          },
        ],
        math: [
          'd = \\gcd(m, n) \\implies \\frac{mn}{d} + d = m + n',
          'mn + d^2 = dm + dn',
        ],
        note: 'Clearing the denominator converts the number-theoretic equation into a clean polynomial relation $mn - dm - dn + d^2 = 0$.',
        tag: 'rus95-eq',
        chips: [{ text: '$mn + d^2 = d(m+n)$', tone: 'blue', tag: 'rus95-eq' }],
      },
      {
        label: '2. Factoring the quadratic relation',
        whyMove: 'Group terms containing $m$ together and terms containing $d$ together: $m(n - d) - d(n - d)$ shares the common factor $(n - d)$.',
        lines: [
          {
            math: 'mn - dm - dn + d^2 = m(n - d) - d(n - d) = (m - d)(n - d) = 0',
            reason: 'A product of integers equals $0$ iff at least one factor equals $0$.',
            highlight: true,
          },
          {
            math: 'm = d \\quad \\text{or} \\quad n = d',
            reason: 'Either $m$ or $n$ must equal their greatest common divisor $d$.',
          },
        ],
        math: ['mn - dm - dn + d^2 = 0 \\iff (m - d)(n - d) = 0'],
        note: 'Factoring $(m - d)(n - d) = 0$ forces either $m = \\gcd(m, n)$ or $n = \\gcd(m, n)$.',
        isKeyManipulation: true,
        tag: 'rus95-fac',
        chips: [{ text: '$(m - d)(n - d) = 0$', tone: 'gold', tag: 'rus95-fac' }],
      },
      {
        label: '3. Reading off all solutions and verifying the converse',
        lines: [
          {
            math: 'm = \\gcd(m, n) \\iff m \\mid n; \\qquad n = \\gcd(m, n) \\iff n \\mid m',
            reason: 'For positive integers, $m$ equals $\\gcd(m, n)$ exactly when $m$ divides $n$ (Def 1.6).',
            highlight: true,
          },
          {
            math: '\\text{Check } m \\mid n:\\; \\gcd(m, n) = m,\\; \\operatorname{lcm}(m, n) = n \\implies n + m = m + n \\; \\checkmark',
            reason: 'In every "find all" problem, always verify that every claimed pair actually satisfies the equation.',
          },
        ],
        math: ['m = d \\;\\lor\\; n = d \\iff m \\mid n \\;\\lor\\; n \\mid m'],
        note: 'Thus the solutions are all pairs of positive integers $(m, n)$ such that $m \\mid n$ or $n \\mid m$ (including all equal pairs $m = n$).',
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
            lines: [
              {
                math: 'm = du,\\; n = dv \\;(\\gcd(u, v) = 1) \\implies \\operatorname{lcm}(m, n) = duv',
                reason: 'Thm 1.11(b) turns $\\operatorname{lcm}$ into the monomial $duv$.',
              },
              {
                math: 'duv + d = du + dv \\xrightarrow{\\div d} uv + 1 = u + v',
                reason: 'Divide every term by $d > 0$.',
                highlight: true,
              },
            ],
            math: ['duv + d = du + dv \\xrightarrow{\\div d} uv + 1 = u + v'],
            note: 'Substituting $m = du, n = dv$ cancels $d$ completely and leaves $uv + 1 = u + v$.',
          },
          {
            label: '2. Factoring (u - 1)(v - 1) = 0',
            lines: [
              {
                math: 'uv - u - v + 1 = (u - 1)(v - 1) = 0 \\implies u = 1 \\text{ or } v = 1',
                reason: 'Since $u, v \\ge 1$, the difference $\\operatorname{lcm} + \\gcd - (m + n) = d(u - 1)(v - 1)$ is always $\\ge 0$.',
                highlight: true,
              },
              {
                math: 'u = 1 \\implies m = d \\mid n; \\qquad v = 1 \\implies n = d \\mid m',
                reason: 'Recovers the exact solution set (and also proves $\\operatorname{lcm} + \\gcd \\ge m + n$ always).',
              },
            ],
            math: ['(u - 1)(v - 1) = 0 \\implies u = 1 \\text{ or } v = 1 \\implies m \\mid n \\text{ or } n \\mid m'],
            note: 'Factoring $d(u - 1)(v - 1) = 0$ immediately forces $u = 1$ ($m \\mid n$) or $v = 1$ ($n \\mid m$).',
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
    title: 'Titu 104: Coprime Exponents in 5ᵐ + 7ᵐ and 5ⁿ + 7ⁿ',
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
      'Lemma 1.17 handles differences of powers rather than sums $7^m + 5^m$. Multiplying each sum by its conjugate $7^m - 5^m$ converts both terms into differences $7^{2m} - 5^{2m}$ and $7^{2n} - 5^{2n}$, immediately capping $d \\mid 24$, after which parity of $m$ and $n$ separates $d = 12$ from $d = 2$.',
    steps: [
      {
        label: '1. Squaring from sums to differences via Lemma 1.17',
        whyMove: 'Lemma 1.17 works on differences of powers, not sums. Multiply $7^m + 5^m$ by $(7^m - 5^m)$ so $d$ divides $7^{2m} - 5^{2m}$ and $7^{2n} - 5^{2n}$.',
        lines: [
          {
            math: 'd \\mid (7^m + 5^m) \\implies d \\mid (7^m + 5^m)(7^m - 5^m) = 7^{2m} - 5^{2m}',
            reason: 'Any divisor of $7^m + 5^m$ divides every multiple of it (similarly $d \\mid (7^{2n} - 5^{2n})$).',
          },
          {
            math: 'd \\mid \\gcd(7^{2m} - 5^{2m},\\; 7^{2n} - 5^{2n}) = 7^{\\gcd(2m, 2n)} - 5^{\\gcd(2m, 2n)}',
            reason: 'Apply Lem 1.17 (valid since $7 > 5 \\ge 1$ and $\\gcd(7, 5) = 1$).',
          },
          {
            math: '\\gcd(2m, 2n) = 2\\gcd(m, n) = 2 \\implies d \\mid (7^2 - 5^2) = 49 - 25 = 24',
            reason: 'Scaling Law (Thm 1.11(a)) evaluates $\\gcd(2m, 2n) = 2$, capping $d$ to a divisor of $24$.',
            highlight: true,
          },
        ],
        math: [
          'd \\mid (7^m + 5^m) \\mid (7^{2m} - 5^{2m}) \\;\\text{ and }\\; d \\mid (7^n + 5^n) \\mid (7^{2n} - 5^{2n})',
          'd \\mid \\gcd(7^{2m} - 5^{2m},\\; 7^{2n} - 5^{2n}) \\stackrel{\\text{Lem 1.17}}{=} 7^2 - 5^2 = 24',
        ],
        note: 'Two lines of pure Chapter 1 algebra turn an infinite family of exponential sums into a tiny finite candidate list: $d$ must divide $24$.',
        isKeyManipulation: true,
        tag: 'pow57-bez',
        chips: [{ text: '$d \\mid (7^2 - 5^2) = 24$', tone: 'blue', tag: 'pow57-bez' }],
      },
      {
        label: '2. Testing divisibility of 5ᵏ + 7ᵏ by 2, 3, 4, and 8',
        whyMove: 'To see which divisors of $24 = 8 \\cdot 3$ actually divide $5^k + 7^k$, split by whether $k$ is odd or even and factor $25^r - 1$ and $49^r - 1$.',
        lines: [
          {
            math: 'k = 2r + 1 \\;(\\text{odd}):\\; 12 = (5 + 7) \\mid (5^{2r+1} + 7^{2r+1})',
            reason: 'For every odd $k$, $5 + 7 = 12$ divides $5^k + 7^k = (5 + 7)(5^{k-1} - 5^{k-2} \\cdot 7 + \\dots + 7^{k-1})$.',
          },
          {
            math: 'k = 2r + 1:\\; 5^{2r+1} + 7^{2r+1} = 5(25^r - 1) + 7(49^r - 1) + 12 \\implies 8 \\nmid (5^{2r+1} + 7^{2r+1})',
            reason: 'Both $25 - 1 = 24$ and $49 - 1 = 48$ are multiples of $8$, so the sum is a multiple of $8$ plus $12$.',
            highlight: true,
          },
          {
            math: 'k = 2r \\;(\\text{even}):\\; 5^{2r} + 7^{2r} = (25^r - 1) + (49^r - 1) + 2',
            reason: 'Both $25^r - 1$ and $49^r - 1$ are divisible by $24$ (hence by $3, 4,$ and $8$), leaving remainder $2$.',
          },
          {
            math: 'k \\text{ even} \\implies 2 \\mid (5^k + 7^k),\\; 3 \\nmid (5^k + 7^k),\\; 4 \\nmid (5^k + 7^k)',
            reason: 'Adding $2$ to a multiple of $24$ is divisible by $2$, but never by $3$, $4$, or $8$.',
            highlight: true,
          },
        ],
        math: [
          'k \\text{ odd}:\\; 12 \\mid (5^k + 7^k) \\;\\text{ and }\\; 8 \\nmid (5^k + 7^k)',
          'k \\text{ even}:\\; 5^k + 7^k = (\\text{multiple of } 24) + 2 \\implies 2 \\mid (5^k + 7^k),\\; 3, 4 \\nmid (5^k + 7^k)',
        ],
        note: 'In every case $8$ never divides $5^k + 7^k$, so $d \\mid 24$ tightens to $d \\mid 12$. Moreover, $12$ divides $5^k + 7^k$ for odd $k$, whereas even $k$ rules out both $3$ and $4$.',
        isKeyManipulation: true,
        tag: 'pow57-div',
        chips: [{ text: '$8 \\nmid d \\implies d \\mid 12$', tone: 'gold', tag: 'pow57-div' }],
      },
      {
        label: '3. Exact classification by the parity of m and n',
        whyMove: 'From Step 1 ($d \\mid 24$) and Step 2 ($8 \\nmid d$), the upper bound tightens to $d \\mid 12$; now separate the two parity cases for $(m, n)$.',
        lines: [
          {
            math: '\\gcd(m, n) = 1 \\implies m, n \\text{ cannot both be even}',
            reason: 'If both were even, $2$ would divide $\\gcd(m, n)$.',
          },
          {
            math: 'm, n \\text{ both odd} \\implies 12 \\mid d \\;\\land\\; d \\mid 12 \\implies d = 12',
            reason: 'Check $(m, n) = (1, 3)$: $\\gcd(12, 468) = 12$.',
            highlight: true,
          },
          {
            math: '\\text{One of } m, n \\text{ even} \\implies 2 \\mid d,\\; d \\mid 12,\\; 3 \\nmid d,\\; 4 \\nmid d \\implies d = 2',
            reason: 'Check $(m, n) = (1, 2)$: $\\gcd(12, 74) = 2$.',
            highlight: true,
          },
        ],
        math: [
          'd = \\begin{cases} 12 & \\text{if } m, n \\text{ are both odd} \\\\ 2 & \\text{if one of } m, n \\text{ is even} \\end{cases}',
        ],
        note: 'Thus $d = 12$ whenever $m$ and $n$ are both odd, and $d = 2$ whenever one of $m, n$ is even, with zero other possibilities.',
        tag: 'pow57-ans',
        chips: [{ text: '$d = 12$ (both odd), $d = 2$ (one even)', tone: 'green', tag: 'pow57-ans' }],
      },
    ],
    altSolutions: [
      {
        title: 'Alt: Direct Bézout Exponent Cancellation (mx − ny = 1)',
        summary: 'Use Bézout to pick positive $x, y$ with $mx - ny = 1$, eliminate exponents directly using divisibility by $d$, and land directly on $d \\mid 12$ or $d \\mid 2$.',
        steps: [
          {
            label: '1. Relating the exponents via positive Bézout coefficients',
            lines: [
              {
                math: '\\gcd(m, n) = 1 \\implies \\exists\\, x, y \\in \\mathbb{Z}_{>0}:\\; mx - ny = 1',
                reason: 'Shift any Bézout pair $(x_0, y_0)$ by $(nt, mt)$ via Thm 1.12 until both $x, y > 0$.',
              },
              {
                math: 'd \\mid (5^m + 7^m) \\implies d \\mid \\bigl(5^{mx} - (-1)^x 7^{mx}\\bigr), \\qquad d \\mid (7^n + 5^n) \\implies d \\mid \\bigl(7^{ny} - (-1)^y 5^{ny}\\bigr)',
                reason: 'Apply $(u - v) \\mid (u^k - v^k)$ with $(u, v) = (5^m, -7^m)$ for exponent $x$ and $(7^n, -5^n)$ for exponent $y$.',
              },
            ],
            math: [
              '\\gcd(m, n) = 1 \\implies \\exists\\, x, y \\in \\mathbb{Z}_{>0}:\\; mx - ny = 1',
              'd \\mid \\bigl(5^{mx} - (-1)^x 7^{mx}\\bigr), \\qquad d \\mid \\bigl(7^{ny} - (-1)^y 5^{ny}\\bigr)',
            ],
            note: 'Notice $\\gcd(d, 5) = \\gcd(d, 7) = 1$ because any common divisor of $5$ and $5^m + 7^m$ would divide $7^m$, contradicting $\\gcd(5, 7) = 1$ (Lem 1.16(a)).',
          },
          {
            label: '2. Canceling 5ⁿʸ to get d | 12 directly',
            lines: [
              {
                math: '5 \\cdot 5^{ny} - (-1)^{x-y} 7 \\cdot 5^{ny} = \\bigl(5^{mx} - (-1)^x 7^{mx}\\bigr) + (-1)^x 7\\bigl(7^{ny} - (-1)^y 5^{ny}\\bigr)',
                reason: 'Use $mx = ny + 1$; both bracketed pieces are divisible by $d$, so $d$ divides the left side.',
                highlight: true,
              },
              {
                math: 'd \\mid \\bigl(5 - (-1)^{x-y} 7\\bigr) 5^{ny} \\;\\land\\; \\gcd(d, 5^{ny}) = 1 \\xrightarrow{\\text{Thm 1.8(d)}} d \\mid \\bigl(5 - (-1)^{x-y} 7\\bigr) \\in \\{-2, 12\\}',
                reason: 'Any common divisor of $5$ and $5^m + 7^m$ divides $7^m$, contradicting $\\gcd(5, 7) = 1$ (Lem 1.16(a)), so $\\gcd(d, 5^{ny}) = 1$ and Euclid’s Lemma cancels $5^{ny}$ to land on $d \\mid 2$ or $d \\mid 12$.',
              },
            ],
            math: [
              'd \\mid \\bigl(5 - (-1)^{x-y} 7\\bigr) 5^{ny} \\implies d \\mid \\bigl(5 - (-1)^{x-y} 7\\bigr) \\in \\{-2, 12\\}',
            ],
            note: 'This route bypasses $24$ and lands directly on $d \\mid 12$ (or $d \\mid 2$), after which parity of $m$ and $n$ completes the classification.',
            isKeyManipulation: true,
          },
        ],
      },
    ],
    takeaway:
      'Multiplying $a^m + b^m$ by $a^m - b^m$ passes to $a^{2m} - b^{2m}$, where Lemma 1.17 immediately gives a constant bound on the $\\gcd$.',
    pitfall:
      'Do not stop at $d \\mid 24$ (or $d \\mid 12$) without checking every divisor against parity: $8$ never divides $5^k + 7^k$, and $(m, n) = (1, 2)$ gives $\\gcd(12, 74) = 2$ rather than $12$.',
    relations: [
      { kind: 'requires', target: '1/lem-1.17' },
      { kind: 'motivates', target: '1/we-1.25' },
    ],
  },
  {
    id: 'we-1.25',
    chapter: 1,
    badge: 'WE 1.25',
    title: 'MONT & Titu 104: Exact Formula for gcd(aᵐ + 1, aⁿ + 1)',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    source: 'MONT & Titu 104',
    priority: 'essential',
    page: 33,
    statement:
      'Let $a, m, n$ be positive integers, $g = \\gcd(m, n)$, $u = m/g$, and $v = n/g$. Prove that $\\gcd(a^m + 1,\\; a^n + 1) = a^g + 1$ if $u$ and $v$ are both odd; otherwise (when one of $u, v$ is even) it equals $1$ if $a$ is even and $2$ if $a$ is odd.',
    hint:
      'Factor out $g = \\gcd(m, n)$ by setting $A = a^g$, $u = m/g$, and $v = n/g$. Embed $A^u + 1$ and $A^v + 1$ into $A^{2u} - 1$ and $A^{2v} - 1$ to show $d \\mid (A^2 - 1)$, then split by the parities of $u$ and $v$.',
    keyIdea:
      'After absorbing $g = \\gcd(m, n)$ into $A = a^g$, the reduced exponents $u = m/g$ and $v = n/g$ are coprime. Passing to $A^{2u} - 1$ and $A^{2v} - 1$ lets Lemma 1.17 force $d \\mid (A^2 - 1)$, after which peeling off an even power of $A$ minus $1$ splits cleanly by the parity of $u$.',
    steps: [
      {
        label: '1. Handling a = 1 and absorbing g into A = aᵍ',
        whyMove: 'Factor $g = \\gcd(m, n)$ out of both exponents first so the remaining exponents $u, v$ are coprime.',
        lines: [
          {
            math: 'a = 1 \\implies \\gcd(1^m + 1,\\; 1^n + 1) = \\gcd(2, 2) = 2',
            reason: 'Matches every branch for $a = 1$ (since $1^g + 1 = 2$ and $a = 1$ is odd).',
          },
          {
            math: 'a \\ge 2:\\; A := a^g \\ge 2, \\quad u = \\frac{m}{g},\\; v = \\frac{n}{g} \\;(\\gcd(u, v) = 1), \\quad d := \\gcd(A^u + 1,\\; A^v + 1)',
            reason: 'By Thm 1.8(b), $\\gcd(u, v) = 1$, so $u$ and $v$ cannot both be even.',
            highlight: true,
          },
        ],
        math: [
          'a = 1 \\implies d = \\gcd(1^m + 1,\\; 1^n + 1) = \\gcd(2, 2) = 2',
          'a \\ge 2:\\; A = a^g \\ge 2, \\quad u = \\frac{m}{g},\\; v = \\frac{n}{g} \\quad (\\gcd(u, v) = 1), \\quad d = \\gcd(A^u + 1,\\; A^v + 1)',
        ],
        note: 'Setting $A = a^g$ reduces the general problem to coprime exponents $(u, v)$ with base $A \\ge 2$, leaving only two parity cases: both odd, or one even and one odd.',
        tag: 'plus-norm',
        chips: [{ text: '$A = a^g \\ge 2,\\; \\gcd(u,v) = 1$', tone: 'blue', tag: 'plus-norm' }],
      },
      {
        label: '2. Proving d | (A² − 1) via Lemma 1.17',
        whyMove: 'Just as in WE 1.24, multiply $A^u + 1$ by $(A^u - 1)$ to convert sums into differences where Lemma 1.17 applies.',
        lines: [
          {
            math: 'd \\mid (A^u + 1) \\mid (A^u + 1)(A^u - 1) = A^{2u} - 1, \\qquad d \\mid (A^{2v} - 1)',
            reason: 'Both $A^{2u} - 1$ and $A^{2v} - 1$ are multiples of $d$.',
          },
          {
            math: 'd \\mid \\gcd(A^{2u} - 1,\\; A^{2v} - 1) \\stackrel{\\text{Lem 1.17}}{=} A^{\\gcd(2u, 2v)} - 1 = A^2 - 1',
            reason: 'Since $A \\ge 2$ and $\\gcd(2u, 2v) = 2\\gcd(u, v) = 2$, Lemma 1.17 forces $d \\mid (A^2 - 1)$.',
            highlight: true,
          },
        ],
        math: [
          'd \\mid (A^{2u} - 1) \\;\\land\\; d \\mid (A^{2v} - 1) \\implies d \\mid \\gcd(A^{2u} - 1,\\; A^{2v} - 1) = A^2 - 1',
        ],
        note: 'Knowing $d \\mid (A^2 - 1)$ means $d$ divides $A^m - 1$ for every even exponent, since $A^2 - 1$ divides every difference of an even power of $A$ and $1$, resolving both parity cases in two lines.',
        isKeyManipulation: true,
        tag: 'plus-lift',
        chips: [{ text: '$d \\mid (A^2 - 1)$', tone: 'gold', tag: 'plus-lift' }],
      },
      {
        label: '3. Case 1: u and v both odd',
        whyMove: 'Since $u$ is odd, $u - 1$ is even; peel off $A(A^{u-1} - 1)$ from $A^u + 1$ so the piece divisible by $A^2 - 1$ drops out.',
        lines: [
          {
            math: 'u \\text{ odd} \\implies 2 \\mid (u - 1), \\qquad A^u + 1 = A(A^{u-1} - 1) + (A + 1)',
            reason: 'Check by expanding: $A^u - A + A + 1 = A^u + 1$.',
          },
          {
            math: 'd \\mid (A^2 - 1) \\mid (A^{u-1} - 1) \\;\\land\\; d \\mid (A^u + 1) \\implies d \\mid (A + 1)',
            reason: 'Subtracting $A(A^{u-1} - 1)$ from $A^u + 1$ via Thm 1.5(g) forces $d \\mid (A + 1)$.',
            highlight: true,
          },
          {
            math: 'u, v \\text{ odd} \\implies (A + 1) \\mid (A^u + 1) \\;\\land\\; (A + 1) \\mid (A^v + 1) \\implies (A + 1) \\mid d',
            reason: 'Because $u$ is odd, $A^u + 1 = (A + 1)(A^{u-1} - A^{u-2} + \\dots + 1)$ (and identically for $v$).',
          },
          {
            math: 'd \\mid (A + 1) \\;\\land\\; (A + 1) \\mid d \\implies d = A + 1 = a^g + 1',
            reason: 'Mutual divisibility of positive integers (Thm 1.5(e)) yields $d = a^g + 1$.',
            highlight: true,
          },
        ],
        math: [
          'u \\text{ odd} \\implies A^u + 1 = A(A^{u-1} - 1) + (A + 1) \\implies d \\mid (A + 1)',
          '(A + 1) \\mid (A^u + 1),\\; (A + 1) \\mid (A^v + 1) \\implies (A + 1) \\mid d \\implies d = A + 1 = a^g + 1',
        ],
        note: 'When $u = m/g$ and $v = n/g$ are both odd (meaning the exact same power of $2$ divides $m$ and $n$), $d$ equals $a^g + 1$.',
        isKeyManipulation: true,
        tag: 'plus-case1',
        chips: [
          { text: '$A^u + 1 = A(A^{u-1} - 1) + (A + 1)$', tone: 'green', tag: 'plus-case1' },
          { text: 'Both odd $\\Rightarrow a^g + 1$', tone: 'blue', tag: 'plus-case1' },
        ],
      },
      {
        label: '4. Case 2: one of u, v is even',
        whyMove: 'Take the even exponent $u$ and rewrite $A^u + 1 = (A^u - 1) + 2$ so $d \\mid (A^2 - 1)$ immediately traps $d \\mid 2$.',
        lines: [
          {
            math: '\\text{WLOG } 2 \\mid u:\\; A^u + 1 = (A^u - 1) + 2',
            reason: 'Split $A^u + 1$ around $A^u - 1$, which is divisible by $A^2 - 1$ since $u$ is even.',
          },
          {
            math: 'd \\mid (A^2 - 1) \\mid (A^u - 1) \\;\\land\\; d \\mid (A^u + 1) \\implies d \\mid 2',
            reason: 'Subtracting via Thm 1.5(g) forces $d \\in \\{1, 2\\}$.',
            highlight: true,
          },
          {
            math: 'a \\text{ even} \\implies A = a^g \\text{ even} \\implies A^u + 1 \\text{ odd} \\implies d = 1',
            reason: 'When $a$ is even, $A = a^g$ is even, so $A^u + 1$ is odd and cannot share a factor of $2$.',
            highlight: true,
          },
          {
            math: 'a \\text{ odd} \\implies A = a^g \\text{ odd} \\implies A^u + 1,\\; A^v + 1 \\text{ even} \\implies d = 2',
            reason: 'When $a$ is odd, both $A^u + 1$ and $A^v + 1$ are even, so $2$ divides their $\\gcd$ and forces $d = 2$.',
            highlight: true,
          },
        ],
        math: [
          '2 \\mid u \\implies A^u + 1 = (A^u - 1) + 2 \\implies d \\mid 2',
          'd = \\begin{cases} a^g + 1 & (u, v \\text{ both odd}) \\\\ 1 & (\\text{one even, } a \\text{ even}) \\\\ 2 & (\\text{one even, } a \\text{ odd}) \\end{cases}',
        ],
        note: 'When one of $m/g, n/g$ is even (different powers of $2$ divide $m$ and $n$), $d$ collapses to $1$ for even $a$ and $2$ for odd $a$.',
        isKeyManipulation: true,
        tag: 'plus-cases',
        chips: [
          { text: '$d \\mid 2$', tone: 'gold', tag: 'plus-cases' },
          { text: 'One even $\\Rightarrow 1$ or $2$', tone: 'violet', tag: 'plus-cases' },
        ],
      },
    ],
    altSolutions: [
      {
        title: "Alt: Direct Bézout Exponent Cancellation (ux − vy = 1)",
        summary: "After setting $A = a^g$ with coprime reduced exponents $u, v$, choose positive $x, y$ satisfying $ux - vy = 1$ and cancel exponents directly using $(A^u + 1) \\mid (A^{ux} - (-1)^x)$.",
        steps: [
          {
            label: "1. Form a positive Bézout equation ux − vy = 1",
            lines: [
              {
                math: "a = 1 \\implies d = \\gcd(2, 2) = 2; \\qquad a \\ge 2:\\; A := a^g \\ge 2,\\; d := \\gcd(A^u + 1,\\; A^v + 1)",
                reason: "Verify $a = 1$ directly (matches every branch), then absorb $g = \\gcd(m, n)$ into $A = a^g$.",
              },
              {
                math: "g = \\gcd(m, n),\\; u = \\frac{m}{g},\\; v = \\frac{n}{g} \\implies \\exists\\, x, y \\in \\mathbb{Z}_{>0}:\\; ux - vy = 1",
                reason: "Since $\\gcd(u, v) = 1$, shift a Bézout pair via Thm 1.12 until both $x$ and $y$ are positive.",
              },
            ],
            math: [
              "g = \\gcd(m, n),\\; u = \\frac{m}{g},\\; v = \\frac{n}{g} \\implies \\exists\\, x, y \\in \\mathbb{Z}_{>0}:\\; ux - vy = 1"
            ],
            note: "Having $ux = vy + 1$ with positive $x, y$ lets us relate $A^{ux}$ directly to $A^{vy} \\cdot A$.",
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
            label: "2. Deduce d | (A − (−1)ˣ⁻ʸ) directly",
            lines: [
              {
                math: "d \\mid (A^u + 1) \\mid \\bigl(A^{ux} - (-1)^x\\bigr), \\qquad d \\mid (A^v + 1) \\mid \\bigl(A^{vy} - (-1)^y\\bigr)",
                reason: "Apply $(X - Y) \\mid (X^k - Y^k)$ with $X = A^u, Y = -1$ (and $X = A^v, Y = -1$).",
              },
              {
                math: "A^{ux} - (-1)^x = A\\bigl(A^{vy} - (-1)^y\\bigr) + (-1)^y\\bigl(A - (-1)^{x-y}\\bigr) \\implies d \\mid \\bigl(A - (-1)^{x-y}\\bigr)",
                reason: "Since $d$ divides $A^{ux} - (-1)^x$ and $A^{vy} - (-1)^y$, Thm 1.5(g) forces $d \\mid (A - (-1)^{x-y})$.",
                highlight: true,
              },
            ],
            math: [
              "A^{ux} - (-1)^x = A\\bigl(A^{vy} - (-1)^y\\bigr) + (-1)^y\\bigl(A - (-1)^{x-y}\\bigr) \\implies d \\mid \\bigl(A - (-1)^{x-y}\\bigr)"
            ],
            note: "Without squaring to $A^2 - 1$, $d$ immediately divides either $A + 1$ (if $x - y$ is odd) or $A - 1$ (if $x - y$ is even).",
            isKeyManipulation: true,
            tag: "we-1.25-alt-2",
            chips: [
              {
                text: "$d \\mid (A - (-1)^{x-y})$",
                tone: "gold",
                tag: "we-1.25-alt-2"
              }
            ]
          },
          {
            label: "3. Read off both parity cases from ux − vy = 1",
            lines: [
              {
                math: "u, v \\text{ odd} \\implies x - y \\text{ odd (since } ux - vy = 1\\text{)} \\implies d \\mid (A + 1) \\implies d = A + 1 = a^g + 1",
                reason: "Because $u, v$ are odd, $A + 1$ also divides both $A^u + 1$ and $A^v + 1$.",
              },
              {
                math: "\\text{WLOG } u \\text{ even, } v \\text{ odd} \\implies d \\mid (A \\pm 1) \\mid (A^u - 1) \\;\\land\\; d \\mid (A^u + 1) \\implies d \\mid 2",
                reason: "Since $u$ is even and $A \\ge 2$, both $A - 1$ and $A + 1$ divide $A^u - 1$; subtracting from $A^u + 1$ forces $d \\mid 2$, giving $d = 1$ for even $a$ and $d = 2$ for odd $a$.",
                highlight: true,
              },
            ],
            math: [
              "u, v \\text{ odd} \\implies x - y \\text{ odd} \\implies d = A + 1 = a^g + 1",
              "u \\text{ even, } v \\text{ odd} \\implies d \\mid (A^u - 1) \\;\\land\\; d \\mid (A^u + 1) \\implies d \\mid 2"
            ],
            note: "Checking the parity of $a$ when $d \\mid 2$ gives $1$ for even $a$ and $2$ for odd $a$, matching the main proof.",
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
      'Once $d \\mid (A^2 - 1)$ is obtained via Lemma 1.17, parity decides everything: both $m/g, n/g$ odd yields $d = a^g + 1$, whereas one even yields $1$ (if $a$ is even) or $2$ (if $a$ is odd).',
    pitfall:
      'Do not assume $\\gcd(a^m + 1, a^n + 1) = a^{\\gcd(m, n)} + 1$ by analogy with $a^m - 1$: that formula holds only when $m/g$ and $n/g$ are both odd (i.e., the same power of $2$ divides $m$ and $n$); for $a = 2, m = 2, n = 1$, $\\gcd(5, 3) = 1 \\neq 2^1 + 1$.',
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
        whyMove: 'Because $z$ has coefficient $1$, eliminate $z$ immediately: each valid pair $(x, y)$ determines one unique positive integer $z$.',
        lines: [
          {
            math: 'z = ab - ax - by > 0 \\iff ax + by < ab \\qquad (x, y \\in \\mathbb{Z}_{>0})',
            reason: 'Counting valid triples $(x, y, z)$ is identical to counting positive integer pairs $(x, y)$ strictly below the line $ax + by = ab$.',
            highlight: true,
          },
        ],
        math: [
          'z = ab - ax - by > 0 \\iff ax + by < ab \\quad (x, y \\in \\mathbb{Z}_{>0})',
        ],
        note: 'Eliminating $z$ drops the problem from three variables into the $xy$-plane: count lattice points in the first quadrant strictly below the diagonal from $(0, a)$ to $(b, 0)$.',
        tag: 'pairs',
        chips: [{ text: '$z = ab - ax - by > 0$', tone: 'blue', tag: 'pairs' }],
      },
      {
        label: '2. Bounding (x, y) inside an open rectangle',
        lines: [
          {
            math: 'y \\ge 1 \\;\\land\\; ax + by < ab \\implies ax < ab - b < ab \\implies 1 \\le x \\le b - 1',
            reason: 'Divide $ax < ab$ by $a > 0$ (and symmetrically $1 \\le y \\le a - 1$).',
          },
          {
            math: 'R := \\{(x, y) \\in \\mathbb{Z}^2 : 1 \\le x \\le b - 1,\\; 1 \\le y \\le a - 1\\}, \\qquad |R| = (a - 1)(b - 1)',
            reason: 'Every candidate pair sits inside this $(b - 1) \\times (a - 1)$ grid (which is empty if $a = 1$ or $b = 1$, giving $0$).',
            highlight: true,
          },
        ],
        math: [
          'ax + by < ab \\; (x, y \\ge 1) \\implies ax < ab - b < ab \\implies x \\le b - 1 \\quad (\\text{similarly } y \\le a - 1)',
          'R := \\{(x, y) \\in \\mathbb{Z}^2 : 1 \\le x \\le b - 1,\\; 1 \\le y \\le a - 1\\}, \\qquad |R| = (a - 1)(b - 1)',
        ],
        note: 'Putting all $(a - 1)(b - 1)$ interior rectangle points on the table lets us exploit exact symmetry across the diagonal $ax + by = ab$.',
        tag: 'rect',
        chips: [{ text: '$|R| = (a-1)(b-1)$', tone: 'blue', tag: 'rect' }],
      },
      {
        label: '3. Pairing off-diagonal points by 180° reflection',
        whyMove: 'Rotate the rectangle $R$ by $180^\\circ$ around its center $(b/2, a/2)$: every point strictly below the diagonal pairs with one strictly above it.',
        lines: [
          {
            math: '(x, y) \\longleftrightarrow (b - x,\\; a - y)',
            reason: 'Since $1 \\le x \\le b - 1 \\iff 1 \\le b - x \\le b - 1$, this reflection stays inside $R$ and is its own inverse.',
          },
          {
            math: 'ax + by = S \\implies a(b - x) + b(a - y) = 2ab - S',
            reason: 'So $S < ab \\iff 2ab - S > ab$: below-diagonal and above-diagonal points have equal counts.',
            highlight: true,
          },
          {
            math: '\\#\\{\\text{below}\\} = \\frac{|R| - \\#\\{\\text{on diagonal}\\}}{2}',
            reason: 'Subtract the diagonal points (which map to diagonal points), then halve.',
          },
        ],
        math: [
          '(x, y) \\longleftrightarrow (b - x,\\; a - y) \\in R',
          'ax + by = S \\implies a(b - x) + b(a - y) = 2ab - S',
          '\\#\\{\\text{below}\\} = \\frac{\\text{total points} - \\text{points on the line}}{2}',
        ],
        note: 'Half-turn symmetry avoids messy floor sums completely: once we count how many points of $R$ land directly on the diagonal $ax + by = ab$, we just subtract and divide by $2$.',
        isKeyManipulation: true,
        tag: 'pair',
        chips: [{ text: '$a(b-x)+b(a-y)=2ab-S$', tone: 'violet', tag: 'pair' }],
      },
      {
        label: '4. Counting diagonal points and evaluating the formula',
        whyMove: 'Factor out $d = \\gcd(a, b)$ from $ax + by = ab$ using $a\' = a/d, b\' = b/d$ so Euclid’s Lemma pins down every integer point on the diagonal.',
        lines: [
          {
            math: 'd = \\gcd(a, b), \\qquad a\' = \\frac{a}{d},\\; b\' = \\frac{b}{d} \\quad (\\gcd(a\', b\') = 1)',
            reason: 'Normalize via Thm 1.8(b).',
          },
          {
            math: 'ax + by = ab \\implies ax = b(a - y) \\xrightarrow{\\div d} a\' x = b\'(a - y) \\xrightarrow{\\text{Thm 1.8(d)}} b\' \\mid x',
            reason: 'Since $\\gcd(a\', b\') = 1$, Euclid’s Lemma forces $x$ to be a multiple of $b\'$.',
          },
          {
            math: '1 \\le x \\le d b\' - 1 \\implies x \\in \\{b\',\\; 2b\',\\; \\dots,\\; (d - 1)b\'\\}, \\qquad y = a - a\'\\!\\left(\\frac{x}{b\'}\\right)',
            reason: 'Exactly $d - 1$ multiples of $b\'$ fit inside $1 \\le x \\le b - 1$, each giving a valid $y \\in \\{1, \\dots, a - 1\\}$.',
          },
          {
            math: '\\text{Answer} = \\frac{(a - 1)(b - 1) - (\\gcd(a, b) - 1)}{2}',
            reason: 'Check $(a, b) = (4, 6)$: $d = 2$ (diagonal point $(3, 2)$), giving $(15 - 1)/2 = 7$; and for $a = 1$ or $b = 1$, $d = 1$ gives $0$.',
            highlight: true,
          },
        ],
        math: [
          'd = \\gcd(a, b), \\quad a\' = \\frac{a}{d},\\; b\' = \\frac{b}{d} \\quad (\\gcd(a\', b\') = 1)',
          'ax = b(a - y) \\implies a\' x = b\'(a - y) \\implies b\' \\mid x',
          'x \\in \\{b\',\\; 2b\',\\; \\dots,\\; (d - 1)b\'\\} \\implies d - 1 \\text{ points on line}',
          '\\text{Answer} = \\frac{(a - 1)(b - 1) - (\\gcd(a, b) - 1)}{2}',
        ],
        note: 'Boundary check: when $a = 1$ (so $d = 1$), the formula gives $(0 - 0)/2 = 0$, matching that $x + by < b$ has no positive integer solution.',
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
            lines: [
              {
                math: "0 < y < a - \\frac{a}{b}x \\implies N_x = \\begin{cases} a - \\frac{ax}{b} - 1 & \\text{if } b \\mid ax, \\\\ \\left\\lfloor a - \\frac{ax}{b} \\right\\rfloor & \\text{if } b \\nmid ax \\end{cases}",
                reason: "When $b \\mid ax$, the endpoint $a - ax/b$ is an integer on the diagonal and must be excluded; otherwise the floor counts every integer strictly below it.",
                highlight: true,
              },
            ],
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
            lines: [
              {
                math: "b \\mid ax \\implies N_x + N_{b-x} = \\left(a - \\frac{ax}{b} - 1\\right) + \\left(\\frac{ax}{b} - 1\\right) = a - 2",
                reason: "Both mirror columns hit an integer point on the diagonal.",
              },
              {
                math: "b \\nmid ax \\implies N_x + N_{b-x} = \\left\\lfloor a - \\frac{ax}{b} \\right\\rfloor + \\left\\lfloor \\frac{ax}{b} \\right\\rfloor = a - 1",
                reason: "For any non-integer $u$, $\\lfloor a - u \\rfloor + \\lfloor u \\rfloor = a - 1$.",
                highlight: true,
              },
            ],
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
            lines: [
              {
                math: "b \\mid ax \\iff (b/d) \\mid x \\quad (1 \\le x \\le b - 1) \\implies d - 1 \\text{ diagonal columns}",
                reason: "Dividing $b \\mid ax$ by $d = \\gcd(a, b)$ uses Euclid’s Lemma (Thm 1.8(d)).",
              },
              {
                math: "2T = \\sum_{x=1}^{b-1} (N_x + N_{b-x}) = (b - 1)(a - 1) - (d - 1) \\implies T = \\frac{(a - 1)(b - 1) - (d - 1)}{2}",
                reason: "Each of the $b - 1$ columns averages $(a - 1)/2$ points, minus $1/2$ for each of the $d - 1$ diagonal hits.",
                highlight: true,
              },
            ],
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
        whyMove: 'Start with the ordinary Division Algorithm (Thm 1.3), which places $r_0$ inside $[0, |b|)$. Whenever $r_0$ sits in the upper half $(|b|/2, |b|)$, sliding it down by $|b|$ lands inside $(-|b|/2, 0)$ while an offsetting step of $\\pm 1$ on $q_0$ keeps $bq + r = a$ intact.',
        lines: [
          {
            math: 'a = bq_0 + r_0 \\qquad (0 \\le r_0 < |b|)',
            reason: 'Standard Division Algorithm (Thm 1.3).',
          },
          {
            math: '\\text{Case } r_0 \\le \\frac{|b|}{2}:\\quad (q, r) := (q_0,\\; r_0)',
            reason: 'Already sits inside $(-|b|/2,\\; |b|/2]$ with no adjustment needed.',
          },
          {
            math: '\\text{Case } r_0 > \\frac{|b|}{2}:\\quad r := r_0 - |b| \\in \\left(-\\frac{|b|}{2},\\; 0\\right), \\qquad q := \\begin{cases} q_0 + 1 & (b > 0) \\\\ q_0 - 1 & (b < 0) \\end{cases}',
            reason: 'Notice $bq = bq_0 + |b|$ in both sign cases, so $bq + r = (bq_0 + |b|) + (r_0 - |b|) = a$.',
            highlight: true,
          },
        ],
        math: [
          'a = bq_0 + r_0, \\quad 0 \\le r_0 < |b|',
          '\\text{If } r_0 > \\frac{|b|}{2}:\\; r = r_0 - |b| \\in \\left(-\\frac{|b|}{2}, 0\\right),\\; bq = bq_0 + |b|',
        ],
        note: 'Shifting $r_0$ down by $|b|$ whenever $r_0 > |b|/2$ lands cleanly inside $(-|b|/2, 0)$, while shifting $q_0$ by $+1$ (for $b > 0$) or $-1$ (for $b < 0$) keeps $bq + r = a$ exact.',
        isKeyManipulation: true,
        tag: 'lar-shift',
        chips: [{ text: '$-|b|/2 < r \\le |b|/2$', tone: 'blue', tag: 'lar-shift' }],
      },
      {
        label: '2. Uniqueness from the strict left endpoint',
        whyMove: 'Compare two representations $bq_1 + r_1 = bq_2 + r_2$: the distance $|r_2 - r_1|$ between two points in $(-|b|/2, |b|/2]$ is strictly less than $|b|$.',
        lines: [
          {
            math: 'bq_1 + r_1 = bq_2 + r_2 \\implies b(q_1 - q_2) = r_2 - r_1 \\implies |b|\\cdot|q_1 - q_2| = |r_2 - r_1|',
            reason: 'Isolate the multiples of $b$ on the left and take absolute values.',
          },
          {
            math: '-\\frac{|b|}{2} < r_1, r_2 \\le \\frac{|b|}{2} \\implies |r_2 - r_1| < \\frac{|b|}{2} - \\left(-\\frac{|b|}{2}\\right) = |b|',
            reason: 'Because $-|b|/2$ is excluded, $r_1$ and $r_2$ cannot stand a full distance $|b|$ apart.',
            highlight: true,
          },
          {
            math: '|b|\\cdot|q_1 - q_2| < |b| \\implies |q_1 - q_2| < 1 \\implies q_1 = q_2 \\implies r_1 = r_2',
            reason: 'The only nonnegative integer strictly below $1$ is $0$.',
          },
        ],
        math: [
          'bq_1 + r_1 = bq_2 + r_2 \\implies |b|\\cdot|q_1 - q_2| = |r_2 - r_1| < \\frac{|b|}{2} - \\left(-\\frac{|b|}{2}\\right) = |b|',
          '\\therefore\\; q_1 = q_2 \\;\\text{ and }\\; r_1 = r_2',
        ],
        note: 'Because the left endpoint $-|b|/2$ is strict while $+|b|/2$ is inclusive, two valid remainders can never differ by $|b|$, forcing $q_1 = q_2$ and $r_1 = r_2$.',
        isKeyManipulation: true,
        tag: 'lar-uniq',
        chips: [{ text: '$|r_2 - r_1| < |b|$', tone: 'gold', tag: 'lar-uniq' }],
      },
      {
        label: '3. Numerical evaluations',
        lines: [
          {
            math: '(-23, 5):\\; -23 = 5(-5) + 2 \\qquad (-2.5 < 2 \\le 2.5) \\implies (q, r) = (-5, 2)',
            reason: 'Standard remainder $r_0 = 2$ already satisfies $2 \\le 2.5$, so no shift is needed.',
          },
          {
            math: '(47, -10):\\; 47 = (-10)(-4) + 7 = (-10)(-5) + (-3) \\qquad (-5 < -3 \\le 5) \\implies (q, r) = (-5, -3)',
            reason: 'Here $b = -10 < 0$ and $r_0 = 7 > 5$, so shift $r = 7 - 10 = -3$ and $q = -4 - 1 = -5$.',
            highlight: true,
          },
        ],
        math: [
          '(-23, 5): \\quad -23 = 5(-5) + 2 \\quad (-2.5 < 2 \\le 2.5) \\implies (q, r) = (-5, 2)',
          '(47, -10): \\quad 47 = (-10)(-4) + 7 = (-10)(-5) + (-3) \\quad (-5 < -3 \\le 5) \\implies (q, r) = (-5, -3)',
        ],
        note: 'Check both directly: $5(-5) + 2 = -23$ with $2 \\in (-2.5, 2.5]$, and $(-10)(-5) + (-3) = 50 - 3 = 47$ with $-3 \\in (-5, 5]$.',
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
      'Start from $\\gcd(a, b) = \\gcd(a - b, b)$ and repeatedly subtract the smaller expression from the larger one until the variable $n$ vanishes.',
    keyIdea:
      'By linearity in Thm 1.5(g), the pairs $(a, b)$ and $(a - b, b)$ share the exact same common divisors, giving $\\gcd(a, b) = \\gcd(a - b, b)$ and by repetition $\\gcd(a, b) = \\gcd(a - qb, b)$. Applying this step by step reduces the leading coefficient of $n$ down to a constant.',
    steps: [
      {
        label: '1. Subtraction rule and shifted integers (a)',
        whyMove: 'First justify $\\gcd(a, b) = \\gcd(a - b, b)$ directly from the linearity law in Thm 1.5(g), so we can reduce every pair purely by subtraction.',
        lines: [
          {
            math: 'd \\mid a,\\; d \\mid b \\implies d \\mid (a - b),\\; d \\mid b; \\qquad d \\mid (a - b),\\; d \\mid b \\implies d \\mid \\bigl((a - b) + b\\bigr) = a',
            reason: 'Both directions follow from Thm 1.5(g), so $(a, b)$ and $(a - b, b)$ have identical common divisors.',
          },
          {
            math: '\\gcd(a, b) = \\gcd(a - b,\\; b) \\xrightarrow{\\text{repeat } q \\text{ times}} \\gcd(a, b) = \\gcd(a - qb,\\; b)',
            reason: 'Subtracting $b$ from $a$ repeatedly never changes the $\\gcd$.',
            highlight: true,
          },
          {
            math: '\\gcd(n + k,\\; n) = \\gcd\\bigl((n + k) - n,\\; n\\bigr) = \\gcd(k,\\; n) \\mid k',
            reason: 'For $k = 1$, this proves consecutive integers $(n, n + 1)$ are always coprime.',
          },
        ],
        math: [
          'd \\mid a,\\; d \\mid b \\iff d \\mid (a - b),\\; d \\mid b \\implies \\gcd(a, b) = \\gcd(a - b, b)',
          '\\gcd(n + k,\\; n) = \\gcd\\big((n + k) - n,\\; n\\big) = \\gcd(k,\\; n) \\mid k',
        ],
        note: 'Using only Thm 1.5(g), subtracting one entry from the other preserves the exact greatest common divisor, proving part (a) in one subtraction.',
        tag: 'lin-a',
        chips: [{ text: '$\\gcd(a, b) = \\gcd(a - b, b)$', tone: 'blue', tag: 'lin-a' }],
      },
      {
        label: '2. Repeated subtraction for (b)',
        whyMove: 'Compare leading coefficients $9n$ and $2n$: subtract $2n + 1$ four times from $9n + 4$ to drop $9n$ down to $n$.',
        lines: [
          {
            math: '\\gcd(9n + 4,\\; 2n + 1) = \\gcd\\bigl((9n + 4) - 4(2n + 1),\\; 2n + 1\\bigr) = \\gcd(n,\\; 2n + 1)',
            reason: 'Subtracting $4(2n + 1) = 8n + 4$ cancels the constant $4$ and drops $9n$ to $n$.',
          },
          {
            math: '\\gcd(2n + 1,\\; n) = \\gcd\\bigl((2n + 1) - 2n,\\; n\\bigr) = \\gcd(1,\\; n) = 1',
            reason: 'Subtract $n$ twice from $2n + 1$ to land directly on $1$.',
            highlight: true,
          },
        ],
        math: [
          '\\gcd(9n + 4,\\; 2n + 1) = \\gcd\\big((9n + 4) - 4(2n + 1),\\; 2n + 1\\big) = \\gcd(n,\\; 2n + 1)',
          '\\gcd(2n + 1,\\; n) = \\gcd\\big((2n + 1) - 2n,\\; n\\big) = \\gcd(1,\\; n) = 1',
        ],
        note: 'Every step preserves the exact greatest common divisor without scaling either entry, proving $\\gcd(2n + 1, 9n + 4) = 1$ for every integer $n$.',
        isKeyManipulation: true,
        tag: 'lin-b',
        chips: [{ text: '$(9n+4, 2n+1) \\to (n, 2n+1) \\to (1, n)$', tone: 'gold', tag: 'lin-b' }],
      },
      {
        label: '3. Repeated subtraction for (c)',
        whyMove: 'Run the exact same coefficient countdown on $(7n + 3, 5n + 2)$: watch the $n$-coefficients shrink $7 \\to 5 \\to 2 \\to 1 \\to 0$.',
        lines: [
          {
            math: '\\gcd(7n + 3,\\; 5n + 2) = \\gcd\\bigl((7n + 3) - (5n + 2),\\; 5n + 2\\bigr) = \\gcd(2n + 1,\\; 5n + 2)',
            reason: 'Subtract $5n + 2$ once from $7n + 3$.',
          },
          {
            math: '\\gcd(5n + 2,\\; 2n + 1) = \\gcd\\bigl((5n + 2) - 2(2n + 1),\\; 2n + 1\\bigr) = \\gcd(n,\\; 2n + 1)',
            reason: 'Subtract $2n + 1$ twice from $5n + 2$.',
          },
          {
            math: '\\gcd(2n + 1,\\; n) = \\gcd\\bigl((2n + 1) - 2n,\\; n\\bigr) = \\gcd(1,\\; n) = 1',
            reason: 'Subtract $n$ twice from $2n + 1$, finishing at $\\gcd(1, n) = 1$.',
            highlight: true,
          },
        ],
        math: [
          '\\gcd(7n + 3,\\; 5n + 2) = \\gcd\\big((7n + 3) - (5n + 2),\\; 5n + 2\\big) = \\gcd(2n + 1,\\; 5n + 2)',
          '\\gcd(5n + 2,\\; 2n + 1) = \\gcd\\big((5n + 2) - 2(2n + 1),\\; 2n + 1\\big) = \\gcd(n,\\; 2n + 1)',
          '\\gcd(2n + 1,\\; n) = \\gcd\\big((2n + 1) - 2n,\\; n\\big) = \\gcd(1,\\; n) = 1',
        ],
        note: 'Three subtractions collapse $(7n + 3, 5n + 2)$ straight to $(1, n)$, proving $\\gcd(5n + 2, 7n + 3) = 1$ for all integers $n$.',
        isKeyManipulation: true,
        tag: 'lin-c',
        chips: [{ text: '$(7n+3, 5n+2) \\to (2n+1, 5n+2) \\to (n, 2n+1) \\to (1, n)$', tone: 'green', tag: 'lin-c' }],
      },
    ],
    takeaway:
      'Repeatedly subtracting multiples of the smaller linear form from the larger via $\\gcd(a, b) = \\gcd(a - b, b)$ preserves the exact greatest common divisor at every step and strips linear pairs $(an + b, cn + d)$ down to a constant.',
    pitfall:
      'Always subtract a multiple of one entry from the other without scaling the entry you are reducing: replacing $\\gcd(a, b)$ by $\\gcd(ka - b, b)$ for $|k| > 1$ can introduce extra common factors shared by $k$ and $b$.\n\nAlso remember that stopping at a divisibility bound $d \\mid C$ does not force $d = C$: for example, $\\gcd(2n + 3, 4n + 2) = \\gcd(2n + 3, -4) = \\gcd(2n + 3, 4) = 1$ because $2n + 3$ is always odd.',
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
        whyMove: 'Add $(a + b)$ and $(a - b)$ to cancel $b$, then subtract them to cancel $a$; once $d$ divides both $2a$ and $2b$, use Scaling Law (Thm 1.11(a)).',
        lines: [
          {
            math: 'd := \\gcd(a + b,\\; a - b) \\implies d \\mid \\bigl((a + b) + (a - b)\\bigr) = 2a',
            reason: 'Adding the two expressions cancels $b$ (Thm 1.5(g)).',
          },
          {
            math: 'd \\mid \\bigl((a + b) - (a - b)\\bigr) = 2b',
            reason: 'Subtracting cancels $a$ (Thm 1.5(g)).',
          },
          {
            math: 'd \\mid \\gcd(2a, 2b) = 2\\gcd(a, b) = 2 \\implies d \\in \\{1, 2\\}',
            reason: 'Thm 1.8(e) and Thm 1.11(a) force $d \\mid 2$ ($d = 2$ when $a, b$ are both odd; $d = 1$ otherwise).',
            highlight: true,
          },
        ],
        math: ['d = \\gcd(a+b, a-b) \\implies d \\mid (a+b)+(a-b) = 2a \\;\\land\\; d \\mid (a+b)-(a-b) = 2b', 'd \\mid \\gcd(2a, 2b) = 2\\gcd(a, b) = 2 \\implies d \\in \\{1, 2\\}'],
        note: 'Because $\\gcd(a, b) = 1$, $a$ and $b$ cannot both be even, so $d = 2$ occurs precisely when $a$ and $b$ are both odd (e.g., $(1, 3) \\to \\gcd(4, -2) = 2$), and $d = 1$ when they have opposite parity.',
        tag: 'form-a',
        chips: [{ text: '$d \\mid \\gcd(2a,2b) = 2$', tone: 'blue', tag: 'form-a' }],
      },
      {
        label: '2. Symmetric linear pair (b)',
        whyMove: 'To cancel $b$ between $2a + b$ and $a + 2b$, double the first and subtract the second; then do the symmetric move to cancel $a$.',
        lines: [
          {
            math: 'd := \\gcd(2a + b,\\; a + 2b) \\implies d \\mid \\bigl(2(2a + b) - (a + 2b)\\bigr) = 3a',
            reason: 'Matching $2b$ eliminates $b$ cleanly (Thm 1.5(g)).',
          },
          {
            math: 'd \\mid \\bigl(2(a + 2b) - (2a + b)\\bigr) = 3b',
            reason: 'Matching $2a$ eliminates $a$ cleanly (Thm 1.5(g)).',
          },
          {
            math: 'd \\mid \\gcd(3a, 3b) = 3\\gcd(a, b) = 3 \\implies d \\in \\{1, 3\\}',
            reason: 'Thm 1.8(e) and Thm 1.11(a) pin $d \\in \\{1, 3\\}$ (e.g., $(1, 4) \\to \\gcd(6, 9) = 3$; $(1, 2) \\to \\gcd(4, 5) = 1$).',
            highlight: true,
          },
        ],
        math: ['d = \\gcd(2a+b, a+2b) \\implies d \\mid 2(2a+b)-(a+2b) = 3a \\;\\land\\; d \\mid 2(a+2b)-(2a+b) = 3b', 'd \\mid \\gcd(3a, 3b) = 3 \\implies d \\in \\{1, 3\\}'],
        note: 'Eliminating each variable in turn isolates $3a$ and $3b$, whose $\\gcd$ is $3\\gcd(a, b) = 3$; hence $d \\in \\{1, 3\\}$ ($d = 3$ holds iff $3 \\mid (a - b)$).',
        isKeyManipulation: true,
        tag: 'form-b',
        chips: [{ text: '$d \\mid \\gcd(3a,3b) = 3$', tone: 'gold', tag: 'form-b' }],
      },
      {
        label: '3. Quadratic cyclotomic form (c)',
        whyMove: 'Compare $a^2 - ab + b^2$ with $(a + b)^2 = a^2 + 2ab + b^2$: they match in $a^2 + b^2$ and differ only by $3ab$.',
        lines: [
          {
            math: 'a^2 - ab + b^2 = (a^2 + 2ab + b^2) - 3ab = (a + b)^2 - 3ab',
            reason: 'Rewrite the quadratic entry around a multiple of $(a + b)$.',
          },
          {
            math: '\\gcd(a + b,\\; a^2 - ab + b^2) = \\gcd(a + b,\\; -3ab) = \\gcd(a + b,\\; 3ab)',
            reason: 'Drop $(a + b)^2$ via Lem 1.9 and drop the minus sign via Def 1.6.',
          },
          {
            math: '\\gcd(a + b,\\; ab) = 1 \\xrightarrow{\\text{Lem 1.16(d)}} \\gcd(a + b,\\; 3ab) = \\gcd(a + b,\\; 3) \\in \\{1, 3\\}',
            reason: 'Lem 1.16(c) gives $\\gcd(a + b, ab) = 1$, letting Lem 1.16(d) strip $ab$ directly.',
            highlight: true,
          },
        ],
        math: [
          'a^2 - ab + b^2 = (a+b)^2 - 3ab',
          '\\gcd(a+b,\\; a^2-ab+b^2) = \\gcd(a+b,\\; 3ab) \\stackrel{\\gcd(a+b,ab)=1}{=} \\gcd(a+b, 3) \\in \\{1, 3\\}',
        ],
        note: 'Thus the two factors of $a^3 + b^3 = (a + b)(a^2 - ab + b^2)$ can share only $1$ or $3$ whenever $\\gcd(a, b) = 1$ (e.g., $(1, 2) \\to 3$, while $(1, 1) \\to 1$).',
        isKeyManipulation: true,
        tag: 'form-c',
        chips: [{ text: '$a^2-ab+b^2 = (a+b)^2 - 3ab$', tone: 'green', tag: 'form-c' }],
      },
    ],
    takeaway:
      'For any integer linear transformation $(pa + qb, ra + sb)$ of a coprime pair $(a, b)$, eliminating each variable in turn bounds the greatest common divisor by $|ps - qr|$.',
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
        whyMove: 'Check whether the set $I$ of all common multiples of $a$ and $b$ is closed under subtraction; if so, Thm 1.15 identifies $I$ as all multiples of its least positive element.',
        lines: [
          {
            math: 'I := a\\mathbb{Z} \\cap b\\mathbb{Z} = \\{M \\in \\mathbb{Z} : a \\mid M \\text{ and } b \\mid M\\}',
            reason: 'If $a, b$ divide $M_1$ and $M_2$, then $a, b$ divide $M_1 - M_2$ (Thm 1.5(g)), so $I$ is an ideal.',
          },
          {
            math: 'ab \\in I \\cap \\mathbb{Z}_{>0} \\implies \\min(I \\cap \\mathbb{Z}_{>0}) = \\operatorname{lcm}(a, b) \\implies I = \\operatorname{lcm}(a, b)\\mathbb{Z}',
            reason: 'By Thm 1.15, every nonzero ideal equals all multiples of its least positive element.',
            highlight: true,
          },
          {
            math: 'M \\in I \\implies M \\in \\operatorname{lcm}(a, b)\\mathbb{Z} \\implies \\operatorname{lcm}(a, b) \\mid M',
            reason: 'Holds for every common multiple $M$ (positive, zero, or negative).',
          },
        ],
        math: [
          'I = a\\mathbb{Z} \\cap b\\mathbb{Z} = \\{\\text{common multiples of } a, b\\}',
          '\\text{By Thm 1.15: } I = \\operatorname{lcm}(a, b)\\mathbb{Z} \\implies \\forall\\, M \\in I:\\; \\operatorname{lcm}(a, b) \\mid M',
        ],
        note: 'Because $I = a\\mathbb{Z} \\cap b\\mathbb{Z}$ is closed under subtraction and contains $ab > 0$, Thm 1.15 forces every common multiple $M$ to be a multiple of $\\operatorname{lcm}(a, b)$.',
        isKeyManipulation: true,
        tag: 'lcm-univ',
        chips: [{ text: '$a\\mathbb{Z} \\cap b\\mathbb{Z} = \\operatorname{lcm}(a,b)\\mathbb{Z}$', tone: 'blue', tag: 'lcm-univ' }],
      },
      {
        label: '2. Concrete check on (12, 18)',
        lines: [
          {
            math: '12 \\mid 108 \\;(108 = 12 \\cdot 9) \\;\\land\\; 18 \\mid 108 \\;(108 = 18 \\cdot 6) \\implies \\operatorname{lcm}(12, 18) = 36 \\mid 108',
            reason: 'Every common multiple of $12$ and $18$ ($0, \\pm 36, \\pm 72, \\pm 108, \\dots$) is a multiple of $36$.',
          },
          {
            math: '12 \\mid (-72) \\;\\land\\; 18 \\mid (-72) \\implies 36 \\mid (-72), \\qquad 36 \\mid 0',
            reason: 'The property holds for negative common multiples and $0$ as well, not only positive $M$.',
          },
        ],
        math: [
          '12 \\mid 108 \\; (108 = 12 \\cdot 9), \\quad 18 \\mid 108 \\; (108 = 18 \\cdot 6) \\implies \\operatorname{lcm}(12, 18) = 36 \\mid 108',
          '12, 18 \\mid (-72) \\implies 36 \\mid (-72), \\qquad 36 \\mid 0',
        ],
        note: 'Testing positive, negative, and zero multiples of $(12, 18)$ confirms that every common multiple lands inside $36\\mathbb{Z}$ (see the Alt solution for a direct Division Algorithm proof).',
        tag: 'lcm-ex',
        chips: [{ text: '$36 \\mid 108$', tone: 'gold', tag: 'lcm-ex' }],
      },
      {
        label: '3. Associativity of gcd (b)',
        whyMove: 'Show that the triple $(a, b, c)$ and the nested pair $(\\gcd(a, b), c)$ have the exact same set of common divisors.',
        lines: [
          {
            math: 'd_1 := \\gcd(a, b) > 0, \\qquad d := \\gcd(d_1, c) > 0',
            reason: 'Since $a, b$ are not both $0$, $d_1 > 0$ exists, so $d_1$ and $c$ are not both $0$ either.',
          },
          {
            math: '(x \\mid a \\;\\land\\; x \\mid b) \\iff x \\mid d_1',
            reason: 'Order-free GCD characterization (Thm 1.8(e)).',
          },
          {
            math: '(x \\mid a,\\; x \\mid b,\\; x \\mid c) \\iff (x \\mid d_1,\\; x \\mid c) \\implies \\gcd(a, b, c) = \\gcd(d_1, c)',
            reason: 'Identical common-divisor sets have the exact same largest positive element.',
            highlight: true,
          },
        ],
        math: [
          'd_1 = \\gcd(a, b), \\quad d = \\gcd(d_1, c)',
          'x \\mid a, b, c \\iff (x \\mid a,\\, x \\mid b) \\land x \\mid c \\stackrel{\\text{Thm 1.8(e)}}{\\iff} x \\mid d_1 \\land x \\mid c \\iff x \\mid d',
        ],
        note: 'Because $(a, b, c)$ and $(\\gcd(a, b), c)$ share the exact same common divisors, any multi-argument $\\gcd$ can be computed two numbers at a time in any grouping.',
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
            lines: [
              {
                math: 'M = qL + r \\qquad (0 \\le r < L := \\operatorname{lcm}(a, b))',
                reason: 'Divide $M$ by $L > 0$ using Thm 1.3.',
              },
              {
                math: 'a \\mid M,\\; a \\mid L \\implies a \\mid (M - qL) = r \\qquad (\\text{and similarly } b \\mid r)',
                reason: 'By Thm 1.5(g), $r$ is also a common multiple of $a$ and $b$.',
              },
              {
                math: '0 < r < L \\text{ contradicts } L = \\operatorname{lcm}(a, b) \\; (\\bot) \\implies r = 0 \\implies L \\mid M',
                reason: 'Since $L$ is the smallest positive common multiple, $r$ must equal $0$.',
                highlight: true,
              },
            ],
            math: [
              'M = qL + r \\quad (0 \\le r < L)',
              'a \\mid M,\\; a \\mid L \\implies a \\mid (M - qL) = r \\quad (\\text{and similarly } b \\mid r)',
            ],
            note: 'Dividing any common multiple $M$ by $L = \\operatorname{lcm}(a, b)$ forces the remainder $r$ to be a smaller nonnegative common multiple, leaving only $r = 0$.',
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
      'Before filling an Extended Euclid table, divide the larger coefficient by the smaller to shrink the equation via a quotient substitution (just like WE 1.20). Then apply Theorem 1.12 and impose $x, y > 0$ in (b).',
    keyIdea:
      'Repeatedly dividing the larger coefficient by the smaller and renaming the integer quotient (Euler’s reduction) finds a particular solution $(x_0, y_0)$ quickly without back-substituting six Euclidean rows, after which Thm 1.12 produces every integer solution.',
    steps: [
      {
        label: '1. Part (a): solving 221x + 35y = 11',
        whyMove: 'Always divide the larger coefficient by the smaller first: $221 = 6 \\cdot 35 + 11$ hits the right-hand side $11$ on the very first division.',
        lines: [
          {
            math: '221 = 6 \\cdot 35 + 11 \\implies 221(1) + 35(-6) = 11',
            reason: 'Instant particular solution $(x_0, y_0) = (1, -6)$.',
          },
          {
            math: '\\gcd(221, 35) = \\gcd(11, 35) = \\gcd(11, 2) = 1',
            reason: 'Check via Lem 1.9 so we know the primitive step vector is $(35, -221)$.',
          },
          {
            math: '(x, y) = (1 + 35t,\\; -6 - 221t) \\qquad (t \\in \\mathbb{Z})',
            reason: 'Complete integer solution family by Thm 1.12.',
            highlight: true,
          },
        ],
        math: [
          '221 = 6\\cdot 35 + 11 \\implies 221(1) + 35(-6) = 11',
          '\\gcd(221, 35) = \\gcd(11, 35) = 1',
          '(x, y) = (1 + 35t,\\; -6 - 221t) \\qquad (t \\in \\mathbb{Z})',
        ],
        note: 'One division spots $(x_0, y_0) = (1, -6)$ immediately, and since $\\gcd(221, 35) = 1$, Thm 1.12 gives $(1 + 35t, -6 - 221t)$ for all $t \\in \\mathbb{Z}$.',
        isKeyManipulation: true,
        tag: 'l15-a',
        chips: [{ text: '$(1+35t,\\, -6-221t)$', tone: 'blue', tag: 'l15-a' }],
      },
      {
        label: '2. Part (b): shrinking 158x - 57y = 7 by quotient substitution',
        whyMove: 'Pick the nearest multiple of $57$ to $158$ ($3 \\cdot 57 = 171$, so $158 = 3 \\cdot 57 - 13$) to cut the coefficients from $(158, 57)$ down to $(57, 13)$ and then $(13, 5)$ in two lines.',
        lines: [
          {
            math: '158 = 3 \\cdot 57 - 13 \\implies 57(3x - y) - 13x = 7; \\qquad u = 3x - y \\implies 57u - 13x = 7',
            reason: 'Write $158 = 3 \\cdot 57 - 13$ and set $u = 3x - y$, dropping the smaller coefficient from $57$ to $13$.',
          },
          {
            math: '57 = 4 \\cdot 13 + 5 \\implies 13(4u - x) + 5u = 7; \\qquad v = 4u - x \\implies 13v + 5u = 7',
            reason: 'Write $57 = 4 \\cdot 13 + 5$ and set $v = 4u - x$; now the coefficients are small enough to solve by sight.',
            highlight: true,
          },
          {
            math: 'v = -1 \\implies 5u = 7 + 13 = 20 \\implies u = 4',
            reason: 'Instant integer solution $(u, v) = (4, -1)$ (also confirms $\\gcd(158, 57) = \\gcd(13, 5) = 1$).',
          },
          {
            math: 'x_0 = 4u - v = 4(4) - (-1) = 17, \\qquad y_0 = 3x_0 - u = 3(17) - 4 = 47',
            reason: 'Unwind the two substitutions and verify: $158(17) - 57(47) = 2686 - 2679 = 7$.',
            highlight: true,
          },
        ],
        math: [
          'u = 3x - y \\implies 57u - 13x = 7; \\qquad v = 4u - x \\implies 13v + 5u = 7',
          'v = -1,\\; u = 4 \\implies x_0 = 17,\\; y_0 = 47 \\qquad (158 \\cdot 17 - 57 \\cdot 47 = 7)',
        ],
        note: 'Two quotient substitutions shrink $(158, 57)$ to $13v + 5u = 7$, delivering $(x_0, y_0) = (17, 47)$ using purely Chapter 1 arithmetic.',
        isKeyManipulation: true,
        tag: 'l15-b',
        chips: [{ text: '$(x_0, y_0) = (17, 47)$', tone: 'gold', tag: 'l15-b' }],
      },
      {
        label: '3. Positive family and minimum x + y',
        lines: [
          {
            math: '(x, y) = (17 + 57t,\\; 47 + 158t) \\qquad (t \\in \\mathbb{Z})',
            reason: 'By Thm 1.12 (with $\\gcd(158, 57) = 1$), both step signs are positive because the equation has a minus sign.',
          },
          {
            math: 'x > 0 \\;\\land\\; y > 0 \\iff 17 + 57t \\ge 1 \\;\\land\\; 47 + 158t \\ge 1 \\iff t \\ge 0',
            reason: 'At $t = -1$, $x = -40 < 0$ and $y = -111 < 0$; for every $t \\ge 0$, both $x$ and $y$ are positive.',
          },
          {
            math: 'x + y = 64 + 215t \\implies \\min_{t \\ge 0}(x + y) = 64 \\quad (\\text{at } t = 0,\\; (x, y) = (17, 47))',
            reason: 'Since $215 > 0$, $x + y$ increases strictly with $t$, so $t = 0$ achieves the unique minimum.',
            highlight: true,
          },
        ],
        math: [
          '(x, y) = (17 + 57t,\\; 47 + 158t) \\qquad (t \\in \\mathbb{Z}_{\\ge 0})',
          '\\min(x + y) = 17 + 47 = 64 \\quad (\\text{at } t = 0)',
        ],
        note: 'All positive integer solutions are $(17 + 57t, 47 + 158t)$ for $t \\in \\mathbb{Z}_{\\ge 0}$, and the smallest sum $x + y$ is $64$ at $(17, 47)$.',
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
            lines: [
              {
                math: '158 = 2\\cdot 57 + 44, \\quad 57 = 1\\cdot 44 + 13, \\quad 44 = 3\\cdot 13 + 5, \\quad 13 = 2\\cdot 5 + 3, \\quad 5 = 1\\cdot 3 + 2, \\quad 3 = 1\\cdot 2 + 1',
                reason: 'Six standard Euclidean divisions confirm $\\gcd(158, 57) = 1$.',
              },
              {
                math: '(-22) \\cdot 158 + 61 \\cdot 57 = -3476 + 3477 = 1 \\xrightarrow{\\times 7} 158(-154) - 57(-427) = 7',
                reason: 'Back-substitute and scale by $7$.',
              },
              {
                math: 't = 3:\\quad (x_0, y_0) = (-154 + 3 \\cdot 57,\\; -427 + 3 \\cdot 158) = (17, 47)',
                reason: 'Shift along $(57, 158)$ until both coordinates turn positive.',
                highlight: true,
              },
            ],
            math: [
              '(-22)\\cdot 158 + 61\\cdot 57 = -3476 + 3477 = 1',
              '158(-154) - 57(-427) = 7 \\xrightarrow{t = 3} (x_0, y_0) = (-154 + 3\\cdot 57,\\; -427 + 3\\cdot 158) = (17, 47)',
            ],
            note: 'Extended Euclid yields the exact same minimal positive solution $(17, 47)$ after shifting $(-154, -427)$ forward by $3$ steps.',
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
        lines: [
          {
            math: '119 = 2 \\cdot 51 + 17, \\qquad 51 = 3 \\cdot 17 + 0 \\implies \\gcd(119, 51) = 17',
            reason: 'The last nonzero remainder in Thm 1.10 is $17$.',
          },
          {
            math: '17 = 119 - 2 \\cdot 51 = 119(1) + 51(-2) \\implies (x, y) = (1, -2)',
            reason: 'Solve the first division line directly for $17$ and verify: $119 - 102 = 17$.',
            highlight: true,
          },
        ],
        math: [
          '119 = 2 \\cdot 51 + 17, \\qquad 51 = 3 \\cdot 17 + 0 \\implies \\gcd(119, 51) = 17',
          '17 = 119(1) + 51(-2) \\implies (x, y) = (1, -2)',
        ],
        note: 'Two Euclidean divisions find $\\gcd(119, 51) = 17$, and rearranging the first division immediately gives $(x, y) = (1, -2)$.',
        isKeyManipulation: true,
        tag: 'w16-a',
        chips: [{ text: '$\\gcd(119, 51) = 17$', tone: 'blue', tag: 'w16-a' }],
      },
      {
        label: '2. Part (b): eliminating n from gcd(n + 5, 2n + 17)',
        whyMove: 'Subtract $2(n + 5)$ from $2n + 17$ to cancel $n$ via Lem 1.9, then exhibit explicit $n$-values achieving every divisor.',
        lines: [
          {
            math: '\\gcd(n + 5,\\; 2n + 17) = \\gcd\\bigl(n + 5,\\; (2n + 17) - 2(n + 5)\\bigr) = \\gcd(n + 5,\\; 7) \\mid 7',
            reason: 'Lem 1.9 reduces the $\\gcd$ to $\\gcd(n + 5, 7)$, restricting possible values to $\\{1, 7\\}$.',
          },
          {
            math: 'n = 1 \\implies \\gcd(6, 19) = 1; \\qquad n = 2 \\implies \\gcd(7, 21) = 7',
            reason: 'Both $1$ and $7$ are actually attained, so the exact set of values is $\\{1, 7\\}$.',
            highlight: true,
          },
        ],
        math: [
          'd \\mid (n + 5) \\text{ and } d \\mid (2n + 17) \\implies d \\mid \\bigl((2n + 17) - 2(n + 5)\\bigr) = 7',
          'd \\in \\{1, 7\\}; \\qquad n = 2 \\implies \\gcd(7, 21) = 7, \\qquad n = 1 \\implies \\gcd(6, 19) = 1',
        ],
        note: 'Always pair the divisibility bound ($d \\mid 7$) with explicit witnesses ($n = 1$ for $1$ and $n = 2$ for $7$) to prove both values occur.',
        isKeyManipulation: true,
        tag: 'w16-b',
        chips: [{ text: 'Possible values: $\\{1, 7\\}$', tone: 'gold', tag: 'w16-b' }],
      },
      {
        label: '3. Part (c): solvability check on 15x + 21y = 100',
        lines: [
          {
            math: '\\gcd(15, 21) = 3, \\qquad 15x + 21y = 3(5x + 7y)',
            reason: 'For any integers $x, y$, the left-hand side is always a multiple of $3$.',
          },
          {
            math: '100 = 3(33) + 1 \\implies 3 \\nmid 100 \\implies \\text{no integer solutions } (x, y) \\in \\mathbb{Z}^2',
            reason: 'Since $\\gcd(15, 21) \\nmid 100$, Thm 1.12(a) rules out all integer solutions immediately.',
            highlight: true,
          },
        ],
        math: [
          '\\gcd(15, 21) = 3, \\qquad 3 \\nmid 100 \\implies \\text{no integer solutions } (x, y) \\in \\mathbb{Z}^2',
        ],
        note: 'Checking $\\gcd(15, 21) = 3 \\nmid 100$ settles the equation in two seconds without computing a single Euclidean table.',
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
