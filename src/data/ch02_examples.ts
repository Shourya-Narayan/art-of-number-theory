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
    hint:
      'Add and subtract $4n^2$ to rewrite $n^4 + 4$ as a difference of two squares (Theorem 2.15(3)). Since a prime cannot equal a product of two integers greater than $1$, pin down when the smaller factor equals $1$.',
    keyIdea:
      'A quartic of the form $n^4 + 4$ has the exact shape $a^4 + 4b^4$ with $a = n$ and $b = 1$, pointing straight to Sophie Germain\'s identity in Thm 2.15(3). Once factored into two positive integers, primality forces the smaller factor to equal $1$.',
    steps: [
      {
        label: '1. Factor n⁴ + 4 via Sophie Germain',
        whyMove: 'Spot $n^4 + 4 = n^4 + 4 \\cdot 1^4$ and add and subtract $4n^2$ (Thm 2.15(3)) so the quartic becomes a difference of squares.',
        lines: [
          {
            math: 'n^4 + 4 = (n^4 + 4n^2 + 4) - 4n^2 = (n^2 + 2)^2 - (2n)^2',
            reason: 'Completing the middle term creates a difference of squares.',
          },
          {
            math: '= (n^2 - 2n + 2)(n^2 + 2n + 2) = \\bigl((n - 1)^2 + 1\\bigr)\\bigl((n + 1)^2 + 1\\bigr)',
            reason: 'Completing the square inside each quadratic shows both factors are strictly positive for all $n \\ge 1$.',
            highlight: true,
          },
        ],
        math: ['n^4 + 4 = (n^2 - 2n + 2)(n^2 + 2n + 2) = \\bigl((n - 1)^2 + 1\\bigr)\\bigl((n + 1)^2 + 1\\bigr)'],
        note: 'Applying Sophie Germain (Thm 2.15(3)) with $a = n, b = 1$ splits $n^4 + 4$ into two positive integer factors $((n - 1)^2 + 1)$ and $((n + 1)^2 + 1) \\ge 5$.',
        isKeyManipulation: true,
        tag: 'sg217-fact',
        chips: [{ text: '$((n-1)^2+1)((n+1)^2+1)$', tone: 'gold', tag: 'sg217-fact' }],
      },
      {
        label: '2. Force the smaller factor to equal 1',
        whyMove: 'By Def 2.1, a product of two positive integers is prime only when the smaller factor collapses to $1$ and the larger factor is prime.',
        lines: [
          {
            math: 'n \\ge 2 \\implies (n - 1)^2 + 1 \\ge 2 \\;\\land\\; (n + 1)^2 + 1 \\ge 10 \\implies n^4 + 4 \\text{ is composite}',
            reason: 'Both factors strictly exceed $1$, so no $n \\ge 2$ can produce a prime.',
          },
          {
            math: '(n - 1)^2 + 1 = 1 \\iff (n - 1)^2 = 0 \\iff n = 1 \\implies 1^4 + 4 = 5 \\text{ (prime)}',
            reason: 'Only $n = 1$ collapses the smaller factor to $1$, and checking $5$ confirms it is prime.',
            highlight: true,
          },
        ],
        math: ['(n - 1)^2 + 1 = 1 \\iff (n - 1)^2 = 0 \\iff n = 1 \\quad (1^4 + 4 = 5 \\text{ is prime})'],
        note: 'Primality forces the smaller factor $(n - 1)^2 + 1$ to equal $1$, yielding $n = 1$ as the unique positive integer with $n^4 + 4$ prime (giving $5$).',
        tag: 'sg217-n1',
        chips: [{ text: '$n = 1 \\implies p = 5$', tone: 'blue', tag: 'sg217-n1' }],
      },
      {
        label: '3. Part (b): rule out p - 4 = q⁴ for primes',
        lines: [
          {
            math: 'p - 4 = q^4 \\iff p = q^4 + 4',
            reason: 'Isolate $p$ to match the exact form from part (a).',
          },
          {
            math: 'q \\text{ prime} \\implies q \\ge 2 \\xrightarrow{\\text{part (a)}} q^4 + 4 \\text{ is composite} \\implies \\text{no prime } p',
            reason: 'Because $1$ is not prime (Def 2.1), $q \\ge 2$ always lands in the composite range.',
            highlight: true,
          },
        ],
        math: ['p - 4 = q^4 \\implies p = q^4 + 4 \\quad (q \\text{ prime} \\implies q \\ge 2 \\implies p \\text{ composite})'],
        note: 'Since every prime $q$ satisfies $q \\ge 2$, part (a) forces $p = q^4 + 4$ to be composite, so no prime pair $(p, q)$ satisfies $p - 4 = q^4$.',
        tag: 'sg217-b',
        chips: [{ text: '$q \\ge 2 \\implies q^4 + 4 \\text{ composite}$', tone: 'green', tag: 'sg217-b' }],
      },
    ],
    altSolutions: [
      {
        title: "Alt: Gaussian Integer Factorization in ℤ[i] (Origin of Sophie Germain)",
        summary: "Factor $n^4 + 4$ over the Gaussian integers $\\mathbb{Z}[i]$ into four linear factors and take complex-conjugate norms to derive both integer factors naturally.",
        steps: [
          {
            label: "1. Split n⁴ + 4 into conjugate Gaussian factors",
            lines: [
              {
                math: "n^4 + 4 = (n^2)^2 - (2i)^2 = (n^2 + 2i)(n^2 - 2i)",
                reason: "Rewrite $+4 = -(2i)^2$ to split $n^4 + 4$ over $\\mathbb{Z}[i]$.",
              },
            ],
            math: [
              "n^4 + 4 = (n^2 + 2i)(n^2 - 2i)"
            ],
            note: "Treating $4 = -(2i)^2$ turns $n^4 + 4$ immediately into a difference of squares over $\\mathbb{Z}[i]$. Because $2i = (1 + i)^2$, each quadratic factor splits further into linear Gaussian factors.",
            tag: "we-2.17-alt-1",
            chips: [
              {
                text: "$2i = (1 + i)^2$ in $\\mathbb{Z}[i]$",
                tone: "blue",
                tag: "we-2.17-alt-1"
              }
            ]
          },
          {
            label: "2. Factor n² + 2i and pair each factor with its conjugate",
            lines: [
              {
                math: "n^2 + 2i = n^2 - (1 - i)^2 = (n - 1 + i)(n + 1 - i)",
                reason: "Check $(1 - i)^2 = 1 - 2i + i^2 = -2i$.",
              },
              {
                math: "n^4 + 4 = |n - 1 + i|^2 \\cdot |n + 1 - i|^2 = \\bigl((n - 1)^2 + 1\\bigr)\\bigl((n + 1)^2 + 1\\bigr)",
                reason: "Multiplying by the conjugate $n^2 - 2i$ pairs each linear factor with its conjugate into positive integer norms.",
                highlight: true,
              },
            ],
            math: [
              "n^2 + 2i = n^2 - (1 - i)^2 = (n - 1 + i)(n + 1 - i)",
              "n^4 + 4 = |n - 1 + i|^2 \\cdot |n + 1 - i|^2 = \\bigl((n - 1)^2 + 1\\bigr)\\bigl((n + 1)^2 + 1\\bigr)"
            ],
            note: "Because $n$ is real, $n^2 - 2i$ is the complex conjugate of $n^2 + 2i$, so its roots are the conjugates of $n \\pm (1 - i)$. Re-pairing conjugate roots recovers Sophie Germain's two real quadratics without guessing the $+4n^2 - 4n^2$ completion, and replacing $1$ by $b$ generalizes directly to $a^4 + 4b^4$.",
            isKeyManipulation: true,
            tag: "we-2.17-alt-2",
            chips: [
              {
                text: "Norms yield integer factors",
                tone: "violet",
                tag: "we-2.17-alt-2"
              }
            ]
          },
          {
            label: "3. Read off primality directly from the norm sizes",
            lines: [
              {
                math: "n \\ge 2 \\implies (n - 1)^2 + 1 \\ge 2 \\;\\land\\; (n + 1)^2 + 1 \\ge 10 \\implies n^4 + 4 \\text{ composite}",
                reason: "Only $n = 1$ makes the smaller norm equal $1$ (giving $5$), and every prime $q \\ge 2$ fails.",
                highlight: true,
              },
            ],
            math: [
              "n \\ge 2 \\implies (n - 1)^2 + 1 \\ge 2 \\text{ and } (n + 1)^2 + 1 \\ge 10 \\implies n^4 + 4 \\text{ composite}"
            ],
            note: "Once expressed as a product of two norms, $(n - 1)^2 + 1 = 1$ holds only at $n = 1$ (giving $5$), and every prime $q \\ge 2$ forces $q^4 + 4$ composite, finishing both parts.",
            tag: "we-2.17-alt-3",
            chips: [
              {
                text: "Unique prime at $n = 1$",
                tone: "green",
                tag: "we-2.17-alt-3"
              }
            ]
          }
        ]
      }
    ],
    takeaway:
      'Whenever an expression has the shape $A^4 + 4B^4$ (such as $n^4 + 4$ or $4^m + m^4$ for odd $m$), Sophie Germain\'s factorization reduces primality to checking when the smaller factor can equal $1$.',
    pitfall:
      'A polynomial factorization $P(n) = A(n)B(n)$ does not automatically prove $P(n)$ is composite for every $n$: you must check whether either factor can equal $\\pm 1$. Here $(n - 1)^2 + 1 = 1$ at $n = 1$ produces the prime $1^4 + 4 = 5$, which is why part (b) relies on $q \\ge 2$.',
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
    hint:
      'In (a), test $n = 2, 3$ to spot a quadratic factor, then add and subtract $n^3$ to expose $n^2 + n + 1$. In (b), write $27{,}000{,}001 = 300^3 + 1$ and look for a difference of squares inside the quadratic cofactor.',
    keyIdea:
      'In part (a), testing small values like $n = 2 \\mapsto 49 = 7 \\cdot 7$ and $n = 3 \\mapsto 325 = 13 \\cdot 25$ points straight to $n^2 + n + 1$ as a universal divisor, which separates cleanly once $n^5 + n^4 + 1$ is split into $(n^5 + n^4 + n^3) - (n^3 - 1)$.\n\nIn part (b), recognizing $27{,}000{,}001 = 300^3 + 1$ starts with a sum of cubes, and $300 = 3 \\cdot 10^2$ puts the remaining quadratic factor into difference-of-squares form.',
    steps: [
      {
        label: '1. Part (a): factor out n² + n + 1',
        whyMove: 'Notice $n^5 + n^4$ is missing $n^3$ to form $n^3(n^2 + n + 1)$. Adding and subtracting $n^3$ creates $-(n^3 - 1)$, which also shares the factor $n^2 + n + 1$.',
        lines: [
          {
            math: 'n^5 + n^4 + 1 = (n^5 + n^4 + n^3) - (n^3 - 1)',
            reason: 'Add and subtract $n^3$ to expose two blocks divisible by $n^2 + n + 1$.',
          },
          {
            math: '= n^3(n^2 + n + 1) - (n - 1)(n^2 + n + 1) = (n^2 + n + 1)(n^3 - n + 1)',
            reason: 'Apply $n^3 - 1 = (n - 1)(n^2 + n + 1)$ (Thm 2.15(2)) and pull out $n^2 + n + 1$.',
            highlight: true,
          },
          {
            math: 'n \\ge 2 \\implies n^2 + n + 1 \\ge 7 > 1 \\;\\land\\; n^3 - n + 1 = n(n^2 - 1) + 1 \\ge 7 > 1',
            reason: 'Verify both integer factors strictly exceed $1$, proving $n^5 + n^4 + 1$ is composite for every $n > 1$.',
          },
        ],
        math: [
          'n^5 + n^4 + 1 = (n^5 + n^4 + n^3) - (n^3 - 1) = n^3(n^2 + n + 1) - (n - 1)(n^2 + n + 1)',
          '= (n^2 + n + 1)(n^3 - n + 1)',
        ],
        note: 'Adding and subtracting $n^3$ factors $n^5 + n^4 + 1 = (n^2 + n + 1)(n^3 - n + 1)$, and for every $n \\ge 2$ both factors are at least $7$, proving compositeness.',
        isKeyManipulation: true,
        tag: 'cyc-a',
        chips: [{ text: '$(n^2+n+1)(n^3-n+1)$', tone: 'gold', tag: 'cyc-a' }],
      },
      {
        label: '2. Part (b): apply sum of cubes to 300³ + 1',
        whyMove: 'Spot $27{,}000{,}000 = 27 \\cdot 10^6 = (3 \\cdot 100)^3 = 300^3$, then apply sum of cubes (Thm 2.15(2)).',
        lines: [
          {
            math: '27{,}000{,}001 = 300^3 + 1 = (300 + 1)(300^2 - 300 + 1) = 301 \\cdot 89{,}701',
            reason: 'Factor $a^3 + 1 = (a + 1)(a^2 - a + 1)$ at $a = 300$.',
          },
          {
            math: '301 = 7 \\cdot 43 \\qquad (\\lfloor\\sqrt{43}\\rfloor = 6,\\; 2, 3, 5 \\nmid 43 \\implies 43 \\text{ prime})',
            reason: 'Check small primes on $301 = 280 + 21 = 7 \\cdot 43$; both $7$ and $43$ are prime.',
            highlight: true,
          },
        ],
        math: ['27{,}000{,}001 = 300^3 + 1 = (300 + 1)(300^2 - 300 + 1) = 301 \\cdot 89{,}701', '301 = 7 \\cdot 43'],
        note: 'Sum of cubes splits $27{,}000{,}001 = 301 \\cdot 89{,}701 = 7 \\cdot 43 \\cdot 89{,}701$, leaving the large cofactor $89{,}701 = 300^2 - 300 + 1$ to test.',
        tag: 'cyc-cube',
        chips: [{ text: '$300^3 + 1 = 301 \\cdot 89701$', tone: 'blue', tag: 'cyc-cube' }],
      },
      {
        label: '3. Aurifeuillean difference of squares on x = 3t²',
        whyMove: 'Notice that $x = 300 = 3 \\cdot 10^2$ makes $3x = 30^2$ a perfect square, so completing the square upward turns $x^2 - x + 1$ into the difference of squares $(x + 1)^2 - 3x$.',
        lines: [
          {
            math: 'x^2 - x + 1 = (x^2 + 2x + 1) - 3x = (x + 1)^2 - 3x',
            reason: 'Adding and subtracting $3x$ turns $x^2 - x + 1$ into $(x + 1)^2 - (3t)^2$ whenever $x = 3t^2$.',
          },
          {
            math: 'x = 300 = 3(10)^2 \\implies 89{,}701 = 301^2 - 30^2 = (301 - 30)(301 + 30) = 271 \\cdot 331',
            reason: 'Difference of squares factors $89{,}701$ instantly into $271 \\cdot 331$.',
            highlight: true,
          },
        ],
        math: [
          'x = 3t^2 \\implies x^2 - x + 1 = (x + 1)^2 - 3x = (3t^2 + 1)^2 - (3t)^2',
          't = 10:\\quad 89{,}701 = 301^2 - 30^2 = (301 - 30)(301 + 30) = 271 \\cdot 331',
        ],
        note: 'Because $300 = 3 \\cdot 10^2$, rewriting $x^2 - x + 1 = (x + 1)^2 - 3x$ exposes $89{,}701 = 301^2 - 30^2 = 271 \\cdot 331$ in one step.',
        isKeyManipulation: true,
        tag: 'cyc-auri',
        chips: [{ text: '$89701 = 301^2 - 30^2 = 271\\cdot 331$', tone: 'gold', tag: 'cyc-auri' }],
      },
      {
        label: '4. Certify primality of 271 and 331',
        lines: [
          {
            math: '271:\\; \\lfloor\\sqrt{271}\\rfloor = 16 \\; (p \\le 13); \\quad 271 = 7(38) + 5 = 11(24) + 7 = 13(20) + 11',
            reason: 'Digits rule out $2, 3, 5$; checking $7, 11, 13$ certifies $271$ prime (Thm 2.4).',
          },
          {
            math: '331:\\; \\lfloor\\sqrt{331}\\rfloor = 18 \\; (p \\le 17); \\quad 331 = 7(47) + 2 = 11(30) + 1 = 13(25) + 6 = 17(19) + 8',
            reason: 'Digits rule out $2, 3, 5$; checking $7, 11, 13, 17$ certifies $331$ prime (Thm 2.4).',
          },
          {
            math: '27{,}000{,}001 = 7 \\cdot 43 \\cdot 271 \\cdot 331',
            reason: 'All four factors are verified primes in canonical ascending order.',
            highlight: true,
          },
        ],
        math: [
          '\\lfloor\\sqrt{271}\\rfloor = 16 \\; (p \\le 13), \\qquad \\lfloor\\sqrt{331}\\rfloor = 18 \\; (p \\le 17)',
          '27{,}000{,}001 = 7 \\cdot 43 \\cdot 271 \\cdot 331',
        ],
        note: 'Verifying $271$ up to $13$ and $331$ up to $17$ via Theorem 2.4 confirms the complete prime factorization $27{,}000{,}001 = 7 \\cdot 43 \\cdot 271 \\cdot 331$.',
        tag: 'cyc-done',
        chips: [{ text: '$7 \\cdot 43 \\cdot 271 \\cdot 331$', tone: 'green', tag: 'cyc-done' }],
      },
    ],
    takeaway:
      'Two algebraic patterns worth keeping in mind: $n^{3a+2} + n^{3b+1} + 1$ ($a, b \\in \\mathbb{Z}_{\\ge 0}$) is divisible by $n^2 + n + 1$, and whenever $x = 3t^2$, the quadratic $x^2 - x + 1 = (x + 1)^2 - (3t)^2$ factors as a difference of squares.',
    pitfall:
      'In complete factorization problems, do not stop at $301 \\cdot 89{,}701$ just because small primes miss $89{,}701$: whenever $x^2 - x + 1$ has $x = 3t^2$, it splits further as $(3t^2 + 1)^2 - (3t)^2$, and you still must certify that the final factors ($271$ and $331$) are prime up to their square roots.',
    relations: [
      { kind: 'requires', target: '2/thm-2.15' },
      { kind: 'requires', target: '2/thm-2.4' },
    ],
  },
  {
    id: 'we-2.19',
    chapter: 2,
    badge: 'WE 2.19',
    title: 'Russia 1995 / Titu Intro #9: Revisit of Worked Example 1.23 via SFFT and vₚ',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    source: 'Russia 1995 / Titu 104 Intro #9',
    priority: 'essential',
    page: 73,
    statement:
      'Prove that if $m, n \\in \\mathbb{Z}_{>0}$ satisfy $\\operatorname{lcm}(m, n) + \\gcd(m, n) = m + n$, then one of $m, n$ divides the other (and conversely, every such pair satisfies the equation).',
    hint:
      'Write $m = dx$ and $n = dy$ with $d = \\gcd(m, n)$ and $\\gcd(x, y) = 1$, then divide out $d$ to obtain an equation in $x$ and $y$ alone. Apply Simon’s Favorite Factoring Trick (or compare $v_p$ at each prime).',
    keyIdea:
      'Whenever an equation mixes $\\gcd(m, n)$, $\\operatorname{lcm}(m, n)$, and linear terms $m + n$, the standard opening move is to write $m = dx$ and $n = dy$ with $d = \\gcd(m, n)$ and $\\gcd(x, y) = 1$, which removes both $\\gcd$ and $\\operatorname{lcm}$ and leaves a bilinear equation in $x, y$.',
    steps: [
      {
        label: '1. Normalize by d = gcd(m, n)',
        whyMove: 'Factor out $d = \\gcd(m, n)$ so both $\\gcd(m, n) = d$ and $\\operatorname{lcm}(m, n) = dxy$ turn into plain algebraic expressions.',
        lines: [
          {
            math: 'd := \\gcd(m, n) > 0, \\qquad m = dx,\\; n = dy \\quad (x, y \\in \\mathbb{Z}_{>0},\\; \\gcd(x, y) = 1)',
            reason: 'Normalize $(m, n)$ via Thm 1.8(b).',
          },
          {
            math: '\\operatorname{lcm}(m, n) = \\frac{mn}{d} = \\frac{(dx)(dy)}{d} = dxy',
            reason: 'By Thm 2.13(4) (or Thm 1.11(b)), every term in the equation now carries a factor of $d$.',
            highlight: true,
          },
        ],
        math: ['d = \\gcd(m, n), \\quad m = dx,\\; n = dy \\;(\\gcd(x, y) = 1), \\quad \\operatorname{lcm}(m, n) = dxy'],
        note: 'Substituting $m = dx, n = dy$ ($\\gcd(x, y) = 1$) eliminates $\\gcd$ and $\\operatorname{lcm}$ and turns the equation into pure algebra in $d, x, y$.',
        tag: 'r95-norm',
        chips: [{ text: '$\\operatorname{lcm} = dxy$', tone: 'blue', tag: 'r95-norm' }],
      },
      {
        label: '2. Cancel d > 0 and factor by SFFT',
        whyMove: 'Divide out $d > 0$ to expose the bilinear form $xy - x - y = -1$, then add $1$ to factor by SFFT (Thm 2.15(1)).',
        lines: [
          {
            math: 'dxy + d = dx + dy \\xleftrightarrow{\\div d} xy + 1 = x + y',
            reason: 'Since $d > 0$, dividing both sides by $d$ is a full equivalence.',
          },
          {
            math: 'xy - x - y + 1 = 0 \\iff (x - 1)(y - 1) = 0',
            reason: 'SFFT (Thm 2.15(1)) splits the left side cleanly into two linear factors.',
            highlight: true,
          },
        ],
        math: ['dxy + d = dx + dy \\iff xy - x - y = -1 \\iff (x - 1)(y - 1) = 0'],
        note: 'Dividing by $d > 0$ and factoring via SFFT turns the entire equation into $(x - 1)(y - 1) = 0$, with every step reversible.',
        isKeyManipulation: true,
        tag: 'r95-sfft',
        chips: [{ text: '$(x - 1)(y - 1) = 0$', tone: 'gold', tag: 'r95-sfft' }],
      },
      {
        label: '3. Conclude divisibility in both directions',
        lines: [
          {
            math: 'x = 1 \\iff m = d = \\gcd(m, n) \\iff m \\mid n',
            reason: 'Remember $x = m/d$, so $x = 1$ means $m = d$ (not $m = 1$).',
          },
          {
            math: 'y = 1 \\iff n = d = \\gcd(m, n) \\iff n \\mid m',
            reason: 'Because every step is an equivalence, both forward and converse directions are proved at once.',
            highlight: true,
          },
        ],
        math: ['x = 1 \\iff m = d \\mid n, \\qquad y = 1 \\iff n = d \\mid m'],
        note: 'Thus $\\operatorname{lcm}(m, n) + \\gcd(m, n) = m + n$ holds if and only if $m \\mid n$ or $n \\mid m$.',
        tag: 'r95-done',
        chips: [{ text: '$m \\mid n \\text{ or } n \\mid m$', tone: 'green', tag: 'r95-done' }],
      },
    ],
    altSolutions: [
      {
        title: 'Alt: Product-fixed inequality via gcd and lcm bounds',
        summary: 'Compares {g, L} and {m, n} directly using g ≤ min(m, n) and gL = mn.',
        steps: [
          {
            label: '1. Compare exponents via Theorem 2.13(3)',
            lines: [
              {
                math: 'g := \\gcd(m, n),\\; L := \\operatorname{lcm}(m, n) \\implies g \\le \\min(m, n),\\; L \\ge \\max(m, n),\\; gL = mn',
                reason: 'At every prime $p$, $\\{v_p(g), v_p(L)\\} = \\{v_p(m), v_p(n)\\}$, and Thm 2.13(4) gives $gL = mn$.',
              },
            ],
            math: ['\\{v_p(g), v_p(L)\\} = \\{v_p(m), v_p(n)\\} \\implies g \\le \\min(m, n),\\; L \\ge \\max(m, n)'],
            note: 'Write $g = \\gcd(m, n)$ and $L = \\operatorname{lcm}(m, n)$. At every prime $p$, $\\{v_p(g), v_p(L)\\} = \\{v_p(m), v_p(n)\\}$, so $g \\le \\min(m, n)$, $L \\ge \\max(m, n)$, and $gL = mn$ by Theorem 2.13(4).',
            tag: 'r95-alt1',
          },
          {
            label: '2. Factor the nonnegative difference (L + g) - (m + n)',
            lines: [
              {
                math: '(L + g) - (m + n) = \\frac{mn}{g} + g - m - n = \\frac{mn - mg - ng + g^2}{g} = \\frac{(m - g)(n - g)}{g} \\ge 0',
                reason: 'Because $m \\ge g > 0$ and $n \\ge g > 0$, both numerator factors are nonnegative.',
                highlight: true,
              },
            ],
            math: ['(L + g) - (m + n) = \\frac{mn}{g} + g - m - n = \\frac{(m - g)(n - g)}{g} \\ge 0'],
            note: 'Substituting $L = mn/g$ gives $(L + g) - (m + n) = (m - g)(n - g)/g \\ge 0$. Since $m \\ge g$ and $n \\ge g$, equality holds if and only if $g = m$ (so $m \\mid n$) or $g = n$ (so $n \\mid m$).',
            isKeyManipulation: true,
            tag: 'r95-alt2',
            chips: [{ text: '$\\frac{(m-g)(n-g)}{g} \\ge 0$', tone: 'gold', tag: 'r95-alt2' }],
          },
          {
            label: '3. Interpret the equality condition',
            lines: [
              {
                math: 'L + g = m + n \\iff (m - g)(n - g) = 0 \\iff g = m \\text{ or } g = n \\iff m \\mid n \\text{ or } n \\mid m',
                reason: 'Among positive pairs with fixed product $mn$, the wider pair $\\{g, L\\}$ strictly exceeds $\\{m, n\\}$ in sum unless they coincide.',
                highlight: true,
              },
            ],
            math: ['L + g = m + n \\iff \\{g, L\\} = \\{m, n\\} \\iff m \\mid n \\text{ or } n \\mid m'],
            note: 'Among positive pairs with fixed product $mn$, the pair $\\{g, L\\}$ lies weakly outside $\\{m, n\\}$ and therefore has strictly larger sum unless $\\{g, L\\} = \\{m, n\\}$, i.e., one divides the other.',
            tag: 'r95-alt3',
          },
        ],
      },
    ],
    takeaway:
      'Factoring out $d = \\gcd(m, n)$ reduces mixed $\\gcd$–$\\operatorname{lcm}$ equations to coprime variables. As in Worked Example 1.23, the underlying reason here is that $L + g \\ge m + n$, with equality if and only if one divides the other.',
    pitfall:
      'Remember that $(x - 1)(y - 1) = 0$ solves for the reduced quotients $x = m/d$ and $y = n/d$, not for $m$ and $n$ themselves: $x = 1$ means $m = d = \\gcd(m, n)$ (so $m \\mid n$), not $m = 1$.',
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
    hint:
      'Factor $1000$ and $2000$ into prime powers and treat the exponents of $2$ and $5$ separately via Theorem 2.13. For each prime, count valid exponent triples $(x, y, z)$ satisfying the three pairwise maxima.',
    keyIdea:
      'Because the constraints are purely about $\\operatorname{lcm}$ and $1000 = 2^3 5^3$, $2000 = 2^4 5^3$ only involve the primes $2$ and $5$, Theorem 2.13 lets us separate the count completely into an exponent problem at $p = 2$ and an independent exponent problem at $p = 5$.',
    steps: [
      {
        label: '1. Restrict prime support to {2, 5}',
        whyMove: 'Factor $1000$ and $2000$ into prime powers first so Theorem 2.13(3) splits the triple-LCM problem into two independent small counting problems: one at $p = 2$, one at $p = 5$.',
        lines: [
          {
            math: '1000 = 2^3 \\cdot 5^3, \\qquad 2000 = 2^4 \\cdot 5^3',
            reason: 'Only the primes $2$ and $5$ appear in any of the three LCMs.',
          },
          {
            math: 'p \\notin \\{2, 5\\} \\implies \\max(v_p(a), v_p(b)) = \\max(v_p(b), v_p(c)) = 0 \\implies v_p(a) = v_p(b) = v_p(c) = 0',
            reason: 'Thus $a = 2^{x_1} 5^{y_1}$, $b = 2^{x_2} 5^{y_2}$, and $c = 2^{x_3} 5^{y_3}$ with $x_i, y_i \\in \\mathbb{Z}_{\\ge 0}$.',
            highlight: true,
          },
        ],
        math: ['1000 = 2^3 \\cdot 5^3,\\quad 2000 = 2^4 \\cdot 5^3 \\implies a = 2^{x_1} 5^{y_1},\\; b = 2^{x_2} 5^{y_2},\\; c = 2^{x_3} 5^{y_3}'],
        note: 'Since no prime outside $\\{2, 5\\}$ divides $1000$ or $2000$, every other prime has exponent $0$ in $a, b,$ and $c$, decoupling $p = 2$ from $p = 5$.',
        tag: 'a87-supp',
        chips: [{ text: '$p \\in \\{2, 5\\}$ only', tone: 'blue', tag: 'a87-supp' }],
      },
      {
        label: '2. Count valid 2-adic exponent triples (x₁, x₂, x₃)',
        whyMove: 'Look at which coordinate is forced to hit the strictly larger maximum $4$: since $\\max(x_1, x_2) = 3$, neither $x_1$ nor $x_2$ can reach $4$.',
        lines: [
          {
            math: '\\max(x_1, x_2) = 3, \\qquad \\max(x_2, x_3) = 4, \\qquad \\max(x_3, x_1) = 4',
            reason: 'Read off the $p = 2$ exponents of $1000, 2000, 2000$ via Thm 2.13(3).',
          },
          {
            math: 'x_1, x_2 \\le 3 < 4 \\implies x_3 = 4',
            reason: 'Setting $x_3 = 4$ automatically satisfies both $\\max(x_2, x_3) = 4$ and $\\max(x_3, x_1) = 4$.',
            highlight: true,
          },
          {
            math: '(x_1, x_2) \\in \\{(3,0),(3,1),(3,2),(3,3),(0,3),(1,3),(2,3)\\} \\implies 4^2 - 3^2 = 7 \\text{ triples}',
            reason: 'Out of $4^2 = 16$ pairs in $\\{0, 1, 2, 3\\}^2$, subtract the $3^2 = 9$ pairs with both $\\le 2$.',
          },
        ],
        math: [
          '\\max(x_1, x_2) = 3, \\qquad \\max(x_2, x_3) = 4, \\qquad \\max(x_3, x_1) = 4',
          'x_1, x_2 \\le 3 \\implies x_3 = 4 \\implies \\#\\{(x_1,x_2) : \\max(x_1,x_2)=3\\} = 4^2 - 3^2 = 7',
        ],
        note: 'Because $x_1, x_2 \\le 3$, $x_3$ is pinned to $4$, leaving exactly $4^2 - 3^2 = 7$ valid $2$-adic triples $(x_1, x_2, 4)$.',
        isKeyManipulation: true,
        tag: 'a87-p2',
        chips: [{ text: '$p=2:\\; 4^2 - 3^2 = 7$', tone: 'gold', tag: 'a87-p2' }],
      },
      {
        label: '3. Count valid 5-adic exponent triples (y₁, y₂, y₃)',
        whyMove: 'To have all three pairwise maxima equal $3$, count by how many of $(y_1, y_2, y_3)$ equal $3$: if two were $\\le 2$, their pairwise max could not reach $3$.',
        lines: [
          {
            math: '\\max(y_1, y_2) = \\max(y_2, y_3) = \\max(y_3, y_1) = 3 \\iff y_i \\in \\{0, 1, 2, 3\\} \\text{ and at least two } y_i = 3',
            reason: 'Zero or one $3$ leaves a pair in $\\{0, 1, 2\\}$ whose max is at most $2$.',
          },
          {
            math: '\\text{Exactly three } 3\\text{s}:\\; (3, 3, 3) \\;(1); \\qquad \\text{exactly two } 3\\text{s}:\\; \\binom{3}{2} \\cdot 3 = 9 \\implies 1 + 9 = 10',
            reason: 'Split cleanly into disjoint cases (never double-count $(3, 3, 3)$).',
            highlight: true,
          },
        ],
        math: [
          '\\max(y_1, y_2) = \\max(y_2, y_3) = \\max(y_3, y_1) = 3',
          '\\text{All three } 3:\\; 1 \\text{ triple}; \\quad \\text{exactly two } 3:\\; \\binom{3}{2}\\cdot 3 = 9 \\implies 1 + 9 = 10',
        ],
        note: 'Splitting into three $3$s ($1$ triple) and exactly two $3$s ($3 \\cdot 3 = 9$ triples) yields $10$ valid $5$-adic exponent triples without double-counting.',
        tag: 'a87-p5',
        chips: [{ text: '$p=5:\\; 1 + 3\\cdot 3 = 10$', tone: 'blue', tag: 'a87-p5' }],
      },
      {
        label: '4. Multiply across independent primes',
        lines: [
          {
            math: '\\text{Total ordered triples } (a, b, c) = 7 \\times 10 = 70',
            reason: 'By uniqueness in Thm 2.7, each choice of $(x_1, x_2, x_3)$ pairs independently with each choice of $(y_1, y_2, y_3)$.',
            highlight: true,
          },
        ],
        math: ['\\text{Total ordered triples } (a, b, c) = 7 \\times 10 = 70'],
        note: 'By unique prime factorization (Thm 2.7), combining the $7$ choices at $p = 2$ with the $10$ choices at $p = 5$ gives $7 \\times 10 = 70$ ordered triples.',
        tag: 'a87-ans',
        chips: [{ text: '$7 \\times 10 = 70$', tone: 'green', tag: 'a87-ans' }],
      },
    ],
    altSolutions: [
      {
        title: "Alt: Complement Counting on Nested Exponent Cubes and Squares",
        summary: "Count valid exponent tuples at each prime by subtracting forbidden inner boxes from $[0, e]^k$ instead of enumerating boundary faces case by case.",
        steps: [
          {
            label: "1. Count p = 2 via square-shell subtraction",
            lines: [
              {
                math: "x_3 = 4,\\quad (x_1, x_2) \\in \\{0, 1, 2, 3\\}^2 \\setminus \\{0, 1, 2\\}^2 \\implies 4^2 - 3^2 = 7",
                reason: "Subtract the forbidden $3 \\times 3$ inner square (both $< 3$) from the $4 \\times 4$ square.",
                highlight: true,
              },
            ],
            math: [
              "x_3 = 4,\\quad \\max(x_1, x_2) = 3 \\implies (x_1, x_2) \\in \\{0, 1, 2, 3\\}^2 \\setminus \\{0, 1, 2\\}^2",
              "\\text{Count at } p = 2:\\; 4^2 - 3^2 = 16 - 9 = 7"
            ],
            note: "Because $\\max(x_1, x_2) = 3 < 4$, both $x_1$ and $x_2$ lie in $\\{0, 1, 2, 3\\}$, forcing $x_3 = 4$ to achieve the remaining two maxima. Requiring $\\max(x_1, x_2) = 3$ removes the inner $3 \\times 3$ grid from the $4 \\times 4$ grid.",
            tag: "we-2.20-alt-1",
            chips: [
              {
                text: "$4^2 - 3^2 = 7$",
                tone: "blue",
                tag: "we-2.20-alt-1"
              }
            ]
          },
          {
            label: "2. Count p = 5 via cube-shell subtraction",
            lines: [
              {
                math: "\\#\\{\\text{at least two } y_i = 3\\} = 4^3 - 3^3 - 3 \\cdot 3^2 = 64 - 27 - 27 = 10",
                reason: "From all $4^3$ triples in $[0, 3]^3$, remove $3^3$ with zero $3$s and $3 \\cdot 3^2$ with one $3$.",
                highlight: true,
              },
            ],
            math: [
              "\\#\\{\\text{at least two } y_i = 3\\} = 4^3 - 3^3 - 3 \\cdot 3^2 = 64 - 27 - 27 = 10"
            ],
            note: "At $p = 5$, all three pairwise maxima equal $3$, which holds if and only if at least two coordinates of $(y_1, y_2, y_3) \\in \\{0, 1, 2, 3\\}^3$ equal $3$. Subtracting the $3^3$ triples with zero $3$s and the $3 \\cdot 3^2$ triples with exactly one $3$ leaves $10$.",
            isKeyManipulation: true,
            tag: "we-2.20-alt-2",
            chips: [
              {
                text: "$4^3 - 3^3 - 3 \\cdot 3^2 = 10$",
                tone: "gold",
                tag: "we-2.20-alt-2"
              }
            ]
          },
          {
            label: "3. Multiply independent prime counts",
            lines: [
              {
                math: "\\text{Total ordered triples} = 7 \\times 10 = 70",
                reason: "Multiply the independent box-complement counts across $p = 2$ and $p = 5$.",
                highlight: true,
              },
            ],
            math: [
              "\\text{Total ordered triples} = 7 \\times 10 = 70"
            ],
            note: "Because $v_2$ and $v_5$ vary independently by Theorem 2.13, multiplying the two box-complement counts yields $70$ ordered triples directly.",
            tag: "we-2.20-alt-3",
            chips: [
              {
                text: "$70$ triples",
                tone: "green",
                tag: "we-2.20-alt-3"
              }
            ]
          }
        ]
      }
    ],
    takeaway:
      'In counting problems with simultaneous $\\gcd$ or $\\operatorname{lcm}$ conditions, count the valid exponent tuples one prime at a time and multiply: pairwise maxima $(e, e, e)$ give $3e + 1$ triples, while $(e_1, e_2, e_2)$ with $e_1 < e_2$ fixes the third coordinate at $e_2$ and gives $2e_1 + 1$ choices.',
    pitfall:
      'Watch for double-counting $(3, 3, 3)$ at $p = 5$: choosing which two coordinates equal $3$ and letting the third vary over $\\{0, 1, 2, 3\\}$ gives $3 \\cdot 4 = 12$ naive counts that include $(3, 3, 3)$ three times, whereas the true count is $1 + \\binom{3}{2}\\cdot 3 = 10$.',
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
    hint:
      'Pair every divisor $d \\mid n^2$ with its partner $n^2 / d$, noting that $n$ is the sole self-paired divisor. Count how many divisors of $n^2$ fall strictly below $n$, then remove those that already divide $n$.',
    keyIdea:
      'Asking for divisors of $n^2$ that are less than $n$ is a classic clue to pair each divisor $d$ of $n^2$ with its complement $n^2/d$. Because $n$ is the exact geometric midpoint of every pair, half of the non-$n$ divisors of $n^2$ lie below $n$, and we can simply subtract the proper divisors of $n$.',
    steps: [
      {
        label: '1. Count all divisors of n² on the exponent grid',
        whyMove: 'Every divisor $d \\mid n^2$ pairs with $n^2 / d$ across the midpoint $d = n$, so starting with the total count $\\tau(n^2)$ lets symmetry split the divisors cleanly at $n$.',
        lines: [
          {
            math: 'n = 2^{31} \\cdot 3^{19} \\implies n^2 = 2^{62} \\cdot 3^{38}',
            reason: 'Squaring doubles every prime exponent (Thm 2.13(1)).',
          },
          {
            math: '\\tau(n^2) = (62 + 1)(38 + 1) = 63 \\cdot 39 = 2457',
            reason: 'Apply Thm 2.13(5): divisors of $n^2$ correspond to the $(2a + 1) \\times (2b + 1)$ grid $[0, 62] \\times [0, 38]$.',
            highlight: true,
          },
        ],
        math: [
          'n^2 = 2^{62} \\cdot 3^{38} \\implies \\tau(n^2) = (62 + 1)(38 + 1) = 63 \\cdot 39 = 2457',
          'd \\mid n^2 \\iff d = 2^x 3^y \\;\\text{ with }\\; 0 \\le x \\le 2a,\\; 0 \\le y \\le 2b',
        ],
        note: 'Squaring $n = 2^{31} \\cdot 3^{19}$ produces $n^2 = 2^{62} \\cdot 3^{38}$, whose $\\tau(n^2) = 63 \\cdot 39 = 2457$ divisors fill the $(2a + 1) \\times (2b + 1)$ exponent grid.',
        tag: 'grid',
        chips: [{ text: '$\\tau(n^2) = 2457$', tone: 'blue', tag: 'grid' }],
      },
      {
        label: '2. Pair d with n²/d to count divisors below n',
        whyMove: 'Pair each divisor $d \\mid n^2$ with its mirror partner $n^2/d$: if $d < n$, then $n^2/d > n$, so removing the single self-paired center $d = n$ splits the rest exactly in half.',
        lines: [
          {
            math: 'd \\longleftrightarrow \\frac{n^2}{d} \\qquad \\bigl(d = \\frac{n^2}{d} \\iff d^2 = n^2 \\iff d = n\\bigr)',
            reason: 'The pairing fixes only $d = n$; every other pair has one divisor $< n$ and one $> n$.',
          },
          {
            math: '\\#\\{d \\mid n^2 : d < n\\} = \\frac{\\tau(n^2) - 1}{2} = \\frac{2457 - 1}{2} = 1228',
            reason: 'Note $\\tau(n^2)$ is odd because $n^2$ is a square, so $(\\tau(n^2) - 1)/2$ is always an integer.',
            highlight: true,
          },
        ],
        math: ['d = \\frac{n^2}{d} \\iff d = n \\implies \\#\\{d \\mid n^2 : d < n\\} = \\frac{\\tau(n^2) - 1}{2} = \\frac{2457 - 1}{2} = 1228'],
        note: 'Mirror pairing $d \\leftrightarrow n^2/d$ fixes only $d = n$, proving immediately that exactly $(\\tau(n^2) - 1)/2 = 1228$ divisors of $n^2$ lie strictly below $n$.',
        isKeyManipulation: true,
        tag: 'inv',
        chips: [{ text: '$(\\tau(n^2)-1)/2 = 1228$', tone: 'gold', tag: 'inv' }],
      },
      {
        label: '3. Subtract the proper divisors of n',
        whyMove: 'We want divisors $d < n$ of $n^2$ that do not divide $n$. Every divisor of $n$ except $n$ itself lies in our $1228$-element set, so subtract $\\tau(n) - 1$ (not $\\tau(n)$).',
        lines: [
          {
            math: '\\tau(n) = (31 + 1)(19 + 1) = 32 \\cdot 20 = 640 \\implies \\#\\{d \\mid n : d < n\\} = \\tau(n) - 1 = 639',
            reason: 'Every proper divisor of $n$ divides $n^2$ and satisfies $d < n$; $d = n$ was already excluded in Step 2.',
          },
          {
            math: '\\#\\{d \\mid n^2 : d < n,\\; d \\nmid n\\} = 1228 - 639 = 589',
            reason: 'Subtracting the $639$ proper divisors of $n$ leaves exactly $589$ qualifying divisors.',
            highlight: true,
          },
        ],
        math: [
          '\\tau(n) = (31 + 1)(19 + 1) = 640 \\implies \\tau(n) - 1 = 639 \\text{ proper divisors of } n',
          '\\#\\{d \\mid n^2 : d < n,\\; d \\nmid n\\} = 1228 - 639 = 589',
        ],
        note: 'Removing the $\\tau(n) - 1 = 639$ proper divisors of $n$ from the $1228$ divisors of $n^2$ strictly below $n$ leaves $1228 - 639 = 589$.',
        tag: 'boxn',
        chips: [
          { text: '$\\tau(n) - 1 = 639$', tone: 'violet', tag: 'boxn' },
          { text: '$1228 - 639 = 589$', tone: 'green', tag: 'target' },
        ],
      },
      {
        label: '4. Observe the general count ab',
        lines: [
          {
            math: '\\frac{(2a + 1)(2b + 1) - 1}{2} - \\bigl((a + 1)(b + 1) - 1\\bigr) = (2ab + a + b) - (ab + a + b) = ab',
            reason: 'For any $n = 2^a \\cdot 3^b$ (or any two distinct primes with exponents $a, b$), the count collapses to $ab = 31 \\cdot 19 = 589$.',
            highlight: true,
          },
        ],
        math: [
          '\\frac{(2a+1)(2b+1)-1}{2} - \\bigl((a+1)(b+1)-1\\bigr) = ab = 31 \\cdot 19 = 589',
        ],
        note: 'Expanding symbolically shows the count for any product of two distinct prime powers with exponents $a$ and $b$ simplifies cleanly to $ab = 31 \\cdot 19 = 589$, independent of the prime bases.',
        tag: 'target',
        chips: [{ text: 'Exact count $= ab = 589$', tone: 'green', tag: 'target' }],
      },
    ],
    altSolutions: [
      {
        title: 'Alt: Direct count via reflected exponent rectangles',
        summary: 'Partitions the candidate divisors into two disjoint a × b exponent rectangles paired bijectively by d ↔ n²/d.',
        steps: [
          {
            label: '1. Locate non-divisors of n in the exponent grid',
            lines: [
              {
                math: 'd = p^x q^y \\; (0 \\le x \\le 2a,\\; 0 \\le y \\le 2b):\\quad d \\nmid n \\iff x > a \\text{ or } y > b',
                reason: 'If both $x \\ge a$ and $y \\ge b$ (not both equal), then $d = p^x q^y > p^a q^b = n$ automatically.',
              },
            ],
            math: ['n = p^a q^b,\\; d = p^x q^y \\; (0 \\le x \\le 2a,\\; 0 \\le y \\le 2b),\\quad d \\nmid n \\iff x > a \\text{ or } y > b'],
            note: 'Write $n = p^a q^b$ and $d = p^x q^y$ with $0 \\le x \\le 2a$ and $0 \\le y \\le 2b$. A divisor fails to divide $n$ if and only if $x > a$ or $y > b$. Whenever $x \\ge a$ and $y \\ge b$ (not both equal), we automatically have $d > n$, giving no solutions below $n$.',
            tag: 'a95-alt1',
          },
          {
            label: '2. Identify the two disjoint a × b rectangles',
            lines: [
              {
                math: '\\mathcal{A} = [a + 1, 2a] \\times [0, b - 1], \\qquad \\mathcal{B} = [0, a - 1] \\times [b + 1, 2b]',
                reason: 'Each rectangle has size $a \\cdot b$, giving $2ab$ candidate divisors outside $[0, a] \\times [0, b]$ and $[a, 2a] \\times [b, 2b]$.',
                highlight: true,
              },
            ],
            math: [
              '\\mathcal{A} = \\{(x,y) : a+1 \\le x \\le 2a,\\; 0 \\le y \\le b-1\\}',
              '\\mathcal{B} = \\{(x,y) : 0 \\le x \\le a-1,\\; b+1 \\le y \\le 2b\\}',
            ],
            note: 'The only remaining non-divisors of $n$ that can lie below $n$ sit in the two disjoint rectangles $\\mathcal{A} = [a+1, 2a] \\times [0, b-1]$ and $\\mathcal{B} = [0, a-1] \\times [b+1, 2b]$, which together contain $ab + ab = 2ab$ divisors.',
            isKeyManipulation: true,
            tag: 'a95-alt2',
            chips: [{ text: '$|\\mathcal{A}| = |\\mathcal{B}| = ab$', tone: 'gold', tag: 'a95-alt2' }],
          },
          {
            label: '3. Pair A and B by the involution d ↔ n²/d',
            lines: [
              {
                math: '(x, y) \\longleftrightarrow (2a - x,\\; 2b - y) \\text{ bijects } \\mathcal{A} \\leftrightarrow \\mathcal{B} \\implies \\frac{2ab}{2} = ab = 589',
                reason: 'Every mirrored pair contains one divisor $< n$ and one $> n$, yielding $ab = 31 \\cdot 19 = 589$ directly.',
                highlight: true,
              },
            ],
            math: ['(x, y) \\mapsto (2a - x,\\, 2b - y) \\text{ pairs } \\mathcal{A} \\leftrightarrow \\mathcal{B} \\implies ab = 31 \\cdot 19 = 589'],
            note: 'The map $(x, y) \\mapsto (2a - x, 2b - y)$ sends $\\mathcal{A}$ bijectively onto $\\mathcal{B}$ and corresponds to $d \\mapsto n^2/d$. Each pair $\\{d, n^2/d\\}$ contributes one element strictly below $n$ and one strictly above $n$, yielding $ab = 31 \\cdot 19 = 589$.',
            tag: 'a95-alt3',
          },
        ],
      },
    ],
    takeaway:
      'For any question comparing divisors of $n^2$ to the threshold $n$, pairing $d$ with $n^2/d$ splits all non-$n$ divisors symmetrically into $(\\tau(n^2) - 1)/2$ below $n$ and above $n$, collapsing to $ab$ when $n = p^a q^b$.',
    pitfall:
      'Do not subtract $d = n$ twice: excluding $d = n$ from the involution leaves $(\\tau(n^2) - 1)/2$ divisors strictly below $n$, so you must subtract only the $\\tau(n) - 1$ proper divisors of $n$, not all $\\tau(n)$ divisors.',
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
    hint:
      'Assume rationality in lowest terms ($u/v$ or $m/n$) and clear the radical or logarithm to reach an equality of positive integer powers. Compare prime exponents on both sides using Theorem 2.7.',
    keyIdea:
      'Both parts ask for irrationality of a root or a logarithm. The natural first step is to assume the quantity is rational and eliminate the radical or logarithm to reach a pure integer power equation ($r^k = a s^k$ or $6^m = 15^n$), where unique prime factorization applies.',
    steps: [
      {
        label: '1. Part (a): rational k-th root must be an integer',
        whyMove: 'Handle $k = 1$ directly, then apply Theorem 2.16(1) for $k \\ge 2$ to force $k \\mid v_p(a)$ at every prime $p$.',
        lines: [
          {
            math: 'k = 1 \\implies \\sqrt[1]{a} = a \\in \\mathbb{Z}',
            reason: 'Base exponent $k = 1$ is already an integer.',
          },
          {
            math: 'k \\ge 2:\\; \\sqrt[k]{a} \\in \\mathbb{Q} \\xrightarrow{\\text{Thm 2.16(1)}} \\forall p,\\; k \\mid v_p(a) \\implies a = m^k \\implies \\sqrt[k]{a} = m \\in \\mathbb{Z}',
            reason: 'By Thm 2.16(1), $m = \\prod_p p^{v_p(a)/k}$ is a positive integer whose $k$-th power equals $a$.',
            highlight: true,
          },
        ],
        math: ['k = 1:\\; \\sqrt[1]{a} = a \\in \\mathbb{Z}; \\qquad k \\ge 2:\\; \\sqrt[k]{a} \\in \\mathbb{Q} \\xrightarrow{\\text{Thm 2.16(1)}} \\forall p,\\; k \\mid v_p(a)'],
        note: 'Applying Theorem 2.16(1) for $k \\ge 2$ forces $k \\mid v_p(a)$ at every prime $p$, so $a = m^k$ for $m \\in \\mathbb{Z}_{>0}$ and $\\sqrt[k]{a} = m \\in \\mathbb{Z}$.',
        tag: 'we222-a',
        chips: [{ text: '$\\sqrt[k]{a} \\in \\mathbb{Q} \\implies \\sqrt[k]{a} \\in \\mathbb{Z}$', tone: 'blue', tag: 'we222-a' }],
      },
      {
        label: '2. Part (b): exponentiate log₆ 15 = m/n',
        whyMove: 'First check the sign of $\\log_6 15$ so our assumed fraction $m/n$ uses positive integers $m, n$, then clear both the log and the denominator.',
        lines: [
          {
            math: '15 > 1,\\; 6 > 1 \\implies \\log_6 15 > 0',
            reason: 'Guarantees any rational representation writes as $m/n$ with $m, n \\in \\mathbb{Z}_{>0}$.',
          },
          {
            math: '\\log_6 15 = \\frac{m}{n} \\implies 6^{m/n} = 15 \\implies 6^m = 15^n',
            reason: 'Exponentiate base $6$ and raise both sides to the $n$-th power to reach an integer equation.',
            highlight: true,
          },
        ],
        math: ['\\log_6 15 = \\frac{m}{n} \\; (m, n \\in \\mathbb{Z}_{>0}) \\implies 6^{m/n} = 15 \\implies 6^m = 15^n'],
        note: 'Because $\\log_6 15 > 0$, assuming rationality writes $\\log_6 15 = m/n$ ($m, n \\in \\mathbb{Z}_{>0}$), which exponentiates cleanly to the integer equation $6^m = 15^n$.',
        tag: 'we222-exp',
        chips: [{ text: '$6^m = 15^n$', tone: 'blue', tag: 'we222-exp' }],
      },
      {
        label: '3. Compare 2-adic (or 5-adic) valuations',
        lines: [
          {
            math: '6^m = 15^n \\iff 2^m \\cdot 3^m = 3^n \\cdot 5^n',
            reason: 'Factor both bases into primes.',
          },
          {
            math: 'v_2(2^m \\cdot 3^m) = m \\ge 1 \\neq 0 = v_2(3^n \\cdot 5^n) \\quad (\\bot)',
            reason: 'Unique prime factorization (Thm 2.7 / Thm 2.13(1)) forbids $m = 0$ when $m \\ge 1$ (similarly $v_5$ gives $0 = n \\ge 1$).',
            highlight: true,
          },
        ],
        math: ['2^m \\cdot 3^m = 3^n \\cdot 5^n \\implies v_2(\\text{LHS}) = m \\ge 1 \\neq 0 = v_2(\\text{RHS})'],
        note: 'Comparing the exponent of $2$ (or $5$) on both sides of $2^m \\cdot 3^m = 3^n \\cdot 5^n$ forces $m = 0$, contradicting $m \\ge 1$ and proving $\\log_6 15 \\notin \\mathbb{Q}$.',
        isKeyManipulation: true,
        tag: 'we222-vp',
        chips: [{ text: '$v_2:\\; m \\ge 1 \\neq 0$', tone: 'gold', tag: 'we222-vp' }],
      },
    ],
    altSolutions: [
      {
        title: 'Alt (Part a): Lowest-terms proof via Euclid\'s Lemma',
        summary: 'Applies Euclid\'s Lemma directly to $r^k = a s^k$ with $\\gcd(r, s) = 1$ without invoking valuations.',
        steps: [
          {
            label: '1. Write the fraction in lowest terms',
            lines: [
              {
                math: '\\sqrt[k]{a} = \\frac{r}{s} \\; (r, s \\in \\mathbb{Z}_{>0},\\; \\gcd(r, s) = 1) \\implies r^k = a s^k',
                reason: 'Assume for contradiction that $s > 1$; Thm 2.4 supplies a prime divisor $p \\mid s$.',
              },
            ],
            math: ['\\sqrt[k]{a} = \\frac{r}{s} \\; (r, s \\in \\mathbb{Z}_{>0},\\; \\gcd(r, s) = 1) \\implies r^k = a s^k'],
            note: 'Write $\\sqrt[k]{a} = r/s$ with $r, s \\in \\mathbb{Z}_{>0}$ and $\\gcd(r, s) = 1$, so $r^k = a s^k$. Suppose for contradiction that $s > 1$; by Theorem 2.4, $s$ has at least one prime divisor $p$.',
            tag: 'we222-alt1',
          },
          {
            label: '2. Contradict coprimality via Euclid\'s Lemma',
            lines: [
              {
                math: 'p \\mid s \\implies p \\mid a s^k = r^k \\xrightarrow{\\text{Lem 2.6}} p \\mid r \\implies p \\mid \\gcd(r, s) = 1 \\; (\\bot)',
                reason: 'Hence $s = 1$, proving $\\sqrt[k]{a} = r \\in \\mathbb{Z}$.',
                highlight: true,
              },
            ],
            math: ['p \\mid s \\implies p \\mid a s^k = r^k \\xrightarrow{\\text{Lem 2.6}} p \\mid r \\implies p \\mid \\gcd(r, s) = 1'],
            note: 'Since $p \\mid s$, we get $p \\mid a s^k = r^k$, and repeated application of Lemma 2.6 forces $p \\mid r$. Thus $p$ divides $\\gcd(r, s) = 1$, a contradiction; hence $s = 1$ and $\\sqrt[k]{a} = r \\in \\mathbb{Z}$.',
            isKeyManipulation: true,
            tag: 'we222-alt2',
            chips: [{ text: '$s = 1 \\implies \\sqrt[k]{a} = r \\in \\mathbb{Z}$', tone: 'green', tag: 'we222-alt2' }],
          },
        ],
      },
    ],
    takeaway:
      'Two standard moves for irrationality: any rational $k$-th root of an integer is already an integer, and clearing $\\log_b a = m/n$ to $b^m = a^n$ lets FTA rule out rationality whenever prime supports differ or exponent vectors are not proportional.',
    pitfall:
      'Do not assume $\\log_b a$ is irrational whenever $a$ is not an integer power of $b$: for example, $\\log_4 8 = 3/2$ is rational because $4^3 = 8^2$. Irrationality follows from $b^m = a^n$ only when some prime exponent ratio $v_p(a)/v_p(b)$ disagrees across primes (here $v_2(15) = 0$ while $v_2(6) = 1$).',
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
    hint:
      'Multiply the sum by $L = \\operatorname{lcm}(m, m + 1, \\dots, m + n)$ and inspect the $2$-adic valuation of each summand $L / j$. Show that exactly one denominator achieves the maximal power of $2$, making one term odd and all others even.',
    keyIdea:
      'When proving a sum of reciprocals is not an integer, clearing denominators by $L = \\operatorname{lcm}(m, \\dots, m + n)$ turns the claim into a divisibility question about a single prime.\n\nThe prime $2$ is the natural choice: in any block of at least two consecutive integers, the highest power of $2$ dividing a term occurs uniquely.',
    steps: [
      {
        label: '1. Uniqueness of maximal 2-adic valuation in [m, m + n]',
        whyMove: 'With Theorem 2.13 in hand, find the unique denominator maximizing $v_2(k)$ inside $[m, m + n]$: an even multiple always slips strictly between two odd multiples of $2^r$.',
        lines: [
          {
            math: '|[m, m + n]| = n + 1 \\ge 2; \\qquad r = \\max\\{v_2(k) : m \\le k \\le m + n\\} \\ge 1',
            reason: 'Since $n \\ge 1$, the interval contains at least two consecutive integers, hence an even one, so the maximal $2$-adic exponent $r$ is at least $1$.',
          },
          {
            math: '2^r u < 2^r u\' \\in [m, m + n] \\; (u, u\' \\text{ odd}) \\implies u + 1 \\text{ even},\\; 2^r(u + 1) \\in (2^r u, 2^r u\')',
            reason: 'Since $u < u\'$ are odd, $u + 2 \\le u\'$, placing $2^r(u + 1)$ strictly inside $[m, m + n]$.',
          },
          {
            math: '2 \\mid (u + 1) \\implies v_2\\bigl(2^r(u + 1)\\bigr) = r + v_2(u + 1) \\ge r + 1 \\; (\\bot) \\implies \\text{unique } k_0 \\text{ with } v_2(k_0) = r',
            reason: 'Contradicts maximality of $r$, proving uniqueness of the winner $k_0 \\in [m, m + n]$.',
            highlight: true,
          },
        ],
        math: [
          'r := \\max\\{v_2(k) : m \\le k \\le m + n\\} \\ge 1',
          '2^r u < 2^r u\' \\; (u, u\' \\text{ odd}) \\implies 2^r(u + 1) \\in (2^r u, 2^r u\'),\\; v_2\\bigl(2^r(u + 1)\\bigr) \\ge r + 1',
        ],
        note: 'Because $2^r(u + 1)$ sits between any two distinct odd multiples $2^r u < 2^r u\'$ with $v_2 \\ge r + 1$, a unique integer $k_0 \\in [m, m + n]$ attains $r = \\max v_2(k) \\ge 1$.',
        isKeyManipulation: true,
        tag: 'harm2-uniq',
        chips: [{ text: 'Unique $k_0$ with $v_2(k_0) = r$', tone: 'gold', tag: 'harm2-uniq' }],
      },
      {
        label: '2. Clear denominators with L = lcm(m, …, m + n)',
        whyMove: 'Multiplying by $L = \\operatorname{lcm}(m, \\dots, m + n)$ clears every denominator into an integer at once while Theorem 2.13(3) reads off $v_2(L) = r$ immediately.',
        lines: [
          {
            math: 'L := \\operatorname{lcm}(m, m + 1, \\dots, m + n) \\xrightarrow{\\text{Thm 2.13(3)}} v_2(L) = \\max_{m \\le k \\le m + n} v_2(k) = r \\ge 1',
            reason: 'Repeated application of $v_2(\\operatorname{lcm}) = \\max$ pins $v_2(L) = r$.',
          },
          {
            math: 'L S = \\frac{L}{k_0} + \\sum_{\\substack{k = m \\\\ k \\neq k_0}}^{m + n} \\frac{L}{k} \\qquad \\left(\\text{every } \\frac{L}{k} \\in \\mathbb{Z}_{>0}\\right)',
            reason: 'Since $k \\mid L$ for every $k \\in [m, m + n]$, every summand is an integer.',
            highlight: true,
          },
        ],
        math: ['L = \\operatorname{lcm}(m, m+1, \\dots, m+n) \\implies v_2(L) = r \\ge 1', 'LS = \\frac{L}{k_0} + \\sum_{\\substack{k=m \\\\ k \\neq k_0}}^{m+n} \\frac{L}{k}'],
        note: 'Clearing denominators with $L = \\operatorname{lcm}(m, \\dots, m + n)$ gives $v_2(L) = r \\ge 1$ by Theorem 2.13(3) and writes $LS$ as a sum of integers $L/k$.',
        tag: 'harm2-lcm',
        chips: [{ text: '$v_2(L) = r \\ge 1$', tone: 'blue', tag: 'harm2-lcm' }],
      },
      {
        label: '3. Parity contradiction',
        lines: [
          {
            math: 'v_2\\!\\left(\\frac{L}{k_0}\\right) = v_2(L) - v_2(k_0) = r - r = 0 \\implies \\frac{L}{k_0} \\text{ is odd}',
            reason: 'By Thm 2.13(1), $v_2(k_0) + v_2(L/k_0) = v_2(L)$.',
          },
          {
            math: 'k \\neq k_0 \\implies v_2(k) \\le r - 1 \\implies v_2\\!\\left(\\frac{L}{k}\\right) = r - v_2(k) \\ge 1 \\implies \\frac{L}{k} \\text{ is even}',
            reason: 'Every other term in the sum is even.',
          },
          {
            math: 'L S = \\text{odd} + \\text{even} = \\text{odd}; \\qquad S \\in \\mathbb{Z} \\;\\land\\; 2 \\mid L \\implies L S \\text{ even } (\\bot) \\implies S \\notin \\mathbb{Z}',
            reason: 'Because $r \\ge 1$, $L$ is even, so an integer $S$ would force $LS$ to be even, contradiction.',
            highlight: true,
          },
        ],
        math: [
          'v_2(L/k_0) = r - r = 0 \\;(\\text{odd}), \\qquad \\forall k \\neq k_0:\\; v_2(L/k) = r - v_2(k) \\ge 1 \\;(\\text{even})',
          'LS \\text{ is odd}, \\quad \\text{yet } S \\in \\mathbb{Z} \\text{ and } 2 \\mid 2^r \\mid L \\implies LS \\text{ even } (\\text{contradiction})',
        ],
        note: 'Subtracting valuations gives $L/k_0$ odd and every $L/k$ ($k \\neq k_0$) even, so $LS$ is odd, contradicting that $2 \\mid L \\mid LS$ whenever $S \\in \\mathbb{Z}$.',
        tag: 'harm2-odd',
        chips: [{ text: '$LS = \\text{odd} + \\text{even} \\implies S \\notin \\mathbb{Z}$', tone: 'green', tag: 'harm2-odd' }],
      },
    ],
    altSolutions: [
      {
        title: "Alt: Local 2-adic Denominator Split Without Computing lcm",
        summary: "Separate the unique maximal $2$-power term $1/(2^e u)$ from the sum of all remaining terms $A/(2^{e-1} B)$ directly, avoiding $\\operatorname{lcm}(m, \\dots, m + n)$.",
        steps: [
          {
            label: "1. Isolate the unique term with maximal 2-adic valuation e ≥ 1",
            lines: [
              {
                math: "S = \\frac{1}{2^e u} + \\sum_{\\substack{k = m \\\\ k \\neq 2^e u}}^{m + n} \\frac{1}{k} = \\frac{1}{2^e u} + \\frac{A}{2^{e-1} B} \\qquad (u, B \\text{ odd})",
                reason: "Every other denominator carries at most $2^{e-1}$, so combining them over a common denominator leaves at most $2^{e-1}$ times an odd $B$.",
              },
            ],
            math: [
              "S = \\frac{1}{2^e u} + \\sum_{\\substack{k = m \\\\ k \\neq 2^e u}}^{m + n} \\frac{1}{k} = \\frac{1}{2^e u} + \\frac{A}{2^{e-1} B} \\qquad (u, B \\text{ odd})"
            ],
            note: "As before, a unique integer $2^e u \\in [m, m + n]$ achieves the maximum $e = \\max v_2(k) \\ge 1$ with $u$ odd. Every other denominator $k$ satisfies $v_2(k) \\le e - 1$, so taking $B$ to be the product of the odd parts of all remaining denominators makes $k \\mid 2^{e-1} B$ for every $k \\neq 2^e u$, putting their sum over $2^{e-1} B$.",
            tag: "we-2.23-alt-1",
            chips: [
              {
                text: "Split $2^e u$ from rest",
                tone: "blue",
                tag: "we-2.23-alt-1"
              }
            ]
          },
          {
            label: "2. Clear everything except one factor of 2",
            lines: [
              {
                math: "2^{e-1} u B \\cdot S = \\frac{B}{2} + u A",
                reason: "If $S \\in \\mathbb{Z}$, then both $2^{e-1} u B S$ and $uA$ are integers, forcing $B/2 \\in \\mathbb{Z}$.",
                highlight: true,
              },
            ],
            math: [
              "2^{e-1} u B \\cdot S = \\frac{B}{2} + u A"
            ],
            note: "Multiply both sides by the integer $2^{e-1} u B$. If $S$ were an integer, then $2^{e-1} u B S$ and $u A$ would both be integers, forcing their difference $B/2$ to be an integer.",
            isKeyManipulation: true,
            tag: "we-2.23-alt-2",
            chips: [
              {
                text: "$B/2 \\in \\mathbb{Z}$ clash",
                tone: "red",
                tag: "we-2.23-alt-2"
              }
            ]
          },
          {
            label: "3. Oddness of B yields an immediate contradiction",
            lines: [
              {
                math: "B \\text{ odd} \\implies 2 \\nmid B \\implies \\frac{B}{2} \\notin \\mathbb{Z} \\implies S \\notin \\mathbb{Z}",
                reason: "A product of odd parts is odd, ruling out $S \\in \\mathbb{Z}$ directly.",
                highlight: true,
              },
            ],
            math: [
              "B \\text{ odd} \\implies \\frac{B}{2} \\notin \\mathbb{Z} \\implies S \\notin \\mathbb{Z}"
            ],
            note: "Because $B$ is a product of odd parts of denominators, $B$ is odd and $B/2$ cannot be an integer. This proves $S \\notin \\mathbb{Z}$ using only fractions with odd denominators (formalized as $\\mathbb{Z}_{(2)}$ in Chapter 8).",
            tag: "we-2.23-alt-3",
            chips: [
              {
                text: "$S \\notin \\mathbb{Z}$",
                tone: "green",
                tag: "we-2.23-alt-3"
              }
            ]
          }
        ]
      }
    ],
    takeaway:
      'Compare with Problem L3.4 in Chapter 1: using Theorem 2.13 to track $v_2(L)$ directly turns the harmonic-slice argument into a short check that one summand $L/k_0$ is odd while all others are even.',
    pitfall:
      'Do not claim the unique term with maximal $v_2$ is a pure power of $2$: on a general slice $[m, m + n]$ such as $[5, 7]$, the unique maximum $v_2(6) = 1$ occurs at $6 = 2 \\cdot 3$. The proof needs only the uniqueness of $k_0 = 2^r u$ (with $u$ odd), not $u = 1$.',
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
    hint:
      'Since $p \\ge 5$ excludes $2$ and $3$, check what remainders $p$ can leave upon division by $3$. Use $p^2 + 2 = (p - 1)(p + 1) + 3$ and verify that $p^2 + 2$ strictly exceeds $3$.',
    keyIdea:
      'The condition $p \\ge 5$ excludes $2$ and $3$, signaling that we should divide $p$ by $3$ (Thm 1.3): since $3 \\nmid p$, one of $p - 1$ or $p + 1$ is divisible by $3$, which forces $3$ to divide $(p - 1)(p + 1) + 3 = p^2 + 2$.',
    steps: [
      {
        label: '1. Locate a multiple of 3 adjacent to p',
        whyMove: 'Because $p \\ge 5$ is prime, $3$ cannot divide $p$; apply the Division Algorithm (Thm 1.3) on division by $3$ to place a multiple of $3$ right next to $p$.',
        lines: [
          {
            math: 'p = 3k + r \\quad (r \\in \\{0, 1, 2\\}); \\qquad p \\ge 5 \\text{ prime} \\implies 3 \\nmid p \\implies r \\in \\{1, 2\\}',
            reason: 'If $r = 0$, then $3 \\mid p$ with $p > 3$, contradicting primality.',
          },
          {
            math: 'r = 1 \\implies 3 \\mid (p - 1); \\qquad r = 2 \\implies 3 \\mid (p + 1)',
            reason: 'In either case, $3$ divides one of the two neighbors $p - 1$ or $p + 1$.',
            highlight: true,
          },
        ],
        math: ['p \\ge 5 \\text{ prime} \\implies 3 \\nmid p \\implies 3 \\mid (p - 1) \\text{ or } 3 \\mid (p + 1)'],
        note: 'Dividing $p \\ge 5$ by $3$ leaves remainder $1$ or $2$ (Thm 1.3), forcing $3$ to divide either $p - 1$ or $p + 1$.',
        tag: 'l11-mod3',
        chips: [{ text: '$3 \\mid (p-1)$ or $3 \\mid (p+1)$', tone: 'blue', tag: 'l11-mod3' }],
      },
      {
        label: '2. Deduce 3 | (p² + 2)',
        lines: [
          {
            math: '3 \\mid (p - 1) \\text{ or } 3 \\mid (p + 1) \\implies 3 \\mid (p - 1)(p + 1) = p^2 - 1',
            reason: 'Multiplying a multiple of $3$ by any integer stays a multiple of $3$.',
          },
          {
            math: 'p^2 + 2 = (p^2 - 1) + 3 \\xrightarrow{\\text{Thm 1.5(g)}} 3 \\mid (p^2 + 2)',
            reason: 'Adding $3$ to a multiple of $3$ preserves divisibility by $3$.',
            highlight: true,
          },
        ],
        math: ['3 \\mid (p - 1)(p + 1) = p^2 - 1 \\implies 3 \\mid \\bigl((p^2 - 1) + 3\\bigr) = p^2 + 2'],
        note: 'Because $3$ divides $(p - 1)(p + 1) = p^2 - 1$, adding $3$ yields $3 \\mid (p^2 + 2)$ via linearity (Thm 1.5(g)).',
        isKeyManipulation: true,
        tag: 'l11-div',
        chips: [{ text: '$3 \\mid (p^2 + 2)$', tone: 'gold', tag: 'l11-div' }],
      },
      {
        label: '3. Verify that 3 is a proper divisor',
        lines: [
          {
            math: 'p \\ge 5 \\implies p^2 + 2 \\ge 5^2 + 2 = 27 > 3 \\implies p^2 + 2 \\text{ is composite}',
            reason: 'Since $1 < 3 < p^2 + 2$, Def 2.1 confirms $p^2 + 2$ is composite (whereas $p = 3$ gives $11$, prime).',
            highlight: true,
          },
        ],
        math: ['p \\ge 5 \\implies p^2 + 2 \\ge 27 > 3 \\implies p^2 + 2 \\text{ is composite}'],
        note: 'Checking $p^2 + 2 \\ge 27 > 3$ proves $3$ is a proper divisor, so $p^2 + 2$ is composite for every prime $p \\ge 5$ (and $p = 3 \\mapsto 11$ shows why $p \\ge 5$ is tight).',
        tag: 'l11-done',
        chips: [{ text: '$p^2 + 2 \\ge 27 > 3$', tone: 'green', tag: 'l11-done' }],
      },
    ],
    takeaway:
      'Whenever a problem restricts to primes $p \\ge 5$, test division by $3$ and $2$: every prime $p \\ge 5$ has the form $6k \\pm 1$ (Bridge 2.1), so $p^2 - 1 = (p - 1)(p + 1)$ is divisible by $24$.',
    pitfall:
      'Proving $3 \\mid (p^2 + 2)$ alone does not finish the proof: you must check $p^2 + 2 > 3$ so $3$ is a proper divisor, and note why the hypothesis $p \\ge 5$ is tight (at $p = 3$, $3^2 + 2 = 11$ is prime).',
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
    hint:
      'Pull the common factor $n!$ out of all three terms and simplify the remaining quadratic in $n$. Once a square factor separates out, test $n!$ itself for an odd prime exponent at the largest prime $p \\le n$.',
    keyIdea:
      'Because the three terms $n!$, $(n + 1)!$, and $(n + 2)!$ all share the common factor $n!$, factoring out $n!$ is the immediate move. Once the cofactor simplifies to $(n + 2)^2$, the entire square test reduces to checking whether $n!$ itself is a square.',
    steps: [
      {
        label: '1. Factor out n! to expose (n + 2)²',
        whyMove: 'Every term contains $n!$; factor $n!$ out first so the messy factorial sum collapses into a tiny quadratic.',
        lines: [
          {
            math: 'n! + (n + 1)! + (n + 2)! = n!\\bigl(1 + (n + 1) + (n + 1)(n + 2)\\bigr)',
            reason: 'Use $(n + 1)! = (n + 1)n!$ and $(n + 2)! = (n + 2)(n + 1)n!$.',
          },
          {
            math: '= n!\\bigl(n + 2 + (n + 1)(n + 2)\\bigr) = n!(n + 2)(1 + n + 1) = n!(n + 2)^2',
            reason: 'Pull out $(n + 2)$ directly (or expand $n^2 + 4n + 4 = (n + 2)^2$).',
            highlight: true,
          },
        ],
        math: ['n! + (n+1)! + (n+2)! = n!\\bigl(1 + (n+1) + (n+1)(n+2)\\bigr) = n!(n^2 + 4n + 4) = n!(n+2)^2'],
        note: 'Factoring out $n!$ simplifies the remaining polynomial cleanly to $(n + 2)^2$, proving $n! + (n + 1)! + (n + 2)! = n!(n + 2)^2$ for every $n \\ge 1$.',
        isKeyManipulation: true,
        tag: 'l12-fact',
        chips: [{ text: '$n!(n+2)^2$', tone: 'gold', tag: 'l12-fact' }],
      },
      {
        label: '2. Reduce to parity of prime valuations of n!',
        lines: [
          {
            math: 'v_p\\bigl(n!(n + 2)^2\\bigr) = v_p(n!) + 2v_p(n + 2)',
            reason: 'Apply the product rule (Thm 2.13(1)) at every prime $p$.',
          },
          {
            math: '2 \\mid \\bigl(v_p(n!) + 2v_p(n + 2)\\bigr) \\iff 2 \\mid v_p(n!) \\iff n! \\text{ is a perfect square}',
            reason: 'Because $2v_p(n + 2)$ is always even, $(n + 2)^2$ never changes the parity of any prime exponent (Thm 2.13(5)).',
            highlight: true,
          },
        ],
        math: ['n!(n+2)^2 = m^2 \\iff n! \\text{ is a square} \\iff \\forall p,\\; 2 \\mid v_p(n!)'],
        note: 'By Theorem 2.13(5), dropping the square factor $(n + 2)^2$ shows that $n!(n + 2)^2$ is a square if and only if $v_p(n!)$ is even for every prime $p$.',
        tag: 'l12-vp',
        chips: [{ text: '$2 \\mid v_p(n!)$', tone: 'blue', tag: 'l12-vp' }],
      },
      {
        label: '3. Rule out 2 ≤ n ≤ 10 via the largest prime ≤ n',
        whyMove: 'To prove $n!$ is not a square, we only need one prime $p$ with $v_p(n!) = 1$: pick the largest prime $p \\le n$ and check $2p > n$.',
        lines: [
          {
            math: 'n = 1:\\; 1! = 1^2 \\implies 1! + 2! + 3! = 1 + 2 + 6 = 9 = 3^2 \\;\\checkmark',
            reason: 'Checks out directly at $n = 1$.',
          },
          {
            math: 'n \\in \\{2, 3\\}:\\; v_2(n!) = 1 \\;(2 \\le n < 4); \\qquad n = 4:\\; v_3(4!) = 1 \\;(3 \\le 4 < 6)',
            reason: 'When $p \\le n < 2p$, the prime $p$ appears exactly once among $\\{1, \\dots, n\\}$, so $v_p(n!) = 1$ is odd.',
          },
          {
            math: 'n \\in \\{5, 6, 7, 8, 9\\}:\\; v_5(n!) = 1 \\;(5 \\le n < 10); \\qquad n = 10:\\; v_7(10!) = 1 \\;(7 \\le 10 < 14)',
            reason: 'Every $2 \\le n \\le 10$ hits an odd valuation $1$, leaving $n = 1$ unique.',
            highlight: true,
          },
        ],
        math: [
          'n = 1:\\; 1! = 1^2 \\;\\checkmark \\;(1!+2!+3! = 9 = 3^2)',
          'n \\in \\{2,3\\}:\\; v_2(n!)=1; \\quad n = 4:\\; v_3(4!)=1',
          'n \\in \\{5,6,7,8,9\\}:\\; v_5(n!)=1; \\quad n = 10:\\; v_7(10!)=1',
        ],
        note: 'Finding a prime $p$ with $p \\le n < 2p$ forces $v_p(n!) = 1$ (odd) for every $2 \\le n \\le 10$, proving $n = 1$ is the unique solution in $[1, 10]$.',
        tag: 'l12-test',
        chips: [{ text: 'Unique $n = 1$', tone: 'green', tag: 'l12-test' }],
      },
    ],
    takeaway:
      'To show $n!$ ($n \\ge 2$) is not a square, take the largest prime $p \\le n$: whenever $n < 2p$, $p$ divides only one factor in $n!$ and yields $v_p(n!) = 1$ (which holds for all $n \\ge 2$ by Bertrand\'s Postulate).',
    pitfall:
      'Do not test $n! + (n + 1)! + (n + 2)!$ by brute-force evaluation for large $n$ or overlook that $(n + 2)^2$ is already a square; factoring out $n!$ first isolates $n!$ so a single odd prime valuation $v_p(n!) = 1$ rules out $2 \\le n \\le 10$ cleanly.',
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
    hint:
      'Multiply both sides by $2$ so that $4xy = (2x)(2y)$ factors cleanly inside $\\mathbb{Z}$ as $(2x - 5)(2y - 3) = K$. List all integer factor pairs of $K$ that keep both $x$ and $y$ positive.',
    keyIdea:
      'The equation has a single bilinear term $2xy$ plus linear terms in $x$ and $y$, which is the signature of SFFT (Thm 2.15(1)). Because the coefficient of $xy$ is $2 \\neq 1$, multiply through by $2$ first so the factored form stays inside $\\mathbb{Z}$.',
    steps: [
      {
        label: '1. Multiply by 2 and factor via SFFT',
        whyMove: 'Because the coefficient of $xy$ is $2$, multiplying the equation by $2$ makes $4xy = (2x)(2y)$ factor cleanly in $\\mathbb{Z}$ with zero fractions (Thm 2.15(1)).',
        lines: [
          {
            math: '2xy - 3x - 5y = 1 \\xleftrightarrow{\\times 2} 4xy - 6x - 10y = 2',
            reason: 'Multiply through by $c = 2$ (reversible equivalence).',
          },
          {
            math: '4xy - 6x - 10y + 15 = 17 \\iff (2x - 5)(2y - 3) = 17',
            reason: 'Add $(-5)(-3) = 15$ to both sides to complete the product.',
            highlight: true,
          },
        ],
        math: ['2xy - 3x - 5y = 1 \\xrightarrow{\\times 2} 4xy - 6x - 10y = 2 \\xrightarrow{+15} (2x - 5)(2y - 3) = 17'],
        note: 'Multiplying by $2$ and adding $15$ converts the bilinear equation cleanly into $(2x - 5)(2y - 3) = 17$, where $17$ is prime.',
        isKeyManipulation: true,
        tag: 'l13-sfft',
        chips: [{ text: '$(2x - 5)(2y - 3) = 17$', tone: 'gold', tag: 'l13-sfft' }],
      },
      {
        label: '2. Restrict divisor pairs using x, y ≥ 1',
        whyMove: 'Always compute the exact minimum value of each shifted factor before throwing away negative divisors of $17$.',
        lines: [
          {
            math: 'x \\ge 1 \\implies 2x - 5 \\ge -3; \\qquad y \\ge 1 \\implies 2y - 3 \\ge -1',
            reason: 'Even though $2x - 5$ and $2y - 3$ can be slightly negative, neither can reach $-17$.',
          },
          {
            math: '(-1, -17) \\text{ fails } 2y - 3 \\ge -1; \\qquad (-17, -1) \\text{ fails } 2x - 5 \\ge -3',
            reason: 'Since $17$ is prime, its only integer factor pairs are $(1, 17), (17, 1), (-1, -17), (-17, -1)$; both negative pairs are eliminated, leaving only $(1, 17)$ and $(17, 1)$.',
            highlight: true,
          },
        ],
        math: ['x, y \\in \\mathbb{Z}_{>0} \\implies 2x - 5 \\ge -3 \\;\\text{ and }\\; 2y - 3 \\ge -1'],
        note: 'Checking the lower bounds $2x - 5 \\ge -3$ and $2y - 3 \\ge -1$ explicitly eliminates $(-1, -17)$ and $(-17, -1)$, leaving only the positive divisor pairs of $17$.',
        tag: 'l13-bds',
        chips: [{ text: '$2x-5 \\ge -3,\\; 2y-3 \\ge -1$', tone: 'blue', tag: 'l13-bds' }],
      },
      {
        label: '3. Solve the surviving positive pairs and verify',
        lines: [
          {
            math: '(2x - 5, 2y - 3) = (1, 17) \\implies (2x, 2y) = (6, 20) \\implies (x, y) = (3, 10)',
            reason: 'Check: $2(3)(10) - 3(3) - 5(10) = 60 - 9 - 50 = 1$.',
          },
          {
            math: '(2x - 5, 2y - 3) = (17, 1) \\implies (2x, 2y) = (22, 4) \\implies (x, y) = (11, 2)',
            reason: 'Check: $2(11)(2) - 3(11) - 5(2) = 44 - 33 - 10 = 1$, giving the exact two positive integer solutions $(3, 10)$ and $(11, 2)$.',
            highlight: true,
          },
        ],
        math: [
          '(2x - 5, 2y - 3) = (1, 17) \\implies (x, y) = (3, 10)',
          '(2x - 5, 2y - 3) = (17, 1) \\implies (x, y) = (11, 2)',
        ],
        note: 'Both surviving pairs yield even values for $2x$ and $2y$, giving the exact two positive integer solutions $(3, 10)$ and $(11, 2)$.',
        tag: 'l13-ans',
        chips: [{ text: '$(3, 10)$ and $(11, 2)$', tone: 'green', tag: 'l13-ans' }],
      },
    ],
    takeaway:
      'For $cxy + ax + by = k$ with $c \\neq 1$, multiplying by $c$ first yields $(cx + b)(cy + a) = ck + ab$ in $\\mathbb{Z}$; always check domain lower bounds explicitly before discarding negative factor pairs.',
    pitfall:
      'On non-monic SFFT equations $(cx + b)(cy + a) = K$, check both the domain lower bounds and the divisibility conditions $c \\mid (d_1 - b)$ and $c \\mid (d_2 - a)$ so that $x$ and $y$ are genuine integers (here $17$ is odd, so $2$ divides $d_1 + 5$ and $d_2 + 3$ automatically, yet even $K$ can produce fractional candidates).',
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
    hint:
      'Write $a = 12x$ and $b = 12y$ with $\\gcd(x, y) = 1$ and $xy = 2520/12$. Prime-factor $210$ to count how prime factors split between $x$ and $y$, then balance $x$ and $y$ near $\\sqrt{210}$ to minimize $x + y$.',
    keyIdea:
      'Fixing both $\\gcd(a, b) = 12$ and $\\operatorname{lcm}(a, b) = 2520$ tells us the minimum and maximum exponent at every prime $p$ via Theorem 2.13(3). Factoring $12$ and $2520$ counts the pairs right away, and normalizing $a = 12x, b = 12y$ turns minimizing $a + b$ into balancing two coprime factors of $2520/12 = 210$.',
    steps: [
      {
        label: '1. Count ordered pairs via Theorem 2.13(3)',
        whyMove: 'Factor both $12$ and $2520$ into primes so $\\gcd = 12$ and $\\operatorname{lcm} = 2520$ lock down the unordered exponent pair $\\{\\min, \\max\\}$ at every prime.',
        lines: [
          {
            math: '12 = 2^2 \\cdot 3^1 \\cdot 5^0 \\cdot 7^0, \\qquad 2520 = 2^3 \\cdot 3^2 \\cdot 5^1 \\cdot 7^1',
            reason: 'Verify $12 \\mid 2520$ (indeed $v_p(12) \\le v_p(2520)$ at every prime).',
          },
          {
            math: '\\{v_2(a), v_2(b)\\} = \\{2, 3\\},\\; \\{v_3\\} = \\{1, 2\\},\\; \\{v_5\\} = \\{0, 1\\},\\; \\{v_7\\} = \\{0, 1\\}',
            reason: 'At each of the four primes, the two exponents are distinct, giving $2$ ways to assign them to $(a, b)$.',
          },
          {
            math: '\\text{Ordered pairs } (a, b):\\; 2 \\cdot 2 \\cdot 2 \\cdot 2 = 2^4 = 16',
            reason: 'Primes vary independently by unique prime factorization (Thm 2.7).',
            highlight: true,
          },
        ],
        math: [
          '12 = 2^2 \\cdot 3^1 \\cdot 5^0 \\cdot 7^0, \\qquad 2520 = 2^3 \\cdot 3^2 \\cdot 5^1 \\cdot 7^1',
          '\\{v_p(a), v_p(b)\\} = \\{v_p(12), v_p(2520)\\} \\;(\\forall p) \\implies 2^4 = 16 \\text{ ordered pairs}',
        ],
        note: 'Because $v_p(12) < v_p(2520)$ at all four primes $2, 3, 5, 7$, each prime offers $2$ independent ordered choices, yielding $2^4 = 16$ ordered pairs $(a, b)$.',
        tag: 'l14-cnt',
        chips: [{ text: '$2^4 = 16$ pairs', tone: 'blue', tag: 'l14-cnt' }],
      },
      {
        label: '2. Normalize a = 12x, b = 12y to minimize a + b',
        whyMove: 'Factor out $12$ so minimizing $a + b = 12(x + y)$ becomes minimizing the sum of two coprime factors of $210$ with fixed product $xy = 210$.',
        lines: [
          {
            math: 'a = 12x,\\; b = 12y \\; (\\gcd(x, y) = 1), \\qquad xy = \\frac{2520}{12} = 210 = 2 \\cdot 3 \\cdot 5 \\cdot 7',
            reason: 'Since $210$ is square-free, every factorization $xy = 210$ is automatically coprime.',
          },
          {
            math: '0 < x_1 < x_2 \\le \\sqrt{210} \\implies \\left(x_1 + \\frac{210}{x_1}\\right) - \\left(x_2 + \\frac{210}{x_2}\\right) = (x_2 - x_1)\\left(\\frac{210}{x_1 x_2} - 1\\right) > 0',
            reason: 'Assuming WLOG $x \\le y$ (so $x \\le \\sqrt{210}$), $x_1 x_2 < 210$ ensures $x + 210/x$ shrinks strictly as $x$ approaches $\\sqrt{210} \\approx 14.49$.',
            highlight: true,
          },
        ],
        math: [
          'a = 12x,\\; b = 12y \\;(\\gcd(x,y) = 1), \\qquad xy = \\frac{2520}{12} = 210 = 2\\cdot 3\\cdot 5\\cdot 7',
          '0 < x_1 < x_2 \\le \\sqrt{210} \\implies \\left(x_1 + \\frac{210}{x_1}\\right) - \\left(x_2 + \\frac{210}{x_2}\\right) = (x_2 - x_1)\\left(\\frac{210}{x_1 x_2} - 1\\right) > 0',
        ],
        note: 'Normalizing $a = 12x, b = 12y$ gives $xy = 210$, and the algebraic difference proves $x + 210/x$ decreases strictly as the smaller factor $x$ climbs toward $\\sqrt{210} \\approx 14.49$.',
        isKeyManipulation: true,
        tag: 'l14-min',
        chips: [{ text: '$xy = 210,\\; x \\to \\sqrt{210}$', tone: 'gold', tag: 'l14-min' }],
      },
      {
        label: '3. Choose the most balanced coprime split (14, 15)',
        lines: [
          {
            math: '\\lfloor\\sqrt{210}\\rfloor = 14, \\qquad 210 = 14 \\cdot 15 \\;(\\gcd(14, 15) = 1)',
            reason: 'The very largest possible integer $x \\le \\sqrt{210}$ divides $210$ immediately.',
          },
          {
            math: '\\{a, b\\} = \\{12 \\cdot 14,\\; 12 \\cdot 15\\} = \\{168, 180\\} \\implies \\min(a + b) = 168 + 180 = 348',
            reason: 'Check: $\\gcd(168, 180) = 12$ and $\\operatorname{lcm}(168, 180) = 12 \\cdot 14 \\cdot 15 = 2520$.',
            highlight: true,
          },
        ],
        math: ['x = 14,\\; y = 15 \\;(\\gcd(14,15) = 1) \\implies \\{a, b\\} = \\{168, 180\\} \\implies a + b = 348'],
        note: 'Since $14 = \\lfloor\\sqrt{210}\\rfloor$ divides $210$ with coprime partner $15$, the minimum sum is attained by $\\{168, 180\\}$, giving $a + b = 348$.',
        tag: 'l14-ans',
        chips: [{ text: '$\\min(a+b) = 348$', tone: 'green', tag: 'l14-ans' }],
      },
    ],
    takeaway:
      'Given $\\gcd(a, b) = g$ and $\\operatorname{lcm}(a, b) = L$ with $g \\mid L$, there are $2^k$ ordered pairs $(a, b)$ (where $k = \\omega(L/g)$ is the number of distinct primes dividing $L/g$), and $a + b = g(x + y)$ is minimized by the coprime factorization $xy = L/g$ closest to $\\sqrt{L/g}$.',
    pitfall:
      'Distinguish ordered pairs, giving $2^4 = 16$, from unordered pairs, giving $8$. Also remember that when $L/g$ is not square-free, you must discard non-coprime splits $xy = L/g$ (such as $6 \\cdot 6 = 36$) before minimizing $x + y$.',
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
    hint:
      'Suppose $\\sqrt{p} + \\sqrt{q} = r \\in \\mathbb{Q}$ and square both sides to isolate $\\sqrt{pq}$. Then check whether $pq$ can be a rational square by comparing $v_p$ on both sides.',
    keyIdea:
      'A sum of two square roots $\\sqrt{p} + \\sqrt{q}$ becomes much simpler after squaring once: the two individual radicals disappear into $p + q$, leaving a single radical $\\sqrt{pq}$ that can be isolated and tested by $p$-adic parity.',
    steps: [
      {
        label: '1. Square once to isolate √(pq)',
        whyMove: 'Squaring turns the two separate radicals $\\sqrt{p} + \\sqrt{q}$ into a single radical $\\sqrt{pq}$ that we can solve for inside $\\mathbb{Q}$.',
        lines: [
          {
            math: 'r := \\sqrt{p} + \\sqrt{q} \\in \\mathbb{Q} \\implies r^2 = p + q + 2\\sqrt{pq}',
            reason: 'Assume for contradiction that $r$ is rational and square both sides.',
          },
          {
            math: '\\sqrt{pq} = \\frac{r^2 - p - q}{2} \\in \\mathbb{Q}',
            reason: 'Because $r, p, q, 2 \\in \\mathbb{Q}$, solving for $\\sqrt{pq}$ forces $\\sqrt{pq}$ to be rational.',
            highlight: true,
          },
        ],
        math: ['r = \\sqrt{p} + \\sqrt{q} \\in \\mathbb{Q} \\implies r^2 = p + q + 2\\sqrt{pq} \\implies \\sqrt{pq} = \\frac{r^2 - p - q}{2} \\in \\mathbb{Q}'],
        note: 'Squaring $\\sqrt{p} + \\sqrt{q} = r \\in \\mathbb{Q}$ isolates $\\sqrt{pq} = (r^2 - p - q)/2 \\in \\mathbb{Q}$, reducing the two-radical problem to a single square root.',
        tag: 'l15-sq',
        chips: [{ text: '$\\sqrt{pq} = \\frac{r^2-p-q}{2} \\in \\mathbb{Q}$', tone: 'blue', tag: 'l15-sq' }],
      },
      {
        label: '2. Clear denominators and compare p-adic valuations',
        lines: [
          {
            math: '\\sqrt{pq} = \\frac{u}{v} \\; (u, v \\in \\mathbb{Z}_{>0}) \\implies pqv^2 = u^2',
            reason: 'Since $\\sqrt{pq} > 0$, write $\\sqrt{pq} = u/v$ with $u, v \\in \\mathbb{Z}_{>0}$, then square and clear $v^2$ to reach an equation of positive integers.',
          },
          {
            math: 'p \\neq q \\text{ prime} \\implies v_p(pq) = 1 \\implies v_p(pqv^2) = 1 + 2v_p(v) = 2v_p(u) = v_p(u^2)',
            reason: 'Apply the product rule (Thm 2.13(1)) at the prime $p$ (distinctness $p \\neq q$ ensures $v_p(q) = 0$).',
            highlight: true,
          },
        ],
        math: ['\\sqrt{pq} = \\frac{u}{v} \\; (u, v \\in \\mathbb{Z}_{>0}) \\implies pqv^2 = u^2', '1 + 2v_p(v) = v_p(pqv^2) = v_p(u^2) = 2v_p(u)'],
        note: 'Writing $\\sqrt{pq} = u/v$ gives $pqv^2 = u^2$, and because $p \\neq q$ are distinct primes, taking $v_p$ yields $1 + 2v_p(v) = 2v_p(u)$.',
        isKeyManipulation: true,
        tag: 'l15-vp',
        chips: [{ text: '$1 + 2v_p(v) = 2v_p(u)$', tone: 'gold', tag: 'l15-vp' }],
      },
      {
        label: '3. Reach a parity contradiction',
        lines: [
          {
            math: '1 + 2v_p(v) \\text{ is odd}, \\quad 2v_p(u) \\text{ is even} \\; (\\bot) \\implies \\sqrt{p} + \\sqrt{q} \\notin \\mathbb{Q}',
            reason: 'An odd integer can never equal an even integer, proving $\\sqrt{p} + \\sqrt{q}$ is irrational.',
            highlight: true,
          },
        ],
        math: ['\\text{Odd} = \\text{Even} \\;(\\text{contradiction}) \\implies \\sqrt{p} + \\sqrt{q} \\notin \\mathbb{Q}'],
        note: 'Comparing parities in $1 + 2v_p(v) = 2v_p(u)$ yields an immediate contradiction, proving $\\sqrt{p} + \\sqrt{q}$ is irrational for all distinct primes $p, q$.',
        tag: 'l15-done',
        chips: [{ text: '$\\sqrt{p} + \\sqrt{q} \\notin \\mathbb{Q}$', tone: 'green', tag: 'l15-done' }],
      },
    ],
    altSolutions: [
      {
        title: 'Alt: Conjugate rationalization without squaring',
        summary: 'Divides p - q by r = √p + √q to obtain √p - √q ∈ Q, then averages the two rational values to isolate √p ∈ Q.',
        steps: [
          {
            label: '1. Rationalize via the conjugate √p - √q',
            lines: [
              {
                math: 'r = \\sqrt{p} + \\sqrt{q} \\in \\mathbb{Q}_{>0} \\implies \\sqrt{p} - \\sqrt{q} = \\frac{p - q}{\\sqrt{p} + \\sqrt{q}} = \\frac{p - q}{r} \\in \\mathbb{Q}',
                reason: 'Since $r > 0$, dividing $(\\sqrt{p} + \\sqrt{q})(\\sqrt{p} - \\sqrt{q}) = p - q$ by $r$ is valid.',
                highlight: true,
              },
            ],
            math: ['r = \\sqrt{p} + \\sqrt{q} \\in \\mathbb{Q}_{>0} \\implies \\sqrt{p} - \\sqrt{q} = \\frac{p - q}{r} \\in \\mathbb{Q}'],
            note: 'Because $p, q > 0$, the sum $r = \\sqrt{p} + \\sqrt{q}$ is strictly positive. Dividing the identity $(\\sqrt{p} + \\sqrt{q})(\\sqrt{p} - \\sqrt{q}) = p - q$ by $r \\in \\mathbb{Q}_{>0}$ shows that $\\sqrt{p} - \\sqrt{q} = (p - q)/r$ is also rational.',
            isKeyManipulation: true,
            tag: 'l15-alt1',
            chips: [{ text: '$\\sqrt{p} - \\sqrt{q} = (p-q)/r \\in \\mathbb{Q}$', tone: 'gold', tag: 'l15-alt1' }],
          },
          {
            label: '2. Average the sum and difference to isolate √p',
            lines: [
              {
                math: '\\sqrt{p} = \\frac{1}{2}\\left(r + \\frac{p - q}{r}\\right) \\in \\mathbb{Q} \\quad (\\bot \\text{ to Thm 2.16(1), since } v_p(p) = 1)',
                reason: 'Adding $\\sqrt{p} + \\sqrt{q}$ and $\\sqrt{p} - \\sqrt{q}$ cancels $\\sqrt{q}$ immediately.',
                highlight: true,
              },
            ],
            math: ['\\sqrt{p} = \\frac{1}{2}\\left(r + \\frac{p - q}{r}\\right) \\in \\mathbb{Q} \\quad (\\text{contradicts Thm 2.16(1)})'],
            note: 'Adding $\\sqrt{p} + \\sqrt{q} = r$ and $\\sqrt{p} - \\sqrt{q} = (p - q)/r$ and dividing by $2$ forces $\\sqrt{p} \\in \\mathbb{Q}$. Since $v_p(p) = 1$ is odd, Theorem 2.16(1) rules out $\\sqrt{p} \\in \\mathbb{Q}$, a contradiction.',
            tag: 'l15-alt2',
            chips: [{ text: '$\\sqrt{p} \\in \\mathbb{Q}$ (contradiction)', tone: 'green', tag: 'l15-alt2' }],
          },
        ],
      },
    ],
    takeaway:
      'Squaring $\\sqrt{p} + \\sqrt{q}$ reduces a two-radical sum to a single radical $\\sqrt{pq}$, which Theorem 2.16(1) rules out because $v_p(pq) = 1$ is odd.',
    pitfall:
      'In the squaring proof, distinctness $p \\neq q$ is required for $v_p(pq) = 1$ (if $p = q$, then $\\sqrt{pq} = p \\in \\mathbb{Q}$, though $\\sqrt{p} + \\sqrt{p} = 2\\sqrt{p}$ is still irrational directly from $\\sqrt{p} \\notin \\mathbb{Q}$).',
    relations: [
      { kind: 'requires', target: '2/thm-2.16' },
      { kind: 'requires', target: '2/thm-2.7' },
      { kind: 'motivates', target: '2/l2.1' },
    ],
  },
];
