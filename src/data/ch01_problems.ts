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
      'Call a positive integer $n \\ge 2$ "magic" if for every $a, b \\in \\mathbb{Z}_{>0}$, $\\operatorname{lcm}(a, b) = n$ implies either $a = n$ or $b = n$. Which of the following are magic? (i) $100$, (ii) $128$, (iii) $127$, (iv) $121\\cdot 13$.',
    keyIdea:
      'A number $n \\ge 2$ is magic iff it CANNOT be split into two strictly smaller coprime (or non-equal) factors whose $\\operatorname{lcm}$ is $n$, which characterizes prime powers $n = p^k$!',
    steps: [
      {
        label: '1. Composite with Two Distinct Primes Fails',
        math: [
          'n = u v \\text{ with } \\gcd(u, v) = 1,\\; 1 < u, v < n \\implies \\operatorname{lcm}(u, v) = uv = n',
        ],
        note: 'Whenever $n$ has at least two distinct prime factors, split $n = p^e \\cdot (n/p^e)$: both are strictly less than $n$ yet their $\\operatorname{lcm}$ is $n$!',
        isKeyManipulation: true,
        tag: 'cmi15-split',
        chips: [{ text: '2 distinct primes $\\Rightarrow$ NOT magic', tone: 'red', tag: 'cmi15-split' }],
      },
      {
        label: '2. Prime Powers Are Magic',
        math: [
          'n = p^k \\implies a = p^i,\\; b = p^j \\quad (0 \\le i, j \\le k)',
          '\\operatorname{lcm}(p^i, p^j) = p^{\\max(i,j)} = p^k \\implies \\max(i, j) = k \\implies a = n \\text{ or } b = n',
        ],
        note: 'Because the divisors of $p^k$ form a single chain $1, p, \\dots, p^k$, their $\\operatorname{lcm}$ is simply the larger of the two; so one of $a, b$ MUST already be $p^k$. Thus magic numbers are precisely prime powers $p^k$.',
        isKeyManipulation: true,
        tag: 'cmi15-pp',
        chips: [{ text: 'Magic $\\iff n = p^k$', tone: 'gold', tag: 'cmi15-pp' }],
      },
      {
        label: '3. Test the Four Candidates',
        math: [
          '\\text{(i) } 100 = 2^2\\cdot 5^2 \\;(\\text{NO: } \\operatorname{lcm}(4,25)=100), \\qquad \\text{(ii) } 128 = 2^7 \\;(\\text{YES})',
          '\\text{(iii) } 127 \\text{ is prime } (127^1)\\;(\\text{YES}), \\qquad \\text{(iv) } 121\\cdot 13 = 11^2\\cdot 13 \\;(\\text{NO})',
        ],
        note: 'Checking prime factorizations settles all four in seconds: $100$ and $121\\cdot 13$ split into two coprime pieces, whereas $128 = 2^7$ and $127$ are single prime powers; so only (ii) and (iii) are magic.',
        tag: 'cmi15-ans',
        chips: [{ text: 'Answer: (ii) 128 and (iii) 127', tone: 'green', tag: 'cmi15-ans' }],
      },
    ],
    takeaway:
      'On $\\operatorname{lcm}$ structural questions, always test splitting $n$ into maximal coprime prime-power components $n = \\prod p_i^{e_i}$: prime powers are the exact "indecomposable" atoms under $\\operatorname{lcm}$.',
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
    keyIdea:
      'Perform Euclidean division of $6n^2 + 11n - 2$ by $2n + 9$ (clearing the factor of $2$ since $\\gcd(2, 2n+9) = 1$) to get an exact constant remainder!',
    steps: [
      {
        label: '1. Eliminate n² Term',
        math: ['(6n^2 + 11n - 2) - 3n(2n + 9) = -16n - 2', '\\gcd(2n + 9,\\; 6n^2 + 11n - 2) = \\gcd(2n + 9,\\; 16n + 2)'],
        note: 'Subtracting $3n(2n + 9)$ kills the $6n^2$ leading term via Euclidean reduction (Lem 1.9), dropping the problem from quadratic to linear without changing the $\\gcd$ (and we drop the minus sign since $\\gcd(a, -b) = \\gcd(a, b)$).',
        tag: 'cmi15b5-1',
        chips: [{ text: '$\\gcd(2n+9,\\, 16n+2)$', tone: 'blue', tag: 'cmi15b5-1' }],
      },
      {
        label: '2. Eliminate n Term',
        math: ['(16n + 2) - 8(2n + 9) = -70', '\\gcd(2n + 9,\\; 16n + 2) = \\gcd(2n + 9,\\; 70) = \\gcd(2n + 9,\\; 35)'],
        note: 'Since $2n + 9$ is ALWAYS odd, $\\gcd(2n+9, 2) = 1$, so we strip the factor $2$ from $70$ to tighten the bound to $35$!',
        isKeyManipulation: true,
        tag: 'cmi15b5-2',
        chips: [
          { text: '$\\gcd(2n+9, 70) = \\gcd(2n+9, 35)$', tone: 'gold', tag: 'cmi15b5-2' },
        ],
      },
      {
        label: '3. Exhibit Attaining Value n = 13',
        math: ['2n + 9 \\equiv 0 \\pmod{35} \\iff 2n \\equiv 26 \\pmod{35} \\iff n \\equiv 13 \\pmod{35}', 'n = 13: \\quad 2(13)+9 = 35, \\quad 6(13)^2 + 11(13) - 2 = 1155 = 35 \\cdot 33'],
        note: 'An upper bound is not a maximum until we hit it: setting $2n + 9 = 35$ yields $n = 13$ directly, confirming that the exact maximum value is $35$ (attained at all $n = 35k + 13$).',
        tag: 'cmi15b5-3',
        chips: [{ text: 'Max $= 35$ at $n = 13$', tone: 'green', tag: 'cmi15b5-3' }],
      },
    ],
    altSolutions: [
      {
        title: 'Alt: Direct Resultant Substitution (Lem 1.19)',
        summary: 'Compute $2^2 P(-9/2)$ in one shot and strip powers of $2$.',
        steps: [
          {
            label: '1. Evaluate 4P(-9/2)',
            math: [
              '4P\\!\\left(-\\frac{9}{2}\\right) = 6(-9)^2 + 22(-9) - 8 = 486 - 198 - 8 = 280 = 2^3 \\cdot 35',
              '\\text{Strip } 2^3 \\text{ (since } 2n+9 \\text{ is odd)} \\implies d \\mid 35',
            ],
            note: 'Clearing the denominator by $2^2 = 4$ gives $d \\mid 280 = 2^3 \\cdot 35$; since $2n + 9$ is always odd, strip $2^3$ to get $d \\mid 35$, achieved at $2n + 9 = 35 \\implies n = 13$.',
            isKeyManipulation: true,
          },
        ],
      },
    ],
    takeaway:
      'Never stop at $\\gcd(2n+9, 70) \\le 70$! Always check parity/coprimality of $an + b$ against factors of $a$: here $2n + 9$ is odd, slashing the bound from $70$ to $35$.',
    pitfall:
      'Forgetting to strip the factor $2$ from $70$ gives the wrong answer $70$ because $2n + 9$ can never be even!',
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
      'Let $S \\subseteq \\mathbb{Z}_{\\ge 0}$ be a subset containing $0$ such that: (1) $1 \\notin S$; (2) if $a, b \\in S$, then $a + b \\in S$; (3) if $a, b \\in S$ with $a \\ge b$, then $a - b \\in S$. Determine which statements MUST be true: (i) $S$ is either $\\{0\\}$ or infinite; (ii) if $a, b \\in S$ are not both zero, then $\\gcd(a, b) \\in S$; (iii) $S$ contains an even positive integer; (iv) $S$ cannot contain two consecutive odd integers.',
    keyIdea:
      'Symmetrize $S$ to $I = S \\cup (-S)$: axioms (2) and (3) make $I$ an ideal of $\\mathbb{Z}$, so by Principal Ideal Theorem (Thm 1.15), $S = \\{0\\}$ or $S = d\\mathbb{Z}_{\\ge 0}$ for some $d \\ge 2$!',
    steps: [
      {
        label: '1. Classify S as dℤ≥0',
        math: [
          'x, y \\in S \\Rightarrow x - y = \\pm|x - y| \\in I; \\qquad x \\in S,\\; -b \\in -S \\Rightarrow x - (-b) = x + b \\in S \\subseteq I',
          'I = S \\cup (-S) \\text{ is closed under subtraction } \\implies I = d\\mathbb{Z} \\quad (\\text{Thm 1.15})',
          '1 \\notin S \\implies d = 0 \\;\\text{ or }\\; d \\ge 2 \\implies S = \\{0\\} \\;\\text{ or }\\; S = d\\mathbb{Z}_{\\ge 0}\\; (d \\ge 2)',
        ],
        note: 'Checking all sign pairs shows $I = S \\cup (-S)$ is closed under subtraction: same-sign pairs use (3) up to sign ($\\pm|x - y| \\in I$), while mixed-sign pairs reduce to $\\pm(a + b) \\in I$ via (2). Thus Thm 1.15 pins $S$ down to $\\{0\\}$ or $d\\mathbb{Z}_{\\ge 0}$ ($d \\ge 2$).',
        isKeyManipulation: true,
        tag: 'cmi16-ideal',
        chips: [{ text: '$S = \\{0\\}$ or $d\\mathbb{Z}_{\\ge 0}\\,(d\\ge 2)$', tone: 'gold', tag: 'cmi16-ideal' }],
      },
      {
        label: '2. Evaluate (i) and (ii)',
        math: [
          '\\text{(i) } d = 0 \\Rightarrow S = \\{0\\};\\quad d \\ge 2 \\Rightarrow S = d\\mathbb{Z}_{\\ge 0} \\text{ infinite } \\implies \\text{TRUE}',
          '\\text{(ii) } a, b \\in S \\;(\\text{not both } 0) \\implies d \\mid \\gcd(a, b) \\implies \\gcd(a, b) \\in d\\mathbb{Z}_{\\ge 0} = S \\implies \\text{TRUE}',
        ],
        note: 'Direct Bézout check for (ii): Euclidean subtraction inside $S$ produces $\\gcd(a,b) \\in S$ even without Thm 1.15!',
        tag: 'cmi16-t',
        chips: [{ text: '(i) TRUE, (ii) TRUE', tone: 'green', tag: 'cmi16-t' }],
      },
      {
        label: '3. Evaluate (iii) and (iv)',
        math: [
          '\\text{(iii) Counterexample: } S = \\{0\\} \\text{ contains NO positive even integer } \\implies \\text{FALSE}',
          '\\text{(iv) If } S \\text{ contains consecutive odds } 2k-1, 2k+1 \\implies \\gcd(2k-1, 2k+1) = 1 \\in S \\; (\\text{contradiction!})',
          '\\text{Hence } S \\text{ CANNOT contain consecutive odd integers } \\implies \\text{(iv) TRUE.}',
        ],
        note: 'For (iii), the tiny legal set $S = \\{0\\}$ has no positive elements at all (so (iii) is FALSE); for (iv), consecutive odds have $\\gcd = 1$, which would force $1 \\in S$ by part (ii), making (iv) TRUE!',
        tag: 'cmi16-f',
        chips: [{ text: 'Check $S = \\{0\\}$ edge case!', tone: 'red', tag: 'cmi16-f' }],
      },
    ],
    takeaway:
      'Always test the trivial ideal $S = \\{0\\}$ against every "must contain a positive element" statement; CMI Part A loves hiding the zero-set trap!',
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
      'Imagine the unit square in the plane to be a carrom board. Assume the striker is just a point, moving with no friction (so it goes forever), and that when it hits an edge, the angle of reflection is equal to the angle of incidence, as in real life. If the striker ever hits a corner it falls into the pocket and disappears. The trajectory of the striker is completely determined by its starting point $(x, y)$ and its initial velocity $\\overrightarrow{(p, q)}$.\n\nIf the striker eventually returns to its initial state (i.e. initial position and initial velocity), we define its bounce number to be the number of edges it hits before returning to its initial state for the first time. For example, the trajectory with initial state $[(.5, .5);\\; \\overrightarrow{(1, 0)}]$ has bounce number $2$ and it returns to its initial state for the first time in $2$ time units. And the trajectory with initial state $[(.25, .75);\\; \\overrightarrow{(1, 1)}]$ has bounce number $4$.\n\n(a) Suppose the striker has initial state $[(.5, .5);\\; \\overrightarrow{(p, q)}]$. If $p > q \\ge 0$ then what is its velocity after it hits an edge for the first time? What if $q > p \\ge 0$? [2 marks]\n(b) Draw a trajectory with bounce number $5$ or justify why it is impossible. [3 marks]\n(c) Consider the trajectory with initial state $[(x, y);\\; \\overrightarrow{(p, 0)}]$ where $p$ is a positive integer. In how much time will the striker first return to its initial state? [2 marks]\n(d) What is the bounce number for the initial state $[(x, y);\\; \\overrightarrow{(p, q)}]$ where $p, q$ are relatively prime positive integers, assuming the striker never hits a corner? [8 marks]',
    keyIdea:
      'Specular reflection off the unit square walls decouples horizontal and vertical motion completely (equivalently, unfolding the square into $\\mathbb{Z}^2$ turns the path into a straight ray): returning to the initial state requires an EVEN number of hits on vertical edges and an EVEN number on horizontal edges, synchronizing at $t = 2$ when $\\gcd(p, q) = 1$.',
    steps: [
      {
        label: 'Part (a) [2 marks]: First Reflection from (0.5, 0.5)',
        math: [
          't_{\\text{vert}} = \\frac{1 - 0.5}{p} = \\frac{1}{2p}, \\qquad t_{\\text{horiz}} = \\frac{1 - 0.5}{q} = \\frac{1}{2q}',
          'p > q \\ge 0 \\implies t_{\\text{vert}} < t_{\\text{horiz}} \\implies \\text{hits } x = 1 \\text{ first} \\implies \\overrightarrow{(-p, q)}',
          'q > p \\ge 0 \\implies t_{\\text{horiz}} < t_{\\text{vert}} \\implies \\text{hits } y = 1 \\text{ first} \\implies \\overrightarrow{(p, -q)}',
        ],
        note: 'Starting from $(0.5, 0.5)$ with $p, q \\ge 0$, the striker moves right and up. A vertical wall reverses only the $x$-component of velocity, while a horizontal wall reverses only the $y$-component. (If $q = 0$, $t_{\\text{horiz}} = \\infty$ so it hits $x = 1$; if $p = 0$, $t_{\\text{vert}} = \\infty$ so it hits $y = 1$.)',
        isKeyManipulation: true,
        tag: 'part-a',
        chips: [
          { text: '$p > q \\Rightarrow \\overrightarrow{(-p, q)}$', tone: 'blue', tag: 'part-a' },
          { text: '$q > p \\Rightarrow \\overrightarrow{(p, -q)}$', tone: 'gold', tag: 'part-a' },
        ],
      },
      {
        label: 'Part (b) [3 marks]: Bounce Number 5 is Impossible',
        math: [
          '\\text{Vertical bounce: } (v_x, v_y) \\mapsto (-v_x, v_y), \\qquad \\text{Horizontal bounce: } (v_x, v_y) \\mapsto (v_x, -v_y)',
          'v_x^{\\text{final}} = (-1)^V v_x = v_x \\;\\text{ and }\\; v_y^{\\text{final}} = (-1)^H v_y = v_y',
          '\\implies V = 2a \\text{ and } H = 2b \\text{ are both EVEN} \\implies B = V + H = 2(a + b) \\neq 5',
        ],
        note: 'To return to the **initial velocity** $\\overrightarrow{(p, q)}$, every non-zero velocity component must flip sign an **even** number of times (and if a component is $0$, the striker never hits the perpendicular walls, giving $0$ bounces in that direction; still even!). Thus the total bounce number $V + H$ is ALWAYS even, so bounce number $5$ is impossible.',
        isKeyManipulation: true,
        tag: 'part-b',
        chips: [{ text: '$V + H = 2a + 2b$ (always even)', tone: 'violet', tag: 'part-b' }],
      },
      {
        label: 'Part (c) [2 marks]: Return Time for [(x, y); (p, 0)]',
        math: [
          '\\text{Path: } (x, y) \\xrightarrow{1 - x} (1, y) \\xrightarrow{\\;1\\;} (0, y) \\xrightarrow{\\;x\\;} (x, y)',
          '\\text{Total distance} = (1 - x) + 1 + x = 2 \\quad (\\text{independent of } x!)',
          'T = \\frac{\\text{distance}}{\\text{speed}} = \\frac{2}{p} \\text{ time units} \\quad (\\text{with bounce number } 2)',
        ],
        note: 'Since $q = 0$, the striker moves purely horizontally along the line $y$ at speed $p$. Note that it passes through $(x, y)$ once earlier while moving left with velocity $\\overrightarrow{(-p, 0)}$, which is NOT the initial state; it only restores both position and velocity $\\overrightarrow{(p, 0)}$ after traversing total length $2$, taking time $2/p$.',
        isKeyManipulation: true,
        tag: 'part-c',
        chips: [{ text: 'Return time $T = 2/p$ ($2$ bounces)', tone: 'blue', tag: 'part-c' }],
      },
      {
        label: 'Part (d) [8 marks]: Coprime Velocity Bounce Number 2(p + q)',
        math: [
          'x\\text{-state } (x, +p) \\text{ returns at } t = \\frac{2k}{p} \\; (k \\in \\mathbb{Z}_{>0},\\; 2k \\text{ vertical bounces})',
          'y\\text{-state } (y, +q) \\text{ returns at } t = \\frac{2m}{q} \\; (m \\in \\mathbb{Z}_{>0},\\; 2m \\text{ horizontal bounces})',
          '\\frac{2k}{p} = \\frac{2m}{q} \\iff kq = mp \\;\\xrightarrow{\\;\\gcd(p,q)=1\\;}\\; k_{\\min} = p,\\; m_{\\min} = q,\\; t_{\\min} = 2',
          '\\text{Bounce number} = 2k_{\\min} + 2m_{\\min} = 2p + 2q = 2(p + q)',
        ],
        note: 'Because vertical bounces leave $(y, v_y)$ untouched and horizontal bounces leave $(x, v_x)$ untouched, the $x$- and $y$-projections behave as two completely independent 1D strikers from Part (c)! Simultaneous return requires $kq = mp$. Since $\\gcd(p, q) = 1$, Euclid’s Lemma forces $p \\mid k$ and $q \\mid m$, giving minimal positive solution $k = p, m = q$ at time $t = 2$. Because the striker never hits a corner, vertical and horizontal hits never coincide, so the total bounce number is $2p + 2q = 2(p + q)$.',
        isKeyManipulation: true,
        tag: 'part-d',
        chips: [
          { text: '$k = p, m = q$ at $t = 2$', tone: 'gold', tag: 'part-d' },
          { text: 'Bounce number $= 2(p + q)$', tone: 'green', tag: 'part-d' },
        ],
      },
    ],
    altSolutions: [
      {
        title: 'Method 2: Unfolding into the Reflected Z² Grid',
        summary: 'Mirror the unit square across every edge to straighten the trajectory into a single ray $(x + pt, y + qt)$.',
        steps: [
          {
            label: '1. Straighten the Path by Mirroring Tiles',
            math: [
              '(X(t), Y(t)) = (x + pt,\\; y + qt), \\qquad t \\ge 0',
              '\\text{Tile } (a, b) \\text{ has original orientation} \\iff a \\equiv 0 \\pmod 2 \\text{ and } b \\equiv 0 \\pmod 2',
            ],
            note: 'Reflecting the board across a vertical line $X = n$ reverses horizontal orientation; reflecting across $Y = m$ reverses vertical orientation. Thus $(X(t), Y(t))$ corresponds to the exact initial state $[(x, y); \\overrightarrow{(p, q)}]$ if and only if $(X(t) - x, Y(t) - y) = (2k, 2m)$ for positive integers $k, m$.',
            tag: 'alt-unfold',
          },
          {
            label: '2. Minimal Even-Tile Lattice Hit & Crossing Count',
            math: [
              '(pt, qt) = (2k, 2m) \\implies \\frac{k}{m} = \\frac{p}{q} \\;\\xrightarrow{\\;\\gcd(p,q)=1\\;}\\; (2k, 2m)_{\\min} = (2p, 2q) \\text{ at } t = 2',
              '\\text{Vertical grid lines crossed: } 2p, \\quad \\text{Horizontal grid lines crossed: } 2q \\implies 2(p + q)',
            ],
            note: 'From $(x, y)$ to $(x + 2p, y + 2q)$ with $0 < x, y < 1$, the straight segment crosses exactly the $2p$ vertical lines $X = 1, 2, \\dots, 2p$ and the $2q$ horizontal lines $Y = 1, 2, \\dots, 2q$. Since it never hits a corner, no crossing is a lattice point $(i, j)$, so all $2p + 2q$ crossings are distinct edge bounces.',
            isKeyManipulation: true,
            tag: 'alt-count',
            chips: [{ text: 'Straight ray $(x,y) \\to (x+2p, y+2q)$', tone: 'green', tag: 'alt-count' }],
          },
        ],
      },
    ],
    takeaway:
      'Decoupling $x$- and $y$-coordinates (or unfolding into reflected $\\mathbb{Z}^2$ tiles) turns specular reflections into linear periodic motion: returning to BOTH position and velocity forces even bounce counts in each axis, and $\\gcd(p, q) = 1$ locks the first joint return to $t = 2$ with $2(p + q)$ bounces.',
    pitfall:
      'Do not confuse returning to the same POSITION $(x, y)$ with returning to the same STATE (position AND velocity)! In Example 1 $[(.5,.5); \\overrightarrow{(1,0)}]$, the striker passes through $(.5, .5)$ at $t = 1$ heading LEFT $\\overrightarrow{(-1, 0)}$, only half a cycle.',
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
    keyIdea:
      'Divide $p^3 + p^2 + p + 11$ by $p^2 + 1$ using polynomial long division: $p^3 + p^2 + p + 11 = (p + 1)(p^2 + 1) + 10$!',
    steps: [
      {
        label: '1. Polynomial Euclidean Reduction',
        math: [
          'p^3 + p^2 + p + 11 = (p + 1)(p^2 + 1) + 10',
          '\\gcd(p^3 + p^2 + p + 11,\\; p^2 + 1) = \\gcd(p^2 + 1,\\; 10)',
        ],
        note: 'Notice the magic grouping $p^3 + p^2 + p + 11 = p(p^2 + 1) + (p^2 + 1) + 10$: one polynomial division slashes the cubic down to $\\gcd(p^2 + 1, 10)$, so only divisors of $10$ can ever appear!',
        isKeyManipulation: true,
        tag: 'isi21-red',
        chips: [{ text: '$\\gcd(p^2 + 1, 10)$', tone: 'gold', tag: 'isi21-red' }],
      },
      {
        label: '2. Rule Out 1 Using Prime Parity!',
        math: [
          'p = 2 \\implies p^2 + 1 = 5 \\implies \\gcd(5, 10) = 5',
          'p \\text{ odd prime} \\implies p^2 + 1 \\text{ is even} \\implies 2 \\mid \\gcd(p^2 + 1, 10)',
        ],
        note: 'NO prime can make $\\gcd(p^2 + 1, 10) = 1$, because $p = 2$ gives $5$ and every odd prime makes $p^2 + 1$ even!',
        isKeyManipulation: true,
        tag: 'isi21-par',
        chips: [{ text: '$1$ is IMPOSSIBLE for prime $p$!', tone: 'red', tag: 'isi21-par' }],
      },
      {
        label: '3. Verify All Three Values {2, 5, 10}',
        math: [
          'p = 2 \\to \\gcd(5, 10) = 5, \\qquad p = 3 \\to \\gcd(10, 10) = 10, \\qquad p = 5 \\to \\gcd(26, 10) = 2',
        ],
        note: 'Plugging in the first three primes $p = 2, 3, 5$ hits $5, 10,$ and $2$ immediately, proving the exact achievable set is $\\{2, 5, 10\\}$. Option **(B)**!',
        tag: 'isi21-ans',
        chips: [{ text: 'Option (B): $\\{2, 5, 10\\}$', tone: 'green', tag: 'isi21-ans' }],
      },
    ],
    takeaway:
      'In MCQ GCD problems over PRIMES, always test $p = 2$ separately from odd primes $p \\ge 3$: parity frequently eliminates $1$ as a trap distractor!',
    pitfall:
      'Picking Option (A) $\\{1, 2, 5, 10\\}$ forgets that $p$ is PRIME (for $n = 4$, $\\gcd(17,10)=1$, but $4$ is composite).',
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
    keyIdea:
      'Equal remainders mean $N$ divides EVERY pairwise difference: $N \\mid \\gcd(104 - 71,\\; 159 - 104) = \\gcd(33, 55) = 11$.',
    steps: [
      {
        label: '1. Cancel the Unknown Remainder r',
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
        label: '2. Lock N = 11 and Compute r',
        math: [
          'N > 1 \\;\\land\\; N \\mid 11 \\implies N = 11',
          '71 = 11(6) + 5 \\implies r = 5 \\quad (104 = 11\\cdot 9 + 5,\\; 159 = 11\\cdot 14 + 5)',
        ],
        note: 'Because $\\gcd(33, 55) = 11$ is prime and $N > 1$, the only possible divisor is $N = 11$; dividing any of the three numbers by $11$ confirms the common remainder $r = 5$.',
        tag: 'isi22-nr',
        chips: [{ text: '$N = 11,\\; r = 5$', tone: 'blue', tag: 'isi22-nr' }],
      },
      {
        label: '3. Final Evaluation',
        math: ['3N + 4r = 3(11) + 4(5) = 33 + 20 = 53'],
        note: 'Substituting the uniquely forced values $N = 11$ and $r = 5$ into $3N + 4r$ gives $33 + 20 = 53$, locking in Option **(A)**.',
        tag: 'isi22-ans',
        chips: [{ text: 'Option (A): $53$', tone: 'green', tag: 'isi22-ans' }],
      },
    ],
    takeaway:
      'Instant 10-second ISI reflex: "$N$ leaves the same remainder on $a, b, c$" $\\iff N \\mid \\gcd(b - a,\\, c - b)$.',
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
    keyIdea:
      'Minimizing group size is equivalent to MAXIMIZING the number of identical groups $k$, which must divide $60, 84,$ and $108$; so $k_{\\max} = \\gcd(60, 84, 108) = 12$!',
    steps: [
      {
        label: '1. Model Identical Groups as Common Divisors',
        math: [
          'k \\text{ identical groups} \\implies k \\mid 60, \\quad k \\mid 84, \\quad k \\mid 108 \\implies k \\mid \\gcd(60, 84, 108)',
        ],
        note: 'Because every group receives the same integer number of students from each of the three classes, the total number of groups $k$ must simultaneously divide $60$, $84$, and $108$.',
        tag: 'isi17-mod',
        chips: [{ text: '$k \\mid 60, 84, 108$', tone: 'blue', tag: 'isi17-mod' }],
      },
      {
        label: '2. Maximize Group Count via GCD',
        math: [
          '60 = 12\\cdot 5, \\quad 84 = 12\\cdot 7, \\quad 108 = 12\\cdot 9, \\qquad \\gcd(5, 7, 9) = 1 \\implies k_{\\max} = 12',
        ],
        note: 'Factoring out $12$ leaves the reduced counts $(5, 7, 9)$ with $\\gcd(5, 7, 9) = 1$, proving we cannot split the $252$ students into more than $k_{\\max} = 12$ identical groups.',
        isKeyManipulation: true,
        tag: 'isi17-k',
        chips: [{ text: '$k_{\\max} = \\gcd(60,84,108) = 12$', tone: 'gold', tag: 'isi17-k' }],
      },
      {
        label: '3. Compute Minimum Group Size',
        math: ['\\text{Min group size} = \\frac{60 + 84 + 108}{12} = 5 + 7 + 9 = 21'],
        note: 'Maximizing $k$ minimizes the size $252/k$: each of the $12$ groups gets $5 + 7 + 9 = 21$ students, giving Option (D) and avoiding the $k = 12$ distractor in Option (A)!',
        tag: 'isi17-ans',
        chips: [{ text: 'Option (D): $21$', tone: 'green', tag: 'isi17-ans' }],
      },
    ],
    takeaway:
      'Read the target quantity carefully: $12$ is the NUMBER OF GROUPS (trap Option A!), whereas the question asks for the SIZE OF EACH GROUP ($252/12 = 21$, Option D).',
    pitfall:
      'Option (A) $12$ is the classic distractor for students who compute $\\gcd(60, 84, 108) = 12$ and stop one step too early.',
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
    keyIdea:
      'Substitute $g(x) = 1 - 2f(x)$! The messy quadratic functional equation transforms instantly into a pure homomorphism $g(x + y) = g(x)g(y)$, or directly show $K = \\{x \\in \\mathbb{Z} : f(x) = 0\\}$ is an ideal $d\\mathbb{Z}$!',
    steps: [
      {
        label: '1. Linearize via g(x) = 1 - 2f(x)',
        math: [
          '1 - 2f(x+y) = 1 - 2f(x) - 2f(y) + 4f(x)f(y) = (1 - 2f(x))(1 - 2f(y))',
          '\\text{Set } g(x) = 1 - 2f(x): \\quad g(x + y) = g(x)g(y) \\quad (\\forall x, y \\in \\mathbb{Z})',
        ],
        note: 'That single affine change of variable turns the entire problem into a multiplicative homomorphism $g: \\mathbb{Z} \\to \\mathbb{Z}$ taking odd integer values!',
        isKeyManipulation: true,
        tag: 'ugb21-g',
        chips: [{ text: '$g(x) = 1 - 2f(x) \\Rightarrow g(x+y)=g(x)g(y)$', tone: 'gold', tag: 'ugb21-g' }],
      },
      {
        label: '2. Classify g on Z and Prove Image {0, 1}',
        math: [
          'g(0) = g(0)^2 \\implies g(0) \\in \\{0, 1\\}; \\qquad g(0) = 1 - 2f(0) \\text{ is odd} \\implies g(0) = 1 \\implies f(0) = 0',
          'g(1)g(-1) = g(0) = 1 \\text{ in } \\mathbb{Z} \\implies g(1) = g(-1) = c \\in \\{\\pm 1\\}',
          'g(x) = g(1)^x = c^x \\in \\{\\pm 1\\} \\quad (\\forall x \\in \\mathbb{Z}) \\implies f(x) = \\frac{1 - c^x}{2} \\in \\{0, 1\\}',
        ],
        note: 'Because $f(0) \\in \\mathbb{Z}$, $g(0) = 1 - 2f(0)$ is odd, ruling out $g(0) = 0$ ($f \\equiv 1/2$) and forcing $g(0) = 1$, so $f(0) = 0$. Since $g(\\mathbb{Z}) \\subseteq \\mathbb{Z}$, $g(1)g(-1) = 1$ forces $c := g(1) \\in \\{\\pm 1\\}$; inducting on $|x|$ yields $g(x) = c^x \\in \\{\\pm 1\\}$ and $f(\\mathbb{Z}) \\subseteq \\{0, 1\\}$.',
        isKeyManipulation: true,
        tag: 'ugb21-int',
        chips: [{ text: '$g(1)g(-1) = 1 \\Rightarrow c \\in \\{\\pm 1\\}$', tone: 'blue', tag: 'ugb21-int' }],
      },
      {
        label: '3. Ideal Characterization of Zero-Set K',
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
        title: 'Alt: Direct Ideal / Parity Proof on K = f⁻¹(0)',
        summary: 'Prove $x, y \\in K \\Rightarrow x - y \\in K$ directly from the functional equation.',
        steps: [
          {
            label: '1. Zero-Set Is an Ideal & Parity Forces d | 2',
            math: [
              'f(0) = 2f(0) - 2f(0)^2 \\implies f(0) = 0 \\;(\\text{since } f(0) \\in \\mathbb{Z}) \\implies 0 \\in K',
              'f(x) = f(y) = 0 \\implies 0 = f(x) = f((x-y)+y) = f(x - y) \\implies K = f^{-1}(0) = d\\mathbb{Z} \\;(\\text{Thm 1.15})',
              'y = -x:\\; 0 = f(0) = f(x) + f(-x) - 2f(x)f(-x) \\iff (2f(x) - 1)(2f(-x) - 1) = 1 \\implies f(x) \\in \\{0, 1\\}',
              'y = x:\\; f(2x) = 2f(x)(1 - f(x)) = 0 \\implies 2x \\in K \\;(\\forall x \\in \\mathbb{Z}) \\implies d \\mid 2 \\implies K = \\mathbb{Z} \\text{ or } 2\\mathbb{Z}',
            ],
            note: 'When $f(x) = f(y) = 0$, $0 = f((x-y)+y) = f(x-y)$ proves subtraction closure so $K = d\\mathbb{Z}$ by Thm 1.15. Setting $y = -x$ forces $(2f(x)-1)(2f(-x)-1) = 1$ in $\\mathbb{Z}$, so $f(x) \\in \\{0, 1\\}$; then setting $y = x$ gives $f(2x) = 0$, forcing $d \\in \\{1, 2\\}$ and recovering both solutions!',
            isKeyManipulation: true,
          },
        ],
      },
    ],
    takeaway:
      'Whenever you see $f(x+y) = f(x) + f(y) - kf(x)f(y)$, immediately set $g(x) = 1 - kf(x)$ to turn it into Cauchy\'s exponential equation $g(x+y) = g(x)g(y)$!',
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
    keyIdea:
      'Solve $a(1, 2) + b(2, 1) = (X, Y)$ explicitly: $(X, Y)$ is reachable iff BOTH (1) $3 \\mid (X + Y)$ (lattice congruence) AND (2) $\\frac{1}{2} X \\le Y \\le 2X$ (nonnegative cone $a, b \\ge 0$)!',
    steps: [
      {
        label: '1. Span of Basis Vectors v₁ and v₂',
        math: [
          'a(1, 2) + b(2, 1) = (X, Y) \\quad (a, b \\in \\mathbb{Z}_{\\ge 0})',
          '\\text{Cone constraint } a, b \\ge 0 \\iff \\frac{1}{2} X \\le Y \\le 2X',
        ],
        note: 'Every nonnegative move adds $(1, 2)$ or $(2, 1)$, trapping all reachable points inside the geometric wedge bounded by rays $Y = \\frac{1}{2}X$ and $Y = 2X$ and shifting $X + Y$ by $+3$ per step.',
        tag: 'isi19-cone',
        chips: [{ text: '$\\frac{1}{2} X \\le Y \\le 2X$', tone: 'blue', tag: 'isi19-cone' }],
      },
      {
        label: '2. Invert the 2×2 Step Matrix',
        math: [
          'a + 2b = X, \\qquad 2a + b = Y',
          'a = \\frac{2Y - X}{3}, \\qquad b = \\frac{2X - Y}{3}',
        ],
        note: 'Exact reachability condition: $a, b \\in \\mathbb{Z}_{\\ge 0} \\iff 3 \\mid (2Y - X)$ (equivalently $3 \\mid X + Y$), $2Y \\ge X$, and $2X \\ge Y$.',
        isKeyManipulation: true,
        tag: 'isi19-inv',
        chips: [{ text: '$a = \\frac{2Y-X}{3},\\; b = \\frac{2X-Y}{3}$', tone: 'gold', tag: 'isi19-inv' }],
      },
      {
        label: '3. Test P = (30, 63)',
        math: ['b = \\frac{2(30) - 63}{3} = \\frac{-3}{3} = -1 < 0 \\implies P \\text{ lies OUTSIDE the cone!}'],
        note: 'Even though $3 \\mid (30 + 63) = 93$ passes the modular invariant, $P$ requires $b = -1 < 0$ (slope $63/30 > 2$), placing it outside the nonnegative cone.',
        tag: 'isi19-p',
        chips: [{ text: '$P$: $b = -1 < 0$ (NO)', tone: 'red', tag: 'isi19-p' }],
      },
      {
        label: '4. Test Q = (100, 100)',
        math: ['a = b = \\frac{200 - 100}{3} = \\frac{100}{3} \\notin \\mathbb{Z} \\implies Q \\text{ fails } 3 \\mid (X + Y)!'],
        note: 'Point $Q$ sits right on the center ray $Y = X$ inside the cone yet fails the integer divisibility check ($3 \\nmid 200$), so neither $P$ nor $Q$ is reachable. Option **(D)**!',
        tag: 'isi19-ans',
        chips: [{ text: 'Option (D): Neither $P$ nor $Q$', tone: 'green', tag: 'isi19-ans' }],
      },
    ],
    altSolutions: [
      {
        title: 'Alt: 5-Second Invariant + Slope Shortcut',
        summary: 'Check $X + Y \\equiv 0 \\pmod 3$ and slope $Y/X \\in [1/2, 2]$ in your head.',
        steps: [
          {
            label: '1. Two Instant Necessary Conditions',
            math: [
              '\\text{Every move adds } 3 \\text{ to } X + Y \\implies 3 \\mid (X + Y) \\text{ fails for } Q=(100,100) \\; (200 \\not\\equiv 0)',
              '\\text{Every move has slope } \\in [\\tfrac{1}{2}, 2] \\implies Y \\le 2X \\text{ fails for } P=(30,63) \\; (63 > 60)',
            ],
            note: 'Both targets eliminated in under 5 seconds without solving a single equation!',
            isKeyManipulation: true,
          },
        ],
      },
    ],
    takeaway:
      'Nonnegative lattice-vector reachability ALWAYS splits into two independent tests: (1) a modular invariant ($\\det \\mid \\cdots$), and (2) geometric cone inequalities ($a, b \\ge 0$).',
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
    keyIdea:
      'Add $+1$ to every chosen element so $\\{-1, 0, 4\\} \\mapsto \\{0, 1, 5\\}$! Then $T = S + 20 = b + 5c \\in [0, 100]$, and subtracting from the ceiling $100$ gives $100 - T = 5a + 4b$, the $(4, 5)$ Frobenius coin problem with exactly $6$ gaps!',
    steps: [
      {
        label: '1. Shift Every Entry by +1',
        math: [
          'a(-1) + b(0) + c(4) = S \\quad (a + b + c = 20,\\; a,b,c \\ge 0)',
          'T = S + 20 = b + 5c \\qquad (b, c \\ge 0,\\; b + c \\le 20,\\; T \\in [0, 100])',
        ],
        note: 'Shifting $\\{-1, 0, 4\\} \\to \\{0, 1, 5\\}$ maps the range of $T$ cleanly into the $101$ integers $[0, 100]$.',
        isKeyManipulation: true,
        tag: 'isi19-shift',
        chips: [{ text: '$T = b + 5c \\in [0, 100]$', tone: 'blue', tag: 'isi19-shift' }],
      },
      {
        label: '2. Invert From Ceiling 100 → Frobenius (4, 5)',
        math: [
          '100 - T = 5(20 - c) - b = 5a + 4b \\quad (a, b \\ge 0,\\; a + b \\le 20)',
          'g(4, 5) = 4\\cdot 5 - 4 - 5 = 11, \\qquad \\#\\text{gaps} = \\frac{(4-1)(5-1)}{2} = 6',
          '\\text{Missing } u = 100 - T: \\quad \\{1, 2, 3, 6, 7, 11\\}',
        ],
        note: 'For any representable $u = 5a + 4b \\le 100$, pick the minimal $b \\in \\{0,1,2,3,4\\}$. Since $u + b = 5(a + b)$ is a multiple of $5$ satisfying $u + b \\le 100 + 4 = 104$, we MUST have $u + b \\le 100$, hence $a + b = (u + b)/5 \\le 20$! Thus ALL other values in $[0, 100]$ are achievable.',
        isKeyManipulation: true,
        tag: 'isi19-frob',
        chips: [{ text: 'Gaps of $4b+5a$: $\\{1,2,3,6,7,11\\}$', tone: 'gold', tag: 'isi19-frob' }],
      },
      {
        label: '3. Subtract the 6 Gaps from 101',
        math: ['\\#\\text{achievable sums} = 101 - 6 = 95 \\quad (\\text{Option C})'],
        note: 'Out of the $101$ integers from $0$ to $100$, the only unreachable sums correspond to the $6$ Frobenius gaps of $(4, 5)$, leaving exactly $101 - 6 = 95$ achievable sums. Option **(C)**.',
        tag: 'isi19-ans',
        chips: [{ text: '$101 - 6 = 95$ (Option C)', tone: 'green', tag: 'isi19-ans' }],
      },
    ],
    altSolutions: [
      {
        title: 'Alt: Direct 4c - a Ceiling Inversion',
        summary: 'Write $S = 4c - a$ with $a + c \\le 20$, so $80 - S = 4(20 - c) + a = 4b + 5a$!',
        steps: [
          {
            label: '1. One-Line Frobenius Reduction',
            math: [
              'S = 4c - a,\\quad b = 20 - a - c \\ge 0 \\implies 80 - S = 4(20 - c) + a = 4b + 5a',
              'S \\in [-20, 80] \\;(101 \\text{ values}) \\setminus \\{80 - u : u \\in \\{1,2,3,6,7,11\\}\\} \\implies 101 - 6 = 95',
            ],
            note: 'Even faster; directly reveals the $(4, 5)$ Frobenius coin problem in one algebraic identity!',
            isKeyManipulation: true,
          },
        ],
      },
    ],
    takeaway:
      'Bounded linear combinations of $3$ numbers $\\{u, v, w\\}$ ALWAYS invert from the top endpoint into a 2-coin Frobenius problem with exact gap count $\\frac{(p-1)(q-1)}{2}$! (Note: the ISI UGA 2019 Q23 sum has $20$ numbers, giving $101 - 6 = 95$.)',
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
    keyIdea:
      'Normalize $(x, y, z) = (hX, hY, hZ)$ with $\\gcd(X, Y, Z) = 1$, factor out $d = \\gcd(X, Y)$ so $Z(v - u) = d\\, uv$ with coprime factors, forcing $Z = uv$ and $d = v - u$!',
    steps: [
      {
        label: '1. Normalize by h = gcd(x, y, z)',
        math: [
          'x = hX,\\; y = hY,\\; z = hZ \\quad (\\gcd(X, Y, Z) = 1)',
          '\\frac{1}{X} - \\frac{1}{Y} = \\frac{1}{Z} \\iff Z(Y - X) = XY',
        ],
        note: 'We must show $h(y-x) = h^2(Y-X)$ and $hxyz = h^4 XYZ$ are squares, i.e., $(Y - X)$ and $XYZ$ are perfect squares.',
        tag: 'uk98-norm',
        chips: [{ text: '$Z(Y - X) = XY$', tone: 'blue', tag: 'uk98-norm' }],
      },
      {
        label: '2. Factor Out d = gcd(X, Y)',
        math: [
          'd = \\gcd(X, Y), \\quad X = du,\\; Y = dv \\quad (\\gcd(u, v) = 1)',
          'Z d(v - u) = d^2 uv \\iff Z(v - u) = d\\, uv',
          '\\gcd(d, Z) = 1 \\quad \\text{and} \\quad \\gcd(v - u,\\; uv) = 1',
        ],
        note: 'Since $d \\mid X$, $d \\mid Y$, and $\\gcd(X, Y, Z) = 1$, we have $\\gcd(d, Z) = 1$; also $\\gcd(u,v)=1 \\Rightarrow \\gcd(v-u, uv)=1$.',
        isKeyManipulation: true,
        tag: 'uk98-cop',
        chips: [{ text: '$\\gcd(d, Z) = 1$', tone: 'gold', tag: 'uk98-cop' }],
      },
      {
        label: '3. Exact Equality Forces Both Squares!',
        math: [
          'Z(v - u) = d\\, uv \\implies Z = uv \\;\\text{ and }\\; d = v - u',
          'h(y - x) = h^2 d(v - u) = (hd)^2, \\qquad hxyz = h^4 (du)(dv)(uv) = (h^2 d u v)^2 = (h z d)^2',
        ],
        note: 'Because $Z$ and $d$ are coprime while $v - u$ and $uv$ are coprime, Euclid\'s Lemma forces the cross-match $Z = uv$ and $d = v - u$, instantly collapsing both $h(y - x) = (hd)^2$ and $hxyz = (hzd)^2$ into exact squares!',
        isKeyManipulation: true,
        tag: 'uk98-sq',
        chips: [{ text: '$h(y-x)=(hd)^2,\\; hxyz=(hzd)^2$', tone: 'green', tag: 'uk98-sq' }],
      },
    ],
    altSolutions: [
      {
        title: "Alt: Simon's Factoring (y - x)(z - x) = x²",
        summary: 'Rewrite $\\frac{1}{y} + \\frac{1}{z} = \\frac{1}{x}$ as $(y - x)(z - x) = x^2$ and divide by $h^2$.',
        steps: [
          {
            label: '1. Coprime Square Split',
            math: [
              '\\frac{1}{y} + \\frac{1}{z} = \\frac{1}{x} \\iff (y - x)(z - x) = x^2',
              '\\text{Divide by } h^2: \\quad (Y - X)(Z - X) = X^2, \\qquad g = \\gcd(Y - X,\\; Z - X) \\implies g^2 \\mid X^2 \\implies g \\mid X, Y, Z \\implies g = 1',
              '\\implies Y - X = d^2,\\; Z - X = e^2,\\; X = de \\implies h(y - x) = (hd)^2,\\; hxyz = \\big(h^2 de(d+e)\\big)^2',
            ],
            note: 'With $g = \\gcd(Y-X, Z-X)$, $g^2 \\mid (Y-X)(Z-X) = X^2$ forces $g \\mid X$ (hence $g \\mid Y, Z$), giving $g \\mid \\gcd(X, Y, Z) = 1$; two coprime positive integers multiplying to $X^2$ must BOTH be perfect squares!',
            isKeyManipulation: true,
          },
        ],
      },
    ],
    takeaway:
      'Whenever $AB = CD$ with $\\gcd(A, C) = 1$ and $\\gcd(B, D) = 1$ (positive integers), you IMMEDIATELY get exact equality $A = D$ and $B = C$: zero primes needed!',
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
    keyIdea:
      'Eliminate the leading term directly via Lem 1.9: for (a) subtract $(n+1)(n!+1)$ to leave $n$, which divides $n!$ so is coprime to $n! + 1$; for (b) $5(12n+1) - 2(30n+2) = 1$!',
    steps: [
      {
        label: '1. Wipe Out (n+1)! to Expose n (a)',
        math: [
          '(n+1)! + 1 - (n+1)(n! + 1) = (n+1)! + 1 - (n+1)! - (n+1) = -n',
          '\\gcd(n! + 1,\\; (n+1)! + 1) = \\gcd(n! + 1,\\; n)',
        ],
        note: 'Multiplying $n! + 1$ by $(n + 1)$ matches the leading factorial $(n+1)!$ exactly, so subtracting via Lemma 1.9 leaves only the tiny remainder $-n$!',
        isKeyManipulation: true,
        tag: 'fac-a',
        chips: [{ text: '$\\gcd(n!+1,\\, n)$', tone: 'blue', tag: 'fac-a' }],
      },
      {
        label: '2. Collapse Remainder Using n | n! (a)',
        math: ['n \\mid n! \\implies \\gcd(n! + 1,\\; n) = \\gcd((n! + 1) - n!,\\; n) = \\gcd(1, n) = 1'],
        note: 'Because $n$ already divides $n!$ cleanly for every $n \\ge 1$, subtracting $n!$ collapses the remaining $\\gcd(n! + 1, n)$ straight down to $\\gcd(1, n) = 1$.',
        tag: 'fac-done',
        chips: [{ text: '$\\gcd(1, n) = 1$', tone: 'gold', tag: 'fac-done' }],
      },
      {
        label: '3. IMO 1959 P1: One-Line Bézout (b)',
        math: ['5(12n + 1) - 2(30n + 2) = (60n + 5) - (60n + 4) = 1', '\\therefore\\; \\gcd(12n + 1,\\; 30n + 2) = 1'],
        note: 'By Thm 1.8(a), exhibiting $5A - 2B = 1$ proves the fraction $\\frac{12n+1}{30n+2}$ is in lowest terms for EVERY integer $n$.',
        isKeyManipulation: true,
        tag: 'fac-b',
        chips: [{ text: '$5(12n+1) - 2(30n+2) = 1$', tone: 'green', tag: 'fac-b' }],
      },
    ],
    takeaway:
      'Whenever two factorial or linear expressions share a common backbone, subtract an explicit multiple to kill the big term and watch the remainder drop to $1$ (or a factor of $n!$).',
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
    keyIdea:
      'Set $d_1 = \\gcd(m, n)$ and $d_2 = \\gcd(m+1, n+1)$: BOTH divide $m - n$, AND they are coprime ($\\gcd(d_1, d_2) = 1$) since $d_1 \\mid m$ and $d_2 \\mid m+1$; so $d_1 d_2 \\le m - n$, then hit AM–GM!',
    steps: [
      {
        label: '1. Show d₁ and d₂ Are Coprime Divisors of m - n',
        math: [
          'd_1 = \\gcd(m, n) \\mid (m - n), \\qquad d_2 = \\gcd(m+1, n+1) \\mid \\big((m+1)-(n+1)\\big) = m - n',
          '\\gcd(d_1, d_2) \\mid \\gcd(m, m+1) = 1 \\implies \\gcd(d_1, d_2) = 1',
        ],
        note: 'Why are $d_1$ and $d_2$ automatically coprime? Because $d_1$ divides $m$ and $d_2$ divides $m + 1$, so any common factor of $d_1$ and $d_2$ would have to divide the consecutive pair $(m, m + 1)$, which has $\\gcd = 1$!',
        isKeyManipulation: true,
        tag: 'stp-cop',
        chips: [{ text: '$\\gcd(d_1, d_2) = 1$', tone: 'blue', tag: 'stp-cop' }],
      },
      {
        label: '2. Product Divisibility Gives d₁ d₂ ≤ m - n',
        math: ['d_1 \\mid (m - n),\\; d_2 \\mid (m - n),\\; \\gcd(d_1, d_2) = 1 \\xrightarrow{\\text{Thm 1.8c}} d_1 d_2 \\mid (m - n) \\implies d_1 d_2 \\le m - n'],
        note: 'Since $d_1$ and $d_2$ are coprime divisors of the strictly positive integer $m - n$, their product $d_1 d_2$ also divides $m - n$, so the Size Bound (Thm 1.5f) immediately caps $d_1 d_2 \\le m - n$!',
        isKeyManipulation: true,
        tag: 'stp-prod',
        chips: [{ text: '$d_1 d_2 \\le m - n$', tone: 'gold', tag: 'stp-prod' }],
      },
      {
        label: '3. Finish with AM–GM',
        math: [
          '\\operatorname{lcm}(m, n) + \\operatorname{lcm}(m+1, n+1) = \\frac{mn}{d_1} + \\frac{(m+1)(n+1)}{d_2} > \\frac{mn}{d_1} + \\frac{mn}{d_2}',
          '\\stackrel{\\text{AM–GM}}{\\ge} 2\\sqrt{\\frac{m^2 n^2}{d_1 d_2}} = \\frac{2mn}{\\sqrt{d_1 d_2}} \\ge \\frac{2mn}{\\sqrt{m - n}}',
        ],
        note: 'Replacing $(m + 1)(n + 1)$ by the strictly smaller product $mn$ makes the inequality strict, and AM–GM turns the sum into $2mn/\\sqrt{d_1 d_2}$, where $d_1 d_2 \\le m - n$ finishes in one stroke.',
        tag: 'stp-amgm',
        chips: [{ text: '$> \\frac{2mn}{\\sqrt{d_1 d_2}} \\ge \\frac{2mn}{\\sqrt{m-n}}$', tone: 'green', tag: 'stp-amgm' }],
      },
    ],
    takeaway:
      'Whenever an Olympiad inequality sums $\\operatorname{lcm}$s of shifted pairs, rewrite via $ab / d_i$, prove the $d_i$ are pairwise coprime divisors of the fixed difference $m - n$, and bound $\\prod d_i \\le m - n$ before applying AM–GM!',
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
    keyIdea:
      'Every term after $s_i$ leaves remainder $+1$ modulo $s_i$, while every Fermat number satisfies Goldbach’s product identity $F_n = F_0 F_1 \\cdots F_{n-1} + 2$; pure Euclidean reduction collapses both GCDs to $1$ without ever mentioning primes!',
    steps: [
      {
        label: '1. Sylvester Recurrence: One-Line Euclidean Reduction',
        math: [
          's_1 = 2, \\quad s_2 = 3, \\quad s_3 = 7, \\quad s_4 = 43, \\quad s_{k+1} = s_1 s_2 \\cdots s_k + 1 = s_k^2 - s_k + 1',
          '1 \\le i \\le k \\implies \\gcd(s_{k+1}, s_i) = \\gcd(s_1\\cdots s_k + 1,\\; s_i) = \\gcd(1, s_i) = 1',
        ],
        note: 'Because $s_i \\mid s_1 \\cdots s_k$, subtracting the multiple leaves remainder $1$, locking $\\gcd(s_{k+1}, s_i) = 1$ for every $i < k + 1$.',
        isKeyManipulation: true,
        tag: 'syl-euclid',
        chips: [{ text: '$\\gcd(s_{k+1}, s_i) = \\gcd(1, s_i) = 1$', tone: 'blue', tag: 'syl-euclid' }],
      },
      {
        label: '2. Goldbach Product Identity for Fermat Numbers',
        math: [
          'F_0 F_1 \\cdots F_{n-1} = (2 - 1)(2 + 1)(2^2 + 1)\\cdots(2^{2^{n-1}} + 1) = 2^{2^n} - 1 = F_n - 2',
          '0 \\le i < n \\implies \\gcd(F_n, F_i) = \\gcd(F_0\\cdots F_{n-1} + 2,\\; F_i) = \\gcd(2, F_i) = 1',
        ],
        note: 'Multiplying by $(2 - 1) = 1$ triggers a cascading difference-of-squares telescope! Since every $F_i = 2^{2^i} + 1$ is ODD, $\\gcd(2, F_i) = 1$.',
        isKeyManipulation: true,
        tag: 'fermat-goldbach',
        chips: [{ text: '$F_n = F_0\\cdots F_{n-1} + 2$', tone: 'gold', tag: 'fermat-goldbach' }],
      },
      {
        label: '3. Transfer to Any Strong Divisibility Sequence',
        math: [
          '\\gcd(u_{s_i}, u_{s_j}) = u_{\\gcd(s_i, s_j)} = u_1 = 1 \\qquad (\\forall\\, i < j)',
        ],
        note: 'Feeding Sylvester’s pairwise coprime indices into $\\gcd(u_m, u_n) = u_{\\gcd(m,n)}$ (such as Mersenne $2^m - 1$ via Lem 1.17 or Fibonacci $F_m$ via Lem 1.18) builds an infinite pairwise coprime subsequence without assuming Euclid’s Theorem!',
        tag: 'sds-transfer',
        chips: [{ text: 'Coprime indices $\\implies$ coprime values', tone: 'green', tag: 'sds-transfer' }],
      },
    ],
    takeaway:
      'To build an infinite pairwise coprime sequence from scratch, force every new term to satisfy $a_{k+1} \\equiv 1$ (Sylvester) or $\\equiv 2$ with odd terms (Fermat) modulo all prior terms; then feed those indices into any strong divisibility sequence.',
    pitfall:
      'In Goldbach’s Fermat proof, never stop at $\\gcd(F_n, F_i) = \\gcd(2, F_i)$ without explicitly noting that every $F_i = 2^{2^i} + 1$ is ODD; for an even sequence with $+2$, the GCD would be $2$, not $1$!',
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
    keyIdea:
      'Strengthen the induction by including $0$! Build a set $T_{k}$ of $k$ nonnegative integers starting at $0$ where $(x - y)^2 \\mid xy$; to step from $T_k$ to $T_{k+1}$, shift EVERY element by a huge common multiple $L = \\prod_{i<j}(x_i - x_j)^2$ (or $\\operatorname{lcm}$) and adjoin $0$!',
    steps: [
      {
        label: '1. Strengthened Induction with 0 Included',
        math: [
          '\\text{Construct } T_k = \\{x_1, \\dots, x_k\\} \\subset \\mathbb{Z}_{\\ge 0} \\text{ with } (x_i - x_j)^2 \\mid x_i x_j \\; (i \\neq j)',
          '\\text{Base } k = 2: \\quad T_2 = \\{0, 1\\} \\quad ((1-0)^2 = 1 \\mid 0)',
        ],
        note: 'Why include $0$ in the induction? Because $(x - 0)^2 = x^2$ divides $x \\cdot 0 = 0$ automatically for EVERY $x$, giving us a free extra slot every time we shift the set upward and drop $0$ at the very end!',
        isKeyManipulation: true,
        tag: 'usa-base',
        chips: [{ text: 'Adjoin $0$: $(x-0)^2 \\mid 0$ free!', tone: 'blue', tag: 'usa-base' }],
      },
      {
        label: '2. Shift by L and Adjoin 0',
        math: [
          'L = \\prod_{1 \\le i < j \\le k} (x_i - x_j)^2 \\quad (\\text{or } \\operatorname{lcm}_{i<j} (x_i - x_j)^2)',
          'T_{k+1} = \\{0\\} \\cup \\{x_1 + L,\\; x_2 + L,\\; \\dots,\\; x_k + L\\}',
        ],
        note: 'All elements of $T_{k+1}$ are distinct nonnegative integers, and every shifted element $x_i + L$ is strictly positive!',
        isKeyManipulation: true,
        tag: 'usa-shift',
        chips: [{ text: '$T_{k+1} = \\{0\\} \\cup (T_k + L)$', tone: 'gold', tag: 'usa-shift' }],
      },
      {
        label: '3. Verify Divisibility for All Pairs & Drop 0',
        math: [
          '\\text{Pair } (0, x_i + L): \\quad (x_i + L)^2 \\mid 0 \\; \\checkmark',
          '\\text{Pair } (x_i + L, x_j + L): \\quad \\big((x_i+L)-(x_j+L)\\big)^2 = (x_i - x_j)^2',
          '(x_i + L)(x_j + L) = \\underbrace{x_i x_j}_{\\text{div by }(x_i-x_j)^2} + L(x_i + x_j + L) \\equiv 0 \\pmod{(x_i - x_j)^2}',
          '\\text{Finally take } S = T_{n+1} \\setminus \\{0\\} \\quad (|S| = n,\\; S \\subset \\mathbb{Z}_{>0})',
        ],
        note: 'Because $L$ is divisible by EVERY $(x_i - x_j)^2$, shifting preserves all old differences AND leaves $x_i x_j$ intact modulo $(x_i - x_j)^2$!',
        tag: 'usa-fin',
        chips: [{ text: '$S = T_{n+1} \\setminus \\{0\\}$', tone: 'green', tag: 'usa-fin' }],
      },
    ],
    takeaway:
      'The "Shift by $L$ and Adjoin $0$" trick is a go-to Olympiad move whenever a condition depends on differences $a - b$ and vanishes automatically when one variable is $0$!',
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
      'Prove that for any positive integers $m, n$, the partial harmonic sum $H = \\frac{1}{m} + \\frac{1}{m+1} + \\dots + \\frac{1}{m+n}$ is NEVER an integer.',
    keyIdea:
      'Find the UNIQUE integer in $[m, m + n]$ divisible by the highest power $2^k$; multiply $H$ by $2^{k-1} B$ (where $B$ is the $\\operatorname{lcm}$ of all odd parts) so EVERY term except one becomes an integer, leaving $\\text{integer} + \\frac{\\text{odd}}{2}$!',
    steps: [
      {
        label: '1. Inspect Interval [m, m+n] & Binary Powers',
        math: [
          'H = \\sum_{j=m}^{m+n} \\frac{1}{j} \\quad (n \\ge 1 \\implies |[m, m+n]| = n + 1 \\ge 2)',
          'k = \\max\\{v_2(j) : m \\le j \\le m + n\\} \\ge 1',
        ],
        note: 'Any interval $[m, m + n]$ of length $\\ge 2$ contains at least one even integer, so the maximum 2-adic valuation $k = \\max v_2(j)$ across the denominators is at least $1$.',
        tag: 'harm-int',
        chips: [{ text: '$k = \\max v_2(j) \\ge 1$', tone: 'blue', tag: 'harm-int' }],
      },
      {
        label: '2. Uniqueness of Maximal Power of 2',
        math: [
          '\\text{Suppose } j_1 < j_2 \\in [m, m+n] \\text{ both have } 2^k \\mid j_i:',
          'j_1 = 2^k a,\\; j_2 = 2^k b \\; (a < b \\text{ odd} \\implies b \\ge a + 2) \\implies 2^k(a + 1) \\in (j_1, j_2) \\text{ is divisible by } 2^{k+1}!',
        ],
        note: 'Because $a < b$ are both odd, $b \\ge a + 2$, so the EVEN multiple $2^k(a + 1)$ lies strictly inside $(j_1, j_2) \\subseteq [m, m+n]$ and is divisible by $2^{k+1}$, contradicting maximality of $k$!',
        isKeyManipulation: true,
        tag: 'harm-uniq',
        chips: [{ text: 'Unique $j^* = 2^k u \\in [m, m+n]$', tone: 'gold', tag: 'harm-uniq' }],
      },
      {
        label: '3. Multiply by 2^(k-1) B to Isolate the Pole',
        math: [
          'B = \\operatorname{lcm}\\{\\text{odd parts of } m, m+1, \\dots, m+n\\} \\quad (B \\text{ odd})',
          'M = 2^{k-1} B \\implies \\frac{M}{j} \\in \\mathbb{Z} \\quad \\forall\\, j \\neq j^*',
          '\\frac{M}{j^*} = \\frac{2^{k-1} B}{2^k u} = \\frac{B / u}{2} \\quad (\\text{where } B/u \\text{ is an ODD integer!})',
        ],
        note: 'Every denominator $j \\neq j^*$ has $v_2(j) \\le k - 1$ and odd part dividing $B$, so $M/j$ is an exact integer, whereas $M/j^*$ alone retains a surviving factor of $2$ in the denominator.',
        isKeyManipulation: true,
        tag: 'harm-iso',
        chips: [{ text: '$M\\cdot H = \\text{int} + \\frac{\\text{odd}}{2}$', tone: 'violet', tag: 'harm-iso' }],
      },
      {
        label: '4. Contradiction',
        math: ['\\text{If } H \\in \\mathbb{Z},\\text{ then } M H \\in \\mathbb{Z} \\implies \\frac{B/u}{2} \\in \\mathbb{Z},\\text{ impossible since } B/u \\text{ is odd!}'],
        note: 'An integer $MH$ can never equal an integer plus a half-integer $\\text{odd}/2$, so our assumption $H \\in \\mathbb{Z}$ collapses; proving no partial harmonic sum of length $\\ge 2$ is ever an integer.',
        tag: 'harm-done',
        chips: [{ text: '$H \\notin \\mathbb{Z}$', tone: 'green', tag: 'harm-done' }],
      },
    ],
    takeaway:
      'To prove a sum of unit fractions is non-integral, isolate the UNIQUE denominator maximizing $v_2(j)$ (or $v_p(j)$); multiplying by $p^{k-1} B$ clears every other fraction while leaving a single irreducible denominator $p$!',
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
    keyIdea:
      'Since $a \\equiv b \\pmod{a - b}$, EVERY one of the $n$ terms in $a^{n-1} + a^{n-2}b + \\dots + b^{n-1}$ is congruent to $b^{n-1} \\pmod{a - b}$, collapsing the whole sum to $n b^{n-1}$; then strip coprime $b^{n-1}$!',
    steps: [
      {
        label: '1. Expand the Cyclotomic Quotient',
        math: ['Q = \\frac{a^n - b^n}{a - b} = a^{n-1} + a^{n-2}b + \\dots + ab^{n-2} + b^{n-1}'],
        note: 'The geometric-series quotient $(a^n - b^n)/(a - b)$ unfolds into exactly $n$ terms $a^{n-1-j}b^j$, each of total degree $n - 1$, setting up a one-line collapse modulo $a - b$.',
        tag: 'cyc-exp',
        chips: [{ text: '$Q = \\sum_{j=0}^{n-1} a^{n-1-j} b^j$', tone: 'blue', tag: 'cyc-exp' }],
      },
      {
        label: '2. Collapse Modulo a - b',
        math: [
          'a = b + (a - b) \\implies a^{n-1-j} b^j \\equiv b^{n-1} \\pmod{a - b}',
          'Q \\equiv \\underbrace{b^{n-1} + b^{n-1} + \\dots + b^{n-1}}_{n \\text{ times}} = n b^{n-1} \\pmod{a - b}',
        ],
        note: 'Modulo $a - b$, the two letters $a$ and $b$ are indistinguishable ($a \\equiv b$), so all $n$ terms become identical copies of $b^{n-1}$, collapsing the entire sum to $n b^{n-1}$!',
        isKeyManipulation: true,
        tag: 'cyc-mod',
        chips: [{ text: '$Q \\equiv n b^{n-1} \\pmod{a-b}$', tone: 'gold', tag: 'cyc-mod' }],
      },
      {
        label: '3. Strip Coprime Factor b^(n-1)',
        math: [
          'n = 1: \\; Q = 1 \\implies \\gcd(1,\\; a - b) = 1 = \\gcd(n,\\; a - b)',
          'n \\ge 2: \\; \\gcd(a, b) = 1 \\implies \\gcd(a - b,\\; b) = 1 \\implies \\gcd(a - b,\\; b^{n-1}) = 1',
          '\\gcd(Q,\\; a - b) = \\gcd(n b^{n-1},\\; a - b) \\stackrel{\\text{Lem 1.16(d)}}{=} \\gcd(n,\\; a - b)',
        ],
        note: 'For $n = 1$, $Q = 1$ holds trivially (avoiding $0^0$ if $b = 0, a = \\pm 1$). For $n \\ge 2$, $\\gcd(a - b, b) = 1$ strips $b^{n-1}$ via Lem 1.16(d); notice this pure Chapter 1 identity is the exact algebraic seed of Lifting The Exponent (LTE) in Chapter 8!',
        isKeyManipulation: true,
        tag: 'cyc-ans',
        chips: [{ text: '$\\gcd\\!\\left(\\frac{a^n-b^n}{a-b},\\, a-b\\right) = \\gcd(n, a-b)$', tone: 'green', tag: 'cyc-ans' }],
      },
    ],
    altSolutions: [
      {
        title: 'Alt: Binomial Expansion with a = b + k',
        summary: 'Set $k = a - b$ and expand $((b+k)^n - b^n)/k$ directly.',
        steps: [
          {
            label: '1. Expand and Cancel k',
            math: [
              '\\frac{(b+k)^n - b^n}{k} = n b^{n-1} + \\binom{n}{2} b^{n-2} k + \\dots + k^{n-1} \\equiv n b^{n-1} \\pmod{k}',
              '\\gcd(Q, k) = \\gcd(nb^{n-1}, k) = \\gcd(n, k)',
            ],
            note: 'Every binomial term from $j \\ge 2$ carries a factor of $k$, leaving $nb^{n-1}$ immediately.',
            isKeyManipulation: true,
          },
        ],
      },
    ],
    takeaway:
      'Setting $a \\equiv b \\pmod{a-b}$ turns $\\frac{a^n-b^n}{a-b}$ into $nb^{n-1}$ modulo $a-b$; the direct gateway from Chapter 1 Euclid to Chapter 8 LTE!',
    relations: [
      { kind: 'requires', target: '1/lem-1.9' },
      { kind: 'requires', target: '1/lem-1.16' },
    ],
  },
];
