import type { ProofItemData } from './types';

/**
 * Chapter 5: Fermat's Little Theorem, Euler's, Wilson's & Binomial Congruences
 * Level 2 Problems (10 items: L2.1–L2.10, including 7 official ISI/CMI PYQs)
 * + Level 3 Olympiad Problems (5 items: L3.1–L3.5)
 */
export const CH05_PROBLEM_ITEMS: ProofItemData[] = [
  {
    id: 'l2.1',
    chapter: 5,
    badge: 'L2.1',
    title: 'CMI 2010, A5',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'CMI 2010, A5',
    isPyq: true,
    page: 197,
    statement: 'Find the remainder given by $3^{89} \\times 7^{86}$ when divided by $17$.',
    hint:
      'Apply Fermat’s Little Theorem modulo $17$ to reduce both exponents modulo $16$ first. Then evaluate the small leftover powers of $3$ and $7$ modulo $17$ using signed residues near $0$.',
    keyIdea:
      'Because $17$ is prime and divides neither $3$ nor $7$, Fermat’s Little Theorem immediately reduces both exponents $89$ and $86$ modulo $16$; from there, working with small signed residues keeps the arithmetic manageable by hand.',
    steps: [
      {
        label: '1. Reduce Both Exponents Modulo 16 via FLT',
        whyMove:
          'Verify that the prime $17$ divides neither $3$ nor $7$, then invoke Fermat’s Little Theorem first: dividing both exponents by $p - 1 = 16$ cuts $89$ and $86$ down to single-digit powers right away.',
        lines: [
          {
            math: '17 \\text{ prime},\\; 17 \\nmid 3,\\; 17 \\nmid 7 \\implies 3^{16} \\equiv 1 \\pmod{17} \\text{ and } 7^{16} \\equiv 1 \\pmod{17}',
            reason: 'Apply Fermat’s Little Theorem (Theorem 5.1(a)) modulo $17$ to both bases.',
          },
          {
            math: '89 = 5 \\cdot 16 + 9, \\qquad 86 = 5 \\cdot 16 + 6',
            reason: 'Divide both exponents by the period $16$ via Euclidean division.',
          },
          {
            math: '3^{89} \\times 7^{86} = (3^{16})^5 \\cdot 3^9 \\times (7^{16})^5 \\cdot 7^6 \\equiv 3^9 \\times 7^6 \\pmod{17}',
            reason: 'Discard the complete $16$-th power cycles to reduce the product to $3^9 \\cdot 7^6 \\pmod{17}$.',
            highlight: true,
          },
        ],
        math: [
          '3^{16} \\equiv 1 \\pmod{17}, \\qquad 7^{16} \\equiv 1 \\pmod{17}',
          '89 = 5 \\cdot 16 + 9,\\; 86 = 5 \\cdot 16 + 6 \\implies 3^{89} \\times 7^{86} \\equiv 3^9 \\times 7^6 \\pmod{17}',
        ],
        note: 'Because $17$ is prime and divides neither $3$ nor $7$, Theorem 5.1(a) reduces $3^{89} \\equiv 3^9$ and $7^{86} \\equiv 7^6 \\pmod{17}$ directly.',
        tag: 'flt',
        chips: [{ text: '$3^{89} \\cdot 7^{86} \\equiv 3^9 \\cdot 7^6$', tone: 'blue', tag: 'flt' }],
      },
      {
        label: '2. Evaluate 3⁹ and 7⁶ Using Signed Least Residues',
        whyMove:
          'Switch to signed least residues in $[-8, 8]$ during repeated squaring: rewriting $49 \\equiv -2$ and $16 \\equiv -1 \\pmod{17}$ keeps every intermediate value small enough for mental arithmetic.',
        lines: [
          {
            math: '3^2 = 9, \\qquad 3^4 = 81 = 5 \\cdot 17 - 4 \\equiv -4 \\pmod{17}',
            reason: 'Express $3^4 = 81$ relative to $5 \\cdot 17 = 85$ to get the small negative residue $-4$.',
          },
          {
            math: '3^8 \\equiv (-4)^2 = 16 \\equiv -1 \\pmod{17} \\implies 3^9 = 3^8 \\cdot 3 \\equiv -3 \\pmod{17}',
            reason: 'Square once more to land on $-1 \\pmod{17}$, then multiply by $3$.',
          },
          {
            math: '7^2 = 49 = 3 \\cdot 17 - 2 \\equiv -2 \\pmod{17} \\implies 7^6 = (7^2)^3 \\equiv (-2)^3 = -8 \\pmod{17}',
            reason: 'Cube $7^2 \\equiv -2 \\pmod{17}$ directly to evaluate $7^6 \\equiv -8 \\pmod{17}$.',
            highlight: true,
          },
        ],
        math: [
          '3^2 = 9, \\quad 3^4 = 81 \\equiv -4, \\quad 3^8 \\equiv (-4)^2 = 16 \\equiv -1 \\implies 3^9 \\equiv -3 \\pmod{17}',
          '7^2 = 49 = 3 \\cdot 17 - 2 \\equiv -2 \\implies 7^6 = (7^2)^3 \\equiv (-2)^3 = -8 \\pmod{17}',
        ],
        note: 'Using signed residues in $[-8, 8]$ turns $7^2 = 49$ into $-2 \\pmod{17}$ and $3^8$ into $-1 \\pmod{17}$, so both powers reduce to single-digit integers without multi-digit arithmetic.',
        isKeyManipulation: true,
        tag: 'signed',
        chips: [
          { text: '$3^9 \\equiv -3 \\pmod{17}$', tone: 'gold', tag: 'signed' },
          { text: '$7^6 \\equiv -8 \\pmod{17}$', tone: 'violet', tag: 'signed' },
        ],
      },
      {
        label: '3. Multiply the Two Reduced Residues',
        lines: [
          {
            math: '3^{89} \\times 7^{86} \\equiv (-3)(-8) = 24 = 17 + 7 \\equiv 7 \\pmod{17}',
            reason: 'Multiply the two reduced residues and reduce $24$ modulo $17$ to read off remainder $7$.',
            highlight: true,
          },
        ],
        math: ['3^{89} \\times 7^{86} \\equiv (-3)(-8) = 24 = 17 + 7 \\equiv 7 \\pmod{17}'],
        note: 'Multiplying the reduced residues $(-3)$ and $(-8)$ yields $24 = 17 + 7$, so the remainder upon division by $17$ is $7$.',
        tag: 'ans',
        chips: [{ text: 'Remainder $= 7$', tone: 'green', tag: 'ans' }],
      },
    ],
    takeaway:
      'After reducing exponents modulo $p - 1$, switching to signed least residues ($\\pm 1, \\pm 2, \\pm 4$) during repeated squaring keeps every intermediate value small.',
    pitfall:
      'Reducing the exponents $89$ and $86$ modulo $17$ rather than $p - 1 = 16$ (which maps them to $4$ and $1$ and gives $3^4 \\cdot 7 \\equiv 6 \\pmod{17}$ instead of $7$), or dropping a minus sign when taking odd powers of signed residues such as $(-2)^3 = -8$.',
    relations: [
      { kind: 'requires', target: '5/thm-5.1' },
    ],
  },
  {
    id: 'l2.2',
    chapter: 5,
    badge: 'L2.2',
    title: 'CMI 2016, A3',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'CMI 2016, A3',
    isPyq: true,
    priority: 'essential',
    page: 198,
    statement:
      'Let $\\varphi(n)$ denote the number of positive integers less than $n$ that are relatively prime to $n$. In other words, $\\varphi(n)$ counts all $m$ such that $\\gcd(m, n) = 1$. The number $n = 110179$ is a product of two primes $p$ and $q$. We also know that $\\varphi(n) = 109480$. Find the values of $p$ and $q$.',
    hint:
      'Rule out $p = q$ first (check whether $n$ is a square), then expand $\\varphi(pq) = (p - 1)(q - 1) = pq - (p + q) + 1$. Use $n - \\varphi(n) + 1$ to find $p + q$ and solve the resulting quadratic for $p$ and $q$.',
    keyIdea:
      'When given both $n = pq$ and $\\varphi(n)$, the standard entry point is the identity $\\varphi(pq) = (p - 1)(q - 1) = pq - (p + q) + 1$ (after checking $p \\ne q$): subtracting $\\varphi(n)$ from $n$ immediately yields $p + q$, reducing the problem to a quadratic.',
    steps: [
      {
        label: '1. Rule Out p = q and Extract p + q from φ(pq)',
        whyMove:
          'Rule out the equal-prime case $p = q$ before invoking $\\varphi(pq) = (p - 1)(q - 1)$: once distinctness is verified, subtracting $\\varphi(n)$ from $n$ extracts $p + q$ cleanly without trial-factoring $110179$.',
        lines: [
          {
            math: 'p = q \\implies \\varphi(p^2) = p^2 - p \\implies p = n - \\varphi(n) = 110179 - 109480 = 699 = 3 \\cdot 233',
            reason: 'Test $p = q$ via Lem 5.7; since $699$ is composite, $p$ and $q$ must be distinct primes.',
          },
          {
            math: 'p \\ne q \\implies \\varphi(n) = (p - 1)(q - 1) = pq - (p + q) + 1 = n - (p + q) + 1',
            reason: 'Expand $\\varphi(pq)$ using multiplicativity (Thm 5.8) for distinct primes $p, q$.',
          },
          {
            math: 'p + q = n - \\varphi(n) + 1 = 110179 - 109480 + 1 = 700',
            reason: 'Solve linearly for $p + q$, pairing it with the known product $pq = 110179$.',
            highlight: true,
          },
        ],
        math: [
          'p = q \\implies p = n - \\varphi(n) = 699 = 3 \\cdot 233 \\text{ (not prime)} \\implies p \\ne q',
          '\\varphi(n) = (p - 1)(q - 1) = n - (p + q) + 1 \\implies p + q = 110179 - 109480 + 1 = 700',
        ],
        note: 'Checking $p = q$ first gives $p = n - \\varphi(n) = 699 = 3 \\cdot 233$, which is composite, so $p$ and $q$ are distinct. Expanding $\\varphi(pq) = (p - 1)(q - 1) = pq - (p + q) + 1$ then gives $p + q = n - \\varphi(n) + 1 = 700$ directly without factoring $110179$.',
        isKeyManipulation: true,
        tag: 'sum',
        chips: [{ text: '$p + q = 700,\\; pq = 110179$', tone: 'blue', tag: 'sum' }],
      },
      {
        label: '2. Compute the Discriminant (p − q)²',
        whyMove:
          'Form $(p - q)^2 = (p + q)^2 - 4pq$ from the sum and product: taking one exact square root determines $|p - q|$ and recovers both primes linearly.',
        lines: [
          {
            math: '(p - q)^2 = (p + q)^2 - 4pq = 700^2 - 4(110179) = 490000 - 440716 = 49284',
            reason: 'Substitute $p + q = 700$ and $pq = 110179$ into the algebraic identity for $(p - q)^2$.',
          },
          {
            math: '220^2 = 48400, \\qquad (220 + 2)^2 = 48400 + 880 + 4 = 49284 \\implies |p - q| = 222',
            reason: 'Anchor near $220^2$ and expand $(220 + 2)^2$ to verify $\\sqrt{49284} = 222$ by hand.',
            highlight: true,
          },
        ],
        math: [
          '(p - q)^2 = (p + q)^2 - 4pq = 700^2 - 4(110179) = 490000 - 440716 = 49284',
          '220^2 = 48400, \\qquad (220 + 2)^2 = 48400 + 880 + 4 = 49284 \\implies |p - q| = 222',
        ],
        note: 'Expanding $(220 + 2)^2$ identifies the exact square root $\\sqrt{49284} = 222$ cleanly by hand.',
        tag: 'diff',
        chips: [{ text: '$|p - q| = 222$', tone: 'gold', tag: 'diff' }],
      },
      {
        label: '3. Solve for p, q and Confirm Primality',
        lines: [
          {
            math: 'p = \\frac{700 + 222}{2} = 461, \\qquad q = \\frac{700 - 222}{2} = 239',
            reason: 'Add and subtract $p + q = 700$ and $p - q = 222$ (assuming $p > q$).',
          },
          {
            math: '239 \\cdot 461 = 110179, \\qquad \\sqrt{461} < 22 \\implies 239, 461 \\text{ prime} \\implies \\{p, q\\} = \\{239, 461\\}',
            reason: 'Confirm the product and verify primality by trial division up to $19$ (Thm 2.4).',
            highlight: true,
          },
        ],
        math: ['p = \\frac{700 + 222}{2} = 461, \\qquad q = \\frac{700 - 222}{2} = 239, \\qquad 239 \\cdot 461 = 110179'],
        note: 'Trial division by primes up to $\\sqrt{461} < 22$ ($2, 3, 5, 7, 11, 13, 17, 19$) confirms both $239$ and $461$ are prime. Thus $\\{p, q\\} = \\{239, 461\\}$.',
        tag: 'ans',
        chips: [{ text: '$\\{p, q\\} = \\{239, 461\\}$', tone: 'green', tag: 'ans' }],
      },
    ],
    takeaway:
      'Knowing both $n = pq$ ($p \\ne q$) and $\\varphi(n) = (p - 1)(q - 1)$ recovers $p + q = n - \\varphi(n) + 1$, which determines $p$ and $q$ as the roots of $X^2 - (p + q)X + n = 0$ (always ruling out $p = q$ first).',
    pitfall:
      'Omitting the $+1$ when recovering $p + q = n - \\varphi(n) + 1$ from $(p - 1)(q - 1) = pq - (p + q) + 1$ (using $699$ instead of $700$ gives non-square discriminant $47885$), or writing $\\varphi(pq) = (p - 1)(q - 1)$ without first ruling out the equal-prime case $p = q$, where $\\varphi(p^2) = p^2 - p$.',
    relations: [
      { kind: 'requires', target: '2/thm-2.4' },
      { kind: 'requires', target: '5/thm-5.8' },
      { kind: 'motivates', target: '5/l3.2' },
    ],
  },
  {
    id: 'l2.3',
    chapter: 5,
    badge: 'L2.3',
    title: 'ISI UGA 2023, Q4',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGA 2023, Q4',
    isPyq: true,
    priority: 'essential',
    page: 199,
    statement:
      'The number of consecutive zeroes adjacent to the digit in the unit’s place of $401^{50}$ is: (A) $3$   (B) $4$   (C) $49$   (D) $50$.',
    hint:
      'Write $401 = 1 + 400$ and expand $(1 + 400)^{50}$ using the Binomial Theorem. Check the highest power of $10$ dividing each term $k \\ge 2$ (remembering factors of $5$ inside $\\binom{50}{2}$) to isolate the trailing digits.',
    keyIdea:
      'Asking for consecutive zeroes just before the units digit of $401^{50}$ is a congruence question modulo powers of $10$, and the base $401 = 1 + 400$ sits right next to $1$, so expanding $(1 + 400)^{50}$ by the Binomial Theorem truncates after two terms.',
    steps: [
      {
        label: '1. Expand (1 + 400)⁵⁰ via the Binomial Theorem',
        whyMove:
          'Split $401 = 1 + 400$ and apply the Binomial Theorem: because each successive power $400^k = 4^k \\cdot 10^{2k}$ gains two fresh factors of $10$, the expansion modulo $10^6$ collapses to its first few terms.',
        lines: [
          {
            math: '401^{50} = (1 + 400)^{50} = 1 + \\binom{50}{1}400 + \\binom{50}{2}400^2 + \\sum_{k=3}^{50} \\binom{50}{k}400^k',
            reason: 'Separate the low-order terms $k = 0, 1, 2$ from the tail $k \\ge 3$ to track trailing zeroes.',
            highlight: true,
          },
        ],
        math: ['401^{50} = (1 + 400)^{50} = 1 + \\binom{50}{1}400 + \\binom{50}{2}400^2 + \\sum_{k=3}^{50} \\binom{50}{k}400^k'],
        note: 'Writing $401 = 1 + 400$ makes each successive term in the binomial expansion pick up another factor of $400 = 4 \\cdot 10^2$, adding at least two trailing zeroes per step and making almost all terms vanish modulo $10^6$.',
        tag: 'binom',
        chips: [{ text: '$(1 + 400)^{50}$', tone: 'blue', tag: 'binom' }],
      },
      {
        label: '2. Track Trailing Zeroes of Every Term for k ≥ 1',
        whyMove:
          'Check the $k = 2$ term explicitly instead of looking only at $400^2 = 16 \\cdot 10^4$: the binomial coefficient $\\binom{50}{2} = 1225$ supplies an extra factor of $25$ that lifts the $k = 2$ term cleanly to a multiple of $10^6$.',
        lines: [
          {
            math: 'k = 1: \\quad \\binom{50}{1}\\cdot 400 = 50 \\cdot 400 = 20000',
            reason: 'The linear term puts a nonzero digit $2$ at the $10^4$ place.',
          },
          {
            math: 'k = 2: \\quad \\binom{50}{2}\\cdot 400^2 = 1225 \\cdot 160000 = 196{,}000{,}000 \\equiv 0 \\pmod{10^6}',
            reason: 'Because $25 \\mid 1225$ and $16 \\mid 160000$, their product supplies $400$ and clears $10^6$.',
          },
          {
            math: 'k \\ge 3: \\quad 400^k = 4^k \\cdot 10^{2k} \\equiv 0 \\pmod{10^6} \\qquad (2k \\ge 6)',
            reason: 'Every term with $k \\ge 3$ already carries at least $10^6$, so all terms $k \\ge 2$ vanish mod $10^5$.',
            highlight: true,
          },
        ],
        math: [
          'k = 1: \\quad \\binom{50}{1}\\cdot 400 = 50 \\cdot 400 = 20000',
          'k = 2: \\quad \\binom{50}{2}\\cdot 400^2 = 1225 \\cdot 160000 = 196{,}000{,}000 \\equiv 0 \\pmod{10^6}',
          'k \\ge 3: \\quad 400^k = 4^k \\cdot 10^{2k} \\equiv 0 \\pmod{10^6} \\quad (2k \\ge 6)',
        ],
        note: 'For $k = 2$, $\\binom{50}{2} = 1225$ supplies a factor of $25$ that combines with $4^2$ to make $196{,}000{,}000 \\equiv 0 \\pmod{10^6}$, and every $k \\ge 3$ already carries $10^{2k}$ with $2k \\ge 6$.',
        isKeyManipulation: true,
        tag: 'tail',
        chips: [{ text: 'All $k \\ge 2$ vanish mod $10^6$', tone: 'gold', tag: 'tail' }],
      },
      {
        label: '3. Read the Last Five Digits and Count Adjacent Zeroes',
        lines: [
          {
            math: '401^{50} \\equiv 1 + 20000 = 20001 \\pmod{10^5}',
            reason: 'Combine the surviving $k = 0$ and $k = 1$ terms modulo $10^5$ (Thm 4.2).',
          },
          {
            math: '\\text{Trailing digits } \\dots 2\\underline{000}1 \\implies 3 \\text{ consecutive zeroes adjacent to } 1 \\implies \\text{(A)}',
            reason: 'Count the zeroes immediately left of the units digit $1$ to obtain $3$, confirming option (A).',
            highlight: true,
          },
        ],
        math: ['401^{50} \\equiv 1 + 20000 = 20001 \\pmod{10^5}'],
        note: 'Reading left from the units digit $1$ in $\\dots 20001$, there are exactly $3$ consecutive zeroes adjacent to the units digit. The correct option is (A).',
        tag: 'ans',
        chips: [{ text: '$\\dots 20001 \\implies$ (A) $3$', tone: 'green', tag: 'ans' }],
      },
    ],
    takeaway:
      'For a base of the form $1 + c \\cdot 10^m$, expanding $(1 + c \\cdot 10^m)^N$ by the Binomial Theorem isolates the trailing digits in the first few terms, especially when binomial coefficients contribute extra factors of $2$ or $5$.',
    pitfall:
      'Do not confuse the $4$ trailing zeroes of $50 \\cdot 400 = 20000$ with Option (B): adding the constant term $1$ gives $\\dots 20001$, which has only $3$ zeroes adjacent to the units digit.\n\nAlso never skip checking factors of $5$ in the $k = 2$ term $\\binom{50}{2} 400^2$, since $400^2$ alone carries only $10^4$ and would alter the $10^4$ digit if $5$ did not divide $\\binom{50}{2}$.',
    relations: [
      { kind: 'requires', target: '4/thm-4.2' },
      { kind: 'motivates', target: '5/l2.8' },
    ],
  },
  {
    id: 'l2.4',
    chapter: 5,
    badge: 'L2.4',
    title: 'ISI UGA 2022, Q21',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI UGA 2022, Q21',
    isPyq: true,
    page: 199,
    statement:
      'Let $1, \\omega, \\omega^2$ be the cube roots of unity. Then the product $(1 - \\omega + \\omega^2)(1 - \\omega^2 + \\omega^{2^2})(1 - \\omega^{2^2} + \\omega^{2^3})\\cdots(1 - \\omega^{2^9} + \\omega^{2^{10}})$ equals: (A) $2^{10}$   (B) $3^{10}$   (C) $2^{10}\\omega$   (D) $3^{10}\\omega^2$.',
    hint:
      'Because $\\omega^3 = 1$, reduce each exponent $2^k$ modulo $3$ first to see that the factors alternate between two simple forms. Use $1 + \\omega + \\omega^2 = 0$ to collapse every trinomial into a single monomial.',
    keyIdea:
      'Since $\\omega^3 = 1$, every exponent $2^k$ only matters modulo $3$, where $2^k \\equiv (-1)^k \\pmod{3}$ alternates between $1$ and $2$. Using $1 + \\omega + \\omega^2 = 0$ then reduces every trinomial factor to a single monomial.',
    steps: [
      {
        label: '1. Reduce Exponents 2ᵏ Modulo 3',
        whyMove:
          'Reduce every exponent $2^k$ modulo $3$ first: because $\\omega^3 = 1$, each power $\\omega^{2^k}$ depends only on $2^k \\bmod 3$, collapsing ten distinct-looking factors into just two alternating types.',
        lines: [
          {
            math: '\\omega^3 = 1, \\quad \\omega \\ne 1 \\implies 1 + \\omega + \\omega^2 = \\frac{\\omega^3 - 1}{\\omega - 1} = 0',
            reason: 'Since $1, \\omega, \\omega^2$ are the three distinct cube roots of unity, $\\omega \\ne 1$, giving $1 + \\omega + \\omega^2 = 0$.',
          },
          {
            math: '2 \\equiv -1 \\pmod{3} \\implies 2^k \\equiv (-1)^k \\pmod{3}',
            reason: 'Evaluate $2^k \\bmod 3$ by parity of $k$: even $k$ gives $1 \\pmod{3}$ and odd $k$ gives $2 \\pmod{3}$.',
            highlight: true,
          },
        ],
        math: ['\\omega^3 = 1, \\quad 1 + \\omega + \\omega^2 = 0, \\qquad 2^k \\equiv (-1)^k \\pmod{3}'],
        note: 'Since $1, \\omega, \\omega^2$ are the three distinct cube roots of unity, $\\omega \\ne 1$, so $1 + \\omega + \\omega^2 = (\\omega^3 - 1)/(\\omega - 1) = 0$. For even $k$, $2^k \\equiv 1 \\pmod{3}$ and $2^{k+1} \\equiv 2 \\pmod{3}$; for odd $k$, they swap.',
        tag: 'mod3',
        chips: [{ text: '$2^k \\equiv (-1)^k \\pmod{3}$', tone: 'blue', tag: 'mod3' }],
      },
      {
        label: '2. Simplify Even-k and Odd-k Factors via 1 + ω + ω² = 0',
        whyMove:
          'Rewrite each trinomial using $1 + \\omega + \\omega^2 = 0$: replacing the two positive terms by the negative of the missing term collapses every factor into a single monomial $-2\\omega$ or $-2\\omega^2$.',
        lines: [
          {
            math: 'k \\in \\{0, 2, 4, 6, 8\\}: \\quad 1 - \\omega + \\omega^2 = (1 + \\omega + \\omega^2) - 2\\omega = -2\\omega',
            reason: 'All five even-index factors simplify identically to $-2\\omega$.',
          },
          {
            math: 'k \\in \\{1, 3, 5, 7, 9\\}: \\quad 1 - \\omega^2 + \\omega = (1 + \\omega + \\omega^2) - 2\\omega^2 = -2\\omega^2',
            reason: 'All five odd-index factors simplify identically to $-2\\omega^2$.',
            highlight: true,
          },
        ],
        math: [
          'k \\in \\{0, 2, 4, 6, 8\\}: \\quad 1 - \\omega + \\omega^2 = (1 + \\omega + \\omega^2) - 2\\omega = -2\\omega',
          'k \\in \\{1, 3, 5, 7, 9\\}: \\quad 1 - \\omega^2 + \\omega = (1 + \\omega + \\omega^2) - 2\\omega^2 = -2\\omega^2',
        ],
        note: 'There are $10$ factors in total: $5$ even-$k$ factors equal to $-2\\omega$ and $5$ odd-$k$ factors equal to $-2\\omega^2$.',
        isKeyManipulation: true,
        tag: 'factors',
        chips: [
          { text: 'Even $k \\to -2\\omega$', tone: 'gold', tag: 'factors' },
          { text: 'Odd $k \\to -2\\omega^2$', tone: 'violet', tag: 'factors' },
        ],
      },
      {
        label: '3. Pair the 5 Even and 5 Odd Factors Together',
        lines: [
          {
            math: '\\prod_{k=0}^{9} \\bigl(1 - \\omega^{2^k} + \\omega^{2^{k+1}}\\bigr) = (-2\\omega)^5(-2\\omega^2)^5 = \\bigl((-2\\omega)(-2\\omega^2)\\bigr)^5',
            reason: 'Pair each of the five even-index factors with one odd-index factor.',
          },
          {
            math: '\\bigl(4\\omega^3\\bigr)^5 = 4^5 = 2^{10} \\implies \\text{(A)}',
            reason: 'Substitute $\\omega^3 = 1$ to cancel the complex factors and evaluate $4^5 = 2^{10}$.',
            highlight: true,
          },
        ],
        math: ['\\prod_{k=0}^{9} \\bigl(1 - \\omega^{2^k} + \\omega^{2^{k+1}}\\bigr) = (-2\\omega)^5(-2\\omega^2)^5 = (4\\omega^3)^5 = 4^5 = 2^{10}'],
        note: 'Pairing each even-index factor $(-2\\omega)$ with an odd-index partner $(-2\\omega^2)$ gives $(-2\\omega)(-2\\omega^2) = 4\\omega^3 = 4$; five such pairs yield $4^5 = 2^{10}$, confirming option (A).',
        tag: 'ans',
        chips: [{ text: 'Product $= 2^{10}$ (A)', tone: 'green', tag: 'ans' }],
      },
    ],
    takeaway:
      'Powers of an $m$-th root of unity depend only on the exponent modulo $m$; here $2^k \\bmod 3$ alternates, and pairing the two resulting factor types turns $(-2\\omega)(-2\\omega^2)$ into the real constant $4$.',
    pitfall:
      'Miscounting the factors from $k = 0$ through $k = 9$ as $9$ rather than $10$, or forgetting that $1 - \\omega + \\omega^2$ equals $-2\\omega$ (not $+2\\omega$ or $0$): an odd-count or sign slip leaves an unwanted $\\omega$ or $-1$ factor in the final product.',
    relations: [
      { kind: 'requires', target: '4/thm-4.2' },
      { kind: 'requires', target: '5/thm-5.1' },
    ],
  },
  {
    id: 'l2.5',
    chapter: 5,
    badge: 'L2.5',
    title: 'ISI 2016 Sample UGA Q3 / 2015 Sample Q2',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI 2016 Sample UGA Q3 / 2015 Sample Q2',
    isPyq: true,
    priority: 'essential',
    page: 200,
    statement:
      'The last digit of $(2004)^5$ is: (A) $4$   (B) $8$   (C) $6$   (D) $2$.',
    hint:
      'Reduce the base $2004$ modulo $10$ first, then inspect $a^5$ modulo $2$ and modulo $5$ using Fermat’s Little Theorem (or compute the tiny cycle of powers of $4$ modulo $10$) without assuming $\\gcd(4, 10) = 1$.',
    keyIdea:
      'Finding the units digit means working modulo $10 = 2 \\cdot 5$. Reducing the base modulo $10$ first and checking the fifth power modulo $2$ and modulo $5$ via Fermat’s Little Theorem gives the answer without computing $4^5$.',
    steps: [
      {
        label: '1. Reduce the Base Modulo 10',
        whyMove:
          'Reduce the base $2004$ modulo $10$ before computing any power: only the units digit of the base affects the units digit of $(2004)^5$.',
        lines: [
          {
            math: '2004 = 200 \\cdot 10 + 4 \\equiv 4 \\pmod{10} \\implies 2004^5 \\equiv 4^5 \\pmod{10}',
            reason: 'Apply congruence preservation under powers (Thm 4.2) to discard all higher digits of $2004$.',
            highlight: true,
          },
        ],
        math: ['2004 \\equiv 4 \\pmod{10} \\implies 2004^5 \\equiv 4^5 \\pmod{10}'],
        note: 'Because $2004 = 200 \\cdot 10 + 4$, all higher decimal digits drop out modulo $10$, so only the units digit $4$ affects the last digit of $2004^5$.',
        tag: 'base',
        chips: [{ text: '$2004^5 \\equiv 4^5 \\pmod{10}$', tone: 'blue', tag: 'base' }],
      },
      {
        label: '2. Split Modulo 2 and Modulo 5 via FLT',
        whyMove:
          'Avoid invoking Euler’s Theorem modulo $10$ because $\\gcd(4, 10) = 2 > 1$: splitting modulo $2$ and modulo $5$ lets the unconditional form of Fermat’s Little Theorem give $a^5 \\equiv a$ at both primes with zero exponentiation.',
        lines: [
          {
            math: '4^5 \\equiv 0 \\equiv 4 \\pmod{2}',
            reason: 'Every positive power of an even integer remains even (Thm 5.1(b) at $p = 2$).',
          },
          {
            math: '4^5 \\equiv 4 \\pmod{5}',
            reason: 'Apply the unconditional form of Fermat’s Little Theorem (Thm 5.1(b)) at $p = 5$.',
            highlight: true,
          },
        ],
        math: ['4^5 \\equiv 0 \\pmod{2}, \\qquad 4^5 \\equiv 4 \\pmod{5} \\;\\text{ (Theorem 5.1(b))}'],
        note: 'In fact, $a^5 \\equiv a \\pmod{2}$ holds by parity and $a^5 \\equiv a \\pmod{5}$ holds by Theorem 5.1(b) for every integer $a$, so the fifth power of any integer ends in the same units digit as $a$.',
        isKeyManipulation: true,
        tag: 'crt',
        chips: [{ text: '$a^5 \\equiv a \\pmod{2 \\cdot 5}$', tone: 'gold', tag: 'crt' }],
      },
      {
        label: '3. Recombine Modulo 10',
        lines: [
          {
            math: 'x \\equiv 0 \\pmod{2} \\text{ and } x \\equiv 4 \\pmod{5} \\implies x \\equiv 4 \\pmod{10} \\implies \\text{(A)}',
            reason: 'By CRT (Thm 4.7), $4$ is the unique mod-$10$ residue matching both congruences (checking $4^5 = 1024$).',
            highlight: true,
          },
        ],
        math: ['x \\equiv 0 \\pmod{2},\\; x \\equiv 4 \\pmod{5} \\implies x \\equiv 4 \\pmod{10}'],
        note: 'The two congruences $x \\equiv 0 \\pmod{2}$ and $x \\equiv 4 \\pmod{5}$ determine $x \\equiv 4 \\pmod{10}$ uniquely (matching $4^5 = 1024$), giving option (A).',
        tag: 'ans',
        chips: [{ text: 'Last digit $= 4$ (A)', tone: 'green', tag: 'ans' }],
      },
    ],
    takeaway:
      'Since $a^5 \\equiv a \\pmod{2}$ and $a^5 \\equiv a \\pmod{5}$ for every integer $a$, CRT gives $a^5 \\equiv a \\pmod{10}$, so raising an integer to the fifth power always preserves its units digit.',
    pitfall:
      'Invoking Euler’s Theorem to claim $4^4 \\equiv 1 \\pmod{10}$ is invalid because $\\gcd(4, 10) = 2 > 1$: directly $4^4 = 256 \\equiv 6 \\not\\equiv 1 \\pmod{10}$.\n\nThat error happens to hide at exponent $5$ since $6 \\cdot 4 \\equiv 4 \\pmod{10}$, yet it predicts the wrong last digit $1$ instead of $6$ for $2004^4$.',
    relations: [
      { kind: 'requires', target: '4/thm-4.7' },
      { kind: 'requires', target: '5/thm-5.1' },
    ],
  },
  {
    id: 'l2.6',
    chapter: 5,
    badge: 'L2.6',
    title: 'ISI 2016 Sample UGA Q67 / 2015 Sample Q21',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI 2016 Sample UGA Q67 / 2015 Sample Q21',
    isPyq: true,
    page: 200,
    statement:
      'The digit in the unit’s place of the number $1! + 2! + 3! + \\cdots + 99!$ is: (A) $3$   (B) $0$   (C) $1$   (D) $7$.',
    hint:
      'Check the smallest $k$ for which $10$ divides $k!$. Once all terms from $k!$ onward end in $0$, only a tiny finite prefix contributes to the units digit.',
    keyIdea:
      'Whenever a problem asks for a long factorial sum modulo a small number $m$, check when $m$ first divides $k!$: here $10 \\mid k!$ for every $k \\ge 5$, so only the first four terms survive modulo $10$.',
    steps: [
      {
        label: '1. Eliminate Every Factorial Term k! for k ≥ 5 Modulo 10',
        whyMove:
          'Locate the truncation threshold where $10$ first divides $k!$: once $k \\ge 5$, every factorial contains both $2$ and $5$, eliminating $95$ of the $99$ terms modulo $10$ at once.',
        lines: [
          {
            math: 'k \\ge 5 \\implies 2 \\mid k! \\text{ and } 5 \\mid k! \\implies 10 \\mid k!',
            reason: 'Every factorial from $5!$ onward contains both $2$ and $5$ among its factors.',
          },
          {
            math: 'k! \\equiv 0 \\pmod{10} \\qquad (\\forall\\, k \\ge 5)',
            reason: 'All terms $5!, 6!, \\dots, 99!$ end in $0$ and contribute nothing to the units digit.',
            highlight: true,
          },
        ],
        math: ['k \\ge 5 \\implies 2 \\cdot 5 = 10 \\mid k! \\implies k! \\equiv 0 \\pmod{10}'],
        note: 'Once $k \\ge 5$, the product $k!$ contains both $2$ and $5$ and is therefore a multiple of $10$, so every term from $5!$ through $99!$ is congruent to $0 \\pmod{10}$.',
        isKeyManipulation: true,
        tag: 'trunc',
        chips: [{ text: '$k! \\equiv 0 \\pmod{10}$ ($k \\ge 5$)', tone: 'blue', tag: 'trunc' }],
      },
      {
        label: '2. Evaluate the Surviving 4-Term Prefix',
        lines: [
          {
            math: '1! = 1, \\qquad 2! = 2, \\qquad 3! = 6, \\qquad 4! = 24',
            reason: 'Evaluate the four surviving factorials below the truncation threshold $k = 5$.',
          },
          {
            math: '1! + 2! + 3! + \\cdots + 99! \\equiv 1 + 2 + 6 + 24 = 33 \\pmod{10}',
            reason: 'Drop the vanishing tail via congruence addition (Thm 4.2) and sum the four-term prefix.',
            highlight: true,
          },
        ],
        math: ['1! + 2! + 3! + \\cdots + 99! \\equiv 1! + 2! + 3! + 4! = 1 + 2 + 6 + 24 = 33 \\pmod{10}'],
        note: 'Because all $95$ terms from $5!$ to $99!$ vanish modulo $10$, the entire sum is congruent modulo $10$ to the four-term prefix $1 + 2 + 6 + 24 = 33$.',
        tag: 'prefix',
        chips: [{ text: '$1 + 2 + 6 + 24 = 33$', tone: 'gold', tag: 'prefix' }],
      },
      {
        label: '3. Extract the Units Digit',
        lines: [
          {
            math: '33 \\equiv 3 \\pmod{10} \\implies \\text{units digit is } 3 \\implies \\text{(A)}',
            reason: 'Reduce $33$ modulo $10$ to read off the units digit $3$, confirming option (A).',
            highlight: true,
          },
        ],
        math: ['33 \\equiv 3 \\pmod{10}'],
        note: 'Reading off the final digit of $33$ gives $3 \\pmod{10}$, so the units digit of the entire sum is $3$, confirming option (A).',
        tag: 'ans',
        chips: [{ text: 'Units digit $= 3$ (A)', tone: 'green', tag: 'ans' }],
      },
    ],
    takeaway:
      'Any factorial sum $\\sum_{k=1}^{N} k!$ evaluated modulo $m$ collapses immediately to the finite prefix $k < m$ (or even smaller if $m$ is composite, e.g., $k \\le 4$ for $m = 10$).',
    pitfall:
      'Do not accidentally include $0! = 1$ when the sum starts at $1!$, which shifts $33$ to $34$ and changes the units digit from $3$ to $4$.\n\nAlso watch the truncation threshold of $k! \\bmod m$: for $m = 10$, $k!$ vanishes starting at $k = 5$ rather than $k = 10$, whereas for $m = 9$ it starts at $k = 6$ because $3^2 \\nmid 5!$.',
    relations: [
      { kind: 'requires', target: '4/thm-4.2' },
      { kind: 'motivates', target: '5/l2.7' },
    ],
  },
  {
    id: 'l2.7',
    chapter: 5,
    badge: 'L2.7',
    title: 'ISI 2016 Sample UGA Q81',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    source: 'ISI 2016 Sample UGA Q81',
    isPyq: true,
    priority: 'essential',
    page: 201,
    statement:
      'The last digit of $9! + 3^{9966}$ is: (A) $3$   (B) $9$   (C) $7$   (D) $1$.',
    hint:
      'Handle $9!$ and $3^{9966}$ separately modulo $10$: check whether $10 \\mid 9!$, and since $\\gcd(3, 10) = 1$, reduce the exponent $9966$ modulo $\\varphi(10) = 4$ using the last two digits of $9966$.',
    keyIdea:
      'To find the units digit of $9! + 3^{9966}$, handle the two pieces separately modulo $10$: $9!$ is divisible by $10$, and $\\gcd(3, 10) = 1$ lets Euler’s Theorem reduce the exponent $9966$ modulo $\\varphi(10) = 4$.',
    steps: [
      {
        label: '1. Eliminate 9! Modulo 10',
        whyMove:
          'Split the sum modulo $10$ into its factorial and exponential pieces first: because $9 \\ge 5$, $9!$ drops out right away, leaving only $3^{9966} \\bmod 10$.',
        lines: [
          {
            math: '9! = 1 \\cdot 2 \\cdots 5 \\cdots 9 \\implies 2 \\cdot 5 = 10 \\mid 9! \\implies 9! \\equiv 0 \\pmod{10}',
            reason: 'Containing both $2$ and $5$, $9!$ is a multiple of $10$ and contributes $0$ to the units digit.',
            highlight: true,
          },
        ],
        math: ['2 \\cdot 5 = 10 \\mid 9! \\implies 9! \\equiv 0 \\pmod{10}'],
        note: 'Because $9! = 1 \\cdot 2 \\cdots 5 \\cdots 9$ contains both $2$ and $5$, it is a multiple of $10$ and contributes zero to the units digit.',
        tag: 'fact',
        chips: [{ text: '$9! \\equiv 0 \\pmod{10}$', tone: 'blue', tag: 'fact' }],
      },
      {
        label: '2. Apply Euler’s Theorem to 3⁹⁹⁶⁶ Modulo 10',
        whyMove:
          'Verify $\\gcd(3, 10) = 1$ so Euler’s Theorem gives period $\\varphi(10) = 4$: then the last-two-digits divisibility rule for $4$ collapses the four-digit exponent $9966$ to $2$.',
        lines: [
          {
            math: '\\gcd(3, 10) = 1, \\qquad \\varphi(10) = \\varphi(2)\\varphi(5) = 4 \\implies 3^4 \\equiv 1 \\pmod{10}',
            reason: 'Check coprimality and compute $\\varphi(10) = 4$ (Thm 5.8) so Euler’s Theorem (Thm 5.10) applies.',
          },
          {
            math: '9966 = 2491 \\cdot 4 + 2 \\quad (66 = 16 \\cdot 4 + 2) \\implies 9966 \\equiv 2 \\pmod{4}',
            reason: 'Use the last two digits $66$ of $9966$ to find its remainder modulo $4$.',
          },
          {
            math: '3^{9966} = (3^4)^{2491} \\cdot 3^2 \\equiv 1^{2491} \\cdot 9 = 9 \\pmod{10}',
            reason: 'Drop the $2491$ complete $4$-cycles to reduce $3^{9966}$ to $3^2 = 9 \\pmod{10}$.',
            highlight: true,
          },
        ],
        math: [
          '\\gcd(3, 10) = 1, \\quad \\varphi(10) = \\varphi(2)\\varphi(5) = 4 \\implies 3^4 \\equiv 1 \\pmod{10}',
          '9966 = 2491 \\cdot 4 + 2 \\implies 3^{9966} = (3^4)^{2491} \\cdot 3^2 \\equiv 1^{2491} \\cdot 9 = 9 \\pmod{10}',
        ],
        note: 'Since $\\varphi(10) = 4$ gives $3^4 = 81 \\equiv 1 \\pmod{10}$, we only need the exponent $9966$ modulo $4$; checking its last two digits $66 = 16 \\cdot 4 + 2$ yields $3^{9966} \\equiv 3^2 = 9 \\pmod{10}$.',
        isKeyManipulation: true,
        tag: 'euler',
        chips: [{ text: '$3^{9966} \\equiv 3^2 = 9 \\pmod{10}$', tone: 'gold', tag: 'euler' }],
      },
      {
        label: '3. Combine Both Terms',
        lines: [
          {
            math: '9! + 3^{9966} \\equiv 0 + 9 = 9 \\pmod{10} \\implies \\text{(B)}',
            reason: 'Add the two mod-$10$ residues to confirm that the last digit is $9$, option (B).',
            highlight: true,
          },
        ],
        math: ['9! + 3^{9966} \\equiv 0 + 9 = 9 \\pmod{10}'],
        note: 'Adding the two units-digit residues gives $9! + 3^{9966} \\equiv 0 + 9 = 9 \\pmod{10}$, so the final digit of $9! + 3^{9966}$ is $9$, confirming option (B).',
        tag: 'ans',
        chips: [{ text: 'Last digit $= 9$ (B)', tone: 'green', tag: 'ans' }],
      },
    ],
    takeaway:
      'Since $10 \\mid n!$ for $n \\ge 5$, factorials $\\ge 5!$ contribute zero to the units digit, leaving a pure Euler mod-$4$ exponent reduction on $3^{9966}$.',
    pitfall:
      'Reducing an exponent modulo $10$ instead of $\\varphi(10) = 4$ breaks whenever the tens digit is odd, as in $3^{10} \\equiv 3^2 = 9 \\not\\equiv 3^0 \\pmod{10}$.\n\nUse the last two digits $66$ of $9966$ to find its remainder modulo $4$, not merely the units digit $6$, because $16 \\equiv 0 \\pmod{4}$ whereas $6 \\equiv 2 \\pmod{4}$.',
    relations: [
      { kind: 'requires', target: '5/thm-5.10' },
    ],
  },
  {
    id: 'l2.8',
    chapter: 5,
    badge: 'L2.8',
    title: 'Automatic Prime-Square Lifting from aᵖ ≡ bᵖ (mod p)',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    priority: 'essential',
    page: 201,
    statement:
      'Let $p$ be a prime and let $a, b \\in \\mathbb{Z}$. Prove that if $a^p \\equiv b^p \\pmod{p}$, then $a^p \\equiv b^p \\pmod{p^2}$.',
    hint:
      'Start by reducing $a^p \\equiv b^p \\pmod{p}$ via Theorem 5.1 to deduce $a \\equiv b \\pmod{p}$. Set $a = b + kp$ and expand $(b + kp)^p$ by the Binomial Theorem modulo $p^2$.',
    keyIdea:
      'To upgrade a congruence from modulo $p$ to modulo $p^2$, first strip the exponent $p$ modulo $p$ via Fermat’s Little Theorem to get $a \\equiv b \\pmod{p}$. Writing $a = b + kp$ and expanding $(b + kp)^p$ then produces the extra factor of $p$ automatically.',
    steps: [
      {
        label: '1. Pull the Congruence Down to a ≡ b (mod p) via FLT',
        whyMove:
          'Strip the exponent $p$ modulo $p$ via Fermat’s Little Theorem first: before we can lift from $\\bmod p$ to $\\bmod p^2$, we need the explicit linear bridge $a = b + kp$ between the two bases.',
        lines: [
          {
            math: 'a^p \\equiv a \\pmod{p} \\quad \\text{and} \\quad b^p \\equiv b \\pmod{p}',
            reason: 'Apply the unconditional form of Fermat’s Little Theorem (Theorem 5.1(b)) to both $a$ and $b$ (valid for all integers $a, b$).',
          },
          {
            math: 'a \\equiv a^p \\equiv b^p \\equiv b \\pmod{p} \\implies a = b + kp \\quad (k \\in \\mathbb{Z})',
            reason: 'Chain the congruences with the hypothesis and write $p \\mid (a - b)$ as $a = b + kp$.',
            highlight: true,
          },
        ],
        math: ['a \\equiv a^p \\equiv b^p \\equiv b \\pmod{p} \\implies a = b + kp \\quad (k \\in \\mathbb{Z})'],
        note: 'By Theorem 5.1(b), $a^p \\equiv a \\pmod{p}$ and $b^p \\equiv b \\pmod{p}$ unconditionally for all integers $a, b$.',
        tag: 'pull',
        chips: [{ text: '$a = b + kp$', tone: 'blue', tag: 'pull' }],
      },
      {
        label: '2. Expand aᵖ = (b + kp)ᵖ by the Binomial Theorem',
        whyMove:
          'Substitute $a = b + kp$ into $a^p$ and expand by the Binomial Theorem: separating $j = 0$ and $j = 1$ exposes how $\\binom{p}{1} = p$ supplies the extra factor of $p$ needed to reach modulo $p^2$.',
        lines: [
          {
            math: 'a^p = (b + kp)^p = \\sum_{j=0}^{p} \\binom{p}{j} b^{p-j}(kp)^j',
            reason: 'Expand $(b + kp)^p$ using the Binomial Theorem.',
          },
          {
            math: 'a^p = b^p + \\binom{p}{1} b^{p-1}(kp) + \\sum_{j=2}^{p} \\binom{p}{j} b^{p-j}(kp)^j',
            reason: 'Isolate the main term $b^p$ and the $j = 1$ cross term from the higher-order tail $j \\ge 2$.',
            highlight: true,
          },
        ],
        math: ['a^p = (b + kp)^p = b^p + \\binom{p}{1} b^{p-1}(kp) + \\sum_{j=2}^{p} \\binom{p}{j} b^{p-j}(kp)^j'],
        note: 'Separating the $j = 0$ and $j = 1$ terms shows why $p^2$ divides the difference: the $j = 1$ term has $\\binom{p}{1} = p$ multiplied by $kp$, giving $p^2$, and every term with $j \\ge 2$ already contains $(kp)^j$, which is divisible by $p^2$.',
        isKeyManipulation: true,
        tag: 'expand',
        chips: [{ text: 'Binomial lift $(b + kp)^p$', tone: 'gold', tag: 'expand' }],
      },
      {
        label: '3. Verify Every Tail Term Is Divisible by p²',
        lines: [
          {
            math: 'j = 1: \\quad \\binom{p}{1} b^{p-1}(kp) = p \\cdot b^{p-1} \\cdot kp = k b^{p-1} p^2 \\equiv 0 \\pmod{p^2}',
            reason: 'The binomial coefficient $\\binom{p}{1} = p$ (the $j = 1$ case of Lem 5.11(1)) multiplies $kp$ to produce $p^2$.',
          },
          {
            math: 'j \\ge 2: \\quad (kp)^j = k^j p^j \\equiv 0 \\pmod{p^2}',
            reason: 'Every term in the tail carries $p^j$ with $j \\ge 2$, hence is divisible by $p^2$.',
          },
          {
            math: 'a^p - b^p \\equiv 0 \\pmod{p^2} \\implies a^p \\equiv b^p \\pmod{p^2}',
            reason: 'Since every term after $b^p$ vanishes modulo $p^2$, the congruence lifts to $\\bmod p^2$.',
            highlight: true,
          },
        ],
        math: [
          'j = 1: \\quad \\binom{p}{1} b^{p-1}(kp) = k b^{p-1} p^2 \\equiv 0 \\pmod{p^2}',
          'j \\ge 2: \\quad (kp)^j = k^j p^j \\equiv 0 \\pmod{p^2} \\implies a^p \\equiv b^p \\pmod{p^2}',
        ],
        note: 'Every term after $b^p$ carries at least two factors of $p$, upgrading $a \\equiv b \\pmod{p}$ automatically to $a^p \\equiv b^p \\pmod{p^2}$.',
        tag: 'modp2',
        chips: [{ text: '$a^p \\equiv b^p \\pmod{p^2}$', tone: 'green', tag: 'modp2' }],
      },
    ],
    takeaway:
      'Writing $a = b + kp$ and expanding $(b + kp)^p$ upgrades any prime congruence $a \\equiv b \\pmod{p}$ automatically to $a^p \\equiv b^p \\pmod{p^2}$ (a key prototype for Lifting the Exponent in Chapter 8).',
    pitfall:
      'Do not assume this lift holds for composite moduli $m$. For $m = 8$, $3^8 \\equiv 1^8 \\pmod{8}$ fails to lift modulo $64$, since $3^8 = 6561 \\equiv 33 \\not\\equiv 1 \\pmod{64}$ and $a^m \\equiv b^m \\pmod{m}$ no longer forces $a \\equiv b \\pmod{m}$.\n\nEven for prime $p$, the congruence does not automatically reach $\\pmod{p^3}$: at $p = 3$, $4^3 \\equiv 1^3 \\pmod{3}$ lifts to $64 \\equiv 1 \\pmod{9}$ yet fails modulo $27$.',
    relations: [
      { kind: 'requires', target: '5/lem-5.11' },
      { kind: 'requires', target: '5/thm-5.1' },
    ],
  },
  {
    id: 'l2.9',
    chapter: 5,
    badge: 'L2.9',
    title: 'Prime Divisors of Fermat Numbers',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    priority: 'essential',
    page: 202,
    statement:
      'Prove that every prime divisor $p$ of the Fermat number $F_n = 2^{2^n} + 1$ ($n \\ge 1$) satisfies $p \\equiv 1 \\pmod{2^{n+1}}$.',
    hint:
      'Rewrite $p \\mid (2^{2^n} + 1)$ as $2^{2^n} \\equiv -1 \\pmod{p}$ and square both sides to get $2^{2^{n+1}} \\equiv 1 \\pmod{p}$. Compare $2^{n+1}$ against $p - 1$ using $d = \\gcd(2^{n+1}, p - 1)$ and rule out $d \\mid 2^n$.',
    keyIdea:
      'Seeing $p \\mid (2^{2^n} + 1)$ gives $2^{2^n} \\equiv -1 \\pmod{p}$, which squaring turns into $2^{2^{n+1}} \\equiv 1 \\pmod{p}$. Comparing this exponent $2^{n+1}$ against Fermat’s exponent $p - 1$ via $d = \\gcd(2^{n+1}, p - 1)$ forces $2^{n+1} \\mid (p - 1)$.',
    steps: [
      {
        label: '1. Square the Fermat-Number Congruence Alongside FLT',
        whyMove:
          'Square $2^{2^n} \\equiv -1 \\pmod{p}$ to reach $2^{2^{n+1}} \\equiv 1 \\pmod{p}$ alongside Fermat’s Little Theorem: having two exponents ($2^{n+1}$ and $p - 1$) that both send $2$ to $1 \\pmod{p}$ sets up a Bézout intersection.',
        lines: [
          {
            math: 'F_n = 2^{2^n} + 1 \\text{ is odd} \\implies p \\ge 3, \\qquad 2^{2^n} \\equiv -1 \\pmod{p}',
            reason: 'Because $F_n$ is odd, any prime factor $p$ is odd, ensuring $-1 \\not\\equiv 1 \\pmod{p}$.',
          },
          {
            math: '2^{2^{n+1}} = \\bigl(2^{2^n}\\bigr)^2 \\equiv (-1)^2 = 1 \\pmod{p}, \\qquad 2^{p-1} \\equiv 1 \\pmod{p}',
            reason: 'Square the congruence and pair it with Fermat’s Little Theorem (Theorem 5.1(a), since $p \\ge 3$).',
            highlight: true,
          },
        ],
        math: ['p \\mid (2^{2^n} + 1) \\implies p \\ge 3,\\; 2^{2^n} \\equiv -1 \\pmod{p} \\implies 2^{2^{n+1}} \\equiv 1 \\pmod{p}, \\quad 2^{p-1} \\equiv 1 \\pmod{p}'],
        note: 'Since $F_n$ is odd, every prime divisor $p$ is odd, so $1 \\not\\equiv -1 \\pmod{p}$ and Theorem 5.1(a) gives $2^{p-1} \\equiv 1 \\pmod{p}$.',
        tag: 'lift',
        chips: [
          { text: '$2^{2^n} \\equiv -1 \\pmod{p}$', tone: 'blue', tag: 'lift' },
          { text: '$2^{2^{n+1}} \\equiv 1 \\pmod{p}$', tone: 'gold', tag: 'lift' },
        ],
      },
      {
        label: '2. Intersect Exponents via Bézout on d = gcd(2ⁿ⁺¹, p − 1)',
        whyMove:
          'Write $d = \\gcd(2^{n+1}, p - 1)$ as $2^{n+1}x - (p - 1)y$ with positive integers $x, y$: positive multipliers avoid negative exponents modulo $p$ and compress both congruences into $2^d \\equiv 1 \\pmod{p}$.',
        lines: [
          {
            math: 'd := \\gcd(2^{n+1}, p - 1) = 2^{n+1}x - (p - 1)y \\qquad (x, y \\in \\mathbb{Z}_{>0})',
            reason: 'Shift a Bézout pair (Theorem 1.7) so both $x$ and $y$ are positive integers.',
          },
          {
            math: '2^d \\cdot (2^{p-1})^y = 2^{d + (p - 1)y} = 2^{2^{n+1}x} = \\bigl(2^{2^{n+1}}\\bigr)^x',
            reason: 'Rewrite $2^{n+1}x = d + (p - 1)y$ as an identity of positive powers of $2$.',
          },
          {
            math: '2^d \\cdot 1^y \\equiv 1^x = 1 \\pmod{p} \\implies 2^d \\equiv 1 \\pmod{p}',
            reason: 'Substitute $2^{p-1} \\equiv 1$ and $2^{2^{n+1}} \\equiv 1 \\pmod{p}$ to isolate $2^d \\equiv 1 \\pmod{p}$.',
            highlight: true,
          },
        ],
        math: [
          'd = \\gcd(2^{n+1}, p - 1) = 2^{n+1}x - (p - 1)y \\quad (x, y \\in \\mathbb{Z}_{>0})',
          '2^d \\cdot (2^{p-1})^y = (2^{2^{n+1}})^x \\equiv 1 \\pmod{p} \\implies 2^d \\equiv 1 \\pmod{p}',
        ],
        note: 'Shift Bézout’s Identity (Theorem 1.7) to positive $x, y$; since $2^{p-1} \\equiv 1 \\pmod{p}$, we obtain $2^d \\equiv 1 \\pmod{p}$.',
        isKeyManipulation: true,
        tag: 'bezout',
        chips: [{ text: '$2^d \\equiv 1 \\pmod{p}$', tone: 'violet', tag: 'bezout' }],
      },
      {
        label: '3. Rule Out Smaller Powers of 2 to Force 2ⁿ⁺¹ | (p − 1)',
        whyMove:
          'Since $d \\mid 2^{n+1}$, $d$ must itself be a power of $2$: raising $2^{2^m} \\equiv 1 \\pmod{p}$ to $2^{n-m}$ for any $m \\le n$ contradicts $2^{2^n} \\equiv -1 \\pmod{p}$, forcing $d = 2^{n+1}$.',
        lines: [
          {
            math: 'd \\mid 2^{n+1} \\implies d = 2^m \\qquad (0 \\le m \\le n + 1)',
            reason: 'Every positive divisor of $2^{n+1}$ is a power $2^m$ with $0 \\le m \\le n + 1$.',
          },
          {
            math: 'm \\le n \\implies 2^{2^n} = \\bigl(2^{2^m}\\bigr)^{2^{n-m}} \\equiv 1^{2^{n-m}} = 1 \\pmod{p} \\quad (\\text{contradicts } 2^{2^n} \\equiv -1 \\pmod{p})',
            reason: 'Because $p \\ge 3$, $1 \\not\\equiv -1 \\pmod{p}$, ruling out every exponent $m \\le n$.',
          },
          {
            math: 'm = n + 1 \\implies 2^{n+1} = d \\mid (p - 1) \\implies p \\equiv 1 \\pmod{2^{n+1}}',
            reason: 'Only $d = 2^{n+1}$ survives, forcing $2^{n+1} \\mid (p - 1)$.',
            highlight: true,
          },
        ],
        math: [
          'd \\mid 2^{n+1} \\implies d = 2^m \\; (0 \\le m \\le n + 1)',
          'm \\le n \\implies 2^{2^n} = (2^{2^m})^{2^{n-m}} \\equiv 1 \\pmod{p} \\; (\\text{contra.}) \\implies m = n + 1 \\implies p \\equiv 1 \\pmod{2^{n+1}}',
        ],
        note: 'Because $m \\le n$ would contradict $2^{2^n} \\equiv -1 \\not\\equiv 1 \\pmod{p}$, we must have $d = 2^{n+1} \\mid (p - 1)$.',
        tag: 'force',
        chips: [{ text: '$p \\equiv 1 \\pmod{2^{n+1}}$', tone: 'green', tag: 'force' }],
      },
    ],
    takeaway:
      'When $2^K \\equiv -1 \\pmod{p}$ for an odd prime $p$, $d = \\gcd(2K, p - 1)$ cannot divide $K$ (else $2^K \\equiv +1 \\pmod{p}$), forcing the full $2$-power $2^{n+1}$ to divide $p - 1$.',
    pitfall:
      'Do not infer $2^{n+1} \\mid (p - 1)$ from $2^{2^{n+1}} \\equiv 1 \\pmod{p}$ alone without ruling out smaller divisors $2^m$ for $m \\le n$. Hitting $1$ at exponent $2^{n+1}$ does not fix the order, as shown by $2^4 \\equiv 1 \\pmod{3}$ where $4 \\nmid 2$.\n\nBoth $2^{2^n} \\equiv -1 \\pmod{p}$ and $p \\ge 3$, which guarantees $-1 \\not\\equiv 1 \\pmod{p}$, are essential to force $d = 2^{n+1}$.',
    relations: [
      { kind: 'requires', target: '1/thm-1.7' },
      { kind: 'requires', target: '5/thm-5.1' },
    ],
  },
  {
    id: 'l2.10',
    chapter: 5,
    badge: 'L2.10',
    title: 'Characterization of Prime Powers via Interior Binomials',
    kind: 'L2',
    stage: 'L2',
    mode: 'algebraic',
    page: 202,
    statement:
      'Let $p$ be a prime and $n \\ge 2$ an integer. Prove that $p \\mid \\binom{n}{k}$ for all $1 \\le k \\le n - 1$ if and only if $n = p^r$ for some integer $r \\ge 1$.',
    hint:
      'Translate the condition on $\\binom{n}{k} \\pmod{p}$ into base-$p$ digits via Theorem 5.13. If $n$ is not a pure power of $p$, pick $k = p^r$ to be the largest power of $p$ strictly below $n$ and evaluate $\\binom{n}{p^r} \\pmod{p}$.',
    keyIdea:
      'A condition on $\\binom{n}{k} \\bmod p$ across all $1 \\le k \\le n - 1$ points directly to Lucas’s Theorem (Theorem 5.13). In base $p$, a prime power $p^r$ has a single nonzero digit, whereas any other $n > 1$ lets us test $k = p^r$ (the largest power of $p$ strictly below $n$) to read off the leading base-$p$ digit of $n$.',
    steps: [
      {
        label: '1. Sufficiency (⇐): n = pʳ Forces an Interior Digit Mismatch',
        whyMove:
          'Verify the sufficiency direction ($n = p^r$) in base $p$ via Lucas’s Theorem: because $p^r = (10\\cdots 0)_p$ has all zeros below position $r$, any interior index $k$ must carry a nonzero digit in some lower place, forcing a zero factor.',
        lines: [
          {
            math: 'n = p^r = (100\\cdots 0)_p \\implies n_r = 1, \\quad n_i = 0 \\; (0 \\le i \\le r - 1)',
            reason: 'Write $p^r$ in base $p$ (Thm 3.1): every digit below position $r$ equals $0$.',
          },
          {
            math: '1 \\le k \\le p^r - 1 \\implies k_r = 0 \\text{ and } \\exists\\, i < r \\text{ with } k_i \\ge 1 > 0 = n_i',
            reason: 'Any positive integer strictly below $p^r$ has at least one nonzero base-$p$ digit below place $r$.',
          },
          {
            math: '\\binom{p^r}{k} \\equiv \\prod_{j=0}^{r} \\binom{n_j}{k_j} = 0 \\pmod{p} \\implies p \\mid \\binom{p^r}{k}',
            reason: 'Because $\\binom{n_i}{k_i} = \\binom{0}{k_i} = 0$, Lucas’s Theorem (Theorem 5.13) forces divisibility by $p$.',
            highlight: true,
          },
        ],
        math: ['n = p^r = (100\\cdots 0)_p, \\quad 1 \\le k \\le p^r - 1 \\implies k_r = 0,\\; \\exists\\, i < r:\\; k_i \\ge 1 > 0 = n_i'],
        note: 'By Theorem 5.13, the $i$-th digit factor $\\binom{n_i}{k_i} = \\binom{0}{k_i} = 0$, forcing $p \\mid \\binom{p^r}{k}$ for every $1 \\le k \\le p^r - 1$.',
        tag: 'suff',
        chips: [{ text: '$n = p^r \\implies \\binom{0}{k_i} = 0$', tone: 'blue', tag: 'suff' }],
      },
      {
        label: '2. Necessity (⇒): Trap Non-Prime-Power n Between pʳ and pʳ⁺¹',
        whyMove:
          'For the necessity direction, pick $k = p^r$ to be the largest power of $p$ strictly below $n$: probing with $k = 1$ fails when $p \\mid n$, whereas $k = p^r$ aligns squarely with the nonzero leading base-$p$ digit of $n$.',
        lines: [
          {
            math: 'n \\ge 2 \\text{ not a power of } p \\implies \\exists!\\, r \\ge 0:\\; p^r < n < p^{r+1}',
            reason: 'Trap $n$ strictly between consecutive powers of $p$ (allowing $r = 0$ when $2 \\le n < p$).',
          },
          {
            math: '1 \\le p^r \\le n - 1, \\qquad n = \\sum_{i=0}^{r} n_i p^i \\quad (1 \\le n_r \\le p - 1)',
            reason: 'Confirm $k = p^r$ is an interior index and expose the nonzero leading base-$p$ digit $n_r$.',
            highlight: true,
          },
        ],
        math: ['p^r < n < p^{r+1} \\implies 1 \\le p^r \\le n - 1, \\qquad n = \\sum_{i=0}^{r} n_i p^i \\; (1 \\le n_r \\le p - 1)'],
        note: 'Because $n \\ge 2$ is not a power of $p$, choosing the unique integer $r \\ge 0$ with $p^r < n < p^{r+1}$ (including $r = 0$ when $2 \\le n < p$) makes the inequality $p^r < n$ strict, so $k = p^r$ is a valid interior index in $\\{1, \\dots, n - 1\\}$.',
        tag: 'trap',
        chips: [{ text: 'Test $k = p^r \\in [1, n - 1]$', tone: 'gold', tag: 'trap' }],
      },
      {
        label: '3. Evaluate C(n, pʳ) Modulo p via Lucas’s Theorem',
        whyMove:
          'Evaluate $\\binom{n}{p^r} \\bmod p$ with Lucas’s Theorem: since $p^r = (10\\cdots 0)_p$ has a single $1$ at position $r$ and $0$ everywhere else, the entire digit product collapses to the leading digit $n_r \\not\\equiv 0 \\pmod{p}$.',
        lines: [
          {
            math: 'p^r = (100\\cdots 0)_p \\implies \\binom{n}{p^r} \\equiv \\binom{n_r}{1} \\prod_{i=0}^{r-1} \\binom{n_i}{0} \\pmod{p}',
            reason: 'Apply Lucas’s Theorem (Thm 5.13) pairing the base-$p$ digits of $n$ and $p^r$.',
          },
          {
            math: '\\binom{n}{p^r} \\equiv n_r \\cdot 1^r = n_r \\not\\equiv 0 \\pmod{p} \\qquad (1 \\le n_r \\le p - 1)',
            reason: 'Since $1 \\le n_r \\le p - 1$, $p \\nmid \\binom{n}{p^r}$, proving $n$ must be a prime power $p^r$.',
            highlight: true,
          },
        ],
        math: ['\\binom{n}{p^r} \\equiv \\binom{n_r}{1} \\prod_{i=0}^{r-1} \\binom{n_i}{0} = n_r \\not\\equiv 0 \\pmod{p}'],
        note: 'Since $1 \\le n_r \\le p - 1$, $p \\nmid \\binom{n}{p^r}$, proving not all interior binomial coefficients are divisible by $p$.',
        isKeyManipulation: true,
        tag: 'witness',
        chips: [{ text: '$\\binom{n}{p^r} \\equiv n_r \\not\\equiv 0 \\pmod{p}$', tone: 'green', tag: 'witness' }],
      },
    ],
    takeaway:
      'Whenever a prime $p$ must fail to divide some $\\binom{n}{k}$ ($1 \\le k \\le n - 1$), test $k = p^r$ where $p^r$ is the largest power of $p$ strictly below $n$: Lucas’s Theorem evaluates $\\binom{n}{p^r} \\equiv n_r \\not\\equiv 0 \\pmod{p}$ immediately.',
    pitfall:
      'Testing only $k = 1$ or $k = p$ in the necessity direction fails whenever $n$ is divisible by a higher power of $p$.\n\nFor $n = 2p^2$, both $\\binom{2p^2}{1} = 2p^2$ and $\\binom{2p^2}{p}$ are divisible by $p$, so only the largest power $k = p^2 < n$ detects $\\binom{2p^2}{p^2} \\equiv 2 \\not\\equiv 0 \\pmod{p}$. Also allow $r = 0$, testing $k = 1$, when $2 \\le n < p$.',
    relations: [
      { kind: 'requires', target: '3/thm-3.1' },
      { kind: 'requires', target: '5/lem-5.11' },
      { kind: 'requires', target: '5/thm-5.13' },
    ],
  },
  {
    id: 'l3.1',
    chapter: 5,
    badge: 'L3.1',
    title: 'Eventual Stability of Power Towers Modulo Any m',
    kind: 'L3',
    stage: 'L3',
    mode: 'algebraic',
    priority: 'essential',
    page: 203,
    statement:
      'Define the sequence $(a_n)_{n \\ge 1}$ recursively by $a_1 = 2$ and $a_{n+1} = 2^{a_n}$ for $n \\ge 1$. Prove that for every positive integer $m$, the sequence $(a_n \\bmod m)_{n \\ge 1}$ is eventually constant.',
    hint:
      'Try strong induction on $m$ using Euler’s Theorem to pass from $m$ down to $\\varphi(m) < m$. To handle even $m$ where $\\gcd(2, m) > 1$, split $m = 2^e u$ ($u$ odd) by CRT and track both components.',
    keyIdea:
      'Because the modulus drops from $m$ to $\\varphi(m) < m$ each time Euler’s Theorem reduces a power tower, strong induction on $m$ is the natural framework.\n\nThe only obstacle is $\\gcd(2, m) > 1$. Splitting $m = 2^e u$ with $u$ odd via CRT clears it: the $2$-part vanishes once $a_n \\ge e$, while the odd part drops to $\\varphi(u) < m$.',
    steps: [
      {
        label: '1. Base Case and Strict Descent φ(u) < m',
        whyMove:
          'Split $m = 2^e u$ ($u$ odd) inside strong induction on $m$: factoring out $2^e$ guarantees $\\gcd(2, u) = 1$ for Euler’s Theorem while ensuring strict descent $\\varphi(u) < m$ so the induction hypothesis applies to $\\varphi(u)$.',
        lines: [
          {
            math: 'm = 1 \\implies a_n \\equiv 0 \\pmod{1} \\qquad (\\forall\\, n \\ge 1)',
            reason: 'Base case: every integer is congruent to $0$ modulo $1$, so the sequence is constant.',
          },
          {
            math: 'm = 2^e u > 1 \\; (e \\ge 0,\\; u \\text{ odd}) \\implies \\varphi(u) < m',
            reason: 'If $u = 1$, $\\varphi(1) = 1 < 2 \\le m$; if $u > 1$, $\\varphi(u) \\le u - 1 < m$, giving strict descent.',
          },
          {
            math: '\\text{Strong induction on } \\varphi(u) < m \\implies \\exists\\, N_1 \\ge 1,\\; r:\\; a_n \\equiv r \\pmod{\\varphi(u)} \\quad (\\forall\\, n \\ge N_1)',
            reason: 'By strong induction (Thm 1.2), the exponent sequence $a_n$ eventually stabilizes modulo $\\varphi(u)$.',
            highlight: true,
          },
        ],
        math: ['m = 1: \\; a_n \\equiv 0 \\pmod{1}; \\qquad m = 2^e u > 1 \\; (u \\text{ odd}) \\implies \\varphi(u) < m'],
        note: 'If $u = 1$, then $\\varphi(1) = 1 < 2 \\le m$; if $u > 1$, then $\\varphi(u) \\le u - 1 < m$. By strong induction on $m$, there exist $N_1 \\ge 1$ and $r$ such that $a_n \\equiv r \\pmod{\\varphi(u)}$ for all $n \\ge N_1$.',
        isKeyManipulation: true,
        tag: 'descent',
        chips: [{ text: '$m = 2^e u \\implies \\varphi(u) < m$', tone: 'blue', tag: 'descent' }],
      },
      {
        label: '2. Vanishing of the 2-Part via Unbounded Growth of aₙ',
        whyMove:
          'Handle the non-coprime factor $2^e$ by growth rather than totient reduction: because $a_n$ increases strictly without bound, once $a_{n-1} \\ge e$ every subsequent term $a_n = 2^{a_{n-1}}$ vanishes modulo $2^e$.',
        lines: [
          {
            math: 'a_1 = 2, \\quad a_{n+1} = 2^{a_n} > a_n \\implies a_n \\ge n + 1 \\to \\infty',
            reason: 'Strict monotonicity guarantees that $a_n$ eventually exceeds any fixed exponent $e$.',
          },
          {
            math: '\\exists\\, N_2:\\; a_n \\ge e \\; (\\forall\\, n \\ge N_2); \\qquad N := \\max(N_1, N_2) + 1',
            reason: 'Shift the threshold by $+1$ so both $a_{n-1} \\equiv r \\pmod{\\varphi(u)}$ and $a_{n-1} \\ge e$ hold for $n \\ge N$.',
          },
          {
            math: 'n \\ge N \\implies a_{n-1} \\ge e \\implies 2^e \\mid 2^{a_{n-1}} = a_n \\implies a_n \\equiv 0 \\pmod{2^e}',
            reason: 'For every $n \\ge N$, the $2$-part of $a_n$ stabilizes permanently at $0 \\pmod{2^e}$.',
            highlight: true,
          },
        ],
        math: ['a_{n+1} = 2^{a_n} > a_n \\implies \\exists\\, N_2:\\; a_n \\ge e \\; (\\forall\\, n \\ge N_2) \\implies a_n = 2^{a_{n-1}} \\equiv 0 \\pmod{2^e}'],
        note: 'Since $a_n$ grows strictly without bound, pick $N_2$ with $a_n \\ge e$ for all $n \\ge N_2$, and set $N = \\max(N_1, N_2) + 1$. For every $n \\ge N$, $a_{n-1} \\ge e$, so $a_n = 2^{a_{n-1}} \\equiv 0 \\pmod{2^e}$.',
        tag: 'twopart',
        chips: [{ text: '$a_n \\equiv 0 \\pmod{2^e}$', tone: 'gold', tag: 'twopart' }],
      },
      {
        label: '3. Stabilize the Odd Part u via Euler and Merge by CRT',
        lines: [
          {
            math: '\\gcd(2, u) = 1,\\; a_{n-1} \\equiv r \\pmod{\\varphi(u)} \\implies a_n = 2^{a_{n-1}} \\equiv 2^{r \\bmod \\varphi(u)} \\pmod{u}',
            reason: 'Apply Euler’s Theorem (Thm 5.10) modulo the odd factor $u$ for every $n \\ge N$.',
          },
          {
            math: 'a_n \\equiv 0 \\pmod{2^e} \\text{ and } a_n \\equiv 2^{r \\bmod \\varphi(u)} \\pmod{u} \\xrightarrow{\\text{CRT}} a_n \\equiv c \\pmod{m} \\quad (\\forall\\, n \\ge N)',
            reason: 'Since $\\gcd(2^e, u) = 1$, CRT (Theorem 4.7) locks $a_n \\bmod m$ to a constant residue $c$ for all $n \\ge N$.',
            highlight: true,
          },
        ],
        math: ['\\gcd(2, u) = 1,\\; a_{n-1} \\equiv r \\pmod{\\varphi(u)} \\implies a_n = 2^{a_{n-1}} \\equiv 2^{r \\bmod \\varphi(u)} \\pmod{u}'],
        note: 'For every $n \\ge N$, $a_n$ is constant modulo $2^e$ and constant modulo $u$. Since $\\gcd(2^e, u) = 1$, CRT (Theorem 4.7) determines $a_n \\bmod m$ as a single constant residue for all $n \\ge N$.',
        tag: 'crt',
        chips: [{ text: '$a_n \\bmod m$ is constant for $n \\ge N$', tone: 'green', tag: 'crt' }],
      },
    ],
    takeaway:
      'Splitting $m = 2^e u$ ($u$ odd) separates the non-coprime factor $2^e$ (which divides $a_n$ once $a_{n-1} \\ge e$) from the odd factor $u$, where $\\varphi(u) < m$ allows strong induction via Euler’s Theorem to stabilize the tower modulo any $m$.',
    pitfall:
      'Do not induct directly from $m$ to $\\varphi(m)$ without handling even moduli. When $2 \\mid m$, Euler’s Theorem $2^{\\varphi(m)} \\equiv 1 \\pmod{m}$ fails, so either split $m = 2^e u$ via CRT and enforce $a_{n-1} \\ge e$, or apply Lemma 5.15 with $a_{n-1} \\ge \\varphi(m)$.\n\nAlso track the one-step index shift $N = \\max(N_1, N_2) + 1$, because $a_n$ depends on $a_{n-1}$.',
    relations: [
      { kind: 'requires', target: '1/thm-1.2' },
      { kind: 'requires', target: '4/thm-4.7' },
      { kind: 'requires', target: '5/lem-5.15' },
      { kind: 'requires', target: '5/thm-5.10' },
    ],
  },
  {
    id: 'l3.2',
    chapter: 5,
    badge: 'L3.2',
    title: 'Unique m-th Roots Modulo n',
    kind: 'L3',
    stage: 'L3',
    mode: 'algebraic',
    page: 203,
    statement:
      'Let $n \\ge 1$ and $m \\ge 1$ be positive integers such that $\\gcd(m, \\varphi(n)) = 1$. (a) Prove that for every integer $a$ with $\\gcd(a, n) = 1$, the congruence $x^m \\equiv a \\pmod{n}$ has a unique solution modulo $n$. (b) Suppose in addition that $n$ is square-free. Prove that $x^m \\equiv a \\pmod{n}$ has a unique solution modulo $n$ for every integer $a \\in \\mathbb{Z}$ (even if $\\gcd(a, n) > 1$).',
    hint:
      'Since $\\gcd(m, \\varphi(n)) = 1$, find $d > 0$ with $md \\equiv 1 \\pmod{\\varphi(n)}$ and test $x \\equiv a^d \\pmod{n}$. For part (b), verify $x^{md} \\equiv x \\pmod{p}$ for every prime $p \\mid n$ (including $p \\mid x$) and combine via CRT.',
    keyIdea:
      'Because $\\gcd(m, \\varphi(n)) = 1$, Bézout’s identity supplies a positive integer $d$ with $md \\equiv 1 \\pmod{\\varphi(n)}$, making $x \\mapsto x^d$ the natural inverse of $x \\mapsto x^m$. When $n$ is square-free, checking $x^{md} \\equiv x \\pmod{p}$ at each prime $p \\mid n$ extends the identity even to non-units.',
    steps: [
      {
        label: '1. Construct the Modular Inverse Exponent d via Bézout',
        whyMove:
          'Invert the exponent $m$ modulo $\\varphi(n)$ via Bézout’s Identity and shift it to a positive integer $d$: obtaining $md = 1 + k\\varphi(n)$ with $d \\ge 1, k \\ge 0$ avoids negative powers and turns Euler’s Theorem into an explicit inverse map.',
        lines: [
          {
            math: '\\gcd(m, \\varphi(n)) = 1 \\implies \\exists\\, d \\ge 1,\\; k \\ge 0:\\; md = 1 + k\\varphi(n)',
            reason: 'Apply Bézout’s Identity (Theorem 1.7) to $m$ and $\\varphi(n)$, shifting by a large enough multiple of $(\\varphi(n), m)$ so $d \\ge 1$ and $k \\ge 0$.',
            highlight: true,
          },
        ],
        math: ['\\gcd(m, \\varphi(n)) = 1 \\implies \\exists\\, d \\ge 1,\\; k \\ge 0:\\; md = 1 + k\\varphi(n)'],
        note: 'Bézout’s Identity (Theorem 1.7) solves $md - k\\varphi(n) = 1$, and shifting $(d, k)$ by a sufficiently large multiple of $(\\varphi(n), m)$ guarantees $d \\ge 1$ and $k \\ge 0$.',
        tag: 'bezout',
        chips: [{ text: '$md = 1 + k\\varphi(n)$', tone: 'blue', tag: 'bezout' }],
      },
      {
        label: '2. Part (a): Existence & Uniqueness on Units (ℤ/nℤ)×',
        whyMove:
          'Verify existence directly with $x = a^d$, and for uniqueness first deduce $\\gcd(x, n) = 1$ from $x^m \\equiv a \\pmod{n}$: only after confirming coprimality can we apply Euler’s Theorem to $x$.',
        lines: [
          {
            math: 'x_1 := a^d \\implies x_1^m = a^{md} = a \\cdot \\bigl(a^{\\varphi(n)}\\bigr)^k \\equiv a \\cdot 1^k = a \\pmod{n}',
            reason: 'Since $\\gcd(a, n) = 1$, Euler’s Theorem (Theorem 5.10) proves $x_1 = a^d$ is a solution.',
          },
          {
            math: 'x^m \\equiv a \\pmod{n} \\text{ and } \\gcd(a, n) = 1 \\implies \\gcd(x, n) = 1',
            reason: 'Any common prime divisor of $x$ and $n$ would divide $x^m \\equiv a \\pmod{n}$, contradicting $\\gcd(a, n) = 1$.',
          },
          {
            math: 'x \\equiv x \\cdot \\bigl(x^{\\varphi(n)}\\bigr)^k = x^{md} = (x^m)^d \\equiv a^d \\pmod{n}',
            reason: 'Invoking Theorem 5.10 on $x$ forces every solution to equal $a^d \\pmod{n}$, proving uniqueness.',
            highlight: true,
          },
        ],
        math: [
          'x_1 = a^d \\implies x_1^m = a^{md} = a \\cdot (a^{\\varphi(n)})^k \\equiv a \\pmod{n}',
          'x^m \\equiv a \\implies \\gcd(x, n) = 1 \\implies x \\equiv x(x^{\\varphi(n)})^k = (x^m)^d \\equiv a^d \\pmod{n}',
        ],
        note: 'If any prime divided both $x$ and $n$, it would also divide $x^m \\equiv a \\pmod{n}$, contradicting $\\gcd(a, n) = 1$; thus $\\gcd(x, n) = 1$, and Theorem 5.10 proves both existence ($x_1 = a^d$) and uniqueness ($x \\equiv a^d \\pmod{n}$).',
        tag: 'parta',
        chips: [{ text: 'Unique unit root $x \\equiv a^d$', tone: 'gold', tag: 'parta' }],
      },
      {
        label: '3. Part (b): Universal Identity xᵐᵈ ≡ x (mod n) for Square-Free n',
        whyMove:
          'When $n$ is square-free, test $x^{md} \\equiv x \\pmod{p}$ at each prime factor $p \\mid n$ individually: because $(p - 1) \\mid \\varphi(n)$ and both $p \\mid x$ and $p \\nmid x$ hold, CRT extends the identity to every integer $x$, unit or not.',
        lines: [
          {
            math: 'p \\mid n \\implies (p - 1) \\mid \\varphi(n); \\qquad p \\mid x \\implies x^{md} \\equiv 0 \\equiv x \\pmod{p}',
            reason: 'By Theorem 5.8, $(p - 1) \\mid \\varphi(n)$, and $md \\ge 1$ settles every multiple of $p$.',
          },
          {
            math: 'p \\nmid x \\implies x^{md} = x \\cdot \\bigl(x^{p-1}\\bigr)^{k\\varphi(n)/(p-1)} \\equiv x \\cdot 1 = x \\pmod{p}',
            reason: 'For $p \\nmid x$, Fermat’s Little Theorem (Theorem 5.1(a)) collapses the $\\varphi(n)$-power to $1 \\pmod{p}$.',
          },
          {
            math: 'n \\text{ square-free} \\xrightarrow{\\text{CRT}} x^{md} \\equiv x \\pmod{n} \\quad (\\forall\\, x \\in \\mathbb{Z})',
            reason: 'Since $n > 1$ is a product of distinct primes, CRT (Theorem 4.7) merges the prime congruences into a universal mod-$n$ identity (and $n = 1$ holds directly since all integers are congruent modulo $1$).',
          },
          {
            math: '(a^d)^m = a^{md} \\equiv a \\pmod{n}; \\qquad x^m \\equiv a \\implies x \\equiv x^{md} = (x^m)^d \\equiv a^d \\pmod{n}',
            reason: 'Existence and uniqueness of $x \\equiv a^d \\pmod{n}$ now hold for every integer $a \\in \\mathbb{Z}$.',
            highlight: true,
          },
        ],
        math: [
          'p \\mid n \\implies (p - 1) \\mid \\varphi(n): \\quad p \\mid x \\implies x^{md} \\equiv 0 \\equiv x; \\quad p \\nmid x \\implies x^{md} = x(x^{\\varphi(n)})^k \\equiv x \\pmod{p}',
          'n \\text{ square-free} \\xrightarrow{\\text{CRT}} x^{md} \\equiv x \\pmod{n} \\quad (\\forall\\, x \\in \\mathbb{Z})',
        ],
        note: 'By Theorem 5.8 and Theorem 5.1(a), $x^{md} \\equiv x \\pmod{p}$ holds for every integer $x$ and every prime $p \\mid n$. Because $n$ is square-free, CRT (Theorem 4.7) merges these into $x^{md} \\equiv x \\pmod{n}$ for all $x \\in \\mathbb{Z}$.\n\nFor every $a \\in \\mathbb{Z}$, this gives both existence via $(a^d)^m \\equiv a \\pmod{n}$ and uniqueness via $x \\equiv x^{md} = (x^m)^d \\equiv a^d \\pmod{n}$.',
        isKeyManipulation: true,
        tag: 'partb',
        chips: [{ text: '$x^{md} \\equiv x \\pmod{n}$ for all $x$', tone: 'green', tag: 'partb' }],
      },
    ],
    takeaway:
      'This is the algebraic core of RSA: solving $md \\equiv 1 \\pmod{\\varphi(n)}$ makes $x \\mapsto x^m \\bmod n$ and $x \\mapsto x^d \\bmod n$ mutual inverses on $(\\mathbb{Z}/n\\mathbb{Z})^\\times$, and for square-free $n$ the identity $x^{md} \\equiv x \\pmod{n}$ extends to all of $\\mathbb{Z}/n\\mathbb{Z}$.',
    pitfall:
      'Do not assume part (b) holds when $n$ is not square-free. At $n = 4$ and $m = 3$, $\\gcd(3, \\varphi(4)) = 1$, yet $x^3 \\equiv 0 \\pmod{4}$ has two solutions $0, 2$ and $x^3 \\equiv 2 \\pmod{4}$ has none, because nilpotent non-units fail $x^{md} \\equiv x \\pmod{p^2}$.\n\nIn part (a), remember to deduce $\\gcd(x, n) = 1$ from $x^m \\equiv a \\pmod{n}$ before invoking Euler’s Theorem on $x$.',
    relations: [
      { kind: 'requires', target: '1/thm-1.7' },
      { kind: 'requires', target: '4/thm-4.7' },
      { kind: 'requires', target: '5/thm-5.1' },
      { kind: 'requires', target: '5/thm-5.10' },
      { kind: 'requires', target: '5/thm-5.8' },
    ],
  },
  {
    id: 'l3.3',
    chapter: 5,
    badge: 'L3.3',
    title: 'IMO 2005, Problem 4',
    kind: 'L3',
    stage: 'L3',
    mode: 'algebraic',
    source: 'IMO 2005, Problem 4',
    page: 204,
    statement:
      'Determine all positive integers relatively prime to every term of the infinite sequence $a_n = 2^n + 3^n + 6^n - 1$ ($n \\ge 1$).',
    hint:
      'Compute $a_1$ and $a_2$ to catch $p = 2$ and $p = 3$ right away. Notice $\\frac{1}{2} + \\frac{1}{3} + \\frac{1}{6} = 1$, and ask which exponent $n$ turns $6 a_n$ into a combination of $(p - 1)$-th powers modulo any prime $p \\ge 5$.',
    keyIdea:
      'Computing the first two terms $a_1 = 10$ and $a_2 = 48$ suggests that every prime divides some term, leaving $1$ as the only answer.\n\nSpotting $\\frac{1}{2} + \\frac{1}{3} + \\frac{1}{6} = 1$ points directly to $n = p - 2$ for primes $p \\ge 5$, since multiplying by $6$ turns $2^{p-2}, 3^{p-2},$ and $6^{p-2}$ into $(p - 1)$-th powers.',
    steps: [
      {
        label: '1. Catch Small Primes p ∈ {2, 3, 5} on a₁ and a₂',
        whyMove:
          'Check $a_1$ and $a_2$ before applying Fermat’s Little Theorem: primes dividing $6$ ($p = 2, 3$) cannot later cancel a multiplier of $6$, so ruling them out with concrete early terms clears the way for all $p \\ge 5$.',
        lines: [
          {
            math: 'a_1 = 2^1 + 3^1 + 6^1 - 1 = 10 = 2 \\cdot 5 \\implies 2 \\mid a_1 \\text{ and } 5 \\mid a_1',
            reason: 'The first term rules out both $p = 2$ and $p = 5$ as divisors of any candidate $k$.',
          },
          {
            math: 'a_2 = 2^2 + 3^2 + 6^2 - 1 = 48 = 16 \\cdot 3 \\implies 3 \\mid a_2',
            reason: 'The second term rules out $p = 3$, leaving only primes $p \\ge 5$ (all coprime to $6$).',
            highlight: true,
          },
        ],
        math: ['a_1 = 2 + 3 + 6 - 1 = 10 = 2 \\cdot 5, \\qquad a_2 = 4 + 9 + 36 - 1 = 48 = 16 \\cdot 3'],
        note: 'Testing the first two terms handles all primes dividing $6$: $a_1 = 10 = 2 \\cdot 5$ is divisible by $2$ and $5$, and $a_2 = 48 = 16 \\cdot 3$ is divisible by $3$, leaving only primes $p \\ge 5$ (all coprime to $6$).',
        tag: 'small',
        chips: [{ text: '$2, 5 \\mid a_1,\\; 3 \\mid a_2$', tone: 'blue', tag: 'small' }],
      },
      {
        label: '2. Clear Denominators on a(p − 2) for Every Prime p ≥ 5',
        whyMove:
          'Pick the index $n = p - 2$ and multiply $a_{p-2}$ by $6$: because $\\frac{1}{2} + \\frac{1}{3} + \\frac{1}{6} = 1$, multiplying by $6$ lifts all three bases to $(p - 1)$-th powers whose coefficients sum to $3 + 2 + 1 = 6$, canceling the $-6$ modulo $p$.',
        lines: [
          {
            math: 'p \\ge 5 \\implies p - 2 \\ge 3 \\ge 1 \\quad \\text{and} \\quad \\gcd(6, p) = 1',
            reason: 'Confirm $n = p - 2$ is a valid index and $p$ divides none of the bases $2, 3, 6$.',
          },
          {
            math: '6a_{p-2} = 6 \\cdot 2^{p-2} + 6 \\cdot 3^{p-2} + 6 \\cdot 6^{p-2} - 6 = 3 \\cdot 2^{p-1} + 2 \\cdot 3^{p-1} + 6^{p-1} - 6',
            reason: 'Absorb one factor of $2, 3, 6$ from the multiplier $6$ into each term to reach exponent $p - 1$.',
          },
          {
            math: '6a_{p-2} \\equiv 3(1) + 2(1) + 1 - 6 = 0 \\pmod{p}',
            reason: 'Apply Fermat’s Little Theorem (Theorem 5.1(a)) to $2^{p-1}, 3^{p-1},$ and $6^{p-1}$ modulo $p$.',
            highlight: true,
          },
        ],
        math: [
          '6a_{p-2} = 6 \\cdot 2^{p-2} + 6 \\cdot 3^{p-2} + 6 \\cdot 6^{p-2} - 6 = 3 \\cdot 2^{p-1} + 2 \\cdot 3^{p-1} + 6^{p-1} - 6',
          '6a_{p-2} \\equiv 3(1) + 2(1) + 1 - 6 = 0 \\pmod{p}',
        ],
        note: 'For any prime $p \\ge 5$, $p - 2 \\ge 3 \\ge 1$ is a valid index and $p \\nmid 2, 3, 6$, so Theorem 5.1(a) reduces all three powers to $1 \\pmod{p}$.',
        isKeyManipulation: true,
        tag: 'clear6',
        chips: [{ text: '$6a_{p-2} \\equiv 3 + 2 + 1 - 6 = 0$', tone: 'gold', tag: 'clear6' }],
      },
      {
        label: '3. Cancel 6 and Conclude Unique Answer k = 1',
        lines: [
          {
            math: 'p \\mid 6a_{p-2} \\text{ and } \\gcd(6, p) = 1 \\implies p \\mid a_{p-2} \\qquad (\\forall\\, p \\ge 5)',
            reason: 'Cancel the coprime factor $6$ using Euclid’s Lemma (Lem 2.6).',
          },
          {
            math: '\\forall\\, \\text{prime } p,\\; \\exists\\, n \\ge 1 \\text{ with } p \\mid a_n \\implies k = 1 \\text{ is the unique solution}',
            reason: 'Every integer $k > 1$ shares a prime divisor with some $a_n$, while $\\gcd(1, a_n) = 1$ holds for all $n$.',
            highlight: true,
          },
        ],
        math: ['\\gcd(6, p) = 1 \\implies p \\mid a_{p-2} \\quad (\\forall\\, p \\ge 5) \\implies \\text{unique answer is } 1'],
        note: 'By Euclid’s Lemma (Theorem 1.8(d) / Lemma 2.6), since $\\gcd(6, p) = 1$, $p$ divides $a_{p-2}$. Thus every prime $p$ divides some term $a_n$, so no integer $k > 1$ is coprime to all terms, leaving $1$ as the unique answer.',
        tag: 'ans',
        chips: [{ text: 'Unique answer: $1$', tone: 'green', tag: 'ans' }],
      },
    ],
    takeaway:
      'The identity $\\frac{1}{2} + \\frac{1}{3} + \\frac{1}{6} = 1$ is the key structural observation: multiplying $a_{p-2}$ by $6$ yields $3 \\cdot 2^{p-1} + 2 \\cdot 3^{p-1} + 6^{p-1} - 6 \\equiv 0 \\pmod{p}$ for every prime $p \\ge 5$.',
    pitfall:
      'Applying the $n = p - 2$ argument to $p = 2$ or $p = 3$ fails at both small primes: $p = 2$ pushes $p - 2 = 0$ outside $n \\ge 1$, while $p = 3$ gives $\\gcd(6, 3) = 3 > 1$ (blocking cancellation of $6$, and indeed $3 \\nmid a_1 = 10$).\n\nHandle $p = 2$ and $p = 3$ explicitly via $a_1 = 10$ and $a_2 = 48$, and confirm that $k = 1$ works.',
    relations: [
      { kind: 'requires', target: '2/lem-2.6' },
      { kind: 'requires', target: '5/thm-5.1' },
    ],
  },
  {
    id: 'l3.4',
    chapter: 5,
    badge: 'L3.4',
    title: "Ljunggren's Congruence",
    kind: 'L3',
    stage: 'L3',
    mode: 'algebraic',
    page: 205,
    statement:
      'Let $p \\ge 5$ be a prime and let $a \\ge b \\ge 0$ be integers. Prove that $\\binom{ap}{bp} \\equiv \\binom{a}{b} \\pmod{p^3}$.',
    hint:
      'Write $(1 + X)^p = (1 + X^p) + p\\,f(X)$ in $\\mathbb{Z}[X]$ and raise both sides to the $a$-th power modulo $p^3$. Track the coefficient of $X^{bp}$ in the linear and quadratic error terms using Theorem 5.12 (Wolstenholme).',
    keyIdea:
      'Recalling how Lucas’s Theorem proves $\\binom{ap}{bp} \\equiv \\binom{a}{b} \\pmod{p}$ by comparing $[X^{bp}]$ in $(1 + X)^{ap} \\equiv (1 + X^p)^a \\pmod{p}$, we lift the same polynomial identity modulo $p^3$ by writing $(1 + X)^p = (1 + X^p) + p\\,f(X)$ and tracking the $p$ and $p^2$ error terms.',
    steps: [
      {
        label: '1. Expand the ap-th Power of (1 + X) Modulo p³ in ℤ[X]',
        whyMove:
          'First settle the boundary cases $a \\le 1$ or $b \\in \\{0, a\\}$ where both binomials equal $1$ directly; for $a \\ge 2$ and $1 \\le b \\le a - 1$, lift Lucas’s polynomial identity by writing $(1 + X)^p = (1 + X^p) + p\\,f(X)$ with $f(X) \\in \\mathbb{Z}[X]$ so its $a$-th power modulo $p^3$ truncates to three terms.',
        lines: [
          {
            math: 'f(X) := \\sum_{k=1}^{p-1} \\frac{1}{p}\\binom{p}{k} X^k \\in \\mathbb{Z}[X], \\qquad (1 + X)^p = (1 + X^p) + p\\,f(X)',
            reason: 'When $a \\le 1$ or $b \\in \\{0, a\\}$, $\\binom{ap}{bp} = 1 = \\binom{a}{b}$ directly; assume $a \\ge 2$ and $1 \\le b \\le a - 1$. By Lemma 5.11(1), $p \\mid \\binom{p}{k}$, so $f(X) \\in \\mathbb{Z}[X]$.',
          },
          {
            math: '(1 + X)^{ap} = \\bigl((1 + X^p) + p\\,f(X)\\bigr)^a \\equiv (1 + X^p)^a + ap(1 + X^p)^{a-1} f(X) + \\binom{a}{2} p^2 (1 + X^p)^{a-2} f(X)^2 \\pmod{p^3}',
            reason: 'Expand by the Binomial Theorem for $a \\ge 2$ and discard all $p^j$ ($j \\ge 3$) terms modulo $p^3$.',
            highlight: true,
          },
        ],
        math: [
          'f(X) := \\sum_{k=1}^{p-1} \\frac{1}{p}\\binom{p}{k} X^k \\in \\mathbb{Z}[X], \\qquad (1 + X)^p = (1 + X^p) + p\\,f(X)',
          '(1 + X)^{ap} \\equiv (1 + X^p)^a + ap(1 + X^p)^{a-1} f(X) + \\binom{a}{2} p^2 (1 + X^p)^{a-2} f(X)^2 \\pmod{p^3}',
        ],
        note: 'When $a \\le 1$ or $b \\in \\{0, a\\}$, both binomial coefficients equal $1$ directly. For $a \\ge 2$ and $1 \\le b \\le a - 1$, Lemma 5.11(1) ensures $f(X) \\in \\mathbb{Z}[X]$ and every term carrying $p^j$ ($j \\ge 3$) vanishes modulo $p^3$.',
        tag: 'expand',
        chips: [{ text: '3 surviving terms mod $p^3$', tone: 'blue', tag: 'expand' }],
      },
      {
        label: '2. Extract the Degree-bp Coefficient from the First Two Terms',
        whyMove:
          'Compare coefficients of $X^{bp}$ by tracking exponents modulo $p$: the leading term $(1 + X^p)^a$ yields $\\binom{a}{b}$, while every monomial in the linear $p\\,f(X)$ term has degree congruent to $k \\not\\equiv 0 \\pmod{p}$ and vanishes identically.',
        lines: [
          {
            math: '[X^{bp}](1 + X^p)^a = \\binom{a}{b}',
            reason: 'Read off the $b$-th term directly from the binomial expansion of $(1 + X^p)^a$.',
          },
          {
            math: '\\deg\\bigl(\\text{monomial in } (1 + X^p)^{a-1} f(X)\\bigr) = mp + k \\not\\equiv 0 \\pmod{p} \\qquad (1 \\le k \\le p - 1)',
            reason: 'Multiplying $X^k$ ($1 \\le k \\le p - 1$) by powers of $X^p$ can never produce a multiple of $p$.',
          },
          {
            math: '[X^{bp}]\\bigl(ap(1 + X^p)^{a-1} f(X)\\bigr) = 0',
            reason: 'No degree-$bp$ monomial exists in the linear error term, so it contributes $0$.',
            highlight: true,
          },
        ],
        math: ['[X^{bp}](1 + X^p)^a = \\binom{a}{b}, \\qquad [X^{bp}]\\bigl(ap(1 + X^p)^{a-1} f(X)\\bigr) = 0'],
        note: 'Every monomial in $f(X)$ has degree $k \\in \\{1, \\dots, p - 1\\}$, and multiplying by $(1 + X^p)^{a-1}$ shifts degrees only by multiples of $p$, so no term in $ap(1 + X^p)^{a-1} f(X)$ has degree divisible by $p$.',
        tag: 'linear',
        chips: [{ text: 'Linear $pf(X)$ term $\\to 0$', tone: 'gold', tag: 'linear' }],
      },
      {
        label: '3. Isolate [Xᵖ](f(X)²) in the Quadratic p² Term',
        whyMove:
          'Pin down which degree inside $f(X)^2$ can match $X^{bp}$: because $f(X)$ spans degrees $1$ to $p - 1$, $f(X)^2$ spans $[2, 2p - 2]$, whose sole multiple of $p$ is $p$ itself, reducing the quadratic term to a single sum of squares.',
        lines: [
          {
            math: '2 \\le \\deg\\bigl(\\text{monomial in } f(X)^2\\bigr) \\le 2p - 2 \\implies \\text{unique multiple of } p \\text{ is } d = p',
            reason: 'Only degree $p$ inside $[2, 2p - 2]$ is divisible by $p$ and can pair with powers of $X^p$.',
          },
          {
            math: '[X^{bp}]\\bigl((1 + X^p)^{a-2} f(X)^2\\bigr) = [X^{(b-1)p}](1 + X^p)^{a-2} \\cdot [X^p]\\bigl(f(X)^2\\bigr) = \\binom{a - 2}{b - 1} [X^p]\\bigl(f(X)^2\\bigr)',
            reason: 'Match $X^p$ from $f(X)^2$ with $X^{(b-1)p}$ from $(1 + X^p)^{a-2}$.',
          },
          {
            math: '[X^p]\\bigl(f(X)^2\\bigr) = \\sum_{k=1}^{p-1} \\left(\\frac{1}{p}\\binom{p}{k}\\right)\\left(\\frac{1}{p}\\binom{p}{p - k}\\right) = \\sum_{k=1}^{p-1} \\left(\\frac{1}{p}\\binom{p}{k}\\right)^2',
            reason: 'Use symmetry $\\binom{p}{p - k} = \\binom{p}{k}$ to collapse the convolution into a sum of squares.',
            highlight: true,
          },
        ],
        math: [
          '2 \\le \\deg(f^2) \\le 2p - 2 \\implies [X^{bp}]\\bigl((1 + X^p)^{a-2} f(X)^2\\bigr) = \\binom{a - 2}{b - 1} [X^p]\\bigl(f(X)^2\\bigr)',
          '[X^p]\\bigl(f(X)^2\\bigr) = \\sum_{k=1}^{p-1} \\left(\\frac{1}{p}\\binom{p}{k}\\right)\\left(\\frac{1}{p}\\binom{p}{p - k}\\right) = \\sum_{k=1}^{p-1} \\left(\\frac{1}{p}\\binom{p}{k}\\right)^2',
        ],
        note: 'The unique multiple of $p$ in $[2, 2p - 2]$ is $p$ itself, and $\\binom{p}{p - k} = \\binom{p}{k}$ turns the convolution into a sum of squares.',
        isKeyManipulation: true,
        tag: 'quad',
        chips: [{ text: 'Unique multiple $d = p$', tone: 'violet', tag: 'quad' }],
      },
      {
        label: '4. Show [Xᵖ](f(X)²) ≡ 0 (mod p) Using p ≥ 5',
        whyMove:
          'Because the quadratic term already carries $p^2$, showing $[X^p](f(X)^2) \\equiv 0 \\pmod{p}$ suffices: reducing $\\frac{1}{p}\\binom{p}{k}$ to $\\frac{(-1)^{k-1}}{k}$ converts the sum into $\\sum k^{-2} \\equiv \\sum k^2 \\equiv 0 \\pmod{p}$ via $p \\ge 5$.',
        lines: [
          {
            math: '\\frac{1}{p}\\binom{p}{k} = \\frac{1}{k}\\binom{p - 1}{k - 1} \\equiv \\frac{(-1)^{k-1}}{k} \\pmod{p} \\qquad (1 \\le k \\le p - 1)',
            reason: 'Apply Lemma 5.11(5) (proved from the absorption identity and Lemma 5.11(2)).',
          },
          {
            math: '[X^p]\\bigl(f(X)^2\\bigr) \\equiv \\sum_{k=1}^{p-1} \\frac{1}{k^2} \\equiv \\sum_{k=1}^{p-1} k^2 = \\frac{(p - 1)p(2p - 1)}{6} \\equiv 0 \\pmod{p}',
            reason: 'Square Lemma 5.11(5), reindex via $k \\mapsto k^{-1}$ on $(\\mathbb{Z}/p\\mathbb{Z})^\\times$, and use $\\gcd(6, p) = 1$ since $p \\ge 5$.',
          },
          {
            math: '\\binom{a}{2} p^2 \\binom{a - 2}{b - 1} [X^p]\\bigl(f(X)^2\\bigr) \\equiv 0 \\pmod{p^3} \\implies \\binom{ap}{bp} \\equiv \\binom{a}{b} \\pmod{p^3}',
            reason: 'Multiplying $p \\mid [X^p](f(X)^2)$ by $p^2$ clears the third term modulo $p^3$, completing Ljunggren’s congruence.',
            highlight: true,
          },
        ],
        math: [
          '\\frac{1}{p}\\binom{p}{k} = \\frac{1}{k}\\binom{p - 1}{k - 1} \\equiv \\frac{(-1)^{k-1}}{k} \\pmod{p}',
          '[X^p]\\bigl(f(X)^2\\bigr) \\equiv \\sum_{k=1}^{p-1} \\frac{1}{k^2} \\equiv \\sum_{k=1}^{p-1} k^2 = \\frac{(p - 1)p(2p - 1)}{6} \\equiv 0 \\pmod{p}',
        ],
        note: 'Since $p \\ge 5$ gives $\\gcd(6, p) = 1$, combining Lemma 5.11(2) and (5) with the inversion bijection $k \\mapsto k^{-1}$ on $(\\mathbb{Z}/p\\mathbb{Z})^\\times$ yields $[X^p](f(X)^2) \\equiv 0 \\pmod{p}$.\n\nMultiplying by $\\binom{a}{2}p^2$ makes the entire third term divisible by $p^3$, yielding $\\binom{ap}{bp} \\equiv \\binom{a}{b} \\pmod{p^3}$.',
        tag: 'kill',
        chips: [{ text: '$\\binom{ap}{bp} \\equiv \\binom{a}{b} \\pmod{p^3}$', tone: 'green', tag: 'kill' }],
      },
    ],
    takeaway:
      'Lifting $(1 + X)^{ap} = ((1 + X^p) + p\\,f(X))^a$ modulo $p^3$ eliminates the linear $p\\,f(X)$ term by degree ($p \\nmid \\deg$) and the quadratic $p^2 f(X)^2$ term via $\\sum_{k=1}^{p-1} k^{-2} \\equiv 0 \\pmod{p}$ for $p \\ge 5$.',
    pitfall:
      'Do not extend Ljunggren’s congruence to $p = 2$ or $p = 3$: the condition $p \\ge 5$ is forced by $\\gcd(6, p) = 1$ in $\\sum_{k=1}^{p-1} k^2 = \\frac{(p - 1)p(2p - 1)}{6} \\equiv 0 \\pmod{p}$.\n\nIndeed, at $p = 3$ we get $\\binom{6}{3} = 20 \\not\\equiv 2 = \\binom{2}{1} \\pmod{27}$, and at $p = 2$ we get $\\binom{4}{2} = 6 \\not\\equiv 2 \\pmod{8}$.',
    relations: [
      { kind: 'requires', target: '5/lem-5.11' },
      { kind: 'generalizes', target: '5/thm-5.12' },
    ],
  },
  {
    id: 'l3.5',
    chapter: 5,
    badge: 'L3.5',
    title: "Lerch's Power–Wilson Congruence",
    kind: 'L3',
    stage: 'L3',
    mode: 'algebraic',
    priority: 'essential',
    page: 206,
    statement:
      'Prove that for every odd prime $p$, $\\sum_{k=1}^{p-1} k^{p-1} \\equiv p + (p - 1)! \\pmod{p^2}$.',
    hint:
      'Define the Fermat quotients $q_p(k)$ via $k^{p-1} = 1 + p\\,q_p(k)$ and the Wilson quotient $w_p$ via $(p - 1)! = -1 + p\\,w_p$. Evaluate $\\bigl((p - 1)!\\bigr)^{p-1} \\pmod{p^2}$ in two different ways to equate $\\sum q_p(k)$ with $w_p$.',
    keyIdea:
      'Modulo $p$, the congruence reduces to $(p - 1) \\equiv 0 + (-1) \\pmod{p}$, which already holds by Fermat and Wilson.\n\nTo capture the next digit modulo $p^2$, introduce the Fermat quotients $k^{p-1} = 1 + p\\,q_p(k)$ and Wilson quotient $(p - 1)! = -1 + p\\,w_p$, then connect their sum and product by evaluating $((p - 1)!)^{p-1} \\bmod p^2$ in two ways.',
    steps: [
      {
        label: '1. Express Power Sum via Fermat Quotients qₚ(k)',
        whyMove:
          'Introduce the integer Fermat quotients $q_p(k) = (k^{p-1} - 1)/p$: modulo $p$ both sides already agree, so writing $k^{p-1} = 1 + p\\,q_p(k)$ isolates the mod-$p^2$ remainder linearly in $\\sum q_p(k)$.',
        lines: [
          {
            math: 'q_p(k) := \\frac{k^{p-1} - 1}{p}; \\qquad p \\mid (k^{p-1} - 1) \\implies q_p(k) \\in \\mathbb{Z} \\qquad (1 \\le k \\le p - 1)',
            reason: 'Fermat’s Little Theorem (Thm 5.1(a)) guarantees that every Fermat quotient $q_p(k)$ is an integer.',
          },
          {
            math: 'k^{p-1} = 1 + p\\,q_p(k) \\implies \\sum_{k=1}^{p-1} k^{p-1} = (p - 1) + p\\sum_{k=1}^{p-1} q_p(k)',
            reason: 'Sum over $k = 1, \\dots, p - 1$ to express the power sum directly in terms of $p\\sum q_p(k)$.',
            highlight: true,
          },
        ],
        math: ['q_p(k) := \\frac{k^{p-1} - 1}{p} \\in \\mathbb{Z} \\implies k^{p-1} = 1 + p\\,q_p(k) \\implies \\sum_{k=1}^{p-1} k^{p-1} = (p - 1) + p\\sum_{k=1}^{p-1} q_p(k)'],
        note: 'Because Fermat’s Little Theorem ensures $p \\mid (k^{p-1} - 1)$ for every $1 \\le k \\le p - 1$, each Fermat quotient $q_p(k)$ is an integer, expressing the power sum linearly in $\\sum_{k=1}^{p-1} q_p(k)$ modulo $p^2$.',
        tag: 'fquot',
        chips: [{ text: '$k^{p-1} = 1 + p\\,q_p(k)$', tone: 'blue', tag: 'fquot' }],
      },
      {
        label: '2. First Expansion of the (p − 1)-th Power of (p − 1)! mod p²',
        whyMove:
          'Evaluate $((p - 1)!)^{p-1}$ modulo $p^2$ as the product $\\prod (1 + p\\,q_p(k))$: multiplying linear terms $1 + p\\,q_p(k)$ modulo $p^2$ turns a product into a sum, bridging $(p - 1)!$ directly to $\\sum q_p(k)$.',
        lines: [
          {
            math: '\\bigl((p - 1)!\\bigr)^{p-1} = \\prod_{k=1}^{p-1} k^{p-1} = \\prod_{k=1}^{p-1} \\bigl(1 + p\\,q_p(k)\\bigr)',
            reason: 'Distribute the exponent $p - 1$ over $(p - 1)!$ and substitute $k^{p-1} = 1 + p\\,q_p(k)$.',
          },
          {
            math: '\\prod_{k=1}^{p-1} \\bigl(1 + p\\,q_p(k)\\bigr) \\equiv 1 + p\\sum_{k=1}^{p-1} q_p(k) \\pmod{p^2}',
            reason: 'Every product of two or more $p\\,q_p(k)$ terms is divisible by $p^2$ and drops out modulo $p^2$.',
            highlight: true,
          },
        ],
        math: ['\\bigl((p - 1)!\\bigr)^{p-1} = \\prod_{k=1}^{p-1} \\bigl(1 + p\\,q_p(k)\\bigr) \\equiv 1 + p\\sum_{k=1}^{p-1} q_p(k) \\pmod{p^2}'],
        note: 'All cross-products of two or more $p\\,q_p(k)$ terms carry at least $p^2$ and vanish modulo $p^2$.',
        isKeyManipulation: true,
        tag: 'exp1',
        chips: [{ text: 'Product $\\to 1 + p\\sum q_p(k)$', tone: 'gold', tag: 'exp1' }],
      },
      {
        label: '3. Second Expansion Using Wilson Quotient wₚ',
        whyMove:
          'Expand the same quantity $((p - 1)!)^{p-1}$ a second way using the Wilson quotient $(p - 1)! = -1 + p\\,w_p$: applying the Binomial Theorem modulo $p^2$ expresses it linearly in $w_p$, ready to equate with Step 2.',
        lines: [
          {
            math: 'w_p := \\frac{(p - 1)! + 1}{p} \\in \\mathbb{Z} \\implies (p - 1)! = -1 + p\\,w_p',
            reason: 'Wilson’s Theorem (Thm 5.4) guarantees $p \\mid ((p - 1)! + 1)$, so $w_p$ is an integer.',
          },
          {
            math: '\\bigl((p - 1)!\\bigr)^{p-1} = (-1 + p\\,w_p)^{p-1} \\equiv (-1)^{p-1} + (p - 1)(-1)^{p-2} p\\,w_p \\pmod{p^2}',
            reason: 'Truncate the binomial expansion after the linear term since $(p\\,w_p)^j \\equiv 0 \\pmod{p^2}$ for $j \\ge 2$.',
          },
          {
            math: 'p \\text{ odd} \\implies (-1)^{p-1} = 1,\\; (-1)^{p-2} = -1 \\implies (-1 + p\\,w_p)^{p-1} \\equiv 1 - (p - 1)p\\,w_p \\equiv 1 + p\\,w_p \\pmod{p^2}',
            reason: 'Use $p$ odd and simplify $-(p - 1)p\\,w_p = p\\,w_p - p^2 w_p \\equiv p\\,w_p \\pmod{p^2}$.',
            highlight: true,
          },
        ],
        math: [
          '(p - 1)! = -1 + p\\,w_p \\qquad \\left(w_p := \\frac{(p - 1)! + 1}{p} \\in \\mathbb{Z}\\right)',
          '(-1 + p\\,w_p)^{p-1} \\equiv (-1)^{p-1} + (p - 1)(-1)^{p-2} p\\,w_p = 1 - (p - 1)p\\,w_p \\equiv 1 + p\\,w_p \\pmod{p^2}',
        ],
        note: 'Because $p$ is odd, $p - 1$ is even and $p - 2$ is odd, and $-(p - 1)p\\,w_p = p\\,w_p - p^2 w_p \\equiv p\\,w_p \\pmod{p^2}$.',
        tag: 'exp2',
        chips: [{ text: '$(-1 + p\\,w_p)^{p-1} \\equiv 1 + p\\,w_p$', tone: 'violet', tag: 'exp2' }],
      },
      {
        label: '4. Equate Both Expansions and Substitute Back',
        lines: [
          {
            math: '1 + p\\sum_{k=1}^{p-1} q_p(k) \\equiv 1 + p\\,w_p \\pmod{p^2} \\implies p\\sum_{k=1}^{p-1} q_p(k) \\equiv p\\,w_p = (p - 1)! + 1 \\pmod{p^2}',
            reason: 'Equate Steps 2 and 3, cancel $1$, and rewrite $p\\,w_p = (p - 1)! + 1$.',
          },
          {
            math: '\\sum_{k=1}^{p-1} k^{p-1} = (p - 1) + p\\sum_{k=1}^{p-1} q_p(k) \\equiv (p - 1) + (p - 1)! + 1 = p + (p - 1)! \\pmod{p^2}',
            reason: 'Substitute into Step 1 to establish Lerch’s congruence modulo $p^2$.',
            highlight: true,
          },
        ],
        math: [
          'p\\sum_{k=1}^{p-1} q_p(k) \\equiv p\\,w_p = (p - 1)! + 1 \\pmod{p^2}',
          '\\sum_{k=1}^{p-1} k^{p-1} \\equiv (p - 1) + (p - 1)! + 1 = p + (p - 1)! \\pmod{p^2}',
        ],
        note: 'Equating Steps 2 and 3 and cancelling $1$ gives $p\\sum_{k=1}^{p-1} q_p(k) \\equiv p\\,w_p = (p - 1)! + 1 \\pmod{p^2}$; substituting this back into Step 1 yields $\\sum_{k=1}^{p-1} k^{p-1} \\equiv (p - 1) + (p - 1)! + 1 = p + (p - 1)! \\pmod{p^2}$.',
        tag: 'equate',
        chips: [{ text: '$\\sum k^{p-1} \\equiv p + (p - 1)! \\pmod{p^2}$', tone: 'green', tag: 'equate' }],
      },
    ],
    takeaway:
      'Whenever a mod-$p^2$ identity mixes $\\sum_{k=1}^{p-1} k^{p-1}$ with $(p - 1)!$, write $k^{p-1} = 1 + p\\,q_p(k)$ and $(p - 1)! = -1 + p\\,w_p$, then equate two expansions of $((p - 1)!)^{p-1} \\bmod p^2$.',
    pitfall:
      'Do not drop the hypothesis that $p$ is odd: at $p = 2$, the exponent $p - 1 = 1$ is odd so $(-1)^{p-1} = -1 \\neq +1$, and indeed $1^1 = 1 \\not\\equiv 3 = 2 + 1! \\pmod{4}$.\n\nAlso watch the double negative in $(p - 1)(-1)^{p-2} p\\,w_p = -(p - 1)p\\,w_p \\equiv +p\\,w_p \\pmod{p^2}$: missing that sign flip turns $p + (p - 1)!$ into $p - 2 - (p - 1)!$.',
    relations: [
      { kind: 'requires', target: '5/thm-5.1' },
      { kind: 'requires', target: '5/thm-5.4' },
    ],
  },
];
