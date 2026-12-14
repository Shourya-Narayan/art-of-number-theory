import type { ProofItemData } from '../types';

export const CH01_BRIDGES: ProofItemData[] = [
  {
    id: 'bridge-1.0',
    chapter: 1,
    badge: 'Bridge 1.0',
    title: 'How to Read & Prove Divisibility (a Divides b vs. Fraction a/b)',
    kind: 'Bridge',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'essential',
    source: 'Foundation Bridge · Before Def 1.1 & Thm 1.7',
    statement:
      'For integers $a, b \\in \\mathbb{Z}$ with $a \\neq 0$, the vertical bar **$a \\mid b$** (“$a$ divides $b$”) is a **true/false statement**, NOT a fraction: it means there exists an integer $k \\in \\mathbb{Z}$ such that $b = ak$. Master this single translation ($a \\mid b \\iff \\exists k \\in \\mathbb{Z},\\, b = ak$) and three survival habits: checking signs, testing $0$, and canceling linear combinations.',
    keyIdea:
      'Never divide when proving divisibility, always **multiply**! Replacing the mystery symbol $a \\mid b$ with the concrete equation $b = ak$ turns every divisibility proof into ordinary high-school algebra.',
    whyItWorks:
      'Beginners get stuck staring at $a \\mid b$ because the vertical bar hides the multiplier $k$. The moment you write $b = ak$ and $c = am$, adding or subtracting them factors $a$ straight out in front ($bx + cy = a(kx + my)$), showing why divisibility passes cleanly through linear combinations!',
    steps: [
      {
        label: '1. Vertical Bar vs. Fraction Slash',
        math: [
          '3 \\mid 12 \\;\\text{ is TRUE } (12 = 3 \\cdot 4), \\qquad \\frac{3}{12} = 0.25 \\;\\text{ is a NUMBER!}',
          'd \\mid 0 \\; (d \\neq 0) \\;\\text{ is ALWAYS TRUE } (0 = d \\cdot 0), \\qquad 0 \\mid 5 \\;\\text{ is FALSE } (5 \\neq 0 \\cdot k)',
        ],
        note: 'Keep the two slashes worlds apart: $3 \\mid 12$ is a sentence you can prove true or false, whereas $3/12$ is a fraction. Also remember $0$ is divisible by EVERY nonzero integer ($0 = d \\cdot 0$), so $d \\mid 0$ is always valid!',
        isKeyManipulation: true,
        tag: 'b10-bar',
        chips: [{ text: '$a \\mid b \\iff b = ak$', tone: 'blue', tag: 'b10-bar' }],
      },
      {
        label: '2. Linear Combination Rule',
        math: [
          'd \\mid a \\;\\text{ and }\\; d \\mid b \\implies a = du,\\; b = dv \\implies ax + by = d(ux + vy) \\implies d \\mid (ax + by)',
        ],
        note: 'This one-line trick powers half of Chapter 1: to kill an unknown variable $n$ inside $\\gcd(2n + 3, 5n + 7)$, take a linear combination like $5(2n + 3) - 2(5n + 7) = 1$; any common divisor $d$ must divide $1$!',
        isKeyManipulation: true,
        tag: 'b10-lin',
        chips: [{ text: '$d \\mid a, b \\implies d \\mid (ax + by)$', tone: 'gold', tag: 'b10-lin' }],
      },
      {
        label: '3. Sign Invariance and Negative Remainders',
        math: [
          'a \\mid b \\iff (-a) \\mid b \\iff a \\mid (-b), \\qquad -17 = (-4) \\cdot 5 + 3 \\quad (0 \\le r < 5)',
        ],
        note: 'Negatives never change divisibility, but watch the Division Algorithm carefully: the remainder $r$ must ALWAYS satisfy $0 \\le r < b$ (for $b > 0$). Dividing $-17$ by $5$ gives quotient $-4$ and remainder $+3$, NOT remainder $-2$!',
        tag: 'b10-neg',
        chips: [{ text: '$-17 = 5(-4) + 3$', tone: 'violet', tag: 'b10-neg' }],
      },
      {
        label: '4. The Three-Line Proof Template',
        math: [
          '\\text{1. Translate } d \\mid A \\to A = du \\quad\\longrightarrow\\quad \\text{2. Substitute and factor } d(\\dots) \\quad\\longrightarrow\\quad \\text{3. Conclude } d \\mid B',
        ],
        note: 'Whenever a problem asks “show $d \\mid B$”, resist dividing by $d$ into ugly fractions. Write every hypothesis as a multiplication $A = du$, substitute, pull $d$ outside parentheses, and verify the inside is an integer!',
        tag: 'b10-tmpl',
        chips: [{ text: 'Translate → Factor → Conclude', tone: 'green', tag: 'b10-tmpl' }],
      },
    ],
    takeaway:
      'Replace every $a \\mid b$ with $b = ak$ ($k \\in \\mathbb{Z}$), kill variables using $d \\mid (ax + by)$, and keep Division Algorithm remainders strictly in $[0, b - 1]$.',
    pitfall:
      'Writing $12 \\mid 3$ when you mean $3 \\mid 12$ (the divisor always goes on the LEFT!), or claiming $-17 \\bmod 5 = -2$ instead of $+3$.',
    relations: [
      { kind: 'motivates', target: '1/def-1.1' },
      { kind: 'motivates', target: '1/thm-1.7' },
      { kind: 'motivates', target: '1/thm-1.10' },
    ],
  },
  {
    id: 'bridge-1.1',
    chapter: 1,
    badge: 'Bridge 1.1',
    title: 'Well-Ordering, Strong Induction & Infinite Descent',
    kind: 'Bridge',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'essential',
    source: 'Foundation Bridge · Before Thm 1.7 & Thm 1.12',
    statement:
      'Why do number theorists constantly say “pick the **smallest** positive counterexample”? Because the **Well-Ordering Principle (WOP)** guarantees that every nonempty set $S \\subseteq \\mathbb{Z}_{\\ge 0}$ has a least element $m = \\min(S)$, which is logically equivalent to **Strong Induction** and **Fermat’s Method of Infinite Descent**.',
    keyIdea:
      'You cannot walk downstairs forever on the nonnegative integers $0, 1, 2, \\dots$: every downward staircase hits a floor! So if any counterexample creates a strictly smaller positive counterexample, NO counterexample can exist at all.',
    whyItWorks:
      'Ordinary induction climbs UP one rung at a time ($n \\to n + 1$), while Strong Induction uses ALL earlier rungs ($1, \\dots, n - 1 \\to n$); essential when factoring a number splits it into smaller pieces $a, b < n$. WOP simply flips the camera around: assume a bad set exists, grab its smallest member, and produce an even smaller bad member to shatter the assumption!',
    steps: [
      {
        label: '1. Well-Ordering Principle as a Minimal-Element Machine',
        math: [
          'S \\subseteq \\mathbb{Z}_{\\ge 0},\\; S \\neq \\emptyset \\implies \\exists\\, m \\in S \\text{ such that } m \\le x \\; (\\forall x \\in S)',
        ],
        note: 'Notice why this fails on $\\mathbb{R}_{>0}$ or $\\mathbb{Z}$: $(0, 1)$ has no smallest positive real ($1/2, 1/4, 1/8, \\dots$), and $\\mathbb{Z}$ plunges to $-\\infty$. Nonnegative integers are discrete and bounded below by $0$, so a minimum is GUARANTEED!',
        tag: 'b11-wop',
        chips: [{ text: 'Nonempty $S \\subseteq \\mathbb{Z}_{\\ge 0}$ has $\\min(S)$', tone: 'blue', tag: 'b11-wop' }],
      },
      {
        label: '2. Why Number Theory Prefers Strong Induction',
        math: [
          '\\text{Assume } P(k) \\text{ holds for ALL } 1 \\le k < n \\implies \\text{prove } P(n)',
        ],
        note: 'When proving every $n \\ge 2$ factors into primes, knowing $P(n - 1)$ tells you nothing about $n = ab$! Strong induction hands you BOTH $P(a)$ and $P(b)$ automatically because $2 \\le a, b < n$.',
        isKeyManipulation: true,
        tag: 'b11-strong',
        chips: [{ text: 'Factoring $n = ab$ needs Strong Induction', tone: 'gold', tag: 'b11-strong' }],
      },
      {
        label: '3. Infinite Descent in Three Moves',
        math: [
          '\\text{Pick minimal positive } x_0 \\quad\\longrightarrow\\quad \\text{Construct } 0 < x_1 < x_0 \\quad\\longrightarrow\\quad \\text{Contradiction!}',
        ],
        note: 'This is the engine behind proving $\\sqrt{2}$ is irrational, $x^4 + y^4 = z^2$ has no positive solutions (Thm 11.9), and Vieta Jumping (Thm 11.11): grab the smallest valid solution, manufacture a strictly smaller one, and watch the universe collapse.',
        isKeyManipulation: true,
        tag: 'b11-desc',
        chips: [{ text: '$0 < x_1 < x_0 \\implies \\bot$', tone: 'violet', tag: 'b11-desc' }],
      },
      {
        label: '4. Two Things You MUST Check Every Time',
        math: [
          '\\text{(1) Non-emptiness } (S \\neq \\emptyset) \\qquad \\text{and} \\qquad \\text{(2) Lower bound } (x_1 \\ge 0 \\text{ or } x_1 \\ge 1)',
        ],
        note: 'Always verify both guards! In Bézout’s proof (Thm 1.7), we check $S = \\{ax + by > 0\\}$ is nonempty before taking $d = \\min(S)$; in descent, we verify the smaller solution $x_1$ stays POSITIVE (never slipping into $0$ or negatives!).',
        tag: 'b11-guard',
        chips: [{ text: 'Check $S \\neq \\emptyset$ & positivity!', tone: 'green', tag: 'b11-guard' }],
      },
    ],
    takeaway:
      'Use Strong Induction when splitting $n = ab$, WOP when constructing a smallest positive remainder or ideal generator $d = ax + by$, and Infinite Descent to prove an equation has NO positive solutions.',
    pitfall:
      'Forgetting to check that $x_1$ is still strictly positive (if $x_1 = 0$ is allowed, descent stops cleanly at $0$ instead of contradicting minimality, which is actually how Vieta Jumping SUCCEEDS!).',
    relations: [
      { kind: 'motivates', target: '1/thm-1.7' },
      { kind: 'motivates', target: '1/thm-1.12' },
      { kind: 'motivates', target: '1/thm-1.15' },
    ],
  },
];
