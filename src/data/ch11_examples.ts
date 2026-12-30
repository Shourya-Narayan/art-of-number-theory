import type { ProofItemData } from './types';

/**
 * Chapter 11 (Part A): Worked Examples (8 items: we-11.16 through we-11.23)
 * Original PDF pages 414-420.
 */
export const CH11_EXAMPLE_ITEMS: ProofItemData[] = [
  {
    id: 'we-11.16',
    chapter: 11,
    badge: 'WE 11.16',
    title: 'Play 1: Weighted SFFT and Residue Filtering',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    source: 'Chapter 11 · Play 1 General SFFT',
    priority: 'essential',
    page: 414,
    statement:
      'Find all pairs of integers $(x, y) \\in \\mathbb{Z}^2$ such that $3xy - 5x - 7y = 19$, and count how many solutions exist.',
    hint:
      'Multiply the entire equation by the $xy$-coefficient $3$ so that $9xy = (3x)(3y)$ factors cleanly in $\\mathbb{Z}$ as $(3x - 7)(3y - 5) = K$. Test all signed divisors of $K$ and keep those yielding integer $x$ and $y$.',
    keyIdea:
      'A bilinear equation $axy + bx + cy = k$ with leading coefficient $a \\neq 1$ cannot be factored directly into $(x + \\cdot)(y + \\cdot)$ over $\\mathbb{Z}$ because of fractions. Scaling both sides by $a = 3$ absorbs the denominators into $(3x - 7)(3y - 5) = 92$, leaving a finite divisor check modulo $3$.',
    steps: [
      {
        label: '1. Scale by 3 and Complete the SFFT Rectangle',
        whyMove:
          'Trying to factor $3xy - 5x - 7y$ directly produces fractional shifts $(x - 7/3)(3y - 5)$; scaling the whole equation by the leading coefficient $3$ turns $3xy$ into $(3x)(3y)$ so the SFFT rectangle completes purely in $\\mathbb{Z}$.',
        lines: [
          {
            math: '3(3xy - 5x - 7y) = 3 \\cdot 19 \\iff 9xy - 15x - 21y = 57',
            reason: 'Multiply through by $3$ so the quadratic term becomes the symmetric product $(3x)(3y)$.',
          },
          {
            math: '(3x)(3y) - 5(3x) - 7(3y) + (-7)(-5) = 57 + 35',
            reason: 'Add $(-7)(-5) = 35$ to both sides to complete the bilinear rectangle (Theorem 11.1, General SFFT).',
          },
          {
            math: '(3x - 7)(3y - 5) = 92',
            reason: 'Factor the left side cleanly over $\\mathbb{Z}$, reducing the equation to signed factorizations of $92$.',
            highlight: true,
          },
        ],
        math: [
          '3(3xy - 5x - 7y) = 57 \\iff 9xy - 15x - 21y + 35 = 57 + 35 \\iff (3x - 7)(3y - 5) = 92',
        ],
        note: 'Multiplying by $3$ avoids fractions and puts $3xy - 5x - 7y = 19$ directly into the factored form $(3x - 7)(3y - 5) = 92$.',
        isKeyManipulation: true,
        tag: 'we-11.16-sfft',
        chips: [{ text: '(3x − 7)(3y − 5) = 92', tone: 'blue' }],
      },
      {
        label: '2. Filter All Integer Divisors of 92 Modulo 3',
        whyMove:
          'Because we multiplied by $3$, not every factor pair of $92$ yields integer $(x, y)$; filtering $d = 3x - 7$ modulo $3$ eliminates invalid splits before solving for coordinates.',
        lines: [
          {
            math: '92 = 2^2 \\cdot 23 \\implies 2\\tau(92) = 2(3)(2) = 12 \\text{ signed divisors}',
            reason: 'Factor $92$ to count all positive and negative integer divisors: $\\pm 1, \\pm 2, \\pm 4, \\pm 23, \\pm 46, \\pm 92$.',
          },
          {
            math: '3x - 7 = d \\iff x = \\frac{d + 7}{3} \\in \\mathbb{Z} \\iff d \\equiv -7 \\equiv 2 \\pmod{3}',
            reason: 'Integrality of $x$ requires $3 \\mid (d + 7)$, which pins the residue class $d \\equiv 2 \\pmod{3}$.',
          },
          {
            math: 'd \\equiv 2 \\pmod{3},\\; 92 \\equiv 2 \\pmod{3} \\implies \\frac{92}{d} \\equiv 1 \\pmod{3} \\implies y = \\frac{92/d + 5}{3} \\in \\mathbb{Z}',
            reason: 'Since $2 \\cdot 1 \\equiv 2 \\equiv 92 \\pmod{3}$, the cofactor $92/d$ satisfies $3 \\mid (92/d + 5)$ automatically.',
          },
          {
            math: 'd \\in \\{2,\\; 23,\\; 92,\\; -1,\\; -4,\\; -46\\} \\qquad (6 \\text{ surviving divisors})',
            reason: 'Reduce each of the $12$ divisors modulo $3$ to keep the exact $6$ values congruent to $2 \\pmod{3}$.',
            highlight: true,
          },
        ],
        math: [
          '92 = 2^2 \\cdot 23 \\implies 2\\tau(92) = 12 \\text{ divisors } d \\in \\{\\pm 1, \\pm 2, \\pm 4, \\pm 23, \\pm 46, \\pm 92\\}',
          '3x - 7 = d \\iff d \\equiv 2 \\pmod{3} \\iff \\frac{92}{d} \\equiv 1 \\pmod{3} \\iff 3y - 5 = \\frac{92}{d} \\text{ has } y \\in \\mathbb{Z}',
        ],
        note: 'Since $92 \\equiv 2 \\pmod{3}$, any divisor $d \\equiv 2 \\pmod{3}$ forces $92/d \\equiv 1 \\pmod{3}$, so $x$ and $y$ are integers together. Exactly $6$ of the $12$ divisors satisfy this congruence: $d \\in \\{2, 23, 92, -1, -4, -46\\}$.',
        isKeyManipulation: true,
        tag: 'we-11.16-div',
        chips: [{ text: 'Filter d ≡ 2 (mod 3) ⇒ 6 hits', tone: 'green' }],
      },
      {
        label: '3. Recover All 6 Integer Pairs (x, y)',
        whyMove:
          'Map each of the $6$ surviving divisors $d \\equiv 2 \\pmod{3}$ back to $(x, y) = ((d + 7)/3,\\; (92/d + 5)/3)$, contrasting with the monic $a = 1$ case where every signed divisor yields an integer pair.',
        lines: [
          {
            math: 'd = 2 \\mapsto (3, 17), \\qquad d = 23 \\mapsto (10, 3), \\qquad d = 92 \\mapsto (33, 2)',
            reason: 'Evaluate $x = (d + 7)/3$ and $y = (92/d + 5)/3$ on the three positive surviving divisors.',
          },
          {
            math: 'd = -1 \\mapsto (2, -29), \\qquad d = -4 \\mapsto (1, -6), \\qquad d = -46 \\mapsto (-13, 1)',
            reason: 'Evaluate the same recovery map on the three negative surviving divisors so no negative-sign pairs are lost.',
          },
          {
            math: '(x, y) \\in \\{(3, 17),\\; (10, 3),\\; (33, 2),\\; (2, -29),\\; (1, -6),\\; (-13, 1)\\} \\qquad (6 \\text{ solutions})',
            reason: 'Collect all $6$ verified integer pairs; each satisfies $3xy - 5x - 7y = 19$.',
            highlight: true,
          },
        ],
        math: [
          'd \\in \\{2, 23, 92\\} \\implies (x, y) \\in \\{(3, 17),\\; (10, 3),\\; (33, 2)\\}',
          'd \\in \\{-1, -4, -46\\} \\implies (x, y) \\in \\{(2, -29),\\; (1, -6),\\; (-13, 1)\\}',
        ],
        note: 'Solving $x = (d + 7)/3$ and $y = (92/d + 5)/3$ gives all $6$ solutions. Compare this with the monic $a = 1$ case in Ch. 2 L2.5 (CMI 2011 C1), where every divisor yields an integer pair.',
        tag: 'we-11.16-bij',
        chips: [{ text: 'Exactly 6 integer pairs', tone: 'gold' }],
      },
    ],
    pitfall:
      'When $a > 1$ in $axy + bx + cy = k$, do not answer $2\\tau(|ak + bc|)$ without checking divisibility by $a$. Scaling by $a$ introduces factor pairs that fail $d \\equiv c \\pmod{a}$; here only $6$ of the $12$ divisors of $92$ produce integer $(x, y)$.',
    altSolutions: [
      {
        title: "Alt: Solving for One Variable & Polynomial Long Division",
        summary: "Isolate $y = \\frac{5x + 19}{3x - 7}$ directly, multiply by $3$ to divide cleanly as $3y = 5 + \\frac{92}{3x - 7}$, and test divisors of $92$ with zero SFFT memorization.",
        steps: [
          {
            label: "1. Isolate y as a rational function of x",
            whyMove:
              "Because $y$ appears only linearly in $3xy - 5x - 7y = 19$, solving directly for $y$ converts the equation into an integrality test on a rational function of $x$ with linear denominator $3x - 7$.",
            lines: [
              {
                math: "3xy - 7y = 5x + 19 \\iff (3x - 7)y = 5x + 19",
                reason: "Collect all $y$-terms on the left and move the remaining terms in $x$ to the right.",
              },
              {
                math: "3x - 7 \\neq 0 \\; (\\forall\\, x \\in \\mathbb{Z}) \\implies y = \\frac{5x + 19}{3x - 7}",
                reason: "Since $3 \\nmid 7$, the linear denominator $3x - 7$ never vanishes on $\\mathbb{Z}$, so division is unconditional.",
                highlight: true,
              },
            ],
            math: [
              "(3x - 7)y = 5x + 19 \\implies y = \\frac{5x + 19}{3x - 7} \\quad (3x - 7 \\neq 0 \\text{ for } x \\in \\mathbb{Z})"
            ],
            note: "Because $3x - 7$ is never zero for any integer $x$, we can safely divide by $3x - 7$ and isolate $y$ directly. Multiplying the numerator by $3$ eliminates fractions during polynomial division.",
            tag: "we-11.16-alt-1",
            chips: [
              {
                text: "Isolate $y = \\frac{5x+19}{3x-7}$",
                tone: "blue",
                tag: "we-11.16-alt-1"
              }
            ]
          },
          {
            label: "2. Perform Euclidean division on 3y = (15x + 57)/(3x − 7)",
            whyMove:
              "Multiplying $y$ by $3$ aligns the numerator's leading coefficient $15$ as a multiple of $3$, allowing polynomial division to strip $x$ out of the numerator completely.",
            lines: [
              {
                math: "3y = \\frac{15x + 57}{3x - 7} = \\frac{5(3x - 7) + 35 + 57}{3x - 7}",
                reason: "Write $15x = 5(3x - 7) + 35$ so the linear $x$-term cancels cleanly against the denominator.",
              },
              {
                math: "3y = 5 + \\frac{92}{3x - 7} \\implies (3x - 7) \\mid 92",
                reason: "Because $3y$ and $5$ are integers, the fraction $92/(3x - 7)$ must be an integer, capping $3x - 7$ to divisors of $92$.",
                highlight: true,
              },
            ],
            math: [
              "3y = \\frac{15x + 57}{3x - 7} = \\frac{5(3x - 7) + 92}{3x - 7} = 5 + \\frac{92}{3x - 7}"
            ],
            note: "Dividing $15x + 57$ by $3x - 7$ splits off the constant quotient $5$ and constant remainder $92$. For $y$ to be an integer, $3x - 7$ must divide $92$ and satisfy $3 \\mid (5 + 92/(3x - 7))$.",
            isKeyManipulation: true,
            tag: "we-11.16-alt-2",
            chips: [
              {
                text: "$(3x - 7) \\mid 92$",
                tone: "gold",
                tag: "we-11.16-alt-2"
              }
            ]
          },
          {
            label: "3. Filter divisors d = 3x − 7 ≡ 2 (mod 3) of 92",
            lines: [
              {
                math: "d = 3x - 7 \\equiv 2 \\pmod{3} \\implies d \\in \\{-46,\\; -4,\\; -1,\\; 2,\\; 23,\\; 92\\}",
                reason: "Retain the $6$ signed divisors of $92$ congruent to $2 \\pmod{3}$; each makes $5 + 92/d \\equiv 5 + 1 \\equiv 0 \\pmod{3}$.",
              },
              {
                math: "(x, y) \\in \\{(-13, 1),\\; (1, -6),\\; (2, -29),\\; (3, 17),\\; (10, 3),\\; (33, 2)\\}",
                reason: "Recover $x = (d + 7)/3$ and $y = (5 + 92/d)/3$ to list all $6$ integer solutions.",
                highlight: true,
              },
            ],
            math: [
              "d \\in \\{-46, -4, -1, 2, 23, 92\\} \\implies (x, y) \\in \\{(-13, 1), (1, -6), (2, -29), (3, 17), (10, 3), (33, 2)\\}"
            ],
            note: "Testing the $12$ integer divisors of $92$ for $d \\equiv 2 \\pmod{3}$ retains exactly $6$ values of $d$, automatically making $5 + 92/d$ divisible by $3$ and recovering all $6$ integer solutions.",
            tag: "we-11.16-alt-3",
            chips: [
              {
                text: "$6$ integer solutions",
                tone: "green",
                tag: "we-11.16-alt-3"
              }
            ]
          }
        ]
      }
    ],
    takeaway:
      'For a non-monic bilinear equation $axy + bx + cy = k$, scale by $a$ to obtain $(ax + c)(ay + b) = ak + bc$, then retain only the divisors $d \\mid (ak + bc)$ satisfying $d \\equiv c \\pmod{a}$ and $(ak + bc)/d \\equiv b \\pmod{a}$.',
    relations: [
      { kind: 'requires', target: '11/thm-11.1' },
      { kind: 'appliesTo', target: '11/l1.1' },
    ],
  },
  {
    id: 'we-11.17',
    chapter: 11,
    badge: 'WE 11.17',
    title: 'Play 2: Simultaneous Square Squeezing (Titu Intro 41)',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    source: 'Titu 104 · Introductory 41',
    priority: 'essential',
    page: 415,
    statement:
      'Find all pairs $(x, y)$ of **nonnegative** integers such that $x^2 + 3y$ and $y^2 + 3x$ are simultaneously perfect squares.',
    hint:
      'By symmetry assume $x \\ge y \\ge 0$, handle the boundary $y = 0$ first, and for $x \\ge y \\ge 1$ sandwich $x^2 + 3y$ between $x^2$ and $(x + 2)^2$. That leaves only two linear cases for $x^2 + 3y$ to substitute into $y^2 + 3x$.',
    keyIdea:
      'Two symmetric expressions of the form $x^2 + O(x)$ naturally suggest ordering $x \\ge y \\ge 0$ and trapping the larger square between consecutive squares. Checking the boundary $y = 0$ first isolates an infinite family, after which $x \\ge y \\ge 1$ sandwiches $x^2 + 3y$ tightly enough to force a linear relation.',
    steps: [
      {
        label: '1. Boundary Case y = 0 (Infinite Family)',
        whyMove:
          'Because the problem permits nonnegative integers, strict square inequalities $x^2 < x^2 + 3y$ fail when $y = 0$; peel off the boundary $y = 0$ first after imposing WLOG $x \\ge y \\ge 0$ by symmetry.',
        lines: [
          {
            math: '\\text{WLOG } x \\ge y \\ge 0; \\qquad y = 0 \\implies x^2 + 3y = x^2 \\text{ (already a square)}',
            reason: 'Use the symmetry of $(x, y)$ to assume $x \\ge y \\ge 0$, then substitute $y = 0$ into the first expression.',
          },
          {
            math: 'y^2 + 3x = 3x = s^2 \\; (s \\in \\mathbb{Z}_{\\ge 0}) \\implies 3 \\mid s \\implies s = 3t \\implies x = 3t^2',
            reason: 'Because $3$ is prime and $3 \\mid s^2$, Euclid’s Lemma forces $3 \\mid s$, parametrizing $x = 3t^2$ for $t \\ge 0$.',
          },
          {
            math: '(x, y) = (3t^2, 0) \\quad \\text{or} \\quad (0, 3t^2) \\qquad (t \\in \\mathbb{Z}_{\\ge 0})',
            reason: 'Restore symmetry between $x$ and $y$ to capture the full infinite boundary family, including $(0, 0)$.',
            highlight: true,
          },
        ],
        math: [
          'y = 0 \\implies x^2 + 3y = x^2,\\; y^2 + 3x = 3x = s^2 \\; (s \\in \\mathbb{Z}_{\\ge 0}) \\iff x = 3t^2 \\quad (t \\in \\mathbb{Z}_{\\ge 0})',
        ],
        note: 'When $y = 0$, the first condition holds automatically and the second requires $3x$ to be a square, giving $x = 3t^2$. Restoring symmetry yields $(3t^2, 0)$ and $(0, 3t^2)$ for every $t \\ge 0$, including $(0, 0)$.',
        tag: 'we-11.17-zero',
        chips: [{ text: '(3t², 0) and (0, 3t²)', tone: 'violet' }],
      },
      {
        label: '2. Squeeze the Larger Variable Expression x² + 3y',
        whyMove:
          'With $x \\ge y \\ge 1$, the offset $3y$ is bounded above by $3x$, which is strictly smaller than the gap $(x + 2)^2 - x^2 = 4x + 4$; squeezing the larger-variable expression first pins down a single linear equation.',
        lines: [
          {
            math: 'x \\ge y \\ge 1 \\implies x^2 < x^2 + 3y \\le x^2 + 3x < x^2 + 4x + 4 = (x + 2)^2',
            reason: 'Use $y \\ge 1$ for the strict lower bound $x^2 < x^2 + 3y$ and $y \\le x$ to cap $3y \\le 3x < 4x + 4$.',
          },
          {
            math: 'x^2 + 3y = (x + 1)^2 = x^2 + 2x + 1',
            reason: 'By Theorem 11.4, $(x + 1)^2$ is the sole integer square lying strictly between $x^2$ and $(x + 2)^2$.',
          },
          {
            math: '3y = 2x + 1 \\iff x = \\frac{3y - 1}{2}',
            reason: 'Cancel $x^2$ from both sides to lock a linear relation expressing $x$ directly in terms of $y$.',
            highlight: true,
          },
        ],
        math: [
          'x \\ge y \\ge 1 \\implies x^2 < x^2 + 3y \\le x^2 + 3x < x^2 + 4x + 4 = (x + 2)^2',
          '\\implies x^2 + 3y = (x + 1)^2 = x^2 + 2x + 1 \\implies 3y = 2x + 1',
        ],
        note: 'Because $x \\ge y \\ge 1$, the term $3y$ is positive yet strictly smaller than $4x + 4$. The only perfect square strictly between $x^2$ and $(x + 2)^2$ is $(x + 1)^2$, reducing the first condition to $x = \\frac{3y - 1}{2}$.',
        isKeyManipulation: true,
        tag: 'we-11.17-sq1',
        chips: [{ text: '3y = 2x + 1', tone: 'blue' }],
      },
      {
        label: '3. Squeeze the Second Expression y² + 3x',
        whyMove:
          'Substituting $x = (3y - 1)/2$ turns $y^2 + 3x$ into $y^2 + \\frac{9}{2}y - \\frac{3}{2}$, which lies tightly between $(y + 1)^2$ and $(y + 3)^2$ once the small boundary $y = 1$ is checked separately.',
        lines: [
          {
            math: 'y = 1 \\implies x = \\frac{3(1) - 1}{2} = 1 \\implies 1^2 + 3(1) = 4 = 2^2',
            reason: 'Check the small case $y = 1$ explicitly before applying a strict $y \\ge 2$ lower bound, finding $(1, 1)$.',
          },
          {
            math: 'y \\ge 2 \\implies (y^2 + 3x) - (y + 1)^2 = \\frac{9y - 3}{2} - (2y + 1) = \\frac{5y - 5}{2} > 0',
            reason: 'Substitute $3x = (9y - 3)/2$ to confirm $y^2 + 3x > (y + 1)^2$ strictly whenever $y \\ge 2$.',
          },
          {
            math: '(y + 3)^2 - (y^2 + 3x) = (6y + 9) - \\frac{9y - 3}{2} = \\frac{3y + 21}{2} > 0',
            reason: 'Compare against $(y + 3)^2 = y^2 + 6y + 9$ to obtain the strict upper bound $y^2 + 3x < (y + 3)^2$.',
          },
          {
            math: '(y + 1)^2 < y^2 + 3x < (y + 3)^2 \\implies y^2 + 3x = (y + 2)^2 \\iff 3x = 4y + 4',
            reason: 'The lone perfect square strictly between $(y + 1)^2$ and $(y + 3)^2$ is $(y + 2)^2$, yielding a second linear equation.',
            highlight: true,
          },
        ],
        math: [
          'y = 1 \\implies x = 1:\\; 1^2 + 3 = 4 = 2^2 \\; \\checkmark',
          'y \\ge 2 \\implies (y + 1)^2 < y^2 + 3x < (y + 3)^2 \\quad \\text{since } (y+3)^2 - (y^2 + 3x) = \\frac{3y + 21}{2} > 0',
        ],
        note: 'Checking $y = 1$ directly yields $(1, 1)$. For $y \\ge 2$, we have $3x \\ge 3y > 2y + 1$ while substituting $x = \\frac{3y - 1}{2}$ gives $y^2 + 3x < (y + 3)^2$, forcing $y^2 + 3x = (y + 2)^2$ and hence $3x = 4y + 4$.',
        isKeyManipulation: true,
        tag: 'we-11.17-sq2',
        chips: [{ text: 'y ≥ 2 ⇒ 3x = 4y + 4', tone: 'green' }],
      },
      {
        label: '4. Solve the Linear System and Restore Symmetry',
        whyMove:
          'Solve the two coupled linear relations from Steps 2 and 3 to pinpoint the unique $y \\ge 2$ pair, then verify both squares and drop the WLOG ordering $x \\ge y$ to restore symmetric solutions.',
        lines: [
          {
            math: '2x = 3y - 1, \\quad 3x = 4y + 4 \\implies 3(3y - 1) = 2(4y + 4) \\implies 9y - 3 = 8y + 8',
            reason: 'Equate the two expressions for $6x$ to eliminate $x$ and isolate $y$.',
          },
          {
            math: 'y = 11,\\; x = 16 \\implies 16^2 + 3(11) = 289 = 17^2, \\quad 11^2 + 3(16) = 169 = 13^2',
            reason: 'Back-substitute $y = 11$ into $2x = 3y - 1$ and verify both squares directly.',
          },
          {
            math: '(x, y) \\in \\{(3t^2, 0),\\; (0, 3t^2) : t \\ge 0\\} \\cup \\{(1, 1),\\; (16, 11),\\; (11, 16)\\}',
            reason: 'Restore the dropped symmetry $x \\ge y$ to state the complete nonnegative solution set.',
            highlight: true,
          },
        ],
        math: [
          '2x = 3y - 1,\\; 3x = 4y + 4 \\implies 3(3y - 1) = 2(4y + 4) \\implies y = 11,\\; x = 16',
          '16^2 + 3(11) = 289 = 17^2, \\qquad 11^2 + 3(16) = 169 = 13^2',
        ],
        note: 'Eliminating $x$ determines $(16, 11)$, and direct verification confirms both squares. Restoring symmetry gives the full solution set: $(3t^2, 0)$ and $(0, 3t^2)$ for $t \\ge 0$, together with $(1, 1)$, $(16, 11)$, and $(11, 16)$.',
        tag: 'we-11.17-sol',
        chips: [{ text: '(1,1), (16,11), (11,16) + 0-family', tone: 'gold' }],
      },
    ],
    altSolutions: [
      {
        title: "Alt: Completing the Square to Difference of Squares (4y + 9)² − (4b)² = 105",
        summary: "After squeezing $x^2 + 3y = (x + 1)^2$ to obtain $2x = 3y - 1$, substitute into $y^2 + 3x = b^2$ and factor directly into divisors of $105$ instead of running a second squeeze.",
        steps: [
          {
            label: "1. Substitute 2x = 3y − 1 into y² + 3x = b² and clear fractions",
            whyMove:
              "Once the first square squeeze locks $2x = 3y - 1$, substituting $x$ straight into $y^2 + 3x = b^2$ collapses the system into a single-variable quadratic square equation ready for difference-of-squares factoring.",
            lines: [
              {
                math: "x \\ge y \\ge 1 \\implies 3y = 2x + 1 \\implies x = \\frac{3y - 1}{2}",
                reason: "Reuse the first squeeze $x^2 < x^2 + 3y < (x + 2)^2$ from the main proof to express $x$ in terms of $y$.",
              },
              {
                math: "y^2 + 3\\left(\\frac{3y - 1}{2}\\right) = b^2 \\iff 4y^2 + 18y - 6 = 4b^2",
                reason: "Substitute $x = (3y - 1)/2$ and multiply through by $4$ to clear fractions while keeping both squared terms even.",
                highlight: true,
              },
            ],
            math: [
              "x \\ge y \\ge 1 \\implies 3y = 2x + 1 \\implies 4y^2 + 6(3y - 1) = 4b^2 \\iff 4y^2 + 18y - 6 = 4b^2"
            ],
            note: "Once the boundary $y = 0$ is handled and $x^2 < x^2 + 3y < (x + 2)^2$ locks $2x = 3y - 1$, substituting $x = (3y - 1)/2$ into $y^2 + 3x = b^2$ eliminates $x$ completely.",
            tag: "we-11.17-alt-1",
            chips: [
              {
                text: "$4y^2 + 18y - 6 = 4b^2$",
                tone: "blue",
                tag: "we-11.17-alt-1"
              }
            ]
          },
          {
            label: "2. Multiply by 4 and complete the square into a finite divisor check",
            whyMove:
              "Because the middle coefficient $18$ in $4y^2 + 18y$ is not divisible by $4$, multiplying once more by $4$ makes $16y^2 + 72y = (4y + 9)^2 - 81$ integral and converts the equation into a difference of squares.",
            lines: [
              {
                math: "16y^2 + 72y - 24 = 16b^2 \\iff (4y + 9)^2 - 81 - 24 = (4b)^2",
                reason: "Multiply by $4$ and absorb $16y^2 + 72y$ into $(4y + 9)^2 - 81$ without fractions.",
              },
              {
                math: "(4y + 9)^2 - (4b)^2 = 105 \\iff (4y + 9 - 4b)(4y + 9 + 4b) = 105",
                reason: "Factor the difference of squares; taking $b > 0$ makes $4y + 9 + 4b > 0$, so positivity of $105$ forces both factors to be positive divisors of $105 = 3 \\cdot 5 \\cdot 7$.",
                highlight: true,
              },
            ],
            math: [
              "16y^2 + 72y - 24 = 16b^2 \\iff (4y + 9)^2 - (4b)^2 = 105 \\iff (4y + 9 - 4b)(4y + 9 + 4b) = 105"
            ],
            note: "Multiplying by $4$ makes $72y$ divisible by $2 \\cdot 4 = 8$ cleanly, completing the square $(4y + 9)^2 - 81 - 24 = (4b)^2$ and pinning the product of two positive integer factors to $105 = 3 \\cdot 5 \\cdot 7$.",
            isKeyManipulation: true,
            tag: "we-11.17-alt-2",
            chips: [
              {
                text: "$(4y+9-4b)(4y+9+4b) = 105$",
                tone: "gold",
                tag: "we-11.17-alt-2"
              }
            ]
          },
          {
            label: "3. Test the four factor pairs of 105 for 8 | (u + v − 18)",
            lines: [
              {
                math: "u := 4y + 9 - 4b < v := 4y + 9 + 4b \\implies u + v = 8y + 18 \\equiv 2 \\pmod{8}",
                reason: "Sum the two factors to eliminate $b$ and impose the integrality filter $u + v \\equiv 2 \\pmod{8}$.",
              },
              {
                math: "(1, 105):\\; u + v = 106 \\implies y = 11,\\; x = 16; \\qquad (5, 21):\\; u + v = 26 \\implies y = 1,\\; x = 1",
                reason: "Solve $8y + 18 = u + v$ on the two surviving factor pairs and recover $x = (3y - 1)/2$.",
              },
              {
                math: "(3, 35) \\mapsto 38 \\equiv 6,\\; (7, 15) \\mapsto 22 \\equiv 6 \\pmod{8} \\implies \\{(1, 1),\\; (16, 11),\\; (11, 16)\\}",
                reason: "Reject the remaining two factor pairs modulo $8$ and restore symmetry for the positive solutions.",
                highlight: true,
              },
            ],
            math: [
              "(u, v) = (1, 105) \\implies 8y + 18 = 106 \\implies y = 11,\\; x = 16",
              "(u, v) = (5, 21) \\implies 8y + 18 = 26 \\implies y = 1,\\; x = 1; \\qquad (3, 35),\\; (7, 15) \\text{ fail } 8 \\mid (u + v - 18)"
            ],
            note: "Adding the two factors gives $u + v = 8y + 18$, so only factor pairs with $u + v \\equiv 2 \\pmod{8}$ survive, immediately isolating $(1, 1)$ and $(16, 11)$ (plus $(11, 16)$ by symmetry).",
            tag: "we-11.17-alt-3",
            chips: [
              {
                text: "$(1, 1), (16, 11), (11, 16)$",
                tone: "green",
                tag: "we-11.17-alt-3"
              }
            ]
          }
        ]
      }
    ],
    takeaway:
      'In a symmetric square-bounding problem over nonnegative integers, handle $y = 0$ before assuming $x \\ge y \\ge 1$, then bound the expression built around the larger variable first so the linear relation carries into the second bound.',
    pitfall:
      'Assuming $x \\ge y \\ge 1$ from the outset discards the entire infinite boundary family $(3t^2, 0)$ and $(0, 3t^2)$ (including $(0, 0)$) permitted by nonnegative integers; and skipping the small case $y = 1$ before applying the $y \\ge 2$ squeeze drops $(1, 1)$.',
    relations: [
      { kind: 'requires', target: '11/lem-11.3' },
      { kind: 'requires', target: '11/thm-11.4' },
    ],
  },
  {
    id: 'we-11.18',
    chapter: 11,
    badge: 'WE 11.18',
    title: 'Play 3: Factoring Plus Order-Based Mod 19 Obstruction (USAMO 2005)',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    source: 'USAMO 2005 / Titu Adv 34',
    priority: 'essential',
    page: 416,
    statement:
      'Prove that the system of equations\n$$x^6 + x^3 + x^3 y + y = 147^{157}, \\qquad x^3 + x^3 y + y^2 + y + z^9 = 157^{147}$$\nhas no solutions in integers $x, y, z$.',
    hint:
      'Add the two equations together to combine the $x, y$ terms into a single square $(x^3 + y + 1)^2$ plus $z^9$. Then reduce modulo $p = 19$ (since $9 \\mid (19 - 1)$ compresses $z^9$ into $\\{-1, 0, 1\\}$) and check quadratic residues.',
    keyIdea:
      'Notice that the two left-hand sides contain $x^6$, $y^2$, and twice each of $x^3$, $x^3 y$, and $y$: adding them completes $(x^3 + y + 1)^2$ and leaves only $u^2 + z^9 = \\text{const}$. To eliminate a ninth power modulo a prime $p$, the natural choice is $p = 2 \\cdot 9 + 1 = 19$, where $z^9$ takes at most three values.',
    steps: [
      {
        label: '1. Add Both Equations to Complete the Square',
        whyMove:
          'Scanning the two left-hand sides reveals $x^6$ and $y^2$ alongside matching copies of $x^3$, $x^3y$, and $y$; adding the equations collapses all five $x, y$-terms into a single square $(x^3 + y + 1)^2 - 1$.',
        lines: [
          {
            math: '(x^6 + x^3 + x^3 y + y) + (x^3 + x^3 y + y^2 + y + z^9) = 147^{157} + 157^{147}',
            reason: 'Sum the two equations to combine the duplicated cross-terms $2x^3$, $2x^3y$, and $2y$.',
          },
          {
            math: 'x^6 + y^2 + 2x^3 y + 2x^3 + 2y + 1 = (x^3 + y + 1)^2',
            reason: 'Recognize the trinomial square expansion $(A + B + 1)^2$ with $A = x^3$ and $B = y$.',
          },
          {
            math: 'u := x^3 + y + 1 \\in \\mathbb{Z} \\implies u^2 + z^9 = 147^{157} + 157^{147} + 1',
            reason: 'Add $1$ to both sides to compress the three-variable system into a single equation in $u^2$ and $z^9$.',
            highlight: true,
          },
        ],
        math: [
          '147^{157} + 157^{147} = (x^6 + 2x^3 + 2x^3 y + y^2 + 2y) + z^9 = (x^3 + y + 1)^2 - 1 + z^9',
          'u := x^3 + y + 1 \\in \\mathbb{Z} \\implies u^2 + z^9 = 147^{157} + 157^{147} + 1',
        ],
        note: 'Summing the two equations absorbs every cross-term into $(x^3 + y + 1)^2 - 1$, reducing a three-variable system to a single equation in $u^2$ and $z^9$.',
        isKeyManipulation: true,
        tag: 'we-11.18-add',
        chips: [{ text: 'u² + z⁹ = 147¹⁵⁷ + 157¹⁴⁷ + 1', tone: 'blue' }],
      },
      {
        label: '2. Choose Prime p = 19 and Reduce Powers of 5',
        whyMove:
          'To collapse a ninth power $z^9$ to at most three residues modulo a prime $p$, pick $p = 2 \\cdot 9 + 1 = 19$ so Fermat’s Little Theorem gives $(z^9)^2 = z^{18} \\equiv 1 \\pmod{19}$.',
        lines: [
          {
            math: '152 = 8 \\cdot 19 \\implies 147 = 152 - 5 \\equiv -5 \\pmod{19}, \\qquad 157 = 152 + 5 \\equiv 5 \\pmod{19}',
            reason: 'Notice that $147$ and $157$ sit symmetrically around the multiple $152 = 8 \\cdot 19$, sharing base $5$.',
          },
          {
            math: '5^2 = 25 \\equiv 6, \\qquad 5^3 \\equiv 30 \\equiv -8, \\qquad 5^4 \\equiv -40 \\equiv -2 \\pmod{19}',
            reason: 'Compute small powers of $5$ modulo $19$ to prepare for exponent reduction.',
          },
          {
            math: '5^9 = (5^3)^3 \\equiv (-8)^3 = -512 = -(27 \\cdot 19 - 1) \\equiv 1 \\pmod{19}',
            reason: 'Check that $5$ has multiplicative order dividing $9$ modulo $19$, letting us reduce exponents modulo $9$.',
            highlight: true,
          },
        ],
        math: [
          '152 = 8 \\cdot 19 \\implies 147 \\equiv -5,\\; 157 \\equiv +5 \\pmod{19}',
          '5^2 \\equiv 6,\\; 5^3 \\equiv -8,\\; 5^4 \\equiv -2,\\; 5^9 \\equiv (-8)(64) \\equiv (-8)(7) \\equiv 1 \\pmod{19}',
        ],
        note: 'We pick $p = 19$ because $9 \\mid (19 - 1)$ restricts $z^9$ modulo $19$. Conveniently, $147$ and $157$ lie symmetrically at $152 \\mp 5$, and $5$ happens to have order dividing $9$ modulo $19$.',
        isKeyManipulation: true,
        tag: 'we-11.18-p19',
        chips: [{ text: '147 ≡ −5, 157 ≡ +5, 5⁹ ≡ 1 (mod 19)', tone: 'violet' }],
      },
      {
        label: '3. Evaluate the Right-Hand Side Modulo 19',
        lines: [
          {
            math: '157 = 9 \\cdot 17 + 4 \\quad (\\text{odd}), \\qquad 147 = 9 \\cdot 16 + 3',
            reason: 'Divide both exponents by $9$, tracking that $157$ is odd so $(-5)^{157} = -5^{157}$.',
          },
          {
            math: '147^{157} \\equiv -5^{157} = -(5^9)^{17} 5^4 \\equiv -(-2) = 2, \\qquad 157^{147} \\equiv (5^9)^{16} 5^3 \\equiv -8 \\pmod{19}',
            reason: 'Replace $5^9 \\equiv 1 \\pmod{19}$ and substitute $5^4 \\equiv -2$ and $5^3 \\equiv -8$.',
          },
          {
            math: '147^{157} + 157^{147} + 1 \\equiv 2 + (-8) + 1 = -5 \\equiv 14 \\pmod{19}',
            reason: 'Combine the three residues to pin the right-hand side to $14 \\pmod{19}$.',
            highlight: true,
          },
        ],
        math: [
          '157 = 9 \\cdot 17 + 4, \\qquad 147 = 9 \\cdot 16 + 3',
          '147^{157} + 157^{147} + 1 \\equiv -(5^9)^{17} 5^4 + (5^9)^{16} 5^3 + 1 \\equiv -(-2) + (-8) + 1 = -5 \\equiv 14 \\pmod{19}',
        ],
        note: 'Since $5^9 \\equiv 1 \\pmod{19}$ and the exponent $157$ is odd while $147$ is also odd (with base $+5$), reducing both exponents modulo $9$ simplifies the right-hand side to $14 \\pmod{19}$.',
        tag: 'we-11.18-rhs',
        chips: [{ text: 'RHS ≡ 14 (mod 19)', tone: 'ink' }],
      },
      {
        label: '4. Ninth-Power vs. Quadratic-Residue Clash mod 19',
        whyMove:
          'Now compare the tiny three-element image of $14 - z^9$ modulo $19$ against the list of quadratic residues modulo $19$; if none of the three targets is a square mod $19$, no integer solution can exist.',
        lines: [
          {
            math: '19 \\nmid z \\xRightarrow{\\text{FLT}} (z^9)^2 = z^{18} \\equiv 1 \\pmod{19} \\implies z^9 \\equiv 0,\\; 1,\\; \\text{or } -1 \\pmod{19}',
            reason: 'Fermat’s Little Theorem restricts $z^9$ to $0$ (if $19 \\mid z$) or $\\pm 1$ (if $19 \\nmid z$).',
          },
          {
            math: 'u^2 \\equiv 14 - z^9 \\pmod{19} \\implies u^2 \\bmod 19 \\in \\{13,\\; 14,\\; 15\\}',
            reason: 'Subtract each allowed value of $z^9$ from $14$ to isolate the three candidate residues for $u^2$.',
          },
          {
            math: '\\{t^2 \\bmod 19 : 0 \\le t \\le 9\\} = \\{0, 1, 4, 5, 6, 7, 9, 11, 16, 17\\} \\quad \\text{misses } 13, 14, 15 \\; (\\bot)',
            reason: 'None of $13, 14, 15$ appears among the squares modulo $19$, completing the proof of impossibility.',
            highlight: true,
          },
        ],
        math: [
          'z^9 \\equiv 0, 1, \\text{ or } -1 \\pmod{19} \\implies u^2 \\equiv 14 - z^9 \\equiv 13, 14, \\text{ or } 15 \\pmod{19}',
          '\\{t^2 \\bmod 19 : t \\in \\mathbb{Z}\\} = \\{0, 1, 4, 5, 6, 7, 9, 11, 16, 17\\} \\quad (13, 14, 15 \\text{ all QNR})',
        ],
        note: 'By Fermat’s Little Theorem, $(z^9)^2 = z^{18} \\equiv 1 \\pmod{19}$ whenever $19 \\nmid z$, so $z^9 \\equiv 0, 1,$ or $-1 \\pmod{19}$. None of $13, 14, 15$ is a square modulo $19$, giving a contradiction.',
        isKeyManipulation: true,
        tag: 'we-11.18-clash',
        chips: [{ text: '13, 14, 15 all non-squares mod 19', tone: 'red' }],
      },
    ],
    takeaway:
      'When an equation combines a square with a high power $z^k$, test the prime $p = 2k + 1$ (if prime) first: Fermat’s Little Theorem restricts $z^k$ to $0, 1,$ or $-1 \\pmod{p}$, leaving only three residues to test as quadratic residues.',
    pitfall:
      'Testing only small moduli like $3, 4,$ or $9$ misses the obstruction because $z^9$ covers many residues modulo $3, 4,$ and $8$; you need a prime $p$ with $9 \\mid (p - 1)$ (smallest is $p = 19$) and must keep track of the minus sign in $147^{157} \\equiv (-5)^{157} = -5^{157} \\pmod{19}$.',
    relations: [
      { kind: 'appliesTo', target: '11/l1.2' },
      { kind: 'appliesTo', target: '11/l2.16' },
    ],
  },
  {
    id: 'we-11.19',
    chapter: 11,
    badge: 'WE 11.19',
    title: 'Play 4A: Pythagorean Triangles with Area Equal to Perimeter (Burton 12.1 #8)',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    source: 'Burton §12.1 #8 · Worked Example',
    priority: 'essential',
    page: 417,
    statement:
      'Find all Pythagorean triangles whose areas are equal to their perimeters.',
    hint:
      'Write $\\frac{1}{2}xy = x + y + z$, isolate $z = \\frac{1}{2}xy - x - y$, and substitute into $x^2 + y^2 = z^2$. Watch $x^2 + y^2$ cancel out and factor the remaining bilinear equation in $x$ and $y$ via SFFT.',
    keyIdea:
      'The problem asks for all integer right triangles, not only primitive ones, so any parametrization must keep a common scale factor $d$. Even simpler: isolating $z = \\frac{1}{2}xy - (x + y)$ and squaring makes $x^2 + y^2$ cancel identically from $x^2 + y^2 = z^2$, leaving a clean SFFT equation in $x$ and $y$.',
    steps: [
      {
        label: '1. Eliminate Hypotenuse z into x² + y² = z²',
        whyMove:
          'Because the problem allows non-primitive triples, eliminating the hypotenuse $z = \\frac{1}{2}xy - (x + y)$ directly avoids dropping a scale factor $d$ and cancels $x^2 + y^2$ identically upon squaring.',
        lines: [
          {
            math: '0 < x \\le y < z, \\qquad \\frac{1}{2}xy = x + y + z \\iff z = \\frac{1}{2}xy - (x + y)',
            reason: 'Order the legs $x \\le y$ by symmetry and solve the Area = Perimeter equation for the hypotenuse $z$.',
          },
          {
            math: 'x^2 + y^2 = z^2 = \\frac{1}{4}x^2 y^2 - xy(x + y) + (x^2 + 2xy + y^2)',
            reason: 'Substitute $z$ into the Pythagorean relation and expand $\\bigl(\\frac{1}{2}xy - (x + y)\\bigr)^2$.',
          },
          {
            math: '0 = \\frac{1}{4}x^2 y^2 - xy(x + y) + 2xy = \\frac{xy}{4}(xy - 4x - 4y + 8)',
            reason: 'Subtract $x^2 + y^2$ from both sides and factor out the positive common factor $xy/4$.',
            highlight: true,
          },
        ],
        math: [
          'z = \\frac{1}{2}xy - (x + y) \\implies x^2 + y^2 = \\frac{1}{4}x^2 y^2 - xy(x + y) + x^2 + 2xy + y^2',
        ],
        note: 'Order the legs $0 < x \\le y$ with hypotenuse $z$. Substituting $z = \\frac{1}{2}xy - (x + y)$ into $x^2 + y^2 = z^2$ cancels $x^2 + y^2$ from both sides and leaves every remaining term divisible by $xy$.',
        isKeyManipulation: true,
        tag: 'we-11.19-elim',
        chips: [{ text: 'x² + y² cancels completely', tone: 'blue' }],
      },
      {
        label: '2. Divide by xy/4 and Factor via SFFT',
        whyMove:
          'Since legs $x, y$ are strictly positive, cancelling $xy/4$ leaves a monic bilinear equation $xy - 4x - 4y = -8$, which Play 1 (SFFT) converts into a finite divisor check.',
        lines: [
          {
            math: 'x, y > 0 \\implies xy - 4x - 4y + 8 = 0',
            reason: 'Divide by $xy/4 > 0$ without losing any valid triangle.',
          },
          {
            math: 'xy - 4x - 4y + 16 = 8 \\iff (x - 4)(y - 4) = 8',
            reason: 'Add $8$ to both sides (Theorem 11.1, SFFT) to complete the product $(x - 4)(y - 4) = 8$.',
            highlight: true,
          },
        ],
        math: [
          'xy - 4x - 4y + 8 = 0 \\iff (x - 4)(y - 4) = 8',
        ],
        note: 'Because $x, y > 0$, dividing by $\\frac{1}{4}xy$ loses no solutions, and adding $8$ to both sides turns the remaining bilinear relation into $(x - 4)(y - 4) = 8$.',
        isKeyManipulation: true,
        tag: 'we-11.19-sfft',
        chips: [{ text: '(x − 4)(y − 4) = 8', tone: 'violet' }],
      },
      {
        label: '3. Rule Out Negative Divisor Pairs and Enumerate Solutions',
        whyMove:
          'Positivity of the legs caps negative factors at $x - 4 \\ge -3$, eliminating negative factor pairs of $8$ and leaving only ordered positive factorizations to check against $z > 0$.',
        lines: [
          {
            math: 'x, y \\ge 1 \\implies x - 4 \\ge -3 \\text{ and } y - 4 \\ge -3',
            reason: 'Translate positivity of the triangle legs into lower bounds on both SFFT factors.',
          },
          {
            math: '(-8, -1),\\; (-4, -2) \\text{ fail } x - 4 \\ge -3 \\implies 0 < x - 4 \\le y - 4',
            reason: 'Both negative ordered factor pairs of $8$ force $x \\le 0$, so only positive factor pairs survive.',
          },
          {
            math: '(x - 4, y - 4) = (1, 8) \\mapsto (5, 12, 13); \\qquad (2, 4) \\mapsto (6, 8, 10)',
            reason: 'Recover $x, y$ and verify $z = \\frac{1}{2}xy - x - y > 0$: Area = Perimeter = $30$ and $24$, respectively.',
            highlight: true,
          },
        ],
        math: [
          'x, y \\ge 1 \\implies x - 4, y - 4 \\ge -3 \\implies 0 < x - 4 \\le y - 4',
          '(1, 8) \\implies (x, y, z) = (5, 12, 13), \\qquad (2, 4) \\implies (x, y, z) = (6, 8, 10)',
        ],
        note: 'The negative factor pairs $(-8, -1)$ and $(-4, -2)$ both force $x \\le 0$, so only positive pairs work. This gives $(5, 12, 13)$ with area and perimeter $30$, and the non-primitive triple $(6, 8, 10) = 2(3, 4, 5)$ with area and perimeter $24$.',
        isKeyManipulation: true,
        tag: 'we-11.19-sol',
        chips: [
          { text: '(5, 12, 13) & (6, 8, 10)', tone: 'green' },
          { text: '(6,8,10) is non-primitive', tone: 'gold' },
        ],
      },
    ],
    altSolutions: [
      {
        title: 'Alternative Solution: Parametrize via Theorem 11.7',
        summary: 'Insert (x, y, z) = d(2st, s² − t², s² + t²) directly into Area = Perimeter to get dt(s − t) = 2.',
        steps: [
          {
            label: '1. Substitute General Triple d(2st, s² − t², s² + t²)',
            whyMove:
              'Applying Euclid’s parametrization (Theorem 11.7) with an explicit scale factor $d \\ge 1$ automatically satisfies $x^2 + y^2 = z^2$ and turns Area = Perimeter into a factored polynomial identity.',
            lines: [
              {
                math: '(x, y, z) = d(2st,\\; s^2 - t^2,\\; s^2 + t^2) \\quad (d \\ge 1,\\; s > t \\ge 1,\\; \\gcd(s, t) = 1,\\; s \\not\\equiv t \\pmod{2})',
                reason: 'Write the general Pythagorean triple via Theorem 11.7, keeping $d \\ge 1$ so scaled triples like $(6, 8, 10)$ are included.',
              },
              {
                math: '\\text{Area} = \\frac{1}{2}xy = d^2 st(s^2 - t^2), \\qquad \\text{Perimeter} = d\\bigl(2st + 2s^2\\bigr) = 2ds(s + t)',
                reason: 'Evaluate both area and perimeter in factored form, exposing the shared factor $ds(s + t)$.',
                highlight: true,
              },
            ],
            math: [
              '\\text{Area} = d^2 st(s^2 - t^2) = 2ds(s + t) = \\text{Perimeter}',
            ],
            note: 'Keeping the scale factor $d \\ge 1$ in the parametrization is essential here, because omitting $d$ would restrict to primitive triples and miss $(6, 8, 10)$.',
            tag: 'we-11.19-alt1',
          },
          {
            label: '2. Cancel ds(s + t) > 0 to Obtain dt(s − t) = 2',
            whyMove:
              'Because $s^2 - t^2 = (s - t)(s + t)$, dividing out the positive common factor $ds(s + t)$ collapses the equation to a product of three positive integers equal to $2$.',
            lines: [
              {
                math: 'd^2 st(s - t)(s + t) = 2ds(s + t) \\implies dt(s - t) = 2',
                reason: 'Cancel $ds(s + t) > 0$ from both sides, restricting $(d, t, s - t)$ to positive factorizations of $2$.',
              },
              {
                math: '(d, t, s - t) = (1, 1, 2) \\implies (s, t) = (3, 1) \\quad (\\text{both odd, non-primitive seed})',
                reason: 'Reject $(s, t) = (3, 1)$ under the opposite-parity rule (it duplicates the scaled triple $(6, 8, 10)$).',
              },
              {
                math: '(1, 2, 1) \\mapsto (s, t) = (3, 2),\\; d = 1 \\implies (5, 12, 13); \\qquad (2, 1, 1) \\mapsto (s, t) = (2, 1),\\; d = 2 \\implies (6, 8, 10)',
                reason: 'Evaluate the two valid primitive-seed triples to recover the exact same two triangles.',
                highlight: true,
              },
            ],
            math: [
              'dt(s - t) = 2 \\implies (d, t, s - t) \\in \\{(1, 1, 2),\\; (1, 2, 1),\\; (2, 1, 1)\\}',
            ],
            note: 'Here $(1, 1, 2)$ gives $(s, t) = (3, 1)$, which violates opposite parity for a primitive seed (and duplicates $(6, 8, 10)$). The valid cases $(1, 2, 1)$ and $(2, 1, 1)$ yield $(5, 12, 13)$ and $(6, 8, 10)$.',
            isKeyManipulation: true,
            tag: 'we-11.19-alt2',
            chips: [{ text: 'dt(s − t) = 2', tone: 'green' }],
          },
        ],
      },
    ],
    takeaway:
      'When a Pythagorean triangle satisfies a symmetric condition in $x, y, z$, test direct elimination of $z$ before parametrizing, and do not assume primitivity unless the problem explicitly restricts to primitive triples.',
    pitfall:
      'Parametrizing as $(2st, s^2 - t^2, s^2 + t^2)$ without a scaling factor $d \\ge 1$ restricts to primitive triples and misses the scaled solution $(6, 8, 10) = 2(3, 4, 5)$; conversely, in the SFFT route, forgetting to verify $z = \\frac{1}{2}xy - (x + y) > 0$ risks accepting extraneous roots introduced when squaring.',
    relations: [
      { kind: 'requires', target: '11/thm-11.1' },
    ],
  },
  {
    id: 'we-11.20',
    chapter: 11,
    badge: 'WE 11.20',
    title: 'Play 4B: Infinite Descent on Simultaneous Pythagorean Equations (Burton 12.2 #4(b))',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    source: 'Burton §12.2 #4(b) · Worked Example',
    priority: 'essential',
    page: 417,
    statement:
      'Prove that the system of simultaneous equations\n$$x^2 + y^2 = z^2 \\qquad \\text{and} \\qquad x^2 - y^2 = w^2$$\nadmits **no** solution in positive integers $x, y, z, w$.',
    hint:
      'Assume a positive solution with minimal $x$ (so $\\gcd(x, y) = 1$), verify parity to see $z$ and $w$ are odd, then add and subtract $z^2 = x^2 + y^2$ and $w^2 = x^2 - y^2$ to form a new Pythagorean equation with hypotenuse $x$.',
    keyIdea:
      'Adding and subtracting $z^2 = x^2 + y^2$ and $w^2 = x^2 - y^2$ produces the new Pythagorean equation $\\bigl(\\frac{z+w}{2}\\bigr)^2 + \\bigl(\\frac{z-w}{2}\\bigr)^2 = x^2$ together with $\\frac{z+w}{2}\\cdot\\frac{z-w}{2} = 2(y/2)^2$.\n\nChoosing a positive solution with minimal $x$ lets us parametrize this derived primitive triple and descend to a strictly smaller positive solution with $x_1 < x$.',
    steps: [
      {
        label: '1. Minimize x > 0 to Lock Coprimality & Parities',
        whyMove:
          'To run Fermat infinite descent (Play 4B), assume a positive solution with least $x > 0$; homogeneity immediately forces $\\gcd(x, y) = 1$, and checking modulo $4$ fixes the parities needed to halve $z \\pm w$.',
        lines: [
          {
            math: 'd := \\gcd(x, y) > 1 \\implies \\left(\\frac{x}{d},\\; \\frac{y}{d},\\; \\frac{z}{d},\\; \\frac{w}{d}\\right) \\text{ solves the system with } \\frac{x}{d} < x \\; (\\bot)',
            reason: 'If $d = \\gcd(x, y) > 1$, then $d^2 \\mid (x^2 \\pm y^2)$ forces $d \\mid z$ and $d \\mid w$, so dividing all four coordinates by $d$ yields a strictly smaller positive solution, contradicting minimality of $x$ and forcing $\\gcd(x, y) = 1$.',
          },
          {
            math: 'x, y \\text{ both odd} \\implies z^2 \\equiv 2 \\pmod{4} \\; (\\bot); \\qquad x \\text{ even},\\; y \\text{ odd} \\implies w^2 \\equiv 3 \\pmod{4} \\; (\\bot)',
            reason: 'Squares lie in $\\{0, 1\\}$ modulo $4$, eliminating every parity combination except $x$ odd and $y$ even.',
          },
          {
            math: 'x \\text{ odd},\\quad 2 \\mid y,\\quad z > w \\text{ odd},\\quad \\gcd(z, w) = 1',
            reason: 'Any odd prime dividing $\\gcd(z, w)$ would divide $z^2 \\pm w^2 = 2x^2, 2y^2$ and hence $\\gcd(x, y) = 1$.',
            highlight: true,
          },
        ],
        math: [
          '\\gcd(x, y) = 1 \\implies x \\text{ odd},\\; y \\text{ even},\\; z > w \\text{ odd},\\; \\gcd(z, w) = 1',
        ],
        note: 'Minimality of $x$ gives $\\gcd(x, y) = 1$. Both odd fails $z^2 \\equiv 2 \\pmod{4}$, while $x$ even and $y$ odd fails $w^2 \\equiv 3 \\pmod{4}$, so $x$ is odd, $y$ is even, and any odd prime dividing $\\gcd(z, w)$ would divide $z^2 \\pm w^2 = 2x^2, 2y^2$.',
        tag: 'we-11.20-par',
        chips: [{ text: 'x odd, y even, gcd(z,w) = 1', tone: 'blue' }],
      },
      {
        label: '2. Average (z ± w)/2 to Build Primitive Triple with Hypotenuse x',
        whyMove:
          'Because $z$ and $w$ are both odd, their half-sum $(z + w)/2$ and half-difference $(z - w)/2$ are positive integers whose sum of squares equals $x^2$ and whose product equals $2(y/2)^2$, exposing a primitive triple with hypotenuse $x$.',
        lines: [
          {
            math: '\\frac{z + w}{2},\\; \\frac{z - w}{2} \\in \\mathbb{Z}_{>0}, \\qquad \\gcd\\!\\left(\\frac{z + w}{2},\\; \\frac{z - w}{2}\\right) \\mid \\gcd(z, w) = 1',
            reason: 'Since $z > w$ are odd and coprime, both halves are positive integers whose sum $z$ and difference $w$ are coprime.',
          },
          {
            math: '\\left(\\frac{z + w}{2}\\right)^2 + \\left(\\frac{z - w}{2}\\right)^2 = \\frac{z^2 + w^2}{2} = x^2, \\qquad \\left(\\frac{z + w}{2}\\right)\\left(\\frac{z - w}{2}\\right) = \\frac{z^2 - w^2}{4} = 2\\left(\\frac{y}{2}\\right)^2',
            reason: 'Use the parallelogram identity to produce a primitive Pythagorean triple with hypotenuse $x$ and leg product $2(y/2)^2$.',
          },
          {
            math: '\\left\\{\\frac{z + w}{2},\\; \\frac{z - w}{2}\\right\\} \\xRightarrow{\\text{Lem 11.6}} \\{2v^2,\\; u^2\\} \\quad (\\gcd(u, v) = 1,\\; u \\text{ odd})',
            reason: 'By Lemma 11.6, the factor $2$ sits wholly in the even leg, making one half twice a square $2v^2$ and the other an odd square $u^2$.',
            highlight: true,
          },
        ],
        math: [
          '\\left(\\frac{z + w}{2}\\right)^2 + \\left(\\frac{z - w}{2}\\right)^2 = x^2, \\qquad \\left(\\frac{z + w}{2}\\right)\\left(\\frac{z - w}{2}\\right) = 2\\left(\\frac{y}{2}\\right)^2 \\implies \\left\\{\\frac{z + w}{2},\\; \\frac{z - w}{2}\\right\\} = \\{2v^2,\\; u^2\\}',
        ],
        note: 'Since any common divisor of $(z + w)/2$ and $(z - w)/2$ divides both their sum $z$ and difference $w$, the two halves are coprime. Applying Lemma 11.6 to their product $2(y/2)^2$ forces one to be $2v^2$ and the other to be $u^2$ for coprime positive integers $u, v$.',
        isKeyManipulation: true,
        tag: 'we-11.20-avg',
        chips: [
          { text: '((z+w)/2)² + ((z−w)/2)² = x²', tone: 'violet' },
          { text: '{(z±w)/2} = {2v², u²}', tone: 'green' },
        ],
      },
      {
        label: '3. Parametrize (2v², u², x) and Extract x₁⁴ − y₁⁴ = u²',
        whyMove:
          'Parametrizing the primitive triple $(2v^2, u^2, x)$ turns the even leg into $2st = 2v^2$, forcing $s$ and $t$ themselves to be squares $x_1^2, y_1^2$ and converting the odd leg into $u^2 = (x_1^2 + y_1^2)(x_1^2 - y_1^2)$.',
        lines: [
          {
            math: '2v^2 = 2st, \\qquad u^2 = s^2 - t^2, \\qquad x = s^2 + t^2 \\quad (\\gcd(s, t) = 1,\\; s \\not\\equiv t \\pmod{2})',
            reason: 'Apply Theorem 11.7 to the primitive Pythagorean triple $(2v^2, u^2, x)$ with even leg $2v^2$ and odd leg $u^2$.',
          },
          {
            math: 'st = v^2,\\; \\gcd(s, t) = 1 \\xRightarrow{\\text{Lem 11.6}} s = x_1^2,\\quad t = y_1^2 \\quad (x_1 > y_1 > 0,\\; \\gcd(x_1, y_1) = 1,\\; x_1 \\not\\equiv y_1 \\pmod{2})',
            reason: 'Coprime factors whose product is $v^2$ must each be squares, inheriting coprimality and opposite parity from $s, t$.',
          },
          {
            math: 'u^2 = s^2 - t^2 = x_1^4 - y_1^4 = (x_1^2 + y_1^2)(x_1^2 - y_1^2)',
            reason: 'Substitute $s = x_1^2$ and $t = y_1^2$ into the odd leg to factor $u^2$ into two odd coprime factors.',
            highlight: true,
          },
        ],
        math: [
          '2v^2 = 2st, \\quad u^2 = s^2 - t^2, \\quad x = s^2 + t^2 \\quad (\\gcd(s, t) = 1)',
          'st = v^2 \\implies s = x_1^2,\\; t = y_1^2 \\implies u^2 = x_1^4 - y_1^4 = (x_1^2 + y_1^2)(x_1^2 - y_1^2)',
        ],
        note: 'Parametrizing the primitive triple $(2v^2, u^2, x)$ forces $st = v^2$ with $\\gcd(s, t) = 1$, so $s = x_1^2$ and $t = y_1^2$. Since $x_1, y_1$ are coprime of opposite parity, $x_1^2 + y_1^2$ and $x_1^2 - y_1^2$ are both odd and coprime.',
        isKeyManipulation: true,
        tag: 'we-11.20-p4',
        chips: [{ text: '(x₁² + y₁²)(x₁² − y₁²) = u²', tone: 'blue' }],
      },
      {
        label: '4. Apply Lem 11.6 for Strict Descent x₁ < x',
        whyMove:
          'Splitting the coprime product $(x_1^2 + y_1^2)(x_1^2 - y_1^2) = u^2$ into individual squares reproduces the exact original system at $(x_1, y_1)$ with strictly smaller parameter $x_1 < x$, closing the descent.',
        lines: [
          {
            math: '\\gcd(x_1^2 + y_1^2,\\; x_1^2 - y_1^2) \\mid 2x_1^2,\\; 2y_1^2 \\quad \\text{and both are odd} \\implies \\gcd(x_1^2 + y_1^2,\\; x_1^2 - y_1^2) = 1',
            reason: 'Because $x_1 \\not\\equiv y_1 \\pmod{2}$, both $x_1^2 \\pm y_1^2$ are odd, so no common factor (not even $2$) survives.',
          },
          {
            math: '(x_1^2 + y_1^2)(x_1^2 - y_1^2) = u^2 \\xRightarrow{\\text{Lem 11.6}} x_1^2 + y_1^2 = z_1^2, \\quad x_1^2 - y_1^2 = w_1^2 \\quad (z_1, w_1 \\in \\mathbb{Z}_{>0})',
            reason: 'Coprime factors multiplying to $u^2$ must each be positive squares, recreating the original simultaneous system.',
          },
          {
            math: '0 < x_1 \\le x_1^4 < x_1^4 + y_1^4 = s^2 + t^2 = x \\quad (\\bot)',
            reason: 'The new positive solution $(x_1, y_1, z_1, w_1)$ satisfies $0 < x_1 < x$, contradicting the minimality of $x$.',
            highlight: true,
          },
        ],
        math: [
          'x_1^2 + y_1^2 = z_1^2, \\qquad x_1^2 - y_1^2 = w_1^2, \\qquad x = s^2 + t^2 = x_1^4 + y_1^4 > x_1^4 \\ge x_1 > 0 \\; (\\bot)',
        ],
        note: 'Because $x_1^2 + y_1^2$ and $x_1^2 - y_1^2$ are coprime with product $u^2$, each is a square. This produces a positive solution $(x_1, y_1, z_1, w_1)$ with $x_1 < x$, contradicting the minimality of $x$.',
        isKeyManipulation: true,
        tag: 'we-11.20-desc',
        chips: [{ text: '0 < x₁ < x (⊥)', tone: 'red' }],
      },
    ],
    takeaway:
      'Equivalently, there is no non-constant three-term arithmetic progression of squares $w^2, x^2, z^2$ whose common difference $y^2$ is also a square; in number-theoretic terms, $1$ is not a congruent number.',
    pitfall:
      'Do not assume $\\gcd(z, w) = 1$ or $\\gcd((z + w)/2, (z - w)/2) = 1$ without proof: from $\\gcd(x, y) = 1$ alone, $z$ and $w$ could still share $2$ unless you first rule out $x$ even (which forces $w^2 = x^2 - y^2 \\equiv 3 \\pmod{4}$) so $z, w$ are odd and share no prime factor with $2x^2$ and $2y^2$.',
    relations: [
      { kind: 'requires', target: '11/lem-11.6' },
      { kind: 'requires', target: '11/thm-11.7' },
    ],
  },
  {
    id: 'we-11.21',
    chapter: 11,
    badge: 'WE 11.21',
    title: 'Play 5: Diagonal Vieta Jumping (ab | a² + b² + 1)',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    source: 'Chapter 11 · Core Vieta Example',
    priority: 'essential',
    page: 419,
    statement:
      'Let $a, b \\in \\mathbb{Z}_{>0}$ be positive integers such that $ab$ divides $a^2 + b^2 + 1$. Prove that\n$$\\frac{a^2 + b^2 + 1}{ab} = 3.$$',
    hint:
      'Set $k = (a^2 + b^2 + 1)/(ab)$ and choose a positive solution $(x, y)$ with $x \\ge y$ minimizing $x + y$. View $t^2 - kyt + (y^2 + 1) = 0$ as a quadratic in $t$, check that its second root $x\' = (y^2 + 1)/x$ stays positive, and ask when $x\' \\ge x$ forces $x = y$.',
    keyIdea:
      'Rewriting the divisibility as $a^2 - (kb)a + (b^2 + 1) = 0$ exposes a symmetric quadratic in $a$ and $b$. Pick a positive solution $(x, y)$ with $x \\ge y$ minimizing $x + y$.\n\nReplacing $x$ by the second root $x\' = (y^2 + 1)/x$ keeps $x\'$ strictly positive, so the descent can never reach an axis and must terminate on the diagonal $x = y$.',
    steps: [
      {
        label: '1. Minimize x + y in (ℤ>0)² and Check Diagonal x = y',
        whyMove:
          'Fix the quotient $k$ and pick a positive solution minimizing $x + y$ with $x \\ge y$; before trying to jump downward, separate the diagonal boundary $x = y$ where the strict inequality $x > y$ is unavailable.',
        lines: [
          {
            math: 'k := \\frac{a^2 + b^2 + 1}{ab} \\in \\mathbb{Z}_{>0}; \\qquad \\text{choose } (x, y) \\in \\mathbb{Z}_{>0}^2 \\text{ with } x \\ge y \\text{ minimizing } x + y',
            reason: 'By the Well-Ordering Principle, a solution pair with minimal positive sum $x + y$ exists for this fixed $k$.',
          },
          {
            math: 'x = y \\implies 2x^2 + 1 = kx^2 \\implies (k - 2)x^2 = 1',
            reason: 'Substitute $y = x$ into $x^2 + y^2 + 1 = kxy$ and group the $x^2$-terms.',
          },
          {
            math: 'x^2 \\mid 1 \\implies x = y = 1 \\implies k = \\frac{1^2 + 1^2 + 1}{1 \\cdot 1} = 3',
            reason: 'The lone positive square dividing $1$ is $1$, pinning $k = 3$ on the diagonal.',
            highlight: true,
          },
        ],
        math: [
          'x^2 + y^2 + 1 = kxy, \\qquad x \\ge y \\ge 1 \\text{ minimizes } x + y',
          'x = y \\implies (k - 2)x^2 = 1 \\implies x = y = 1 \\implies k = \\frac{1 + 1 + 1}{1} = 3',
        ],
        note: 'Because $ab$ appears in the denominator, neither coordinate can vanish. Checking the boundary of the ordering $x \\ge y$, namely the diagonal $x = y$, forces $x^2 \\mid 1$ and hence $x = y = 1$ with $k = 3$.',
        isKeyManipulation: true,
        tag: 'we-11.21-diag',
        chips: [{ text: 'Diagonal x = y ⇒ k = 3', tone: 'green' }],
      },
      {
        label: '2. Vieta Flip for Strict Off-Diagonal Case x > y ≥ 1',
        whyMove:
          'Holding $y$ fixed converts $x^2 + y^2 + 1 = kxy$ into a monic quadratic in $x$; Vieta’s sum and product formulas deliver a companion root $x\'$ that is both an integer and strictly positive.',
        lines: [
          {
            math: 't^2 - (ky)t + (y^2 + 1) = 0 \\qquad (\\text{one root is } t = x)',
            reason: 'Rewrite the equation as a monic quadratic in $t$ with integer coefficients for fixed $y$ and $k$.',
          },
          {
            math: 'x + x\' = ky \\implies x\' = ky - x \\in \\mathbb{Z}',
            reason: 'Vieta’s sum formula (Theorem 11.11) proves the second root $x\'$ is an integer.',
          },
          {
            math: 'x x\' = y^2 + 1 \\implies x\' = \\frac{y^2 + 1}{x} > 0 \\implies (x\', y) \\in \\mathbb{Z}_{>0}^2',
            reason: 'Vieta’s product formula proves $x\' > 0$ since $y^2 + 1 > 0$ and $x > 0$, keeping $(x\', y)$ in the positive domain.',
            highlight: true,
          },
        ],
        math: [
          't^2 - (ky)t + (y^2 + 1) = 0 \\implies x\' = ky - x \\in \\mathbb{Z}, \\qquad x\' = \\frac{y^2 + 1}{x} > 0',
        ],
        note: 'Viewing the equation as a monic quadratic in $t$ with root $x$, Vieta’s formulas show that the companion root $x\'$ is an integer by $ky - x$ and strictly positive by $(y^2 + 1)/x > 0$.',
        isKeyManipulation: true,
        tag: 'we-11.21-flip',
        chips: [{ text: 'x′ = (y²+1)/x ∈ ℤ>0 automatic', tone: 'blue' }],
      },
      {
        label: '3. Strict Descent x′ < x Using x ≥ y + 1 ≥ 2',
        whyMove:
          'Off the diagonal we have $y \\le x - 1$, which bounds $y^2 + 1$ strictly below $x^2$ and forces $x\' = (y^2 + 1)/x < x$, contradicting the minimality of $x + y$.',
        lines: [
          {
            math: 'x > y \\ge 1 \\implies y \\le x - 1 \\quad \\text{and} \\quad x \\ge 2',
            reason: 'Use the off-diagonal hypothesis $x > y$ among positive integers to tighten $y \\le x - 1$ and $x \\ge 2$.',
          },
          {
            math: 'x^2 - (y^2 + 1) \\ge x^2 - \\bigl((x - 1)^2 + 1\\bigr) = 2x - 2 \\ge 2 > 0 \\implies y^2 + 1 < x^2',
            reason: 'Bound $y^2 + 1$ above by $(x - 1)^2 + 1$ and verify $2x - 2 > 0$ for all $x \\ge 2$.',
          },
          {
            math: 'x\' = \\frac{y^2 + 1}{x} < \\frac{x^2}{x} = x \\implies x\' + y < x + y \\; (\\bot) \\implies x = y = 1,\\; k = 3',
            reason: 'The positive solution $(x\', y)$ violates minimality of $x + y$, ruling out $x > y$ and proving $k = 3$.',
            highlight: true,
          },
        ],
        math: [
          'x^2 - (y^2 + 1) \\ge x^2 - \\bigl((x - 1)^2 + 1\\bigr) = 2x - 2 \\ge 2 > 0 \\implies x\' = \\frac{y^2 + 1}{x} < \\frac{x^2}{x} = x',
        ],
        note: 'When $x > y \\ge 1$, we have $x \\ge y + 1 \\ge 2$, which implies $y^2 + 1 < x^2$ and therefore $x\' < x$. Then $(x\', y)$ is a positive solution with smaller sum $x\' + y < x + y$, ruling out $x > y$ at the minimum.',
        isKeyManipulation: true,
        tag: 'we-11.21-desc',
        chips: [{ text: 'x′ + y < x + y (⊥) ⇒ k = 3', tone: 'gold' }],
      },
    ],
    takeaway:
      'Contrast the two standard stopping loci in Vieta jumping: $ab + 1 \\mid a^2 + b^2$ terminates on the axis $y = 0$ (giving $k = x^2$), whereas $ab \\mid a^2 + b^2 + 1$ keeps roots strictly positive and terminates on the diagonal $x = y$ (giving $k = 3$).',
    pitfall:
      'Trying to prove $x\' < x$ from $x \\ge y$ alone fails at the diagonal $x = y = 1$, where $x\' = (1^2 + 1)/1 = 2 > 1$ jumps upward instead of downward; you must separate the boundary $x = y$ before using $x \\ge y + 1$ to show $y^2 + 1 < x^2$.',
    relations: [
      { kind: 'requires', target: '11/thm-11.11' },
      { kind: 'motivates', target: '11/l3.1' },
    ],
  },
  {
    id: 'we-11.22',
    chapter: 11,
    badge: 'WE 11.22',
    title: "Play 6A: Triangular Numbers That Are Squares via Pell's Equation (Burton 12.1 #13)",
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    source: 'Burton §12.1 #13 · Worked Example',
    priority: 'essential',
    page: 419,
    statement:
      'Prove that there exist infinitely many triangular numbers $T_n = \\frac{n(n + 1)}{2}$ ($n \\in \\mathbb{Z}_{>0}$) that are perfect squares, and find the first four such triangular numbers.',
    hint:
      'Set $\\frac{n(n + 1)}{2} = m^2$, multiply by $8$, and add $1$ to complete the square in $n$: $(2n + 1)^2 - 8m^2 = 1$. Apply Theorem 11.14 to Pell’s equation $x^2 - 8y^2 = 1$ and verify that every solution has $x$ odd.',
    keyIdea:
      'Asking for infinitely many integer solutions to a quadratic equation $n(n + 1) = 2m^2$ points directly to Pell’s equation. Multiplying by $4$ and adding $1$ completes the square in $n$, turning the equation into $(2n + 1)^2 - 8m^2 = 1$ so every positive Pell solution recovers an integer $n$.',
    steps: [
      {
        label: '1. Complete the Square to Expose Pell’s Equation x² − 8y² = 1',
        whyMove:
          'To tap into Pell’s equation (Play 6A), eliminate the linear term in $n^2 + n = 2m^2$ by multiplying by $4$ and adding $1$, turning the condition into the unit-norm Pell equation $x^2 - 8y^2 = 1$.',
        lines: [
          {
            math: '\\frac{n(n + 1)}{2} = m^2 \\iff 4n^2 + 4n = 8m^2 \\iff (2n + 1)^2 - 8m^2 = 1',
            reason: 'Multiply by $8$ and add $1$ to complete $(2n + 1)^2$ with no fractions.',
          },
          {
            math: 'x := 2n + 1,\\quad y := m \\implies x^2 - 8y^2 = 1 \\quad (d = 8 \\text{ non-square})',
            reason: 'Substitute $(x, y)$ to identify the standard Pell equation for $d = 8$ (Definition 11.12).',
          },
          {
            math: 'x^2 = 8y^2 + 1 \\equiv 1 \\pmod{8},\\; y \\ge 1 \\implies x \\text{ odd and } x \\ge 3 \\implies n = \\frac{x - 1}{2} \\in \\mathbb{Z}_{>0}',
            reason: 'Verify the converse bijection: every positive Pell solution recovers a positive integer $n$.',
            highlight: true,
          },
        ],
        math: [
          '\\frac{n(n + 1)}{2} = m^2 \\iff 4n^2 + 4n + 1 - 8m^2 = 1 \\iff (2n + 1)^2 - 8m^2 = 1',
        ],
        note: 'Set $x = 2n + 1$ and $y = m$. For the reverse direction, any positive solution $(x, y)$ of $x^2 - 8y^2 = 1$ satisfies $x^2 \\equiv 1 \\pmod{8}$ (so $x$ is odd) and $x = \\sqrt{8y^2 + 1} \\ge 3$, ensuring $n = (x - 1)/2 \\in \\mathbb{Z}_{>0}$.',
        isKeyManipulation: true,
        tag: 'we-11.22-pell',
        chips: [
          { text: '(2n + 1)² − 8m² = 1', tone: 'blue' },
          { text: 'x odd & ≥ 3 automatic', tone: 'green' },
        ],
      },
      {
        label: '2. Find Fundamental Seed (3, 1) & Write Trace Recurrence',
        whyMove:
          'Finding the smallest positive solution $(x_1, y_1)$ gives the fundamental unit $x_1 + y_1\\sqrt{8}$; Theorem 11.14 then generates every positive solution infinitely via a two-term linear recurrence.',
        lines: [
          {
            math: 'y = 1 \\implies 8(1)^2 + 1 = 9 = 3^2 \\implies (x_1, y_1) = (3, 1)',
            reason: 'Testing $y = 1$ immediately hits a square, confirming $(3, 1)$ is the fundamental solution.',
          },
          {
            math: 'x_k + y_k\\sqrt{8} = (3 + \\sqrt{8})^k \\quad (k \\ge 1) \\implies \\text{infinitely many solutions}',
            reason: 'Invoke Theorem 11.14: powers of $3 + \\sqrt{8}$ exhaust all positive solutions to $x^2 - 8y^2 = 1$.',
          },
          {
            math: '2x_1 = 6 \\implies x_{k+1} = 6x_k - x_{k-1}, \\qquad y_{k+1} = 6y_k - y_{k-1}',
            reason: 'Use trace $2x_1 = 6$ and norm $1$ to write the linear recurrence seeded at $(x_0, y_0) = (1, 0)$ and $(x_1, y_1) = (3, 1)$.',
            highlight: true,
          },
        ],
        math: [
          '(x_1, y_1) = (3, 1) \\quad (3^2 - 8 \\cdot 1^2 = 1), \\qquad x_{k+1} = 6x_k - x_{k-1}, \\quad y_{k+1} = 6y_k - y_{k-1}',
        ],
        note: 'Since $3^2 - 8 \\cdot 1^2 = 1$ is minimal, Theorem 11.14 generates all positive solutions via $x_k + y_k\\sqrt{8} = (3 + \\sqrt{8})^k$, starting from $(x_0, y_0) = (1, 0)$ and $(x_1, y_1) = (3, 1)$.',
        isKeyManipulation: true,
        tag: 'we-11.22-rec',
        chips: [{ text: 'zₖ₊₁ = 6zₖ − zₖ₋₁', tone: 'violet' }],
      },
      {
        label: '3. Compute the First Four Square Triangular Numbers',
        whyMove:
          'Iterate the trace-$6$ recurrence from $(x_0, y_0) = (1, 0)$ and $(x_1, y_1) = (3, 1)$ to read off the first four square triangular numbers directly via $n = (x_k - 1)/2$ and $T_n = y_k^2$.',
        lines: [
          {
            math: '(x_1, y_1) = (3, 1) \\mapsto n = 1,\\; T_1 = 1^2 = 1; \\qquad (x_2, y_2) = (6\\cdot 3 - 1,\\; 6\\cdot 1 - 0) = (17, 6) \\mapsto n = 8,\\; T_8 = 6^2 = 36',
            reason: 'Compute $k = 1, 2$ from the recurrence and recover $n = (x_k - 1)/2$ and $T_n = y_k^2$.',
          },
          {
            math: '(x_3, y_3) = (6\\cdot 17 - 3,\\; 6\\cdot 6 - 1) = (99, 35) \\mapsto n = 49,\\; T_{49} = 35^2 = 1225',
            reason: 'Advance the recurrence to $k = 3$, yielding the third square triangular number $1225$.',
          },
          {
            math: '(x_4, y_4) = (6\\cdot 99 - 17,\\; 6\\cdot 35 - 6) = (577, 204) \\mapsto n = 288,\\; T_{288} = 204^2 = 41616',
            reason: 'Advance to $k = 4$ to obtain the fourth value $41616$, completing the list $1, 36, 1225, 41616$.',
            highlight: true,
          },
        ],
        math: [
          '(3, 1) \\implies T_1 = 1 = 1^2, \\qquad (17, 6) \\implies T_8 = 36 = 6^2',
          '(99, 35) \\implies T_{49} = 1225 = 35^2, \\qquad (577, 204) \\implies T_{288} = 41616 = 204^2',
        ],
        note: 'Applying the recurrence yields $(3, 1), (17, 6), (99, 35), (577, 204)$, and since $k$ ranges over all positive integers, infinitely many square triangular numbers exist, beginning $1, 36, 1225, 41616$.',
        tag: 'we-11.22-vals',
        chips: [{ text: '1, 36, 1225, 41616, …', tone: 'gold' }],
      },
    ],
    altSolutions: [
      {
        title: "Alt: Coprime Square Splitting & Alternating Recurrence (No Pell Machinery)",
        summary: "Split $n(n + 1) = 2m^2$ via $\\gcd(n, n + 1) = 1$ into $|a^2 - 2b^2| = 1$, then iterate the direct identity $(a + 2b)^2 - 2(a + b)^2 = -(a^2 - 2b^2)$ from $(1, 1)$.",
        steps: [
          {
            label: "1. Split n(n + 1) = 2m² using gcd(n, n + 1) = 1",
            whyMove:
              "Consecutive integers $n$ and $n + 1$ are coprime, so Lemma 11.6 splits $n(n + 1) = 2m^2$ straight into squares and twice-squares without completing the square.",
            lines: [
              {
                math: "\\gcd(n, n + 1) = 1 \\quad \\text{and} \\quad n(n + 1) = 2m^2",
                reason: "Because $n$ and $n + 1$ share no prime factor, the factor $2$ divides only whichever of them is even.",
              },
              {
                math: "(n, n + 1) = (a^2, 2b^2) \\;\\text{ or }\\; (2b^2, a^2) \\iff |a^2 - 2b^2| = 1,\\quad m = ab",
                reason: "Apply Lemma 11.6 to assign $a^2$ to the odd integer and $2b^2$ to the even integer, yielding $|a^2 - 2b^2| = 1$.",
                highlight: true,
              },
            ],
            math: [
              "\\gcd(n, n + 1) = 1 \\text{ and } n(n + 1) = 2m^2 \\implies (n, n + 1) = (a^2, 2b^2) \\text{ or } (2b^2, a^2)"
            ],
            note: "Because consecutive integers are coprime, the factor $2$ sits entirely inside whichever of $n, n + 1$ is even, and Lemma 11.6 forces the odd factor to be a square $a^2$ and the even factor to be twice a square $2b^2$, with $m = ab$.",
            tag: "we-11.22-alt-1",
            chips: [
              {
                text: "$|a^2 - 2b^2| = 1,\\; m = ab$",
                tone: "blue",
                tag: "we-11.22-alt-1"
              }
            ]
          },
          {
            label: "2. Generate infinitely many pairs via the elementary sign-flip identity",
            whyMove:
              "The explicit linear map $(a, b) \\mapsto (a + 2b, a + b)$ (multiplication by $1 + \\sqrt{2}$ in $\\mathbb{Z}[\\sqrt{2}]$) strictly enlarges both coordinates while negating $a^2 - 2b^2$, generating infinitely many solutions directly.",
            lines: [
              {
                math: "(a + 2b)^2 - 2(a + b)^2 = (a^2 + 4ab + 4b^2) - (2a^2 + 4ab + 2b^2) = -(a^2 - 2b^2)",
                reason: "Expand both squares directly to verify the sign-flipping norm identity in $\\mathbb{Z}[\\sqrt{2}]$ (multiplying by $1 + \\sqrt{2}$).",
              },
              {
                math: "(a_1, b_1) = (1, 1), \\qquad (a_{k+1}, b_{k+1}) = (a_k + 2b_k,\\; a_k + b_k) \\implies a_k^2 - 2b_k^2 = (-1)^k",
                reason: "Iterate from $1^2 - 2(1)^2 = -1$; since $a_{k+1} > a_k$ and $b_{k+1} > b_k$, infinitely many distinct solutions arise.",
                highlight: true,
              },
            ],
            math: [
              "(a + 2b)^2 - 2(a + b)^2 = (a^2 + 4ab + 4b^2) - (2a^2 + 4ab + 2b^2) = -(a^2 - 2b^2)"
            ],
            note: "Starting from $(a_1, b_1) = (1, 1)$ (where $1^2 - 2 \\cdot 1^2 = -1$), the recurrence $(a_{k+1}, b_{k+1}) = (a_k + 2b_k,\\; a_k + b_k)$ strictly increases both coordinates while alternating $a_k^2 - 2b_k^2 = (-1)^k$, producing infinitely many solutions without invoking general Pell theory.",
            isKeyManipulation: true,
            tag: "we-11.22-alt-2",
            chips: [
              {
                text: "$(a, b) \\mapsto (a + 2b, a + b)$",
                tone: "gold",
                tag: "we-11.22-alt-2"
              }
            ]
          },
          {
            label: "3. Read off the first four square triangular numbers Tₙ = (aₖ bₖ)²",
            lines: [
              {
                math: "(a_1, b_1) = (1, 1) \\mapsto T_1 = (1 \\cdot 1)^2 = 1; \\qquad (a_2, b_2) = (3, 2) \\mapsto T_8 = (3 \\cdot 2)^2 = 36",
                reason: "Apply $n = \\min(a_k^2, 2b_k^2)$ and $T_n = (a_k b_k)^2$ to the first two pairs from the recurrence.",
              },
              {
                math: "(a_3, b_3) = (7, 5) \\mapsto T_{49} = (7 \\cdot 5)^2 = 1225; \\qquad (a_4, b_4) = (17, 12) \\mapsto T_{288} = (17 \\cdot 12)^2 = 41616",
                reason: "Compute $(a_3, b_3)$ and $(a_4, b_4)$ to recover the next two square triangular numbers $1225$ and $41616$.",
                highlight: true,
              },
            ],
            math: [
              "(1, 1) \\mapsto T_1 = 1^2 = 1; \\qquad (3, 2) \\mapsto T_8 = 6^2 = 36",
              "(7, 5) \\mapsto T_{49} = 35^2 = 1225; \\qquad (17, 12) \\mapsto T_{288} = 204^2 = 41616"
            ],
            note: "At every step $n = \\min(a_k^2, 2b_k^2)$ and $T_n = (a_k b_k)^2$, immediately reproducing all four minimal square triangular numbers.",
            tag: "we-11.22-alt-3",
            chips: [
              {
                text: "$1, 36, 1225, 41616$",
                tone: "green",
                tag: "we-11.22-alt-3"
              }
            ]
          }
        ]
      }
    ],
    takeaway:
      'To prove a quadratic relation such as $n(n + 1) = 2m^2$ has infinitely many solutions, complete the square to isolate $x^2 - d y^2 = 1$ and verify that the recovery map from $(x, y)$ back to the original variables preserves integrality and sign.',
    pitfall:
      'Forgetting to verify the converse recovery $n = (x - 1)/2 \\in \\mathbb{Z}_{>0}$ leaves a real gap in Pell reductions (here $x^2 = 8y^2 + 1$ guarantees $x$ is odd and $x \\ge 3$ for $y \\ge 1$, whereas $(x_0, y_0) = (1, 0)$ gives $n = 0$, which must be excluded when $n \\in \\mathbb{Z}_{>0}$).',
    relations: [
      { kind: 'requires', target: '11/def-11.12' },
      { kind: 'requires', target: '11/thm-11.14' },
    ],
  },
  {
    id: 'we-11.23',
    chapter: 11,
    badge: 'WE 11.23',
    title: 'Play 6B: Hidden Generalized Pell Equation in Consecutive Squares (Titu Adv 1(b))',
    kind: 'WE',
    stage: 'Ex',
    mode: 'algebraic',
    source: 'Titu 104 · Advanced 1(b)',
    priority: 'essential',
    page: 420,
    statement:
      'Find the smallest example of $11$ consecutive positive integers the sum of whose squares is a perfect square, and prove that infinitely many such $11$-tuples exist.',
    hint:
      'Label the $11$ consecutive positive integers symmetrically as $n - 5, \\dots, n, \\dots, n + 5$ ($n \\ge 6$) so linear cross-terms cancel. Factor out $11$ to reach $n^2 - 11k^2 = -10$, find the least $n \\ge 6$, and multiply by powers of the Pell unit for $d = 11$.',
    keyIdea:
      'Centering an odd number of consecutive terms at their midpoint $n$ cancels all odd cross-terms and pulls out a factor of $11$, reducing the condition to $n^2 - 11k^2 = -10$.\n\nTesting residues modulo $11$ locates the minimal center $n \\ge 6$, and multiplying by powers of the fundamental unit $10 + 3\\sqrt{11}$ then generates infinitely many valid $11$-tuples.',
    steps: [
      {
        label: '1. Center Around n to Expose n² − 11k² = −10',
        whyMove:
          'Indexing an odd block of $11$ consecutive integers symmetrically around its center $n$ cancels all linear terms and reveals a clean generalized Pell equation.',
        lines: [
          {
            math: '\\text{Terms } n - 5,\\; \\dots,\\; n + 5 \\quad (n \\ge 6 \\text{ so } n - 5 \\ge 1)',
            reason: 'Enforce positivity of the smallest term $n - 5 \\ge 1$ upfront by locking the lower bound $n \\ge 6$.',
          },
          {
            math: '(n - 5)^2 + (n - 4)^2 + \\dots + (n + 5)^2 = 11n^2 + 2(1^2 + 2^2 + 3^2 + 4^2 + 5^2) = 11n^2 + 110 = 11(n^2 + 10) = s^2',
            reason: 'Cancel symmetric linear terms and sum $2 \\cdot 55 = 110$ to expose the factor $11$ on the left.',
          },
          {
            math: '11 \\mid s^2 \\implies s = 11k \\implies n^2 + 10 = 11k^2 \\iff n^2 - 11k^2 = -10',
            reason: 'Since $11$ is prime, set $s = 11k$ and divide by $11$ to reach the generalized Pell equation $n^2 - 11k^2 = -10$.',
            highlight: true,
          },
        ],
        math: [
          '(n - 5)^2 + \\dots + (n + 5)^2 = 11n^2 + 2(1^2 + 2^2 + 3^2 + 4^2 + 5^2) = 11(n^2 + 10) = s^2',
          '11 \\mid s \\implies s = 11k \\implies n^2 + 10 = 11k^2 \\iff n^2 - 11k^2 = -10',
        ],
        note: 'Indexing the $11$ positive integers as $n - 5, \\dots, n + 5$ (with $n \\ge 6$) cancels the linear cross-terms and reveals $11 \\mid s^2$, reducing the condition to the generalized Pell equation $n^2 - 11k^2 = -10$.',
        isKeyManipulation: true,
        tag: 'we-11.23-red',
        chips: [{ text: 'n² − 11k² = −10 (n ≥ 6)', tone: 'blue' }],
      },
      {
        label: '2. Sieve Modulo 11 to Find the Minimal n ≥ 6',
        whyMove:
          'Reducing $n^2 + 10 = 11k^2$ modulo the prime $11$ collapses $n^2 \\equiv 1 \\pmod{11}$, narrowing every candidate $n \\ge 6$ to the two residue classes $n \\equiv \\pm 1 \\pmod{11}$.',
        lines: [
          {
            math: 'n^2 \\equiv -10 \\equiv 1 \\pmod{11} \\implies n \\equiv \\pm 1 \\pmod{11}',
            reason: 'Because $11$ is prime, $11 \\mid (n - 1)(n + 1)$ restricts candidates to $n \\in \\{10, 12, 21, 23, \\dots\\}$ for $n \\ge 6$.',
          },
          {
            math: 'n = 10 \\mapsto k^2 = 10,\\quad n = 12 \\mapsto k^2 = 14,\\quad n = 21 \\mapsto k^2 = 41 \\quad (\\text{none a square})',
            reason: 'Evaluate $(n^2 + 10)/11$ on the first three candidates $\\ge 6$ and rule each out as a non-square.',
          },
          {
            math: 'n = 23:\\; \\frac{23^2 + 10}{11} = \\frac{539}{11} = 49 = 7^2 \\implies 18^2 + 19^2 + \\dots + 28^2 = 77^2 = 5929',
            reason: 'Hit the minimal positive center $n = 23$ with $k = 7$ and $s = 11k = 77$, giving the least valid $11$-tuple.',
            highlight: true,
          },
        ],
        math: [
          'n^2 \\equiv -10 \\equiv 1 \\pmod{11} \\implies n \\equiv \\pm 1 \\pmod{11} \\implies n \\in \\{10, 12, 21, 23, \\dots\\}',
          'n = 23:\\; 23^2 + 10 = 539 = 11 \\cdot 49 = 11 \\cdot 7^2 \\implies 18^2 + 19^2 + \\dots + 28^2 = 77^2 = 5929',
        ],
        note: 'Testing candidates $n \\equiv \\pm 1 \\pmod{11}$ with $n \\ge 6$ gives $n^2 + 10 = 11 \\cdot 10$ at $n = 10$, $11 \\cdot 14$ at $n = 12$, and $11 \\cdot 41$ at $n = 21$, none of which makes $k^2$ a square. The first hit is $n = 23$, giving $k = 7$.',
        isKeyManipulation: true,
        tag: 'we-11.23-min',
        chips: [{ text: 'Smallest: 18² + ⋯ + 28² = 77²', tone: 'green' }],
      },
      {
        label: '3. Generate Infinitely Many Solutions via Pell Unit 10 + 3√11',
        whyMove:
          'To prove infinitely many solutions of $n^2 - 11k^2 = -10$ exist, multiply the seed $23 + 7\\sqrt{11}$ by powers of the unit-norm Pell generator $10 + 3\\sqrt{11}$ so multiplicativity of conjugation preserves $-10$.',
        lines: [
          {
            math: '10^2 - 11 \\cdot 3^2 = 100 - 99 = 1 \\implies (10 + 3\\sqrt{11})(10 - 3\\sqrt{11}) = 1',
            reason: 'Exhibit the fundamental solution $(10, 3)$ to the standard Pell equation for $11$ (Theorem 11.14).',
          },
          {
            math: 'n_m + k_m\\sqrt{11} := (23 + 7\\sqrt{11})(10 + 3\\sqrt{11})^m \\qquad (m \\ge 0)',
            reason: 'Define a sequence of integer pairs $(n_m, k_m)$ by multiplying the seed by powers of $10 + 3\\sqrt{11}$.',
          },
          {
            math: 'n_m^2 - 11k_m^2 = (n_m + k_m\\sqrt{11})(n_m - k_m\\sqrt{11}) = (23^2 - 11 \\cdot 7^2)(10^2 - 11 \\cdot 3^2)^m = (-10) \\cdot 1^m = -10',
            reason: 'Conjugate multiplicativity preserves $-10$, while positive coefficients make $n_0 = 23 < n_1 < n_2 < \\dots$ strictly increasing above $6$.',
            highlight: true,
          },
        ],
        math: [
          '10^2 - 11 \\cdot 3^2 = 1; \\qquad n_m + k_m\\sqrt{11} := (23 + 7\\sqrt{11})(10 + 3\\sqrt{11})^m \\quad (m \\ge 0)',
          'n_m^2 - 11 k_m^2 = (23^2 - 11 \\cdot 7^2)(10^2 - 11 \\cdot 3^2)^m = (-10) \\cdot 1^m = -10',
        ],
        note: 'Multiplying $(n_m + k_m\\sqrt{11})$ by its conjugate preserves the norm value $-10$. Since $(n_m)$ strictly increases from $n_0 = 23 \\ge 6$, every $m \\ge 0$ yields a distinct valid $11$-tuple.',
        isKeyManipulation: true,
        tag: 'we-11.23-inf',
        chips: [{ text: 'Multiply by (10 + 3√11)ᵐ', tone: 'gold' }],
      },
    ],
    takeaway:
      'For an odd-length sum of consecutive squares, center at the middle term $n$ to isolate $n^2 - pk^2 = -c$; then filter $n$ by its congruence mod $p$ to find a base seed and multiply by $(x_1 + y_1\\sqrt{p})^m$ for infinitely many solutions.',
    pitfall:
      'Do not accept $n = 1$ even though $1^2 - 11 \\cdot 1^2 = -10$: the $11$ integers centered at $n = 1$ run from $-4$ to $6$ and are not all positive. Enforcing $n - 5 \\ge 1$, so $n \\ge 6$, is essential.\n\nAlso note that the sequence $(23 + 7\\sqrt{11})(10 + 3\\sqrt{11})^m$ suffices to prove infinitude, without claiming that every solution of $n^2 - 11k^2 = -10$ belongs to that single orbit.',
    relations: [
      { kind: 'requires', target: '11/thm-11.14' },
    ],
  },
];
