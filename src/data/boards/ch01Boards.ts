import type { ContentId } from '../contentIdentity';
import type { ConceptBoardSpec } from './types';

export const CH01_CONCEPT_BOARDS: Partial<Record<ContentId, ConceptBoardSpec>> = {
  '1/thm-1.2a': {
    intuition: {
      kind: 'basic',
      text: 'Start at $b$ and keep subtracting $a \\ge 1$. Each step drops the remaining gap $b - na$ by at least $1$, so the gaps cannot stay positive forever.',
    },
    statementFlow: {
      label: 'Statement:',
      parts: [
        { type: 'pill', math: 'a \\in \\mathbb{Z}_{>0}', tone: 'blue' },
        { type: 'connector', text: '&' },
        { type: 'pill', math: 'b \\in \\mathbb{Z}_{>0}', tone: 'gold' },
        { type: 'connector', text: 'imply', tone: 'accent' },
        { type: 'pill', math: '\\exists\\, n \\in \\mathbb{Z}_{>0} :\\; na \\ge b', tone: 'green' },
      ],
    },
    visualLab: {
      kind: 'step-ladder',
      heading: 'Watch the gap $b - na$ shrink on $a = 6,\\; b = 25$',
      caption: 'Each step subtracts $a = 6$ from $b = 25$; the positive gaps drop strictly until one more step crosses $0$.',
      arrowLabel: '$-6$',
      nodes: [
        { math: '25', sublabel: 'start ($n = 0$)', tone: 'blue' },
        { math: '19', sublabel: '$n = 1$', tone: 'blue' },
        { math: '13', sublabel: '$n = 2$', tone: 'blue' },
        { math: '7', sublabel: '$n = 3$', tone: 'blue' },
        { math: '1', sublabel: '$n = 4$ (least gap $> 0$)', tone: 'gold' },
        { math: '-5', sublabel: '$n = 5$ ($5 \\cdot 6 = 30 \\ge 25$)', tone: 'green' },
      ],
      footer: 'If $na < b$ held forever, the positive gaps would still have a smallest element $m$ by Well-Ordering, yet subtracting one more $a$ would land on a positive gap $m - a < m$.',
    },
    example: {
      heading: 'Example: test on',
      setupMath: 'a = 9,\\quad b = 50',
      branches: [
        {
          pillMath: 'a = 9 \\in \\mathbb{Z}_{>0}',
          pillTone: 'blue',
          label: 'each step shrinks $50 - 9n$ by $9$',
        },
        {
          pillMath: 'b = 50 \\in \\mathbb{Z}_{>0}',
          pillTone: 'gold',
          label: 'target to reach or exceed',
        },
      ],
      conclusion: {
        connector: 'imply',
        pillMath: '\\exists\\, n \\in \\mathbb{Z}_{>0} :\\; 9n \\ge 50',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'Find the smallest positive integer $n$ such that $9n \\ge 50$:',
        inputPrefix: '$n =$',
        acceptedAnswers: ['6'],
        correctFeedback: 'Correct: $9(5) = 45 < 50$ leaves positive gap $5$, and one more step gives $9(6) = 54 \\ge 50$.',
        wrongFeedback: 'Compare $9 \\cdot 5 = 45$ and $9 \\cdot 6 = 54$ against $50$.',
        revealAnswer: 'Answer: $n = 6$, because $50 - 9(5) = 5 > 0$ is the smallest positive gap and $n = 6$ drops to $50 - 9(6) = -4 \\le 0$.',
      },
    },
    proof: {
      eyebrow: 'Well-Ordering Principle',
      title: 'Proof using WOP',
      tone: 'gold',
      steps: [
        {
          heading: '1. Assume multiples of $a$ never reach $b$, and collect the positive gaps',
          whyMove: 'To trigger Well-Ordering (Def 1.1), we need a nonempty set of positive integers.',
          lines: [
            {
              math: '\\text{Suppose } na < b \\quad (\\forall\\, n \\in \\mathbb{Z}_{>0})',
              reason: 'Proof by contradiction: assume the theorem fails.',
            },
            {
              math: 'S = \\{b - na : n \\in \\mathbb{Z}_{>0}\\} \\subseteq \\mathbb{Z}_{>0}',
              reason: 'Since $na < b$ for every $n \\ge 1$, every gap $b - na$ is a positive integer.',
            },
            {
              math: 'n = 1 \\implies b - a > 0 \\implies b - a \\in S \\implies S \\neq \\varnothing',
              reason: 'The case $n = 1$ puts at least one element into $S$.',
            },
          ],
        },
        {
          heading: '2. Take the least gap and subtract $a$ one more time',
          whyMove: 'If $m = b - n_0 a$ is the smallest gap in $S$, increasing $n_0$ by $1$ must stay inside $S$ (by our assumption) yet land strictly below $m$.',
          lines: [
            {
              math: 'm = b - n_0 a = \\min S \\quad (\\text{for some } n_0 \\in \\mathbb{Z}_{>0})',
              reason: 'Well-Ordering (Def 1.1) guarantees a least element in the nonempty set $S \\subseteq \\mathbb{Z}_{>0}$.',
            },
            {
              math: 'm - a = (b - n_0 a) - a = b - (n_0 + 1)a',
              reason: 'Step from $n_0$ to the next positive integer $n_0 + 1$.',
            },
            {
              math: 'b - (n_0 + 1)a \\in S \\quad \\text{and} \\quad m - a < m \\; (\\bot)',
              reason: 'Our assumption says $(n_0 + 1)a < b$, so $m - a > 0$ lies in $S$; since $a \\ge 1$, $m - a < m$, contradicting $m = \\min S$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-arch-why-wop',
        label: 'Why use WOP?',
        prompt: 'Over $\\mathbb{Z}_{>0}$, since $a \\ge 1$, does $n = b$ already give $ba \\ge b$ in one line? Why learn the Well-Ordering proof?',
        answer: 'Yes, $n = b$ gives $ba \\ge b$ immediately for positive integers. The Well-Ordering proof matters because it uses zero division and shows the exact template we reuse next in the Division Algorithm (Thm 1.3) to prove $\\{a - bx \\ge 0\\}$ has a smallest remainder even when $a < 0$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: why does the Archimedean Property fail if $a = 0$?',
      answer: 'If $a = 0$, then $na = 0 < b$ holds for every $n \\ge 1$. In Step 2, $m - a = m - 0 = m$ is no longer strictly smaller than $m$, so no contradiction arises.',
    },
  },

  '1/def-1.6': {
    intuition: {
      kind: 'basic',
      text: 'Any divisor of a nonzero integer $a$ lies between $-|a|$ and $|a|$ (Thm 1.5(f)). So $a$ and $b$ (not both $0$) have only finitely many common divisors, and since $1$ is always one of them, there is a unique largest positive one.',
    },
    statementFlow: {
      label: 'Definition:',
      subtitle: 'for integers $a, b$ not both $0$',
      parts: [
        { type: 'pill', math: 'd > 0,\\; d \\mid a,\\; d \\mid b', tone: 'blue' },
        { type: 'connector', text: '&' },
        { type: 'pill', math: '\\forall c:\\; (c \\mid a,\\; c \\mid b \\Rightarrow c \\le d)', tone: 'gold' },
        { type: 'connector', text: 'define', tone: 'accent' },
        { type: 'pill', math: 'd = \\gcd(a, b)', tone: 'green' },
      ],
    },
    visualLab: {
      kind: 'property-grid',
      heading: 'Four Instant Facts (Straight from Def 1.6 & Thm 1.5)',
      cards: [
        {
          math: '\\gcd(a, 0) = |a| \\quad (a \\neq 0)',
          label: 'Every nonzero integer divides $0$, so the common divisors of $a$ and $0$ are all divisors of $a$, whose max is $|a|$.',
          tone: 'blue',
        },
        {
          math: '\\gcd(a, b) = \\gcd(|a|, |b|) = \\gcd(b, a)',
          label: 'Flipping signs does not change divisibility (Thm 1.5), and swapping $a$ with $b$ leaves the same common divisors.',
          tone: 'green',
        },
        {
          math: '\\gcd(a, 1) = 1',
          label: 'The only positive divisor of $1$ is $1$ itself (Thm 1.5(b)).',
          tone: 'gold',
        },
        {
          math: 'a \\mid b \\; (a \\neq 0) \\implies \\gcd(a, b) = |a|',
          label: '$|a|$ divides both $a$ and $b$, and every divisor $c$ of $a$ satisfies $c \\le |a|$ (Thm 1.5(f)).',
          tone: 'violet',
        },
      ],
    },
    topComparison: {
      rootLabel: 'Coprimality for Three or More Integers',
      left: {
        id: 'mutually-coprime',
        title: 'Mutually Coprime',
        tone: 'blue',
        body: 'No integer greater than $1$ divides all $k$ integers at the same time. Individual pairs may still share common factors.',
        math: '\\gcd(a_1, a_2, \\dots, a_k) = 1',
      },
      right: {
        id: 'pairwise-coprime',
        title: 'Pairwise Coprime (Stronger)',
        tone: 'violet',
        body: 'Every distinct pair shares no common divisor greater than $1$. Pairwise coprime always implies mutually coprime, never vice versa.',
        math: '\\gcd(a_i, a_j) = 1 \\qquad (\\forall\\, i \\neq j)',
      },
    },
    example: {
      heading: 'See the difference on',
      setupMath: '(6,\\; 10,\\; 15)',
      branches: [
        {
          pillMath: '\\gcd(6, 10, 15) = 1',
          pillTone: 'blue',
          label: 'mutually coprime (no integer $> 1$ divides all three)',
        },
        {
          pillMath: '\\gcd(6,10)=2,\\; \\gcd(10,15)=5,\\; \\gcd(6,15)=3',
          pillTone: 'red',
          label: 'not pairwise coprime ($6, 10, 15$ each divide $30$, yet $6 \\cdot 10 \\cdot 15 = 900 \\nmid 30$)',
        },
      ],
      interactiveCheck: {
        promptText: 'Check the sign and zero rule: what is $\\gcd(-18, 0)$?',
        inputPrefix: '$\\gcd(-18, 0) =$',
        acceptedAnswers: ['18', '+18'],
        correctFeedback: 'Correct: every nonzero integer divides $0$, so the largest positive divisor of $-18$ is $|-18| = 18$.',
        wrongFeedback: 'Remember that $\\gcd$ is always positive and $\\gcd(a, 0) = |a|$.',
        revealAnswer: 'Answer: $18$, since $\\gcd(-18, 0) = |-18| = 18 > 0$.',
      },
    },
    thinkPrompt: {
      question: 'Think: why is $\\gcd(0, 0)$ excluded from Definition 1.6?',
      answer: 'Every nonzero integer $c$ divides $0$ (because $0 = c \\cdot 0$). Thus the set of common divisors of $0$ and $0$ has no upper bound and no largest element.',
    },
  },

  '1/thm-1.7': {
    intuition: {
      kind: 'basic',
      text: 'By the Well-Ordering Principle, the set of positive combinations $au + bv$ has a least element $d$. Because subtracting two combinations of $a$ and $b$ always gives another combination, the remainder $r = a - qd$ ($0 \\le r < d$) from dividing $a$ by $d$ (just repeated subtraction of $d$ from $a$) is also a combination. Any nonzero remainder $0 < r < d$ would contradict $d$ being the Well-Ordering minimum, so $r = 0$, forcing $d \\mid a$ (and similarly $d \\mid b$).',
    },
    statementFlow: {
      label: 'Statement:',
      subtitle: 'for integers $a, b$ not both $0$; here $d\\mathbb{Z} = \\{kd : k \\in \\mathbb{Z}\\}$',
      rows: [
        {
          badge: '(a)–(b)',
          title: 'Bézout Minimum',
          highlight: true,
          parts: [
            { type: 'pill', math: 'd = \\gcd(a, b)', tone: 'blue' },
            { type: 'connector', text: '=' },
            { type: 'pill', math: '\\min\\{au + bv > 0 : u, v \\in \\mathbb{Z}\\} = ax + by', tone: 'green' },
          ],
        },
        {
          badge: '(c)',
          title: 'All Combinations',
          parts: [
            { type: 'pill', math: '\\{au + bv : u, v \\in \\mathbb{Z}\\}', tone: 'blue' },
            { type: 'connector', text: '=' },
            { type: 'pill', math: 'd\\mathbb{Z}', tone: 'gold' },
          ],
        },
      ],
    },
    example: {
      heading: 'Example: consider',
      setupMath: 'S = \\{6u + 10v > 0 : u, v \\in \\mathbb{Z}\\}',
      branches: [
        {
          pillMath: 'S \\subseteq \\mathbb{Z}_{>0}',
          pillTone: 'blue',
          label: 'by definition ($u, v \\in \\mathbb{Z}$ and $6u + 10v > 0$)',
        },
        {
          pillMath: 'S \\neq \\varnothing',
          pillTone: 'gold',
          label: 'obvious ($u = 1, v = 0 \\implies 6 \\in S$)',
        },
      ],
      conclusion: {
        connector: 'imply',
        pillMath: '\\exists\\, \\min S \\quad (\\text{by WOP})',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'Hint: $6u + 10v = 2(3u + 5v)$ is always even. Try to find $\\min S$ (and a pair $(u, v)$ hitting it):',
        inputPrefix: '$\\min S =$',
        acceptedAnswers: ['2'],
        correctFeedback: 'Spot on: every element of $S$ is a positive multiple of $2$, and $u = 2, v = -1$ gives $6(2) + 10(-1) = 2 = \\gcd(6, 10)$.',
        wrongFeedback: 'Since $6u + 10v = 2(3u + 5v) > 0$, every element of $S$ is at least $2$. Can you hit $2$?',
        revealAnswer: 'Answer: $\\min S = 2 = \\gcd(6, 10)$, because $6u + 10v = 2(3u + 5v) \\ge 2$ for every element of $S$, and $6(2) + 10(-1) = 2$ (or $6(-3) + 10(2) = 2$) attains $2$.',
      },
    },
    proof: {
      eyebrow: 'Well-Ordering Principle',
      title: 'Proof of Bézout’s Identity',
      tone: 'gold',
      steps: [
        {
          heading: '1. Pick the smallest positive linear combination $d = \\min S$',
          whyMove: 'Choose $u = a, v = b$ to prove $S \\neq \\varnothing$ at once without splitting signs of $a$ and $b$.',
          lines: [
            {
              math: 'S = \\{au + bv : u, v \\in \\mathbb{Z},\\; au + bv > 0\\} \\subseteq \\mathbb{Z}_{>0}',
              reason: 'Collect all positive integer linear combinations of $a$ and $b$.',
            },
            {
              math: 'u = a,\\; v = b \\implies a^2 + b^2 > 0 \\implies a^2 + b^2 \\in S \\implies S \\neq \\varnothing',
              reason: 'Since $a, b$ are not both $0$, $a^2 + b^2$ is strictly positive regardless of signs.',
            },
            {
              math: 'd = \\min S = ax + by > 0 \\quad (\\text{for some } x, y \\in \\mathbb{Z})',
              reason: 'Well-Ordering (Def 1.1) guarantees a least element $d \\in S$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Divide $a$ by $d$ to prove $d \\mid a$ (and identically $d \\mid b$)',
          whyMove: 'Show the remainder $r = a - qd$ is also a combination of $a$ and $b$; any $0 < r < d$ then breaks $d = \\min S$.',
          lines: [
            {
              math: 'a = qd + r \\qquad (0 \\le r < d)',
              reason: 'Divide $a$ by $d > 0$ using the Division Algorithm (Thm 1.3).',
            },
            {
              math: 'r = a - q(ax + by) = a(1 - qx) + b(-qy)',
              reason: 'Substitute $d = ax + by$; both $1 - qx$ and $-qy$ are integers.',
              highlight: true,
            },
            {
              math: '0 < r < d \\implies r \\in S \\text{ with } r < d \\; (\\bot)',
              reason: 'Contradicts $d = \\min S$ from Well-Ordering.',
            },
            {
              math: 'r = 0 \\implies d \\mid a \\qquad (\\text{similarly } d \\mid b)',
              reason: 'The only remaining possibility in $0 \\le r < d$ is $r = 0$.',
            },
          ],
        },
        {
          heading: '3. Prove $d = \\gcd(a, b)$ and $\\{au + bv\\} = d\\mathbb{Z}$',
          lines: [
            {
              math: 'c \\mid a,\\; c \\mid b \\implies c \\mid \\underbrace{(ax + by)}_{\\text{LHS}} \\implies c \\mid \\underbrace{d}_{\\text{RHS}}',
              reason: 'Every common divisor $c$ of $a$ and $b$ divides $ax + by$ by Thm 1.5(g).',
            },
            {
              math: 'c \\mid d \\; (d > 0) \\implies c \\le |c| \\le d \\implies d = \\gcd(a, b)',
              reason: 'Size bound Thm 1.5(f) matches Def 1.6, proving $d$ is the greatest common divisor.',
              highlight: true,
            },
            {
              math: 'd \\mid a, b \\implies d \\mid (au + bv); \\qquad kd = a(kx) + b(ky)',
              reason: 'Every combination is a multiple of $d$, and scaling $ax + by = d$ by $k$ hits every multiple $kd$, so $\\{au + bv\\} = d\\mathbb{Z}$.',
            },
          ],
        },
      ],
    },
    thinkPrompt: {
      question: 'Think: if $6x + 10y = 8$ has an integer solution $(3, -1)$, does that mean $\\gcd(6, 10) = 8$?',
      answer: 'No. Exhibiting $ax + by = k$ only forces $\\gcd(a, b) \\mid k$ (since any common divisor of $a$ and $b$ divides $\\text{LHS} = ax + by$, hence divides $\\text{RHS} = k$; here $2 \\mid 8$). The only positive value $k$ that forces $\\gcd(a, b) = k$ directly is $k = 1$, because $\\gcd(a, b) \\mid 1$ forces $\\gcd(a, b) = 1$.',
    },
  },

  '1/thm-1.8': {
    intuition: {
      kind: 'key-tip',
      text: 'Once $\\gcd(a, b) = 1$, Bézout gives integers $x, y$ with $ax + by = 1$. Multiply both sides by $c$ to get $a(cx) + (bc)y = c$: if $a \\mid bc$, then $a$ divides $a(cx)$ and $a$ divides $(bc)y$, so $a \\mid \\text{LHS} \\implies a \\mid \\text{RHS} = c$.',
    },
    statementFlow: {
      label: 'Statement:',
      subtitle: 'for integers $a, b, c$ (nonzero divisors)',
      rows: [
        {
          badge: '(a)',
          title: 'Coprimality',
          parts: [
            { type: 'pill', math: '\\gcd(a, b) = 1', tone: 'blue' },
            { type: 'connector', text: '⇔', tone: 'accent' },
            { type: 'pill', math: '\\exists\\, x, y \\in \\mathbb{Z}:\\; ax + by = 1', tone: 'green' },
          ],
        },
        {
          badge: '(b)',
          title: 'Normalization',
          parts: [
            { type: 'pill', math: 'd = \\gcd(a, b)', tone: 'blue' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: '\\gcd\\!\\left(\\frac{a}{d},\\; \\frac{b}{d}\\right) = 1', tone: 'green' },
          ],
        },
        {
          badge: '(c)',
          title: 'Product Divisibility',
          parts: [
            { type: 'pill', math: 'a \\mid c', tone: 'blue' },
            { type: 'connector', text: '&' },
            { type: 'pill', math: 'b \\mid c', tone: 'blue' },
            { type: 'connector', text: '&' },
            { type: 'pill', math: '\\gcd(a, b) = 1', tone: 'gold' },
            { type: 'connector', text: 'imply', tone: 'accent' },
            { type: 'pill', math: 'ab \\mid c', tone: 'green' },
          ],
        },
        {
          badge: '(d)',
          title: 'Euclid’s Lemma',
          highlight: true,
          parts: [
            { type: 'pill', math: 'a \\mid bc', tone: 'blue' },
            { type: 'connector', text: '&' },
            { type: 'pill', math: '\\gcd(a, b) = 1', tone: 'gold' },
            { type: 'connector', text: 'imply', tone: 'accent' },
            { type: 'pill', math: 'a \\mid c', tone: 'green' },
          ],
        },
        {
          badge: '(e)',
          title: 'Order-Free GCD',
          parts: [
            { type: 'pill', math: 'd = \\gcd(a, b)', tone: 'blue' },
            { type: 'connector', text: '⇔', tone: 'accent' },
            { type: 'pill', math: 'd > 0,\\; d \\mid a,\\; d \\mid b', tone: 'gold' },
            { type: 'connector', text: '&' },
            { type: 'pill', math: '\\forall g:\\; (g \\mid a,\\; g \\mid b \\Rightarrow g \\mid d)', tone: 'green' },
          ],
        },
      ],
    },
    example: {
      heading: 'Example: reduce',
      setupMath: '6 \\mid 15k \\iff 15k = 6m \\iff 5k = 2m \\iff 2 \\mid 5k',
      branches: [
        {
          pillMath: '2 \\mid 5k',
          pillTone: 'blue',
          label: 'after dividing $15k = 6m$ by $\\gcd(6, 15) = 3$',
        },
        {
          pillMath: '\\gcd(2, 5) = 1',
          pillTone: 'gold',
          label: 'obvious ($2(-2) + 5(1) = 1$)',
        },
      ],
      conclusion: {
        connector: 'imply',
        pillMath: '2 \\mid k \\quad (\\text{by Euclid’s Lemma})',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'Now try $12 \\mid 20k$: divide out $\\gcd(12, 20) = 4$ and apply Euclid’s Lemma. What is the largest positive integer guaranteed to divide $k$?',
        inputPrefix: 'divisor $=$',
        acceptedAnswers: ['3'],
        correctFeedback: 'Correct: $12 \\mid 20k \\iff 3 \\mid 5k$, and since $\\gcd(3, 5) = 1$, Euclid’s Lemma forces $3 \\mid k$ (and $k = 3$ already works since $12 \\mid 60$).',
        wrongFeedback: 'Write $20k = 12m$ and divide both sides by $\\gcd(12, 20) = 4$ to get $5k = 3m$, i.e. $3 \\mid 5k$.',
        revealAnswer: 'Answer: $3$. Rewriting $12 \\mid 20k$ as $20k = 12m$ and dividing by $4$ gives $5k = 3m$, so $3 \\mid 5k$. Since $\\gcd(3, 5) = 1$, Euclid’s Lemma forces $3 \\mid k$, and $k = 3$ shows no larger divisor is forced.',
      },
    },
    proof: {
      eyebrow: 'From Bézout’s Identity',
      title: 'Proof of Parts (a) through (e)',
      tone: 'blue',
      steps: [
        {
          heading: '1. Coprimality criterion (a) and normalization (b)',
          lines: [
            {
              math: '\\gcd(a, b) = 1 \\implies \\exists\\, x, y \\in \\mathbb{Z}:\\; ax + by = 1',
              reason: 'Forward direction of (a) is immediate from Bézout (Thm 1.7).',
            },
            {
              math: 'ax + by = 1,\\; g \\mid a,\\; g \\mid b \\implies g \\mid \\text{LHS} \\implies g \\mid 1 \\implies g = 1',
              reason: 'Converse of (a): any positive common divisor $g$ divides $1$ (Thm 1.5(g, b)), so $\\gcd(a, b) = 1$.',
              highlight: true,
            },
            {
              math: 'ax + by = d \\xrightarrow{\\div d} \\left(\\frac{a}{d}\\right)x + \\left(\\frac{b}{d}\\right)y = 1 \\implies \\gcd\\!\\left(\\frac{a}{d},\\; \\frac{b}{d}\\right) = 1',
              reason: 'For (b), $a/d, b/d \\in \\mathbb{Z}$ since $d \\mid a, b$; applying part (a) finishes.',
            },
          ],
        },
        {
          heading: '2. Euclid’s Lemma (d)',
          whyMove: 'To get $c$ by itself on the right-hand side, multiply the coprime Bézout equation $ax + by = 1$ by $c$.',
          lines: [
            {
              math: '\\gcd(a, b) = 1 \\implies ax + by = 1 \\xrightarrow{\\times c} a(cx) + (bc)y = c',
              reason: 'Apply part (a), then scale both sides by $c$.',
            },
            {
              math: 'a \\mid a(cx) \\quad \\text{and} \\quad a \\mid bc \\implies a \\mid (bc)y',
              reason: 'Both terms on the left are multiples of $a$.',
            },
            {
              math: 'a \\mid \\underbrace{\\bigl(a(cx) + (bc)y\\bigr)}_{\\text{LHS}} \\implies a \\mid \\underbrace{c}_{\\text{RHS}}',
              reason: 'By linearity (Thm 1.5(g)), $a$ divides the sum, which equals $c$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Product divisibility (c) and order-free criterion (e)',
          lines: [
            {
              math: 'a \\mid c \\implies c = ar \\; (r \\in \\mathbb{Z}); \\qquad b \\mid c \\implies b \\mid ar',
              reason: 'For (c), rewrite $a \\mid c$ as an integer product and substitute into $b \\mid c$.',
            },
            {
              math: 'b \\mid ar,\\; \\gcd(a, b) = 1 \\xrightarrow{\\text{(d)}} b \\mid r \\implies r = bs \\implies c = (ab)s \\implies ab \\mid c',
              reason: 'Euclid’s Lemma (d) drops $a$ and forces $b \\mid r$.',
              highlight: true,
            },
            {
              math: 'd = \\gcd(a, b) = ax + by:\\; g \\mid a, b \\implies g \\mid \\text{LHS} \\implies g \\mid d',
              reason: 'Forward direction of (e) via Bézout (Thm 1.7) and Thm 1.5(g).',
            },
            {
              math: 'd > 0,\\; (g \\mid a, b \\Rightarrow g \\mid d) \\implies g \\le |g| \\le d \\implies d = \\gcd(a, b)',
              reason: 'Converse of (e): Thm 1.5(f) turns $g \\mid d$ into $g \\le d$, matching Def 1.6.',
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-coprime-bezout',
        label: 'Check on Step 1:',
        prompt: 'Why does $ax + by = 1$ immediately force $\\gcd(a, b) = 1$, whereas $ax + by = 2$ does not force $\\gcd(a, b) = 2$?',
        answer: 'Every positive common divisor $g$ of $a$ and $b$ divides $ax + by$. When the right-hand side is $1$, $g \\mid 1$ forces $g = 1$. When the right-hand side is $2$, $g \\mid 2$ still allows $g = 1$ (for instance, $3(2) + 5(-1) = 1$ doubles to $3(4) + 5(-2) = 2$, even though $\\gcd(3, 5) = 1$).',
      },
      {
        id: 'q2-part-c-failure',
        label: 'Check on Step 3:',
        prompt: 'In part (c), where did the proof actually use $\\gcd(a, b) = 1$, and what fails on $a = 4, b = 6, c = 12$?',
        answer: 'We used $\\gcd(a, b) = 1$ when Euclid’s Lemma upgraded $b \\mid ar$ to $b \\mid r$. On $a = 4, b = 6, c = 12$, we have $4 \\mid 12$ ($r = 3$) and $6 \\mid 12$, yet $6 \\nmid 3$ and $24 \\nmid 12$ because $4$ and $6$ share the factor $2$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: why does canceling $b$ from $a \\mid bc$ fail when $\\gcd(a, b) > 1$?',
      answer: 'For example, $6 \\mid 4 \\cdot 3 = 12$ holds, yet $6 \\nmid 4$ and $6 \\nmid 3$. When $\\gcd(a, b) > 1$, the factors of $a$ can split across $b$ and $c$ ($2$ divides $4$ and $3$ divides $3$).',
    },
  },

  '1/lem-1.9': {
    intuition: {
      kind: 'basic',
      text: 'Rewrite $a = qb + r$ as $r = a - qb$. Any integer $c$ dividing $(a, b)$ also divides $a - qb = r$, and any $c$ dividing $(b, r)$ also divides $qb + r = a$. Thus $(a, b)$ and $(b, r)$ have the exact same common divisors.',
    },
    statementFlow: {
      label: 'Statement:',
      subtitle: 'for integers $a, b$ not both $0$',
      rows: [
        {
          badge: '(a)',
          title: 'Remainder Form',
          highlight: true,
          parts: [
            { type: 'pill', math: 'a = qb + r \\quad (q, r \\in \\mathbb{Z})', tone: 'blue' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: '\\gcd(a, b) = \\gcd(b, r)', tone: 'green' },
          ],
        },
        {
          badge: '(b)',
          title: 'Any-Multiple Shift',
          parts: [
            { type: 'pill', math: 'k \\in \\mathbb{Z}', tone: 'gold' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: '\\gcd(a, b) = \\gcd(a - kb,\\; b)', tone: 'green' },
          ],
        },
      ],
    },
    example: {
      heading: 'Example: eliminate $n$ in',
      setupMath: '\\gcd(6n + 5,\\; 2n + 1)',
      branches: [
        {
          pillMath: '6n + 5 = 3(2n + 1) + 2',
          pillTone: 'blue',
          label: 'subtract $3(2n + 1)$ via part (a) with $q = 3, r = 2$',
        },
        {
          pillMath: '\\gcd(2n + 1,\\; 2) = 1',
          pillTone: 'gold',
          label: 'since $2n + 1$ is odd, its only positive common divisor with $2$ is $1$',
        },
      ],
      conclusion: {
        connector: 'imply',
        pillMath: '\\gcd(6n + 5,\\; 2n + 1) = 1 \\quad (\\forall\\, n \\in \\mathbb{Z})',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'Now try $\\gcd(12n + 7,\\; 3n + 1)$: subtract $4(3n + 1)$ from $12n + 7$ to eliminate $n$. This reduces to $\\gcd(3n + 1,\\; r)$ for what constant remainder $r$?',
        inputPrefix: '$r =$',
        acceptedAnswers: ['3'],
        correctFeedback: 'Correct: $(12n + 7) - 4(3n + 1) = 3$, so $\\gcd(12n + 7, 3n + 1) = \\gcd(3n + 1, 3)$. Because $3 \\nmid (3n + 1)$ and the only positive divisors of $3$ are $1$ and $3$, the $\\gcd$ is $1$ for every $n \\in \\mathbb{Z}$.',
        wrongFeedback: 'Compute $(12n + 7) - 4(3n + 1)$: the $12n$ terms cancel and leave $7 - 4$.',
        revealAnswer: 'Answer: $r = 3$. Subtracting $4(3n + 1) = 12n + 4$ from $12n + 7$ leaves $r = 3$, giving $\\gcd(3n + 1, 3) = 1$ since $3$ does not divide $3n + 1$.',
      },
    },
    proof: {
      eyebrow: 'Equal Sets of Common Divisors',
      title: 'Formal Proof of Reduction Invariance',
      tone: 'green',
      steps: [
        {
          heading: '1. Every common divisor of $a$ and $b$ also divides $b$ and $r$',
          lines: [
            {
              math: 'a = qb + r \\implies r = 1 \\cdot a + (-q) \\cdot b',
              reason: 'Write $r$ as an integer linear combination of $a$ and $b$.',
            },
            {
              math: 'c \\mid a \\;\\land\\; c \\mid b \\implies c \\mid (a - qb) = r \\implies c \\mid b \\;\\land\\; c \\mid r',
              reason: 'Apply linearity (Thm 1.5(g)).',
            },
          ],
        },
        {
          heading: '2. Every common divisor of $b$ and $r$ also divides $a$ and $b$',
          lines: [
            {
              math: 'c \\mid b \\;\\land\\; c \\mid r \\implies c \\mid (qb + r) = a \\implies c \\mid a \\;\\land\\; c \\mid b',
              reason: 'Apply linearity (Thm 1.5(g)) in the reverse direction.',
            },
          ],
        },
        {
          heading: '3. Equal divisor sets force equal greatest elements',
          lines: [
            {
              math: 'b = r = 0 \\implies a = qb + r = 0 \\; (\\bot)',
              reason: 'So $b$ and $r$ are not both $0$, meaning $\\gcd(b, r)$ is well-defined (Def 1.6).',
            },
            {
              math: '\\{c : c \\mid a,\\; c \\mid b\\} = \\{c : c \\mid b,\\; c \\mid r\\} \\implies \\gcd(a, b) = \\gcd(b, r)',
              reason: 'Steps 1 and 2 show both pairs have the exact same common divisors, hence the same maximum.',
              highlight: true,
            },
            {
              math: 'q = k,\\; r = a - kb \\implies \\gcd(a, b) = \\gcd(b,\\; a - kb) = \\gcd(a - kb,\\; b)',
              reason: 'Setting $q = k$ and $r = a - kb$ gives part (b) by symmetry (Def 1.6).',
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-nonzero-br',
        label: 'Edge-case check:',
        prompt: 'Why did Step 3 check that $b$ and $r$ are not both $0$ before writing $\\gcd(b, r)$?',
        answer: 'Def 1.6 only defines $\\gcd(b, r)$ when $b$ and $r$ are not both $0$. If $b = 0$ and $r = 0$, then $a = qb + r = 0$, contradicting the hypothesis that $a$ and $b$ are not both $0$.',
      },
      {
        id: 'q2-arbitrary-k',
        label: 'Why any $k \\in \\mathbb{Z}$ works:',
        prompt: 'Notice that the proof never used $0 \\le r < |b|$. Why is that freedom so useful?',
        answer: 'Because $q$ does not have to be a Division Algorithm quotient, we can pick $q = k$ to be any integer (or even a polynomial in $n$) so $r = a - kb$ cancels a high-degree term in one step.',
      },
    ],
    thinkPrompt: {
      question: 'Think: why can you not freely replace $\\gcd(a, b)$ with $\\gcd(2a - b, b)$?',
      answer: 'Multiplying $a$ by $2$ before subtracting can introduce a shared factor with $b$ that $a$ never had. For example, $\\gcd(3, 4) = 1$, whereas $\\gcd(2 \\cdot 3 - 4, 4) = \\gcd(2, 4) = 2$: the factor $2$ came from the multiplier $2$, not from $a = 3$.',
    },
  },

  '1/thm-1.11': {
    intuition: {
      kind: 'basic',
      text: 'For positive integers $a$ and $b$, $\\operatorname{lcm}(a, b)$ is the smallest positive integer divisible by both $a$ and $b$. Scaling both numbers by $k$ scales every common divisor by $|k|$; meanwhile, the product $ab$ counts their shared factor $d = \\gcd(a, b)$ twice, whereas $\\operatorname{lcm}(a, b)$ counts $d$ only once.',
    },
    statementFlow: {
      label: 'Statement:',
      rows: [
        {
          badge: '(a)',
          title: 'Scaling Law',
          parts: [
            { type: 'pill', math: 'a, b \\in \\mathbb{Z} \\text{ not both } 0', tone: 'blue' },
            { type: 'connector', text: '&' },
            { type: 'pill', math: 'k \\in \\mathbb{Z},\\; k \\neq 0', tone: 'gold' },
            { type: 'connector', text: 'imply', tone: 'accent' },
            { type: 'pill', math: '\\gcd(ka, kb) = |k|\\gcd(a, b)', tone: 'green' },
          ],
        },
        {
          badge: '(b)',
          title: 'LCM–GCD Identity',
          highlight: true,
          parts: [
            { type: 'pill', math: 'a, b \\in \\mathbb{Z}_{>0}', tone: 'blue' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: '\\gcd(a, b) \\cdot \\operatorname{lcm}(a, b) = ab', tone: 'green' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'factor-overlap',
      heading: 'See it directly on $a = 12,\\; b = 18$ (without using any formula)',
      caption: 'List actual positive multiples of $12$ and $18$ until they first collide, then see where the shared factor $6$ goes.',
      rows: [
        {
          label: 'Multiples of $12$:',
          items: [
            { math: '12' },
            { math: '24' },
            { math: '36', tone: 'green', highlight: true },
            { math: '48' },
            { math: '60' },
            { math: '72', tone: 'blue', highlight: true },
            { math: '\\dots' },
          ],
        },
        {
          label: 'Multiples of $18$:',
          items: [
            { math: '18' },
            { math: '36', tone: 'green', highlight: true },
            { math: '54' },
            { math: '72', tone: 'blue', highlight: true },
            { math: '\\dots' },
          ],
          note: 'First collision is $\\operatorname{lcm}(12, 18) = 36$.',
        },
        {
          label: 'Pull out $d = 6$:',
          items: [
            { math: '12 = 6 \\cdot 2', tone: 'gold', highlight: true },
            { math: '18 = 6 \\cdot 3', tone: 'gold', highlight: true },
            { math: '\\gcd(2, 3) = 1', tone: 'blue' },
          ],
          note: 'Part (a) gives $\\gcd(6 \\cdot 2, 6 \\cdot 3) = 6\\gcd(2, 3) = 6$.',
        },
      ],
      takeawayMath: '12 \\cdot 18 = (6 \\cdot 2)(6 \\cdot 3) = \\underbrace{6}_{\\gcd} \\cdot \\underbrace{(6 \\cdot 2 \\cdot 3)}_{\\operatorname{lcm} = 36} = 6 \\cdot 36 = 216',
      takeawayNote: 'The product $12 \\cdot 18$ contains the shared factor $6$ twice; dividing out one copy of $6$ leaves $6 \\cdot 2 \\cdot 3 = 36$, the exact first match above.',
    },
    example: {
      heading: 'Try applying both parts:',
      setupMath: 'a = 18,\\qquad \\gcd(a, b) = 6,\\qquad \\operatorname{lcm}(a, b) = 90',
      interactiveCheck: {
        promptText: 'Recover the missing positive integer $b$ from part (b), then verify independently that $\\gcd(18, b) = 6$:',
        inputPrefix: '$b =$',
        acceptedAnswers: ['30'],
        correctFeedback: 'Correct: $18b = 6 \\cdot 90 = 540 \\implies b = 30$. Direct check via part (a): $\\gcd(18, 30) = 6\\gcd(3, 5) = 6$, and the multiples of $18$ and $30$ first meet at $90$.',
        wrongFeedback: 'Plug into $\\gcd(a, b) \\cdot \\operatorname{lcm}(a, b) = ab$: $6 \\cdot 90 = 18b$.',
        revealAnswer: 'Answer: $b = 30$, since $18b = 6 \\cdot 90 = 540 \\implies b = 30$ (and checking confirms $\\gcd(18, 30) = 6$, $\\operatorname{lcm}(18, 30) = 90$).',
      },
    },
    proof: {
      eyebrow: 'Bézout & Euclid’s Lemma',
      title: 'Proof of Scaling Law and LCM–GCD Identity',
      tone: 'blue',
      steps: [
        {
          heading: '1. Part (a): Scaling Law via Def 1.6 and Bézout (Thm 1.7)',
          whyMove: 'Handle the sign of $k$ first using sign invariance (Def 1.6) so we only work with the positive multiplier $|k| > 0$.',
          lines: [
            {
              math: '\\gcd(ka, kb) = \\gcd(|k|a,\\; |k|b)',
              reason: 'If $k < 0$, negating both numbers leaves their common divisors unchanged (Def 1.6).',
            },
            {
              math: '(|k|a)x + (|k|b)y = |k|(ax + by)',
              reason: 'Factor $|k| > 0$ out of every integer linear combination.',
            },
            {
              math: '|k|(ax + by) > 0 \\iff ax + by > 0',
              reason: 'Because $|k| > 0$, multiplying by $|k|$ preserves positivity.',
            },
            {
              math: '\\gcd(|k|a,\\; |k|b) = \\min\\{|k|(ax + by) > 0\\} = |k|\\cdot\\min\\{ax + by > 0\\} = |k|\\gcd(a, b)',
              reason: 'By Bézout (Thm 1.7(b)), scaling every positive value by $|k|$ scales the least value by $|k|$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Part (b), first half: Build the candidate multiple $m = ab/d = duv$',
          whyMove: 'Factor out $d = \\gcd(a, b)$ so the remaining quotients $u, v$ are coprime by Thm 1.8(b).',
          lines: [
            {
              math: 'd = \\gcd(a, b) > 0, \\qquad a = du,\\; b = dv \\quad (\\gcd(u, v) = 1)',
              reason: 'Thm 1.8(b) guarantees $u = a/d$ and $v = b/d$ are coprime positive integers.',
            },
            {
              math: 'm := \\frac{ab}{d} = duv = (du)v = av = (dv)u = bu',
              reason: 'Since $m = av$ and $m = bu$, $m$ is a positive common multiple of both $a$ and $b$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Part (b), second half: Show $m$ divides every positive common multiple $M$',
          whyMove: 'To prove $m$ is the least common multiple, take any positive common multiple $M$ and prove $m \\mid M$, which forces $m \\le M$.',
          lines: [
            {
              math: 'M = ar = bs \\qquad (r, s \\in \\mathbb{Z}_{>0})',
              reason: 'Rewrite $a \\mid M$ and $b \\mid M$ as integer products.',
            },
            {
              math: 'dur = dvs \\xrightarrow{\\div d} ur = vs',
              reason: 'Substitute $a = du, b = dv$ and divide both sides by $d > 0$.',
            },
            {
              math: 'v \\mid vs = ur \\;\\land\\; \\gcd(u, v) = 1 \\implies v \\mid r',
              reason: 'Apply Euclid’s Lemma (Thm 1.8(d)) to drop the coprime factor $u$.',
            },
            {
              math: 'r = vt \\implies M = ar = a(vt) = (av)t = mt \\implies m \\mid M',
              reason: 'Write $r = vt$ ($t \\in \\mathbb{Z}$) to expose $m = av$ as a divisor of $M$.',
            },
            {
              math: 'm \\mid M \\;(M > 0) \\implies m \\le M \\implies \\operatorname{lcm}(a, b) = m = \\frac{ab}{d}',
              reason: 'Thm 1.5(f) proves $m$ is the smallest positive common multiple, so $d \\cdot \\operatorname{lcm}(a, b) = ab$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-abs-k',
        label: 'Sign & zero check:',
        prompt: 'Why does the Scaling Law write $|k|$ instead of $k$, and why is $k = 0$ excluded?',
        answer: 'By Def 1.6, a greatest common divisor is always positive: if $k < 0$, $k\\gcd(a, b)$ would be negative, whereas $|k|\\gcd(a, b) > 0$. If $k = 0$, the left side becomes $\\gcd(0, 0)$, which is undefined under Def 1.6.',
      },
      {
        id: 'q2-lcm-divides-all',
        label: 'Bonus from Step 3:',
        prompt: 'Did Step 3 only prove $\\operatorname{lcm}(a, b) \\le M$ for every positive common multiple $M$, or something stronger?',
        answer: 'Something stronger: Step 3 proved $m \\mid M$ for every common multiple $M$ of $a$ and $b$ (not just $m \\le M$). In other words, $\\operatorname{lcm}(a, b)$ divides every common multiple of $a$ and $b$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: does $\\gcd(a, b, c) \\cdot \\operatorname{lcm}(a, b, c) = abc$ hold for three numbers?',
      answer: 'No. For $(2, 2, 2)$, we have $\\gcd(2, 2, 2) = 2$ and $\\operatorname{lcm}(2, 2, 2) = 2$, so their product is $2 \\cdot 2 = 4 \\neq 8 = 2 \\cdot 2 \\cdot 2$. Unlike two numbers, a shared factor can appear in all three (or two of the three) numbers.',
    },
  },

  '1/lem-1.16': {
    intuition: {
      kind: 'key-tip',
      text: 'When $\\gcd(x, y) = 1$, no divisor greater than $1$ of $y$ can share a factor with $x$. Euclid’s Lemma then lets you drop $x$ straight out of $\\gcd(xz, y)$, leaving $\\gcd(z, y)$.',
    },
    statementFlow: {
      label: 'Statement:',
      subtitle: 'assuming the two arguments of each $\\gcd$ are not both $0$',
      rows: [
        {
          badge: '(a)',
          title: 'Products & Powers',
          parts: [
            { type: 'pill', math: '\\gcd(a, c) = \\gcd(b, c) = 1', tone: 'blue' },
            { type: 'connector', text: 'imply', tone: 'accent' },
            { type: 'pill', math: '\\gcd(ab, c) = 1', tone: 'green' },
            { type: 'connector', text: ';' },
            { type: 'pill', math: '\\gcd(a, b) = 1 \\Rightarrow \\gcd(a^m, b^n) = 1', tone: 'green' },
          ],
        },
        {
          badge: '(b)',
          title: 'Multiplicativity',
          parts: [
            { type: 'pill', math: '\\gcd(b, c) = 1', tone: 'gold' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: '\\gcd(a, bc) = \\gcd(a, b)\\cdot\\gcd(a, c)', tone: 'green' },
          ],
        },
        {
          badge: '(c)',
          title: 'Classical Forms',
          parts: [
            { type: 'pill', math: '\\gcd(a, b) = 1', tone: 'blue' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: '\\gcd(a + b, ab) = 1', tone: 'green' },
            { type: 'connector', text: ',' },
            { type: 'pill', math: '\\gcd(a + b, a - b) \\in \\{1, 2\\}', tone: 'green' },
            { type: 'connector', text: ',' },
            { type: 'pill', math: '\\gcd(a + b, a^2 - ab + b^2) \\in \\{1, 3\\}', tone: 'green' },
          ],
        },
        {
          badge: '(d)',
          title: 'Factor Elimination',
          highlight: true,
          parts: [
            { type: 'pill', math: '\\gcd(x, y) = 1', tone: 'gold' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: '\\gcd(xz, y) = \\gcd(z, y)', tone: 'green' },
          ],
        },
      ],
    },
    example: {
      heading: 'Example: erase a coprime factor in',
      setupMath: '\\gcd(27 \\cdot 35,\\; 14)',
      branches: [
        {
          pillMath: '\\gcd(27, 14) = 1',
          pillTone: 'blue',
          label: 'divisors of $14$ are $1, 2, 7, 14$; none except $1$ divides $27$',
        },
        {
          pillMath: '\\gcd(27 \\cdot 35,\\; 14) = \\gcd(35, 14)',
          pillTone: 'gold',
          label: 'apply part (d) to drop $27$ immediately',
        },
      ],
      conclusion: {
        connector: 'give',
        pillMath: '\\gcd(35, 14) = \\gcd(7, 14) = 7',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'Now evaluate $\\gcd(25 \\cdot 28,\\; 42)$ by first dropping the factor $25$ (which is coprime to $42$):',
        inputPrefix: '$\\gcd(25 \\cdot 28, 42) =$',
        acceptedAnswers: ['14'],
        correctFeedback: 'Correct: $\\gcd(25, 42) = 1$ lets part (d) erase $25$, leaving $\\gcd(28, 42) = \\gcd(28, 14) = 14$.',
        wrongFeedback: 'Since $\\gcd(25, 42) = 1$, drop $25$ and compute $\\gcd(28, 42)$.',
        revealAnswer: 'Answer: $14$. Because $\\gcd(25, 42) = 1$, part (d) gives $\\gcd(25 \\cdot 28, 42) = \\gcd(28, 42) = 14$.',
      },
    },
    proof: {
      eyebrow: 'Bézout, Euclid’s Lemma & Reduction',
      title: 'Proof of Parts (a), (d), (b), and (c)',
      tone: 'gold',
      steps: [
        {
          heading: '1. Products and powers (a)',
          whyMove: 'Multiply two Bézout equations equal to $1$ so the product $(ab)$ appears cleanly on the left.',
          lines: [
            {
              math: 'ax_1 + cy_1 = 1, \\qquad bx_2 + cy_2 = 1',
              reason: 'Translate $\\gcd(a, c) = 1$ and $\\gcd(b, c) = 1$ using Thm 1.8(a).',
            },
            {
              math: '(ab)(x_1 x_2) + c(ax_1 y_2 + bx_2 y_1 + cy_1 y_2) = 1 \\implies \\gcd(ab, c) = 1',
              reason: 'Multiply both equations; Thm 1.8(a) certifies $\\gcd(ab, c) = 1$.',
              highlight: true,
            },
            {
              math: '\\gcd(a, b) = 1 \\xrightarrow{\\text{induct on } m} \\gcd(a^m, b) = 1 \\xrightarrow{\\text{induct on } n} \\gcd(a^m, b^n) = 1',
              reason: 'Apply the product rule $m - 1$ times on $a$, then $n - 1$ times on $b$.',
            },
          ],
        },
        {
          heading: '2. Coprime-factor elimination (d)',
          whyMove: 'Show $(xz, y)$ and $(z, y)$ have the exact same common divisors.',
          lines: [
            {
              math: 'g \\mid z \\;\\land\\; g \\mid y \\implies g \\mid xz \\;\\land\\; g \\mid y',
              reason: 'Every common divisor of $(z, y)$ automatically divides $(xz, y)$.',
            },
            {
              math: 'g \\mid xz \\;\\land\\; g \\mid y \\implies \\gcd(g, x) \\mid \\gcd(y, x) = 1 \\implies \\gcd(g, x) = 1',
              reason: 'Any common divisor of $g$ and $x$ also divides $y$ (since $g \\mid y$), hence divides $1$.',
            },
            {
              math: 'g \\mid xz \\;\\land\\; \\gcd(g, x) = 1 \\xrightarrow{\\text{Thm 1.8(d)}} g \\mid z \\implies \\gcd(xz, y) = \\gcd(z, y)',
              reason: 'Euclid’s Lemma drops $x$, so both pairs share the exact same common divisors.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Multiplicativity in one argument (b)',
          whyMove: 'Factor out $d_1 = \\gcd(a, b)$, drop the coprime quotient of $b$, then fold $d_1$ back inside using part (d).',
          lines: [
            {
              math: 'd_1 = \\gcd(a, b), \\qquad a = d_1 u,\\; b = d_1 v \\quad (\\gcd(u, v) = 1)',
              reason: 'Normalize $(a, b)$ via Thm 1.8(b).',
            },
            {
              math: '\\gcd(a, bc) = \\gcd(d_1 u,\\; d_1 vc) = d_1 \\gcd(u, vc) = d_1 \\gcd(u, c)',
              reason: 'Pull out $d_1$ by Thm 1.11(a), then strip $v$ by part (d) since $\\gcd(v, u) = 1$.',
            },
            {
              math: 'd_1 \\mid b \\;\\land\\; \\gcd(b, c) = 1 \\implies \\gcd(d_1, c) = 1',
              reason: 'Any common divisor of $d_1$ and $c$ divides $b$ and $c$, hence divides $1$.',
            },
            {
              math: 'd_1 \\gcd(u, c) = d_1 \\gcd(d_1 u, c) = \\gcd(a, b) \\cdot \\gcd(a, c)',
              reason: 'Reinsert $d_1$ via part (d) because $\\gcd(d_1, c) = 1$, and substitute $d_1 u = a$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '4. Three classical coprime forms (c)',
          lines: [
            {
              math: 'd = \\gcd(a + b, ab) \\implies d \\mid a(a + b) - ab = a^2 \\;\\land\\; d \\mid b(a + b) - ab = b^2',
              reason: 'By Thm 1.5(g), $d$ divides both $a^2$ and $b^2$, hence divides $\\gcd(a^2, b^2) = 1$ by (a).',
            },
            {
              math: 'd = \\gcd(a + b, a - b) \\implies d \\mid (a + b) + (a - b) = 2a,\\; d \\mid (a + b) - (a - b) = 2b',
              reason: 'So $d \\mid \\gcd(2a, 2b) = 2\\gcd(a, b) = 2$ (Thm 1.11(a)), giving $d \\in \\{1, 2\\}$.',
            },
            {
              math: 'a^2 - ab + b^2 = (a + b)^2 - 3ab \\implies \\gcd(a + b, a^2 - ab + b^2) = \\gcd(a + b, 3ab) = \\gcd(a + b, 3)',
              reason: 'Drop $(a + b)^2$ via Lem 1.9, then strip $ab$ via part (d) since $\\gcd(a + b, ab) = 1$, leaving $1$ or $3$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-step3-reinsert',
        label: 'Check on Step 3:',
        prompt: 'Why was it safe in Step 3 to put $d_1$ back inside $\\gcd(u, c)$ to get $\\gcd(d_1 u, c) = \\gcd(a, c)$?',
        answer: 'Because $d_1 = \\gcd(a, b)$ divides $b$ and we assumed $\\gcd(b, c) = 1$, forcing $\\gcd(d_1, c) = 1$. Part (d) works in both directions: you can remove or insert any factor coprime to $c$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: why does $\\gcd(a, bc) = \\gcd(a, b) \\cdot \\gcd(a, c)$ fail if $\\gcd(b, c) > 1$?',
      answer: 'Take $a = b = c = 2$: then $\\gcd(2, 2 \\cdot 2) = \\gcd(2, 4) = 2$, whereas $\\gcd(2, 2) \\cdot \\gcd(2, 2) = 2 \\cdot 2 = 4$. Shared factors between $b$ and $c$ get counted twice.',
    },
  },

  '1/lem-1.17': {
    intuition: {
      kind: 'key-tip',
      text: 'Dividing $m = qn + r$ splits $a^m - b^m$ into a multiple of $a^n - b^n$ plus $b^{qn}(a^r - b^r)$. Dropping that multiple and stripping the coprime factor $b^{qn}$ makes Euclid’s Algorithm run directly inside the exponents.',
    },
    statementFlow: {
      label: 'Statement:',
      rows: [
        {
          badge: 'General',
          title: 'Coprime Bases',
          highlight: true,
          parts: [
            { type: 'pill', math: 'a > b \\ge 1,\\; \\gcd(a, b) = 1', tone: 'blue' },
            { type: 'connector', text: '&' },
            { type: 'pill', math: 'm, n \\in \\mathbb{Z}_{>0}', tone: 'gold' },
            { type: 'connector', text: 'imply', tone: 'accent' },
            { type: 'pill', math: '\\gcd(a^m - b^m,\\; a^n - b^n) = a^{\\gcd(m, n)} - b^{\\gcd(m, n)}', tone: 'green' },
          ],
        },
        {
          badge: '$b = 1$',
          title: 'Repunit Form',
          parts: [
            { type: 'pill', math: 'a \\ge 2,\\; m, n \\in \\mathbb{Z}_{>0}', tone: 'blue' },
            { type: 'connector', text: 'imply', tone: 'accent' },
            { type: 'pill', math: '\\gcd(a^m - 1,\\; a^n - 1) = a^{\\gcd(m, n)} - 1', tone: 'green' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Watch Euclid run in lockstep on $(2^{10} - 1,\\; 2^6 - 1) = (1023,\\; 63)$',
      caption: 'Run Euclid on the exponents $(10, 6)$ on the left, and watch the exact same remainders appear as $2^r - 1$ on the right.',
      headers: ['Step', 'Exponents $(m, n)$', 'Numbers $(2^m - 1,\\; 2^n - 1)$', 'Exact Division Identity'],
      rows: [
        {
          cells: [
            '1',
            '$10 = 1 \\cdot 6 + 4$',
            '$(1023,\\; 63)$',
            '$1023 = 2^4(63) + 15 = 16 \\cdot 63 + (2^4 - 1)$',
          ],
        },
        {
          cells: [
            '2',
            '$6 = 1 \\cdot 4 + 2$',
            '$(63,\\; 15)$',
            '$63 = 2^2(15) + 3 = 4 \\cdot 15 + (2^2 - 1)$',
          ],
        },
        {
          cells: [
            '3',
            '$4 = 2 \\cdot 2 + 0$',
            '$(15,\\; 3)$',
            '$15 = 5 \\cdot 3 + 0 \\implies \\gcd = 3 = 2^2 - 1$',
          ],
          highlight: true,
        },
      ],
      footer: 'Direct Euclidean division on $(1023, 63)$ hits the exact remainder sequence $15 = 2^4 - 1$, then $3 = 2^2 - 1$, then $0$.',
    },
    example: {
      heading: 'Practice the exponent reduction:',
      setupMath: '\\gcd(2^{18} - 1,\\; 2^{12} - 1)',
      interactiveCheck: {
        promptText: 'Without expanding $2^{18} - 1 = 262143$, compute $\\gcd(2^{18} - 1,\\; 2^{12} - 1)$ as an integer:',
        inputPrefix: 'value $=$',
        acceptedAnswers: ['63'],
        correctFeedback: 'Correct: $\\gcd(18, 12) = 6$, so $\\gcd(2^{18} - 1, 2^{12} - 1) = 2^6 - 1 = 64 - 1 = 63$.',
        wrongFeedback: 'First compute $g = \\gcd(18, 12) = 6$, then evaluate $2^6 - 1$.',
        revealAnswer: 'Answer: $63$, since $\\gcd(18, 12) = 6$ and $2^6 - 1 = 63$.',
      },
    },
    proof: {
      eyebrow: 'Index-Descent Proof',
      title: 'Proof of the Exponential GCD Identity',
      tone: 'blue',
      steps: [
        {
          heading: '1. Divide $m = qn + r$ and split $a^m - b^m$',
          whyMove: 'Add and subtract $a^r b^{qn}$ so the first piece factors out $a^{qn} - b^{qn}$ (a multiple of $a^n - b^n$) and the second piece leaves $a^r - b^r$.',
          lines: [
            {
              math: 'm = qn + r \\qquad (0 \\le r < n)',
              reason: 'Apply the Division Algorithm (Thm 1.3) to the exponents.',
            },
            {
              math: 'a^{qn+r} - b^{qn+r} = a^r(a^{qn} - b^{qn}) + b^{qn}(a^r - b^r)',
              reason: 'Verify by expanding: $-a^r b^{qn} + b^{qn} a^r = 0$.',
              highlight: true,
            },
            {
              math: 'X = a^n,\\; Y = b^n \\implies X^q - Y^q = (X - Y)(X^{q-1} + X^{q-2}Y + \\dots + Y^{q-1})',
              reason: 'For $q \\ge 1$, $(a^n - b^n)$ divides $a^{qn} - b^{qn}$ (for $q = 0$, $a^0 - b^0 = 0$ is trivially divisible).',
            },
          ],
        },
        {
          heading: '2. Drop the multiple and strip the coprime factor $b^{qn}$',
          lines: [
            {
              math: '\\gcd(a^m - b^m,\\; a^n - b^n) = \\gcd\\bigl(b^{qn}(a^r - b^r),\\; a^n - b^n\\bigr)',
              reason: 'Drop the multiple $a^r(a^{qn} - b^{qn})$ of $a^n - b^n$ using Lem 1.9.',
            },
            {
              math: '\\gcd(b,\\; a^n - b^n) = \\gcd(b, a^n) = 1',
              reason: 'Add $b^n$ (a multiple of $b$) via Lem 1.9; since $\\gcd(a, b) = 1$, Lem 1.16(a) gives $\\gcd(b, a^n) = 1$.',
            },
            {
              math: '\\gcd(b^{qn},\\; a^n - b^n) = 1 \\implies \\gcd(a^m - b^m,\\; a^n - b^n) = \\gcd(a^r - b^r,\\; a^n - b^n)',
              reason: 'For $q \\ge 1$, Lem 1.16(a, d) strips $b^{qn}$ (for $q = 0$, $b^0 = 1$ drops directly).',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Repeat until the smaller exponent hits $0$',
          lines: [
            {
              math: '(m, n) \\longrightarrow (n, r) \\longrightarrow \\dots \\longrightarrow (\\gcd(m, n),\\; 0)',
              reason: 'Each reduction replaces $(m, n)$ by the exact next Euclidean pair $(n, r)$.',
            },
            {
              math: '\\gcd(a^m - b^m,\\; a^n - b^n) = \\gcd\\bigl(a^{\\gcd(m, n)} - b^{\\gcd(m, n)},\\; a^0 - b^0\\bigr) = a^{\\gcd(m, n)} - b^{\\gcd(m, n)}',
              reason: 'Since $a^0 - b^0 = 0$ and $a^g - b^g > 0$, Def 1.6 gives $\\gcd(a^g - b^g, 0) = a^g - b^g$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    thinkPrompt: {
      question: 'Think: why does this fail for sums ($a^m + 1$) or when $\\gcd(a, b) > 1$?',
      answer: 'For sums, take $a = 2, m = 2, n = 1$: $\\gcd(2^2 + 1, 2^1 + 1) = \\gcd(5, 3) = 1 \\neq 2^1 + 1$. For non-coprime bases $(a, b) = (4, 2)$ with $(m, n) = (3, 2)$, $\\gcd(56, 12) = 4 \\neq 4^1 - 2^1 = 2$ because $b^{qn}$ is no longer coprime to $a^n - b^n$ and cannot be stripped.',
    },
  },

  '1/lem-1.18': {
    intuition: {
      kind: 'key-tip',
      text: 'Adjacent Fibonacci numbers are always coprime, and $F_{u+v} = F_{u-1}F_v + F_u F_{v+1}$. Subtracting the $F_u$-multiple and stripping the coprime coefficient $F_{u-1}$ turns $\\gcd(F_{u+v}, F_u)$ into $\\gcd(F_v, F_u)$, so Euclid runs directly on the indices.',
    },
    statementFlow: {
      label: 'Statement:',
      subtitle: 'for Fibonacci numbers $F_0 = 0,\\; F_1 = 1,\\; F_{k+2} = F_{k+1} + F_k$',
      rows: [
        {
          badge: 'GCD Law',
          title: 'Index Reduction',
          highlight: true,
          parts: [
            { type: 'pill', math: 'm, n \\in \\mathbb{Z}_{>0}', tone: 'blue' },
            { type: 'connector', text: 'imply', tone: 'accent' },
            { type: 'pill', math: '\\gcd(F_m, F_n) = F_{\\gcd(m, n)}', tone: 'green' },
          ],
        },
        {
          badge: 'Divisibility',
          title: 'Exact Criterion',
          parts: [
            { type: 'pill', math: 'm \\ge 3,\\; n \\ge 1', tone: 'gold' },
            { type: 'connector', text: 'imply', tone: 'accent' },
            { type: 'pill', math: 'm \\mid n \\iff F_m \\mid F_n', tone: 'green' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Where does $F_{u+v} = F_{u-1}F_v + F_u F_{v+1}$ come from?',
      caption: 'Repeatedly replace each term by the sum of the previous two, and watch the coefficients of $F_{u-1}$ and $F_u$ build the Fibonacci sequence themselves.',
      headers: ['Shift $v$', 'Expand $F_{u+v}$ in terms of $F_{u-1}$ and $F_u$', 'Coefficient Pair'],
      rows: [
        { cells: ['$v = 0$', '$F_u = 0 \\cdot F_{u-1} + 1 \\cdot F_u$', '$(0, 1) = (F_0, F_1)$'] },
        { cells: ['$v = 1$', '$F_{u+1} = 1 \\cdot F_{u-1} + 1 \\cdot F_u$', '$(1, 1) = (F_1, F_2)$'] },
        { cells: ['$v = 2$', '$F_{u+2} = F_{u+1} + F_u = 1 \\cdot F_{u-1} + 2 \\cdot F_u$', '$(1, 2) = (F_2, F_3)$'] },
        {
          cells: ['$v = 3$', '$F_{u+3} = F_{u+2} + F_{u+1} = 2 \\cdot F_{u-1} + 3 \\cdot F_u$', '$(2, 3) = (F_3, F_4)$'],
          highlight: true,
        },
      ],
      footer: 'Because each row is the sum of the two rows above it, the coefficients obey the exact same Fibonacci recurrence for every $v \\ge 0$.',
    },
    example: {
      heading: 'Direct check on',
      setupMath: 'F_6 = 8,\\quad F_9 = 34 \\implies \\gcd(34, 8) = 2 = F_3 = F_{\\gcd(9, 6)}',
      setupText: 'Listing the Fibonacci numbers $F_1 = 1, F_2 = 1, F_3 = 2, F_4 = 3, F_5 = 5, F_6 = 8, F_7 = 13, F_8 = 21, F_9 = 34$ confirms $\\gcd(34, 8) = 2 = F_3$ directly.',
      interactiveCheck: {
        promptText: 'Now use the GCD Law to compute $\\gcd(F_{18}, F_{12})$ as an integer:',
        inputPrefix: '$\\gcd(F_{18}, F_{12}) =$',
        acceptedAnswers: ['8'],
        correctFeedback: 'Correct: $\\gcd(18, 12) = 6$, so $\\gcd(F_{18}, F_{12}) = F_6 = 8$.',
        wrongFeedback: 'First find $g = \\gcd(18, 12) = 6$, then read $F_6$ from the list above.',
        revealAnswer: 'Answer: $8$, because $\\gcd(F_{18}, F_{12}) = F_{\\gcd(18, 12)} = F_6 = 8$.',
      },
    },
    proof: {
      eyebrow: 'Strong Induction + Index Descent',
      title: 'Proof of Fibonacci Strong Divisibility',
      tone: 'green',
      steps: [
        {
          heading: '1. Consecutive Fibonacci numbers are coprime',
          lines: [
            {
              math: '\\gcd(F_{k+1}, F_k) = \\gcd(F_k + F_{k-1},\\; F_k) = \\gcd(F_k, F_{k-1})',
              reason: 'Subtract $F_k$ via Lem 1.9 and swap via Def 1.6.',
            },
            {
              math: '\\gcd(F_{k+1}, F_k) = \\dots = \\gcd(F_1, F_0) = \\gcd(1, 0) = 1',
              reason: 'Repeating $k$ times reaches $(F_1, F_0) = (1, 0)$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Prove $F_{u+v} = F_{u-1}F_v + F_u F_{v+1}$ ($u \\ge 1,\\; v \\ge 0$)',
          whyMove: 'Fix $u \\ge 1$ and apply Strong Induction (Thm 1.2(b)) on $v$ using two base cases $v = 0$ and $v = 1$.',
          lines: [
            {
              math: 'v = 0:\\; F_u = F_{u-1}(0) + F_u(1); \\qquad v = 1:\\; F_{u+1} = F_{u-1}(1) + F_u(1)',
              reason: 'Both base cases hold directly since $F_0 = 0, F_1 = F_2 = 1$, and $F_{u+1} = F_u + F_{u-1}$.',
            },
            {
              math: 'F_{u+(v+2)} = F_{u+(v+1)} + F_{u+v} = F_{u-1}(F_{v+1} + F_v) + F_u(F_{v+2} + F_{v+1}) = F_{u-1}F_{v+2} + F_u F_{v+3}',
              reason: 'Adding the hypotheses for $v$ and $v + 1$ proves the identity for $v + 2$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Descend on the indices and deduce $m \\mid n \\iff F_m \\mid F_n$',
          lines: [
            {
              math: '\\gcd(F_{u+v}, F_u) = \\gcd(F_{u-1}F_v + F_u F_{v+1},\\; F_u) = \\gcd(F_{u-1}F_v,\\; F_u)',
              reason: 'Drop the multiple $F_u F_{v+1}$ of $F_u$ via Lem 1.9.',
            },
            {
              math: '\\gcd(F_{u-1}, F_u) = 1 \\xrightarrow{\\text{Lem 1.16(d)}} \\gcd(F_{u+v}, F_u) = \\gcd(F_v, F_u)',
              reason: 'Strip the coprime factor $F_{u-1}$ using Step 1.',
              highlight: true,
            },
            {
              math: '\\gcd(F_m, F_n) = \\gcd(F_{m - n}, F_n) = \\dots = \\gcd(F_{\\gcd(m, n)},\\; F_0) = F_{\\gcd(m, n)}',
              reason: 'Repeated subtraction on $(m, n)$ performs Euclid’s Algorithm down to $(\\gcd(m, n), 0)$, with $F_0 = 0$.',
            },
            {
              math: 'm \\ge 3:\\; F_m \\mid F_n \\iff \\gcd(F_m, F_n) = F_m \\iff F_{\\gcd(m, n)} = F_m \\iff \\gcd(m, n) = m \\iff m \\mid n',
              reason: 'Because $F_k$ is strictly increasing for $k \\ge 2$ ($F_2 = 1 < F_3 = 2 < 3 < \\dots$), equal values force equal indices.',
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-fib-even-three',
        label: 'Quick consequence:',
        prompt: 'Using the divisibility criterion, for which positive indices $n$ is $F_n$ even, and for which $n$ is $F_n$ divisible by $3$?',
        answer: 'Since $F_3 = 2$ and $F_4 = 3$ (both with index $\\ge 3$), the criterion gives $2 \\mid F_n \\iff 3 \\mid n$ (every third Fibonacci number is even) and $3 \\mid F_n \\iff 4 \\mid n$ (every fourth is a multiple of $3$).',
      },
    ],
    thinkPrompt: {
      question: 'Think: why does the divisibility equivalence $m \\mid n \\iff F_m \\mid F_n$ fail at $m = 2$?',
      answer: 'Because $F_1 = F_2 = 1$ repeats the value $1$: we have $F_2 = 1 \\mid 2 = F_3$ even though $2 \\nmid 3$. Once $m \\ge 3$, $F_m \\ge 2$ occurs at only one index, so $F_{\\gcd(m, n)} = F_m$ uniquely forces $\\gcd(m, n) = m$.',
    },
  },

  '1/lem-1.19': {
    intuition: {
      kind: 'key-tip',
      text: 'To eliminate $n$ from $\\gcd(P(n), an + b)$ without introducing fractions, scale $P(n)$ by $a^m$ so every $n^k$ sits inside $(an)^k$. Replacing $an$ by $-b$ drops every multiple of $an + b$ and leaves the integer constant $R = a^m P(-b/a)$.',
    },
    statementFlow: {
      label: 'Statement:',
      subtitle: 'for integers $a, b, c, d, n$ (with nonzero $\\gcd$ pairs) and $P(x) \\in \\mathbb{Z}[x]$ of degree $m \\ge 0$',
      rows: [
        {
          badge: '(a)',
          title: 'Linear $2 \\times 2$ Bound',
          parts: [
            { type: 'pill', math: 'g = \\gcd(an + b,\\; cn + d)', tone: 'blue' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: 'g \\mid |ad - bc|', tone: 'green' },
          ],
        },
        {
          badge: '(b)(i)',
          title: 'Degree-$m$ Bound',
          highlight: true,
          parts: [
            { type: 'pill', math: '\\deg P = m,\\; a \\neq 0', tone: 'blue' },
            { type: 'connector', text: 'imply', tone: 'accent' },
            { type: 'pill', math: '\\gcd(P(n),\\; an + b) \\mid a^m P\\!\\left(-\\frac{b}{a}\\right)', tone: 'green' },
          ],
        },
        {
          badge: '(b)(ii)',
          title: 'Strip $a$ & Root Case',
          parts: [
            { type: 'pill', math: '\\gcd(a, b) = 1', tone: 'gold' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: '\\text{strip factors of } a;\\quad P(-b/a) = 0 \\Rightarrow (an + b) \\mid P(n)', tone: 'green' },
          ],
        },
        {
          badge: '(b)(iii)',
          title: 'General Coprime Pair',
          parts: [
            { type: 'pill', math: 'P, Q \\in \\mathbb{Z}[x] \\text{ coprime in } \\mathbb{Q}[x]', tone: 'blue' },
            { type: 'connector', text: 'imply', tone: 'accent' },
            { type: 'pill', math: '\\exists\\, R \\in \\mathbb{Z}_{>0} :\\; \\gcd(P(n), Q(n)) \\mid R', tone: 'green' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Watch $n$ vanish in $\\gcd(n^2 + 3,\\; 2n + 1)$ (pure divisibility, no congruences)',
      caption: 'Because the linear term has $2n$ and $P(n) = n^2 + 3$ has degree $2$, scale by $2^2 = 4$ so $4n^2 = (2n)^2$.',
      headers: ['Move', 'Algebra', 'Why it works'],
      rows: [
        {
          cells: [
            '1. Scale by $a^2 = 4$',
            '$4(n^2 + 3) = (2n)^2 + 12$',
            'Puts $n$ inside $(2n)$ with no fractions; $\\gcd(2, 2n + 1) = 1$ means $4$ will strip out.',
          ],
        },
        {
          cells: [
            '2. Factor out $2n + 1$',
            '$(2n)^2 - (-1)^2 = (2n - 1)(2n + 1)$',
            'Difference of squares exposes $2n + 1$ directly.',
          ],
        },
        {
          cells: [
            '3. Read off the constant',
            '$4(n^2 + 3) = (2n - 1)(2n + 1) + 13$',
            'Lem 1.9 + Lem 1.16(d) give $\\gcd(n^2 + 3, 2n + 1) = \\gcd(13, 2n + 1) \\mid 13$.',
          ],
          highlight: true,
        },
      ],
      footer: 'Sanity check: at $n = 6$, $n^2 + 3 = 39$ and $2n + 1 = 13$, giving $\\gcd(39, 13) = 13$, confirming $13$ is actually attained.',
    },
    example: {
      heading: 'Try one yourself:',
      setupMath: '\\gcd(n^2 + 2,\\; 3n + 1)',
      setupText: 'Multiply $P(n) = n^2 + 2$ by $3^2 = 9$ so $9(n^2 + 2) = (3n)^2 + 18$. Notice $\\gcd(3, 3n + 1) = 1$, so $9$ strips out without changing the $\\gcd$.',
      interactiveCheck: {
        promptText: 'Evaluate $R = 3^2 P(-1/3) = (-1)^2 + 18$. What constant $R$ must $\\gcd(n^2 + 2,\\; 3n + 1)$ divide?',
        inputPrefix: '$R =$',
        acceptedAnswers: ['19'],
        correctFeedback: 'Correct: $9(n^2 + 2) = (3n - 1)(3n + 1) + 19$, so $\\gcd(n^2 + 2, 3n + 1) \\mid 19$ (and $n = 6$ gives $\\gcd(38, 19) = 19$).',
        wrongFeedback: 'Compute $(-1)^2 + 18$ (or divide $9n^2 + 18$ by $3n + 1$).',
        revealAnswer: 'Answer: $19$, since $9(n^2 + 2) = (3n - 1)(3n + 1) + 19$ and $\\gcd(9, 3n + 1) = 1$.',
      },
    },
    proof: {
      eyebrow: 'Scaling & Difference of Powers',
      title: 'Proof of Polynomial GCD Elimination',
      tone: 'gold',
      steps: [
        {
          heading: '1. Linear $2 \\times 2$ determinant bound (a)',
          whyMove: 'Cross-multiply by $c$ and $a$ so the $acn$ terms cancel when we subtract.',
          lines: [
            {
              math: 'g \\mid (an + b) \\;\\land\\; g \\mid (cn + d) \\implies g \\mid \\underbrace{c(an + b) - a(cn + d)}_{\\text{LHS}} = \\underbrace{bc - ad}_{\\text{RHS}}',
              reason: 'Apply linearity (Thm 1.5(g)); the $acn$ terms cancel out.',
              highlight: true,
            },
            {
              math: 'g \\mid (bc - ad) \\implies g \\mid |ad - bc|',
              reason: 'Sign invariance (Thm 1.5) replaces $bc - ad$ by $|ad - bc|$.',
            },
          ],
        },
        {
          heading: '2. Degree-$m$ scaling, factor stripping, and root case (b)(i)–(ii)',
          whyMove: 'Write $P(x) = \\sum_{k=0}^m c_k x^k$; multiplying by $a^m$ pairs every $n^k$ with $a^k$ and leaves integer factors $a^{m-k}$.',
          lines: [
            {
              math: 'R := a^m P\\!\\left(-\\frac{b}{a}\\right) = \\sum_{k=0}^m c_k a^{m-k} (-b)^k \\in \\mathbb{Z}',
              reason: 'Every factor $a^{m-k}$ has $m - k \\ge 0$, so $R$ is guaranteed to be an integer.',
            },
            {
              math: 'a^m P(n) - R = \\sum_{k=1}^m c_k a^{m-k}\\bigl((an)^k - (-b)^k\\bigr)',
              reason: 'The $k = 0$ constant terms $c_0 a^m$ cancel.',
            },
            {
              math: '(an + b) = an - (-b) \\mid \\bigl((an)^k - (-b)^k\\bigr) \\implies (an + b) \\mid \\bigl(a^m P(n) - R\\bigr)',
              reason: 'For every $k \\ge 1$, $X - Y$ divides $X^k - Y^k$ with $X = an, Y = -b$.',
              highlight: true,
            },
            {
              math: 'g \\mid P(n),\\; g \\mid (an + b) \\implies g \\mid a^m P(n) \\;\\land\\; g \\mid (a^m P(n) - R) \\implies g \\mid R',
              reason: 'Subtracting via Thm 1.5(g) proves (b)(i).',
            },
            {
              math: '\\gcd(a, b) = 1 \\implies \\gcd(a, an + b) = \\gcd(a, b) = 1 \\implies \\gcd(a^m, an + b) = 1',
              reason: 'Lem 1.9 and Lem 1.16(a) show $a^m$ is coprime to $an + b$.',
            },
            {
              math: '\\gcd(P(n), an + b) = \\gcd(a^m P(n), an + b) = \\gcd(R, an + b)',
              reason: 'Lem 1.16(d) strips $a^m$ and any $a$-factors of $R$; if $R = 0$, then $(an + b) \\mid a^m P(n) \\Rightarrow (an + b) \\mid P(n)$ by Thm 1.8(d).',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. General coprime polynomials $P, Q \\in \\mathbb{Z}[x]$ (b)(iii)',
          lines: [
            {
              math: 'A(x)P(x) + B(x)Q(x) = 1 \\quad \\text{in } \\mathbb{Q}[x]',
              reason: 'Polynomial Bézout over $\\mathbb{Q}[x]$ (proved formally later in Chapter 10).',
            },
            {
              math: '\\xrightarrow{\\times R} \\tilde{A}(x)P(x) + \\tilde{B}(x)Q(x) = R \\in \\mathbb{Z}_{>0} \\implies \\gcd(P(n), Q(n)) \\mid R',
              reason: 'Clear all denominators with a positive integer $R$ so $\\tilde{A}, \\tilde{B} \\in \\mathbb{Z}[x]$; plug in $x = n$.',
            },
          ],
        },
      ],
    },
    thinkPrompt: {
      question: 'Think: once you prove $\\gcd(P(n), an + b) \\mid R$, is $R$ automatically the maximum possible $\\gcd$?',
      answer: 'No. Proving $d \\mid R$ gives only an upper bound. You must strip every factor coprime to $an + b$ (for example, $2$ whenever $an + b$ is always odd) and then exhibit an explicit integer $n$ attaining the claimed maximum.',
    },
  },

  '1/thm-1.20': {
    intuition: {
      kind: 'key-tip',
      text: 'Large quotients shrink remainders quickly. To make Euclid’s Algorithm take as many steps as possible, pick the smallest legal quotients ($q_n = 2$ at the end and $q_i = 1$ everywhere earlier), which forces the remainders to grow backwards like the Fibonacci numbers.',
    },
    statementFlow: {
      label: 'Statement:',
      subtitle: 'for Euclid’s Algorithm on integers $a > b > 0$ taking $n \\ge 1$ divisions',
      rows: [
        {
          badge: 'Step Bound',
          title: 'Fibonacci Lower Bound',
          highlight: true,
          parts: [
            { type: 'pill', math: '\\text{Euclid on } (a, b) \\text{ takes } n \\text{ steps}', tone: 'blue' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: 'b \\ge F_{n+1}', tone: 'gold' },
            { type: 'connector', text: '&' },
            { type: 'pill', math: 'a \\ge F_{n+2}', tone: 'green' },
          ],
        },
        {
          badge: 'Digit Bound',
          title: '5-Times-Digits Rule',
          parts: [
            { type: 'pill', math: 'b < 10^d \\; (d \\text{ base-}10 \\text{ digits})', tone: 'blue' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: 'n \\le 5d', tone: 'green' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'step-ladder',
      heading: 'Build the smallest $5$-step input backwards from $r_5 = 0$',
      caption: 'At each division $r_{k-1} = q_{k+1} r_k + r_{k+1}$, minimize every quotient ($q_5 = 2$, then $q_4 = q_3 = q_2 = q_1 = 1$).',
      nodes: [
        { math: 'r_5 = 0', sublabel: 'done', tone: 'blue' },
        { math: 'r_4 \\ge 1', sublabel: '$= F_2$', tone: 'blue' },
        { math: 'r_3 \\ge 2', sublabel: '$q_5 \\ge 2 \\;(= F_3)$', tone: 'gold' },
        { math: 'r_2 \\ge 3', sublabel: '$2 + 1 = F_4$', tone: 'gold' },
        { math: 'r_1 \\ge 5', sublabel: '$3 + 2 = F_5$', tone: 'gold' },
        { math: 'b = r_0 \\ge 8', sublabel: '$5 + 3 = F_6$', tone: 'green' },
        { math: 'a = r_{-1} \\ge 13', sublabel: '$8 + 5 = F_7$', tone: 'green' },
      ],
      footer: 'Check $(13, 8)$ forward: $13 = 1(8)+5$, $8 = 1(5)+3$, $5 = 1(3)+2$, $3 = 1(2)+1$, $2 = 2(1)+0$. That is $n = 5$ divisions, hitting the $5 \\cdot 1 = 5$ bound for $1$-digit $b = 8$.',
    },
    example: {
      heading: 'Digit bound check:',
      setupMath: 'b < 10^d \\implies n \\le 5d',
      setupText: 'Even when $b$ is huge, the number of divisions grows linearly with the number of digits of $b$, not with the size of $b$ itself.',
      interactiveCheck: {
        promptText: 'By Lamé’s bound $n \\le 5d$, what is the maximum guaranteed number of Euclidean steps for any $4$-digit positive integer $b$?',
        inputPrefix: 'max steps $=$',
        acceptedAnswers: ['20'],
        correctFeedback: 'Correct: $5 \\times 4 = 20$ divisions at most for any $4$-digit $b < 10{,}000$ (and at most $500$ steps even for a $100$-digit number).',
        wrongFeedback: 'Substitute $d = 4$ into Lamé’s bound $n \\le 5d$.',
        revealAnswer: 'Answer: $20$, since $5 \\times 4 = 20$.',
      },
    },
    proof: {
      eyebrow: 'Backward Induction + Golden Ratio',
      title: 'Proof of Lamé’s Theorem',
      tone: 'green',
      steps: [
        {
          heading: '1. Pin down the bottom two nonzero remainders',
          whyMove: 'The last nonzero remainder $r_{n-1}$ divides $r_{n-2}$ and satisfies $r_{n-2} > r_{n-1}$, so the final quotient cannot be $1$; it must be at least $2$.',
          lines: [
            {
              math: 'r_{-1} = a,\\; r_0 = b, \\qquad r_{k-1} = q_{k+1} r_k + r_{k+1} \\; (0 \\le r_{k+1} < r_k), \\qquad r_n = 0',
              reason: 'Write out all $n$ steps of Euclid’s Algorithm (Thm 1.10).',
            },
            {
              math: 'n = 1:\\; a = q_1 b,\\; a > b \\ge 1 \\implies q_1 \\ge 2 \\implies b \\ge 1 = F_2,\\; a \\ge 2 = F_3',
              reason: 'Base case $n = 1$ holds directly.',
            },
            {
              math: 'n \\ge 2:\\; r_{n-1} \\ge 1 = F_2, \\qquad r_{n-2} = q_n r_{n-1} \\ge 2 \\cdot 1 = 2 = F_3',
              reason: 'Since $r_{n-2} > r_{n-1} \\ge 1$ and $r_n = 0$, the integer quotient $q_n$ must satisfy $q_n \\ge 2$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Climb upward by backward induction to $b \\ge F_{n+1}$',
          lines: [
            {
              math: 'q_{k+1} \\ge 1 \\quad (0 \\le k \\le n - 2)',
              reason: 'Every earlier step has $r_{k-1} > r_k > 0$, forcing quotient $q_{k+1} \\ge 1$.',
            },
            {
              math: 'r_{k-1} = q_{k+1} r_k + r_{k+1} \\ge 1 \\cdot r_k + r_{k+1} \\ge F_{n+1-k} + F_{n-k} = F_{n+2-k}',
              reason: 'Induct backwards from $k = n - 2$ down to $k = 0$ using the Fibonacci recurrence.',
              highlight: true,
            },
            {
              math: 'k = 1 \\implies b = r_0 \\ge F_{n+1}; \\qquad k = 0 \\implies a = r_{-1} \\ge F_{n+2}',
              reason: 'Evaluate at the top two indices to finish the Fibonacci lower bound.',
            },
          ],
        },
        {
          heading: '3. Convert $b \\ge F_{n+1}$ into the $5$-times-digits bound (no calculator needed)',
          whyMove: 'Set $\\phi = (1 + \\sqrt{5})/2$, whose defining property $\\phi^2 = \\phi + 1$ mirrors the Fibonacci recurrence $F_{k+2} = F_{k+1} + F_k$.',
          lines: [
            {
              math: '\\phi = \\frac{1 + \\sqrt{5}}{2} \\implies \\phi^2 = \\phi + 1',
              reason: 'Check directly: $((1 + \\sqrt{5})/2)^2 = (6 + 2\\sqrt{5})/4 = (3 + \\sqrt{5})/2 = \\phi + 1$.',
            },
            {
              math: 'F_2 = 1 = \\phi^0, \\qquad F_3 = 2 > \\phi, \\qquad F_{k+2} = F_{k+1} + F_k \\ge \\phi^{k-1} + \\phi^{k-2} = \\phi^{k-2}(\\phi + 1) = \\phi^k',
              reason: 'Strong induction proves $F_{n+1} \\ge \\phi^{n-1}$ for all $n \\ge 1$ (strict inequality for $n \\ge 2$).',
              highlight: true,
            },
            {
              math: '\\phi^3 = 2\\phi + 1,\\quad \\phi^4 = 3\\phi + 2,\\quad \\phi^5 = 5\\phi + 3 > 5(1.6) + 3 = 11 > 10',
              reason: 'Since $2.2^2 = 4.84 < 5$, we have $\\sqrt{5} > 2.2 \\implies \\phi > 1.6 \\implies \\phi^5 > 10$.',
            },
            {
              math: '\\phi^{n-1} \\le F_{n+1} \\le b < 10^d < (\\phi^5)^d = \\phi^{5d} \\implies n - 1 < 5d \\implies n \\le 5d',
              reason: 'Because $\\phi > 1$, comparing exponents gives $n - 1 < 5d$, and both are integers so $n \\le 5d$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    thinkPrompt: {
      question: 'Think: why do large quotients speed up Euclid’s Algorithm instead of slowing it down?',
      answer: 'In $r_{k-1} = q_{k+1} r_k + r_{k+1}$, a larger quotient $q_{k+1}$ means $r_k$ is already a tiny fraction of $r_{k-1}$, shrinking the pair drastically in a single division. The slowest inputs are consecutive Fibonacci numbers $(F_{n+2}, F_{n+1})$, where every quotient except the last is forced down to $1$.',
    },
  },
};
