import type { ContentId } from '../contentIdentity';
import type { ConceptBoardSpec } from './types';

/**
 * Interactive whiteboard concept boards for all 7 non-LIVE theory items in Chapter 8.
 * Each board provides a tailored visual decomposition, an independent non-circular example
 * (distinct from `src/data/aids/ch08.ts`), a 2-column chalkboard proof (`lines` + `whyMove`),
 * and chronologically ordered post-proof reflections.
 */
export const CH08_CONCEPT_BOARDS: Partial<Record<ContentId, ConceptBoardSpec>> = {
  '8/def-8.1': {
    intuition: {
      kind: 'basic',
      text: 'Extending prime-exponent vectors from positive integers to all rationals isolates a single prime $p$ into a signed coordinate $v_p(r) \\in \\mathbb{Z} \\cup \\{+\\infty\\}$. Keeping only rationals with $v_p(r) \\ge 0$ forms the local ring $\\mathbb{Z}_{(p)}$ of fractions whose reduced denominator avoids $p$, and intersecting $\\mathbb{Z}_{(p)}$ over every prime recovers $\\mathbb{Z}$.',
    },
    statementFlow: {
      label: 'Four Parts of Def 8.1:',
      subtitle: 'for a fixed prime $p$',
      rows: [
        {
          badge: '(a)',
          title: 'Integer Valuation',
          highlight: true,
          parts: [
            { type: 'pill', math: 'n \\in \\mathbb{Z} \\setminus \\{0\\}', tone: 'blue' },
            { type: 'connector', text: '→', tone: 'accent' },
            { type: 'pill', math: '\\exists!\\, k \\in \\mathbb{Z}_{\\ge 0}:\\; v_p(n) = k \\iff p^k \\parallel n \\iff p^k \\mid n \\;\\land\\; p^{k+1} \\nmid n', tone: 'green' },
          ],
        },
        {
          badge: '(b)',
          title: 'Rational Extension',
          highlight: true,
          parts: [
            { type: 'pill', math: 'r = \\frac{a}{b} \\in \\mathbb{Q}^\\times \\; (a, b \\in \\mathbb{Z} \\setminus \\{0\\})', tone: 'blue' },
            { type: 'connector', text: '→', tone: 'accent' },
            { type: 'pill', math: 'v_p\\!\\left(\\frac{a}{b}\\right) := v_p(a) - v_p(b) \\in \\mathbb{Z}', tone: 'gold' },
          ],
        },
        {
          badge: '(c)',
          title: 'Zero Convention',
          parts: [
            { type: 'pill', math: 'v_p(0) := +\\infty', tone: 'violet' },
            { type: 'connector', text: 'with $k < +\\infty$, $k + (+\\infty) = +\\infty$, $\\min(k, +\\infty) = k$', tone: 'accent' },
          ],
        },
        {
          badge: '(d)',
          title: 'Local Ring & Global Intersection',
          parts: [
            { type: 'pill', math: '\\mathbb{Z}_{(p)} := \\{r \\in \\mathbb{Q} : v_p(r) \\ge 0\\}', tone: 'green' },
            { type: 'connector', text: 'and', tone: 'accent' },
            { type: 'pill', math: '\\mathbb{Z} = \\bigcap_{p \\text{ prime}} \\mathbb{Z}_{(p)}', tone: 'blue' },
          ],
        },
      ],
      caption: 'For nonzero integers, $v_p(n) = v_p(|n|) \\ge 0$; for fractions, negative valuations record factors of $p$ surviving in the reduced denominator.',
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Signed valuations $v_2, v_3, v_5, v_7$ and $\\mathbb{Z}_{(p)}$ membership across five rationals',
      caption: 'A rational number $r$ belongs to $\\mathbb{Z}_{(p)}$ precisely when its $p$-column entry is nonnegative, and belongs to $\\mathbb{Z}$ when every prime column is nonnegative.',
      headers: ['Rational $r$', '$v_2(r)$', '$v_3(r)$', '$v_5(r)$', '$v_7(r)$', 'Local membership'],
      rows: [
        { cells: ['$360 = 2^3 \\cdot 3^2 \\cdot 5$', '$3$', '$2$', '$1$', '$0$', 'In $\\mathbb{Z}_{(p)}$ for every prime $p$ ($\\in \\mathbb{Z}$)'] },
        { cells: ['$-\\frac{98}{45} = -\\frac{2 \\cdot 7^2}{3^2 \\cdot 5}$', '$1$', '$-2$', '$-1$', '$2$', 'In $\\mathbb{Z}_{(2)}, \\mathbb{Z}_{(7)}$; outside $\\mathbb{Z}_{(3)}, \\mathbb{Z}_{(5)}$'], highlight: true },
        { cells: ['$\\frac{54}{125} = \\frac{2 \\cdot 3^3}{5^3}$', '$1$', '$3$', '$-3$', '$0$', 'Outside $\\mathbb{Z}_{(5)}$ alone ($\\notin \\mathbb{Z}$)'] },
        { cells: ['$\\frac{105}{14} = \\frac{3 \\cdot 5 \\cdot 7}{2 \\cdot 7}$', '$-1$', '$1$', '$1$', '$0$', 'Factor $7$ cancels; outside $\\mathbb{Z}_{(2)}$ alone'], highlight: true },
        { cells: ['$0$', '$+\\infty$', '$+\\infty$', '$+\\infty$', '$+\\infty$', 'In $\\mathbb{Z}_{(p)}$ for every prime $p$ ($\\in \\mathbb{Z}$)'] },
      ],
      footer: 'Look at $105/14$: even before reducing to $15/2$, subtracting $v_7(105) - v_7(14) = 1 - 1 = 0$ shows $105/14 \\in \\mathbb{Z}_{(7)}$.',
    },
    example: {
      heading: 'Verify representation independence and local membership on $r = -\\frac{108}{175} = -\\frac{324}{525}$:',
      setupMath: 'r = -\\frac{108}{175} = -\\frac{2^2 \\cdot 3^3}{5^2 \\cdot 7}, \\qquad \\text{scaled by } 3:\\; r = -\\frac{324}{525} = -\\frac{2^2 \\cdot 3^4}{3 \\cdot 5^2 \\cdot 7}',
      branches: [
        {
          pillMath: 'v_3\\!\\left(-\\frac{108}{175}\\right) = 3 - 0 = 3, \\qquad v_3\\!\\left(-\\frac{324}{525}\\right) = 4 - 1 = 3',
          pillTone: 'blue',
          label: 'multiplying numerator and denominator by $3$ raises both $v_3$ counts by $+1$, leaving the difference unchanged',
        },
        {
          pillMath: 'v_2(r) = 2,\\; v_3(r) = 3,\\; v_5(r) = -2,\\; v_7(r) = -1',
          pillTone: 'gold',
          label: 'thus $r \\in \\mathbb{Z}_{(2)} \\cap \\mathbb{Z}_{(3)}$, while $v_5(r) = -2 < 0$ already places $r \\notin \\mathbb{Z}_{(5)}$',
        },
      ],
      conclusion: {
        connector: 'show',
        pillMath: 'r \\in \\mathbb{Z}_{(3)}, \\qquad r \\notin \\mathbb{Z}_{(5)} \\implies r \\notin \\mathbb{Z}',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'Compute the signed $3$-adic valuation $v_3\\!\\left(\\frac{84}{162}\\right)$:',
        inputPrefix: '$v_3(84/162) =$',
        acceptedAnswers: ['-3'],
        correctFeedback: 'Correct: $84 = 2^2 \\cdot 3^1 \\cdot 7$ has $v_3(84) = 1$ and $162 = 2 \\cdot 3^4$ has $v_3(162) = 4$, so $v_3(84/162) = 1 - 4 = -3$.',
        wrongFeedback: 'Factor out the highest power of $3$ from $84$ ($3^1$) and from $162$ ($3^4$), then subtract $v_3(84) - v_3(162)$.',
        revealAnswer: 'Answer: $-3$. Since $84 = 3 \\cdot 28$ ($v_3 = 1$) and $162 = 81 \\cdot 2$ ($v_3 = 4$), we get $v_3(84/162) = 1 - 4 = -3$.',
      },
    },
    proof: {
      eyebrow: 'Additivity on $\\mathbb{Z}_{>0}$ (Thm 2.13) + Coprime Reduction',
      title: 'Well-Definedness of $v_p$ on $\\mathbb{Q}^\\times$ and Local-to-Global Integrality',
      tone: 'blue',
      steps: [
        {
          heading: '1. Prove $v_p(a/b) = v_p(a) - v_p(b)$ is independent of the chosen fraction',
          whyMove: 'Cross-multiply two representations $a_1/b_1 = a_2/b_2$ into an integer identity $|a_1|\\,|b_2| = |b_1|\\,|a_2|$ so prime-exponent additivity on $\\mathbb{Z}_{>0}$ (Thm 2.13) applies directly.',
          lines: [
            {
              math: '\\frac{a_1}{b_1} = \\frac{a_2}{b_2} \\; (a_1, b_1, a_2, b_2 \\in \\mathbb{Z} \\setminus \\{0\\}) \\implies a_1 b_2 = b_1 a_2 \\implies |a_1|\\,|b_2| = |b_1|\\,|a_2|',
              reason: 'Taking absolute values converts the equality into positive integers without changing $v_p(n) = v_p(|n|)$.',
            },
            {
              math: 'v_p(a_1) + v_p(b_2) = v_p(|a_1|\\,|b_2|) = v_p(|b_1|\\,|a_2|) = v_p(b_1) + v_p(a_2) \\implies v_p(a_1) - v_p(b_1) = v_p(a_2) - v_p(b_2)',
              reason: 'By Thm 2.13(1), $v_p$ is additive on positive integers, so subtracting $v_p(b_1) + v_p(b_2)$ proves $v_p(r)$ depends only on $r$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Characterize the local ring $\\mathbb{Z}_{(p)} = \\{r \\in \\mathbb{Q} : v_p(r) \\ge 0\\}$',
          whyMove: 'Cancel the common prime power $p^{\\min(v_p(a), v_p(b))}$ from numerator and denominator so $p$ can remain in at most one of them.',
          lines: [
            {
              math: '0 = \\frac{0}{1},\\; p \\nmid 1,\\; v_p(0) = +\\infty \\ge 0 \\implies 0 \\in \\mathbb{Z}_{(p)}',
              reason: 'The convention $v_p(0) = +\\infty$ places $0$ in $\\mathbb{Z}_{(p)}$ cleanly alongside its fraction representation $0/1$.',
            },
            {
              math: 'r = \\frac{a}{b} \\in \\mathbb{Q}^\\times,\\; b > 0,\\; k := \\min\\bigl(v_p(a), v_p(b)\\bigr) \\implies r = \\frac{a/p^k}{b/p^k}',
              reason: 'Canceling $p^k$ leaves $v_p(a/p^k) = v_p(a) - k$ and $v_p(b/p^k) = v_p(b) - k$, with at least one equal to $0$.',
            },
            {
              math: 'v_p(r) \\ge 0 \\iff v_p(a) \\ge v_p(b) \\iff k = v_p(b) \\iff p \\nmid \\frac{b}{p^k}',
              reason: 'Thus $v_p(r) \\ge 0$ produces a fraction with denominator coprime to $p$; conversely, any fraction $c/d$ with $p \\nmid d$ has $v_p(r) = v_p(c) - 0 \\ge 0$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Establish the global intersection $\\mathbb{Z} = \\bigcap_{p \\text{ prime}} \\mathbb{Z}_{(p)}$',
          whyMove: 'Write any nonzero rational $r$ in lowest terms $a/b$ ($b > 0$, $\\gcd(a, b) = 1$) so any prime factor $p \\mid b$ cannot cancel with $a$ and forces $v_p(r) < 0$.',
          lines: [
            {
              math: 'r \\in \\mathbb{Z} \\implies r = \\frac{r}{1} \\implies v_p(r) \\ge 0 \\; (\\forall\\, p) \\implies \\mathbb{Z} \\subseteq \\bigcap_{p \\text{ prime}} \\mathbb{Z}_{(p)}',
              reason: 'Every integer (including $0$, where $v_p(0) = +\\infty \\ge 0$) already has denominator $1$, which is divisible by no prime $p$.',
            },
            {
              math: 'r = \\frac{a}{b} \\; (b > 0,\\; \\gcd(a, b) = 1),\\; b > 1 \\implies \\exists\\, p \\mid b \\implies p \\nmid a \\implies v_p(r) = 0 - v_p(b) < 0',
              reason: 'Any prime divisor $p$ of the reduced denominator $b > 1$ witnesses $r \\notin \\mathbb{Z}_{(p)}$; hence membership in every $\\mathbb{Z}_{(p)}$ forces $b = 1$ and $r \\in \\mathbb{Z}$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-def81-inf',
        label: 'Why $v_p(0) = +\\infty$ rather than $0$:',
        prompt: 'Why does every prime $p$ assign $v_p(0) = +\\infty$ instead of $0$?',
        answer: 'Every prime power $p^k$ divides $0$ (since $0 = 0 \\cdot p^k$), so the set $\\{k \\ge 0 : p^k \\mid 0\\}$ is unbounded. Setting $v_p(0) = +\\infty$ preserves $v_p(0 \\cdot b) = v_p(0) + v_p(b) = +\\infty$ and $v_p(a + 0) = \\min(v_p(a), +\\infty) = v_p(a)$ without exceptions.',
      },
    ],
    thinkPrompt: {
      question: 'Think: why cannot we define an additive valuation at a composite base like $6$ by taking the highest power of $6$ dividing $n$? Test $a = 2$ and $b = 3$.',
      answer: 'Neither $a = 2$ nor $b = 3$ is divisible by $6$, so both have base-$6$ exponent $0$, yet their product $ab = 6$ has base-$6$ exponent $1 \\neq 0 + 0$. Additivity relies on Euclid’s Lemma ($p \\mid ab \\implies p \\mid a \\text{ or } p \\mid b$), which characterizes primes.',
    },
  },

  '8/thm-8.2': {
    intuition: {
      kind: 'basic',
      text: 'At a fixed prime $p$, the valuation $v_p$ behaves like a logarithm on $\\mathbb{Q}^\\times$: multiplication becomes addition, division becomes subtraction, integer powers scale the exponent linearly, divisibility becomes coordinatewise $\\le$, rational $k$-th powers become $k \\mid v_p(a)$ at every prime, and $m$-term $\\gcd$ and $\\operatorname{lcm}$ turn into $\\min$ and $\\max$.',
    },
    statementFlow: {
      label: 'Three Valuation Laws:',
      subtitle: 'for a prime $p$, $a, b \\in \\mathbb{Q}$, $k \\in \\mathbb{Z}$, and nonzero integers $a_1, \\dots, a_m$',
      rows: [
        {
          badge: '(1)',
          title: 'Logarithmic Laws',
          highlight: true,
          parts: [
            { type: 'pill', math: 'v_p(ab) = v_p(a) + v_p(b)', tone: 'blue' },
            { type: 'connector', text: '·' },
            { type: 'pill', math: 'v_p(-a) = v_p(a)', tone: 'violet' },
            { type: 'connector', text: '·' },
            { type: 'pill', math: 'a, b \\in \\mathbb{Q}^\\times:\\; v_p(a/b) = v_p(a) - v_p(b),\\; v_p(a^k) = k\\,v_p(a)', tone: 'green' },
          ],
        },
        {
          badge: '(2)',
          title: 'Divisibility & Rational $k$-th Powers',
          highlight: true,
          parts: [
            { type: 'pill', math: 'a, b \\in \\mathbb{Q}^\\times:\\; \\frac{b}{a} \\in \\mathbb{Z} \\iff \\forall p,\\; v_p(a) \\le v_p(b)', tone: 'gold' },
            { type: 'connector', text: '&' },
            { type: 'pill', math: 'a \\in \\mathbb{Q}^\\times \\text{ is a } k\\text{-th power } (k \\ge 1) \\iff (2 \\mid k \\Rightarrow a > 0) \\;\\land\\; \\forall p,\\; k \\mid v_p(a)', tone: 'blue' },
          ],
        },
        {
          badge: '(3)',
          title: 'Multi-Argument $\\gcd$ and $\\operatorname{lcm}$',
          parts: [
            { type: 'pill', math: 'v_p\\bigl(\\gcd(a_1, \\dots, a_m)\\bigr) = \\min_{1 \\le i \\le m} v_p(a_i)', tone: 'green' },
            { type: 'connector', text: '&' },
            { type: 'pill', math: 'v_p\\bigl(\\operatorname{lcm}(a_1, \\dots, a_m)\\bigr) = \\max_{1 \\le i \\le m} v_p(a_i)', tone: 'violet' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'factor-overlap',
      heading: 'Multi-argument $\\gcd$ and $\\operatorname{lcm}$ on $(360, 168, 300)$ prime by prime',
      caption: 'At each prime $p$, $\\gcd$ picks the smallest exponent across all three inputs while $\\operatorname{lcm}$ picks the largest.',
      rows: [
        {
          label: '$a_1 = 360$',
          items: [
            { math: '2^3', tone: 'blue', highlight: true },
            { math: '3^2', tone: 'green', highlight: true },
            { math: '5^1', tone: 'gold' },
            { math: '7^0', tone: 'violet' },
          ],
          note: 'exponents $(3, 2, 1, 0)$',
        },
        {
          label: '$a_2 = 168$',
          items: [
            { math: '2^3', tone: 'blue' },
            { math: '3^1', tone: 'green' },
            { math: '5^0', tone: 'gold' },
            { math: '7^1', tone: 'violet', highlight: true },
          ],
          note: 'exponents $(3, 1, 0, 1)$',
        },
        {
          label: '$a_3 = 300$',
          items: [
            { math: '2^2', tone: 'blue' },
            { math: '3^1', tone: 'green' },
            { math: '5^2', tone: 'gold', highlight: true },
            { math: '7^0', tone: 'violet' },
          ],
          note: 'exponents $(2, 1, 2, 0)$',
        },
        {
          label: '$\\gcd = \\min$',
          items: [
            { math: '2^2', tone: 'blue', highlight: true },
            { math: '3^1', tone: 'green', highlight: true },
            { math: '5^0', tone: 'gold' },
            { math: '7^0', tone: 'violet' },
          ],
          note: '$2^2 \\cdot 3 = 12$',
        },
        {
          label: '$\\operatorname{lcm} = \\max$',
          items: [
            { math: '2^3', tone: 'blue', highlight: true },
            { math: '3^2', tone: 'green', highlight: true },
            { math: '5^2', tone: 'gold', highlight: true },
            { math: '7^1', tone: 'violet', highlight: true },
          ],
          note: '$2^3 \\cdot 3^2 \\cdot 5^2 \\cdot 7 = 12600$',
        },
      ],
      takeawayMath: '\\gcd(360, 168, 300) = 12, \\qquad \\operatorname{lcm}(360, 168, 300) = 12600',
      takeawayNote: 'Notice that $\\gcd \\cdot \\operatorname{lcm} = 151200 \\neq 360 \\cdot 168 \\cdot 300$ because $\\min\\bigl(v_p(a_1), v_p(a_2), v_p(a_3)\\bigr) + \\max\\bigl(v_p(a_1), v_p(a_2), v_p(a_3)\\bigr)$ omits the middle valuation at each prime.',
    },
    example: {
      heading: 'Test a rational cube and a rational divisibility check purely through prime valuations:',
      setupMath: '\\text{(a) Is } a = \\frac{216}{343} \\text{ a cube in } \\mathbb{Q}? \\qquad \\text{(b) Is } \\frac{135/4}{45/16} \\in \\mathbb{Z}?',
      branches: [
        {
          pillMath: 'a = \\frac{2^3 \\cdot 3^3}{7^3} \\implies v_2(a) = 3,\\; v_3(a) = 3,\\; v_7(a) = -3 \\; (3 \\mid v_p(a)\\; \\forall p)',
          pillTone: 'blue',
          label: 'dividing every prime valuation by $3$ yields $a_0 = 2^1 \\cdot 3^1 \\cdot 7^{-1} = 6/7$ with $a_0^3 = a$',
        },
        {
          pillMath: 'a = \\frac{45}{16},\\; b = \\frac{135}{4}: \\; v_2: -4 \\le -2, \\; v_3: 2 \\le 3, \\; v_5: 1 \\le 1',
          pillTone: 'gold',
          label: 'since $v_p(a) \\le v_p(b)$ holds at every prime $p$, the quotient $b/a = 2^2 \\cdot 3 = 12$ is an integer',
        },
      ],
      conclusion: {
        connector: 'confirm',
        pillMath: '\\frac{216}{343} = \\left(\\frac{6}{7}\\right)^3, \\qquad \\frac{135/4}{45/16} = 12 \\in \\mathbb{Z}',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'Using Theorem 8.2(3), compute $v_5\\bigl(\\operatorname{lcm}(40, 75, 250)\\bigr)$:',
        inputPrefix: '$v_5(\\operatorname{lcm}) =$',
        acceptedAnswers: ['3'],
        correctFeedback: 'Correct: $v_5(40) = 1$, $v_5(75) = 2$, and $v_5(250) = 3$, so $v_5(\\operatorname{lcm}(40, 75, 250)) = \\max(1, 2, 3) = 3$.',
        wrongFeedback: 'Find the highest power of $5$ dividing each of $40$, $75$, and $250$, then take their maximum.',
        revealAnswer: 'Answer: $3$. Since $40 = 8 \\cdot 5^1$, $75 = 3 \\cdot 5^2$, and $250 = 2 \\cdot 5^3$, Theorem 8.2(3) gives $\\max(1, 2, 3) = 3$.',
      },
    },
    proof: {
      eyebrow: 'Signed Rational Extension (Def 8.1) + FTA (Thm 2.7)',
      title: 'Proof of Valuation Algebra and Multi-Argument $\\gcd$/$\\operatorname{lcm}$ Laws',
      tone: 'green',
      steps: [
        {
          heading: '1. Prove the logarithmic laws on $\\mathbb{Q}$ and all integer powers $k \\in \\mathbb{Z}$',
          whyMove: 'Write $a = a_1/a_2$ and $b = b_1/b_2$ as integer ratios so rational additivity reduces to integer additivity (Thm 2.13), then obtain reciprocals and negative powers by sign flip.',
          lines: [
            {
              math: 'a = \\frac{a_1}{a_2},\\; b = \\frac{b_1}{b_2} \\implies v_p(ab) = v_p(a_1 b_1) - v_p(a_2 b_2) = \\bigl(v_p(a_1) - v_p(a_2)\\bigr) + \\bigl(v_p(b_1) - v_p(b_2)\\bigr) = v_p(a) + v_p(b)',
              reason: 'Additivity on nonzero integers splits $v_p(a_1 b_1)$ and $v_p(a_2 b_2)$, and if $a = 0$ or $b = 0$, both sides equal $+\\infty$.',
            },
            {
              math: '2v_p(-1) = v_p\\bigl((-1)^2\\bigr) = v_p(1) = 0 \\implies v_p(-1) = 0 \\implies v_p(-a) = v_p(-1) + v_p(a) = v_p(a)',
              reason: 'Since $(-1)^2 = 1$ has valuation $0$, negation leaves every valuation invariant.',
            },
            {
              math: 'a, b \\in \\mathbb{Q}^\\times:\\; v_p(b^{-1}) = -v_p(b) \\implies v_p(a/b) = v_p(a) - v_p(b); \\qquad v_p(a^k) = k\\,v_p(a) \\; (\\forall\\, k \\in \\mathbb{Z})',
              reason: 'Setting $k = 0$ gives $v_p(1) = 0$, induction handles $k > 0$, and $a^{-k} = (a^k)^{-1}$ handles $k < 0$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Characterize divisibility and rational $k$-th powers coordinatewise',
          whyMove: 'Invoke Def 8.1(d) to turn $b/a \\in \\mathbb{Z}$ into $v_p(b/a) \\ge 0$ for all primes $p$, and rebuild a rational $k$-th root $a_0$ directly from its finite prime-exponent vector.',
          lines: [
            {
              math: 'a, b \\in \\mathbb{Q}^\\times:\\; \\frac{b}{a} \\in \\mathbb{Z} \\iff \\forall p,\\; v_p\\!\\left(\\frac{b}{a}\\right) \\ge 0 \\iff \\forall p,\\; v_p(a) \\le v_p(b)',
              reason: 'Def 8.1(d) equates integrality with having nonnegative valuation at every prime $p$.',
            },
            {
              math: 'a = a_0^k \\implies v_p(a) = k\\,v_p(a_0) \\implies k \\mid v_p(a) \\; (\\forall\\, p)',
              reason: 'Necessity follows immediately from Part (1), with $a = a_0^k > 0$ automatically when $k$ is even.',
            },
            {
              math: 'a_0 := \\operatorname{sgn}(a)\\prod_{p} p^{v_p(a)/k}; \\qquad (2 \\mid k \\Rightarrow a > 0) \\;\\land\\; \\bigl(\\forall p,\\; k \\mid v_p(a)\\bigr) \\implies a_0 \\in \\mathbb{Q}^\\times,\\; a_0^k = a',
              reason: 'Only finitely many primes have $v_p(a) \\neq 0$, so $a_0$ is a finite product; $a > 0$ ensures $\\operatorname{sgn}(a)^k = \\operatorname{sgn}(a)$ when $k$ is even.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Lift pairwise $\\gcd$ and $\\operatorname{lcm}$ laws to $m$ nonzero integers',
          whyMove: 'Replace each $a_i$ by $|a_i|$ without changing $\\gcd$, $\\operatorname{lcm}$, or $v_p$, then induct on $m$ using the $m = 2$ base case from Chapter 2 (Thm 2.13(3)).',
          lines: [
            {
              math: '\\gcd(a_1, \\dots, a_m) = \\gcd\\bigl(\\gcd(a_1, \\dots, a_{m-1}),\\; a_m\\bigr), \\qquad v_p(a_i) = v_p(|a_i|)',
              reason: 'Associativity of $\\gcd$ (and $\\operatorname{lcm}$) reduces $m$ arguments to one extra pairwise step.',
            },
            {
              math: 'v_p\\bigl(\\gcd(a_1, \\dots, a_m)\\bigr) = \\min\\Bigl(\\min_{1 \\le i \\le m-1} v_p(a_i),\\; v_p(a_m)\\Bigr) = \\min_{1 \\le i \\le m} v_p(a_i)',
              reason: 'Thm 2.13(3) handles the pairwise step, and the identical induction with $\\max$ proves $v_p(\\operatorname{lcm}(a_1, \\dots, a_m)) = \\max_i v_p(a_i)$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm82-three-prod',
        label: 'Why $\\gcd \\cdot \\operatorname{lcm} = a_1 a_2 a_3$ breaks at $m = 3$:',
        prompt: 'For two positive integers, $\\gcd(a_1, a_2)\\operatorname{lcm}(a_1, a_2) = a_1 a_2$ holds because $\\min + \\max$ equals the sum of two exponents. Why does $\\gcd(a_1, a_2, a_3)\\operatorname{lcm}(a_1, a_2, a_3) = a_1 a_2 a_3$ fail in general for three positive integers?',
        answer: 'For three ordered exponents $v_p(a_1) \\le v_p(a_2) \\le v_p(a_3)$, we have $\\min + \\max = v_p(a_1) + v_p(a_3)$, which omits the middle value $v_p(a_2)$. Recovering $v_p(a_1) + v_p(a_2) + v_p(a_3)$ at every prime $p$ requires inclusion-exclusion over pairwise valuations, yielding $\\operatorname{lcm}(a_1, a_2, a_3) = \\frac{a_1 a_2 a_3\\,\\gcd(a_1, a_2, a_3)}{\\gcd(a_1, a_2)\\gcd(a_2, a_3)\\gcd(a_3, a_1)}$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: why is checking $2 \\mid v_p(a)$ for every prime $p$ insufficient to conclude that $a \\in \\mathbb{Q}^\\times$ is a rational square? Test $a = -9/4$.',
      answer: 'For $a = -9/4$, we have $v_2(a) = -2$, $v_3(a) = 2$, and $v_p(a) = 0$ for all other primes $p$, so $2 \\mid v_p(a)$ holds at every prime. Yet $a_0^2 > 0$ for every $a_0 \\in \\mathbb{Q}^\\times$, so negative rationals cannot be rational squares without the sign condition $a > 0$.',
    },
  },

  '8/thm-8.3': {
    intuition: {
      kind: 'key-tip',
      text: 'In $p$-adic arithmetic, a larger valuation means divisibility by a higher power of $p$. Adding two rationals of unequal valuations cannot cancel modulo $p$: factoring out the smaller prime power $p^{\\min(v_p(a), v_p(b))}$ leaves a $p$-free unit plus a multiple of $p$, locking $v_p(a + b)$ at $\\min(v_p(a), v_p(b))$. Only an exact valuation tie permits $v_p(a + b)$ to jump higher.',
    },
    statementFlow: {
      label: 'Ultrametric Inequality:',
      subtitle: 'for any prime $p$ and any $a, b \\in \\mathbb{Q}$',
      rows: [
        {
          badge: 'General',
          title: 'Always Holds (Ties May Jump Up)',
          parts: [
            { type: 'pill', math: 'v_p(a + b) \\ge \\min\\bigl(v_p(a), v_p(b)\\bigr)', tone: 'blue' },
            { type: 'connector', text: '&' },
            { type: 'pill', math: 'v_p(a - b) \\ge \\min\\bigl(v_p(a), v_p(b)\\bigr)', tone: 'violet' },
          ],
        },
        {
          badge: 'Strict',
          title: 'Unequal Valuations Lock Equality',
          highlight: true,
          parts: [
            { type: 'pill', math: 'v_p(a) \\neq v_p(b)', tone: 'gold' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: 'v_p(a + b) = v_p(a - b) = \\min\\bigl(v_p(a), v_p(b)\\bigr)', tone: 'green' },
          ],
        },
      ],
      caption: 'Because $v_p(-b) = v_p(b)$ (Thm 8.2(1)), the identical inequality and strict-equality lock apply to $a - b$.',
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Unequal-valuation locks versus equal-valuation ties across integers and fractions',
      caption: 'Compare the first and fourth rows (strict locks) with equal-valuation pairs, where $p$-free parts may cancel or fail to cancel.',
      headers: ['Prime $p$', 'Pair $(a, b)$', '$v_p(a),\\; v_p(b)$', 'Sum $a + b$', '$v_p(a + b)$', 'Regime'],
      rows: [
        { cells: ['$p = 5$', '$(15,\\; 50)$', '$1,\\; 2$', '$65 = 5 \\cdot 13$', '$1 = \\min(1, 2)$', 'Unequal: locked at $1$'], highlight: true },
        { cells: ['$p = 5$', '$(15,\\; 35)$', '$1,\\; 1$', '$50 = 2 \\cdot 5^2$', '$2 > 1$', 'Tie with cancellation ($3 + 7 \\equiv 0$)'] },
        { cells: ['$p = 5$', '$(15,\\; 20)$', '$1,\\; 1$', '$35 = 5 \\cdot 7$', '$1 = \\min(1, 1)$', 'Tie, no cancellation ($3 + 4 \\equiv 2$)'] },
        { cells: ['$p = 2$', '$(\\frac{3}{4},\\; \\frac{5}{2})$', '$-2,\\; -1$', '$\\frac{13}{4}$', '$-2 = \\min(-2, -1)$', 'Unequal rational: locked at $-2$'], highlight: true },
        { cells: ['$p = 2$', '$(\\frac{3}{4},\\; \\frac{5}{4})$', '$-2,\\; -2$', '$2$', '$+1 > -2$', 'Rational tie jumps by $+3$'] },
      ],
      footer: 'Observe Row 3: a valuation tie at an odd prime does not force a jump; it merely permits one whenever the $p$-free parts sum to $0 \\pmod{p}$.',
    },
    example: {
      heading: 'Compare a strict lock against mod-$5$ cancellation on two rational sums:',
      setupMath: '\\text{Pair A: } \\frac{3}{25} + \\frac{7}{10} \\qquad \\text{vs.} \\qquad \\text{Pair B: } \\frac{3}{25} + \\frac{2}{25}',
      branches: [
        {
          pillMath: 'v_5\\!\\left(\\frac{3}{25}\\right) = -2 < -1 = v_5\\!\\left(\\frac{7}{10}\\right) \\implies v_5\\!\\left(\\frac{3}{25} + \\frac{7}{10}\\right) = -2',
          pillTone: 'green',
          label: 'unequal valuations predict $v_5 = -2$ immediately, confirmed by $\\frac{3}{25} + \\frac{7}{10} = \\frac{41}{50}$ ($v_5 = -2$)',
        },
        {
          pillMath: 'v_5\\!\\left(\\frac{3}{25}\\right) = v_5\\!\\left(\\frac{2}{25}\\right) = -2, \\qquad \\frac{3}{25} + \\frac{2}{25} = \\frac{5}{25} = \\frac{1}{5} \\implies v_5 = -1 > -2',
          pillTone: 'gold',
          label: 'tied valuations allow $3 + 2 = 5$ to cancel one power of $5$, lifting $v_5$ strictly above $-2$',
        },
      ],
      conclusion: {
        connector: 'separate',
        pillMath: 'v_p(a) \\neq v_p(b) \\implies \\text{exact equality}, \\qquad v_p(a) = v_p(b) \\implies \\text{only } \\ge',
        pillTone: 'blue',
      },
      interactiveCheck: {
        promptText: 'Using Theorem 8.3 (without adding the fractions first), find $v_2\\!\\left(\\frac{7}{8} + \\frac{3}{16}\\right)$:',
        inputPrefix: '$v_2 =$',
        acceptedAnswers: ['-4'],
        correctFeedback: 'Correct: $v_2(7/8) = -3$ and $v_2(3/16) = -4$ are unequal, so Theorem 8.3 locks $v_2(7/8 + 3/16) = \\min(-3, -4) = -4$ (direct check: $17/16$ has $v_2 = -4$).',
        wrongFeedback: 'Compare $v_2(7/8) = -3$ and $v_2(3/16) = -4$: since they differ, take their minimum.',
        revealAnswer: 'Answer: $-4$. Because $v_2(7/8) = -3 \\neq -4 = v_2(3/16)$, strict ultrametric equality yields $\\min(-3, -4) = -4$.',
      },
    },
    proof: {
      eyebrow: 'Prime-Power Factoring + Common Denominator Lift',
      title: 'Proof of the Ultrametric Inequality and Strict-Equality Lock',
      tone: 'blue',
      steps: [
        {
          heading: '1. Handle $0$ and factor out the smaller prime power $p^\\alpha$ on nonzero integers',
          whyMove: 'First treat nonzero integers $a, b$ with $\\alpha := v_p(a) \\le v_p(b) =: \\beta$, pulling out $p^\\alpha$ so the cofactor $a_0 + p^{\\beta - \\alpha} b_0$ stays an integer and proves $v_p(a + b) \\ge \\alpha$.',
          lines: [
            {
              math: 'a = 0 \\implies v_p(0 + b) = v_p(b) = \\min(+\\infty, v_p(b))',
              reason: 'If $a = 0$ (or symmetrically $b = 0$), both the inequality and strict equality hold directly on all of $\\mathbb{Q}$ via $v_p(0) = +\\infty$.',
            },
            {
              math: 'a = p^\\alpha a_0,\\; b = p^\\beta b_0 \\in \\mathbb{Z} \\setminus \\{0\\} \\; (\\text{WLOG } \\alpha \\le \\beta,\\; p \\nmid a_0, b_0) \\implies a + b = p^\\alpha\\bigl(a_0 + p^{\\beta - \\alpha} b_0\\bigr)',
              reason: 'Since $\\beta - \\alpha \\ge 0$, the bracketed cofactor is an integer, so $p^\\alpha \\mid (a + b)$ and $v_p(a + b) \\ge \\alpha$ (even if $a + b = 0$).',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Prove strict equality when $\\alpha < \\beta$ (zero cancellation modulo $p$)',
          whyMove: 'Reduce the cofactor $a_0 + p^{\\beta - \\alpha} b_0$ modulo $p$: because $\\beta - \\alpha \\ge 1$, the second term vanishes mod $p$ and leaves the unit $a_0 \\not\\equiv 0 \\pmod{p}$.',
          lines: [
            {
              math: '\\alpha < \\beta \\implies \\beta - \\alpha \\ge 1 \\implies p \\mid p^{\\beta - \\alpha} b_0 \\implies a_0 + p^{\\beta - \\alpha} b_0 \\equiv a_0 \\not\\equiv 0 \\pmod{p}',
              reason: 'Because $p \\nmid a_0$, the cofactor is not divisible by $p$ (which also guarantees $a + b \\neq 0$).',
            },
            {
              math: 'v_p\\bigl(a_0 + p^{\\beta - \\alpha} b_0\\bigr) = 0 \\implies v_p(a + b) = \\alpha + 0 = \\alpha = \\min\\bigl(v_p(a), v_p(b)\\bigr)',
              reason: 'By additivity (Thm 8.2(1)), the valuation locks at $\\alpha$ whenever $\\alpha < \\beta$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Lift from $\\mathbb{Z}$ to $\\mathbb{Q}$ via a common denominator $d > 0$',
          whyMove: 'Choose a common positive denominator $d$ so $da, db \\in \\mathbb{Z}$; subtracting $v_p(d)$ then shifts both sides of the integer result identically.',
          lines: [
            {
              math: 'd \\in \\mathbb{Z}_{>0},\\; da, db \\in \\mathbb{Z} \\implies v_p(a + b) = v_p(da + db) - v_p(d) \\ge \\min\\bigl(v_p(da), v_p(db)\\bigr) - v_p(d)',
              reason: 'By Thm 8.2(1) and Step 1, clearing the denominator $d$ transfers the integer inequality to $\\mathbb{Q}$ (including $a + b = 0$, where both sides are $+\\infty$).',
            },
            {
              math: '\\min\\bigl(v_p(da), v_p(db)\\bigr) - v_p(d) = \\min\\bigl(v_p(a), v_p(b)\\bigr); \\qquad v_p(a) \\neq v_p(b) \\iff v_p(da) \\neq v_p(db)',
              reason: 'When $v_p(a) \\neq v_p(b)$, Step 2 forces equality in the middle step too, and closure under addition shows $\\mathbb{Z}_{(p)}$ is a subring of $\\mathbb{Q}$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm83-isosceles',
        label: 'The $p$-adic "isosceles triangle" law:',
        prompt: 'Suppose three nonzero rationals satisfy $a + b + c = 0$. What must be true about the two smallest numbers among $v_p(a), v_p(b), v_p(c)$?',
        answer: 'The two smallest valuations must be equal. Rewrite $a + b = -c$, so $v_p(a + b) = v_p(-c) = v_p(c)$: if one valuation were strictly smaller than the other two, say $v_p(a) < v_p(b), v_p(c)$, then $v_p(a + b) = v_p(a) < v_p(c)$ would contradict $v_p(a + b) = v_p(c)$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: suppose $v_p(a) = v_p(b)$. Can $v_p(a + b)$ still equal $v_p(a)$, or must it strictly exceed $v_p(a)$? Compare $p = 5$ ($a = 15, b = 20$) against $p = 2$.',
      answer: 'At an odd prime $p$, a tie can stay at $v_p(a)$ whenever the $p$-free parts satisfy $a_0 + b_0 \\not\\equiv 0 \\pmod{p}$ (e.g., $15 + 20 = 35$ stays at $v_5 = 1$). At $p = 2$, however, every $2$-free part is odd and odd $+$ odd is even, so $v_2(a) = v_2(b)$ always forces a strict jump $v_2(a + b) \\ge v_2(a) + 1$.',
    },
  },

  '8/lem-8.7': {
    intuition: {
      kind: 'basic',
      text: 'Factoring $x^n - y^n = (x - y)(x^{n-1} + x^{n-2}y + \\dots + y^{n-1})$ isolates the base difference from an $n$-term geometric cofactor. Because $x \\equiv y \\pmod{p}$, every one of the $n$ monomials reduces to $x^{n-1} \\pmod{p}$, collapsing the cofactor to $n x^{n-1} \\pmod{p}$, which stays coprime to $p$ whenever $p \\nmid n$ and $p \\nmid x$.',
    },
    statementFlow: {
      label: 'Coprime-Exponent Baseline:',
      subtitle: 'for any prime $p$ (including $p = 2$), $x, y \\in \\mathbb{Z}$, and $n \\in \\mathbb{Z}_{>0}$ with $p \\nmid n$',
      rows: [
        {
          badge: 'Diff',
          title: 'Difference Form (All Primes $p$, Including $p = 2$)',
          highlight: true,
          parts: [
            { type: 'pill', math: 'p \\mid (x - y),\\; p \\nmid x, y,\\; p \\nmid n', tone: 'blue' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: 'v_p(x^n - y^n) = v_p(x - y)', tone: 'green' },
          ],
        },
        {
          badge: 'Sum',
          title: 'Sum Form (Odd $n$ Only)',
          parts: [
            { type: 'pill', math: 'n \\text{ odd},\\; p \\mid (x + y),\\; p \\nmid x, y,\\; p \\nmid n', tone: 'gold' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: 'v_p(x^n + y^n) = v_p(x + y)', tone: 'violet' },
          ],
        },
      ],
      caption: 'Any factor of $n$ coprime to $p$ adds zero new powers of $p$ and strips away cleanly before lifting.',
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Valid coprime-exponent strips (including $p = 2$) versus hypothesis failures',
      caption: 'When all hypotheses hold, the geometric cofactor reduces to $n x^{n-1} \\not\\equiv 0 \\pmod{p}$; violating even one hypothesis changes $v_p$.',
      headers: ['Expression', 'Hypotheses check', 'Geometric cofactor $\\bmod p$', 'Exact $v_p$'],
      rows: [
        { cells: ['$v_5(13^4 - 3^4)$', '$5 \\mid 10$, $5 \\nmid 13, 3$, $5 \\nmid 4$', '$4 \\cdot 3^3 \\equiv 3 \\not\\equiv 0 \\pmod{5}$', '$v_5(28480) = 1 = v_5(10)$'], highlight: true },
        { cells: ['$v_2(9^5 - 5^5)$', '$2 \\mid 4$, $2 \\nmid 9, 5$, $2 \\nmid 5$', '$5 \\cdot 1^4 \\equiv 1 \\not\\equiv 0 \\pmod{2}$', '$v_2 = 2 = v_2(4)$ (works at $p = 2$)'], highlight: true },
        { cells: ['$v_7(5^3 + 2^3)$', '$3$ odd, $7 \\mid 7$, $7 \\nmid 5, 2$, $7 \\nmid 3$', '$3 \\cdot 5^2 \\equiv 5 \\not\\equiv 0 \\pmod{7}$', '$v_7(133) = 1 = v_7(7)$'] },
        { cells: ['$v_5(2^4 - 1^4)$', 'Fails $5 \\mid (x - y)$ ($5 \\nmid 1$)', 'N/A ($x \\not\\equiv y \\pmod{5}$)', '$v_5(15) = 1 \\neq v_5(1) = 0$'] },
        { cells: ['$v_5(10^3 - 5^3)$', 'Fails $5 \\nmid x, y$ ($5 \\mid 10, 5$)', '$\\equiv 0 \\pmod{5}$', '$v_5(875) = 3 \\neq v_5(5) = 1$'] },
      ],
      footer: 'Row 2 shows a crucial point: Lemma 8.7 requires no odd-prime restriction because an odd number of odd summands is always odd.',
    },
    example: {
      heading: 'Strip coprime exponents on a $p = 2$ difference and a $p = 7$ odd-exponent sum:',
      setupMath: '\\text{(a) } v_2(17^9 - 5^9), \\qquad \\text{(b) } v_7(19^5 + 2^5)',
      branches: [
        {
          pillMath: '2 \\mid (17 - 5) = 12,\\; 2 \\nmid 17, 5,\\; 2 \\nmid 9 \\implies v_2(17^9 - 5^9) = v_2(12) = 2',
          pillTone: 'blue',
          label: 'the $9$-term geometric cofactor sums $9$ odd integers, so it is odd and contributes $v_2 = 0$',
        },
        {
          pillMath: '5 \\text{ odd},\\; 7 \\mid (19 + 2) = 21,\\; 7 \\nmid 19, 2,\\; 7 \\nmid 5 \\implies v_7(19^5 + 2^5) = v_7(21) = 1',
          pillTone: 'gold',
          label: 'rewriting $19^5 + 2^5 = 19^5 - (-2)^5$ gives cofactor $\\equiv 5 \\cdot (-2)^4 \\equiv 3 \\not\\equiv 0 \\pmod{7}$',
        },
      ],
      conclusion: {
        connector: 'yield',
        pillMath: 'v_2(17^9 - 5^9) = 2, \\qquad v_7(19^5 + 2^5) = 1',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'Apply Lemma 8.7 to compute $v_3(19^{11} - 1^{11})$:',
        inputPrefix: '$v_3(19^{11} - 1^{11}) =$',
        acceptedAnswers: ['2'],
        correctFeedback: 'Correct: $3 \\mid (19 - 1) = 18$, $3 \\nmid 19, 1$, and $3 \\nmid 11$, so Lemma 8.7 gives $v_3(19^{11} - 1^{11}) = v_3(18) = 2$.',
        wrongFeedback: 'Verify $3 \\mid (19 - 1)$, $3 \\nmid 19, 1$, and $3 \\nmid 11$, then evaluate $v_3(19 - 1) = v_3(18)$.',
        revealAnswer: 'Answer: $2$. Since $3 \\nmid 11$ and $3 \\mid 18$ with $3 \\nmid 19, 1$, Lemma 8.7 reduces the valuation to $v_3(18) = 2$.',
      },
    },
    proof: {
      eyebrow: 'Geometric Factorization + Modular Collapse',
      title: 'Proof of the Coprime-Exponent Baseline Valuation',
      tone: 'blue',
      steps: [
        {
          heading: '1. Factor out $x - y$ and reduce the geometric cofactor modulo $p$',
          whyMove: 'Separate $x - y$ from the geometric sum $\\sum_{j=0}^{n-1} x^{n-1-j} y^j$ so $x \\equiv y \\pmod{p}$ collapses all $n$ distinct monomials into $n$ identical copies of $x^{n-1}$.',
          lines: [
            {
              math: 'x^n - y^n = (x - y)\\sum_{j=0}^{n-1} x^{n-1-j} y^j',
              reason: 'The telescoping geometric identity holds for every integer pair $(x, y)$ and every $n \\ge 1$.',
            },
            {
              math: 'p \\mid (x - y) \\implies x \\equiv y \\pmod{p} \\implies \\sum_{j=0}^{n-1} x^{n-1-j} y^j \\equiv \\sum_{j=0}^{n-1} x^{n-1} = n x^{n-1} \\pmod{p}',
              reason: 'Replacing each $y$ by $x$ modulo $p$ turns every term of the geometric sum into $x^{n-1}$, yielding $n x^{n-1} \\pmod{p}$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Deduce cofactor valuation $0$ from $p \\nmid n$ and $p \\nmid x$',
          whyMove: 'Use Euclid’s Lemma for primes (Lem 2.6) on the product $n x^{n-1}$ so neither factor can supply $p$, pinning $p \\nmid \\sum_{j=0}^{n-1} x^{n-1-j} y^j$ for every prime $p$ including $p = 2$.',
          lines: [
            {
              math: 'p \\nmid n \\;\\land\\; p \\nmid x \\implies p \\nmid n x^{n-1} \\implies \\sum_{j=0}^{n-1} x^{n-1-j} y^j \\not\\equiv 0 \\pmod{p}',
              reason: 'Because $p$ is prime and divides neither $n$ nor $x$, $p$ cannot divide their product $n x^{n-1}$.',
            },
            {
              math: 'v_p\\!\\left(\\sum_{j=0}^{n-1} x^{n-1-j} y^j\\right) = 0',
              reason: 'This deduction uses only primality of $p$, so it works identically for $p = 2$ (where $2 \\nmid n$ means $n$ is odd).',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Apply additivity and substitute $y \\mapsto -y$ for odd-exponent sums',
          whyMove: 'Invoke valuation additivity (Thm 8.2(1)) on the factored product, then map $y \\mapsto -y$ when $n$ is odd so $(-y)^n = -y^n$ produces the sum version for free.',
          lines: [
            {
              math: 'v_p(x^n - y^n) = v_p(x - y) + v_p\\!\\left(\\sum_{j=0}^{n-1} x^{n-1-j} y^j\\right) = v_p(x - y) + 0 = v_p(x - y)',
              reason: 'Additivity settles both $x \\neq y$ and the degenerate case $x = y$, where both sides equal $+\\infty$.',
              highlight: true,
            },
            {
              math: 'n \\text{ odd} \\implies (-y)^n = -y^n \\implies v_p(x^n + y^n) = v_p\\bigl(x^n - (-y)^n\\bigr) = v_p\\bigl(x - (-y)\\bigr) = v_p(x + y)',
              reason: 'Oddness of $n$ preserves all hypotheses for $(x, -y)$: $p \\mid (x + y)$ and $p \\nmid x, -y$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-lem87-p2',
        label: 'Why $p = 2$ works cleanly here:',
        prompt: 'Why does Lemma 8.7 hold at $p = 2$ without any special condition like $4 \\mid (x - y)$, whereas Lemma 8.8 fails at $p = 2$?',
        answer: 'In Lemma 8.7 we assume $p \\nmid n$, which for $p = 2$ means $n$ is odd. The geometric cofactor $\\sum_{j=0}^{n-1} x^{n-1-j} y^j$ is a sum of $n$ odd numbers, hence odd, so its $2$-adic valuation is $0$ unconditionally. The $p = 2$ tie only arises when $2 \\mid n$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: what happens if you apply the sum form of Lemma 8.7 to $v_7(5^4 + 2^4)$, where $7 \\mid (5 + 2)$, $7 \\nmid 5, 2$, and $7 \\nmid 4$?',
      answer: 'The exponent $n = 4$ is even, so $(-2)^4 = +2^4$ rather than $-2^4$, and $(5 + 2)$ does not divide $5^4 + 2^4$. Directly, $5^4 + 2^4 = 625 + 16 = 641 = 7 \\cdot 91 + 4$, giving $v_7(5^4 + 2^4) = 0 \\neq v_7(7) = 1$.',
    },
  },

  '8/lem-8.8': {
    intuition: {
      kind: 'key-tip',
      text: 'Writing $x = y + (x - y)$ with $v_p(x - y) \\ge 1$ expands $x^p - y^p$ by the Binomial Theorem into $p$ terms. The linear term $p y^{p-1}(x - y)$ has valuation $v_p(x - y) + 1$, every middle term carries both $p$ from its binomial coefficient and at least $(x - y)^2$ (valuation at least $v_p(x - y) + 2$), and oddness $p \\ge 3$ pushes $(x - y)^p$ to $p\\,v_p(x - y) \\ge 3\\,v_p(x - y) \\ge v_p(x - y) + 2$, letting the Unique Minimum Principle lock the sum at $v_p(x - y) + 1$.',
    },
    statementFlow: {
      label: 'Odd-Prime $+1$ Lift:',
      subtitle: 'for an odd prime $p \\ge 3$ and integers $x, y$ with $p \\mid (x - y)$, $p \\nmid x, y$',
      rows: [
        {
          badge: 'Lift',
          title: 'Exact $+1$ Step per Prime Exponent $p$',
          highlight: true,
          parts: [
            { type: 'pill', math: 'p \\ge 3,\\; p \\mid (x - y),\\; p \\nmid x, y', tone: 'blue' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: 'v_p(x^p - y^p) = v_p(x - y) + 1', tone: 'green' },
          ],
        },
        {
          badge: 'Gap',
          title: 'Binomial Term Valuations of $\\bigl(y + (x - y)\\bigr)^p - y^p$',
          parts: [
            { type: 'pill', math: 'v_p\\bigl(p y^{p-1}(x - y)\\bigr) = v_p(x - y) + 1', tone: 'gold' },
            { type: 'connector', text: '<', tone: 'accent' },
            { type: 'pill', math: '\\text{middle terms}:\\; v_p \\ge v_p(x - y) + 2', tone: 'violet' },
            { type: 'connector', text: '&' },
            { type: 'pill', math: 'v_p\\bigl((x - y)^p\\bigr) = p\\,v_p(x - y) \\ge v_p(x - y) + 2', tone: 'blue' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Binomial term-by-term valuations of $7^5 - 2^5 = (2 + 5)^5 - 2^5$ ($p = 5$, $x - y = 5$, $v_5(5) = 1$)',
      caption: 'The $k = 1$ term stands strictly alone at valuation $v_5(5) + 1 = 2$, while every higher term sits at $v_5 \\ge 3$.',
      headers: ['Index $k$', 'Binomial term $\\binom{5}{k} 2^{5-k} 5^k$', 'Numeric value', '$v_5(\\text{term})$', 'Comparison with $v_5(5) + 1 = 2$'],
      rows: [
        { cells: ['$k = 1$', '$\\binom{5}{1} \\cdot 2^4 \\cdot 5^1$', '$400 = 2^4 \\cdot 5^2$', '$2$', 'Unique minimum ($v_5(5) + 1 = 2$)'], highlight: true },
        { cells: ['$k = 2$', '$\\binom{5}{2} \\cdot 2^3 \\cdot 5^2$', '$2000 = 2^4 \\cdot 5^3$', '$3$', 'Strictly higher ($\\ge v_5(5) + 2$)'] },
        { cells: ['$k = 3$', '$\\binom{5}{3} \\cdot 2^2 \\cdot 5^3$', '$5000 = 2^3 \\cdot 5^4$', '$4$', 'Strictly higher ($\\ge v_5(5) + 2$)'] },
        { cells: ['$k = 4$', '$\\binom{5}{4} \\cdot 2^1 \\cdot 5^4$', '$6250 = 2 \\cdot 5^5$', '$5$', 'Strictly higher ($\\ge v_5(5) + 2$)'] },
        { cells: ['$k = 5$', '$5^5$', '$3125 = 5^5$', '$5$', 'Oddness gives $5 \\cdot 1 = 5 \\ge 1 + 2$'] },
      ],
      footer: 'Summing all five rows gives $7^5 - 2^5 = 16775 = 5^2 \\cdot 671$, confirming $v_5(7^5 - 2^5) = 2 = v_5(5) + 1$.',
    },
    example: {
      heading: 'Contrast an odd-prime unique minimum ($p = 3$, $v_3 = 2$) against the $p = 2$ tie ($v_2 = 1$):',
      setupMath: '\\text{(a) } v_3(11^3 - 2^3) \\; (11 - 2 = 9,\\; v_3(9) = 2) \\qquad \\text{vs.} \\qquad \\text{(b) } v_2(7^2 - 5^2) \\; (7 - 5 = 2,\\; v_2(2) = 1)',
      branches: [
        {
          pillMath: '11^3 - 2^3 = 3(2^2)(9) + 3(2)(9^2) + 9^3 = 108 + 486 + 729 = 1323 = 3^3 \\cdot 49',
          pillTone: 'green',
          label: 'term valuations are $(3, 5, 6)$: the unique minimum $v_3(9) + 1 = 3$ locks $v_3(11^3 - 2^3) = 3$',
        },
        {
          pillMath: '7^2 - 5^2 = 2(5)(2) + 2^2 = 20 + 4 = 24 = 2^3 \\cdot 3',
          pillTone: 'red',
          label: 'at $p = 2$ and $v_2(7 - 5) = 1$, both terms tie at $v_2 = 2$ ($20 = 4 \\cdot 5$, $4 = 4 \\cdot 1$), canceling mod $8$ to jump to $v_2 = 3$',
        },
      ],
      conclusion: {
        connector: 'show',
        pillMath: 'p \\ge 3 \\implies p\\,v_p(x - y) \\ge v_p(x - y) + 2 \\implies v_p(x^p - y^p) = v_p(x - y) + 1',
        pillTone: 'blue',
      },
      interactiveCheck: {
        promptText: 'Using Lemma 8.8 once, evaluate $v_5(27^5 - 2^5)$:',
        inputPrefix: '$v_5(27^5 - 2^5) =$',
        acceptedAnswers: ['3'],
        correctFeedback: 'Correct: $27 - 2 = 25 = 5^2$ has $v_5(25) = 2$, $5$ is odd, and $5 \\nmid 27, 2$, so Lemma 8.8 gives $v_5(27^5 - 2^5) = 2 + 1 = 3$.',
        wrongFeedback: 'Compute $v_5(27 - 2) = v_5(25)$ first, then add $1$ by Lemma 8.8.',
        revealAnswer: 'Answer: $3$. Here $v_5(27 - 2) = v_5(25) = 2$, and Lemma 8.8 adds $+1$ to give $v_5(27^5 - 2^5) = 3$.',
      },
    },
    proof: {
      eyebrow: 'Binomial Expansion + Unique Minimum Principle (Lem 8.4)',
      title: 'Proof of the Odd-Prime Fundamental Lifting Step',
      tone: 'green',
      steps: [
        {
          heading: '1. Write $x = y + (x - y)$ with $v_p(x - y) \\ge 1$ and expand $x^p - y^p$',
          whyMove: 'Center the expansion at $y$ by writing $x = y + (x - y)$ so every term carries a positive power of $x - y$ and the valuations can be ordered cleanly.',
          lines: [
            {
              math: 'x = y \\implies v_p(x^p - y^p) = +\\infty = v_p(x - y) + 1',
              reason: 'The degenerate case $x = y$ satisfies the identity immediately via $+\\infty = +\\infty + 1$.',
            },
            {
              math: 'x \\neq y \\implies x^p - y^p = \\bigl(y + (x - y)\\bigr)^p - y^p = p y^{p-1}(x - y) + \\sum_{k=2}^{p-1} \\binom{p}{k} y^{p-k}(x - y)^k + (x - y)^p',
              reason: 'The $k = 0$ term $y^p$ cancels, leaving $p$ summands indexed by $k = 1, 2, \\dots, p$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Bound the valuation of $k = 1$, middle terms $2 \\le k \\le p - 1$, and $k = p$',
          whyMove: 'Compute $v_p$ of each index block separately so the exact role of $p \\nmid y$, $p \\mid \\binom{p}{k}$, and oddness $p \\ge 3$ stands out.',
          lines: [
            {
              math: 'k = 1: \\quad p \\nmid y \\implies v_p\\bigl(p y^{p-1}(x - y)\\bigr) = 1 + (p - 1) \\cdot 0 + v_p(x - y) = v_p(x - y) + 1',
              reason: 'Because $p \\nmid y$, the $k = 1$ term has exact valuation $v_p(x - y) + 1$.',
              highlight: true,
            },
            {
              math: '2 \\le k \\le p - 1: \\quad p \\mid \\binom{p}{k} \\implies v_p\\!\\left(\\binom{p}{k} y^{p-k}(x - y)^k\\right) \\ge 1 + k\\,v_p(x - y) \\ge 1 + 2\\,v_p(x - y) \\ge v_p(x - y) + 2',
              reason: 'Since $p$ is prime, $p \\mid \\binom{p}{k}$ for $1 \\le k \\le p - 1$, and $v_p(x - y) \\ge 1$ forces $1 + 2\\,v_p(x - y) \\ge v_p(x - y) + 2$.',
            },
            {
              math: 'k = p: \\quad p \\ge 3,\\; v_p(x - y) \\ge 1 \\implies v_p\\bigl((x - y)^p\\bigr) = p\\,v_p(x - y) \\ge 3\\,v_p(x - y) \\ge v_p(x - y) + 2',
              reason: 'Oddness $p \\ge 3$ guarantees that even the final term $(x - y)^p$ exceeds $v_p(x - y) + 1$ strictly.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Invoke the Unique Minimum Principle (Lem 8.4) to lock $v_p(x^p - y^p) = v_p(x - y) + 1$',
          whyMove: 'Apply Lemma 8.4 directly to the $p$ binomial summands now that $k = 1$ attains the strictly unique minimum valuation $v_p(x - y) + 1$.',
          lines: [
            {
              math: 'v_p\\bigl(p y^{p-1}(x - y)\\bigr) = v_p(x - y) + 1 < v_p(x - y) + 2 \\le v_p\\!\\left(\\binom{p}{k} y^{p-k}(x - y)^k\\right) \\quad (\\forall\\, 2 \\le k \\le p)',
              reason: 'Every $k \\ge 2$ term sits strictly above $v_p(x - y) + 1$, ruling out any cancellation with the $k = 1$ term.',
            },
            {
              math: 'v_p(x^p - y^p) = v_p(x - y) + 1',
              reason: 'Lemma 8.4 fixes the valuation of the entire sum at its unique minimum $v_p(x - y) + 1$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-lem88-divy',
        label: 'Why $p \\nmid y$ is essential:',
        prompt: 'In Step 2, where did the hypothesis $p \\nmid y$ enter, and why does the formula $v_p(x^p - y^p) = v_p(x - y) + 1$ fail when $p$ divides both $x$ and $y$?',
        answer: 'Step 2 used $v_p(y) = 0$ to compute $v_p(p y^{p-1}(x - y)) = 1 + v_p(x - y)$. If $p \\mid x$ and $p \\mid y$, then $v_p(y) \\ge 1$ raises $v_p(p y^{p-1}(x - y))$ to at least $p + v_p(x - y)$, while $(x - y)^p$ has valuation $p\\,v_p(x - y)$; for instance $v_3(6^3 - 3^3) = v_3(189) = 3 \\neq v_3(3) + 1 = 2$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: at $p = 2$, the proof of Lemma 8.8 needs $v_2((x - y)^2) = 2\\,v_2(x - y) \\ge v_2(x - y) + 2$ to beat the $k = 1$ term $2y(x - y)$ of valuation $v_2(x - y) + 1$. For which values of $v_2(x - y)$ does $2\\,v_2(x - y) \\ge v_2(x - y) + 2$ hold?',
      answer: 'Solving $2\\,v_2(x - y) \\ge v_2(x - y) + 2$ yields $v_2(x - y) \\ge 2$, which means $4 \\mid (x - y)$. That single inequality explains why $4 \\mid (x - y)$ restores the clean $+1$ squaring lift in Theorem 8.10(1).',
    },
  },

  '8/thm-8.10': {
    intuition: {
      kind: 'key-tip',
      text: 'For any two odd integers $x$ and $y$, one of $x - y$ and $x + y$ is $2 \\pmod{4}$ while the other is divisible by $4$, so $8 \\mid (x^2 - y^2)$ holds automatically. Hence odd exponents never lift, even-exponent sums stall at $2 \\pmod{4}$ ($v_2 = 1$), and even-exponent differences rewrite as $(x^2)^{n/2} - (y^2)^{n/2}$, where $4 \\mid (x^2 - y^2)$ restores $+1$ lifting per remaining factor of $2$.',
    },
    statementFlow: {
      label: 'Four $p = 2$ Branches:',
      subtitle: 'for odd integers $x, y$ ($2 \\nmid x, y$) and positive integer $n \\in \\mathbb{Z}_{>0}$',
      rows: [
        {
          badge: '(1)',
          title: 'Strong Condition ($4 \\mid x - y$)',
          highlight: true,
          parts: [
            { type: 'pill', math: '4 \\mid (x - y),\\; \\forall\\, n \\ge 1', tone: 'blue' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: 'v_2(x^n - y^n) = v_2(x - y) + v_2(n)', tone: 'green' },
          ],
        },
        {
          badge: '(2)',
          title: 'General Even $n$ (Unconditional)',
          highlight: true,
          parts: [
            { type: 'pill', math: '2 \\mid n', tone: 'gold' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: 'v_2(x^n - y^n) = v_2(x - y) + v_2(x + y) + v_2(n) - 1', tone: 'green' },
          ],
        },
        {
          badge: '(3)',
          title: 'Odd $n$ (Zero Lift)',
          parts: [
            { type: 'pill', math: '2 \\nmid n', tone: 'violet' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: 'v_2(x^n - y^n) = v_2(x - y), \\quad v_2(x^n + y^n) = v_2(x + y)', tone: 'blue' },
          ],
        },
        {
          badge: '(4)',
          title: 'Even-$n$ Sum Trap',
          parts: [
            { type: 'pill', math: '2 \\mid n', tone: 'red' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: 'x^n + y^n \\equiv 2 \\pmod{4} \\implies v_2(x^n + y^n) = 1', tone: 'red' },
          ],
        },
      ],
      caption: 'For odd $x, y$, both $2 \\mid (x - y)$ and $2 \\mid (x + y)$ hold automatically, with one divisible by $4$ and the other congruent to $2 \\pmod{4}$.',
    },
    visualLab: {
      kind: 'property-grid',
      heading: 'Six verified $p = 2$ LTE checks across all four branches',
      cards: [
        {
          math: 'v_2(9^{12} - 5^{12}) = v_2(4) + v_2(12) = 2 + 2 = 4',
          label: 'Branch (1): $4 \\mid (9 - 5) = 4$ gives clean $+v_2(n)$ lifting.',
          tone: 'blue',
        },
        {
          math: 'v_2(7^6 - 1^6) = v_2(6) + v_2(8) + v_2(6) - 1 = 4',
          label: 'Branch (2): $4 \\nmid 6$, so $x + y = 8$ supplies the extra $+2$ ($7^6 - 1 = 16 \\cdot 7353$).',
          tone: 'gold',
        },
        {
          math: 'v_2(13^7 - 5^7) = v_2(13 - 5) = v_2(8) = 3',
          label: 'Branch (3): odd exponent $n = 7$ adds no factors of $2$.',
          tone: 'green',
        },
        {
          math: 'v_2(11^5 + 5^5) = v_2(11 + 5) = v_2(16) = 4',
          label: 'Branch (3): odd-exponent sum stays fixed at $v_2(x + y)$.',
          tone: 'violet',
        },
        {
          math: 'v_2(7^{10} + 3^{10}) = 1',
          label: 'Branch (4): squares of odd integers are $1 \\pmod{4}$, so the sum is $2 \\pmod{4}$.',
          tone: 'red',
        },
        {
          math: 'v_2(5^8 - 1^8) = 2 + 1 + 3 - 1 = 5 = 2 + 3',
          label: 'Consistency: when $4 \\mid (x - y)$, $v_2(x + y) = 1$ cancels the $-1$ in Branch (2).',
          tone: 'green',
        },
      ],
    },
    example: {
      heading: 'Compare even and odd exponents on $(x, y) = (7, 1)$, where $v_2(x - y) = 1$ and $v_2(x + y) = 3$:',
      setupMath: 'x = 7,\\; y = 1 \\quad \\bigl(v_2(7 - 1) = v_2(6) = 1,\\; v_2(7 + 1) = v_2(8) = 3\\bigr)',
      branches: [
        {
          pillMath: 'n = 12 \\text{ (even)}:\\; v_2(7^{12} - 1^{12}) = 1 + 3 + v_2(12) - 1 = 5, \\quad v_2(7^{12} + 1^{12}) = 1',
          pillTone: 'blue',
          label: 'Branch (2) captures $v_2(8) = 3$ from $x + y$, while Branch (4) traps the even-$n$ sum at $v_2 = 1$',
        },
        {
          pillMath: 'n = 9 \\text{ (odd)}:\\; v_2(7^9 - 1^9) = v_2(6) = 1, \\quad v_2(7^9 + 1^9) = v_2(8) = 3',
          pillTone: 'gold',
          label: 'Branch (3) freezes both valuations with zero lift because $n = 9$ is odd',
        },
      ],
      conclusion: {
        connector: 'produce',
        pillMath: 'v_2(7^{12} - 1) = 5, \\quad v_2(7^{12} + 1) = 1, \\quad v_2(7^9 - 1) = 1, \\quad v_2(7^9 + 1) = 3',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'Compute $v_2(5^{20} - 3^{20})$ using Theorem 8.10:',
        inputPrefix: '$v_2(5^{20} - 3^{20}) =$',
        acceptedAnswers: ['5'],
        correctFeedback: 'Correct: $n = 20$ is even with $v_2(20) = 2$, $v_2(5 - 3) = 1$, and $v_2(5 + 3) = 3$, so Branch (2) gives $1 + 3 + 2 - 1 = 5$.',
        wrongFeedback: 'Since $20$ is even and $4 \\nmid (5 - 3)$, apply Branch (2): $v_2(5 - 3) + v_2(5 + 3) + v_2(20) - 1$.',
        revealAnswer: 'Answer: $5$. By Theorem 8.10(2), $v_2(5^{20} - 3^{20}) = v_2(2) + v_2(8) + v_2(20) - 1 = 1 + 3 + 2 - 1 = 5$.',
      },
    },
    proof: {
      eyebrow: 'Coprime Strip (Lem 8.7) + Squaring Induction + Mod-$4$ Squares',
      title: 'Proof of All Four Branches of $p = 2$ LTE',
      tone: 'green',
      steps: [
        {
          heading: '1. Settle Branch (3): odd $n$ via Lemma 8.7',
          whyMove: 'Apply Lemma 8.7 directly since $2 \\mid (x - y)$, $2 \\nmid x, y$, and $2 \\nmid n$ all hold for odd $x, y, n$.',
          lines: [
            {
              math: 'x, y, n \\text{ odd} \\implies 2 \\mid (x - y),\\; 2 \\nmid x, y,\\; 2 \\nmid n \\xrightarrow{\\text{Lem 8.7}} v_2(x^n - y^n) = v_2(x - y)',
              reason: 'Lemma 8.7 applies for the prime $2$ without any restriction beyond $2 \\nmid n$.',
            },
            {
              math: 'y \\mapsto -y \\; (n \\text{ odd}) \\implies v_2(x^n + y^n) = v_2\\bigl(x^n - (-y)^n\\bigr) = v_2(x + y)',
              reason: 'Negating $y$ keeps $y$ odd and establishes the odd-$n$ sum formula simultaneously.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Prove Branch (1): $4 \\mid (x - y)$ forces $v_2(x + y) = 1$ and $+1$ squaring lift',
          whyMove: 'Express $x + y = 2y + (x - y)$ modulo $4$ so $4 \\mid (x - y)$ pins $v_2(x + y) = 1$, letting $x^2 - y^2 = (x - y)(x + y)$ lift $v_2$ by $+1$ repeatedly.',
          lines: [
            {
              math: '4 \\mid (x - y),\\; y \\text{ odd} \\implies x + y = 2y + (x - y) \\equiv 2 \\pmod{4} \\implies v_2(x + y) = 1',
              reason: 'Twice an odd integer is $2 \\pmod{4}$, so adding a multiple of $4$ keeps $v_2(x + y) = 1$.',
            },
            {
              math: 'v_2(x^2 - y^2) = v_2(x - y) + v_2(x + y) = v_2(x - y) + 1 \\quad \\text{and} \\quad 4 \\mid (x^2 - y^2)',
              reason: 'Squaring adds $+1$ to $v_2$ and preserves $4 \\mid (x^{2^e} - y^{2^e})$ by induction on $e = v_2(n)$.',
              highlight: true,
            },
            {
              math: 'n = 2^e m \\; (m \\text{ odd}) \\implies v_2(x^n - y^n) \\stackrel{\\text{Step 1}}{=} v_2(x^{2^e} - y^{2^e}) = v_2(x - y) + e = v_2(x - y) + v_2(n)',
              reason: 'Stripping the odd factor $m$ via Step 1 and applying $e$ squaring lifts proves Branch (1).',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Prove Branch (2): reduce any even $n$ to $(x^2)^{n/2} - (y^2)^{n/2}$',
          whyMove: 'Square $x$ and $y$ first so $x^2 \\equiv y^2 \\equiv 1 \\pmod{8}$ guarantees $4 \\mid 8 \\mid (x^2 - y^2)$ unconditionally, feeding straight into Branch (1).',
          lines: [
            {
              math: 'x, y \\text{ odd} \\implies x^2 \\equiv y^2 \\equiv 1 \\pmod{8} \\implies 4 \\mid (x^2 - y^2)',
              reason: 'Every odd square is $1 \\pmod{8}$, so $(x^2, y^2)$ satisfies the strong hypothesis of Step 2 regardless of $x - y \\bmod 4$.',
            },
            {
              math: '2 \\mid n \\implies v_2(x^n - y^n) = v_2\\!\\left((x^2)^{n/2} - (y^2)^{n/2}\\right) = v_2(x^2 - y^2) + v_2(n/2)',
              reason: 'Applying Step 2 to $(x^2, y^2)$ with integer exponent $n/2$ yields $v_2(x^2 - y^2) + v_2(n) - 1$.',
            },
            {
              math: 'v_2(x^2 - y^2) + v_2(n) - 1 = v_2(x - y) + v_2(x + y) + v_2(n) - 1',
              reason: 'Factoring $x^2 - y^2 = (x - y)(x + y)$ completes Branch (2) for every even $n$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '4. Prove Branch (4): even-$n$ sum trap modulo $4$',
          whyMove: 'Write $x^n + y^n = (x^{n/2})^2 + (y^{n/2})^2$ as a sum of two odd squares so congruence modulo $4$ fixes $v_2 = 1$ in one line.',
          lines: [
            {
              math: '2 \\mid n,\\; x, y \\text{ odd} \\implies (x^{n/2})^2 \\equiv 1,\\; (y^{n/2})^2 \\equiv 1 \\pmod{4} \\implies x^n + y^n \\equiv 2 \\pmod{4}',
              reason: 'Adding $1 + 1 \\equiv 2 \\pmod{4}$ shows $2 \\mid (x^n + y^n)$ while $4 \\nmid (x^n + y^n)$.',
            },
            {
              math: '2 \\parallel (x^n + y^n) \\implies v_2(x^n + y^n) = 1',
              reason: 'No matter how large the even exponent $n$ is, $v_2(x^n + y^n)$ stays trapped at $1$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm810-merge',
        label: 'How Branches (1) and (2) reconcile:',
        prompt: 'Suppose $4 \\mid (x - y)$ and $n$ is even. Why do Branch (1) and Branch (2) give the exact same answer?',
        answer: 'Step 2 proved that $4 \\mid (x - y)$ with $x, y$ odd forces $x + y \\equiv 2 \\pmod{4}$, so $v_2(x + y) = 1$. Substituting $v_2(x + y) = 1$ into Branch (2) cancels the $-1$ and leaves $v_2(x - y) + v_2(n)$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: what error happens if you apply Branch (2) to $v_2(5^3 - 3^3)$, forgetting that $n = 3$ is odd?',
      answer: 'Branch (2) would compute $v_2(5 - 3) + v_2(5 + 3) + v_2(3) - 1 = 1 + 3 + 0 - 1 = 3$, whereas $5^3 - 3^3 = 98 = 2 \\cdot 49$ has $v_2(98) = 1$. When $n$ is odd, $x + y$ does not divide $x^n - y^n$, so Branch (3) applies instead.',
    },
  },

  '8/thm-8.13': {
    intuition: {
      kind: 'basic',
      text: 'Erdős’s 1932 proof of Bertrand’s Postulate pits the exponential lower bound $\\binom{2n}{n} \\ge \\frac{4^n}{2n}$ against its prime-power factorization. Kummer’s carry bound caps every prime-power factor of $\\binom{2n}{n}$ at $2n$, every prime in the middle gap $(\\frac{2}{3}n, n]$ cancels out completely for $n \\ge 3$, and Chebyshev’s primorial bound $\\prod_{p \\le 2n/3} p < 4^{2n/3}$ makes primes up to $\\frac{2}{3}n$ too small for $n \\ge 468$, forcing a prime inside $(n, 2n]$.',
    },
    statementFlow: {
      label: 'Erdős’s Proof Structure:',
      subtitle: 'proving $\\exists\\, p$ prime in $(n, 2n]$ for every integer $n \\ge 1$',
      rows: [
        {
          badge: 'Size',
          title: 'Central Binomial Lower Bound',
          parts: [
            { type: 'pill', math: '\\binom{2n}{n} \\ge \\frac{4^n}{2n}', tone: 'blue' },
            { type: 'connector', text: 'from $4^n = (1 + 1)^{2n} \\le 2n\\binom{2n}{n}$', tone: 'accent' },
          ],
        },
        {
          badge: 'Zones',
          title: 'Prime-Power Budget on $\\binom{2n}{n}$ ($n \\ge 3$)',
          highlight: true,
          parts: [
            { type: 'pill', math: 'p \\le \\sqrt{2n}:\\; \\text{every } p\\text{-power factor} \\le 2n', tone: 'green' },
            { type: 'connector', text: '·' },
            { type: 'pill', math: '\\sqrt{2n} < p \\le \\tfrac{2}{3}n:\\; p^2 \\nmid \\binom{2n}{n}', tone: 'gold' },
            { type: 'connector', text: '·' },
            { type: 'pill', math: '\\tfrac{2}{3}n < p \\le n:\\; p \\nmid \\binom{2n}{n}', tone: 'red' },
          ],
        },
        {
          badge: 'Close',
          title: 'Asymptotic Contradiction + Landau Chain',
          highlight: true,
          parts: [
            { type: 'pill', math: 'n \\ge 468:\\; 4^{n/3} > (2n)^{\\sqrt{2n} + 1}', tone: 'violet' },
            { type: 'connector', text: '&' },
            { type: 'pill', math: 'n \\le 467:\\; 2 < 3 < 5 < 7 < 13 < 23 < 43 < 83 < 163 < 317 < 631', tone: 'green' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'The four prime zones of $\\binom{36}{18} = 9075135300$ ($n = 18$, $\\sqrt{2n} = 6$, $\\frac{2}{3}n = 12$)',
      caption: 'Every prime power stays $\\le 36$, every prime in $(\\sqrt{36}, 12]$ appears at most once, the middle gap $(12, 18]$ vanishes completely, and the Bertrand window $(18, 36]$ supplies the remaining weight.',
      headers: ['Prime zone', 'Primes in zone', 'Valuations $v_p\\!\\binom{36}{18}$', 'Zone product', 'Bound in Erdős’s proof'],
      rows: [
        { cells: ['Small: $p \\le 6$', '$2, 3, 5$', '$v_2 = 2,\\; v_3 = 1,\\; v_5 = 2$', '$2^2 \\cdot 3 \\cdot 5^2 = 300$', 'Each $p^{v_p} \\le 36$ ($4, 3, 25 \\le 36$)'] },
        { cells: ['Mid-low: $(6, 12]$', '$7, 11$', '$v_7 = 1,\\; v_{11} = 1$', '$7 \\cdot 11 = 77$', 'Each $v_p \\le 1$; enters $\\prod_{p \\le 12} p < 4^{12}$'] },
        { cells: ['Middle gap: $(12, 18]$', '$13, 17$', '$v_{13} = 0,\\; v_{17} = 0$', '$1$', '$\\lfloor 36/p \\rfloor - 2\\lfloor 18/p \\rfloor = 2 - 2 = 0$'], highlight: true },
        { cells: ['Bertrand: $(18, 36]$', '$19, 23, 29, 31$', '$v_p = 1$ for each', '$392863$', 'Must be nonempty once $n \\ge 468$'], highlight: true },
      ],
      footer: 'Multiplying the four zones gives $300 \\cdot 77 \\cdot 1 \\cdot 392863 = 9075135300 = \\binom{36}{18}$, with the Bertrand primes $19, 23, 29, 31$ contributing $392863$, over $17$ times the product $300 \\cdot 77 = 23100$ of all smaller prime powers combined.',
    },
    example: {
      heading: 'Verify middle-gap cancellation at $n = 18$ and test Landau’s chain at $n = 200$:',
      setupMath: '\\text{(a) } p \\in (12, 18] \\text{ in } \\binom{36}{18}, \\qquad \\text{(b) } n = 200 \\text{ inside } 1 \\le n \\le 467',
      branches: [
        {
          pillMath: 'p \\in \\{13, 17\\}:\\; p^2 > 36 \\;\\land\\; 2p \\le 36 < 3p \\implies v_p\\!\\binom{36}{18} = \\left\\lfloor \\frac{36}{p} \\right\\rfloor - 2\\left\\lfloor \\frac{18}{p} \\right\\rfloor = 2 - 2 = 0',
          pillTone: 'blue',
          label: 'both primes in $(\\frac{2}{3} \\cdot 18, 18]$ divide $36!$ twice and $(18!)^2$ twice, canceling out completely',
        },
        {
          pillMath: '163 \\le 200 < 317 < 2(163) = 326 \\le 400 \\implies p = 317 \\in (200, 400]',
          pillTone: 'gold',
          label: 'picking the largest chain prime $p_k \\le n$ forces the next prime $p_{k+1}$ inside $(n, 2n]$',
        },
      ],
      conclusion: {
        connector: 'confirm',
        pillMath: 'v_{13}\\!\\binom{36}{18} = v_{17}\\!\\binom{36}{18} = 0, \\qquad 317 \\in (200, 400]',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'For $n = 24$, how many primes $p$ lie in Erdős’s vanishing middle gap $(\\frac{2}{3}n, n] = (16, 24]$ (and therefore satisfy $v_p\\!\\binom{48}{24} = 0$)?',
        inputPrefix: 'count $=$',
        acceptedAnswers: ['3'],
        correctFeedback: 'Correct: the three primes in $(16, 24]$ are $17, 19, 23$, and each satisfies $v_p\\binom{48}{24} = \\lfloor 48/p \\rfloor - 2\\lfloor 24/p \\rfloor = 2 - 2 = 0$.',
        wrongFeedback: 'List the prime numbers strictly greater than $16$ and at most $24$.',
        revealAnswer: 'Answer: $3$. The interval $(16, 24]$ contains the three primes $17, 19, 23$, every one of which cancels completely from $\\binom{48}{24}$.',
      },
    },
    proof: {
      eyebrow: 'Legendre–Kummer Bounds (Thm 8.5–8.6) + Chebyshev Bound (Ch. 2 L3.4)',
      title: 'Erdős’s Elementary Proof of Bertrand’s Postulate',
      tone: 'violet',
      steps: [
        {
          heading: '1. Bound $\\binom{2n}{n}$ from below using $(1 + 1)^{2n}$',
          whyMove: 'Compare the central binomial coefficient against the average of the binomial expansion of $4^n$ to obtain an exponential lower bound.',
          lines: [
            {
              math: '4^n = (1 + 1)^{2n} = \\binom{2n}{0} + \\binom{2n}{2n} + \\sum_{k=1}^{2n-1} \\binom{2n}{k} = 2 + \\sum_{k=1}^{2n-1} \\binom{2n}{k}',
              reason: 'Separate the two unit endpoints from the $2n - 1$ interior binomial coefficients.',
            },
            {
              math: '2 \\le \\binom{2n}{n} \\;\\land\\; \\binom{2n}{k} \\le \\binom{2n}{n} \\implies 4^n \\le 2n\\binom{2n}{n} \\implies \\binom{2n}{n} \\ge \\frac{4^n}{2n}',
              reason: 'Since $\\binom{2n}{n}$ is the largest binomial coefficient in row $2n$, the sum of $2n$ pieces is at most $2n\\binom{2n}{n}$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Cap every prime power at $2n$ and eliminate the middle gap $(\\frac{2}{3}n, n]$',
          whyMove: 'Apply Legendre’s floor difference level by level so each carry bit is $0$ or $1$, capping $p^{v_p} \\le 2n$, and check $p \\in (\\frac{2}{3}n, n]$ where $2 - 2 = 0$ cancels $p$.',
          lines: [
            {
              math: 'v_p\\!\\binom{2n}{n} = \\sum_{k=1}^{\\lfloor \\log_p(2n) \\rfloor} \\underbrace{\\left(\\left\\lfloor \\frac{2n}{p^k} \\right\\rfloor - 2\\left\\lfloor \\frac{n}{p^k} \\right\\rfloor\\right)}_{\\in \\{0, 1\\}} \\le \\lfloor \\log_p(2n) \\rfloor \\implies p^{v_p\\binom{2n}{n}} \\le 2n',
              reason: 'Because $0 \\le \\lfloor 2n/p^k \\rfloor - 2\\lfloor n/p^k \\rfloor \\le 1$, each level contributes at most $1$, so $p^{v_p} \\le p^{\\lfloor \\log_p(2n) \\rfloor} \\le 2n$ and $p > \\sqrt{2n}$ implies $v_p \\le 1$.',
              highlight: true,
            },
            {
              math: 'n \\ge 3,\\; \\frac{2}{3}n < p \\le n \\implies p^2 > 2n \\;\\land\\; 2p \\le 2n < 3p \\implies v_p\\!\\binom{2n}{n} = \\left\\lfloor \\frac{2n}{p} \\right\\rfloor - 2\\left\\lfloor \\frac{n}{p} \\right\\rfloor = 2 - 2 = 0',
              reason: 'Indeed $p^2 > \\frac{4}{9}n^2 > 2n$ for $n \\ge 5$, and $p = 3$ gives $3^2 = 9 > 2n$ for $n = 3, 4$, so only $k = 1$ occurs and cancels cleanly.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Contradict the absence of a prime in $(n, 2n]$ for $n \\ge 468$ via Chebyshev',
          whyMove: 'Assume no prime lies in $(n, 2n]$ so the entire prime factorization of $\\binom{2n}{n}$ lives below $\\frac{2}{3}n$, then bound the two surviving products against $4^n/(2n)$.',
          lines: [
            {
              math: '\\frac{4^n}{2n} \\le \\binom{2n}{n} = \\prod_{p \\le \\sqrt{2n}} p^{v_p} \\cdot \\prod_{\\sqrt{2n} < p \\le \\frac{2}{3}n} p^{v_p} < (2n)^{\\pi(\\sqrt{2n})} \\cdot \\prod_{p \\le \\lfloor 2n/3 \\rfloor} p < (2n)^{\\sqrt{2n}} \\cdot 4^{2n/3}',
              reason: 'Here $\\pi(\\sqrt{2n}) < \\sqrt{2n}$ (as $1$ is not prime) and Chebyshev’s bound (Ch. 2 L3.4) caps $\\prod_{p \\le \\lfloor 2n/3 \\rfloor} p < 4^{\\lfloor 2n/3 \\rfloor} \\le 4^{2n/3}$.',
              highlight: true,
            },
            {
              math: '4^{n/3} < (2n)^{\\sqrt{2n} + 1} \\iff \\frac{2n}{3} < (\\sqrt{2n} + 1)\\log_2(2n); \\qquad n = 468:\\; 312 > 311.85 \\approx (\\sqrt{936} + 1)\\log_2(936)',
              reason: 'Taking $\\log_2$ turns the contradiction bound into $\\frac{2n}{3} < (\\sqrt{2n} + 1)\\log_2(2n)$, which already fails at $n = 468$.',
            },
            {
              math: 'n \\ge 468:\\; (\\sqrt{2n+2} - \\sqrt{2n})\\log_2(2n+2) + (\\sqrt{2n}+1)\\log_2\\!\\left(1 + \\frac{1}{n}\\right) < \\frac{1}{2} + \\frac{1}{6} = \\frac{2}{3} \\; (\\bot)',
              reason: 'With $k := \\lfloor \\sqrt{2n}/2 \\rfloor \\ge 15$, $2n + 2 \\le 4(k + 1)^2 < 2^k \\le 2^{\\sqrt{2n}/2}$ and $\\sqrt{2n+2} - \\sqrt{2n} < 1/\\sqrt{2n}$ bound the first increment below $\\frac{1}{2}$; $(1 + 1/n)^n < 4$ and $12(\\sqrt{2n} + 1) < n$ bound the second below $\\frac{1}{6}$, so $\\frac{2n}{3}$ stays strictly larger for all $n \\ge 468$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '4. Close $1 \\le n \\le 467$ with Landau’s $11$-prime chain',
          whyMove: 'Choose a short list of primes where each term is strictly less than twice its predecessor so every window $(n, 2n]$ up to $n = 467$ traps at least one term.',
          lines: [
            {
              math: '2 < 3 < 5 < 7 < 13 < 23 < 43 < 83 < 163 < 317 < 631 \\qquad (p_{k+1} < 2p_k \\text{ at every step})',
              reason: 'Each prime is less than twice the previous prime ($3 < 4, 5 < 6, \\dots, 631 < 634$).',
            },
            {
              math: 'n = 1 \\Rightarrow p = 2 \\in (1, 2]; \\qquad 2 \\le n \\le 467,\\; p_k \\le n < p_{k+1} \\implies n < p_{k+1} < 2p_k \\le 2n',
              reason: 'Because $p_{10} = 317 \\le 467 < 631 = p_{11}$, every $n \\in [2, 467]$ captures the next chain prime $p_{k+1} \\in (n, 2n]$, completing the proof.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm813-twothirds',
        label: 'Why $\\frac{2}{3}n$ is the exact gap threshold:',
        prompt: 'Why does Erdős’s cancellation stop at $\\frac{2}{3}n$ instead of extending down to $\\frac{1}{2}n$?',
        answer: 'For $p \\in (\\frac{2}{3}n, n]$, we have $2p \\le 2n < 3p$, so $\\lfloor 2n/p \\rfloor = 2$ and $2\\lfloor n/p \\rfloor = 2$, canceling $2 - 2 = 0$. Below $\\frac{2}{3}n$, on $(\\frac{1}{2}n, \\frac{2}{3}n]$, we instead get $3p \\le 2n < 4p$, giving $\\lfloor 2n/p \\rfloor - 2\\lfloor n/p \\rfloor = 3 - 2 = 1$, so those primes divide $\\binom{2n}{n}$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: why did Step 2 require $n \\ge 3$ to prove $v_p\\!\\binom{2n}{n} = 0$ on $(\\frac{2}{3}n, n]$? Check $n = 2$ with $p = 2$.',
      answer: 'At $n = 2$, the prime $p = 2$ lies in $(\\frac{4}{3}, 2]$, yet $p^2 = 4 \\le 2n = 4$ fails $p^2 > 2n$. Although the $k = 1$ level still cancels ($\\lfloor 4/2 \\rfloor - 2\\lfloor 2/2 \\rfloor = 2 - 2 = 0$), the $k = 2$ level adds $\\lfloor 4/4 \\rfloor - 2\\lfloor 2/4 \\rfloor = 1$, giving $v_2\\!\\binom{4}{2} = v_2(6) = 1$.',
    },
  },
};
