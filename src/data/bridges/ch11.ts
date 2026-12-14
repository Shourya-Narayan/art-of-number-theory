import type { ProofItemData } from '../types';

export const CH11_BRIDGES: ProofItemData[] = [
  {
    id: 'bridge-11.0',
    chapter: 11,
    badge: 'Bridge 11.0',
    title: 'The 5-Weapon Triage Toolkit for Nonlinear Diophantine Equations',
    kind: 'Bridge',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'essential',
    source: 'Foundation Bridge · Before Thm 11.1 & Thm 11.7',
    statement:
      'Staring at a nonlinear Diophantine equation like $x^2 + y^2 - 8z = 6$ or $xy + 3x - 2y = 11$ can feel paralyzing if you do not have an ordered attack plan. Nearly every nonlinear integer equation yields to **five ranked weapons**; tried from cheapest (5 seconds) to heaviest!',
    keyIdea:
      'Never jump straight into fancy theorems! Run the 5-weapon checklist in order: **(1) Mod Obstruction** ($\\bmod 2, 3, 4, 8, 9$) $\\to$ **(2) Factoring / Simon’s Trick** $\\to$ **(3) Bounding / Squeezing** $\\to$ **(4) Parametric Family / Pell** $\\to$ **(5) Infinite Descent / Vieta Jumping**.',
    whyItWorks:
      'Checking mod $4$ or mod $8$ takes 5 seconds and eliminates impossible equations instantly; factoring into $(ax + b)(cy + d) = K$ collapses infinite integer grids down to finitely many divisors of $K$; and bounding traps ordered variables ($a \\le b \\le c$) into a handful of cases!',
    steps: [
      {
        label: '1. Weapon 1: Modular Obstruction (Check First in 5 Seconds!)',
        math: [
          'x^2 \\bmod 4 \\in \\{0, 1\\}, \\quad x^2 \\bmod 8 \\in \\{0, 1, 4\\}, \\quad x^3 \\bmod 9 \\in \\{-1, 0, 1\\}',
        ],
        note: 'Squares only hit $0, 1 \\pmod{4}$ and $0, 1, 4 \\pmod{8}$; cubes only hit $-1, 0, 1 \\pmod{9}$! Testing these three tiny clocks kills dozens of ISI/CMI equations on sight with zero algebra.',
        isKeyManipulation: true,
        tag: 'b110-mod',
        chips: [{ text: 'Squares mod $4, 8$; Cubes mod $9$', tone: 'blue', tag: 'b110-mod' }],
      },
      {
        label: '2. Weapon 2: Factoring & Simon’s Favorite Factoring Trick (SFFT)',
        math: [
          'xy + ax + by = c \\iff (x + b)(y + a) = c + ab; \\qquad x^2 + px + q = y^2 \\iff (2x + p)^2 - 4y^2 = p^2 - 4q',
        ],
        note: 'Adding $ab$ to both sides turns $xy + ax + by = c$ into a pure product equal to a constant! And for quadratics $= y^2$, multiplying by $4$ and completing the square turns it into a difference of squares $(U - 2y)(U + 2y) = \\Delta$!',
        isKeyManipulation: true,
        tag: 'b110-sfft',
        chips: [{ text: 'Complete the square $\\to (U-V)(U+V) = K$', tone: 'gold', tag: 'b110-sfft' }],
      },
      {
        label: '3. Weapon 3: Ordering & Bounding (Trap the Smallest Variable)',
        math: [
          '1 \\le a < b < c,\\; \\frac{1}{a} + \\frac{1}{b} + \\frac{1}{c} = 1 \\implies a \\ge 2 \\; (a=1 \\text{ makes sum } > 1),\\; \\frac{3}{a} > 1 \\implies a < 3 \\implies a = 2',
        ],
        note: 'Whenever an equation is symmetric in positive integers, assume $a \\le b \\le c$ without loss of generality! Replacing all variables by the extreme one immediately puts a hard ceiling on the smallest variable.',
        tag: 'b110-bnd',
        chips: [{ text: 'Assume $a \\le b \\le c$ to cap $a$!', tone: 'violet', tag: 'b110-bnd' }],
      },
      {
        label: '4. Weapons 4 & 5: Coprime Power Splitting, Pell & Descent',
        math: [
          '\\gcd(u, v) = 1,\\; u, v > 0,\\; uv = w^2 \\implies u = s^2,\\; v = t^2; \\qquad x^2 - dy^2 = 1 \\implies \\text{Pell ladder}',
        ],
        note: 'If the equation has INFINITELY many solutions, look for Pythagorean/Pell parameterization; if it has NO positive solutions (or forces a parameter $k$ to be a square), arm Fermat’s Infinite Descent or Vieta Jumping!',
        tag: 'b110-adv',
        chips: [{ text: 'Coprime squares → Pell → Descent', tone: 'green', tag: 'b110-adv' }],
      },
    ],
    takeaway:
      'Always triage Diophantine equations in order: Mod $4/8/9$ $\\to$ Factor / Complete the Square $\\to$ Bound via $a \\le b \\le c$ $\\to$ Coprime Powers / Pell / Descent.',
    pitfall:
      'Forgetting negative factor pairs when solving $(x + b)(y + a) = K$ over ALL integers $\\mathbb{Z}$ (every positive pair $(u, v)$ has a twin $(-u, -v)$!).',
    relations: [
      { kind: 'appliesTo', target: '11/l1.5' },
      { kind: 'motivates', target: '11/lem-11.6' },
      { kind: 'motivates', target: '11/thm-11.1' },
      { kind: 'motivates', target: '11/thm-11.14' },
      { kind: 'motivates', target: '11/thm-11.7' },
    ],
  },
  {
    id: 'bridge-11.1',
    chapter: 11,
    badge: 'Bridge 11.1',
    title: 'How Vieta Jumping Works Geometrically (Before IMO 1988 P6)',
    kind: 'Bridge',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'essential',
    source: 'Foundation Bridge · Before Thm 11.11 (IMO 1988 P6)',
    statement:
      '**Vieta Jumping** (root flipping) is famous as the legendary weapon that cracked IMO 1988 Problem 6, yet its core idea is remarkably direct! If a symmetric equation is **quadratic in $x$** when $y$ is held fixed, Vieta’s formulas hand you a SECOND integer solution $(x\', y)$ for free, letting you jump downhill to a minimal solution!',
    keyIdea:
      'Freeze the smaller variable $y$ and view the equation as a monic quadratic $t^2 - B t + C = 0$ whose first root is $x$. Vieta’s **sum** ($x + x\' = B$) proves the second root $x\'$ is an integer, while Vieta’s **product** ($x \\cdot x\' = C$) controls its sign and proves $x\' < x$!',
    whyItWorks:
      'You never have to use the messy quadratic formula $\\frac{B \\pm \\sqrt{B^2 - 4C}}{2}$! Because $x$ is already an integer, $x\' = B - x$ is AUTOMATICALLY an integer, and $x\' = C / x$ lets you compare $x\'$ against $x$ using pure inequalities!',
    steps: [
      {
        label: '1. Rewrite as a Monic Quadratic in the Larger Variable',
        math: [
          'a^2 + b^2 = k(ab + 1) \\quad\\xrightarrow{\\text{fix } y = b}\\quad t^2 - (ky)\\, t + (y^2 - k) = 0 \\quad (\\text{root } t_1 = x)',
        ],
        note: 'Always pick the solution $(x, y)$ that minimizes $x + y$ (with $x \\ge y \\ge 0$) and freeze the SMALLER coordinate $y$. Now the equation is a clean monic quadratic in $t$ with one known integer root $t_1 = x$!',
        isKeyManipulation: true,
        tag: 'b111-quad',
        chips: [{ text: '$t^2 - (ky)t + (y^2 - k) = 0$', tone: 'blue', tag: 'b111-quad' }],
      },
      {
        label: '2. Vieta’s Sum Gives Free Integrality: x′ ∈ ℤ',
        math: [
          'x + x\' = ky \\implies x\' = ky - x \\in \\mathbb{Z}',
        ],
        note: 'No square roots, no discriminants, no casework! Because $k, y, x$ are all integers, $x\' = ky - x$ is guaranteed to be an exact integer in one subtraction.',
        tag: 'b111-sum',
        chips: [{ text: 'Sum $x\' = ky - x \\implies x\' \\in \\mathbb{Z}$', tone: 'gold', tag: 'b111-sum' }],
      },
      {
        label: '3. Why x′ Cannot Be Negative (Plug x′ Back In!)',
        math: [
          'x\' < 0 \\implies (x\')^2 + y^2 = k(x\'y + 1) \\le k(0) \\text{ if } x\'y \\le -1 \\quad (\\bot \\text{ since LHS } > 0!)',
        ],
        note: 'Here is the cleanest trick in all of Vieta Jumping: plug $x\' \\le -1$ back into the original equation! Since $x\'y + 1 \\le -y + 1 \\le 0$ (for $y \\ge 1$), the right-hand side is $\\le 0$ while the left-hand side $(x\')^2 + y^2 > 0$; instant contradiction, locking $x\' \\ge 0$!',
        isKeyManipulation: true,
        tag: 'b111-pos',
        chips: [{ text: 'Sign clash forces $x\' \\ge 0$', tone: 'violet', tag: 'b111-pos' }],
      },
      {
        label: '4. Vieta’s Product Forces Descent Until y = 0',
        math: [
          'x\' = \\frac{y^2 - k}{x} < \\frac{y^2}{x} \\le \\frac{x^2}{x} = x \\implies x\' + y < x + y \\; (\\text{contradicts minimality unless } y = 0!)',
        ],
        note: 'Because $x \\ge y$ and $k \\ge 1$, the product formula forces $x\' < x$, shrinking the sum $x\' + y < x + y$! The ONLY way the minimal pair escapes contradiction is if $y = 0$, where the equation instantly says $x^2 + 0 = k(0 + 1) \\implies k = x^2$!',
        tag: 'b111-desc',
        chips: [{ text: 'Descent stops at $y = 0 \\implies k = x^2$!', tone: 'green', tag: 'b111-desc' }],
      },
    ],
    takeaway:
      'The 4-line Vieta Jumping blueprint: (1) Enlarge to $\\mathbb{Z}_{\\ge 0}$ and pick minimal $x + y$ ($x \\ge y$), (2) Vieta sum gives $x\' \\in \\mathbb{Z}$, (3) Equation sign gives $x\' \\ge 0$, (4) Vieta product gives $x\' < x$ until $y = 0$.',
    pitfall:
      'Forgetting to enlarge the solution set from $\\mathbb{Z}_{>0}^2$ to $\\mathbb{Z}_{\\ge 0}^2 \\setminus \\{(0, 0)\\}$! If you forbid $0$, the jump stops at $x\' = 0$ and you have to handle $x\' = 0$ as a separate case; allowing $0$ makes the boundary $y = 0 \\implies k = x^2$ fall out immediately!',
    relations: [
      { kind: 'motivates', target: '11/thm-11.11' },
      { kind: 'motivates', target: '11/thm-11.9' },
    ],
  },
];
