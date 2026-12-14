import type { ProofItemData } from '../types';

export const CH08_BRIDGES: ProofItemData[] = [
  {
    id: 'bridge-8.0',
    chapter: 8,
    badge: 'Bridge 8.0',
    title: 'Intuition for p-adic Valuations vₚ(n) & When LTE Fires',
    kind: 'Bridge',
    stage: 'Thm',
    mode: 'algebraic',
    priority: 'essential',
    source: 'Foundation Bridge · Before Def 8.1 & Thm 8.9',
    statement:
      'The **$p$-adic valuation** $v_p(n)$ simply asks: “How many times can I divide $n$ cleanly by prime $p$ before $p$ stops dividing it?” Treating $v_p$ as a prime-counting microscope turns divisibility problems into elementary addition, and **Lifting the Exponent (LTE)** tells you the exact height of $v_p(x^n \\mp y^n)$ in one line, provided you verify its 3 entry conditions!',
    keyIdea:
      '$v_p$ converts multiplication into addition ($v_p(ab) = v_p(a) + v_p(b)$) and obeys the **Unique Minimum Rule**: when adding two numbers with DIFFERENT $v_p$ heights, the SMALLER height ALWAYS wins ($v_p(a + b) = \\min(v_p(a), v_p(b))$)!',
    whyItWorks:
      'Think of $v_p(n)$ as the number of trailing zeros of $n$ written in base $p$. If you add a number ending in $2$ zeros ($\\dots 500$) and a number ending in $5$ zeros ($\\dots 700000$), their sum MUST end in exactly $2$ zeros: no carrying can ever create a third zero unless BOTH numbers tied at $2$ zeros!',
    steps: [
      {
        label: '1. Trailing Zeros in Base p',
        math: [
          'v_2(72) = v_2(2^3 \\cdot 9) = 3, \\qquad v_3(72) = 2, \\qquad v_5(72) = 0, \\qquad v_p\\!\\left(\\frac{a}{b}\\right) = v_p(a) - v_p(b)',
        ],
        note: 'Extending $v_p$ to rational fractions by subtraction ($v_p(a/b) = v_p(a) - v_p(b)$) gives a sharp integrality test: a fraction $q$ is an integer if and only if $v_p(q) \\ge 0$ for EVERY prime $p$!',
        tag: 'b80-rat',
        chips: [{ text: '$q \\in \\mathbb{Z} \\iff \\forall p,\\; v_p(q) \\ge 0$', tone: 'blue', tag: 'b80-rat' }],
      },
      {
        label: '2. Unique Minimum Principle: Why One Small Term Controls a Sum',
        math: [
          'v_p(a) < v_p(b) \\implies v_p(a + b) = v_p(a) \\qquad (\\text{pull out } p^{v_p(a)} \\text{ to see } u + p^{\\ge 1}w \\not\\equiv 0 \\pmod{p})',
        ],
        note: 'Factor out the smaller power $p^k$: the first term leaves a unit $u$ ($p \\nmid u$), while every higher term still carries at least one factor of $p$, so their sum is $u \\not\\equiv 0 \\pmod{p}$! That is why $1 + 1/2 + \\dots + 1/n$ is NEVER an integer for $n \\ge 2$!',
        isKeyManipulation: true,
        tag: 'b80-min',
        chips: [{ text: 'Unique minimum beats all higher terms!', tone: 'gold', tag: 'b80-min' }],
      },
      {
        label: '3. The 3-Point Pre-Flight Checklist Before Firing LTE',
        math: [
          '\\text{(1) } p \\mid (x - y), \\qquad \\text{(2) } p \\nmid x \\text{ and } p \\nmid y, \\qquad \\text{(3) Check } p \\text{ odd vs. } p = 2',
        ],
        note: 'Every LTE disaster comes from skipping one of these three checks! For odd $p$: $v_p(x^n - y^n) = v_p(x - y) + v_p(n)$, and for sums $x^n + y^n$ you ALSO need $n$ ODD and $p \\mid (x + y)$.',
        isKeyManipulation: true,
        tag: 'b80-lte',
        chips: [{ text: 'Check $p \\mid (x - y)$, $p \\nmid x, y$, $p$ odd?', tone: 'violet', tag: 'b80-lte' }],
      },
      {
        label: '4. The Famous p = 2 Exception (Never Forget −1!)',
        math: [
          'x, y \\text{ odd, } n \\text{ even} \\implies v_2(x^n - y^n) = v_2(x - y) + v_2(x + y) + v_2(n) - 1',
        ],
        note: 'Why is $p = 2$ special? Because $x^2 - y^2 = (x - y)(x + y)$ brings BOTH $(x - y)$ and $(x + y)$ into the ring at once! Only when $4 \\mid (x - y)$ does the simpler formula $v_2(x - y) + v_2(n)$ work verbatim for even $n$.',
        tag: 'b80-p2',
        chips: [{ text: '$p = 2$ even $n$: add $v_2(x+y) - 1$', tone: 'green', tag: 'b80-p2' }],
      },
    ],
    takeaway:
      'Use $v_p$ to turn divisibility into addition, the Unique Minimum Principle to prove non-integrality or peel smallest powers, and always run the 3-point checklist before firing LTE.',
    pitfall:
      'Applying odd-prime LTE to $v_2(3^2 - 1^2)$ (gives $1 + 1 = 2$, WRONG; the true value is $v_2(8) = 3$!), or applying sum-LTE $v_p(x^n + y^n)$ when $n$ is EVEN!',
    relations: [
      { kind: 'motivates', target: '8/def-8.1' },
      { kind: 'motivates', target: '8/lem-8.4' },
      { kind: 'motivates', target: '8/thm-8.10' },
      { kind: 'motivates', target: '8/thm-8.5' },
      { kind: 'motivates', target: '8/thm-8.9' },
    ],
  },
];
