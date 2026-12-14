import type { ProofItemData } from './types';

export const CH02_EXAMPLE_L1_ITEMS: ProofItemData[] = [
  // =========================================================================
  // WORKED EXAMPLES 2.17 – 2.23 (7 items; WE 2.5 is in ch02_theory)
  // =========================================================================
  {
    id: 'we-2.17',
    chapter: 2,
    badge: 'WE 2.17',
    title: 'Burton & Titu Intro #26: Sophie Germain in Action',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    source: 'Burton & Titu 104 Intro #26',
    priority: 'essential',
    page: 71,
    statement:
      '(a) Find all positive integers $n$ such that $n^4 + 4$ is prime. (b) Prove that there do not exist primes $p$ and $q$ satisfying $p - 4 = q^4$.',
    keyIdea:
      'Recognize $n^4 + 4 = n^4 + 4\\cdot 1^4$ as Sophie Germain\'s identity (Theorem 2.15(3)) and force the smaller quadratic factor $(n-1)^2 + 1$ to equal $1$.',
    steps: [
      {
        label: '1. Apply Sophie Germain to n⁴ + 4',
        math: ['n^4 + 4 = (n^2 - 2n + 2)(n^2 + 2n + 2) = \\bigl((n - 1)^2 + 1\\bigr)\\bigl((n + 1)^2 + 1\\bigr)'],
        note: 'Apply Theorem 2.15(3) with $a = n$ and $b = 1$: both factors are positive integers for all $n \\in \\mathbb{Z}_{>0}$, and $(n+1)^2 + 1 \\ge 5 > 1$.',
        isKeyManipulation: true,
        tag: 'sg217-fact',
        chips: [{ text: '$((n-1)^2+1)((n+1)^2+1)$', tone: 'gold', tag: 'sg217-fact' }],
      },
      {
        label: '2. Force Smaller Factor to Equal 1',
        math: ['(n - 1)^2 + 1 = 1 \\iff (n - 1)^2 = 0 \\iff n = 1 \\quad (1^4 + 4 = 5 \\text{ is prime})'],
        note: 'For every $n \\ge 2$, $(n-1)^2 + 1 \\ge 2$, making $n^4 + 4$ a product of two integers $> 1$ and hence composite. Thus $n = 1$ is unique.',
        tag: 'sg217-n1',
        chips: [{ text: '$n = 1 \\implies p = 5$', tone: 'blue', tag: 'sg217-n1' }],
      },
      {
        label: '3. Part (b): Rule Out p - 4 = q⁴ for Primes',
        math: ['p - 4 = q^4 \\implies p = q^4 + 4 \\quad (q \\text{ prime} \\implies q \\ge 2 \\implies p \\text{ composite})'],
        note: 'Since every prime $q$ satisfies $q \\ge 2$, part (a) forces $q^4 + 4$ to be composite, contradicting primality of $p$.',
        tag: 'sg217-b',
        chips: [{ text: '$q \\ge 2 \\implies q^4 + 4 \\text{ composite}$', tone: 'green', tag: 'sg217-b' }],
      },
    ],
    takeaway:
      'Whenever a quartic has the form $A^4 + 4B^4$ (including $n^4 + 4$ or $4^m + m^4$ for odd $m$), deploy Sophie Germain\'s factorization $\\bigl((A-B)^2 + B^2\\bigr)\\bigl((A+B)^2 + B^2\\bigr)$ instantly and test when the smaller factor can hit $1$.',
    relations: [
      { kind: 'requires', target: '2/thm-2.15' },
    ],
  },
  {
    id: 'we-2.18',
    chapter: 2,
    badge: 'WE 2.18',
    title: 'Titu Intro #30 & #17: Cyclotomic and Hidden Difference-of-Squares Factorizations',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    source: 'Titu 104 Intro #30 & #17',
    priority: 'essential',
    page: 72,
    statement:
      '(a) Prove that $n^5 + n^4 + 1$ is composite for every integer $n > 1$. (b) Factor $27{,}000{,}001$ completely into primes.',
    keyIdea:
      'In (a), insert and subtract $n^3$ to pull out $n^2 + n + 1$; in (b), factor $300^3 + 1$ and exploit $300 = 3\\cdot 10^2$ to rewrite $x^2 - x + 1$ as a difference of squares.',
    steps: [
      {
        label: '1. Part (a): Insert ±n³ to Pull Out n² + n + 1',
        math: [
          'n^5 + n^4 + 1 = (n^5 + n^4 + n^3) - (n^3 - 1) = n^3(n^2 + n + 1) - (n - 1)(n^2 + n + 1)',
          '= (n^2 + n + 1)(n^3 - n + 1)',
        ],
        note: 'For every $n \\ge 2$, $n^2 + n + 1 \\ge 7 > 1$ and $n^3 - n + 1 = n(n^2 - 1) + 1 \\ge 7 > 1$, so $n^5 + n^4 + 1$ is composite.',
        isKeyManipulation: true,
        tag: 'cyc-a',
        chips: [{ text: '$(n^2+n+1)(n^3-n+1)$', tone: 'gold', tag: 'cyc-a' }],
      },
      {
        label: '2. Part (b): Sum of Cubes on 300³ + 1',
        math: ['27{,}000{,}001 = 300^3 + 1 = (300 + 1)(300^2 - 300 + 1) = 301 \\cdot 89{,}701', '301 = 7 \\cdot 43'],
        note: 'Apply Theorem 2.15(2) with $n = 3$; both $7$ and $43$ are prime ($\\lfloor \\sqrt{43} \\rfloor = 6$ and $2, 3, 5 \\nmid 43$).',
        tag: 'cyc-cube',
        chips: [{ text: '$300^3 + 1 = 301 \\cdot 89701$', tone: 'blue', tag: 'cyc-cube' }],
      },
      {
        label: '3. Aurifeuillean Difference of Squares on x = 3t²',
        math: [
          'x = 3t^2 \\implies x^2 - x + 1 = (x + 1)^2 - 3x = (3t^2 + 1)^2 - (3t)^2',
          't = 10:\\quad 89{,}701 = 301^2 - 30^2 = (301 - 30)(301 + 30) = 271 \\cdot 331',
        ],
        note: 'Completing the square with $+3x - 3x$ exposes $(3t)^2$ whenever $x = 3t^2$, splitting $89{,}701$ instantly into $271 \\cdot 331$.',
        isKeyManipulation: true,
        tag: 'cyc-auri',
        chips: [{ text: '$89701 = 301^2 - 30^2 = 271\\cdot 331$', tone: 'gold', tag: 'cyc-auri' }],
      },
      {
        label: '4. Certify Primality of 271 and 331 via √n Bound',
        math: [
          '\\lfloor\\sqrt{271}\\rfloor = 16,\\; \\lfloor\\sqrt{331}\\rfloor = 18 \\implies \\text{check } p \\in \\{2,3,5,7,11,13,17\\}',
          '27{,}000{,}001 = 7 \\cdot 43 \\cdot 271 \\cdot 331',
        ],
        note: 'Explicit divisions ($271 = 7\\cdot 38+5 = 11\\cdot 24+7 = 13\\cdot 20+11 = 17\\cdot 15+16$ and $331 = 7\\cdot 47+2 = 11\\cdot 30+1 = 13\\cdot 25+6 = 17\\cdot 19+8$) certify both are prime.',
        tag: 'cyc-done',
        chips: [{ text: '$7 \\cdot 43 \\cdot 271 \\cdot 331$', tone: 'green', tag: 'cyc-done' }],
      },
    ],
    takeaway:
      'Two signature polynomial factorizations to recognize on sight: (1) $n^{3a+2} + n^{3b+1} + 1$ is always divisible by $n^2 + n + 1$; (2) whenever $x = 3t^2$, $x^2 - x + 1 = (x+1)^2 - (3t)^2$ splits by difference of squares (the Aurifeuillean factorization of $3^3 t^6 + 1$).',
    relations: [
      { kind: 'requires', target: '2/thm-2.15' },
      { kind: 'requires', target: '2/thm-2.4' },
    ],
  },
  {
    id: 'we-2.19',
    chapter: 2,
    badge: 'WE 2.19',
    title: 'Russia 1995 / Titu Intro #9: Revisit of Worked Example 1.23 via SFFT and v_p',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    source: 'Russia 1995 / Titu 104 Intro #9',
    priority: 'essential',
    page: 73,
    statement:
      'Prove that if $m, n \\in \\mathbb{Z}_{>0}$ satisfy $\\operatorname{lcm}(m, n) + \\gcd(m, n) = m + n$, then one of $m, n$ divides the other (and conversely, every such pair satisfies the equation).',
    keyIdea:
      'Normalize $m = dx,\\; n = dy$ with $d = \\gcd(m,n)$ and $\\gcd(x,y) = 1$, then invoke SFFT (Thm 2.15(1)) to collapse $dxy + d = dx + dy$ into $(x-1)(y-1) = 0$.',
    steps: [
      {
        label: '1. Normalize by d = gcd(m, n)',
        math: ['d = \\gcd(m, n), \\quad m = dx,\\; n = dy \\;(\\gcd(x, y) = 1), \\quad \\operatorname{lcm}(m, n) = dxy'],
        note: 'Factoring out $d = \\gcd(m, n)$ leaves coprime pieces $x = m/d$ and $y = n/d$, so $\\operatorname{lcm}(m, n) = mn/d = dxy$, turning the mix of $\\gcd$ and $\\operatorname{lcm}$ into clean polynomial variables.',
        tag: 'r95-norm',
        chips: [{ text: '$\\operatorname{lcm} = dxy$', tone: 'blue', tag: 'r95-norm' }],
      },
      {
        label: '2. Cancel d > 0 and Factor by SFFT',
        math: ['dxy + d = dx + dy \\iff xy - x - y = -1 \\iff (x - 1)(y - 1) = 0'],
        note: 'Because $d > 0$, dividing both sides by $d$ is completely reversible; adding $1$ to both sides (Simon\'s trick) turns $xy - x - y = -1$ into the exact product $(x - 1)(y - 1) = 0$!',
        isKeyManipulation: true,
        tag: 'r95-sfft',
        chips: [{ text: '$(x - 1)(y - 1) = 0$', tone: 'gold', tag: 'r95-sfft' }],
      },
      {
        label: '3. Conclude Bidirectional Divisibility',
        math: ['x = 1 \\iff m = d \\mid n, \\qquad y = 1 \\iff n = d \\mid m'],
        note: 'Because every implication is an equivalence, sufficiency holds simultaneously: whenever $m \\mid n$ or $n \\mid m$, $\\{\\gcd, \\operatorname{lcm}\\} = \\{m, n\\}$ and the sum equals $m + n$.',
        tag: 'r95-done',
        chips: [{ text: '$m \\mid n \\text{ or } n \\mid m$', tone: 'green', tag: 'r95-done' }],
      },
    ],
    altSolutions: [
      {
        title: 'Alt: Product-Fixed Identity via p-adic Bounds',
        summary: 'Compares {g, L} and {m, n} directly using g ≤ min(m, n) and gL = mn',
        steps: [
          {
            label: '1. Compare Exponents via Theorem 2.13(3)',
            math: ['\\{v_p(g), v_p(L)\\} = \\{v_p(m), v_p(n)\\} \\implies g \\le \\min(m, n),\\; L \\ge \\max(m, n)'],
            note: 'Write $g = \\gcd(m,n)$ and $L = \\operatorname{lcm}(m,n)$; Theorem 2.13(4) gives $gL = mn$.',
            tag: 'r95-alt1',
          },
          {
            label: '2. Nonnegative Difference Identity',
            math: ['(L + g) - (m + n) = \\frac{mn}{g} + g - m - n = \\frac{(m - g)(n - g)}{g} \\ge 0'],
            note: 'Since $m \\ge g$ and $n \\ge g$, equality holds iff $g = m$ (so $v_p(m) \\le v_p(n)$ for all $p$, i.e., $m \\mid n$) or $g = n$ (i.e., $n \\mid m$).',
            isKeyManipulation: true,
            tag: 'r95-alt2',
            chips: [{ text: '$\\frac{(m-g)(n-g)}{g} \\ge 0$', tone: 'gold', tag: 'r95-alt2' }],
          },
          {
            label: '3. Interpret the Invariant',
            math: ['L + g = m + n \\iff \\{g, L\\} = \\{m, n\\} \\iff m \\mid n \\text{ or } n \\mid m'],
            note: 'Among all positive pairs with fixed product $mn$, the wider pair $\\{g, L\\}$ strictly exceeds $m + n$ unless one divides the other.',
            tag: 'r95-alt3',
          },
        ],
      },
    ],
    takeaway:
      'Compare with Worked Example 1.23: Chapter 1\'s direct $(m-d)(n-d) = 0$ equivalence and Chapter 2\'s normalized SFFT / $p$-adic bounds both reveal the same invariant; among pairs with fixed product $mn$, $L + g$ strictly exceeds $m + n$ unless $\\{g, L\\} = \\{m, n\\}$.',
    relations: [
      { kind: 'requires', target: '2/thm-2.13' },
      { kind: 'requires', target: '2/thm-2.15' },
      { kind: 'alternativeOf', target: '1/we-1.23' },
    ],
  },
  {
    id: 'we-2.20',
    chapter: 2,
    badge: 'WE 2.20',
    title: 'AIME 1987 / Titu Intro #14: Counting Triples via Prime Exponents',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    source: 'AIME 1987 / Titu 104 Intro #14',
    page: 73,
    statement:
      'Find the number of ordered triples $(a, b, c)$ of positive integers such that $\\operatorname{lcm}(a, b) = 1000$, $\\operatorname{lcm}(b, c) = 2000$, and $\\operatorname{lcm}(c, a) = 2000$.',
    keyIdea:
      'Factor $1000 = 2^3 5^3$ and $2000 = 2^4 5^3$: by Theorem 2.13(3), the pairwise $\\max$ constraints decouple completely into independent exponent-counting problems at $p = 2$ and $p = 5$.',
    steps: [
      {
        label: '1. Restrict Prime Support to {2, 5}',
        math: ['1000 = 2^3 \\cdot 5^3,\\quad 2000 = 2^4 \\cdot 5^3 \\implies a = 2^{x_1} 5^{y_1},\\; b = 2^{x_2} 5^{y_2},\\; c = 2^{x_3} 5^{y_3}'],
        note: 'For any prime $p \\notin \\{2, 5\\}$, $v_p(\\operatorname{lcm}(a,b)) = v_p(\\operatorname{lcm}(b,c)) = 0$ forces $v_p(a) = v_p(b) = v_p(c) = 0$.',
        tag: 'a87-supp',
        chips: [{ text: '$p \\in \\{2, 5\\}$ only', tone: 'blue', tag: 'a87-supp' }],
      },
      {
        label: '2. Count Valid 2-adic Exponent Triples (x₁, x₂, x₃)',
        math: [
          '\\max(x_1, x_2) = 3, \\qquad \\max(x_2, x_3) = 4, \\qquad \\max(x_3, x_1) = 4',
          'x_1, x_2 \\le 3 \\implies x_3 = 4 \\implies \\#\\{(x_1,x_2) : \\max(x_1,x_2)=3\\} = 4^2 - 3^2 = 7',
        ],
        note: 'Pinning $x_3 = 4$ satisfies the last two equations automatically; choosing $(x_1, x_2) \\in \\{0,1,2,3\\}^2$ with $\\max = 3$ gives $4 + 3 = 7$ triples.',
        isKeyManipulation: true,
        tag: 'a87-p2',
        chips: [{ text: '$p=2:\\; 4^2 - 3^2 = 7$', tone: 'gold', tag: 'a87-p2' }],
      },
      {
        label: '3. Count Valid 5-adic Exponent Triples (y₁, y₂, y₃)',
        math: [
          '\\max(y_1, y_2) = \\max(y_2, y_3) = \\max(y_3, y_1) = 3',
          '\\text{All three } 3:\\; 1 \\text{ triple}; \\quad \\text{exactly two } 3:\\; \\binom{3}{2}\\cdot 3 = 9 \\implies 1 + 9 = 10',
        ],
        note: 'At least two of $y_1, y_2, y_3 \\in \\{0,1,2,3\\}$ must equal $3$ (if two were $\\le 2$, their pairwise max would be $\\le 2$).',
        tag: 'a87-p5',
        chips: [{ text: '$p=5:\\; 1 + 3\\cdot 3 = 10$', tone: 'blue', tag: 'a87-p5' }],
      },
      {
        label: '4. Multiply Across Independent Primes',
        math: ['\\text{Total ordered triples } (a, b, c) = 7 \\times 10 = 70'],
        note: 'By Theorem 2.7, choices at $p = 2$ and $p = 5$ combine independently to yield $70$ ordered triples.',
        tag: 'a87-ans',
        chips: [{ text: '$7 \\times 10 = 70$', tone: 'green', tag: 'a87-ans' }],
      },
    ],
    takeaway:
      'Whenever a counting problem imposes simultaneous $\\gcd$, $\\operatorname{lcm}$, or product constraints on tuples $(a,b,c)$, decouple per prime $p$: pairwise $\\max = (e,e,e)$ gives $3e+1$ triples, while $(e_1, e_2, e_2)$ ($e_1 < e_2$) locks the third coordinate at $e_2$ and yields $(e_1+1)^2 - e_1^2 = 2e_1 + 1$ choices.',
    relations: [
      { kind: 'requires', target: '2/thm-2.13' },
      { kind: 'requires', target: '2/thm-2.7' },
      { kind: 'appliesTo', target: '2/l2.8' },
    ],
  },
  {
    id: 'we-2.21',
    chapter: 2,
    badge: 'WE 2.21',
    title: 'AIME 1995 / Titu Intro #10: Divisors of n² Less Than n Not Dividing n',
    kind: 'WE',
    stage: 'Ex',
    mode: 'live',
    liveModuleId: 'divisor-involution',
    source: 'AIME 1995 / Titu 104 Intro #10',
    page: 74,
    bookFigure: 'Fig 2.3 · Divisor-Pairing Involution d ↔ n²/d on 2457 Divisors of n²',
    statement:
      'How many positive integer divisors of $n^2$ are strictly less than $n$ yet do not divide $n$, when $n = 2^{31} \\cdot 3^{19}$?',
    keyIdea:
      'Pair every non-$n$ divisor $d$ of $n^2$ with $n^2/d$ to count all $\\dfrac{\\tau(n^2) - 1}{2}$ divisors of $n^2$ strictly below $n$, then subtract the $\\tau(n) - 1$ proper divisors of $n$.',
    steps: [
      {
        label: '1. Map Divisors of n² onto the Exponent Grid',
        math: [
          'n^2 = 2^{62} \\cdot 3^{38} \\implies \\tau(n^2) = (62 + 1)(38 + 1) = 63 \\cdot 39 = 2457',
          'd \\mid n^2 \\iff d = p^x q^y \\;\\text{ with }\\; 0 \\le x \\le 2a,\\; 0 \\le y \\le 2b',
        ],
        note: 'Squaring $n = 2^{31}\\cdot 3^{19}$ doubles both prime exponents to $62$ and $38$, giving a $(2a+1)\\times(2b+1)$ lattice of $\\tau(n^2) = 2457$ divisors around the center point $d = n$.',
        tag: 'a95-tau',
        chips: [{ text: '$\\tau(n^2) = 2457$', tone: 'blue', tag: 'a95-tau' }],
      },
      {
        label: '2. Involution d ↔ n²/d Counts Divisors < n',
        math: ['d = \\frac{n^2}{d} \\iff d = n \\implies \\#\\{d \\mid n^2 : d < n\\} = \\frac{\\tau(n^2) - 1}{2} = \\frac{2457 - 1}{2} = 1228'],
        note: 'The central reflection $(x, y) \\leftrightarrow (2a - x, 2b - y)$ corresponds to $d \\leftrightarrow n^2/d$ with unique fixed center $d = n$, splitting the remaining $\\tau(n^2)-1$ points equally across the diagonal line $d = n$.',
        isKeyManipulation: true,
        tag: 'a95-inv',
        chips: [{ text: '$(\\tau(n^2)-1)/2 = 1228$', tone: 'gold', tag: 'a95-inv' }],
      },
      {
        label: '3. Subtract All Proper Divisors of n',
        math: [
          '\\tau(n) = (31 + 1)(19 + 1) = 640 \\implies \\tau(n) - 1 = 639 \\text{ proper divisors of } n',
          '\\#\\{d \\mid n^2 : d < n,\\; d \\nmid n\\} = 1228 - 639 = 589',
        ],
        note: 'Every proper divisor of $n$ fills the inner $[0, a]\\times[0, b]$ rectangle (minus $(a, b)$ itself), divides $n^2$, and satisfies $d < n$; removing those $639$ points leaves $589$ survivors.',
        tag: 'a95-sub',
        chips: [{ text: '$1228 - 639 = 589$', tone: 'violet', tag: 'a95-sub' }],
      },
      {
        label: '4. Reveal the Disjoint a × b Rectangle Product ab',
        math: [
          '\\frac{(2a+1)(2b+1)-1}{2} - \\bigl((a+1)(b+1)-1\\bigr) = ab = 31 \\cdot 19 = 589',
        ],
        note: 'Removing the $d \\mid n$ box leaves two reflected $a\\times b$ wing rectangles $\\mathcal{A}$ and $\\mathcal{B}$ swapped bijectively by $d \\leftrightarrow n^2/d$, so exact half below the line $d = n$ is ALWAYS $ab = 31 \\cdot 19 = 589$.',
        tag: 'a95-done',
        chips: [{ text: 'Exact count $= ab = 589$', tone: 'green', tag: 'a95-done' }],
      },
    ],
    altSolutions: [
      {
        title: 'Alt: Direct Product Formula via Exponent Rectangles',
        summary: 'Partitions non-divisors of n into two disjoint a × b exponent rectangles mapped by involution',
        steps: [
          {
            label: '1. Exponent Grid for d | n² with d ∤ n',
            math: ['n = p^a q^b,\\; d = p^x q^y \\; (0 \\le x \\le 2a,\\; 0 \\le y \\le 2b),\\quad d \\nmid n \\iff x > a \\text{ or } y > b'],
            note: 'Whenever $(x > a \\text{ and } y \\ge b)$ or $(x \\ge a \\text{ and } y > b)$, we automatically have $d > p^a q^b = n$, contributing $0$ solutions below $n$.',
            tag: 'a95-alt1',
          },
          {
            label: '2. Two Disjoint a × b Rectangles',
            math: [
              '\\mathcal{A} = \\{(x,y) : a+1 \\le x \\le 2a,\\; 0 \\le y \\le b-1\\}',
              '\\mathcal{B} = \\{(x,y) : 0 \\le x \\le a-1,\\; b+1 \\le y \\le 2b\\}',
            ],
            note: 'Together $\\mathcal{A}$ and $\\mathcal{B}$ comprise $ab + ab = 2ab$ divisors.',
            isKeyManipulation: true,
            tag: 'a95-alt2',
            chips: [{ text: '$|\\mathcal{A}| = |\\mathcal{B}| = ab$', tone: 'gold', tag: 'a95-alt2' }],
          },
          {
            label: '3. Involution Pairs A Bijectively onto B',
            math: ['(x, y) \\mapsto (2a - x,\\, 2b - y) \\text{ pairs } \\mathcal{A} \\leftrightarrow \\mathcal{B} \\implies ab = 31 \\cdot 19 = 589'],
            note: 'Each pair $\\{d, n^2/d\\}$ places exactly one element strictly below $n$ and one strictly above $n$, giving $ab = 589$ directly.',
            tag: 'a95-alt3',
          },
        ],
      },
    ],
    takeaway:
      'Whenever a divisor problem compares divisors of $n^2$ against the midpoint $n$, deploy the involution $d \\leftrightarrow n^2/d$ immediately: it splits all $\\tau(n^2) - 1$ non-$n$ divisors symmetrically into $\\frac{1}{2}(\\tau(n^2)-1)$ below and above $n$ (collapsing to $ab$ for $n = p^a q^b$).',
    relations: [
      { kind: 'requires', target: '2/thm-2.13' },
    ],
  },
  {
    id: 'we-2.22',
    chapter: 2,
    badge: 'WE 2.22',
    title: 'Burton §3.2 & MONT: FTA Irrationality for Roots and Logarithms',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    source: 'Burton §3.2 & MONT',
    priority: 'essential',
    page: 76,
    statement:
      '(a) Show that if $k, a \\in \\mathbb{Z}_{>0}$ satisfy $\\sqrt[k]{a} \\in \\mathbb{Q}$, then $\\sqrt[k]{a} \\in \\mathbb{Z}$. (b) Prove that $\\log_6 15$ is irrational.',
    keyIdea:
      'Clear denominators or logarithms to reach an integer power identity ($r^k = a s^k$ or $6^m = 15^n$), then invoke Theorem 2.16 or compare $p$-adic valuations directly.',
    steps: [
      {
        label: '1. Part (a): Rational k-th Root Must Be an Integer',
        math: ['k = 1:\\; \\sqrt[1]{a} = a \\in \\mathbb{Z}; \\qquad k \\ge 2:\\; \\sqrt[k]{a} \\in \\mathbb{Q} \\xrightarrow{\\text{Thm 2.16(1)}} \\forall p,\\; k \\mid v_p(a)'],
        note: 'Setting $m = \\prod_p p^{v_p(a)/k} \\in \\mathbb{Z}_{>0}$ yields $\\sqrt[k]{a} = m \\in \\mathbb{Z}$.',
        tag: 'we222-a',
        chips: [{ text: '$\\sqrt[k]{a} \\in \\mathbb{Q} \\implies \\sqrt[k]{a} \\in \\mathbb{Z}$', tone: 'blue', tag: 'we222-a' }],
      },
      {
        label: '2. Part (b): Exponentiate log₆ 15 = m/n',
        math: ['\\log_6 15 = \\frac{m}{n} \\; (m, n \\in \\mathbb{Z}_{>0}) \\implies 6^{m/n} = 15 \\implies 6^m = 15^n'],
        note: 'Because $15 > 1$ and $6 > 1$, $\\log_6 15 > 0$, so any rational representation uses positive integers $m, n$.',
        tag: 'we222-exp',
        chips: [{ text: '$6^m = 15^n$', tone: 'blue', tag: 'we222-exp' }],
      },
      {
        label: '3. Pinpoint Missing Prime via v₂ (or v₅)',
        math: ['2^m \\cdot 3^m = 3^n \\cdot 5^n \\implies v_2(\\text{LHS}) = m \\ge 1 \\neq 0 = v_2(\\text{RHS})'],
        note: 'Comparing $2$-adic valuations via Theorem 2.13(1) contradicts FTA (Theorem 2.7); similarly $v_5$ gives $0 = n \\ge 1$. Hence $\\log_6 15 \\notin \\mathbb{Q}$.',
        isKeyManipulation: true,
        tag: 'we222-vp',
        chips: [{ text: '$v_2:\\; m \\ge 1 \\neq 0$', tone: 'gold', tag: 'we222-vp' }],
      },
    ],
    altSolutions: [
      {
        title: 'Alt (Part a): Self-Contained Lowest-Terms Proof',
        summary: 'Uses Euclid\'s Lemma directly on r^k = a s^k with gcd(r, s) = 1',
        steps: [
          {
            label: '1. Write in Lowest Terms',
            math: ['\\sqrt[k]{a} = \\frac{r}{s} \\; (r, s \\in \\mathbb{Z}_{>0},\\; \\gcd(r, s) = 1) \\implies r^k = a s^k'],
            note: 'Assume for contradiction that the reduced denominator satisfies $s > 1$; by Fundamental Existence (Theorem 2.4), $s$ must have at least one prime divisor $p$.',
            tag: 'we222-alt1',
          },
          {
            label: '2. Euclid\'s Lemma Contradicts Coprimality',
            math: ['p \\mid s \\implies p \\mid a s^k = r^k \\xrightarrow{\\text{Lem 2.6}} p \\mid r \\implies p \\mid \\gcd(r, s) = 1'],
            note: 'Since $p$ divides both $r$ and $s$, it divides $\\gcd(r, s) = 1$, which is impossible; therefore $s = 1$, forcing $\\sqrt[k]{a} = r$ to be an integer.',
            isKeyManipulation: true,
            tag: 'we222-alt2',
            chips: [{ text: '$s = 1 \\implies \\sqrt[k]{a} = r \\in \\mathbb{Z}$', tone: 'green', tag: 'we222-alt2' }],
          },
        ],
      },
    ],
    takeaway:
      'Two clean reflexes for irrationality: (1) any rational $k$-th root of an integer is itself an integer (equivalently, any rational root of a monic integer polynomial is an integer); (2) to prove $\\log_b a \\notin \\mathbb{Q}$, exponentiate to $b^m = a^n$ and pinpoint a missing prime or non-proportional exponents.',
    relations: [
      { kind: 'requires', target: '2/lem-2.6' },
      { kind: 'requires', target: '2/thm-2.16' },
      { kind: 'appliesTo', target: '2/l2.2' },
    ],
  },
  {
    id: 'we-2.23',
    chapter: 2,
    badge: 'WE 2.23',
    title: 'Titu Adv #9: Harmonic Slices via Unique Maximal v₂ (Revisit of Problem L3.4)',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    source: 'Titu 104 Adv #9',
    priority: 'essential',
    page: 76,
    statement:
      'Prove that for any positive integers $m$ and $n$, the sum $S = \\dfrac{1}{m} + \\dfrac{1}{m+1} + \\cdots + \\dfrac{1}{m+n}$ is not an integer.',
    keyIdea:
      'With Theorem 2.13 in hand, let $L = \\operatorname{lcm}(m, \\dots, m+n)$: $v_2(L) = r = \\max_{m \\le k \\le m+n} v_2(k) \\ge 1$ is attained at a UNIQUE $a \\in [m, m+n]$, making $LS$ an odd integer while $2 \\mid L$.',
    steps: [
      {
        label: '1. Uniqueness of Maximal 2-adic Valuation in [m, m+n]',
        math: [
          'r := \\max\\{v_2(k) : m \\le k \\le m + n\\} \\ge 1',
          'a = 2^r u < b = 2^r v \\; (u, v \\text{ odd}) \\implies c := 2^r(u + 1) \\in (a, b),\\; v_2(c) \\ge r + 1',
        ],
        note: 'Since $n \\ge 1$, $[m, m+n]$ contains an even number, so $r \\ge 1$. If two elements $a < b$ achieved $v_2 = r$, then $u + 1$ is even and $c = 2^r(u+1) \\in [m, m+n]$ contradicts maximality of $r$.',
        isKeyManipulation: true,
        tag: 'harm2-uniq',
        chips: [{ text: 'Unique $a$ with $v_2(a) = r$', tone: 'gold', tag: 'harm2-uniq' }],
      },
      {
        label: '2. Multiply S by L = lcm(m, …, m+n)',
        math: ['L = \\operatorname{lcm}(m, m+1, \\dots, m+n) \\implies v_2(L) = r \\ge 1', 'LS = \\frac{L}{a} + \\sum_{\\substack{k=m \\\\ k \\neq a}}^{m+n} \\frac{L}{k}'],
        note: 'Extending Theorem 2.13(3) inductively gives $v_2(L) = \\max v_2(k) = r \\ge 1$, and every term $L/k$ is an integer.',
        tag: 'harm2-lcm',
        chips: [{ text: '$v_2(L) = r \\ge 1$', tone: 'blue', tag: 'harm2-lcm' }],
      },
      {
        label: '3. Parity Clash Kills S ∈ Z',
        math: [
          'v_2(L/a) = r - r = 0 \\;(\\text{odd}), \\qquad \\forall k \\neq a:\\; v_2(L/k) = r - v_2(k) \\ge 1 \\;(\\text{even})',
          'LS \\text{ is odd}, \\quad \\text{yet } S \\in \\mathbb{Z} \\text{ and } 2 \\mid 2^r \\mid L \\implies LS \\text{ even } (\\text{contradiction})',
        ],
        note: 'Adding one odd integer to a sum of even integers gives an odd integer $LS$, contradicting $2 \\mid L \\mid LS$ if $S \\in \\mathbb{Z}$.',
        tag: 'harm2-odd',
        chips: [{ text: '$LS = \\text{odd} + \\text{even} \\implies S \\notin \\mathbb{Z}$', tone: 'green', tag: 'harm2-odd' }],
      },
    ],
    takeaway:
      'Notice how Theorem 2.13 compresses the Chapter 1 proof of Problem L3.4: multiplying directly by $L = \\operatorname{lcm}(m, \\dots, m+n)$ forces $v_2(L/a) = 0$ (odd) and $v_2(L/k) \\ge 1$ (even) for all $k \\neq a$, yielding a contradiction in three lines.',
    relations: [
      { kind: 'requires', target: '2/thm-2.13' },
    ],
  },

  // =========================================================================
  // LEVEL 1: FOUNDATIONAL WARM-UPS (L1.1 – L1.5, 5 items)
  // =========================================================================
  {
    id: 'l1.1',
    chapter: 2,
    badge: 'L1.1',
    title: 'Small Prime Residue Check',
    kind: 'L1',
    stage: 'L1',
    mode: 'algebraic',
    source: 'Chapter 2 Foundation',
    priority: 'essential',
    page: 77,
    statement: 'Prove that for every prime $p \\ge 5$, the integer $p^2 + 2$ is composite.',
    keyIdea:
      'Because $3 \\nmid p$ for every prime $p \\ge 5$, one of the neighboring integers $p - 1$ or $p + 1$ must be divisible by $3$, forcing $3 \\mid (p^2 - 1)$ and hence $3 \\mid (p^2 + 2)$.',
    steps: [
      {
        label: '1. Locate a Multiple of 3 Adjacent to p',
        math: ['p \\ge 5 \\text{ prime} \\implies 3 \\nmid p \\implies 3 \\mid (p - 1) \\text{ or } 3 \\mid (p + 1)'],
        note: 'Among the three consecutive integers $p - 1, p, p + 1$, Theorem 1.3 guarantees one is divisible by $3$, and it cannot be $p$.',
        tag: 'l11-mod3',
        chips: [{ text: '$3 \\mid (p-1)$ or $3 \\mid (p+1)$', tone: 'blue', tag: 'l11-mod3' }],
      },
      {
        label: '2. Exhibit the Proper Divisor 3',
        math: ['3 \\mid (p - 1)(p + 1) = p^2 - 1 \\implies 3 \\mid \\bigl((p^2 - 1) + 3\\bigr) = p^2 + 2'],
        note: 'Because $3$ divides $p^2 - 1 = (p - 1)(p + 1)$, simply adding $3$ lands on $(p^2 - 1) + 3 = p^2 + 2$ while keeping divisibility by $3$ intact; giving us a guaranteed factor of $3$ for free!',
        isKeyManipulation: true,
        tag: 'l11-div',
        chips: [{ text: '$3 \\mid (p^2 + 2)$', tone: 'gold', tag: 'l11-div' }],
      },
      {
        label: '3. Verify Proper Divisor & Edge Check p = 3',
        math: ['p \\ge 5 \\implies p^2 + 2 \\ge 27 > 3 \\implies p^2 + 2 \\text{ is composite}'],
        note: 'Checks: $p = 5 \\mapsto 27 = 3\\cdot 9$, $p = 7 \\mapsto 51 = 3\\cdot 17$; note $p = 3$ gives $11$, which is prime.',
        tag: 'l11-done',
        chips: [{ text: '$p^2 + 2 \\ge 27 > 3$', tone: 'green', tag: 'l11-done' }],
      },
    ],
    takeaway:
      'Whenever a prime $p \\ge 5$ appears inside a polynomial like $p^2 + 2$ or $p^2 + 11$, immediately check remainders modulo $3$ ($3 \\mid p^2 - 1$) and modulo $4$ ($8 \\mid p^2 - 1$); every prime $\\ge 5$ satisfies $p = 6k \\pm 1$.',
    relations: [
      { kind: 'requires', target: '1/thm-1.3' },
      { kind: 'motivates', target: '2/l2.16' },
      { kind: 'motivates', target: '2/l3.3' },
    ],
  },
  {
    id: 'l1.2',
    chapter: 2,
    badge: 'L1.2',
    title: 'Factorial Sum Square Test',
    kind: 'L1',
    stage: 'L1',
    mode: 'algebraic',
    source: 'Chapter 2 Foundation',
    priority: 'essential',
    page: 78,
    statement:
      'Show that for every integer $n \\ge 1$, $n! + (n+1)! + (n+2)! = n!(n+2)^2$, and determine all integers $n$ with $1 \\le n \\le 10$ for which $n! + (n+1)! + (n+2)!$ is a perfect square.',
    keyIdea:
      'Factor out $n!$ to expose $(n+2)^2$, reducing the square test to $n!$ being a square, then exhibit a prime with odd valuation $v_p(n!) = 1$ for every $2 \\le n \\le 10$.',
    steps: [
      {
        label: '1. Factor Out n! to Expose (n + 2)²',
        math: ['n! + (n+1)! + (n+2)! = n!\\bigl(1 + (n+1) + (n+1)(n+2)\\bigr) = n!(n^2 + 4n + 4) = n!(n+2)^2'],
        note: 'Pulling out the common $n!$ factor turns the sum into $n!\\cdot[1 + (n+1) + (n+2)(n+1)] = n!\\cdot(n+2)^2$, exposing a ready-made perfect square $(n + 2)^2$ so only $n!$ remains to test!',
        isKeyManipulation: true,
        tag: 'l12-fact',
        chips: [{ text: '$n!(n+2)^2$', tone: 'gold', tag: 'l12-fact' }],
      },
      {
        label: '2. Reduce to Parity of Prime Valuations of n!',
        math: ['n!(n+2)^2 = m^2 \\iff n! \\text{ is a square} \\iff \\forall p,\\; 2 \\mid v_p(n!)'],
        note: 'By Theorem 2.13(5), since $(n+2)^2$ already has even valuation at every prime, squareness depends solely on $n!$.',
        tag: 'l12-vp',
        chips: [{ text: '$2 \\mid v_p(n!)$', tone: 'blue', tag: 'l12-vp' }],
      },
      {
        label: '3. Test 1 ≤ n ≤ 10 via Largest Prime ≤ n',
        math: [
          'n = 1:\\; 1! = 1^2 \\;\\checkmark \\;(1!+2!+3! = 9 = 3^2)',
          'n \\in \\{2,3\\}:\\; v_2(n!)=1; \\quad n = 4:\\; v_3(4!)=1',
          'n \\in \\{5,6,7,8,9\\}:\\; v_5(n!)=1; \\quad n = 10:\\; v_7(10!)=1',
        ],
        note: 'Every $2 \\le n \\le 10$ has an odd prime valuation $v_p(n!) = 1$, leaving $n = 1$ as the unique solution.',
        tag: 'l12-test',
        chips: [{ text: 'Unique $n = 1$', tone: 'green', tag: 'l12-test' }],
      },
    ],
    takeaway:
      'To prove $n!$ ($n \\ge 2$) is never a perfect square, pick the largest prime $p \\le n$: whenever $n < 2p$, $p$ appears exactly once in $1, \\dots, n$, forcing $v_p(n!) = 1$ (odd); a fact that extends to all $n \\ge 2$ via Bertrand\'s Postulate.',
    relations: [
      { kind: 'requires', target: '2/thm-2.13' },
    ],
  },
  {
    id: 'l1.3',
    chapter: 2,
    badge: 'L1.3',
    title: 'Non-Monic Bilinear Diophantine Equation',
    kind: 'L1',
    stage: 'L1',
    mode: 'algebraic',
    source: 'Chapter 2 Foundation',
    page: 78,
    statement: 'Find all pairs of positive integers $(x, y)$ satisfying $2xy - 3x - 5y = 1$.',
    keyIdea:
      'Multiply by the leading coefficient $c = 2$ and add $(-3)(-5) = 15$ to complete the SFFT product $(2x - 5)(2y - 3) = 17$ (Theorem 2.15(1)).',
    steps: [
      {
        label: '1. Factor via Non-Monic SFFT',
        math: ['2xy - 3x - 5y = 1 \\xrightarrow{\\times 2} 4xy - 6x - 10y = 2 \\xrightarrow{+15} (2x - 5)(2y - 3) = 17'],
        note: 'Why multiply by $2$ before completing the bilinear product? Because clearing the fractional coefficient keeps every single factor inside $\\mathbb{Z}$, letting us list integer divisor pairs cleanly.',
        isKeyManipulation: true,
        tag: 'l13-sfft',
        chips: [{ text: '$(2x - 5)(2y - 3) = 17$', tone: 'gold', tag: 'l13-sfft' }],
      },
      {
        label: '2. Apply Domain Lower Bounds on x, y ≥ 1',
        math: ['x, y \\in \\mathbb{Z}_{>0} \\implies 2x - 5 \\ge -3 \\;\\text{ and }\\; 2y - 3 \\ge -1'],
        note: 'Because $17$ is prime, the four integer factor pairs are $(1,17), (17,1), (-1,-17), (-17,-1)$; both negative pairs fail the lower bounds.',
        tag: 'l13-bds',
        chips: [{ text: '$2x-5 \\ge -3,\\; 2y-3 \\ge -1$', tone: 'blue', tag: 'l13-bds' }],
      },
      {
        label: '3. Solve Surviving Positive Pairs & Verify',
        math: [
          '(2x - 5, 2y - 3) = (1, 17) \\implies (x, y) = (3, 10)',
          '(2x - 5, 2y - 3) = (17, 1) \\implies (x, y) = (11, 2)',
        ],
        note: 'Checks: $2(3)(10) - 3(3) - 5(10) = 60 - 9 - 50 = 1$ and $2(11)(2) - 3(11) - 5(2) = 44 - 33 - 10 = 1$.',
        tag: 'l13-ans',
        chips: [{ text: '$(3, 10)$ and $(11, 2)$', tone: 'green', tag: 'l13-ans' }],
      },
    ],
    takeaway:
      'For $cxy + ax + by = k$ with $c \\neq 1$, always multiply by $c$ first so $(cx+b)(cy+a) = ck + ab$ stays strictly in $\\mathbb{Z}$; then record explicit lower bounds on $cx+b$ and $cy+a$ before discarding negative divisor pairs.',
    relations: [
      { kind: 'requires', target: '2/thm-2.15' },
      { kind: 'motivates', target: '2/l2.5' },
    ],
  },
  {
    id: 'l1.4',
    chapter: 2,
    badge: 'L1.4',
    title: 'Counting Pairs with Fixed gcd and lcm',
    kind: 'L1',
    stage: 'L1',
    mode: 'algebraic',
    source: 'Chapter 2 Foundation',
    priority: 'essential',
    page: 79,
    statement:
      'Let $a, b \\in \\mathbb{Z}_{>0}$ satisfy $\\gcd(a, b) = 12$ and $\\operatorname{lcm}(a, b) = 2520$. Determine the number of ordered pairs $(a, b)$, and find the minimum possible value of $a + b$.',
    keyIdea:
      'Factor $12 = 2^2\\cdot 3$ and $2520 = 2^3\\cdot 3^2\\cdot 5\\cdot 7$: each prime where $v_p(12) < v_p(2520)$ independently offers $2$ assignments, and $a + b = 12(x+y)$ is minimized when coprime factors $xy = 210$ are as close as possible.',
    steps: [
      {
        label: '1. Count Ordered Pairs via Theorem 2.13(3)',
        math: [
          '12 = 2^2 \\cdot 3^1 \\cdot 5^0 \\cdot 7^0, \\qquad 2520 = 2^3 \\cdot 3^2 \\cdot 5^1 \\cdot 7^1',
          '\\{v_p(a), v_p(b)\\} = \\{v_p(12), v_p(2520)\\} \\;(\\forall p) \\implies 2^4 = 16 \\text{ ordered pairs}',
        ],
        note: 'At each of the $4$ primes $p \\in \\{2,3,5,7\\}$, $v_p(12) < v_p(2520)$ gives $2$ independent ordered choices for $(v_p(a), v_p(b))$.',
        tag: 'l14-cnt',
        chips: [{ text: '$2^4 = 16$ pairs', tone: 'blue', tag: 'l14-cnt' }],
      },
      {
        label: '2. Normalize a = 12x, b = 12y to Minimize a + b',
        math: ['a = 12x,\\; b = 12y \\;(\\gcd(x,y) = 1), \\qquad xy = \\frac{2520}{12} = 210 = 2\\cdot 3\\cdot 5\\cdot 7'],
        note: 'With $x \\le y$, $a + b = 12(x + 210/x)$ decreases strictly as $x$ increases toward $\\sqrt{210} \\approx 14.49$.',
        isKeyManipulation: true,
        tag: 'l14-min',
        chips: [{ text: '$xy = 210,\\; x \\to \\sqrt{210}$', tone: 'gold', tag: 'l14-min' }],
      },
      {
        label: '3. Select Balanced Coprime Split (14, 15)',
        math: ['x = 14,\\; y = 15 \\;(\\gcd(14,15) = 1) \\implies \\{a, b\\} = \\{168, 180\\} \\implies a + b = 348'],
        note: 'Testing divisors of $210$ downward from $14$ immediately hits $x = 14, y = 15$, yielding minimum sum $168 + 180 = 348$.',
        tag: 'l14-ans',
        chips: [{ text: '$\\min(a+b) = 348$', tone: 'green', tag: 'l14-ans' }],
      },
    ],
    takeaway:
      'When $\\gcd(a,b) = g$ and $\\operatorname{lcm}(a,b) = L$ ($g \\mid L$), the number of ordered pairs $(a,b)$ is always $2^{\\omega(L/g)}$; to minimize $a + b = g(x+y)$ with $xy = L/g$, pick the coprime divisor $x \\mid (L/g)$ closest to $\\sqrt{L/g}$.',
    relations: [
      { kind: 'requires', target: '1/thm-1.8' },
      { kind: 'requires', target: '2/thm-2.13' },
      { kind: 'motivates', target: '2/l2.4' },
      { kind: 'motivates', target: '2/l2.7' },
    ],
  },
  {
    id: 'l1.5',
    chapter: 2,
    badge: 'L1.5',
    title: 'Irrationality of √p + √q',
    kind: 'L1',
    stage: 'L1',
    mode: 'algebraic',
    source: 'Chapter 2 Foundation',
    priority: 'essential',
    page: 80,
    statement:
      'Using the Fundamental Theorem of Arithmetic, prove that if $p$ and $q$ are distinct primes, then $\\sqrt{p} + \\sqrt{q}$ is irrational.',
    keyIdea:
      'Square $r = \\sqrt{p} + \\sqrt{q} \\in \\mathbb{Q}$ once to isolate $\\sqrt{pq} \\in \\mathbb{Q}$, then contradict Theorem 2.7 via the parity of $v_p(pqv^2) = v_p(u^2)$.',
    steps: [
      {
        label: '1. Square Once to Isolate √(pq)',
        math: ['r = \\sqrt{p} + \\sqrt{q} \\in \\mathbb{Q} \\implies r^2 = p + q + 2\\sqrt{pq} \\implies \\sqrt{pq} = \\frac{r^2 - p - q}{2} \\in \\mathbb{Q}'],
        note: 'Squaring $r = \\sqrt{p} + \\sqrt{q}$ eliminates both separate square roots at once and leaves only ONE radical $\\sqrt{pq} = (r^2 - p - q)/2$, which must be rational if $r$ is rational.',
        tag: 'l15-sq',
        chips: [{ text: '$\\sqrt{pq} = \\frac{r^2-p-q}{2} \\in \\mathbb{Q}$', tone: 'blue', tag: 'l15-sq' }],
      },
      {
        label: '2. Clear Denominators & Apply p-adic Parity',
        math: ['\\sqrt{pq} = \\frac{u}{v} \\; (u, v \\in \\mathbb{Z}_{>0}) \\implies pqv^2 = u^2', '1 + 2v_p(v) = v_p(pqv^2) = v_p(u^2) = 2v_p(u)'],
        note: 'Because $p$ and $q$ are distinct primes, $v_p(pq) = 1$, forcing an odd integer $1 + 2v_p(v)$ to equal an even integer $2v_p(u)$.',
        isKeyManipulation: true,
        tag: 'l15-vp',
        chips: [{ text: '$1 + 2v_p(v) = 2v_p(u)$', tone: 'gold', tag: 'l15-vp' }],
      },
      {
        label: '3. Conclude Irrationality',
        math: ['\\text{Odd} = \\text{Even} \\;(\\text{contradiction}) \\implies \\sqrt{p} + \\sqrt{q} \\notin \\mathbb{Q}'],
        note: 'An odd number can never equal an even number, so our assumption $r \\in \\mathbb{Q}$ collapses; proving $\\sqrt{p} + \\sqrt{q}$ is irrational for every pair of distinct primes!',
        tag: 'l15-done',
        chips: [{ text: '$\\sqrt{p} + \\sqrt{q} \\notin \\mathbb{Q}$', tone: 'green', tag: 'l15-done' }],
      },
    ],
    takeaway:
      'Squaring $\\sqrt{p} + \\sqrt{q}$ once collapses a two-radical sum into a single radical $\\sqrt{pq}$, which is instantly killed by Theorem 2.16(1) since $v_p(pq) = 1$ is odd.',
    relations: [
      { kind: 'requires', target: '2/thm-2.16' },
      { kind: 'requires', target: '2/thm-2.7' },
      { kind: 'motivates', target: '2/l2.1' },
    ],
  },
];
