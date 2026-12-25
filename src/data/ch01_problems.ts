import type { ProofItemData } from './types';

/**
 * Chapter 1: Level 2 ISI/CMI PYQs & Olympiad Problems (L2.1–2.13 omitting L2.12, 12 items)
 *           + Level 3 Advanced Olympiad Problems (L3.1–3.5, 5 items)
 * Total: 17 verified items from ch01.pdf
 */
export const CH01_PROBLEMS_ITEMS: ProofItemData[] = [
  // ---------- 12 LEVEL 2 PROBLEMS (10 ISI/CMI PYQs + 2 Titu 104) ----------
  {
    id: 'l2.1',
    chapter: 1,
    badge: 'L2.1',
    title: 'CMI 2015, Part A, Q3: Magic Numbers',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'CMI 2015 Part A Q3',
    isPyq: true,
    page: 40,
    statement:
      'Call a positive integer $n \\ge 2$ a "magic number" if for every $a, b \\in \\mathbb{Z}_{>0}$, $\\operatorname{lcm}(a, b) = n$ implies either $a = n$ or $b = n$. Which of the following are magic numbers? (i) $100$, (ii) $128$, (iii) $127$, (iv) $121\\cdot 13$.',
    hint:
      'Try splitting a small composite like $6 = 2 \\cdot 3$ into coprime factors $u, v > 1$ to see what breaks the rule. Which positive integers $n \\ge 2$ have no nontrivial coprime factorization?',
    keyIdea:
      'Test a small composite number like $6$: since $\\operatorname{lcm}(2, 3) = 6$, any coprime factorization $n = uv$ with $1 < u, v < n$ breaks the condition. Only prime powers $n = p^k$ avoid such a split, so check whether prime powers are always magic numbers.',
    steps: [
      {
        label: '1. Numbers with two distinct prime factors fail',
        math: [
          'n = u v \\text{ with } \\gcd(u, v) = 1,\\; 1 < u, v < n \\implies \\operatorname{lcm}(u, v) = uv = n',
        ],
        note: 'If $n$ has at least two distinct prime factors, pick a prime $p \\mid n$ with maximal power $p^e \\parallel n$ and write $n = uv$ where $u = p^e$ and $v = n/p^e$. Then $1 < u, v < n$ and $\\gcd(u, v) = 1$, so $\\operatorname{lcm}(u, v) = uv = n$, showing $n$ is not a magic number.',
        isKeyManipulation: true,
        tag: 'cmi15-split',
        chips: [{ text: '2 distinct primes $\\Rightarrow$ not a magic number', tone: 'red', tag: 'cmi15-split' }],
      },
      {
        label: '2. Prime powers are magic numbers',
        math: [
          'n = p^k \\implies a = p^i,\\; b = p^j \\quad (0 \\le i, j \\le k)',
          '\\operatorname{lcm}(p^i, p^j) = p^{\\max(i,j)} = p^k \\implies \\max(i, j) = k \\implies a = n \\text{ or } b = n',
        ],
        note: 'When $n = p^k$, every divisor of $n$ has the form $p^i$ with $0 \\le i \\le k$. Hence $\\operatorname{lcm}(p^i, p^j) = p^{\\max(i,j)} = p^k$ forces $\\max(i, j) = k$, so either $a = n$ or $b = n$. Thus the magic numbers are precisely the prime powers $p^k$ ($k \\ge 1$).',
        isKeyManipulation: true,
        tag: 'cmi15-pp',
        chips: [{ text: 'Magic number $\\iff n = p^k$', tone: 'gold', tag: 'cmi15-pp' }],
      },
      {
        label: '3. Testing the four candidates',
        math: [
          '\\text{(i) } 100 = 2^2\\cdot 5^2 \\;(\\text{no: } \\operatorname{lcm}(4,25)=100), \\qquad \\text{(ii) } 128 = 2^7 \\;(\\text{yes})',
          '\\text{(iii) } 127 \\text{ is prime } (127^1)\\;(\\text{yes}), \\qquad \\text{(iv) } 121\\cdot 13 = 11^2\\cdot 13 \\;(\\text{no})',
        ],
        note: 'Factoring each candidate settles all four cases directly: $100 = 2^2 \\cdot 5^2$ and $121\\cdot 13 = 11^2 \\cdot 13$ have two distinct prime factors, whereas $128 = 2^7$ and $127$ are single prime powers. Therefore only (ii) and (iii) are magic numbers.',
        tag: 'cmi15-ans',
        chips: [{ text: 'Answer: (ii) 128 and (iii) 127', tone: 'green', tag: 'cmi15-ans' }],
      },
    ],
    takeaway:
      'For structural questions about $\\operatorname{lcm}$, decompose $n$ into maximal coprime prime-power factors $n = \\prod p_i^{e_i}$; prime powers are the only integers that cannot be written as the $\\operatorname{lcm}$ of two strictly smaller divisors.',
    pitfall:
      'Do not mistake "magic number" for "prime number" and exclude prime powers like $128 = 2^7$. Every divisor of $2^7$ is a power of $2$, so any two proper divisors have $\\operatorname{lcm}$ at most $2^6 = 64 < 128$.\n\nConversely, check $127$ directly: no prime up to $\\sqrt{127} < 12$ divides it, so $127$ is prime, whereas $121 \\cdot 13 = 11^2 \\cdot 13$ splits into coprime factors $121$ and $13$.',
    relations: [{ kind: 'requires', target: '1/thm-1.11' }],
  },
  {
    id: 'l2.2',
    chapter: 1,
    badge: 'L2.2',
    title: 'CMI 2015, Part B, Q5: Maximum Polynomial GCD',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'CMI 2015 Part B Q5',
    isPyq: true,
    page: 40,
    statement:
      'Find the largest possible value of $\\gcd(2n + 9,\\; 6n^2 + 11n - 2)$ as $n$ ranges over all positive integers, and exhibit an $n$ attaining it.',
    hint:
      'Use Lemma 1.9 (or Lemma 1.19) to eliminate $n$ from $6n^2 + 11n - 2$ using $2n + 9$. Remember that $2n + 9$ is always odd, so check which divisors of the resulting constant are actually attainable.',
    keyIdea:
      'When asked for the maximum of $\\gcd(an + b, P(n))$, eliminate $n$ step by step using Lemma 1.9 until a constant $C$ remains. That gives an upper bound dividing $C$, and we still need to strip factors coprime to $an + b$ and exhibit an integer $n$ attaining the bound.',
    steps: [
      {
        label: '1. Eliminating the n² term',
        math: ['(6n^2 + 11n - 2) - 3n(2n + 9) = -16n - 2', '\\gcd(2n + 9,\\; 6n^2 + 11n - 2) = \\gcd(2n + 9,\\; 16n + 2)'],
        note: 'Subtracting $3n(2n + 9)$ removes the leading $6n^2$ term by Lemma 1.9, reducing the quadratic entry to $-16n - 2$ without changing the $\\gcd$. Since $\\gcd(a, -b) = \\gcd(a, b)$, we may replace $-16n - 2$ by $16n + 2$.',
        tag: 'cmi15b5-1',
        chips: [{ text: '$\\gcd(2n+9,\\, 16n+2)$', tone: 'blue', tag: 'cmi15b5-1' }],
      },
      {
        label: '2. Eliminating the linear term and stripping 2',
        math: ['(16n + 2) - 8(2n + 9) = -70', '\\gcd(2n + 9,\\; 16n + 2) = \\gcd(2n + 9,\\; 70) = \\gcd(2n + 9,\\; 35)'],
        note: 'Subtracting $8(2n + 9)$ eliminates $n$ completely and leaves $-70$, so the $\\gcd$ equals $\\gcd(2n + 9, 70)$. Because $2n + 9$ is odd for every integer $n$, we have $\\gcd(2n + 9, 2) = 1$, so Lemma 1.16(d) strips the factor $2$ and lowers the bound to $35$.',
        isKeyManipulation: true,
        tag: 'cmi15b5-2',
        chips: [
          { text: '$\\gcd(2n+9, 70) = \\gcd(2n+9, 35)$', tone: 'gold', tag: 'cmi15b5-2' },
        ],
      },
      {
        label: '3. Exhibiting an attaining value n = 13',
        math: ['2n + 9 \\equiv 0 \\pmod{35} \\iff 2n \\equiv 26 \\pmod{35} \\iff n \\equiv 13 \\pmod{35}', 'n = 13: \\quad 2(13)+9 = 35, \\quad 6(13)^2 + 11(13) - 2 = 1155 = 35 \\cdot 33'],
        note: 'A divisibility bound does not establish a maximum until we construct an attaining $n$. Setting $2n + 9 = 35$ yields $n = 13$, where $6(13)^2 + 11(13) - 2 = 1155 = 35 \\cdot 33$, confirming that the maximum is $35$ (attained whenever $n \\equiv 13 \\pmod{35}$).',
        tag: 'cmi15b5-3',
        chips: [{ text: 'Max $= 35$ at $n = 13$', tone: 'green', tag: 'cmi15b5-3' }],
      },
    ],
    altSolutions: [
      {
        title: 'Alt: Direct resultant substitution (Lem 1.19)',
        summary: 'Evaluate $2^2 P(-9/2)$ directly to eliminate $n$, then strip powers of $2$.',
        steps: [
          {
            label: '1. Evaluating 4P(-9/2)',
            math: [
              '4P\\!\\left(-\\frac{9}{2}\\right) = 6(-9)^2 + 22(-9) - 8 = 486 - 198 - 8 = 280 = 2^3 \\cdot 35',
              '\\text{Strip } 2^3 \\text{ (since } 2n+9 \\text{ is odd)} \\implies d \\mid 35',
            ],
            note: 'Multiplying $P(n)$ by $2^2 = 4$ clears the denominator in $P(-9/2)$ and gives $d \\mid 280 = 2^3 \\cdot 35$. Since $2n + 9$ is always odd, stripping $2^3$ leaves $d \\mid 35$, which is attained at $2n + 9 = 35$, i.e., $n = 13$.',
            isKeyManipulation: true,
          },
        ],
      },
    ],
    takeaway:
      'After reducing $\\gcd(an + b, P(n))$ to $\\gcd(an + b, C)$, check whether $an + b$ is automatically coprime to any prime factor of $a$; here $2n + 9$ is odd, which reduces the candidate ceiling from $70$ to $35$.',
    pitfall:
      'Stopping at $\\gcd(2n + 9, 70) \\le 70$ without checking parity gives the wrong answer $70$, since $2n + 9$ is never even; moreover, even after lowering the ceiling to $35$, a complete Part B proof must exhibit a positive integer such as $n = 13$ attaining $35$.',
    relations: [
      { kind: 'requires', target: '1/lem-1.9' },
      { kind: 'requires', target: '1/lem-1.19' },
    ],
  },
  {
    id: 'l2.3',
    chapter: 1,
    badge: 'L2.3',
    title: 'CMI 2016, Part A, Q7: Subadditive / Ideal Closure',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'CMI 2016 Part A Q7',
    isPyq: true,
    page: 41,
    statement:
      'Let $S \\subseteq \\mathbb{Z}_{\\ge 0}$ be a subset containing $0$ such that: (1) $1 \\notin S$; (2) if $a, b \\in S$, then $a + b \\in S$; (3) if $a, b \\in S$ with $a \\ge b$, then $a - b \\in S$. Determine which statements must be true: (i) $S$ is either $\\{0\\}$ or infinite; (ii) if $a, b \\in S$ are not both zero, then $\\gcd(a, b) \\in S$; (iii) $S$ contains an even positive integer; (iv) $S$ cannot contain two consecutive odd integers.',
    hint:
      'Extend $S$ symmetrically to negative integers by setting $I = S \\cup (-S)$ and verify that $I$ is closed under subtraction. Apply Theorem 1.15, and remember not to overlook the case $S = \\{0\\}$.',
    keyIdea:
      'Closure under both addition and nonnegative subtraction is the nonnegative half of an additive subgroup of $\\mathbb{Z}$. Mirroring $S$ across $0$ to form $I = S \\cup (-S)$ lets us apply Theorem 1.15 to classify every possible set $S$ at once.',
    steps: [
      {
        label: '1. Classifying S as {0} or dℤ≥0',
        math: [
          'x, y \\in S \\Rightarrow x - y = \\pm|x - y| \\in I; \\qquad x \\in S,\\; -b \\in -S \\Rightarrow x - (-b) = x + b \\in S \\subseteq I',
          'I = S \\cup (-S) \\text{ is closed under subtraction } \\implies I = d\\mathbb{Z} \\quad (\\text{Thm 1.15})',
          '1 \\notin S \\implies d = 0 \\;\\text{ or }\\; d \\ge 2 \\implies S = \\{0\\} \\;\\text{ or }\\; S = d\\mathbb{Z}_{\\ge 0}\\; (d \\ge 2)',
        ],
        note: 'Because $0 \\in S$, the mirrored set $I = S \\cup (-S)$ is nonempty. Checking all four sign combinations shows $I$ is closed under subtraction: same-sign pairs give $\\pm|x - y| \\in I$ by axiom (3), and opposite-sign pairs give $\\pm(a + b) \\in I$ by axiom (2).\n\nBy Theorem 1.15, $I = d\\mathbb{Z}$ for some $d \\ge 0$. Since $S \\subseteq \\mathbb{Z}_{\\ge 0}$, we get $S = I \\cap \\mathbb{Z}_{\\ge 0} = d\\mathbb{Z}_{\\ge 0}$, and $1 \\notin S$ rules out $d = 1$, leaving $S = \\{0\\}$ or $S = d\\mathbb{Z}_{\\ge 0}$ with $d \\ge 2$.',
        isKeyManipulation: true,
        tag: 'cmi16-ideal',
        chips: [{ text: '$S = \\{0\\}$ or $d\\mathbb{Z}_{\\ge 0}\\,(d\\ge 2)$', tone: 'gold', tag: 'cmi16-ideal' }],
      },
      {
        label: '2. Evaluating statements (i) and (ii)',
        math: [
          '\\text{(i) } d = 0 \\Rightarrow S = \\{0\\};\\quad d \\ge 2 \\Rightarrow S = d\\mathbb{Z}_{\\ge 0} \\text{ is infinite } \\implies \\text{true}',
          '\\text{(ii) } a, b \\in S \\;(\\text{not both } 0) \\implies d \\mid \\gcd(a, b) \\implies \\gcd(a, b) \\in d\\mathbb{Z}_{\\ge 0} = S \\implies \\text{true}',
        ],
        note: 'Both claims (i) and (ii) follow directly from $S = d\\mathbb{Z}_{\\ge 0}$. You can also prove the second claim without Theorem 1.15: Euclid’s subtraction steps on $a, b \\in S$ stay inside $S$ by the subtraction axiom and terminate at $\\gcd(a, b) \\in S$.',
        tag: 'cmi16-t',
        chips: [{ text: '(i) true, (ii) true', tone: 'green', tag: 'cmi16-t' }],
      },
      {
        label: '3. Evaluating statements (iii) and (iv)',
        math: [
          '\\text{(iii) Counterexample: } S = \\{0\\} \\text{ contains no positive even integer } \\implies \\text{false}',
          '\\text{(iv) If } 2k-1, 2k+1 \\in S \\implies \\gcd(2k-1, 2k+1) = 1 \\in S \\;(\\text{contradiction})',
          '\\text{Hence } S \\text{ cannot contain consecutive odd integers } \\implies \\text{(iv) true.}',
        ],
        note: 'The trivial set $S = \\{0\\}$ satisfies all three axioms yet contains no positive integers at all, so claim (iii) is false.\n\nFor claim (iv), any two consecutive odd integers are coprime. Containing both would force $1 = \\gcd(2k - 1, 2k + 1) \\in S$ by the previous step, contradicting $1 \\notin S$, so the claim is true.',
        tag: 'cmi16-f',
        chips: [{ text: 'Check the $S = \\{0\\}$ edge case', tone: 'red', tag: 'cmi16-f' }],
      },
    ],
    takeaway:
      'Whenever an axiom system admits the trivial subgroup $S = \\{0\\}$, test that edge case against every claim asserting the existence of a positive element.',
    pitfall:
      'Forgetting the trivial set $S = \\{0\\}$ leads straight into marking claim (iii) true. For every nontrivial ideal $S = d\\mathbb{Z}_{\\ge 0}$ with $d \\ge 2$, the multiple $2d$ is a positive even integer in $S$, so $S = \\{0\\}$ is the unique counterexample.\n\nAlso verify that $I \\cap \\mathbb{Z}_{\\ge 0} = S$. This holds because $S \\subseteq \\mathbb{Z}_{\\ge 0}$, which ensures $(-S) \\cap \\mathbb{Z}_{\\ge 0} = \\{0\\} \\subseteq S$.',
    relations: [
      { kind: 'requires', target: '1/thm-1.7' },
      { kind: 'requires', target: '1/thm-1.15' },
    ],
  },
  {
    id: 'l2.4',
    chapter: 1,
    badge: 'L2.4',
    title: 'CMI 2018, Part B, Q6: Carrom Striker Bounce Number',
    kind: 'L2',
    stage: 'L2',
    mode: 'live',
    liveModuleId: 'carrom-billiard',
    source: 'CMI 2018 Part B Q6',
    isPyq: true,
    priority: 'essential',
    page: 42,
    bookFigure: 'CMI 2018 · Part B, Q6 (15 Marks) · Fig 1.7 Carrom Unfolding',
    statementDiagram: 'carrom-examples',
    statement:
      'Treat the unit square in the plane as a carrom board. Assume the striker is just a point, moving with no friction (so it goes forever), and that when it hits an edge, the angle of reflection is equal to the angle of incidence, as in real life. If the striker ever hits a corner it falls into the pocket and disappears. The trajectory of the striker is completely determined by its starting point $(x, y)$ and its initial velocity $\\overrightarrow{(p, q)}$.\n\nIf the striker eventually returns to its initial state (i.e. initial position and initial velocity), we define its bounce number to be the number of edges it hits before returning to its initial state for the first time. For example, the trajectory with initial state $[(.5, .5);\\; \\overrightarrow{(1, 0)}]$ has bounce number $2$ and it returns to its initial state for the first time in $2$ time units. And the trajectory with initial state $[(.25, .75);\\; \\overrightarrow{(1, 1)}]$ has bounce number $4$.\n\n(a) Suppose the striker has initial state $[(.5, .5);\\; \\overrightarrow{(p, q)}]$. If $p > q \\ge 0$ then what is its velocity after it hits an edge for the first time? What if $q > p \\ge 0$? [2 marks]\n(b) Draw a trajectory with bounce number $5$ or justify why it is impossible. [3 marks]\n(c) Consider the trajectory with initial state $[(x, y);\\; \\overrightarrow{(p, 0)}]$ where $p$ is a positive integer. In how much time will the striker first return to its initial state? [2 marks]\n(d) What is the bounce number for the initial state $[(x, y);\\; \\overrightarrow{(p, q)}]$ where $p, q$ are relatively prime positive integers, assuming the striker never hits a corner? [8 marks]',
    hint:
      'Track the horizontal and vertical coordinates independently (or unfold the unit square into a grid of reflected squares). Count how many wall crossings occur along each axis before both position and velocity repeat.',
    keyIdea:
      'At each wall bounce, only one velocity component flips sign while the other stays untouched. That means the $x$- and $y$-coordinates evolve as independent one-dimensional oscillations.\n\nEquivalently, unfolding the square across its walls straightens the trajectory into a ray on $\\mathbb{Z}^2$, turning return to the initial state into a synchronization problem between two periods.',
    steps: [
      {
        label: 'Part (a) [2 marks]: First reflection from (0.5, 0.5)',
        math: [
          't_{\\text{vert}} = \\frac{1 - 0.5}{p} = \\frac{1}{2p} \\;(p > 0), \\qquad t_{\\text{horiz}} = \\frac{1 - 0.5}{q} = \\frac{1}{2q} \\;(q > 0)',
          'p > q \\ge 0 \\implies t_{\\text{vert}} < t_{\\text{horiz}} \\implies \\text{hits } x = 1 \\text{ first} \\implies \\overrightarrow{(-p, q)}',
          'q > p \\ge 0 \\implies t_{\\text{horiz}} < t_{\\text{vert}} \\implies \\text{hits } y = 1 \\text{ first} \\implies \\overrightarrow{(p, -q)}',
        ],
        note: 'Starting from $(0.5, 0.5)$ with $p, q \\ge 0$, the striker moves right and up toward the walls $x = 1$ and $y = 1$. Comparing the arrival times $1/(2p)$ and $1/(2q)$ reveals which wall is struck first.\n\nA vertical wall reverses only the $x$-velocity, and a horizontal wall reverses only the $y$-velocity. In the boundary cases, $q = 0$ hits $x = 1$ directly and $p = 0$ hits $y = 1$.',
        isKeyManipulation: true,
        tag: 'first',
        chips: [
          { text: '$p > q \\Rightarrow \\overrightarrow{(-p, q)}$', tone: 'blue', tag: 'first' },
          { text: '$q > p \\Rightarrow \\overrightarrow{(p, -q)}$', tone: 'gold', tag: 'folded' },
        ],
      },
      {
        label: 'Part (b) [3 marks]: Why bounce number 5 is impossible',
        math: [
          '\\text{Vertical bounce: } (v_x, v_y) \\mapsto (-v_x, v_y), \\qquad \\text{Horizontal bounce: } (v_x, v_y) \\mapsto (v_x, -v_y)',
          'v_x^{\\text{final}} = (-1)^V v_x = v_x \\;\\text{ and }\\; v_y^{\\text{final}} = (-1)^H v_y = v_y',
          '\\implies V = 2a \\text{ and } H = 2b \\text{ are both even} \\implies B = V + H = 2(a + b) \\neq 5',
        ],
        note: 'To restore the initial velocity $\\overrightarrow{(p, q)}$, each nonzero velocity component must reverse sign an even number of times.\n\nIf a component is $0$, the striker never meets the perpendicular walls, giving $0$ bounces in that direction, which is also even. Thus the total bounce count $V + H$ is always even, ruling out bounce number $5$.',
        isKeyManipulation: true,
        tag: 'parity',
        chips: [{ text: '$V + H = 2a + 2b$ (always even)', tone: 'violet', tag: 'parity' }],
      },
      {
        label: 'Part (c) [2 marks]: Return time for [(x, y); (p, 0)]',
        math: [
          '\\text{Path: } (x, y) \\xrightarrow{1 - x} (1, y) \\xrightarrow{\\;1\\;} (0, y) \\xrightarrow{\\;x\\;} (x, y)',
          '\\text{Total distance} = (1 - x) + 1 + x = 2 \\quad (\\text{independent of } x)',
          'T = \\frac{\\text{distance}}{\\text{speed}} = \\frac{2}{p} \\text{ time units} \\quad (\\text{with bounce number } 2)',
        ],
        note: 'With $q = 0$, the striker travels purely horizontally along height $y$ at speed $p$. It passes through $(x, y)$ once earlier while moving left with velocity $\\overrightarrow{(-p, 0)}$, which is not the initial state; both position and velocity $\\overrightarrow{(p, 0)}$ are first restored after distance $2$, in time $2/p$.',
        isKeyManipulation: true,
        tag: 'time',
        chips: [{ text: 'Return time $T = 2/p$ ($2$ bounces)', tone: 'blue', tag: 'time' }],
      },
      {
        label: 'Part (d) [8 marks]: Bounce number 2(p + q) for coprime velocities',
        math: [
          'x\\text{-state } (x, +p) \\text{ returns at } t = \\frac{2k}{p} \\; (k \\in \\mathbb{Z}_{>0},\\; 2k \\text{ vertical bounces})',
          'y\\text{-state } (y, +q) \\text{ returns at } t = \\frac{2m}{q} \\; (m \\in \\mathbb{Z}_{>0},\\; 2m \\text{ horizontal bounces})',
          '\\frac{2k}{p} = \\frac{2m}{q} \\iff kq = mp \\;\\xrightarrow{\\;\\gcd(p,q)=1\\;}\\; k_{\\min} = p,\\; m_{\\min} = q,\\; t_{\\min} = 2',
          '\\text{Bounce number} = 2k_{\\min} + 2m_{\\min} = 2p + 2q = 2(p + q)',
        ],
        note: 'Because vertical bounces preserve $(y, v_y)$ and horizontal bounces preserve $(x, v_x)$, the two coordinates act as independent one-dimensional motions from Part (c). Simultaneous return requires $2k/p = 2m/q$, or equivalently $kq = mp$.\n\nSince $\\gcd(p, q) = 1$, Euclid’s Lemma (Thm 1.8d) gives $p \\mid k$ and $q \\mid m$, so the first joint return occurs at $k = p$ and $m = q$ at time $t = 2$. Avoiding corners ensures vertical and horizontal hits never coincide, giving $2p + 2q = 2(p + q)$ bounces.',
        isKeyManipulation: true,
        tag: 'total',
        chips: [
          { text: '$k = p, m = q$ at $t = 2$', tone: 'gold', tag: 'target' },
          { text: 'Bounce number $= 2(p + q)$', tone: 'green', tag: 'total' },
        ],
      },
    ],
    altSolutions: [
      {
        title: 'Method 2: Unfolding into the reflected Z² grid',
        summary: 'Reflect the unit square across every wall to straighten the trajectory into the ray $(x + pt, y + qt)$.',
        steps: [
          {
            label: '1. Straightening the path by reflecting tiles',
            math: [
              '(X(t), Y(t)) = (x + pt,\\; y + qt), \\qquad t \\ge 0',
              '\\text{Tile } (a, b) \\text{ has original orientation} \\iff a \\equiv 0 \\pmod 2 \\text{ and } b \\equiv 0 \\pmod 2',
            ],
            note: 'Reflecting the board across a vertical line $X = n$ reverses horizontal orientation; reflecting across $Y = m$ reverses vertical orientation. Thus $(X(t), Y(t))$ corresponds to the exact initial state $[(x, y); \\overrightarrow{(p, q)}]$ if and only if $(X(t) - x, Y(t) - y) = (2k, 2m)$ for positive integers $k, m$.',
            tag: 'target',
          },
          {
            label: '2. Minimal even-tile hit and crossing count',
            math: [
              '(pt, qt) = (2k, 2m) \\implies \\frac{k}{m} = \\frac{p}{q} \\;\\xrightarrow{\\;\\gcd(p,q)=1\\;}\\; (2k, 2m)_{\\min} = (2p, 2q) \\text{ at } t = 2',
              '\\text{Vertical grid lines crossed: } 2p, \\quad \\text{Horizontal grid lines crossed: } 2q \\implies 2(p + q)',
            ],
            note: 'From $(x, y)$ to $(x + 2p, y + 2q)$ with $0 < x, y < 1$, the straight segment crosses exactly the $2p$ vertical lines $X = 1, 2, \\dots, 2p$ and the $2q$ horizontal lines $Y = 1, 2, \\dots, 2q$. Since it never hits a corner, no crossing is a lattice point $(i, j)$, so all $2p + 2q$ crossings are distinct edge bounces.',
            isKeyManipulation: true,
            tag: 'total',
            chips: [{ text: 'Straight ray $(x,y) \\to (x+2p, y+2q)$', tone: 'green', tag: 'total' }],
          },
        ],
      },
    ],
    takeaway:
      'Decoupling the $x$- and $y$-coordinates, or unfolding the board into reflected $\\mathbb{Z}^2$ tiles, turns wall reflections into linear periodic motion.\n\nRestoring both position and velocity requires an even number of bounces along each axis, and $\\gcd(p, q) = 1$ sets the first joint return at $t = 2$ with $2(p + q)$ bounces.',
    pitfall:
      'Returning to the initial position $(x, y)$ is not the same as returning to the initial state (both position and velocity). In the example $[(.5,.5); \\overrightarrow{(1,0)}]$, the striker passes through $(.5, .5)$ at $t = 1$ heading left with velocity $\\overrightarrow{(-1, 0)}$, which is only half a cycle.',
    relations: [
      { kind: 'requires', target: '1/thm-1.7' },
      { kind: 'requires', target: '1/thm-1.8' },
    ],
  },
  {
    id: 'l2.5',
    chapter: 1,
    badge: 'L2.5',
    title: 'ISI UGA 2021, Q17: Prime Polynomial GCD',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGA 2021 Q17',
    isPyq: true,
    priority: 'essential',
    page: 43,
    statement:
      'Let $p$ be a prime number. What is the set of all possible values of $\\gcd(p^3 + p^2 + p + 11,\\; p^2 + 1)$? (A) $\\{1, 2, 5, 10\\}$ (B) $\\{2, 5, 10\\}$ (C) $\\{1, 5, 10\\}$ (D) $\\{1, 2, 10\\}$.',
    hint:
      'Perform one polynomial division of $p^3 + p^2 + p + 11$ by $p^2 + 1$ to leave a constant remainder. Then test $p = 2$ and odd primes $p \\ge 3$ separately to see which divisors of that constant occur.',
    keyIdea:
      'Whenever one argument in a polynomial $\\gcd$ has higher degree than the other, divide the higher-degree polynomial by the lower-degree one using Lemma 1.9. Here $p^3 + p^2 + p + 11$ divides neatly by $p^2 + 1$ with constant remainder $10$, and the hypothesis that $p$ is prime then restricts parity.',
    steps: [
      {
        label: '1. Polynomial Euclidean reduction',
        math: [
          'p^3 + p^2 + p + 11 = (p + 1)(p^2 + 1) + 10',
          '\\gcd(p^3 + p^2 + p + 11,\\; p^2 + 1) = \\gcd(p^2 + 1,\\; 10)',
        ],
        note: 'Grouping terms gives $p^3 + p^2 + p + 11 = (p + 1)(p^2 + 1) + 10$. Applying Lemma 1.9 reduces the cubic $\\gcd$ to $\\gcd(p^2 + 1, 10)$, so every possible value must be a divisor of $10$.',
        isKeyManipulation: true,
        tag: 'isi21-red',
        chips: [{ text: '$\\gcd(p^2 + 1, 10)$', tone: 'gold', tag: 'isi21-red' }],
      },
      {
        label: '2. Ruling out 1 using prime parity',
        math: [
          'p = 2 \\implies p^2 + 1 = 5 \\implies \\gcd(5, 10) = 5',
          'p \\text{ odd prime} \\implies p^2 + 1 \\text{ is even} \\implies 2 \\mid \\gcd(p^2 + 1, 10)',
        ],
        note: 'No prime $p$ gives $\\gcd(p^2 + 1, 10) = 1$: when $p = 2$, we get $\\gcd(5, 10) = 5$, and when $p$ is an odd prime, $p^2 + 1$ is even, so $2$ divides $\\gcd(p^2 + 1, 10)$.',
        isKeyManipulation: true,
        tag: 'isi21-par',
        chips: [{ text: '$1$ cannot occur for prime $p$', tone: 'red', tag: 'isi21-par' }],
      },
      {
        label: '3. Verifying all three values {2, 5, 10}',
        math: [
          'p = 2 \\to \\gcd(5, 10) = 5, \\qquad p = 3 \\to \\gcd(10, 10) = 10, \\qquad p = 5 \\to \\gcd(26, 10) = 2',
        ],
        note: 'Testing the first three primes $p = 2, 3, 5$ produces $5, 10,$ and $2$ respectively. Since $1$ is excluded and every remaining divisor of $10$ is attained, the set of possible values is $\\{2, 5, 10\\}$, which is Option (B).',
        tag: 'isi21-ans',
        chips: [{ text: 'Option (B): $\\{2, 5, 10\\}$', tone: 'green', tag: 'isi21-ans' }],
      },
    ],
    takeaway:
      'In GCD problems restricted to primes, check $p = 2$ separately from odd primes $p \\ge 3$; the fixed parity of odd primes often eliminates $1$ as a possible value.',
    pitfall:
      'Choosing Option (A) $\\{1, 2, 5, 10\\}$ ignores primality (composite $n = 4$ gives $\\gcd(17, 10) = 1$, whereas every odd prime forces $2 \\mid (p^2 + 1)$); conversely, forgetting the even prime $p = 2$ drops $5$ from the answer, since every odd prime gives an even $\\gcd \\in \\{2, 10\\}$ and $p = 2$ is the unique prime producing $5$.',
    relations: [
      { kind: 'requires', target: '1/lem-1.9' },
      { kind: 'requires', target: '1/lem-1.19' },
    ],
  },
  {
    id: 'l2.6',
    chapter: 1,
    badge: 'L2.6',
    title: 'ISI UGA 2022, Q9: Equal Remainders Criterion',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGA 2022 Q9',
    isPyq: true,
    priority: 'essential',
    page: 44,
    statement:
      'A positive integer $N > 1$ divides $71, 104,$ and $159$ leaving the same remainder $r$. Find $3N + 4r$. (A) $53$ (B) $55$ (C) $57$ (D) $59$.',
    hint:
      'If $71$, $104$, and $159$ all leave the same remainder $r$ upon division by $N$, what must $N$ divide when you subtract one number from another? Remember to verify $N > 1$ before computing $3N + 4r$.',
    keyIdea:
      'When an unknown modulus $N$ leaves the same unknown remainder $r$ on several integers, subtracting the numbers eliminates $r$ altogether. Thus $N$ must divide every pairwise difference, narrowing $N$ to a divisor of $\\gcd(104 - 71, 159 - 104) = 11$.',
    steps: [
      {
        label: '1. Canceling the unknown remainder r',
        math: [
          '71 = Nq_1 + r, \\quad 104 = Nq_2 + r, \\quad 159 = Nq_3 + r',
          'N \\mid (104 - 71) = 33 \\;\\text{ and }\\; N \\mid (159 - 104) = 55',
        ],
        note: 'When two numbers share the same remainder $r$ upon division by $N$, subtracting them makes $r - r = 0$, leaving an exact multiple of $N$; so $N$ must divide both $33$ and $55$.',
        isKeyManipulation: true,
        tag: 'isi22-diff',
        chips: [{ text: '$N \\mid \\gcd(33, 55) = 11$', tone: 'gold', tag: 'isi22-diff' }],
      },
      {
        label: '2. Determining N = 11 and r = 5',
        math: [
          'N > 1 \\;\\land\\; N \\mid 11 \\implies N = 11',
          '71 = 11(6) + 5 \\implies r = 5 \\quad (104 = 11\\cdot 9 + 5,\\; 159 = 11\\cdot 14 + 5)',
        ],
        note: 'Because $\\gcd(33, 55) = 11$ is prime and $N > 1$, the only possible divisor is $N = 11$; dividing any of the three numbers by $11$ confirms the common remainder $r = 5$.',
        tag: 'isi22-nr',
        chips: [{ text: '$N = 11,\\; r = 5$', tone: 'blue', tag: 'isi22-nr' }],
      },
      {
        label: '3. Computing 3N + 4r',
        math: ['3N + 4r = 3(11) + 4(5) = 33 + 20 = 53'],
        note: 'Substituting the uniquely determined values $N = 11$ and $r = 5$ into $3N + 4r$ yields $33 + 20 = 53$, corresponding to Option (A).',
        tag: 'isi22-ans',
        chips: [{ text: 'Option (A): $53$', tone: 'green', tag: 'isi22-ans' }],
      },
    ],
    takeaway:
      'A positive integer $N$ leaves the same remainder on $a, b, c$ if and only if $N$ divides $\\gcd(b - a,\\, c - b)$.',
    pitfall:
      'Watch the variable order in $3N + 4r$: swapping $N$ and $r$ evaluates $3(5) + 4(11) = 59$, which is the distractor Option (D). Checking the third difference $159 - 71 = 88$ is redundant since $88 = 33 + 55$, and the condition $N > 1$ is what eliminates $N = 1$.',
    relations: [
      { kind: 'requires', target: '1/thm-1.3' },
      { kind: 'requires', target: '1/thm-1.5' },
    ],
  },
  {
    id: 'l2.7',
    chapter: 1,
    badge: 'L2.7',
    title: 'ISI UGA 2017, Q6: Equal Partition Groups',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGA 2017 Q6',
    isPyq: true,
    priority: 'essential',
    page: 44,
    statement:
      'Three classes have $60$, $84$, and $108$ students respectively. They must be split into equal-sized groups such that each group contains the same number of students from each class (equivalently, maximum number of identical teams). What is the minimum possible number of students in each group? (A) $12$ (B) $15$ (C) $18$ (D) $21$.',
    hint:
      'Call the number of identical teams $k$. Since each class splits evenly across those $k$ teams, find the largest possible $k$ first, and check carefully whether the question asks for $k$ or for the team size.',
    keyIdea:
      'Since the total number of students $60 + 84 + 108 = 252$ is fixed, minimizing the size of each group is equivalent to maximizing the number of identical groups $k$. Because each class splits evenly across the $k$ groups, $k$ must be a common divisor of $60, 84,$ and $108$.',
    steps: [
      {
        label: '1. Modeling identical groups as common divisors',
        math: [
          'k \\text{ identical groups} \\implies k \\mid 60, \\quad k \\mid 84, \\quad k \\mid 108 \\implies k \\mid \\gcd(60, 84, 108)',
        ],
        note: 'Because every group receives the same integer number of students from each of the three classes, the total number of groups $k$ must simultaneously divide $60$, $84$, and $108$.',
        tag: 'isi17-mod',
        chips: [{ text: '$k \\mid 60, 84, 108$', tone: 'blue', tag: 'isi17-mod' }],
      },
      {
        label: '2. Maximizing the group count via GCD',
        math: [
          '60 = 12\\cdot 5, \\quad 84 = 12\\cdot 7, \\quad 108 = 12\\cdot 9, \\qquad \\gcd(5, 7, 9) = 1 \\implies k_{\\max} = 12',
        ],
        note: 'Factoring out $12$ leaves the reduced counts $(5, 7, 9)$ with $\\gcd(5, 7, 9) = 1$, proving we cannot split the $252$ students into more than $k_{\\max} = 12$ identical groups.',
        isKeyManipulation: true,
        tag: 'isi17-k',
        chips: [{ text: '$k_{\\max} = \\gcd(60,84,108) = 12$', tone: 'gold', tag: 'isi17-k' }],
      },
      {
        label: '3. Computing the minimum group size',
        math: ['\\text{Min group size} = \\frac{60 + 84 + 108}{12} = 5 + 7 + 9 = 21'],
        note: 'Maximizing $k$ minimizes the group size $252/k$: each of the $12$ groups receives $5 + 7 + 9 = 21$ students, giving Option (D) rather than the group count $k = 12$ in Option (A).',
        tag: 'isi17-ans',
        chips: [{ text: 'Option (D): $21$', tone: 'green', tag: 'isi17-ans' }],
      },
    ],
    takeaway:
      'Check which quantity the question requests before selecting an answer: here $12$ is the maximum number of groups, whereas the question asks for the minimum size of each group ($252/12 = 21$, Option (D)).',
    pitfall:
      'Option (A) $12$ is the classic distractor for students who compute $\\gcd(60, 84, 108) = 12$ and stop one step too early instead of dividing the total $252$ by $12$ to get the minimum group size $21$.',
    relations: [
      { kind: 'requires', target: '1/def-1.6' },
      { kind: 'requires', target: '1/l1.4' },
    ],
  },
  {
    id: 'l2.8',
    chapter: 1,
    badge: 'L2.8',
    title: 'ISI UGB 2021, Q2: Functional Equation & Ideal Support',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGB 2021 Q2',
    isPyq: true,
    priority: 'essential',
    page: 45,
    statement:
      'Let $f: \\mathbb{Z} \\to \\mathbb{Z}$ satisfy $f(x + y) = f(x) + f(y) - 2f(x)f(y)$ for all $x, y \\in \\mathbb{Z}$. (a) Show that $f(0) = 0$ and the image of $f$ is contained in $\\{0, 1\\}$. (b) Characterize all such functions $f$ using ideals of $\\mathbb{Z}$.',
    hint:
      'Start by plugging $y = 0$ into the equation to find $f(0)$, and look for a linear change of variables $g(x) = 1 - 2f(x)$ that turns the right side into a product. For (b), inspect the zero set $f^{-1}(0)$.',
    keyIdea:
      'The bilinear term $-2f(x)f(y)$ in $f(x + y) = f(x) + f(y) - 2f(x)f(y)$ hints at factoring $(1 - 2f(x))(1 - 2f(y))$. Multiplying by $-2$ and adding $1$ turns the equation into $g(x + y) = g(x)g(y)$ for $g(x) = 1 - 2f(x)$.\n\nAlternatively, the zero-set $K = f^{-1}(0)$ is directly closed under subtraction, so Theorem 1.15 describes it as $d\\mathbb{Z}$.',
    steps: [
      {
        label: '1. Linearizing via g(x) = 1 - 2f(x)',
        math: [
          '1 - 2f(x+y) = 1 - 2f(x) - 2f(y) + 4f(x)f(y) = (1 - 2f(x))(1 - 2f(y))',
          '\\text{Set } g(x) = 1 - 2f(x): \\quad g(x + y) = g(x)g(y) \\quad (\\forall x, y \\in \\mathbb{Z})',
        ],
        note: 'Multiplying the functional equation by $-2$ and adding $1$ factors the right-hand side as $(1 - 2f(x))(1 - 2f(y))$. Setting $g(x) = 1 - 2f(x)$ therefore produces an odd-valued map $g: \\mathbb{Z} \\to \\mathbb{Z}$ satisfying $g(x + y) = g(x)g(y)$.',
        isKeyManipulation: true,
        tag: 'ugb21-g',
        chips: [{ text: '$g(x) = 1 - 2f(x) \\Rightarrow g(x+y)=g(x)g(y)$', tone: 'gold', tag: 'ugb21-g' }],
      },
      {
        label: '2. Classifying g on ℤ and proving image {0, 1}',
        math: [
          'g(0) = g(0)^2 \\implies g(0) \\in \\{0, 1\\}; \\qquad g(0) = 1 - 2f(0) \\text{ is odd} \\implies g(0) = 1 \\implies f(0) = 0',
          'g(1)g(-1) = g(0) = 1 \\text{ in } \\mathbb{Z} \\implies g(1) = g(-1) = c \\in \\{\\pm 1\\}',
          'g(x) = g(1)^x = c^x \\in \\{\\pm 1\\} \\quad (\\forall x \\in \\mathbb{Z}) \\implies f(x) = \\frac{1 - c^x}{2} \\in \\{0, 1\\}',
        ],
        note: 'Because $f(0) \\in \\mathbb{Z}$, the value $g(0) = 1 - 2f(0)$ is odd. This rules out $g(0) = 0$ (which would give $f \\equiv 1/2$) and forces $g(0) = 1$, so $f(0) = 0$.\n\nSince $g$ takes integer values, $g(1)g(-1) = 1$ forces $c := g(1) = g(-1) \\in \\{\\pm 1\\}$. Inducting on $|x|$ using $c^{-1} = c$ then yields $g(x) = c^x \\in \\{\\pm 1\\}$ and $f(\\mathbb{Z}) \\subseteq \\{0, 1\\}$.',
        isKeyManipulation: true,
        tag: 'ugb21-int',
        chips: [{ text: '$g(1)g(-1) = 1 \\Rightarrow c \\in \\{\\pm 1\\}$', tone: 'blue', tag: 'ugb21-int' }],
      },
      {
        label: '3. Describing the zero-set K as an ideal',
        math: [
          'c = 1 \\implies f \\equiv 0 \\quad (K = \\mathbb{Z}); \\qquad c = -1 \\implies f(x) = \\begin{cases} 0 & (x\\text{ even}) \\\\ 1 & (x\\text{ odd}) \\end{cases} \\quad (K = 2\\mathbb{Z})',
          'K = \\{x \\in \\mathbb{Z} : f(x) = 0\\} = \\{x \\in \\mathbb{Z} : g(x) = 1\\} \\text{ is an ideal } d\\mathbb{Z} \\; (d \\in \\{1, 2\\})',
        ],
        note: 'Both $c = 1$ ($f \\equiv 0$, zero-set $K = \\mathbb{Z}$) and $c = -1$ ($f(x) = x \\bmod 2$, zero-set $K = 2\\mathbb{Z}$) satisfy the functional equation, giving the complete characterization with $f(\\mathbb{Z}) \\subseteq \\{0, 1\\}$.',
        tag: 'ugb21-ans',
        chips: [{ text: '$f \\equiv 0$ or $f(x) = x \\bmod 2$', tone: 'green', tag: 'ugb21-ans' }],
      },
    ],
    altSolutions: [
      {
        title: 'Alt: Direct ideal and parity proof on K = f⁻¹(0)',
        summary: 'Show $x, y \\in K \\Rightarrow x - y \\in K$ directly from the functional equation and apply Theorem 1.15.',
        steps: [
          {
            label: '1. Zero-set as an ideal and forcing d | 2',
            math: [
              'f(0) = 2f(0) - 2f(0)^2 \\implies f(0) = 0 \\;(\\text{since } f(0) \\in \\mathbb{Z}) \\implies 0 \\in K',
              'f(x) = f(y) = 0 \\implies 0 = f(x) = f((x-y)+y) = f(x - y) \\implies K = f^{-1}(0) = d\\mathbb{Z} \\;(\\text{Thm 1.15})',
              'y = -x:\\; 0 = f(0) = f(x) + f(-x) - 2f(x)f(-x) \\iff (2f(x) - 1)(2f(-x) - 1) = 1 \\implies f(x) \\in \\{0, 1\\}',
              'y = x:\\; f(2x) = 2f(x)(1 - f(x)) = 0 \\implies 2x \\in K \\;(\\forall x \\in \\mathbb{Z}) \\implies d \\mid 2 \\implies K = \\mathbb{Z} \\text{ or } 2\\mathbb{Z}',
            ],
            note: 'When $f(x) = f(y) = 0$, substituting $(x - y, y)$ gives $0 = f(x) = f(x - y)$. Hence $K = f^{-1}(0)$ is closed under subtraction and equals $d\\mathbb{Z}$ by Theorem 1.15.\n\nSetting $y = -x$ forces $(2f(x) - 1)(2f(-x) - 1) = 1$ in $\\mathbb{Z}$, so $f(x) \\in \\{0, 1\\}$. Then $y = x$ yields $f(2x) = 0$, forcing $d \\in \\{1, 2\\}$ and recovering both solutions.',
            isKeyManipulation: true,
          },
        ],
      },
    ],
    takeaway:
      'For a functional equation of the form $f(x + y) = f(x) + f(y) - kf(x)f(y)$, substituting $g(x) = 1 - kf(x)$ converts it into Cauchy’s exponential equation $g(x + y) = g(x)g(y)$.',
    pitfall:
      'Use the integer codomain $f: \\mathbb{Z} \\to \\mathbb{Z}$ carefully in two places. First, $g(0) = g(0)^2$ also admits $g \\equiv 0$, which corresponds to the non-integer function $f \\equiv 1/2$.\n\nSecond, over $\\mathbb{Q}$ the identity $g(1)g(-1) = 1$ permits any nonzero rational $c$, whereas integrality restricts $c$ to $\\{\\pm 1\\}$. Always substitute both candidate functions back into the equation to confirm sufficiency.',
    relations: [{ kind: 'requires', target: '1/thm-1.15' }],
  },
  {
    id: 'l2.9',
    chapter: 1,
    badge: 'L2.9',
    title: 'ISI UGA 2019, Q12: Lattice Vector Reachability Cone',
    kind: 'L2',
    stage: 'L2',
    mode: 'live',
    liveModuleId: 'reachability-cone',
    source: 'ISI UGA 2019 Q12',
    isPyq: true,
    priority: 'essential',
    page: 46,
    bookFigure: 'Fig 1.8 · Reachable Cone Spanned by (1,2) and (2,1)',
    statement:
      'Starting at $(0, 0)$, a token can move in each step by either $v_1 = (1, 2)$ or $v_2 = (2, 1)$. Consider the two target points $P = (30, 63)$ and $Q = (100, 100)$. Which of $P, Q$ can be reached? (A) Both $P$ and $Q$ (B) Only $P$ (C) Only $Q$ (D) Neither $P$ nor $Q$.',
    hint:
      'Set $a(1, 2) + b(2, 1) = (X, Y)$ and solve explicitly for $a$ and $b$ in terms of $X$ and $Y$. Check both conditions required for a valid walk: integrality (divisibility by $3$) and nonnegativity ($a, b \\ge 0$).',
    keyIdea:
      'Asking whether $(X, Y)$ can be reached by nonnegative steps $(1, 2)$ and $(2, 1)$ is asking whether $a(1, 2) + b(2, 1) = (X, Y)$ has a solution in $\\mathbb{Z}_{\\ge 0}$. Solving the $2 \\times 2$ linear system explicitly separates the problem into a divisibility check (from the determinant $3$) and two inequalities ($a, b \\ge 0$).',
    steps: [
      {
        label: '1. Span of the step vectors v₁ and v₂',
        math: [
          'a(1, 2) + b(2, 1) = (X, Y) \\quad (a, b \\in \\mathbb{Z}_{\\ge 0})',
          '\\text{Cone constraint } a, b \\ge 0 \\iff \\frac{1}{2} X \\le Y \\le 2X',
        ],
        note: 'Each step adds $(1, 2)$ or $(2, 1)$, so every reachable point $(X, Y)$ lies in the wedge bounded by the rays $Y = \\frac{1}{2}X$ and $Y = 2X$, and its coordinate sum $X + Y$ increases by $3$ at every step.',
        tag: 'cone',
        chips: [{ text: '$\\frac{1}{2} X \\le Y \\le 2X$', tone: 'blue', tag: 'cone' }],
      },
      {
        label: '2. Inverting the 2×2 step system',
        math: [
          'a + 2b = X, \\qquad 2a + b = Y',
          'a = \\frac{2Y - X}{3}, \\qquad b = \\frac{2X - Y}{3}',
        ],
        note: 'Solving $a + 2b = X$ and $2a + b = Y$ gives $a = (2Y - X)/3$ and $b = (2X - Y)/3$. Thus $a, b \\in \\mathbb{Z}_{\\ge 0}$ holds if and only if $3 \\mid (X + Y)$ (which is equivalent to $3 \\mid (2Y - X)$ and $3 \\mid (2X - Y)$), $2Y \\ge X$, and $2X \\ge Y$.',
        isKeyManipulation: true,
        tag: 'mat',
        chips: [{ text: '$a = \\frac{2Y-X}{3},\\; b = \\frac{2X-Y}{3}$', tone: 'gold', tag: 'mat' }],
      },
      {
        label: '3. Testing P = (30, 63)',
        math: ['b = \\frac{2(30) - 63}{3} = \\frac{-3}{3} = -1 < 0 \\implies P \\text{ lies outside the cone}'],
        note: 'Although $30 + 63 = 93$ is divisible by $3$, the unique linear combination reaching $P$ requires $b = -1 < 0$ (equivalently, the slope $63/30$ exceeds $2$), so $P$ lies outside the nonnegative cone.',
        tag: 'pTest',
        chips: [{ text: '$P$: $b = -1 < 0$ (unreachable)', tone: 'red', tag: 'pTest' }],
      },
      {
        label: '4. Testing Q = (100, 100)',
        math: ['a = b = \\frac{200 - 100}{3} = \\frac{100}{3} \\notin \\mathbb{Z} \\implies Q \\text{ fails } 3 \\mid (X + Y)'],
        note: 'Point $Q$ lies on the center ray $Y = X$ well inside the cone, but $X + Y = 200$ is not divisible by $3$, so $a$ and $b$ are not integers. Hence neither $P$ nor $Q$ is reachable, giving Option (D).',
        tag: 'ans',
        chips: [{ text: 'Option (D): Neither $P$ nor $Q$', tone: 'green', tag: 'ans' }],
      },
    ],
    altSolutions: [
      {
        title: 'Alt: Invariant and slope check',
        summary: 'Eliminate both targets directly using the modular invariant $X + Y \\equiv 0 \\pmod 3$ and the slope bounds $Y/X \\in [1/2, 2]$.',
        steps: [
          {
            label: '1. Two necessary reachability conditions',
            math: [
              '\\text{Every move adds } 3 \\text{ to } X + Y \\implies 3 \\mid (X + Y) \\text{ fails for } Q=(100,100) \\; (200 \\not\\equiv 0)',
              '\\text{Every move has slope } \\in [\\tfrac{1}{2}, 2] \\implies Y \\le 2X \\text{ fails for } P=(30,63) \\; (63 > 60)',
            ],
            note: 'Every move adds $3$ to $X + Y$, which immediately rules out $Q = (100, 100)$ since $3 \\nmid 200$. Every move also has slope in $[1/2, 2]$, so any positive combination satisfies $Y \\le 2X$, ruling out $P = (30, 63)$ since $63 > 60$.',
            isKeyManipulation: true,
          },
        ],
      },
    ],
    takeaway:
      'Nonnegative lattice reachability with two independent step vectors splits into two separate conditions: a modular divisibility condition from the determinant and cone inequalities expressing $a, b \\ge 0$.',
    pitfall:
      'Checking only the modular invariant $3 \\mid (X + Y)$ falsely accepts $P = (30, 63)$, where $a = 32, b = -1$ is an integer pair outside the cone.\n\nConversely, checking only the slope bounds $\\frac{1}{2} X \\le Y \\le 2X$ falsely accepts $Q = (100, 100)$, where $a = b = 100/3 \\notin \\mathbb{Z}$. Both integrality and nonnegativity ($a, b \\in \\mathbb{Z}_{\\ge 0}$) must hold together.',
    relations: [{ kind: 'requires', target: '1/thm-1.12' }],
  },
  {
    id: 'l2.10',
    chapter: 1,
    badge: 'L2.10',
    title: 'ISI UGA 2019, Q23: Shifted Frobenius Coin Count',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGA 2019 Q23',
    isPyq: true,
    priority: 'essential',
    page: 47,
    bookFigure: 'Fig 1.9 · Shift +1 Trick: {-1, 0, 4} → {0, 1, 5}',
    statement:
      'How many integers $S$ can be written as the sum of $20$ numbers, each chosen from the set $\\{-1, 0, 4\\}$? (A) $91$ (B) $93$ (C) $95$ (D) $97$.',
    hint:
      'Shift every chosen number upward by $+1$ so the allowed entries become $\\{0, 1, 5\\}$, then measure each sum downward from its maximum $100$ to express missing values as nonnegative combinations of $4$ and $5$.',
    keyIdea:
      'When summing $20$ choices from three values $\\{-1, 0, 4\\}$, adding $+1$ to every entry shifts the alphabet to $\\{0, 1, 5\\}$ so that picking $0$ simply acts as slack. The maximum sum is $100$, and measuring downward from $100$ expresses the deficit $100 - T = 5a + 4b$ as a two-coin $(4, 5)$ Frobenius problem.',
    steps: [
      {
        label: '1. Shifting every entry by +1',
        math: [
          'a(-1) + b(0) + c(4) = S \\quad (a + b + c = 20,\\; a,b,c \\ge 0)',
          'T = S + 20 = b + 5c \\qquad (b, c \\ge 0,\\; b + c \\le 20,\\; T \\in [0, 100])',
        ],
        note: 'Adding $1$ to each of the $20$ chosen terms replaces $\\{-1, 0, 4\\}$ by $\\{0, 1, 5\\}$ and shifts the sum to $T = S + 20 = b + 5c$, which ranges within the $101$ integers in $[0, 100]$.',
        isKeyManipulation: true,
        tag: 'isi19-shift',
        chips: [{ text: '$T = b + 5c \\in [0, 100]$', tone: 'blue', tag: 'isi19-shift' }],
      },
      {
        label: '2. Measuring from the ceiling 100 via Frobenius (4, 5)',
        math: [
          '100 - T = 5(20 - c) - b = 5a + 4b \\quad (a, b \\ge 0,\\; a + b \\le 20)',
          'g(4, 5) = 4\\cdot 5 - 4 - 5 = 11, \\qquad \\#\\text{gaps} = \\frac{(4-1)(5-1)}{2} = 6',
          '\\text{Missing } u = 100 - T: \\quad \\{1, 2, 3, 6, 7, 11\\}',
        ],
        note: 'Writing $u = 100 - T = 5a + 4b$ reduces missing sums to Frobenius gaps of $(4, 5)$, provided the budget constraint $a + b \\le 20$ never blocks a representable $u \\le 100$.\n\nChoosing the representation with minimal $b \\in \\{0, 1, 2, 3, 4\\}$ makes $u + b = 5(a + b)$ a multiple of $5$ at most $104$, hence at most $100$. Thus $a + b \\le 20$ holds automatically, and all other values in $[0, 100]$ are attained.',
        isKeyManipulation: true,
        tag: 'isi19-frob',
        chips: [{ text: 'Gaps of $4b+5a$: $\\{1,2,3,6,7,11\\}$', tone: 'gold', tag: 'isi19-frob' }],
      },
      {
        label: '3. Subtracting the 6 gaps from 101',
        math: ['\\#\\text{achievable sums} = 101 - 6 = 95 \\quad (\\text{Option C})'],
        note: 'Among the $101$ integers in $[0, 100]$, only the $6$ Frobenius gaps of $(4, 5)$ cannot be formed as $100 - T$, leaving $101 - 6 = 95$ achievable sums, which is Option (C).',
        tag: 'isi19-ans',
        chips: [{ text: '$101 - 6 = 95$ (Option C)', tone: 'green', tag: 'isi19-ans' }],
      },
    ],
    altSolutions: [
      {
        title: 'Alt: Direct 4c - a ceiling inversion',
        summary: 'Write $S = 4c - a$ with $a + c \\le 20$, so the deficit from $80$ is $80 - S = 4(20 - c) + a = 4b + 5a$.',
        steps: [
          {
            label: '1. Direct Frobenius reduction',
            math: [
              'S = 4c - a,\\quad b = 20 - a - c \\ge 0 \\implies 80 - S = 4(20 - c) + a = 4b + 5a',
              'S \\in [-20, 80] \\;(101 \\text{ values}) \\setminus \\{80 - u : u \\in \\{1,2,3,6,7,11\\}\\} \\implies 101 - 6 = 95',
            ],
            note: 'Setting $b = 20 - a - c \\ge 0$ rewrites $80 - S$ directly as $4b + 5a$ without shifting first, identifying the unreachable values in $[-20, 80]$ with the $6$ Frobenius gaps of $(4, 5)$ and yielding $101 - 6 = 95$.',
            isKeyManipulation: true,
          },
        ],
      },
    ],
    takeaway:
      'Fixed-count sums from a three-element set $\\{u, v, w\\}$ reduce to a two-coin Frobenius problem by measuring downward from the maximum sum (or upward from the minimum), provided the sample count is large enough that the budget bound does not interfere with minimal representations.',
    pitfall:
      'Watch two common traps. First, counting the closed interval $[0, 100]$ or $[-20, 80]$ as $100$ integers instead of $101$ yields $94$ instead of $95$.\n\nSecond, subtracting the full Frobenius gap count $\\frac{(a-1)(b-1)}{2}$ requires $g(a, b)$ to lie inside the span, which fails for $2$ choices from $\\{-1, 0, 4\\}$ since $g(4, 5) = 11 > 10$.\n\nIt also requires the budget $a + b \\le N$ never to block a representable deficit. That fails for $3$ choices from $\\{-2, 0, 3\\}$, where deficit $12 = 4 \\cdot 3$ needs $a + b = 4 > 3$.',
    relations: [
      { kind: 'requires', target: '1/thm-1.12' },
      { kind: 'requires', target: '1/thm-1.13' },
    ],
  },
  {
    id: 'l2.11',
    chapter: 1,
    badge: 'L2.11',
    title: 'Unit Fraction Diophantine Equation (Titu 104 / UK 1998)',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'Titu 104 Intro #15 / UK 1998',
    page: 48,
    statement:
      'Let $x, y, z$ be positive integers such that $\\frac{1}{x} - \\frac{1}{y} = \\frac{1}{z}$, and let $h = \\gcd(x, y, z)$. Prove that $hxyz$ and $h(y - x)$ are both perfect squares.',
    hint:
      'Factor out $h = \\gcd(x, y, z)$ so the reduced triple $(X, Y, Z)$ is mutually coprime, then clear fractions to get $Z(Y - X) = XY$. Pull out $d = \\gcd(X, Y)$ and look for coprime pairs forced to match.',
    keyIdea:
      'Because $\\frac{1}{x} - \\frac{1}{y} = \\frac{1}{z}$ is homogeneous, dividing out $h = \\gcd(x, y, z)$ reduces the problem to showing that $Y - X$ and $XYZ$ are squares when $\\gcd(X, Y, Z) = 1$.\n\nFactoring out $d = \\gcd(X, Y)$ then yields a product equation between coprime pairs, where Euclid’s Lemma forces exact equality.',
    steps: [
      {
        label: '1. Normalizing by h = gcd(x, y, z)',
        math: [
          'x = hX,\\; y = hY,\\; z = hZ \\quad (\\gcd(X, Y, Z) = 1)',
          '\\frac{1}{X} - \\frac{1}{Y} = \\frac{1}{Z} \\iff Z(Y - X) = XY',
        ],
        note: 'Writing $(x, y, z) = (hX, hY, hZ)$ with $\\gcd(X, Y, Z) = 1$ gives $h(y - x) = h^2(Y - X)$ and $hxyz = h^4 XYZ$ (note $Y > X > 0$ since $1/x - 1/y = 1/z > 0$). Thus it suffices to show that $Y - X$ and $XYZ$ are both perfect squares.',
        tag: 'uk98-norm',
        chips: [{ text: '$Z(Y - X) = XY$', tone: 'blue', tag: 'uk98-norm' }],
      },
      {
        label: '2. Factoring out d = gcd(X, Y)',
        math: [
          'd = \\gcd(X, Y), \\quad X = du,\\; Y = dv \\quad (\\gcd(u, v) = 1)',
          'Z d(v - u) = d^2 uv \\iff Z(v - u) = d\\, uv',
          '\\gcd(d, Z) = 1 \\quad \\text{and} \\quad \\gcd(v - u,\\; uv) = 1',
        ],
        note: 'Since $d$ divides both $X$ and $Y$ while $\\gcd(X, Y, Z) = 1$, we have $\\gcd(d, Z) = 1$. Likewise, $\\gcd(u, v) = 1$ implies $\\gcd(v - u, u) = \\gcd(v - u, v) = 1$, so $\\gcd(v - u, uv) = 1$.',
        isKeyManipulation: true,
        tag: 'uk98-cop',
        chips: [{ text: '$\\gcd(d, Z) = 1$', tone: 'gold', tag: 'uk98-cop' }],
      },
      {
        label: '3. Coprime equality forces both squares',
        math: [
          'Z(v - u) = d\\, uv \\implies Z = uv \\;\\text{ and }\\; d = v - u',
          'h(y - x) = h^2 d(v - u) = (hd)^2, \\qquad hxyz = h^4 (du)(dv)(uv) = (h^2 d u v)^2 = (h z d)^2',
        ],
        note: 'In $Z(v - u) = d\\,uv$, we have $\\gcd(Z, d) = 1$ and $\\gcd(v - u, uv) = 1$ with all factors positive. By Euclid’s Lemma (Thm 1.8d), $Z \\mid uv$ and $uv \\mid Z$, so $Z = uv$ (whence $z = hZ = huv$) and $d = v - u$; substituting gives $h(y - x) = (hd)^2$ and $hxyz = (h^2 duv)^2 = (hdz)^2$.',
        isKeyManipulation: true,
        tag: 'uk98-sq',
        chips: [{ text: '$h(y-x)=(hd)^2,\\; hxyz=(hzd)^2$', tone: 'green', tag: 'uk98-sq' }],
      },
    ],
    altSolutions: [
      {
        title: "Alt: Simon's factoring (y - x)(z - x) = x²",
        summary: 'Rewrite $\\frac{1}{y} + \\frac{1}{z} = \\frac{1}{x}$ as $(y - x)(z - x) = x^2$ and divide through by $h^2$.',
        steps: [
          {
            label: '1. Coprime square split',
            math: [
              '\\frac{1}{y} + \\frac{1}{z} = \\frac{1}{x} \\iff (y - x)(z - x) = x^2',
              '\\text{Divide by } h^2: \\quad (Y - X)(Z - X) = X^2, \\qquad g = \\gcd(Y - X,\\; Z - X) \\implies g^2 \\mid X^2 \\implies g \\mid X, Y, Z \\implies g = 1',
              '\\implies Y - X = d^2,\\; Z - X = e^2,\\; X = de \\implies h(y - x) = (hd)^2,\\; hxyz = \\big(h^2 de(d+e)\\big)^2',
            ],
            note: 'Since $1/x = 1/y + 1/z$ exceeds both $1/y$ and $1/z$, we have $Y > X$ and $Z > X$. Let $g = \\gcd(Y - X, Z - X)$. Then $g^2 \\mid (Y - X)(Z - X) = X^2$ implies $g \\mid X$, hence $g \\mid Y$ and $g \\mid Z$, forcing $g \\mid \\gcd(X, Y, Z) = 1$.\n\nBecause $Y - X$ and $Z - X$ are coprime positive integers whose product is $X^2$, both are perfect squares, giving $h(y - x) = (hd)^2$ and $hxyz = (h^2 de(d + e))^2$.',
            isKeyManipulation: true,
          },
        ],
      },
    ],
    takeaway:
      'When positive integers satisfy $AB = CD$ with $\\gcd(A, C) = 1$ and $\\gcd(B, D) = 1$, Euclid’s Lemma forces $A = D$ and $B = C$ directly, without passing to prime factorizations.',
    pitfall:
      'Dividing out $h = \\gcd(x, y, z)$ makes $(X, Y, Z)$ mutually coprime, not pairwise coprime. Even on $(6, 10, 15)$, where $\\frac{1}{6} - \\frac{1}{10} = \\frac{1}{15}$ and $h = 1$, we still have $\\gcd(X, Y) = 2$, $\\gcd(Y, Z) = 5$, and $\\gcd(X, Z) = 3$.\n\nAssuming $\\gcd(X, Y) = 1$ fails right away, so you must factor out $d = \\gcd(X, Y)$ separately.',
    relations: [
      { kind: 'requires', target: '1/thm-1.8' },
      { kind: 'requires', target: '1/lem-1.16' },
    ],
  },
  {
    id: 'l2.13',
    chapter: 1,
    badge: 'L2.13',
    title: 'Factorial Coprimality & Linear Irreducibility (Titu 104)',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'Titu 104 Intro #38(1) & #4(2)',
    priority: 'essential',
    page: 50,
    statement:
      '(a) Prove that $\\gcd(n! + 1,\\; (n+1)! + 1) = 1$ for every positive integer $n$. (b) Prove that the fraction $\\frac{12n + 1}{30n + 2}$ is irreducible for every integer $n$ (IMO 1959 Problem 1).',
    hint:
      'In each part, eliminate the fastest-growing term by subtracting a carefully chosen multiple of the smaller argument using Lemma 1.9. A single subtraction leaves a constant remainder in each case.',
    keyIdea:
      'Both parts ask for the $\\gcd$ of two expressions whose dominant terms are related by a simple multiple: $(n + 1)! = (n + 1)\\cdot n!$ in (a), and $\\operatorname{lcm}(12, 30) = 60$ in (b). Eliminating the leading term by Lemma 1.9 leaves a small remainder in each case.',
    steps: [
      {
        label: '1. Eliminating (n+1)! to expose n in part (a)',
        math: [
          '(n+1)! + 1 - (n+1)(n! + 1) = (n+1)! + 1 - (n+1)! - (n+1) = -n',
          '\\gcd(n! + 1,\\; (n+1)! + 1) = \\gcd(n! + 1,\\; n)',
        ],
        note: 'Multiplying $n! + 1$ by $n + 1$ matches the leading factorial $(n + 1)!$, so subtracting $(n + 1)(n! + 1)$ from $(n + 1)! + 1$ via Lemma 1.9 reduces the $\\gcd$ to $\\gcd(n! + 1, n)$.',
        isKeyManipulation: true,
        tag: 'fac-a',
        chips: [{ text: '$\\gcd(n!+1,\\, n)$', tone: 'blue', tag: 'fac-a' }],
      },
      {
        label: '2. Reducing the remainder using n | n! in part (a)',
        math: ['n \\mid n! \\implies \\gcd(n! + 1,\\; n) = \\gcd((n! + 1) - n!,\\; n) = \\gcd(1, n) = 1'],
        note: 'Because $n$ divides $n!$ for every positive integer $n$, subtracting $n!$ inside the first entry reduces $\\gcd(n! + 1, n)$ directly to $\\gcd(1, n) = 1$.',
        tag: 'fac-done',
        chips: [{ text: '$\\gcd(1, n) = 1$', tone: 'gold', tag: 'fac-done' }],
      },
      {
        label: '3. Linear combination for IMO 1959 P1 in part (b)',
        math: ['5(12n + 1) - 2(30n + 2) = (60n + 5) - (60n + 4) = 1', '\\therefore\\; \\gcd(12n + 1,\\; 30n + 2) = 1'],
        note: 'Matching the $n$-coefficients at $60n$ gives $5(12n + 1) - 2(30n + 2) = 1$. By Theorem 1.8(a), this Bézout identity implies $\\gcd(12n + 1, 30n + 2) = 1$, so the fraction is irreducible for every integer $n$.',
        isKeyManipulation: true,
        tag: 'fac-b',
        chips: [{ text: '$5(12n+1) - 2(30n+2) = 1$', tone: 'green', tag: 'fac-b' }],
      },
    ],
    takeaway:
      'When two expressions share a common dominant term, subtract an explicit multiple to eliminate it; the surviving remainder often reduces to $1$ or a divisor of a simpler term.',
    pitfall:
      'In part (a), subtracting $n! + 1$ directly from $(n + 1)! + 1$ leaves $n \\cdot n!$ without canceling the factorial. Scaling $n! + 1$ by $n + 1$ removes $(n + 1)!$ in one step and leaves $-n$.\n\nIn part (b), also verify that the denominator $30n + 2$ never vanishes for $n \\in \\mathbb{Z}$, since $30 \\nmid 2$.',
    relations: [
      { kind: 'requires', target: '1/thm-1.8' },
      { kind: 'requires', target: '1/lem-1.9' },
    ],
  },

  // ---------- 5 LEVEL 3 ADVANCED OLYMPIAD PROBLEMS (L3.1 – L3.5) ----------
  {
    id: 'l3.1',
    chapter: 1,
    badge: 'L3.1',
    title: 'LCM Bound for Shifted Pairs (St. Petersburg 2001)',
    kind: 'L3',
    stage: 'L3',
    mode: 'algebraic',
    source: 'Titu 104 Adv #10 / St. Petersburg 2001',
    priority: 'essential',
    page: 51,
    statement:
      'Let $m > n > 0$ be positive integers. Prove that $\\operatorname{lcm}(m, n) + \\operatorname{lcm}(m + 1, n + 1) > \\frac{2mn}{\\sqrt{m - n}}$.',
    hint:
      'Write $\\operatorname{lcm}(m, n) = mn/d_1$ and $\\operatorname{lcm}(m+1, n+1) = (m+1)(n+1)/d_2$, where $d_1, d_2$ are the respective GCDs. Ask what both $d_1$ and $d_2$ divide, whether $\\gcd(d_1, d_2) = 1$, and how AM-GM enters.',
    keyIdea:
      'The right-hand side $\\frac{2mn}{\\sqrt{m - n}}$ has the shape of an AM–GM lower bound on $\\frac{mn}{d_1} + \\frac{mn}{d_2}$ with $d_1 d_2 \\le m - n$. Rewriting $\\operatorname{lcm}$ via $d_1 = \\gcd(m, n)$ and $d_2 = \\gcd(m + 1, n + 1)$ immediately suggests checking whether $d_1$ and $d_2$ are coprime divisors of $m - n$.',
    steps: [
      {
        label: '1. Showing d₁ and d₂ are coprime divisors of m - n',
        math: [
          'd_1 = \\gcd(m, n) \\mid (m - n), \\qquad d_2 = \\gcd(m+1, n+1) \\mid \\big((m+1)-(n+1)\\big) = m - n',
          '\\gcd(d_1, d_2) \\mid \\gcd(m, m+1) = 1 \\implies \\gcd(d_1, d_2) = 1',
        ],
        note: 'Both $d_1 = \\gcd(m, n)$ and $d_2 = \\gcd(m + 1, n + 1)$ divide the fixed difference $(m + 1) - (n + 1) = m - n$. Moreover, $d_1 \\mid m$ and $d_2 \\mid (m + 1)$, so any common divisor of $d_1$ and $d_2$ divides $\\gcd(m, m + 1) = 1$, proving $\\gcd(d_1, d_2) = 1$.',
        isKeyManipulation: true,
        tag: 'stp-cop',
        chips: [{ text: '$\\gcd(d_1, d_2) = 1$', tone: 'blue', tag: 'stp-cop' }],
      },
      {
        label: '2. Product divisibility gives d₁ d₂ ≤ m - n',
        math: ['d_1 \\mid (m - n),\\; d_2 \\mid (m - n),\\; \\gcd(d_1, d_2) = 1 \\xrightarrow{\\text{Thm 1.8c}} d_1 d_2 \\mid (m - n) \\implies d_1 d_2 \\le m - n'],
        note: 'Because $d_1$ and $d_2$ are coprime divisors of the positive integer $m - n$, Theorem 1.8c implies $d_1 d_2 \\mid (m - n)$. The divisibility size bound in Theorem 1.5f then yields $d_1 d_2 \\le m - n$.',
        isKeyManipulation: true,
        tag: 'stp-prod',
        chips: [{ text: '$d_1 d_2 \\le m - n$', tone: 'gold', tag: 'stp-prod' }],
      },
      {
        label: '3. Finishing with AM–GM',
        math: [
          '\\operatorname{lcm}(m, n) + \\operatorname{lcm}(m+1, n+1) = \\frac{mn}{d_1} + \\frac{(m+1)(n+1)}{d_2} > \\frac{mn}{d_1} + \\frac{mn}{d_2}',
          '\\stackrel{\\text{AM–GM}}{\\ge} 2\\sqrt{\\frac{m^2 n^2}{d_1 d_2}} = \\frac{2mn}{\\sqrt{d_1 d_2}} \\ge \\frac{2mn}{\\sqrt{m - n}}',
        ],
        note: 'Replacing $(m + 1)(n + 1)$ by the strictly smaller product $mn$ yields a strict inequality, and AM–GM bounds $\\frac{mn}{d_1} + \\frac{mn}{d_2}$ below by $\\frac{2mn}{\\sqrt{d_1 d_2}} \\ge \\frac{2mn}{\\sqrt{m - n}}$.',
        tag: 'stp-amgm',
        chips: [{ text: '$> \\frac{2mn}{\\sqrt{d_1 d_2}} \\ge \\frac{2mn}{\\sqrt{m-n}}$', tone: 'green', tag: 'stp-amgm' }],
      },
    ],
    takeaway:
      'In inequalities involving sums of $\\operatorname{lcm}$s of shifted pairs, rewrite each term as $ab/d_i$, verify that the $d_i$ are pairwise coprime divisors of $m - n$, and use $\\prod d_i \\le m - n$ together with AM–GM.',
    pitfall:
      'Two hypotheses are essential before writing $d_1 d_2 \\le m - n$. First, $d_1 \\mid (m - n)$ and $d_2 \\mid (m - n)$ alone do not give $d_1 d_2 \\mid (m - n)$ until you prove $\\gcd(d_1, d_2) = 1$ from $\\gcd(m, m + 1) = 1$.\n\nSecond, the size bound $d_1 d_2 \\le m - n$ needs $m - n > 0$ from $m > n$. Notice also that lowering $(m + 1)(n + 1)$ to $mn$ is what makes the final inequality strict ($>$ rather than $\\ge$).',
    relations: [
      { kind: 'requires', target: '1/thm-1.5' },
      { kind: 'requires', target: '1/thm-1.8' },
      { kind: 'requires', target: '1/thm-1.11' },
    ],
  },
  {
    id: 'l3.2',
    chapter: 1,
    badge: 'L3.2',
    title: 'Prime-Free Pairwise Coprime Sequences (Sylvester & Fermat)',
    kind: 'L3',
    stage: 'L3',
    mode: 'algebraic',
    source: 'Polya / Sylvester / Titu 104',
    page: 52,
    statement:
      'Without invoking the infinitude of primes or unique prime factorization, prove that: (a) **Sylvester’s sequence** $s_1 = 2,\\; s_{k+1} = s_1 s_2 \\cdots s_k + 1$ ($k \\ge 1$) is pairwise coprime; (b) **Fermat’s sequence** $F_n = 2^{2^n} + 1$ ($n \\ge 0$) is pairwise coprime; and (c) any strong divisibility sequence $\\{u_m\\}$ with $\\gcd(u_m, u_n) = u_{\\gcd(m,n)}$ and $u_1 = 1$ admits an infinite pairwise coprime subsequence.',
    hint:
      'For (a) and (b), relate each term to the product of all earlier terms so Lemma 1.9 shrinks $\\gcd(a_n, a_i)$ to $\\gcd(1, a_i)$ or $\\gcd(2, a_i)$. In (c), feed one of those pairwise coprime sequences into the indices.',
    keyIdea:
      'To prove pairwise coprimality without primes, we want $\\gcd(a_n, a_i)$ to reduce by Lemma 1.9 to $\\gcd(r, a_i) = 1$ for a small constant $r$. Sylvester’s recurrence gives $r = 1$ by definition, and testing small Fermat numbers ($3, 5, 17, 257$) reveals $F_n = F_0 F_1 \\cdots F_{n-1} + 2$, giving $r = 2$ with every $F_i$ odd.',
    steps: [
      {
        label: '1. Sylvester recurrence via Euclidean reduction',
        math: [
          's_1 = 2, \\quad s_2 = 3, \\quad s_3 = 7, \\quad s_4 = 43, \\quad s_{k+1} = s_1 s_2 \\cdots s_k + 1 = s_k^2 - s_k + 1',
          '1 \\le i \\le k \\implies \\gcd(s_{k+1}, s_i) = \\gcd(s_1\\cdots s_k + 1,\\; s_i) = \\gcd(1, s_i) = 1',
        ],
        note: 'For any $1 \\le i \\le k$, the product $s_1 \\cdots s_k$ is a multiple of $s_i$, so subtracting it via Lemma 1.9 reduces $\\gcd(s_{k+1}, s_i)$ to $\\gcd(1, s_i) = 1$ without mentioning primes.',
        isKeyManipulation: true,
        tag: 'syl-euclid',
        chips: [{ text: '$\\gcd(s_{k+1}, s_i) = \\gcd(1, s_i) = 1$', tone: 'blue', tag: 'syl-euclid' }],
      },
      {
        label: '2. Goldbach product identity for Fermat numbers',
        math: [
          'F_0 F_1 \\cdots F_{n-1} = (2 - 1)(2 + 1)(2^2 + 1)\\cdots(2^{2^{n-1}} + 1) = 2^{2^n} - 1 = F_n - 2',
          '0 \\le i < n \\implies \\gcd(F_n, F_i) = \\gcd(F_0\\cdots F_{n-1} + 2,\\; F_i) = \\gcd(2, F_i) = 1',
        ],
        note: 'Multiplying $F_0 F_1 \\cdots F_{n-1}$ by $(2 - 1) = 1$ telescopes by repeated difference of squares to $2^{2^n} - 1 = F_n - 2$. For $0 \\le i < n$, Lemma 1.9 gives $\\gcd(F_n, F_i) = \\gcd(2, F_i)$, which equals $1$ because every Fermat number $F_i = 2^{2^i} + 1$ is odd.',
        isKeyManipulation: true,
        tag: 'fermat-goldbach',
        chips: [{ text: '$F_n = F_0\\cdots F_{n-1} + 2$', tone: 'gold', tag: 'fermat-goldbach' }],
      },
      {
        label: '3. Transferring to any strong divisibility sequence',
        math: [
          '\\gcd(u_{s_i}, u_{s_j}) = u_{\\gcd(s_i, s_j)} = u_1 = 1 \\qquad (\\forall\\, i < j)',
        ],
        note: 'Indexing a strong divisibility sequence by Sylvester’s pairwise coprime terms gives $\\gcd(u_{s_i}, u_{s_j}) = u_{\\gcd(s_i, s_j)} = u_1 = 1$. This produces infinite pairwise coprime subsequences of Mersenne numbers (Lem 1.17) or Fibonacci numbers (Lem 1.18) using only Chapter 1 tools.',
        tag: 'sds-transfer',
        chips: [{ text: 'Coprime indices $\\implies$ coprime values', tone: 'green', tag: 'sds-transfer' }],
      },
    ],
    takeaway:
      'To construct an infinite pairwise coprime sequence directly, arrange for $a_{k+1} \\equiv 1$ (or $a_{k+1} \\equiv 2$ with all terms odd) modulo the product of prior terms; substituting such indices into any strong divisibility sequence transfers pairwise coprimality.',
    pitfall:
      'In Goldbach’s proof for Fermat numbers, do not stop at $\\gcd(F_n, F_i) = \\gcd(2, F_i)$ without noting that every $F_i = 2^{2^i} + 1$ is odd; if the terms were even, the $\\gcd$ would be $2$ rather than $1$.',
    relations: [
      { kind: 'requires', target: '1/thm-1.8' },
      { kind: 'requires', target: '1/lem-1.17' },
      { kind: 'requires', target: '1/lem-1.18' },
      { kind: 'motivates', target: '3/l3.2' },
    ],
  },
  {
    id: 'l3.3',
    chapter: 1,
    badge: 'L3.3',
    title: 'Divisibility of Products by Squared Differences (USAMO 1998)',
    kind: 'L3',
    stage: 'L3',
    mode: 'algebraic',
    source: 'Titu 104 Adv #28 / USAMO 1998',
    priority: 'essential',
    page: 53,
    bookFigure: 'Fig 1.11 · Shift-and-Adjoin-0 Inductive Ladder',
    statement:
      'Prove that for every integer $n \\ge 2$, there exists a set $S$ of $n$ positive integers such that $(a - b)^2 \\mid ab$ for all distinct $a, b \\in S$.',
    hint:
      'Try induction on $n$ by allowing $0$ temporarily, since $(x - 0)^2 \\mid x \\cdot 0$ holds automatically. Ask how shifting every element up by a single huge common multiple $L$ preserves all pairwise differences and divisibilities.',
    keyIdea:
      'Adding a constant $L$ to every element preserves all pairwise differences $x_i - x_j$, and choosing $L$ divisible by every $(x_i - x_j)^2$ also preserves the divisibility $(x_i - x_j)^2 \\mid x_i x_j$.\n\nThat shift leaves room to insert $0$ at the bottom, because $(x - 0)^2 \\mid x \\cdot 0$ holds for every integer $x$, growing the set by one element at each inductive step.',
    steps: [
      {
        label: '1. Strengthening the induction to include 0',
        math: [
          '\\text{Construct } T_k = \\{x_1, \\dots, x_k\\} \\subset \\mathbb{Z}_{\\ge 0} \\text{ with } (x_i - x_j)^2 \\mid x_i x_j \\; (i \\neq j)',
          '\\text{Base } k = 2: \\quad T_2 = \\{0, 1\\} \\quad ((1-0)^2 = 1 \\mid 0)',
        ],
        note: 'Including $0$ in the inductive hypothesis (building a set $T_k$ of $k$ distinct nonnegative integers) gives a free new element at every step, since $(x - 0)^2 = x^2$ divides $x \\cdot 0 = 0$ for every integer $x$. Starting from $T_2 = \\{0, 1\\}$, we build $T_{n+1} \\subset \\mathbb{Z}_{\\ge 0}$ and discard $0$ at the end.',
        isKeyManipulation: true,
        tag: 'usa-base',
        chips: [{ text: 'Adjoin $0$: $(x-0)^2 \\mid 0$', tone: 'blue', tag: 'usa-base' }],
      },
      {
        label: '2. Shifting by L and adjoining 0',
        math: [
          'L = \\prod_{1 \\le i < j \\le k} (x_i - x_j)^2 \\quad (\\text{or } \\operatorname{lcm}_{i<j} (x_i - x_j)^2)',
          'T_{k+1} = \\{0\\} \\cup \\{x_1 + L,\\; x_2 + L,\\; \\dots,\\; x_k + L\\}',
        ],
        note: 'Since $L > 0$ and every $x_i \\ge 0$, the shifted elements $x_i + L$ are distinct strictly positive integers, so adjoining $0$ produces a set $T_{k+1} \\subset \\mathbb{Z}_{\\ge 0}$ of size $k + 1$.',
        isKeyManipulation: true,
        tag: 'usa-shift',
        chips: [{ text: '$T_{k+1} = \\{0\\} \\cup (T_k + L)$', tone: 'gold', tag: 'usa-shift' }],
      },
      {
        label: '3. Verifying all pairs and dropping 0',
        math: [
          '\\text{Pair } (0, x_i + L): \\quad (x_i + L)^2 \\mid 0 \\; \\checkmark',
          '\\text{Pair } (x_i + L, x_j + L): \\quad \\big((x_i+L)-(x_j+L)\\big)^2 = (x_i - x_j)^2',
          '(x_i + L)(x_j + L) = \\underbrace{x_i x_j}_{\\text{div by }(x_i-x_j)^2} + L(x_i + x_j + L) \\equiv 0 \\pmod{(x_i - x_j)^2}',
          '\\text{Finally take } S = T_{n+1} \\setminus \\{0\\} \\quad (|S| = n,\\; S \\subset \\mathbb{Z}_{>0})',
        ],
        note: 'Any pair involving $0$ satisfies $(x_i + L)^2 \\mid 0$. For two shifted elements, the difference is unchanged and $(x_i + L)(x_j + L) = x_i x_j + L(x_i + x_j + L)$ is divisible by $(x_i - x_j)^2$ because both $x_i x_j$ and $L$ are. Finally, $S = T_{n+1} \\setminus \\{0\\}$ consists of $n$ positive integers.',
        tag: 'usa-fin',
        chips: [{ text: '$S = T_{n+1} \\setminus \\{0\\}$', tone: 'green', tag: 'usa-fin' }],
      },
    ],
    takeaway:
      'Shifting a set by a large common multiple $L$ and adjoining $0$ is a standard inductive construction whenever the required condition depends on pairwise differences $a - b$ and holds automatically when one variable is $0$.',
    pitfall:
      'Do not stop the induction at $T_n$ before removing $0$: discarding $0$ leaves only $n - 1$ elements, so you must construct $T_{n+1}$ first.\n\nNote also why shifting by $L > 0$ works where scaling by $c$ fails. Scaling keeps $0$ pinned at $0$ and opens no new slot, whereas shifting moves every $x_i \\ge 0$ to $x_i + L > 0$, strictly positive because distinct elements ensure $L > 0$.',
    relations: [
      { kind: 'requires', target: '1/thm-1.2' },
      { kind: 'requires', target: '1/thm-1.5' },
    ],
  },
  {
    id: 'l3.4',
    chapter: 1,
    badge: 'L3.4',
    title: 'Non-Integrality of Harmonic Intervals (Titu 104 Adv #9)',
    kind: 'L3',
    stage: 'L3',
    mode: 'live',
    liveModuleId: 'harmonic-2adic',
    source: 'Titu 104 Adv #9',
    priority: 'essential',
    page: 54,
    bookFigure: 'Fig 1.12 · Unique Highest Power of 2 in [m, m+n]',
    statement:
      'Prove that for any positive integers $m, n$, the partial harmonic sum $H = \\frac{1}{m} + \\frac{1}{m+1} + \\dots + \\frac{1}{m+n}$ is never an integer.',
    hint:
      'Test small ranges like $\\frac{1}{3} + \\frac{1}{4} + \\frac{1}{5}$ and look at the largest power of $2$ dividing any denominator. Check whether two integers in $[m, m + n]$ can tie for that highest $2$-adic exponent.',
    keyIdea:
      'When adding fractions $1/j$ over consecutive integers, test a small interval like $1/3 + 1/4 + 1/5$. The unique denominator $4$ carries the highest power of $2$, so clearing all smaller powers of $2$ and all odd factors leaves a single half-integer term.\n\nThe core question is whether the maximal power of $2$ in $[m, m + n]$ is always attained uniquely.',
    steps: [
      {
        label: '1. Inspecting powers of 2 in [m, m+n]',
        math: [
          'H = \\sum_{j=m}^{m+n} \\frac{1}{j} \\quad (n \\ge 1 \\implies |[m, m+n]| = n + 1 \\ge 2)',
          'k = \\max\\{v_2(j) : m \\le j \\le m + n\\} \\ge 1',
        ],
        note: 'Any interval $[m, m + n]$ of length $\\ge 2$ contains at least one even integer, so the maximum $2$-adic valuation $k = \\max v_2(j)$ across the denominators is at least $1$.',
        tag: 'int',
        chips: [{ text: '$k = \\max v_2(j) \\ge 1$', tone: 'blue', tag: 'int' }],
      },
      {
        label: '2. Uniqueness of the maximal power of 2',
        math: [
          '\\text{Suppose } j_1 < j_2 \\in [m, m+n] \\text{ both have } 2^k \\mid j_i:',
          'j_1 = 2^k a,\\; j_2 = 2^k b \\; (a < b \\text{ odd} \\implies b \\ge a + 2) \\implies 2^k(a + 1) \\in (j_1, j_2) \\text{ is divisible by } 2^{k+1}',
        ],
        note: 'If two elements $j_1 = 2^k a < j_2 = 2^k b$ in $[m, m + n]$ both achieve the maximum $2$-adic valuation $k$, then $a$ and $b$ are odd, so $b \\ge a + 2$. Hence $a + 1$ is even, and $2^k(a + 1)$ lies strictly between $j_1$ and $j_2$ while being divisible by $2^{k+1}$, contradicting the maximality of $k$.',
        isKeyManipulation: true,
        tag: 'peak',
        chips: [{ text: 'Unique $j^* = 2^k u \\in [m, m+n]$', tone: 'gold', tag: 'peak' }],
      },
      {
        label: '3. Multiplying by 2^(k-1) B to isolate the odd/2 term',
        math: [
          'B = \\operatorname{lcm}\\{\\text{odd parts of } m, m+1, \\dots, m+n\\} \\quad (B \\text{ odd})',
          'M = 2^{k-1} B \\implies \\frac{M}{j} \\in \\mathbb{Z} \\quad \\forall\\, j \\neq j^*',
          '\\frac{M}{j^*} = \\frac{2^{k-1} B}{2^k u} = \\frac{B / u}{2} \\quad (\\text{where } B/u \\text{ is an odd integer})',
        ],
        note: 'Every denominator $j \\neq j^*$ has $v_2(j) \\le k - 1$ and odd part dividing $B$, so $M/j$ is an integer. Only $M/j^*$ retains a single factor of $2$ in the denominator, leaving $(B/u)/2$ with $B/u$ odd.',
        isKeyManipulation: true,
        tag: 'scale',
        chips: [{ text: '$M\\cdot H = \\text{int} + \\frac{\\text{odd}}{2}$', tone: 'violet', tag: 'scale' }],
      },
      {
        label: '4. Contradiction',
        math: ['\\text{If } H \\in \\mathbb{Z},\\text{ then } M H \\in \\mathbb{Z} \\implies \\frac{B/u}{2} \\in \\mathbb{Z},\\text{ impossible since } B/u \\text{ is odd}'],
        note: 'If $H$ were an integer, then $MH$ would also be an integer, forcing $(B/u)/2 = MH - \\sum_{j \\neq j^*} M/j$ to be an integer. Since $B/u$ is odd, this is impossible, so $H \\notin \\mathbb{Z}$.',
        tag: 'done',
        chips: [{ text: '$H \\notin \\mathbb{Z}$', tone: 'green', tag: 'done' }],
      },
    ],
    takeaway:
      'To show that a sum of unit fractions is not an integer, check whether a unique denominator maximizes $v_2(j)$ (or $v_p(j)$ for some prime $p$); multiplying by $p^{k-1}B$ clears every other term while leaving a single non-integer fraction.',
    pitfall:
      'Replacing $p = 2$ with an odd prime such as $p = 3$ breaks uniqueness: between two multiples $3^k a$ and $3^k b$ with $3 \\nmid a, b$, the intermediate multiple $3^k(a + 1)$ need not carry $3^{k+1}$ (on $[3, 6]$, both $3$ and $6$ tie at $v_3 = 1$).\n\nNotice also why $n \\ge 1$ matters: when $n = 0$ and $m = 1$, the single term $1/1 = 1$ is an integer.',
    relations: [
      { kind: 'requires', target: '1/def-1.1' },
      { kind: 'requires', target: '1/thm-1.5' },
      { kind: 'alternativeOf', target: '2/we-2.23' },
    ],
  },
  {
    id: 'l3.5',
    chapter: 1,
    badge: 'L3.5',
    title: 'MONT Extra Result: Cyclotomic Quotient vs. Base Difference',
    kind: 'L3',
    stage: 'L3',
    mode: 'algebraic',
    source: 'MONT / Pre-LTE Bridge',
    priority: 'essential',
    page: 55,
    statement:
      'Let $a, b$ be distinct integers with $\\gcd(a, b) = 1$ (or more generally any $a \\neq b$ with $\\gcd(a-b, b) = 1$), and let $n \\in \\mathbb{Z}_{>0}$. Prove that $\\gcd\\!\\left(\\frac{a^n - b^n}{a - b},\\; a - b\\right) = \\gcd(n,\\; a - b)$.',
    hint:
      'Expand $\\frac{a^n - b^n}{a - b}$ as a sum of $n$ monomials and replace every $a$ by $b$ modulo $a - b$. Once the sum simplifies to a single multiple of $b^{n-1}$, use Lemma 1.16 to strip the coprime factor.',
    keyIdea:
      'We want the $\\gcd$ of $\\frac{a^n - b^n}{a - b}$ with $a - b$, so reduce the expanded quotient $a^{n-1} + a^{n-2}b + \\dots + b^{n-1}$ modulo $a - b$. Since $a \\equiv b \\pmod{a - b}$, every term becomes $b^{n-1}$, reducing the sum to $nb^{n-1}$, after which coprimality strips $b^{n-1}$.',
    steps: [
      {
        label: '1. Expanding the cyclotomic quotient',
        math: ['Q = \\frac{a^n - b^n}{a - b} = a^{n-1} + a^{n-2}b + \\dots + ab^{n-2} + b^{n-1}'],
        note: 'Expanding the geometric-series quotient $(a^n - b^n)/(a - b)$ produces $n$ homogeneous terms $a^{n-1-j}b^j$ of degree $n - 1$, each ready to be reduced modulo $a - b$.',
        tag: 'cyc-exp',
        chips: [{ text: '$Q = \\sum_{j=0}^{n-1} a^{n-1-j} b^j$', tone: 'blue', tag: 'cyc-exp' }],
      },
      {
        label: '2. Reducing modulo a - b',
        math: [
          'a = b + (a - b) \\implies a^{n-1-j} b^j \\equiv b^{n-1} \\pmod{a - b}',
          'Q \\equiv \\underbrace{b^{n-1} + b^{n-1} + \\dots + b^{n-1}}_{n \\text{ times}} = n b^{n-1} \\pmod{a - b}',
        ],
        note: 'Since $a = b + (a - b) \\equiv b \\pmod{a - b}$, every term $a^{n-1-j}b^j$ is congruent to $b^{n-1} \\pmod{a - b}$. Summing all $n$ terms gives $Q \\equiv nb^{n-1} \\pmod{a - b}$.',
        isKeyManipulation: true,
        tag: 'cyc-mod',
        chips: [{ text: '$Q \\equiv n b^{n-1} \\pmod{a-b}$', tone: 'gold', tag: 'cyc-mod' }],
      },
      {
        label: '3. Stripping the coprime factor b^(n-1)',
        math: [
          'n = 1: \\; Q = 1 \\implies \\gcd(1,\\; a - b) = 1 = \\gcd(n,\\; a - b)',
          'n \\ge 2: \\; \\gcd(a, b) = 1 \\implies \\gcd(a - b,\\; b) = 1 \\implies \\gcd(a - b,\\; b^{n-1}) = 1',
          '\\gcd(Q,\\; a - b) = \\gcd(n b^{n-1},\\; a - b) \\stackrel{\\text{Lem 1.16(d)}}{=} \\gcd(n,\\; a - b)',
        ],
        note: 'For $n = 1$, $Q = 1$ gives $\\gcd(1, a - b) = 1 = \\gcd(n, a - b)$ directly, avoiding $0^0$ when $b = 0$.\n\nFor $n \\ge 2$, $\\gcd(a - b, b) = 1$ implies $\\gcd(a - b, b^{n-1}) = 1$, so Lemma 1.16d strips $b^{n-1}$ and leaves $\\gcd(n, a - b)$. This elementary identity is the algebraic core behind Lifting The Exponent (LTE) in Chapter 8.',
        isKeyManipulation: true,
        tag: 'cyc-ans',
        chips: [{ text: '$\\gcd\\!\\left(\\frac{a^n-b^n}{a-b},\\, a-b\\right) = \\gcd(n, a-b)$', tone: 'green', tag: 'cyc-ans' }],
      },
    ],
    altSolutions: [
      {
        title: 'Alt: Binomial expansion with a = b + k',
        summary: 'Set $k = a - b$ and expand $((b + k)^n - b^n)/k$ via the Binomial Theorem.',
        steps: [
          {
            label: '1. Expanding and canceling k',
            math: [
              '\\frac{(b+k)^n - b^n}{k} = n b^{n-1} + \\binom{n}{2} b^{n-2} k + \\dots + k^{n-1} \\equiv n b^{n-1} \\pmod{k}',
              '\\gcd(Q, k) = \\gcd(nb^{n-1}, k) = \\gcd(n, k)',
            ],
            note: 'Setting $k = a - b$ and expanding $(b + k)^n - b^n$ cancels $b^n$ and divides cleanly by $k$; every term with index $j \\ge 2$ retains a factor of $k$, leaving $Q \\equiv nb^{n-1} \\pmod{k}$ and hence $\\gcd(Q, k) = \\gcd(n, k)$.',
            isKeyManipulation: true,
          },
        ],
      },
    ],
    takeaway:
      'Reducing $\\frac{a^n - b^n}{a - b}$ modulo $a - b$ replaces every term by $b^{n-1}$ and yields $nb^{n-1}$; this elementary identity is the Chapter 1 precursor to Lifting The Exponent in Chapter 8.',
    pitfall:
      'The coprimality hypothesis $\\gcd(a - b, b) = 1$, equivalently $\\gcd(a, b) = 1$, cannot be dropped. For $a = 4, b = 2, n = 3$, we get $\\frac{4^3 - 2^3}{4 - 2} = 28$ and $\\gcd(28, 2) = 2 \\neq \\gcd(3, 2) = 1$.\n\nAlso do not confuse this $\\gcd$ identity with the exact $p$-adic valuation of $\\frac{a^n - b^n}{a - b}$: for $a = 3, b = 1, n = 2$, $\\gcd(4, 2) = 2 = \\gcd(2, 2)$ even though $v_2(4) = 2 > v_2(2) = 1$.',
    relations: [
      { kind: 'requires', target: '1/lem-1.9' },
      { kind: 'requires', target: '1/lem-1.16' },
    ],
  },
];
