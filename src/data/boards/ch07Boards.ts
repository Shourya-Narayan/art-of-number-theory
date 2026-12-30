import type { ContentId } from '../contentIdentity';
import type { ConceptBoardSpec } from './types';

/**
 * Interactive whiteboard concept boards for all 8 non-LIVE theory items in Chapter 7.
 * Each board provides a tailored visual decomposition, an independent non-circular example
 * (distinct from `src/data/aids/ch07.ts`), a 2-column chalkboard proof (`lines` + `whyMove`),
 * and chronologically ordered post-proof reflections.
 */
export const CH07_CONCEPT_BOARDS: Partial<Record<ContentId, ConceptBoardSpec>> = {
  '7/def-7.1': {
    intuition: {
      kind: 'basic',
      text: 'Every real number $x$ sits in a unique unit interval $[n, n + 1)$ between consecutive integers. Stepping leftward to the lower endpoint $n$ defines the floor $\\lfloor x \\rfloor$, stepping rightward to the least integer $\\ge x$ defines the ceiling $\\lceil x \\rceil$, and the nonnegative rightward offset $\\{x\\} = x - \\lfloor x \\rfloor \\in [0, 1)$ records the fractional remainder.',
    },
    statementFlow: {
      label: 'Three Functions:',
      subtitle: 'for any real number $x \\in \\mathbb{R}$, each uniquely determined',
      rows: [
        {
          badge: '(1)',
          title: 'Floor $\\lfloor x \\rfloor$ (unique $n \\in \\mathbb{Z}$)',
          highlight: true,
          parts: [
            { type: 'pill', math: 'n = \\lfloor x \\rfloor \\in \\mathbb{Z}', tone: 'blue' },
            { type: 'connector', text: '⇔', tone: 'accent' },
            { type: 'pill', math: 'n \\le x < n + 1 \\iff x - 1 < n \\le x', tone: 'green' },
          ],
        },
        {
          badge: '(2)',
          title: 'Ceiling $\\lceil x \\rceil$ (unique $m \\in \\mathbb{Z}$)',
          parts: [
            { type: 'pill', math: 'm = \\lceil x \\rceil \\in \\mathbb{Z}', tone: 'gold' },
            { type: 'connector', text: '⇔', tone: 'accent' },
            { type: 'pill', math: 'm - 1 < x \\le m \\iff x \\le m < x + 1', tone: 'violet' },
          ],
        },
        {
          badge: '(3)',
          title: 'Fractional Part $\\{x\\}$ (unique split)',
          parts: [
            { type: 'pill', math: '\\{x\\} := x - \\lfloor x \\rfloor \\in [0, 1)', tone: 'blue' },
            { type: 'connector', text: 'so', tone: 'accent' },
            { type: 'pill', math: 'x = \\lfloor x \\rfloor + \\{x\\}', tone: 'green' },
          ],
        },
      ],
      caption: 'For every $x \\in \\mathbb{R}$, $\\lfloor x \\rfloor$, $\\lceil x \\rceil$, and the split $x = \\lfloor x \\rfloor + \\{x\\}$ with $\\{x\\} \\in [0, 1)$ are unique; integers satisfy $\\lfloor x \\rfloor = \\lceil x \\rceil = x$ and $\\{x\\} = 0$, while non-integers satisfy $\\lceil x \\rceil = \\lfloor x \\rfloor + 1$ and $0 < \\{x\\} < 1$.',
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Floor, ceiling, and fractional part across positive, zero, and negative arguments',
      caption: 'Floor rounds leftward and ceiling rounds rightward on the number line, keeping $\\{x\\} \\in [0, 1)$ nonnegative even when $x < 0$.',
      headers: ['Argument $x$', 'Unit bracket', 'Floor $\\lfloor x \\rfloor$', 'Ceiling $\\lceil x \\rceil$', 'Fractional part $\\{x\\}$'],
      rows: [
        { cells: ['$4.25$', '$4 \\le 4.25 < 5$', '$4$', '$5$', '$0.25$'] },
        { cells: ['$0$', '$0 \\le 0 < 1$', '$0$', '$0$', '$0$'] },
        { cells: ['$-0.4$', '$-1 \\le -0.4 < 0$', '$-1$', '$0$', '$0.6$'], highlight: true },
        { cells: ['$-3.75$', '$-4 \\le -3.75 < -3$', '$-4$', '$-3$', '$0.25$'], highlight: true },
        { cells: ['$-5$', '$-5 \\le -5 < -4$', '$-5$', '$-5$', '$0$'] },
      ],
      footer: 'Notice $x = -3.75$: stepping leftward lands at $-4$ (not $-3$), leaving rightward offset $-3.75 - (-4) = +0.25 \\in [0, 1)$.',
    },
    example: {
      heading: 'Solve a negative floor-fractional equation by bounding $\\{x\\} \\in [0, 1)$:',
      setupMath: '2\\lfloor x \\rfloor + 3\\{x\\} = -4.2 \\qquad (\\lfloor x \\rfloor \\in \\mathbb{Z},\\; \\{x\\} \\in [0, 1))',
      branches: [
        {
          pillMath: '0 \\le 3\\{x\\} < 3 \\implies -7.2 < 2\\lfloor x \\rfloor = -4.2 - 3\\{x\\} \\le -4.2 \\implies -3.6 < \\lfloor x \\rfloor \\le -2.1',
          pillTone: 'blue',
          label: 'bound $3\\{x\\} \\in [0, 3)$ to trap the integer $\\lfloor x \\rfloor$ inside $(-3.6, -2.1]$, leaving only $\\lfloor x \\rfloor = -3$',
        },
        {
          pillMath: '\\lfloor x \\rfloor = -3 \\implies 3\\{x\\} = -4.2 - 2(-3) = 1.8 \\implies \\{x\\} = 0.6 \\in [0, 1)',
          pillTone: 'gold',
          label: 'recover $\\{x\\} = 0.6$ and verify $x = -3 + 0.6 = -2.4$ satisfies $\\lfloor -2.4 \\rfloor = -3$ and $\\{-2.4\\} = 0.6$',
        },
      ],
      conclusion: {
        connector: 'yield',
        pillMath: 'x = -2.4 \\quad (\\text{unique solution})',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'Compute the fractional part $\\{-6.25\\}$ as a decimal in $[0, 1)$:',
        inputPrefix: '$\\{-6.25\\} =$',
        acceptedAnswers: ['0.75', '.75', '3/4'],
        correctFeedback: 'Correct: since $-7 \\le -6.25 < -6$, we have $\\lfloor -6.25 \\rfloor = -7$, so $\\{-6.25\\} = -6.25 - (-7) = 0.75$.',
        wrongFeedback: 'Find the greatest integer $\\le -6.25$ first ($-7$, not $-6$), then subtract that integer from $-6.25$.',
        revealAnswer: 'Answer: $0.75$ (or $3/4$). Because $-7 \\le -6.25 < -6$, $\\lfloor -6.25 \\rfloor = -7$ and $\\{-6.25\\} = -6.25 - (-7) = 0.75$.',
      },
    },
    proof: {
      eyebrow: 'Archimedean Partition of $\\mathbb{R}$ + Well-Ordering',
      title: 'Uniqueness of the Canonical Split and the Non-Integer Ceiling Relation',
      tone: 'blue',
      steps: [
        {
          heading: '1. Show $\\mathbb{R}$ partitions into disjoint unit intervals $[n, n + 1)$',
          whyMove: 'Prove existence via the Archimedean property and Well-Ordering, then deduce uniqueness of $n = \\lfloor x \\rfloor$ and $\\{x\\} = x - n$ from the length-$1$ interval $(x - 1, x]$.',
          lines: [
            {
              math: 'K \\in \\mathbb{Z}_{>0},\\; K > |x| \\implies -K < x < K = -K + 2K',
              reason: 'The Archimedean property gives $K > |x|$, so the set $\\{j \\in \\mathbb{Z}_{>0} : -K + j > x\\}$ contains $j = 2K$ and is nonempty.',
            },
            {
              math: 'j_0 := \\min\\{j \\in \\mathbb{Z}_{>0} : -K + j > x\\},\\quad n := -K + j_0 - 1 \\implies n \\le x < n + 1',
              reason: 'By Well-Ordering (Def 1.1), the least element $j_0$ satisfies $-K + j_0 - 1 \\le x < -K + j_0$, proving existence of $n \\in \\mathbb{Z}$ with $0 \\le x - n < 1$.',
            },
            {
              math: '0 \\le x - n < 1 \\iff n \\le x < n + 1 \\iff x - 1 < n \\le x',
              reason: 'Adding $n$ to $0 \\le x - n < 1$ converts $x - n \\in [0, 1)$ directly into the floor interval $n \\le x < n + 1$.',
            },
            {
              math: 'x - 1 < n_1 < n_2 \\le x \\implies 1 \\le n_2 - n_1 < x - (x - 1) = 1 \\quad (\\text{contradiction})',
              reason: 'Any two distinct integers in $(x - 1, x]$ differ by at least $1$, yet the half-open interval has length $1$, locking both $n = \\lfloor x \\rfloor$ and $\\{x\\} = x - n$ uniquely.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Relate $\\lceil x \\rceil$ to $\\lfloor x \\rfloor$ on integers and non-integers',
          whyMove: 'Split cases between $x \\in \\mathbb{Z}$ (where the left endpoint holds with equality) and $x \\notin \\mathbb{Z}$ (where $x$ sits strictly inside $(\\lfloor x \\rfloor, \\lfloor x \\rfloor + 1)$).',
          lines: [
            {
              math: 'x \\in \\mathbb{Z} \\implies x - 1 < x \\le x \\implies \\lfloor x \\rfloor = \\lceil x \\rceil = x,\\; \\{x\\} = 0',
              reason: 'Every integer $x$ satisfies both defining double inequalities at $n = m = x$, and $[x, x + 1)$ has length $1$, so $m$ is unique.',
            },
            {
              math: 'x \\notin \\mathbb{Z} \\implies \\lfloor x \\rfloor < x < \\lfloor x \\rfloor + 1 \\implies (\\lfloor x \\rfloor + 1) - 1 < x \\le \\lfloor x \\rfloor + 1',
              reason: 'The integer $m = \\lfloor x \\rfloor + 1$ lies in $[x, x + 1)$, which has length $1$ and therefore holds at most one integer, locking $\\lceil x \\rceil = \\lfloor x \\rfloor + 1$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Verify leftward rounding on negative non-integers',
          whyMove: 'For a negative non-integer $x < 0$, write $-x = \\lfloor -x \\rfloor + \\{-x\\}$ (the integer and decimal parts of $|x|$), negate it, and borrow $1$ so the residual lands in $(0, 1)$.',
          lines: [
            {
              math: 'x < 0,\\; x \\notin \\mathbb{Z} \\implies x = -\\lfloor -x \\rfloor - \\{-x\\} = (-\\lfloor -x \\rfloor - 1) + (1 - \\{-x\\})',
              reason: 'Since $0 < \\{-x\\} < 1$, borrowing $1$ turns $-\\{-x\\} \\in (-1, 0)$ into the valid fractional part $1 - \\{-x\\} \\in (0, 1)$.',
            },
            {
              math: '\\lfloor x \\rfloor = -\\lfloor -x \\rfloor - 1, \\qquad \\lceil x \\rceil = -\\lfloor -x \\rfloor, \\qquad \\{x\\} = 1 - \\{-x\\} \\in (0, 1)',
              reason: 'Uniqueness from Step 1 fixes $\\lfloor x \\rfloor = -\\lfloor -x \\rfloor - 1$ and $\\{x\\} = 1 - \\{-x\\}$, and Step 2 then gives $\\lceil x \\rceil = \\lfloor x \\rfloor + 1 = -\\lfloor -x \\rfloor$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-def71-unique',
        label: 'Why uniqueness works in equations:',
        prompt: 'Suppose an equation simplifies to $n + \\{x\\} = 7.35$ where $n \\in \\mathbb{Z}$ and $x \\in \\mathbb{R}$. Why can you read off $n = 7$ and $\\{x\\} = 0.35$ without solving further?',
        answer: 'Because $n \\in \\mathbb{Z}$ and $0 \\le \\{x\\} < 1$, Step 1 guarantees that $7.35 = 7 + 0.35$ is the sole representation of $7.35$ as an integer plus a number in $[0, 1)$. Hence $n = \\lfloor 7.35 \\rfloor = 7$ and $\\{x\\} = \\{7.35\\} = 0.35$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: why does the rule "drop the digits after the decimal point" match $\\lfloor x \\rfloor$ for $x \\ge 0$ yet fail at $x = -1.2$?',
      answer: 'Dropping digits rounds toward zero, sending $-1.2$ to $-1$, which is strictly greater than $-1.2$. Definition 7.1 requires $\\lfloor x \\rfloor \\le x$, so $-2 \\le -1.2 < -1$ forces $\\lfloor -1.2 \\rfloor = -2$ and $\\{-1.2\\} = 0.8$.',
    },
  },

  '7/thm-7.2': {
    intuition: {
      kind: 'basic',
      text: 'Every arithmetic identity in Theorem 7.2 is governed by the bounded residual $\\{x\\} \\in [0, 1)$. Shifting by an integer leaves $\\{x\\}$ untouched, negating a non-integer flips $\\{x\\}$ to $1 - \\{x\\}$ at the cost of $-1$, and adding two reals triggers a carry of $+1$ precisely when $\\{x\\} + \\{y\\} \\ge 1$.',
    },
    statementFlow: {
      label: 'Five Core Laws:',
      subtitle: 'for $x, y \\in \\mathbb{R}$ and $n \\in \\mathbb{Z}$',
      rows: [
        {
          badge: '(1)',
          title: 'Integer Shift',
          parts: [
            { type: 'pill', math: '\\lfloor x + n \\rfloor = \\lfloor x \\rfloor + n', tone: 'blue' },
            { type: 'connector', text: '·' },
            { type: 'pill', math: '\\lceil x + n \\rceil = \\lceil x \\rceil + n', tone: 'blue' },
            { type: 'connector', text: '·' },
            { type: 'pill', math: '\\{x + n\\} = \\{x\\}', tone: 'green' },
          ],
        },
        {
          badge: '(2)',
          title: 'Reflection & Duality',
          highlight: true,
          parts: [
            { type: 'pill', math: '\\lceil x \\rceil = -\\lfloor -x \\rfloor', tone: 'gold' },
            { type: 'connector', text: '&' },
            { type: 'pill', math: '\\lfloor x \\rfloor + \\lfloor -x \\rfloor = \\begin{cases} 0 & x \\in \\mathbb{Z} \\\\ -1 & x \\notin \\mathbb{Z} \\end{cases}', tone: 'violet' },
          ],
        },
        {
          badge: '(3)',
          title: 'Monotonicity',
          parts: [
            { type: 'pill', math: 'x \\le y', tone: 'blue' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: '\\lfloor x \\rfloor \\le \\lfloor y \\rfloor \\;\\land\\; \\lceil x \\rceil \\le \\lceil y \\rceil', tone: 'green' },
          ],
        },
        {
          badge: '(4)',
          title: 'Sum & Product Bounds',
          highlight: true,
          parts: [
            { type: 'pill', math: '\\lfloor x + y \\rfloor = \\lfloor x \\rfloor + \\lfloor y \\rfloor + \\lfloor \\{x\\} + \\{y\\} \\rfloor', tone: 'green' },
            { type: 'connector', text: '&' },
            { type: 'pill', math: 'x, y \\ge 0 \\Rightarrow \\lfloor x \\rfloor \\lfloor y \\rfloor \\le \\lfloor xy \\rfloor', tone: 'gold' },
          ],
        },
        {
          badge: '(5)',
          title: 'Nearest Integer',
          parts: [
            { type: 'pill', math: '\\left\\lfloor x + \\tfrac{1}{2} \\right\\rfloor', tone: 'violet' },
            { type: 'connector', text: 'equals nearest integer to $x$ (half-integers round up)', tone: 'accent' },
          ],
        },
      ],
      caption: 'Likewise $\\{x\\} + \\{-x\\} = 0$ for $x \\in \\mathbb{Z}$ and $1$ for $x \\notin \\mathbb{Z}$, while ceiling is subadditive: $\\lceil x \\rceil + \\lceil y \\rceil - 1 \\le \\lceil x + y \\rceil \\le \\lceil x \\rceil + \\lceil y \\rceil$.',
    },
    visualLab: {
      kind: 'property-grid',
      heading: 'Six concrete witnesses for Theorem 7.2',
      cards: [
        {
          math: '\\lfloor -1.4 + 5 \\rfloor = 3 = (-2) + 5',
          label: 'Integer shift pulls $+5$ out cleanly while $\\{-1.4\\} = \\{3.6\\} = 0.6$.',
          tone: 'blue',
        },
        {
          math: '\\lceil -3.2 \\rceil = -3 = -\\lfloor 3.2 \\rfloor',
          label: 'Ceiling duality converts any ceiling identity into a floor identity.',
          tone: 'gold',
        },
        {
          math: '\\lfloor 4.6 \\rfloor + \\lfloor -4.6 \\rfloor = 4 + (-5) = -1',
          label: 'Non-integer reflection loses $1$ because $\\{4.6\\} + \\{-4.6\\} = 0.6 + 0.4 = 1$.',
          tone: 'violet',
        },
        {
          math: '\\lfloor 1.7 + 2.6 \\rfloor = 4 = 1 + 2 + 1',
          label: 'Carry $+1$ occurs here since $\\{1.7\\} + \\{2.6\\} = 0.7 + 0.6 = 1.3 \\ge 1$.',
          tone: 'green',
        },
        {
          math: '\\lfloor (-1.4) + (-0.8) \\rfloor = -3 = (-2) + (-1) + 0',
          label: 'No carry here because $\\{-1.4\\} + \\{-0.8\\} = 0.6 + 0.2 = 0.8 < 1$.',
          tone: 'blue',
        },
        {
          math: '\\lfloor 4.6 + 0.5 \\rfloor = 5, \\quad \\lfloor -3.4 + 0.5 \\rfloor = -3',
          label: 'Adding $\\tfrac{1}{2}$ before flooring rounds both $4.6$ and $-3.4$ to their nearest integers.',
          tone: 'red',
        },
      ],
    },
    example: {
      heading: 'Track the carry term $\\lfloor \\{x\\} + \\{y\\} \\rfloor$ on positive vs. negative pairs:',
      setupMath: '\\text{Pair A: } (1.7, 2.6) \\qquad \\text{vs.} \\qquad \\text{Pair B: } (-1.4, -0.8)',
      branches: [
        {
          pillMath: '\\{1.7\\} + \\{2.6\\} = 0.7 + 0.6 = 1.3 \\ge 1 \\implies \\lfloor 4.3 \\rfloor = 1 + 2 + 1 = 4',
          pillTone: 'green',
          label: 'Pair A carries $+1$; ceiling dual gives $\\lceil 4.3 \\rceil = 5 = 2 + 3 + 0$',
        },
        {
          pillMath: '\\{-1.4\\} + \\{-0.8\\} = 0.6 + 0.2 = 0.8 < 1 \\implies \\lfloor -2.2 \\rfloor = (-2) + (-1) + 0 = -3',
          pillTone: 'blue',
          label: 'Pair B has no floor carry, so ceiling drops by $1$: $\\lceil -2.2 \\rceil = -2 = (-1) + 0 - 1$',
        },
      ],
      conclusion: {
        connector: 'confirm',
        pillMath: '\\lfloor x + y \\rfloor - \\lfloor x \\rfloor - \\lfloor y \\rfloor \\in \\{0, 1\\}',
        pillTone: 'gold',
      },
      interactiveCheck: {
        promptText: 'For $x = -2.35$ and $y = 5.85$, compute the carry term $\\lfloor x + y \\rfloor - \\lfloor x \\rfloor - \\lfloor y \\rfloor$:',
        inputPrefix: 'carry $=$',
        acceptedAnswers: ['1'],
        correctFeedback: 'Correct: $\\lfloor -2.35 \\rfloor = -3$ ($\\{-2.35\\} = 0.65$) and $\\lfloor 5.85 \\rfloor = 5$ ($\\{5.85\\} = 0.85$). Since $0.65 + 0.85 = 1.50 \\ge 1$, the carry is $1$, matching $\\lfloor 3.50 \\rfloor - (-3) - 5 = 1$.',
        wrongFeedback: 'Compute $\\lfloor -2.35 \\rfloor = -3$ carefully, then evaluate $\\lfloor 3.50 \\rfloor - (-3) - 5$ (or add $\\{-2.35\\} = 0.65$ and $\\{5.85\\} = 0.85$).',
        revealAnswer: 'Answer: $1$. Since $\\lfloor -2.35 \\rfloor = -3$, $\\lfloor 5.85 \\rfloor = 5$, and $\\lfloor 3.50 \\rfloor = 3$, the carry equals $3 - (-3) - 5 = 1$.',
      },
    },
    proof: {
      eyebrow: 'Canonical Split $x = \\lfloor x \\rfloor + \\{x\\}$ (Def 7.1)',
      title: 'Proof of the Five Fundamental Floor and Ceiling Laws',
      tone: 'green',
      steps: [
        {
          heading: '1. Prove integer-shift invariance, ceiling duality, and reflection',
          whyMove: 'Translate or negate the defining double inequality from Def 7.1 so every identity reduces to checking that the shifted integer bounds the target expression.',
          lines: [
            {
              math: '\\lfloor x \\rfloor \\le x < \\lfloor x \\rfloor + 1 \\iff \\lfloor x \\rfloor + n \\le x + n < (\\lfloor x \\rfloor + n) + 1',
              reason: 'Adding integer $n$ preserves strictness and pins $\\lfloor x + n \\rfloor = \\lfloor x \\rfloor + n$, whence $\\{x + n\\} = \\{x\\}$.',
            },
            {
              math: '\\lceil x \\rceil - 1 < x \\le \\lceil x \\rceil \\iff -\\lceil x \\rceil \\le -x < -\\lceil x \\rceil + 1 \\iff \\lfloor -x \\rfloor = -\\lceil x \\rceil',
              reason: 'Multiplying the ceiling inequality by $-1$ proves $\\lceil x \\rceil = -\\lfloor -x \\rfloor$, which also gives $\\lceil x + n \\rceil = -\\lfloor -x - n \\rfloor = \\lceil x \\rceil + n$.',
              highlight: true,
            },
            {
              math: 'x \\notin \\mathbb{Z} \\implies -x = (-\\lfloor x \\rfloor - 1) + (1 - \\{x\\}),\\; 1 - \\{x\\} \\in (0, 1) \\implies \\lfloor x \\rfloor + \\lfloor -x \\rfloor = -1',
              reason: 'When $x \\in \\mathbb{Z}$ both sums equal $0$; when $x \\notin \\mathbb{Z}$, borrowing $1$ produces $\\lfloor -x \\rfloor = -\\lfloor x \\rfloor - 1$ and $\\{x\\} + \\{-x\\} = 1$.',
            },
          ],
        },
        {
          heading: '2. Prove monotonicity and superadditivity (plus ceiling subadditivity)',
          whyMove: 'Combine $x = \\lfloor x \\rfloor + \\{x\\}$ and $y = \\lfloor y \\rfloor + \\{y\\}$ so the integer sum exits the floor and the carry sits inside $[0, 2)$.',
          lines: [
            {
              math: 'x \\le y \\implies \\lfloor x \\rfloor \\le x \\le y \\implies \\lfloor x \\rfloor \\le \\lfloor y \\rfloor',
              reason: 'Because $\\lfloor x \\rfloor$ is an integer not exceeding $y$, it cannot exceed the greatest integer $\\le y$; duality gives $\\lceil x \\rceil \\le \\lceil y \\rceil$.',
            },
            {
              math: '\\lfloor x + y \\rfloor = \\lfloor (\\lfloor x \\rfloor + \\lfloor y \\rfloor) + (\\{x\\} + \\{y\\}) \\rfloor = \\lfloor x \\rfloor + \\lfloor y \\rfloor + \\lfloor \\{x\\} + \\{y\\} \\rfloor',
              reason: 'Integer-shift invariance pulls out $\\lfloor x \\rfloor + \\lfloor y \\rfloor$, and $0 \\le \\{x\\} + \\{y\\} < 2$ restricts $\\lfloor \\{x\\} + \\{y\\} \\rfloor$ to $\\{0, 1\\}$.',
              highlight: true,
            },
            {
              math: '\\lceil x + y \\rceil = -\\lfloor -x - y \\rfloor \\in \\bigl\\{\\lceil x \\rceil + \\lceil y \\rceil - 1,\\; \\lceil x \\rceil + \\lceil y \\rceil\\bigr\\}',
              reason: 'Applying superadditivity to $-x, -y$ and negating flips both bounds into ceiling subadditivity.',
            },
          ],
        },
        {
          heading: '3. Prove nonnegative product inequality and nearest-integer rounding',
          whyMove: 'Expand $xy$ via canonical splits when $x, y \\ge 0$ so all cross-terms are nonnegative, and split $\\{x\\}$ at $\\tfrac{1}{2}$ for rounding.',
          lines: [
            {
              math: 'x, y \\ge 0 \\implies \\lfloor x \\rfloor, \\lfloor y \\rfloor, \\{x\\}, \\{y\\} \\ge 0 \\implies xy \\ge \\lfloor x \\rfloor \\lfloor y \\rfloor \\implies \\lfloor xy \\rfloor \\ge \\lfloor x \\rfloor \\lfloor y \\rfloor',
              reason: 'Because $\\lfloor x \\rfloor \\lfloor y \\rfloor$ is an integer $\\le xy$, monotonicity pins $\\lfloor x \\rfloor \\lfloor y \\rfloor \\le \\lfloor xy \\rfloor$.',
            },
            {
              math: '\\left\\lfloor x + \\tfrac{1}{2} \\right\\rfloor = \\lfloor x \\rfloor + \\left\\lfloor \\{x\\} + \\tfrac{1}{2} \\right\\rfloor = \\begin{cases} \\lfloor x \\rfloor & \\{x\\} < \\tfrac{1}{2}, \\\\ \\lfloor x \\rfloor + 1 & \\{x\\} \\ge \\tfrac{1}{2} \\end{cases}',
              reason: 'When $\\{x\\} < \\tfrac{1}{2}$, $x$ is closer to $\\lfloor x \\rfloor$; when $\\{x\\} \\ge \\tfrac{1}{2}$, $x$ is closer to (or equidistant from) $\\lfloor x \\rfloor + 1$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm72-ceil-sub',
        label: 'Why ceiling flips direction:',
        prompt: 'Why is ceiling subadditive ($\\lceil x + y \\rceil \\le \\lceil x \\rceil + \\lceil y \\rceil$) whereas floor is superadditive ($\\lfloor x + y \\rfloor \\ge \\lfloor x \\rfloor + \\lfloor y \\rfloor$)?',
        answer: 'Negating an inequality reverses its direction: applying $\\lfloor (-x) + (-y) \\rfloor \\ge \\lfloor -x \\rfloor + \\lfloor -y \\rfloor$ and multiplying by $-1$ turns $-\\lfloor -(x + y) \\rfloor \\le (-\\lfloor -x \\rfloor) + (-\\lfloor -y \\rfloor)$, which by duality is $\\lceil x + y \\rceil \\le \\lceil x \\rceil + \\lceil y \\rceil$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: why does $\\lfloor x \\rfloor \\lfloor y \\rfloor \\le \\lfloor xy \\rfloor$ fail for negative numbers such as $x = -1.2, y = -1.4$?',
      answer: 'When $x < 0$ and $y < 0$, flooring moves both numbers farther from zero: $\\lfloor -1.2 \\rfloor = -2$ and $\\lfloor -1.4 \\rfloor = -2$, whose product is $(-2)(-2) = 4$, whereas $xy = 1.68$ has floor $\\lfloor 1.68 \\rfloor = 1 < 4$.',
    },
  },

  '7/lem-7.3': {
    intuition: {
      kind: 'key-tip',
      text: 'Discarding the fractional part $\\{x\\} < 1$ before dividing by a positive integer $n$ can never jump past a multiple of $n$, because consecutive multiples of $n$ are integers spaced $n$ apart. That same integer-boundary check makes counting integers in any half-open interval $(u, v]$ equal to $\\lfloor v \\rfloor - \\lfloor u \\rfloor$.',
    },
    statementFlow: {
      label: 'Two Structural Tools:',
      subtitle: 'for $x, u, v \\in \\mathbb{R}$ ($u \\le v$), $n \\in \\mathbb{Z}_{>0}$, and $a, b \\in \\mathbb{Z}$ ($a \\le b$)',
      rows: [
        {
          badge: '(1)',
          title: 'Nesting Collapse',
          highlight: true,
          parts: [
            { type: 'pill', math: '\\left\\lfloor \\frac{\\lfloor x \\rfloor}{n} \\right\\rfloor = \\left\\lfloor \\frac{x}{n} \\right\\rfloor', tone: 'blue' },
            { type: 'connector', text: '&' },
            { type: 'pill', math: '\\left\\lceil \\frac{\\lceil x \\rceil}{n} \\right\\rceil = \\left\\lceil \\frac{x}{n} \\right\\rceil', tone: 'green' },
          ],
        },
        {
          badge: '(2)',
          title: 'Interval & Multiple Counting',
          highlight: true,
          parts: [
            { type: 'pill', math: '\\bigl|\\mathbb{Z} \\cap (u, v]\\bigr| = \\lfloor v \\rfloor - \\lfloor u \\rfloor', tone: 'gold' },
            { type: 'connector', text: 'gives', tone: 'accent' },
            { type: 'pill', math: '\\bigl|n\\mathbb{Z} \\cap [a, b]\\bigr| = \\left\\lfloor \\frac{b}{n} \\right\\rfloor - \\left\\lfloor \\frac{a - 1}{n} \\right\\rfloor', tone: 'violet' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Verifying nesting collapse (including negative inputs) and interval counts',
      caption: 'Every collapse holds because multiples of $n \\in \\mathbb{Z}_{>0}$ (and perfect squares for $\\sqrt{x}$) are integers.',
      headers: ['Case', 'Input', 'Nested / formula value', 'Direct value', 'Why boundaries agree'],
      rows: [
        { cells: ['Floor nesting ($x > 0$)', '$x = 37.8,\\; n = 6$', '$\\lfloor \\lfloor 37.8 \\rfloor / 6 \\rfloor = \\lfloor 37/6 \\rfloor = 6$', '$\\lfloor 37.8/6 \\rfloor = \\lfloor 6.3 \\rfloor = 6$', 'Both sit in $[36, 42)$'] },
        { cells: ['Floor nesting ($x < 0$)', '$x = -17.3,\\; n = 4$', '$\\lfloor \\lfloor -17.3 \\rfloor / 4 \\rfloor = \\lfloor -18/4 \\rfloor = -5$', '$\\lfloor -17.3/4 \\rfloor = \\lfloor -4.325 \\rfloor = -5$', 'Both sit in $[-20, -16)$'], highlight: true },
        { cells: ['Ceiling nesting', '$x = 41.2,\\; n = 6$', '$\\lceil \\lceil 41.2 \\rceil / 6 \\rceil = \\lceil 42/6 \\rceil = 7$', '$\\lceil 41.2/6 \\rceil = \\lceil 6.86\\dots \\rceil = 7$', 'Both sit in $(36, 42]$'] },
        { cells: ['Square-root nesting', '$x = 29.8$', '$\\lfloor \\sqrt{\\lfloor 29.8 \\rfloor} \\rfloor = \\lfloor \\sqrt{29} \\rfloor = 5$', '$5 < \\sqrt{29.8} < 6 \\implies \\lfloor \\sqrt{29.8} \\rfloor = 5$', 'Both sit in $[25, 36)$'] },
        { cells: ['Multiples in $[a, b]$', 'Multiples of $9$ in $\\{72, \\dots, 310\\}$', '$\\lfloor 310/9 \\rfloor - \\lfloor 71/9 \\rfloor = 34 - 7 = 27$', '$8 \\cdot 9, 9 \\cdot 9, \\dots, 34 \\cdot 9$ ($27$ hits)', 'Using $a - 1 = 71$ retains $72$'], highlight: true },
      ],
      footer: 'Observe the negative check: $\\lfloor -17.3 \\rfloor = -18$ still satisfies $-20 \\le -18 < -16$, so nesting collapse requires no positivity assumption on $x$.',
    },
    example: {
      heading: 'Count multiples when the left endpoint is itself a multiple, and test ceiling collapse:',
      setupMath: '\\text{(a) multiples of } 9 \\text{ in } \\{72, 73, \\dots, 310\\}, \\qquad \\text{(b) } \\left\\lceil \\frac{\\lceil 41.2 \\rceil}{6} \\right\\rceil',
      branches: [
        {
          pillMath: '72 \\le 9k \\le 310 \\iff \\frac{71}{9} < k \\le \\frac{310}{9} \\implies \\left\\lfloor \\frac{310}{9} \\right\\rfloor - \\left\\lfloor \\frac{71}{9} \\right\\rfloor = 34 - 7 = 27',
          pillTone: 'blue',
          label: 'because $9 \\mid 72$, using $72 - 1 = 71$ keeps $k = 8$ ($9 \\cdot 8 = 72$) in the count',
        },
        {
          pillMath: '\\left\\lceil \\frac{\\lceil 41.2 \\rceil}{6} \\right\\rceil = \\left\\lceil \\frac{42}{6} \\right\\rceil = 7 = \\left\\lceil \\frac{41.2}{6} \\right\\rceil',
          pillTone: 'gold',
          label: 'stripping the inner ceiling leaves the result unchanged because $6 \\in \\mathbb{Z}_{>0}$',
        },
      ],
      conclusion: {
        connector: 'give',
        pillMath: '27 \\text{ multiples of } 9, \\qquad \\left\\lceil \\frac{\\lceil 41.2 \\rceil}{6} \\right\\rceil = 7',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'How many integers in $\\{48, 49, \\dots, 260\\}$ are divisible by $12$?',
        inputPrefix: 'count $=$',
        acceptedAnswers: ['18'],
        correctFeedback: 'Correct: $\\lfloor 260/12 \\rfloor - \\lfloor 47/12 \\rfloor = 21 - 3 = 18$ (the multiples $12 \\cdot 4, 12 \\cdot 5, \\dots, 12 \\cdot 21$).',
        wrongFeedback: 'Remember $12 \\mid 48$, so subtract $\\lfloor (48 - 1)/12 \\rfloor = \\lfloor 47/12 \\rfloor = 3$ from $\\lfloor 260/12 \\rfloor = 21$.',
        revealAnswer: 'Answer: $18$. By Lemma 7.3(2), the count is $\\lfloor 260/12 \\rfloor - \\lfloor 47/12 \\rfloor = 21 - 3 = 18$.',
      },
    },
    proof: {
      eyebrow: 'Universal Equivalence ($k \\le \\lfloor x \\rfloor \\iff k \\le x$ for $k \\in \\mathbb{Z}$)',
      title: 'Proof of Nesting Collapse and Interval Multiple Counting',
      tone: 'blue',
      steps: [
        {
          heading: '1. Strip the inner floor via the Universal Equivalence Principle',
          whyMove: 'Translate $\\lfloor x/n \\rfloor = k$ into integer bounds $kn \\le x < (k + 1)n$; because both endpoints are integers, $x$ and $\\lfloor x \\rfloor$ satisfy the exact same inequalities.',
          lines: [
            {
              math: 'k = \\left\\lfloor \\frac{x}{n} \\right\\rfloor \\iff k \\le \\frac{x}{n} < k + 1 \\iff kn \\le x < (k + 1)n',
              reason: 'Multiplying by $n > 0$ clears the denominator while preserving both inequality directions.',
            },
            {
              math: 'kn \\in \\mathbb{Z} \\implies (kn \\le x \\iff kn \\le \\lfloor x \\rfloor)',
              reason: 'Any integer at most $x$ is at most the greatest integer $\\lfloor x \\rfloor$ (and conversely $\\lfloor x \\rfloor \\le x$).',
            },
            {
              math: '(k + 1)n \\in \\mathbb{Z} \\implies (x < (k + 1)n \\iff \\lfloor x \\rfloor < (k + 1)n)',
              reason: 'If $\\lfloor x \\rfloor < (k + 1)n$, then $\\lfloor x \\rfloor \\le (k + 1)n - 1$, so $x < \\lfloor x \\rfloor + 1 \\le (k + 1)n$.',
              highlight: true,
            },
            {
              math: 'kn \\le \\lfloor x \\rfloor < (k + 1)n \\iff k \\le \\frac{\\lfloor x \\rfloor}{n} < k + 1 \\iff \\left\\lfloor \\frac{\\lfloor x \\rfloor}{n} \\right\\rfloor = k',
              reason: 'Dividing back by $n > 0$ proves $\\lfloor \\lfloor x \\rfloor / n \\rfloor = \\lfloor x / n \\rfloor$ for every $x \\in \\mathbb{R}$ and $n \\in \\mathbb{Z}_{>0}$.',
            },
          ],
        },
        {
          heading: '2. Deduce ceiling nesting collapse by reflection duality',
          whyMove: 'Rewrite both ceilings using $\\lceil x \\rceil = -\\lfloor -x \\rfloor$ (Thm 7.2(2)) so the floor result applies directly to $-x$.',
          lines: [
            {
              math: '\\left\\lceil \\frac{\\lceil x \\rceil}{n} \\right\\rceil = -\\left\\lfloor \\frac{-\\lceil x \\rceil}{n} \\right\\rfloor = -\\left\\lfloor \\frac{\\lfloor -x \\rfloor}{n} \\right\\rfloor',
              reason: 'Applying Thm 7.2(2) twice turns the outer and inner ceilings into floors of $-x$.',
            },
            {
              math: '-\\left\\lfloor \\frac{\\lfloor -x \\rfloor}{n} \\right\\rfloor = -\\left\\lfloor \\frac{-x}{n} \\right\\rfloor = \\left\\lceil \\frac{x}{n} \\right\\rceil',
              reason: 'Step 1 strips the inner floor on $-x$, and one final reflection restores the ceiling.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Count integers in $(u, v]$ and multiples of $n$ in $\\{a, \\dots, b\\}$',
          whyMove: 'Convert the strict left bound $u < k$ for an integer $k \\in (u, v]$ into $\\lfloor u \\rfloor + 1 \\le k$ so the integers form a consecutive block.',
          lines: [
            {
              math: 'k \\in \\mathbb{Z} \\cap (u, v] \\iff u < k \\le v \\iff \\lfloor u \\rfloor + 1 \\le k \\le \\lfloor v \\rfloor',
              reason: 'An integer exceeds $u$ iff it is at least $\\lfloor u \\rfloor + 1$, and lies at most $v$ iff it is at most $\\lfloor v \\rfloor$.',
            },
            {
              math: '\\bigl|\\mathbb{Z} \\cap (u, v]\\bigr| = \\lfloor v \\rfloor - (\\lfloor u \\rfloor + 1) + 1 = \\lfloor v \\rfloor - \\lfloor u \\rfloor',
              reason: 'Even if $\\lfloor u \\rfloor = \\lfloor v \\rfloor$, the interval contains $0 = \\lfloor v \\rfloor - \\lfloor u \\rfloor$ integers.',
              highlight: true,
            },
            {
              math: 'a \\le kn \\le b \\iff a - 1 < kn \\le b \\iff \\frac{a - 1}{n} < k \\le \\frac{b}{n} \\implies \\text{count} = \\left\\lfloor \\frac{b}{n} \\right\\rfloor - \\left\\lfloor \\frac{a - 1}{n} \\right\\rfloor',
              reason: 'Because $a$ and $kn$ are integers, shifting $a \\le kn$ to $a - 1 < kn$ turns the closed range into a half-open $(u, v]$ count.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-lem73-sqrt',
        label: 'Extending the same principle:',
        prompt: 'How does the exact same Universal Equivalence argument prove $\\lfloor \\sqrt{\\lfloor x \\rfloor} \\rfloor = \\lfloor \\sqrt{x} \\rfloor$ for every real $x \\ge 0$?',
        answer: 'For any integer $k \\ge 0$, we have $k = \\lfloor \\sqrt{x} \\rfloor \\iff k^2 \\le x < (k + 1)^2$. Since both $k^2$ and $(k + 1)^2$ are integers, $x$ satisfies those bounds if and only if $\\lfloor x \\rfloor$ satisfies $k^2 \\le \\lfloor x \\rfloor < (k + 1)^2$, which is equivalent to $\\lfloor \\sqrt{\\lfloor x \\rfloor} \\rfloor = k$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: why must the divisor $n$ be a positive integer in $\\lfloor \\lfloor x \\rfloor / n \\rfloor = \\lfloor x / n \\rfloor$? Test $x = 4.6$ and $r = 1.5$.',
      answer: 'At $x = 4.6$ and $r = 1.5$, we get $\\lfloor \\lfloor 4.6 \\rfloor / 1.5 \\rfloor = \\lfloor 4 / 1.5 \\rfloor = 2$, whereas $\\lfloor 4.6 / 1.5 \\rfloor = \\lfloor 3.06\\dots \\rfloor = 3$. Because $3 \\cdot 1.5 = 4.5$ is not an integer, discarding $\\{4.6\\} = 0.6$ crosses the non-integer threshold $4.5$.',
    },
  },

  '7/thm-7.4': {
    intuition: {
      kind: 'basic',
      text: 'Rather than factoring each integer $1, 2, \\dots, n$ one by one to find $v_p(n!)$, count horizontally by layers of divisibility: every multiple of $p$ contributes one factor of $p$, every multiple of $p^2$ contributes a second, every multiple of $p^3$ a third, and nesting collapse lets you compute each layer by dividing the previous quotient by $p$.',
    },
    statementFlow: {
      label: 'Legendre’s Formula:',
      subtitle: 'for a prime $p$ and any positive integer $n \\in \\mathbb{Z}_{>0}$',
      rows: [
        {
          badge: 'Sum',
          title: 'Finite Prime-Power Floor Series',
          highlight: true,
          parts: [
            { type: 'pill', math: 'v_p(n!) = \\sum_{k=1}^{\\infty} \\left\\lfloor \\frac{n}{p^k} \\right\\rfloor', tone: 'green' },
            { type: 'connector', text: '(terminates once $p^k > n$)', tone: 'accent' },
          ],
        },
        {
          badge: 'Iterate',
          title: 'Fast Quotient Collapse (Lem 7.3)',
          parts: [
            { type: 'pill', math: 'm_0 = n', tone: 'blue' },
            { type: 'connector', text: '→' },
            { type: 'pill', math: 'm_k = \\left\\lfloor \\frac{m_{k-1}}{p} \\right\\rfloor = \\left\\lfloor \\frac{n}{p^k} \\right\\rfloor \\; (k \\ge 1)', tone: 'gold' },
            { type: 'connector', text: 'gives', tone: 'accent' },
            { type: 'pill', math: 'v_p(n!) = \\sum_{k \\ge 1} m_k', tone: 'violet' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'step-ladder',
      heading: 'Iterated nesting collapse for $v_2(50!)$ (dividing repeatedly by $p = 2$)',
      caption: 'Discard the remainder at each division and sum every nonzero quotient after $m_0 = 50$.',
      arrowLabel: '$\\lfloor \\cdot / 2 \\rfloor$',
      nodes: [
        { math: 'm_0 = 50', sublabel: 'start $n = 50$', tone: 'blue' },
        { math: 'm_1 = 25', sublabel: '$\\lfloor 50/2 \\rfloor$', tone: 'green' },
        { math: 'm_2 = 12', sublabel: '$\\lfloor 25/2 \\rfloor$', tone: 'green' },
        { math: 'm_3 = 6', sublabel: '$\\lfloor 12/2 \\rfloor$', tone: 'gold' },
        { math: 'm_4 = 3', sublabel: '$\\lfloor 6/2 \\rfloor$', tone: 'gold' },
        { math: 'm_5 = 1', sublabel: '$\\lfloor 3/2 \\rfloor$', tone: 'violet' },
        { math: 'm_6 = 0', sublabel: 'stop', tone: 'red' },
      ],
      footer: 'Summing the five nonzero quotients gives $v_2(50!) = 25 + 12 + 6 + 3 + 1 = 47$ without ever computing $2^5 = 32$.',
    },
    example: {
      heading: 'Compute $v_7(200!)$ by direct prime powers and by iterated division:',
      setupMath: 'n = 200, \\qquad p = 7 \\qquad (7^1 = 7,\\; 7^2 = 49,\\; 7^3 = 343 > 200)',
      branches: [
        {
          pillMath: '\\left\\lfloor \\frac{200}{7} \\right\\rfloor + \\left\\lfloor \\frac{200}{49} \\right\\rfloor + \\left\\lfloor \\frac{200}{343} \\right\\rfloor = 28 + 4 + 0 = 32',
          pillTone: 'blue',
          label: 'direct floor sum over powers of $7$ stops at $k = 2$',
        },
        {
          pillMath: '200 \\xrightarrow{\\lfloor \\cdot / 7 \\rfloor} 28 \\xrightarrow{\\lfloor \\cdot / 7 \\rfloor} 4 \\xrightarrow{\\lfloor \\cdot / 7 \\rfloor} 0 \\implies 28 + 4 = 32',
          pillTone: 'gold',
          label: 'iterated nesting collapse obtains the exact same quotients by dividing by $7$ alone',
        },
      ],
      conclusion: {
        connector: 'confirm',
        pillMath: 'v_7(200!) = 32',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'How many trailing zeros does $200!$ have in base $10$ (equivalently, what is $v_5(200!)$)?',
        inputPrefix: '$v_5(200!) =$',
        acceptedAnswers: ['49'],
        correctFeedback: 'Correct: dividing $200$ repeatedly by $5$ gives $40 \\to 8 \\to 1 \\to 0$, so $v_5(200!) = 40 + 8 + 1 = 49$ (and $v_2(200!) > 49$).',
        wrongFeedback: 'Apply iterated division by $5$: $m_1 = \\lfloor 200/5 \\rfloor = 40$, $m_2 = \\lfloor 40/5 \\rfloor$, $m_3 = \\lfloor m_2/5 \\rfloor$, then sum $m_1 + m_2 + m_3$.',
        revealAnswer: 'Answer: $49$. Iterated division by $5$ yields $40 + 8 + 1 = 49$, and since $v_2(200!) > v_5(200!)$, $200!$ ends in $49$ zeros.',
      },
    },
    proof: {
      eyebrow: 'Valuation Additivity (Thm 2.13(1)) + Double-Sum Swap + Nesting (Lem 7.3)',
      title: 'Floor-Nesting Proof of Legendre’s Factorial Formula',
      tone: 'green',
      steps: [
        {
          heading: '1. Rewrite $v_p(n!)$ as a double sum of divisibility indicators',
          whyMove: 'Break each factor’s valuation $v_p(j)$ ($1 \\le j \\le n$) into a sum of $1$s over all prime powers $p^k \\mid j$ so the order of summation can be inverted.',
          lines: [
            {
              math: 'v_p(n!) = v_p\\!\\left(\\prod_{j=1}^{n} j\\right) = \\sum_{j=1}^{n} v_p(j)',
              reason: 'Because $p$ is prime, $v_p$ converts multiplication into addition (Thm 2.13(1)).',
            },
            {
              math: 'v_p(j) = \\#\\{k \\ge 1 : p^k \\mid j\\} = \\sum_{\\substack{k \\ge 1 \\\\ p^k \\mid j}} 1 \\implies v_p(n!) = \\sum_{j=1}^{n} \\sum_{\\substack{k \\ge 1 \\\\ p^k \\mid j}} 1',
              reason: 'The condition $p^k \\mid j$ holds precisely for $k = 1, 2, \\dots, v_p(j)$, contributing $v_p(j)$ ones.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Interchange the sums and count multiples via Lemma 7.3(2)',
          whyMove: 'Group pairs $(j, k)$ by the exponent $k$ first so each inner sum counts multiples of $p^k$ in $\\{1, \\dots, n\\}$.',
          lines: [
            {
              math: 'v_p(n!) = \\sum_{k=1}^{\\infty} \\sum_{\\substack{1 \\le j \\le n \\\\ p^k \\mid j}} 1 = \\sum_{k=1}^{\\infty} \\left\\lfloor \\frac{n}{p^k} \\right\\rfloor',
              reason: 'By Lem 7.3(2), $\\{1, \\dots, n\\}$ contains $\\lfloor n / p^k \\rfloor$ multiples of $p^k$, and the sum is finite because $\\lfloor n / p^k \\rfloor = 0$ once $p^k > n$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Justify the iterative recurrence $m_k = \\lfloor m_{k-1}/p \\rfloor$ by induction',
          whyMove: 'Apply Lemma 7.3(1) inductively to avoid computing high powers $p^k$ when evaluating the sum by hand.',
          lines: [
            {
              math: 'm_0 = n = \\left\\lfloor \\frac{n}{p^0} \\right\\rfloor, \\qquad m_k := \\left\\lfloor \\frac{m_{k-1}}{p} \\right\\rfloor = \\left\\lfloor \\frac{\\lfloor n / p^{k-1} \\rfloor}{p} \\right\\rfloor',
              reason: 'At $k = 0$, $p^0 = 1$ gives $\\lfloor n / p^0 \\rfloor = \\lfloor n \\rfloor = n = m_0$; for $k \\ge 1$, the inductive hypothesis substitutes $m_{k-1} = \\lfloor n / p^{k-1} \\rfloor$.',
            },
            {
              math: '\\left\\lfloor \\frac{\\lfloor n / p^{k-1} \\rfloor}{p} \\right\\rfloor \\xrightarrow{\\text{Lem 7.3(1)}} \\left\\lfloor \\frac{n / p^{k-1}}{p} \\right\\rfloor = \\left\\lfloor \\frac{n}{p^k} \\right\\rfloor',
              reason: 'Since $p \\in \\mathbb{Z}_{>0}$, nesting collapse strips the inner floor cleanly at every step.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm74-zeros',
        label: 'Why $5$ controls trailing zeros:',
        prompt: 'Why does the number of trailing zeros of $n!$ always equal $v_5(n!)$ without needing to check $v_2(n!)$ separately?',
        answer: 'For every $k \\ge 1$, $2^k < 5^k$ implies $n / 2^k \\ge n / 5^k$, so $\\lfloor n / 2^k \\rfloor \\ge \\lfloor n / 5^k \\rfloor$ term by term. Summing over $k \\ge 1$ guarantees $v_2(n!) \\ge v_5(n!)$, so $\\min(v_2(n!), v_5(n!)) = v_5(n!)$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: why does $\\sum_{k \\ge 1} \\lfloor 12 / 6^k \\rfloor = 2$ fail to give the highest power of $6$ dividing $12!$?',
      answer: 'Because $6 = 2 \\cdot 3$ is composite, factors of $2$ and $3$ from separate integers (such as $2 \\cdot 3$ or $4 \\cdot 9$) combine into factors of $6$ that are not multiples of $6$. Computing prime valuations gives $v_2(12!) = 6 + 3 + 1 = 10$ and $v_3(12!) = 4 + 1 = 5$, so $6^5 \\parallel 12!$, not $6^2$.',
    },
  },

  '7/lem-7.6': {
    intuition: {
      kind: 'basic',
      text: 'Pairing $kp/q$ with its mirror image $(q - k)p/q = p - kp/q$ pulls the integer $p$ outside the floor and leaves the reflection pair $\\lfloor kp/q \\rfloor + \\lfloor -kp/q \\rfloor$. Whenever $kp/q$ is not an integer, the two fractional parts sum to $1$ and lower the pair to $p - 1$; whenever $q \\mid kp$, no fractional part is lost and the pair hits $p$.',
    },
    statementFlow: {
      label: 'Rational Reflection Pair:',
      subtitle: 'for $x \\in \\mathbb{R}$, $p, q \\in \\mathbb{Z}_{>0}$, and $k \\in \\{1, \\dots, q - 1\\}$',
      rows: [
        {
          badge: '(1)',
          title: 'Unit-Span Form',
          parts: [
            { type: 'pill', math: '\\left\\lfloor \\frac{x}{p} \\right\\rfloor + \\left\\lfloor \\frac{p - x}{p} \\right\\rfloor = \\begin{cases} 1 & x/p \\in \\mathbb{Z} \\\\ 0 & x/p \\notin \\mathbb{Z} \\end{cases}', tone: 'blue' },
          ],
        },
        {
          badge: '(2)',
          title: 'Gauss-Pair Form',
          highlight: true,
          parts: [
            { type: 'pill', math: '\\left\\lfloor \\frac{kp}{q} \\right\\rfloor + \\left\\lfloor \\frac{(q - k)p}{q} \\right\\rfloor = \\begin{cases} p & q \\mid kp \\\\ p - 1 & q \\nmid kp \\end{cases}', tone: 'green' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Pairing $k$ with $8 - k$ for $p = 6, q = 8$ ($d = \\gcd(6, 8) = 2$)',
      caption: 'Every non-integer pair sums to $p - 1 = 5$; the single hit $k = 4$ where $8 \\mid 6k$ jumps up to $p = 6$.',
      headers: ['Index $k$', '$\\lfloor 6k/8 \\rfloor$', '$\\lfloor 6(8 - k)/8 \\rfloor$', 'Pair sum', 'Divisibility check $8 \\mid 6k$'],
      rows: [
        { cells: ['$k = 1$', '$\\lfloor 6/8 \\rfloor = 0$', '$\\lfloor 42/8 \\rfloor = 5$', '$5$', '$8 \\nmid 6$ ($p - 1$)'] },
        { cells: ['$k = 2$', '$\\lfloor 12/8 \\rfloor = 1$', '$\\lfloor 36/8 \\rfloor = 4$', '$5$', '$8 \\nmid 12$ ($p - 1$)'] },
        { cells: ['$k = 3$', '$\\lfloor 18/8 \\rfloor = 2$', '$\\lfloor 30/8 \\rfloor = 3$', '$5$', '$8 \\nmid 18$ ($p - 1$)'] },
        { cells: ['$k = 4$', '$\\lfloor 24/8 \\rfloor = 3$', '$\\lfloor 24/8 \\rfloor = 3$', '$6$', '$8 \\mid 24$ (jumps to $p = 6$)'], highlight: true },
        { cells: ['$k = 5$', '$\\lfloor 30/8 \\rfloor = 3$', '$\\lfloor 18/8 \\rfloor = 2$', '$5$', '$8 \\nmid 30$ ($p - 1$)'] },
        { cells: ['$k = 6$', '$\\lfloor 36/8 \\rfloor = 4$', '$\\lfloor 12/8 \\rfloor = 1$', '$5$', '$8 \\nmid 36$ ($p - 1$)'] },
        { cells: ['$k = 7$', '$\\lfloor 42/8 \\rfloor = 5$', '$\\lfloor 6/8 \\rfloor = 0$', '$5$', '$8 \\nmid 42$ ($p - 1$)'] },
      ],
      footer: 'Summing all $7$ pair sums gives $2S = 6(5) + 1(6) = 36$, so $S = 18 = \\frac{(6 - 1)(8 - 1) + 2 - 1}{2}$, previewing Gauss’s Identity (Thm 7.7).',
    },
    example: {
      heading: 'Contrast a non-integer pair with an integer hit at $p = 9, q = 12$ ($d = 3$):',
      setupMath: 'p = 9,\\; q = 12,\\; d = \\gcd(9, 12) = 3 \\implies \\frac{q}{d} = 4',
      branches: [
        {
          pillMath: 'k = 3:\\; \\left\\lfloor \\frac{27}{12} \\right\\rfloor + \\left\\lfloor \\frac{81}{12} \\right\\rfloor = 2 + 6 = 8 = p - 1',
          pillTone: 'blue',
          label: 'since $12 \\nmid 27$, the fractional parts $\\frac{1}{4} + \\frac{3}{4} = 1$ drop the sum to $p - 1 = 8$',
        },
        {
          pillMath: 'k = 4:\\; \\left\\lfloor \\frac{36}{12} \\right\\rfloor + \\left\\lfloor \\frac{72}{12} \\right\\rfloor = 3 + 6 = 9 = p',
          pillTone: 'gold',
          label: 'since $12 \\mid 36$, both fractions are integers and the pair hits $p = 9$ (as does $k = 8$)',
        },
      ],
      conclusion: {
        connector: 'show',
        pillMath: 'k = 3 \\mapsto 8 \\; (p - 1), \\qquad k = 4 \\mapsto 9 \\; (p)',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'For $p = 10$ and $q = 15$, how many indices $k \\in \\{1, 2, \\dots, 14\\}$ yield the higher pair sum $\\lfloor 10k/15 \\rfloor + \\lfloor 10(15 - k)/15 \\rfloor = 10$?',
        inputPrefix: 'hits $=$',
        acceptedAnswers: ['4'],
        correctFeedback: 'Correct: $d = \\gcd(10, 15) = 5$, so $15 \\mid 10k \\iff 3 \\mid k$, giving $d - 1 = 4$ hits ($k \\in \\{3, 6, 9, 12\\}$).',
        wrongFeedback: 'Reduce $10k/15 = 2k/3$ and count the multiples of $3$ inside $\\{1, 2, \\dots, 14\\}$ (equivalently, $\\gcd(10, 15) - 1$).',
        revealAnswer: 'Answer: $4$. Since $15 \\mid 10k \\iff 3 \\mid k$, the hits in $\\{1, \\dots, 14\\}$ are $k = 3, 6, 9, 12$, giving $\\gcd(10, 15) - 1 = 4$ hits.',
      },
    },
    proof: {
      eyebrow: 'Integer Shift + Reflection Identity (Thm 7.2(1)–(2))',
      title: 'Proof of Rational Floor Symmetry',
      tone: 'blue',
      steps: [
        {
          heading: '1. Pull $1$ out of $(p - x)/p$ to expose $\\lfloor x/p \\rfloor + \\lfloor -x/p \\rfloor$',
          whyMove: 'Separate the constant integer $1$ from $-x/p$ so Theorem 7.2’s reflection identity evaluates the sum in one move.',
          lines: [
            {
              math: '\\frac{p - x}{p} = 1 - \\frac{x}{p} \\xrightarrow{\\text{Thm 7.2(1)}} \\left\\lfloor \\frac{p - x}{p} \\right\\rfloor = 1 + \\left\\lfloor -\\frac{x}{p} \\right\\rfloor',
              reason: 'Integer-shift invariance pulls the integer $1$ straight outside the floor bracket.',
            },
            {
              math: '\\left\\lfloor \\frac{x}{p} \\right\\rfloor + \\left\\lfloor \\frac{p - x}{p} \\right\\rfloor = 1 + \\left\\lfloor \\frac{x}{p} \\right\\rfloor + \\left\\lfloor -\\frac{x}{p} \\right\\rfloor = \\begin{cases} 1 + 0 = 1 & x/p \\in \\mathbb{Z}, \\\\ 1 + (-1) = 0 & x/p \\notin \\mathbb{Z} \\end{cases}',
              reason: 'Applying Thm 7.2(2) directly to $x/p$ separates integers ($0$) from non-integers ($-1$).',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Pull $p$ out of $(q - k)p/q$ for positive integers $p, q$',
          whyMove: 'Split $(q - k)p/q$ into the integer $p$ minus $kp/q$ so the same reflection identity acts directly on $kp/q$.',
          lines: [
            {
              math: '\\frac{(q - k)p}{q} = p - \\frac{kp}{q} \\xrightarrow{\\text{Thm 7.2(1)}} \\left\\lfloor \\frac{(q - k)p}{q} \\right\\rfloor = p + \\left\\lfloor -\\frac{kp}{q} \\right\\rfloor',
              reason: 'Because $p \\in \\mathbb{Z}$, integer-shift invariance extracts $p$ cleanly from the second floor.',
            },
            {
              math: '\\left\\lfloor \\frac{kp}{q} \\right\\rfloor + \\left\\lfloor \\frac{(q - k)p}{q} \\right\\rfloor = p + \\left\\lfloor \\frac{kp}{q} \\right\\rfloor + \\left\\lfloor -\\frac{kp}{q} \\right\\rfloor',
              reason: 'The pair now equals $p$ plus the pure reflection sum of $kp/q$.',
            },
          ],
        },
        {
          heading: '3. Translate $kp/q \\in \\mathbb{Z}$ into divisibility $q \\mid kp$',
          whyMove: 'Interpret the integrality threshold $kp/q \\in \\mathbb{Z}$ in arithmetic terms so the number of jumps is controlled directly by $\\gcd(p, q)$.',
          lines: [
            {
              math: '\\frac{kp}{q} \\in \\mathbb{Z} \\iff q \\mid kp \\implies \\left\\lfloor \\frac{kp}{q} \\right\\rfloor + \\left\\lfloor \\frac{(q - k)p}{q} \\right\\rfloor = \\begin{cases} p & q \\mid kp, \\\\ p - 1 & q \\nmid kp \\end{cases}',
              reason: 'Thm 7.2(2) evaluates the reflection sum to $0$ when $q \\mid kp$ and $-1$ when $q \\nmid kp$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-lem76-count',
        label: 'Counting the jumps:',
        prompt: 'In terms of $d = \\gcd(p, q)$, how many indices $k \\in \\{1, \\dots, q - 1\\}$ satisfy $q \\mid kp$?',
        answer: 'Write $p = dp\'$ and $q = dq\'$ with $\\gcd(p\', q\') = 1$. Then $q \\mid kp \\iff q\' \\mid kp\' \\iff q\' \\mid k$ by Euclid’s Lemma (Thm 1.8(d)). Inside $\\{1, \\dots, dq\' - 1\\}$, the multiples of $q\'$ are $q\', 2q\', \\dots, (d - 1)q\'$, giving $d - 1$ hits.',
      },
    ],
    thinkPrompt: {
      question: 'Think: what happens to the pair formula $\\lfloor kp/q \\rfloor + \\lfloor (q - k)p/q \\rfloor$ if you allow the endpoints $k = 0$ or $k = q$?',
      answer: 'At $k = 0$ and $k = q$, we have $q \\mid 0$ and $q \\mid qp$, so the sum equals $0 + p = p$. Excluding $k = 0$ and $k = q$ restricts attention to interior lattice columns $1 \\le k \\le q - 1$ inside Gauss’s rectangle.',
    },
  },

  '7/thm-7.8': {
    intuition: {
      kind: 'basic',
      text: 'A summatory divisor sum $\\sum_{k=1}^n \\sum_{d \\mid k} f(d)$ visits every ordered divisor pair $(d, k)$ with $d \\mid k \\le n$ row by row along $k$. Swapping the order visits the exact same pairs column by column along $d$, and each $d$ appears once for every multiple $k \\le n$, contributing $f(d)\\lfloor n/d \\rfloor$.',
    },
    statementFlow: {
      label: 'Floor–Divisor Bridge:',
      subtitle: 'for any arithmetic function $f : \\mathbb{Z}_{>0} \\to \\mathbb{R}$, $F(k) = \\sum_{d \\mid k} f(d)$, and $n \\in \\mathbb{Z}_{>0}$',
      rows: [
        {
          badge: 'Bridge',
          title: 'General Summation Swap',
          highlight: true,
          parts: [
            { type: 'pill', math: '\\sum_{k=1}^{n} F(k) = \\sum_{k=1}^{n} \\sum_{d \\mid k} f(d)', tone: 'blue' },
            { type: 'connector', text: '=' },
            { type: 'pill', math: '\\sum_{d=1}^{n} f(d)\\left\\lfloor \\frac{n}{d} \\right\\rfloor', tone: 'green' },
          ],
        },
        {
          badge: '$\\tau, \\sigma$',
          title: 'Divisor Count & Sum',
          parts: [
            { type: 'pill', math: '\\sum_{k=1}^{n} \\tau(k) = \\sum_{d=1}^{n} \\left\\lfloor \\frac{n}{d} \\right\\rfloor', tone: 'gold' },
            { type: 'connector', text: '&' },
            { type: 'pill', math: '\\sum_{k=1}^{n} \\sigma(k) = \\sum_{d=1}^{n} d\\left\\lfloor \\frac{n}{d} \\right\\rfloor', tone: 'gold' },
          ],
        },
        {
          badge: '$\\varphi, \\mu$',
          title: 'Totient & Möbius Collapse',
          parts: [
            { type: 'pill', math: '\\sum_{d=1}^{n} \\varphi(d)\\left\\lfloor \\frac{n}{d} \\right\\rfloor = \\frac{n(n + 1)}{2}', tone: 'violet' },
            { type: 'connector', text: '&' },
            { type: 'pill', math: '\\sum_{d=1}^{n} \\mu(d)\\left\\lfloor \\frac{n}{d} \\right\\rfloor = 1', tone: 'violet' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Evaluating $\\sum_{k=1}^8 \\sigma(k)$ by grouping multiples of each divisor $d \\le 8$',
      caption: 'Instead of summing divisors of each $k$ ($1 + 3 + 4 + 7 + 6 + 12 + 8 + 15 = 56$), count how many times each $d$ appears.',
      headers: ['Divisor $d$', 'Multiples of $d$ in $\\{1, \\dots, 8\\}$', 'Count $\\lfloor 8/d \\rfloor$', 'Contribution $d\\lfloor 8/d \\rfloor$'],
      rows: [
        { cells: ['$1$', '$\\{1, 2, 3, 4, 5, 6, 7, 8\\}$', '$8$', '$1 \\cdot 8 = 8$'] },
        { cells: ['$2$', '$\\{2, 4, 6, 8\\}$', '$4$', '$2 \\cdot 4 = 8$'] },
        { cells: ['$3$', '$\\{3, 6\\}$', '$2$', '$3 \\cdot 2 = 6$'] },
        { cells: ['$4$', '$\\{4, 8\\}$', '$2$', '$4 \\cdot 2 = 8$'] },
        { cells: ['$5, 6, 7, 8$', '$\\{5\\}, \\{6\\}, \\{7\\}, \\{8\\}$', '$1$ each', '$5 + 6 + 7 + 8 = 26$'] },
        { cells: ['Total', 'All $(d, k)$ with $d \\mid k \\le 8$', '$\\sum \\tau(k) = 20$', '$8 + 8 + 6 + 8 + 26 = 56 = \\sum_{k=1}^8 \\sigma(k)$'], highlight: true },
      ],
      footer: 'Notice you read off both sums from the same table: summing the third column gives $\\sum_{k=1}^8 \\tau(k) = 20$, while summing the fourth gives $\\sum_{k=1}^8 \\sigma(k) = 56$.',
    },
    example: {
      heading: 'Verify both the divisor-sum and totient specializations of Theorem 7.8:',
      setupMath: '\\text{(a) } \\sum_{k=1}^{8} \\sigma(k) \\qquad \\text{and} \\qquad \\text{(b) } \\sum_{d=1}^{6} \\varphi(d)\\left\\lfloor \\frac{6}{d} \\right\\rfloor',
      branches: [
        {
          pillMath: '\\sum_{d=1}^{8} d\\left\\lfloor \\frac{8}{d} \\right\\rfloor = 1(8) + 2(4) + 3(2) + 4(2) + 5 + 6 + 7 + 8 = 56',
          pillTone: 'blue',
          label: 'matches $\\sigma(1) + \\dots + \\sigma(8) = 1 + 3 + 4 + 7 + 6 + 12 + 8 + 15 = 56$',
        },
        {
          pillMath: '\\sum_{d=1}^{6} \\varphi(d)\\left\\lfloor \\frac{6}{d} \\right\\rfloor = 1(6) + 1(3) + 2(2) + 2(1) + 4(1) + 2(1) = 21 = \\frac{6 \\cdot 7}{2}',
          pillTone: 'gold',
          label: 'since $\\sum_{d \\mid k} \\varphi(d) = k$ (Thm 5.9), the left side equals $\\sum_{k=1}^6 k = 21$',
        },
      ],
      conclusion: {
        connector: 'confirm',
        pillMath: '\\sum_{k=1}^{8} \\sigma(k) = 56, \\qquad \\sum_{d=1}^{6} \\varphi(d)\\left\\lfloor \\frac{6}{d} \\right\\rfloor = 21',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'Using Theorem 7.8 with $f(d) = d$, compute $\\sum_{k=1}^{5} \\sigma(k) = \\sum_{d=1}^{5} d\\left\\lfloor \\frac{5}{d} \\right\\rfloor$:',
        inputPrefix: 'sum $=$',
        acceptedAnswers: ['21'],
        correctFeedback: 'Correct: $1(5) + 2(2) + 3(1) + 4(1) + 5(1) = 5 + 4 + 3 + 4 + 5 = 21$ (matching $\\sigma(1) + \\dots + \\sigma(5) = 1 + 3 + 4 + 7 + 6 = 21$).',
        wrongFeedback: 'Compute $d \\lfloor 5/d \\rfloor$ for $d = 1, 2, 3, 4, 5$ (giving $5, 4, 3, 4, 5$) and add the five terms.',
        revealAnswer: 'Answer: $21$. Evaluating $1\\lfloor 5/1 \\rfloor + 2\\lfloor 5/2 \\rfloor + 3\\lfloor 5/3 \\rfloor + 4\\lfloor 5/4 \\rfloor + 5\\lfloor 5/5 \\rfloor = 5 + 4 + 3 + 4 + 5 = 21$.',
      },
    },
    proof: {
      eyebrow: 'Double-Sum Interchange + Multiple Counting (Lem 7.3(2))',
      title: 'Proof of the Floor–Divisor Summation Bridge',
      tone: 'green',
      steps: [
        {
          heading: '1. Expand $F(k)$ and interchange the order of summation',
          whyMove: 'View the double sum over all divisor pairs $(d, k) \\in \\mathbb{Z}_{>0}^2$ with $1 \\le d \\le k \\le n$ and $d \\mid k$ so grouping by $d$ instead of $k$ preserves the exact same terms.',
          lines: [
            {
              math: '\\sum_{k=1}^{n} F(k) = \\sum_{k=1}^{n} \\sum_{d \\mid k} f(d) = \\sum_{\\substack{1 \\le d \\le k \\le n \\\\ d \\mid k}} f(d)',
              reason: 'Every positive divisor $d$ of $k \\le n$ satisfies $1 \\le d \\le k \\le n$, so both sums traverse the exact same finite set of pairs $(d, k)$.',
            },
            {
              math: '\\sum_{\\substack{1 \\le d \\le k \\le n \\\\ d \\mid k}} f(d) = \\sum_{d=1}^{n} f(d) \\sum_{\\substack{1 \\le k \\le n \\\\ d \\mid k}} 1',
              reason: 'Grouping the pairs by fixed $d \\in \\{1, \\dots, n\\}$ pulls $f(d)$ outside the inner count of multiples $k \\le n$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Replace the inner count of multiples by $\\lfloor n/d \\rfloor$',
          whyMove: 'Invoke Lemma 7.3(2) so the inner divisibility count becomes the closed floor expression $\\lfloor n/d \\rfloor$.',
          lines: [
            {
              math: '\\sum_{\\substack{1 \\le k \\le n \\\\ d \\mid k}} 1 = \\#\\{k \\in \\{1, \\dots, n\\} : d \\mid k\\} = \\left\\lfloor \\frac{n}{d} \\right\\rfloor',
              reason: 'By Lem 7.3(2), there are $\\lfloor n/d \\rfloor$ positive multiples of $d$ not exceeding $n$.',
            },
            {
              math: '\\sum_{k=1}^{n} F(k) = \\sum_{d=1}^{n} f(d)\\left\\lfloor \\frac{n}{d} \\right\\rfloor',
              reason: 'Substituting $\\lfloor n/d \\rfloor$ into Step 1 completes the general bridge identity.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Read off the $\\tau$, $\\sigma$, $\\varphi$, and $\\mu$ specializations',
          whyMove: 'Substitute the four classical divisor convolutions $F = f * \\mathbf{1}$ from Chapters 5 and 6 into Step 2.',
          lines: [
            {
              math: 'f = \\mathbf{1} \\implies F = \\tau; \\qquad f = \\operatorname{id} \\implies F = \\sigma',
              reason: 'These yield $\\sum_{k=1}^n \\tau(k) = \\sum_{d=1}^n \\lfloor n/d \\rfloor$ and $\\sum_{k=1}^n \\sigma(k) = \\sum_{d=1}^n d\\lfloor n/d \\rfloor$.',
            },
            {
              math: 'f = \\varphi \\xrightarrow{\\text{Thm 5.9}} F(k) = k \\implies \\sum_{d=1}^{n} \\varphi(d)\\left\\lfloor \\frac{n}{d} \\right\\rfloor = \\frac{n(n + 1)}{2}; \\qquad f = \\mu \\xrightarrow{\\text{Lem 6.14}} F(k) = \\varepsilon(k) \\implies \\sum_{d=1}^{n} \\mu(d)\\left\\lfloor \\frac{n}{d} \\right\\rfloor = 1',
              reason: 'Gauss’s totient sum and Möbius’s unit identity evaluate the left-hand sums in closed form.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm78-mobius',
        label: 'Check the Möbius identity:',
        prompt: 'Why does $\\sum_{d=1}^n \\mu(d)\\lfloor n/d \\rfloor$ collapse to $1$ for every positive integer $n \\ge 1$, regardless of how large $n$ is?',
        answer: 'Setting $f = \\mu$ gives $F(k) = \\sum_{d \\mid k} \\mu(d)$, which equals $1$ at $k = 1$ and $0$ for every $k \\ge 2$ (Lem 6.14). Therefore $\\sum_{k=1}^n F(k) = 1 + 0 + \\dots + 0 = 1$ for every $n \\ge 1$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: why is $\\sum_{k=1}^n \\sigma(k)$ equal to $\\sum_{d=1}^n d\\lfloor n/d \\rfloor$ rather than $\\sum_{d=1}^n \\sigma(d)\\lfloor n/d \\rfloor$? Check at $n = 3$.',
      answer: 'Because $\\sigma(k) = \\sum_{d \\mid k} d$ has inner summand $f(d) = d$, not $\\sigma(d)$. At $n = 3$, $\\sum_{k=1}^3 \\sigma(k) = 1 + 3 + 4 = 8 = 1(3) + 2(1) + 3(1)$, whereas $\\sum_{d=1}^3 \\sigma(d)\\lfloor 3/d \\rfloor = 1(3) + 3(1) + 4(1) = 10 \\ne 8$.',
    },
  },

  '7/thm-7.11': {
    intuition: {
      kind: 'key-tip',
      text: 'Powers of an irrational like $(a + \\sqrt{b})^n$ look chaotic alone, yet adding its Galois conjugate $(a - \\sqrt{b})^n$ cancels every odd power of $\\sqrt{b}$ and produces an even integer $S_n$. Whenever $|\\beta| = |a - \\sqrt{b}| < 1$, subtracting the tiny tail $\\beta^n \\in (-1, 1)$ pins $\\alpha^n = S_n - \\beta^n$ inside a single unit interval touching $S_n$.',
    },
    statementFlow: {
      label: 'Conjugate Pairing:',
      subtitle: 'for $a, b \\in \\mathbb{Z}_{>0}$ ($b$ non-square), $\\alpha = a + \\sqrt{b}$, $\\beta = a - \\sqrt{b}$, and $S_n := \\alpha^n + \\beta^n$',
      rows: [
        {
          badge: 'Integer',
          title: 'Radical Cancellation',
          highlight: true,
          parts: [
            { type: 'pill', math: 'S_n = (a + \\sqrt{b})^n + (a - \\sqrt{b})^n \\in 2\\mathbb{Z}', tone: 'blue' },
            { type: 'connector', text: 'via', tone: 'accent' },
            { type: 'pill', math: 'S_{n+2} = 2a S_{n+1} - (a^2 - b)S_n', tone: 'violet' },
          ],
        },
        {
          badge: 'Case 1',
          title: 'Positive Tiny Conjugate $0 < \\beta < 1$',
          highlight: true,
          parts: [
            { type: 'pill', math: '0 < \\beta^n < 1 \\; (n \\ge 1)', tone: 'green' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: '\\lfloor \\alpha^n \\rfloor = S_n - 1, \\quad \\{\\alpha^n\\} = 1 - \\beta^n \\to 1', tone: 'green' },
          ],
        },
        {
          badge: 'Case 2',
          title: 'Negative Tiny Conjugate $-1 < \\beta < 0$',
          parts: [
            { type: 'pill', math: 'n \\ge 1:\\; \\beta^n \\text{ alternates sign}', tone: 'gold' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: '\\lfloor \\alpha^n \\rfloor = \\begin{cases} S_n - 1 & n \\text{ even} \\\\ S_n & n \\text{ odd} \\end{cases}', tone: 'red' },
          ],
        },
      ],
      caption: 'Both cases apply to every positive integer $n \\ge 1$; in Case 2, $\\{\\alpha^n\\} = 1 - \\beta^n \\to 1$ along even $n$ and $\\{\\alpha^n\\} = -\\beta^n \\to 0$ along odd $n$.',
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Contrasting Case 1 ($\\alpha = 3 + \\sqrt{8}$, $\\beta > 0$) vs. Case 2 ($\\alpha = 2 + \\sqrt{5}$, $\\beta < 0$)',
      caption: 'When $0 < \\beta < 1$, $\\lfloor \\alpha^n \\rfloor$ is $S_n - 1$ for every $n \\ge 1$; when $-1 < \\beta < 0$, $\\lfloor \\alpha^n \\rfloor$ alternates between $S_n$ and $S_n - 1$.',
      headers: ['Power $n$', 'Case 1: $S_n$ ($6S_{n-1} - S_{n-2}$)', 'Case 1: $\\lfloor (3+\\sqrt{8})^n \\rfloor$ & $\\{\\cdot\\}$', 'Case 2: $S_n$ ($4S_{n-1} + S_{n-2}$)', 'Case 2: $\\lfloor (2+\\sqrt{5})^n \\rfloor$ & $\\{\\cdot\\}$'],
      rows: [
        { cells: ['$n = 1$', '$6$', '$5$ ($\\{\\cdot\\} \\approx 0.8284$)', '$4$', '$4$ ($\\{\\cdot\\} \\approx 0.2361$, odd $n$)'] },
        { cells: ['$n = 2$', '$34$', '$33$ ($\\{\\cdot\\} \\approx 0.9706$)', '$18$', '$17$ ($\\{\\cdot\\} \\approx 0.9443$, even $n$)'], highlight: true },
        { cells: ['$n = 3$', '$198$', '$197$ ($\\{\\cdot\\} \\approx 0.9949$)', '$76$', '$76$ ($\\{\\cdot\\} \\approx 0.0132$, odd $n$)'] },
        { cells: ['$n = 4$', '$1154$', '$1153$ ($\\{\\cdot\\} \\approx 0.9991$)', '$322$', '$321$ ($\\{\\cdot\\} \\approx 0.9969$, even $n$)'], highlight: true },
      ],
      footer: 'Watch the fractional part in the last column: for $2 + \\sqrt{5}$ ($\\beta = 2 - \\sqrt{5} \\approx -0.2361$), $\\{\\alpha^n\\}$ oscillates toward $0$ on odd $n$ and toward $1$ on even $n$.',
    },
    example: {
      heading: 'Compare odd and even floors for a negative tiny conjugate $\\alpha = 2 + \\sqrt{5}$:',
      setupMath: '\\alpha = 2 + \\sqrt{5}, \\qquad \\beta = 2 - \\sqrt{5} \\approx -0.2361 \\in (-1, 0), \\qquad S_{n+2} = 4S_{n+1} + S_n',
      branches: [
        {
          pillMath: 'S_0 = 2,\\; S_1 = 4,\\; S_2 = 18,\\; S_3 = 4(18) + 4 = 76; \\quad -1 < \\beta^3 < 0 \\implies \\lfloor \\alpha^3 \\rfloor = S_3 = 76',
          pillTone: 'blue',
          label: 'at odd $n = 3$, subtracting negative $\\beta^3$ pushes $\\alpha^3 = 76 - \\beta^3$ slightly above $76$',
        },
        {
          pillMath: 'S_4 = 4(76) + 18 = 322; \\quad 0 < \\beta^4 < 1 \\implies \\lfloor \\alpha^4 \\rfloor = S_4 - 1 = 321',
          pillTone: 'gold',
          label: 'at even $n = 4$, subtracting positive $\\beta^4$ pulls $\\alpha^4 = 322 - \\beta^4$ slightly below $322$',
        },
      ],
      conclusion: {
        connector: 'yield',
        pillMath: '\\lfloor (2 + \\sqrt{5})^3 \\rfloor = 76, \\qquad \\lfloor (2 + \\sqrt{5})^4 \\rfloor = 321',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'For $\\alpha = 4 + \\sqrt{15}$ ($\\beta = 4 - \\sqrt{15} \\in (0, 1)$), the recurrence $S_{n+2} = 8S_{n+1} - S_n$ starts at $S_0 = 2, S_1 = 8$. Compute the exact integer $\\lfloor (4 + \\sqrt{15})^3 \\rfloor$:',
        inputPrefix: '$\\lfloor (4 + \\sqrt{15})^3 \\rfloor =$',
        acceptedAnswers: ['487'],
        correctFeedback: 'Correct: $S_2 = 8(8) - 2 = 62$ and $S_3 = 8(62) - 8 = 488$; since $0 < \\beta^3 < 1$, $\\lfloor (4 + \\sqrt{15})^3 \\rfloor = S_3 - 1 = 487$.',
        wrongFeedback: 'Compute $S_2 = 8S_1 - S_0 = 62$ and $S_3 = 8S_2 - S_1 = 488$, then subtract $1$ because $0 < \\beta^3 < 1$.',
        revealAnswer: 'Answer: $487$. We obtain $S_2 = 62$, $S_3 = 488$, and because $0 < (4 - \\sqrt{15})^3 < 1$, $\\lfloor (4 + \\sqrt{15})^3 \\rfloor = 488 - 1 = 487$.',
      },
    },
    proof: {
      eyebrow: 'Binomial Cancellation + Unit-Interval Squeezing',
      title: 'Proof of the Algebraic Conjugate Integer Lock',
      tone: 'violet',
      steps: [
        {
          heading: '1. Cancel odd powers of $\\sqrt{b}$ to prove $S_n \\in 2\\mathbb{Z}$',
          whyMove: 'Add $(a + \\sqrt{b})^n$ and $(a - \\sqrt{b})^n$ via the Binomial Theorem so every odd power of $\\sqrt{b}$ cancels and every surviving even term carries factor $2$.',
          lines: [
            {
              math: 'S_n = (a + \\sqrt{b})^n + (a - \\sqrt{b})^n = \\sum_{k=0}^{n} \\binom{n}{k} a^{n-k} (\\sqrt{b})^k \\bigl(1 + (-1)^k\\bigr)',
              reason: 'Expanding both binomials and pairing equal indices cancels all odd powers of $\\sqrt{b}$.',
            },
            {
              math: 'S_n = 2\\sum_{\\substack{0 \\le k \\le n \\\\ k \\text{ even}}} \\binom{n}{k} a^{n-k} b^{k/2} \\in 2\\mathbb{Z}',
              reason: 'Every surviving even index $k$ turns $(\\sqrt{b})^k$ into the integer $b^{k/2}$ with coefficient $2$, making $S_n$ an even integer for every $n \\ge 0$.',
              highlight: true,
            },
            {
              math: '\\alpha + \\beta = 2a,\\; \\alpha\\beta = a^2 - b \\implies S_{n+2} = 2a S_{n+1} - (a^2 - b)S_n',
              reason: 'Expanding $(\\alpha + \\beta)(\\alpha^{n+1} + \\beta^{n+1}) = (\\alpha^{n+2} + \\beta^{n+2}) + \\alpha\\beta(\\alpha^n + \\beta^n)$ rearranges directly into a fast integer recurrence.',
            },
          ],
        },
        {
          heading: '2. Squeeze $\\alpha^n = S_n - \\beta^n$ in Case 1 ($0 < \\beta < 1$)',
          whyMove: 'Use $0 < \\beta < 1$ to trap $\\beta^n$ inside $(0, 1)$, locking $\\alpha^n$ in the open unit interval $(S_n - 1, S_n)$.',
          lines: [
            {
              math: '0 < \\beta < 1 \\implies 0 < \\beta^n < 1 \\implies S_n - 1 < S_n - \\beta^n < S_n \\quad (\\forall\\, n \\ge 1)',
              reason: 'Raising a number in $(0, 1)$ to any positive integer power keeps it strictly inside $(0, 1)$.',
            },
            {
              math: '\\lfloor \\alpha^n \\rfloor = S_n - 1, \\qquad \\{\\alpha^n\\} = \\alpha^n - (S_n - 1) = 1 - \\beta^n \\xrightarrow{n \\to \\infty} 1',
              reason: 'Because $S_n - 1 \\in \\mathbb{Z}$ and $1 - \\beta^n \\in (0, 1)$, uniqueness of Def 7.1 reads off both floor and fractional part, with $\\beta^n \\to 0$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Separate even and odd $n$ in Case 2 ($-1 < \\beta < 0$)',
          whyMove: 'Track the sign of $\\beta^n = (-1)^n |\\beta|^n$ so each parity places $\\alpha^n = S_n - \\beta^n$ in its own unit interval.',
          lines: [
            {
              math: 'n \\text{ even}:\\; 0 < \\beta^n < 1 \\implies S_n - 1 < \\alpha^n < S_n \\implies \\lfloor \\alpha^n \\rfloor = S_n - 1,\\; \\{\\alpha^n\\} = 1 - \\beta^n \\to 1',
              reason: 'Even powers of negative $\\beta$ are positive in $(0, 1)$, behaving just like Case 1.',
            },
            {
              math: 'n \\text{ odd}:\\; -1 < \\beta^n < 0 \\implies S_n < S_n - \\beta^n < S_n + 1 \\implies \\lfloor \\alpha^n \\rfloor = S_n,\\; \\{\\alpha^n\\} = -\\beta^n \\to 0',
              reason: 'Odd powers satisfy $-\\beta^n = |\\beta|^n \\in (0, 1)$, placing $\\alpha^n$ slightly above $S_n$ so $\\{\\alpha^n\\}$ oscillates between $0$ and $1$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm711-fold',
        label: 'Handling coefficients on the radical:',
        prompt: 'How do you apply Theorem 7.11 to $(3 + 2\\sqrt{2})^n$ when a coefficient $2$ stands in front of $\\sqrt{2}$?',
        answer: 'Fold the coefficient under the radical as $2\\sqrt{2} = \\sqrt{8}$, setting $a = 3$ and $b = 8$ ($b$ is not a square). Then $\\beta = 3 - \\sqrt{8} \\in (0, 1)$ falls cleanly into Case 1, with $S_n = (3 + \\sqrt{8})^n + (3 - \\sqrt{8})^n \\in 2\\mathbb{Z}$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: what breaks at $\\alpha = 4 + \\sqrt{7}$ where $\\beta = 4 - \\sqrt{7} \\approx 1.354 > 1$? Check $n = 2$.',
      answer: 'Although $S_2 = (4 + \\sqrt{7})^2 + (4 - \\sqrt{7})^2 = 46$ is still an even integer, $\\beta^2 \\approx 1.834 > 1$ escapes $(0, 1)$. Thus $\\alpha^2 = 46 - \\beta^2 \\approx 44.166$ has floor $44$, not $S_2 - 1 = 45$.',
    },
  },

  '7/thm-7.12': {
    intuition: {
      kind: 'basic',
      text: 'Rounding a fixed multiple $q\\alpha$ to its nearest integer only guarantees $|q\\alpha - p| \\le 1/2$, which gives error $O(1/q)$. Letting $q$ choose itself among $1, \\dots, N$ via Pigeonhole on the $N + 1$ fractional parts $\\{0\\alpha\\}, \\dots, \\{N\\alpha\\}$ inside $N$ bins of width $1/N$ tightens the bound to $|q\\alpha - p| < 1/N$, giving quadratic accuracy $O(1/q^2)$.',
    },
    statementFlow: {
      label: 'Dirichlet’s Approximation:',
      subtitle: 'for any real $\\alpha \\in \\mathbb{R}$ and positive integer $N \\in \\mathbb{Z}_{>0}$',
      rows: [
        {
          badge: 'Linear',
          title: 'Small Fractional Multiple',
          highlight: true,
          parts: [
            { type: 'pill', math: '\\exists\\, p, q \\in \\mathbb{Z},\\; 1 \\le q \\le N', tone: 'blue' },
            { type: 'connector', text: 'such that', tone: 'accent' },
            { type: 'pill', math: '|q\\alpha - p| < \\frac{1}{N}', tone: 'green' },
          ],
        },
        {
          badge: 'Rational',
          title: 'Quadratic Denominator Bound',
          parts: [
            { type: 'pill', math: '\\left|\\alpha - \\frac{p}{q}\\right| < \\frac{1}{qN} \\le \\frac{1}{q^2}', tone: 'gold' },
            { type: 'connector', text: 'tightens fixed-$q$ rounding $\\frac{1}{2q}$ to quadratic order $1/q^2$', tone: 'accent' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Pigeonhole placement of $\\{k\\sqrt{7}\\}$ ($k = 0, \\dots, 4$) into $N = 4$ bins of width $0.25$',
      caption: 'Five points enter four half-open subintervals; the collision at $j = 1, k = 4$ in $[0.50, 0.75)$ produces $p/q = 8/3$.',
      headers: ['Index $k$', '$k\\sqrt{7}$', '$\\lfloor k\\sqrt{7} \\rfloor$', '$\\{k\\sqrt{7}\\}$', 'Quarter-interval bin'],
      rows: [
        { cells: ['$0$', '$0.0000$', '$0$', '$0.0000$', '$[0.00, 0.25)$'] },
        { cells: ['$1$', '$2.6458$', '$2$', '$0.6458$', '$[0.50, 0.75)$ (collision, $j = 1$)'], highlight: true },
        { cells: ['$2$', '$5.2915$', '$5$', '$0.2915$', '$[0.25, 0.50)$'] },
        { cells: ['$3$', '$7.9373$', '$7$', '$0.9373$', '$[0.75, 1.00)$'] },
        { cells: ['$4$', '$10.5830$', '$10$', '$0.5830$', '$[0.50, 0.75)$ (collision, $k = 4$)'], highlight: true },
      ],
      footer: 'Subtracting $j = 1$ from $k = 4$ gives $q = 4 - 1 = 3 \\le 4$ and $p = 10 - 2 = 8$, with $|3\\sqrt{7} - 8| \\approx 0.0627 < 0.25$ and $|\\sqrt{7} - 8/3| \\approx 0.0209 < 1/12$ (note $8^2 - 7 \\cdot 3^2 = 1$).',
    },
    example: {
      heading: 'Construct a quadratic rational approximation to $\\alpha = \\sqrt{6}$ with $N = 4$:',
      setupMath: '\\alpha = \\sqrt{6} \\approx 2.4495, \\qquad N = 4 \\quad (\\text{bin width } \\tfrac{1}{4} = 0.25)',
      branches: [
        {
          pillMath: '\\{1\\sqrt{6}\\} \\approx 0.4495 \\;(\\lfloor 1\\sqrt{6} \\rfloor = 2), \\qquad \\{3\\sqrt{6}\\} \\approx 0.3485 \\;(\\lfloor 3\\sqrt{6} \\rfloor = 7)',
          pillTone: 'blue',
          label: 'both $j = 1$ and $k = 3$ land inside the same subinterval $[0.25, 0.50)$',
        },
        {
          pillMath: 'q = 3 - 1 = 2, \\quad p = 7 - 2 = 5 \\implies |2\\sqrt{6} - 5| \\approx 0.1010 < \\frac{1}{4}',
          pillTone: 'gold',
          label: 'dividing by $q = 2$ gives $|\\sqrt{6} - 5/2| \\approx 0.0505 < \\frac{1}{2 \\cdot 4} = 0.125 < \\frac{1}{4}$',
        },
      ],
      conclusion: {
        connector: 'yield',
        pillMath: '\\frac{p}{q} = \\frac{5}{2}, \\qquad \\left|\\sqrt{6} - \\frac{5}{2}\\right| < \\frac{1}{8}',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'For $\\alpha = \\sqrt{3} \\approx 1.7321$ and $N = 5$, the indices $j = 1$ ($\\lfloor 1\\sqrt{3} \\rfloor = 1$, $\\{1\\sqrt{3}\\} \\approx 0.7321$) and $k = 5$ ($\\lfloor 5\\sqrt{3} \\rfloor = 8$, $\\{5\\sqrt{3}\\} \\approx 0.6603$) share the subinterval $[0.6, 0.8)$. What integer numerator $p = \\lfloor k\\alpha \\rfloor - \\lfloor j\\alpha \\rfloor$ does Dirichlet’s construction produce for $q = 5 - 1 = 4$?',
        inputPrefix: '$p =$',
        acceptedAnswers: ['7'],
        correctFeedback: 'Correct: $p = \\lfloor 5\\sqrt{3} \\rfloor - \\lfloor 1\\sqrt{3} \\rfloor = 8 - 1 = 7$, yielding $|4\\sqrt{3} - 7| \\approx 0.0718 < 1/5$ and $|\\sqrt{3} - 7/4| \\approx 0.0179 < 1/20$.',
        wrongFeedback: 'Subtract the floor $\\lfloor 1\\sqrt{3} \\rfloor = 1$ from $\\lfloor 5\\sqrt{3} \\rfloor = 8$.',
        revealAnswer: 'Answer: $7$. Dirichlet’s subtraction gives $q = 5 - 1 = 4$ and $p = 8 - 1 = 7$, with $7^2 - 3 \\cdot 4^2 = 1$ and $|4\\sqrt{3} - 7| \\approx 0.0718 < 0.2$.',
      },
    },
    proof: {
      eyebrow: 'Pigeonhole Principle on $[0, 1)$ + Canonical Split (Def 7.1)',
      title: 'Proof of Dirichlet’s Approximation Theorem',
      tone: 'blue',
      steps: [
        {
          heading: '1. Partition $[0, 1)$ into $N$ half-open subintervals of width $1/N$',
          whyMove: 'Choose half-open bins of width $1/N$ with right endpoints excluded so any two points in the same bin differ by strictly less than $1/N$.',
          lines: [
            {
              math: '[0, 1) = \\left[0, \\frac{1}{N}\\right) \\sqcup \\left[\\frac{1}{N}, \\frac{2}{N}\\right) \\sqcup \\cdots \\sqcup \\left[\\frac{N - 1}{N}, 1\\right)',
              reason: 'The $N$ half-open subintervals are pairwise disjoint and cover $[0, 1)$ completely.',
            },
            {
              math: '\\frac{r}{N} \\le u, v < \\frac{r + 1}{N} \\implies |u - v| < \\frac{1}{N} \\qquad (0 \\le r \\le N - 1)',
              reason: 'Because the right endpoint $(r + 1)/N$ of every bin is excluded, the distance between two points in the same bin stays strictly below $1/N$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Place $N + 1$ fractional parts $\\{0\\alpha\\}, \\dots, \\{N\\alpha\\}$ and apply Pigeonhole',
          whyMove: 'Include $0\\alpha$ alongside $1\\alpha, \\dots, N\\alpha$ so we have $N + 1$ pigeons for $N$ bins with zero extra casework.',
          lines: [
            {
              math: '\\{0\\alpha\\},\\; \\{1\\alpha\\},\\; \\{2\\alpha\\},\\; \\dots,\\; \\{N\\alpha\\} \\in [0, 1) \\qquad (N + 1 \\text{ points})',
              reason: 'By Def 7.1, every fractional part lies in $[0, 1)$, so each of the $N + 1$ points falls in one of the $N$ bins.',
            },
            {
              math: 'N + 1 > N \\xrightarrow{\\text{Pigeonhole}} \\exists\\, 0 \\le j < k \\le N \\text{ in the same bin} \\implies \\bigl|\\{k\\alpha\\} - \\{j\\alpha\\}\\bigr| < \\frac{1}{N}',
              reason: 'Two distinct indices share a bin, so Step 1 bounds the gap between their fractional parts strictly below $1/N$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Subtract to build $(p, q)$ and deduce the quadratic bound',
          whyMove: 'Expand $\\{k\\alpha\\} - \\{j\\alpha\\}$ via Def 7.1 so the multiples of $\\alpha$ group into $q\\alpha$ and the floors group into the integer $p$.',
          lines: [
            {
              math: 'q := k - j \\in \\{1, \\dots, N\\}, \\qquad p := \\lfloor k\\alpha \\rfloor - \\lfloor j\\alpha \\rfloor \\in \\mathbb{Z}',
              reason: 'Because $0 \\le j < k \\le N$, the difference $q = k - j$ satisfies $1 \\le q \\le N$.',
            },
            {
              math: '|q\\alpha - p| = \\bigl|(k\\alpha - \\lfloor k\\alpha \\rfloor) - (j\\alpha - \\lfloor j\\alpha \\rfloor)\\bigr| = \\bigl|\\{k\\alpha\\} - \\{j\\alpha\\}\\bigr| < \\frac{1}{N}',
              reason: 'Grouping the fractional parts matches Step 2’s strict bound $< 1/N$.',
              highlight: true,
            },
            {
              math: 'q \\ge 1 \\;\\land\\; q \\le N \\implies \\left|\\alpha - \\frac{p}{q}\\right| < \\frac{1}{qN} \\le \\frac{1}{q^2}',
              reason: 'Dividing both sides by $q > 0$ gives $1/(qN)$, and replacing $N$ by the smaller integer $q$ yields $1/q^2$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm712-inf',
        label: 'From one fraction to infinitely many:',
        prompt: 'When $\\alpha$ is irrational, how do you iterate Dirichlet’s Theorem to prove there are infinitely many reduced fractions $p/q$ with $|\\alpha - p/q| < 1/q^2$?',
        answer: 'Given any finite list of approximations $p_1/q_1, \\dots, p_m/q_m$, irrationality makes $\\delta := \\min_i |\\alpha - p_i/q_i| > 0$. Choose an integer $N > 1/\\delta$; Dirichlet’s Theorem then produces $(p, q)$ with $|\\alpha - p/q| < 1/(qN) \\le 1/N < \\delta$, forcing $p/q$ (reducing to lowest terms $p\'/q\'$ with $q\' \\le q$ preserves $|\\alpha - p\'/q\'| < 1/q^2 \\le 1/(q\')^2$) to be brand new.',
      },
    ],
    thinkPrompt: {
      question: 'Think: why must $0\\alpha$ be included in $\\{0\\alpha, 1\\alpha, \\dots, N\\alpha\\}$, and what happens if you only take $1\\alpha, \\dots, N\\alpha$?',
      answer: 'With only $N$ points in $N$ subintervals, Pigeonhole alone does not guarantee a collision: one point could land in each bin. You would then need a separate case noting that the point landing in $[0, 1/N)$ already satisfies $|q\\alpha - \\lfloor q\\alpha \\rfloor| = \\{q\\alpha\\} < 1/N$ (whereas a point at the left edge of $[(N - 1)/N, 1)$ only gives $\\lceil q\\alpha \\rceil - q\\alpha = 1/N$). Including $0\\alpha$ avoids that case split cleanly.',
    },
  },
};
