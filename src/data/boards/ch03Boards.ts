import type { ContentId } from '../contentIdentity';
import type { ConceptBoardSpec } from './types';

/**
 * Interactive whiteboard concept boards for all 12 non-LIVE theory items in Chapter 3.
 * Each board uses a tailored visual decomposition, an independent non-circular example
 * (distinct from `src/data/aids/ch03.ts`), a 2-column chalkboard proof (`lines` + `whyMove`),
 * and chronologically ordered post-proof reflections.
 */
export const CH03_CONCEPT_BOARDS: Partial<Record<ContentId, ConceptBoardSpec>> = {
  '3/thm-3.1': {
    intuition: {
      kind: 'basic',
      text: 'Dividing $N$ repeatedly by $b$ peels off one digit at a time until nothing is left. Since smaller digits never add up to the next power of $b$, the digits are unique.',
    },
    statementFlow: {
      label: 'Statement:',
      subtitle: 'for base $b > 1$ and any positive integer $N$',
      rows: [
        {
          badge: 'Existence',
          title: 'Base-$b$ Sum',
          parts: [
            { type: 'pill', math: 'N \\in \\mathbb{Z}_{>0},\\; b > 1', tone: 'blue' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: 'N = \\sum_{i=0}^{k} a_i b^i', tone: 'green' },
          ],
        },
        {
          badge: 'Bounds',
          title: 'Digit Rules',
          parts: [
            { type: 'pill', math: '0 \\le a_i \\le b - 1 \\; (0 \\le i \\le k)', tone: 'gold' },
            { type: 'connector', text: '&' },
            { type: 'pill', math: 'a_k \\neq 0 \\; (k \\ge 0)', tone: 'violet' },
          ],
        },
        {
          badge: 'Uniqueness',
          title: 'Equal Values',
          highlight: true,
          parts: [
            { type: 'pill', math: '\\sum_{i=0}^{k} a_i b^i = \\sum_{i=0}^{m} c_i b^i \\; (0 \\le c_i < b,\\; c_m \\neq 0)', tone: 'blue' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: 'm = k \\;\\text{ and }\\; a_i = c_i \\; (0 \\le i \\le k)', tone: 'green' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'step-ladder',
      heading: 'Extracting the base-$5$ digits of $N = 137$',
      caption: 'Each division by $5$ records one digit from right to left and shrinks the quotient.',
      arrowLabel: '$\\div 5$',
      nodes: [
        { math: 'q_0 = 137', sublabel: 'start $N$', tone: 'blue' },
        { math: 'q_1 = 27', sublabel: 'rem $a_0 = 2$', tone: 'gold' },
        { math: 'q_2 = 5', sublabel: 'rem $a_1 = 2$', tone: 'gold' },
        { math: 'q_3 = 1', sublabel: 'rem $a_2 = 0$', tone: 'violet' },
        { math: 'q_4 = 0', sublabel: 'top $a_3 = 1$', tone: 'green' },
      ],
      footer: 'Reading the remainders from last to first gives $137 = (1022)_5$, and $1\\cdot 125 + 0\\cdot 25 + 2\\cdot 5 + 2 = 137$ checks the sum.',
    },
    example: {
      heading: 'Check the length bracket and digit bounds in a new base:',
      setupMath: 'N = 173 \\text{ in base } b = 6',
      branches: [
        {
          pillMath: '6^2 = 36 \\le 173 < 216 = 6^3',
          pillTone: 'blue',
          label: 'fixes the top exponent at $k = 2$ ($3$ digits)',
        },
        {
          pillMath: '173 = 4\\cdot 6^2 + 4\\cdot 6 + 5',
          pillTone: 'gold',
          label: 'every digit lies in $\\{0, 1, 2, 3, 4, 5\\}$ with $a_2 = 4 \\neq 0$',
        },
      ],
      conclusion: {
        connector: 'give',
        pillMath: '173 = (445)_6 \\text{ uniquely}',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'Convert $N = 89$ to base $4$ by repeated division. Enter its base-$4$ digits:',
        inputPrefix: 'base-$4$ digits $=$',
        placeholder: 'digits',
        acceptedAnswers: ['1121'],
        correctFeedback: 'Right: $89 = 4(22) + 1$, $22 = 4(5) + 2$, $5 = 4(1) + 1$, $1 = 4(0) + 1$. Reading last to first gives $(1121)_4 = 64 + 16 + 8 + 1 = 89$.',
        wrongFeedback: 'Divide $89$ repeatedly by $4$ ($89 \\to 22 \\to 5 \\to 1 \\to 0$) and read the remainders from last to first.',
        revealAnswer: 'Answer: $1121$, since $89 = 1\\cdot 64 + 1\\cdot 16 + 2\\cdot 4 + 1 = (1121)_4$.',
      },
    },
    proof: {
      eyebrow: 'Division Algorithm + Well-Ordering',
      title: 'Proof of Existence and Uniqueness in Base $b$',
      tone: 'blue',
      steps: [
        {
          heading: '1. Existence via decreasing quotients',
          whyMove: 'Repeatedly divide by $b$ to peel off one remainder at a time until the quotient falls below $b$.',
          lines: [
            {
              math: 'q_0 := N; \\qquad q_i = q_{i+1} b + a_i \\quad (0 \\le a_i < b \\text{ while } q_i \\ge b)',
              reason: 'The Division Algorithm (Thm 1.3) gives a unique quotient $q_{i+1}$ and remainder $a_i \\in \\{0, \\dots, b - 1\\}$ at each step.',
            },
            {
              math: 'q_i \\ge b \\ge 2 \\implies 1 \\le q_{i+1} = \\frac{q_i - a_i}{b} \\le \\frac{q_i}{2} < q_i',
              reason: 'Positive quotients drop at every step, so Well-Ordering (Def 1.1) forces a first index $k \\ge 0$ with $1 \\le q_k < b$.',
              highlight: true,
            },
            {
              math: 'a_k := q_k \\in \\{1, \\dots, b - 1\\} \\implies \\sum_{i=0}^{k} a_i b^i = \\sum_{i=0}^{k-1} (q_i - q_{i+1} b) b^i + q_k b^k = q_0 = N',
              reason: 'Replacing $a_i$ with $q_i - q_{i+1} b$ cancels every middle term $q_1 b, \\dots, q_k b^k$ in pairs (empty sum $0$ when $k = 0$, i.e., $N < b$).',
            },
          ],
        },
        {
          heading: '2. Uniqueness of length $k$ via power bounds',
          whyMove: 'Trap $N$ between consecutive powers of $b$ by setting every digit to its largest allowed value $b - 1$.',
          lines: [
            {
              math: 'N = \\sum_{i=0}^{k} a_i b^i \\ge a_k b^k \\ge b^k',
              reason: 'Because $a_k \\ge 1$ and every $a_i \\ge 0$, the leading term alone makes $N \\ge b^k$.',
            },
            {
              math: 'N \\le \\sum_{i=0}^{k} (b - 1) b^i = (b - 1)\\frac{b^{k+1} - 1}{b - 1} = b^{k+1} - 1 < b^{k+1}',
              reason: 'Even when every digit reaches $b - 1$, the geometric sum stops at $b^{k+1} - 1 < b^{k+1}$.',
              highlight: true,
            },
            {
              math: 'b^k \\le N < b^{k+1} \\;\\land\\; b^m \\le N < b^{m+1} \\implies m = k',
              reason: 'If $m > k$, then $m \\ge k + 1$ gives $N \\ge b^m \\ge b^{k+1} > N$, a contradiction; by symmetry, $k > m$ also fails.',
            },
          ],
        },
        {
          heading: '3. Uniqueness of digits at the lowest mismatch',
          whyMove: 'Cancel matching lower digits and divide out their power of $b$ so the first mismatch is divisible by $b$.',
          lines: [
            {
              math: '\\sum_{i=0}^{k} a_i b^i = \\sum_{i=0}^{k} c_i b^i, \\qquad r := \\min\\{i : a_i \\neq c_i\\}',
              reason: 'Suppose two valid expansions differ, and let $r$ be the smallest index where $a_r \\neq c_r$ (Def 1.1).',
            },
            {
              math: '(a_r - c_r) b^r = \\sum_{i=r+1}^{k} (c_i - a_i) b^i \\implies a_r - c_r = b \\sum_{i=r+1}^{k} (c_i - a_i) b^{i - r - 1}',
              reason: 'Canceling matched terms with $i < r$ and dividing by $b^r > 0$ yields $b \\mid (a_r - c_r)$ (empty sum $0$ when $r = k$).',
            },
            {
              math: '0 \\le a_r, c_r \\le b - 1 \\implies 0 < |a_r - c_r| \\le b - 1 < b \\quad (\\bot \\text{ to } b \\mid (a_r - c_r))',
              reason: 'By Thm 1.5(f), a nonzero multiple of $b$ has size at least $b$, contradicting $|a_r - c_r| < b$; hence $a_i = c_i$ for every $i$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm31-top-down',
        label: 'Top-down check:',
        prompt: 'Could Step 3 have chosen the largest differing index $r$ instead of the smallest?',
        answer: 'Yes. If $a_r > c_r$ at the highest mismatch $r$, then $b^r \\le (a_r - c_r) b^r = \\sum_{i=0}^{r-1}(c_i - a_i) b^i \\le \\sum_{i=0}^{r-1}(b - 1)b^i = b^r - 1$, contradicting $b^r \\le b^r - 1$ (empty sum $0$ if $r = 0$).',
      },
    ],
    thinkPrompt: {
      question: 'Think: why does uniqueness fail if we allow digits up to $b$ instead of $b - 1$?',
      answer: 'Allowing $a_i = b$ lets a single column carry into the next slot: for instance, $b = 1\\cdot b + 0 = 0\\cdot b + b$ already gives two valid expansions for $b$.',
    },
  },

  '3/def-3.2': {
    intuition: {
      kind: 'basic',
      text: 'Theorem 3.1 gives unique coefficients, so listing them side by side as $(a_k \\dots a_0)_b$ replaces a long sum with a short string. Requiring $a_k \\neq 0$ fixes its length.',
    },
    statementFlow: {
      label: 'Definition:',
      subtitle: 'for base $b > 1$ and positive integer $N$ (with $0 = (0)_b$)',
      rows: [
        {
          badge: 'Place Value',
          title: 'Digit String',
          highlight: true,
          parts: [
            { type: 'pill', math: 'N = (a_k a_{k-1} \\dots a_1 a_0)_b', tone: 'blue' },
            { type: 'connector', text: 'means', tone: 'accent' },
            { type: 'pill', math: '\\sum_{i=0}^{k} a_i b^i \\quad (a_i \\in \\{0, \\dots, b - 1\\},\\; a_k \\neq 0)', tone: 'green' },
          ],
        },
        {
          badge: 'Decimal',
          title: 'Overbar Rule',
          parts: [
            { type: 'pill', math: 'b = 10:\\; \\overline{a_k \\dots a_0}', tone: 'gold' },
            { type: 'connector', text: 'separates digits from the product $a_k \\cdots a_0$', tone: 'accent' },
          ],
        },
        {
          badge: 'Zero & $b > 10$',
          title: 'Conventions',
          parts: [
            { type: 'pill', math: '0 = (0)_b', tone: 'violet' },
            { type: 'connector', text: '&' },
            { type: 'pill', math: 'A = 10,\\; B = 11,\\; \\dots', tone: 'blue' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'property-grid',
      heading: 'Four common bases and how they group values',
      cards: [
        {
          math: 'b = 2 \\text{ (Binary): } 25 = (11001)_2',
          label: 'Digits $\\{0, 1\\}$ write every positive integer uniquely as a sum of distinct powers of $2$ ($16 + 8 + 1$).',
          tone: 'blue',
        },
        {
          math: 'b = 3 \\text{ (Ternary): } 25 = (221)_3',
          label: 'Digits $\\{0, 1, 2\\}$ weight slots by $1, 3, 9, 27, \\dots$ ($2\\cdot 9 + 2\\cdot 3 + 1 = 25$).',
          tone: 'green',
        },
        {
          math: 'b = 8 \\text{ (Octal): } 250 = (372)_8',
          label: 'Digits $0$ to $7$ bundle $3$ binary bits per slot ($3\\cdot 64 + 7\\cdot 8 + 2 = 250$).',
          tone: 'gold',
        },
        {
          math: 'b = 16 \\text{ (Hex): } 44 = (2C)_{16}',
          label: 'Letters $A$ through $F$ stand for $10$ through $15$ ($2\\cdot 16 + 12 = 44$).',
          tone: 'violet',
        },
      ],
    },
    example: {
      heading: 'Convert a decimal number to base $6$ and check back:',
      setupMath: 'N = 415 \\quad (b = 6)',
      branches: [
        {
          pillMath: '415 = 6(69)+1,\\; 69 = 6(11)+3,\\; 11 = 6(1)+5,\\; 1 = 6(0)+1',
          pillTone: 'blue',
          label: 'remainders read last to first give $1, 5, 3, 1$',
        },
        {
          pillMath: '1\\cdot 216 + 5\\cdot 36 + 3\\cdot 6 + 1 = 216 + 180 + 18 + 1',
          pillTone: 'gold',
          label: 'evaluating the base-$6$ sum recovers $415$',
        },
      ],
      conclusion: {
        connector: 'give',
        pillMath: '415 = (1531)_6',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'In hexadecimal ($b = 16$, with $A = 10, B = 11$), what decimal integer equals $(3B)_{16}$?',
        inputPrefix: '$(3B)_{16} =$',
        acceptedAnswers: ['59'],
        correctFeedback: 'Right: $(3B)_{16} = 3 \\cdot 16 + 11 = 48 + 11 = 59$.',
        wrongFeedback: 'Compute $3 \\cdot 16^1 + 11 \\cdot 16^0$ using $B = 11$.',
        revealAnswer: 'Answer: $59$, since $(3B)_{16} = 3 \\cdot 16 + 11 = 59$.',
      },
    },
    proof: {
      eyebrow: 'Counting & Binary View',
      title: 'Counting $k$-Digit Strings and Binary Subsets',
      tone: 'green',
      steps: [
        {
          heading: '1. Count of $k$-digit base-$b$ integers ($k \\ge 1$)',
          whyMove: 'Count the leftmost slot separately because a leading zero is not allowed.',
          lines: [
            {
              math: 'N = (a_{k-1} a_{k-2} \\dots a_0)_b \\iff a_{k-1} \\in \\{1, \\dots, b - 1\\},\\; a_i \\in \\{0, \\dots, b - 1\\} \\; (i < k - 1)',
              reason: 'Theorem 3.1 pairs valid $k$-digit strings one-to-one with integers in $[b^{k-1}, b^k - 1]$.',
            },
            {
              math: '\\#\\{k\\text{-digit base-}b\\text{ integers}\\} = (b - 1) \\cdot b^{k-1} = b^k - b^{k-1}',
              reason: 'We have $b - 1$ choices for $a_{k-1}$ and $b$ independent choices for each of the other $k - 1$ slots.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Binary as unique sums of distinct powers of $2$',
          whyMove: 'Read each binary digit as a yes-or-no switch for including its power of $2$.',
          lines: [
            {
              math: 'b = 2 \\implies a_i \\in \\{0, 1\\} \\implies N = \\sum_{i :\\, a_i = 1} 2^i',
              reason: 'Each bit $a_i \\in \\{0, 1\\}$ simply chooses whether $2^i$ enters the sum.',
            },
            {
              math: '\\text{Uniqueness in Thm 3.1} \\implies \\text{unique nonempty finite subset } I \\subset \\mathbb{Z}_{\\ge 0} \\text{ with } N = \\sum_{i \\in I} 2^i',
              reason: 'Different subsets $I \\neq J$ give different binary digit strings, so Theorem 3.1 keeps their sums distinct.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-def32-count',
        label: 'Quick count:',
        prompt: 'How many $3$-digit positive integers exist in base $5$, and what are the smallest and largest?',
        answer: 'There are $(5 - 1)\\cdot 5^2 = 100$ of them, running from $(100)_5 = 25$ up to $(444)_5 = 124$ (and $124 - 25 + 1 = 100$).',
      },
    ],
    thinkPrompt: {
      question: 'Think: why do we write an overbar in $\\overline{a_1 a_0}$ instead of just $a_1 a_0$?',
      answer: 'In algebra, $a_1 a_0$ means the product $a_1 \\cdot a_0$, while $\\overline{a_1 a_0}$ means $10a_1 + a_0$. For $a_1 = 3$ and $a_0 = 4$, the product is $12$ whereas $\\overline{a_1 a_0} = 34$.',
    },
  },

  '3/thm-3.3': {
    intuition: {
      kind: 'basic',
      text: 'A $D$-digit number in base $b$ sits between $b^{D-1}$ and $b^D$. Taking $\\log_b$ pulls the exponent down, turning that bracket directly into the floor formula.',
    },
    statementFlow: {
      label: 'Statement:',
      subtitle: 'for base $b > 1$, positive integer $N$, and $a \\ge 2$ in (b)',
      rows: [
        {
          badge: '(a)',
          title: 'Exact Digit Count',
          highlight: true,
          parts: [
            { type: 'pill', math: 'D_b(N) = \\lfloor \\log_b N \\rfloor + 1', tone: 'green' },
            { type: 'connector', text: '⇔', tone: 'accent' },
            { type: 'pill', math: 'b^{D_b(N)-1} \\le N < b^{D_b(N)}', tone: 'blue' },
          ],
        },
        {
          badge: '(b)',
          title: 'Asymptotic Rate',
          parts: [
            { type: 'pill', math: '\\lim_{n \\to \\infty} \\dfrac{D_b(a^n)}{n} = \\log_b a', tone: 'gold' },
            { type: 'connector', text: 'via', tone: 'accent' },
            { type: 'pill', math: '\\log_b a < \\dfrac{D_b(a^n)}{n} \\le \\log_b a + \\dfrac{1}{n}', tone: 'violet' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'How $D_{10}(2^n)/n$ closes in on $\\log_{10} 2 \\approx 0.30103$',
      caption: 'Taking the floor changes the digit count by at most $1$, so dividing by $n$ shrinks that gap to at most $1/n$.',
      headers: ['Power $2^n$', '$n \\log_{10} 2$', 'Exact $D_{10}(2^n)$', 'Ratio $D_{10}(2^n)/n$'],
      rows: [
        { cells: ['$2^{10} = 1024$', '$3.0103$', '$4$', '$0.40000$'] },
        { cells: ['$2^{20} = 1{,}048{,}576$', '$6.0206$', '$7$', '$0.35000$'] },
        { cells: ['$2^{100}$', '$30.1030$', '$31$', '$0.31000$'] },
        { cells: ['$2^{1000}$', '$301.0300$', '$302$', '$0.30200$'], highlight: true },
      ],
      footer: 'Each ratio stays just above $\\log_{10} 2$ and drops steadily toward it as $1/n \\to 0$.',
    },
    example: {
      heading: 'Count the digits of one integer in two bases:',
      setupMath: 'N = 5^6 = 15625',
      branches: [
        {
          pillMath: '10^4 = 10000 \\le 15625 < 100000 = 10^5',
          pillTone: 'blue',
          label: 'gives $D_{10}(5^6) = \\lfloor \\log_{10} 15625 \\rfloor + 1 = 5$',
        },
        {
          pillMath: '4^6 = 4096 \\le 15625 < 16384 = 4^7',
          pillTone: 'gold',
          label: 'gives $D_4(5^6) = \\lfloor 6 \\log_4 5 \\rfloor + 1 = 7$',
        },
      ],
      conclusion: {
        connector: 'yield',
        pillMath: 'D_{10}(5^6) = 5,\\quad D_4(5^6) = 7',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'Given $\\log_{10} 2 \\approx 0.30103$, how many decimal digits does $2^{50}$ have?',
        inputPrefix: '$D_{10}(2^{50}) =$',
        acceptedAnswers: ['16'],
        correctFeedback: 'Right: $50 \\log_{10} 2 \\approx 15.0515$, so $D_{10}(2^{50}) = \\lfloor 15.0515 \\rfloor + 1 = 16$.',
        wrongFeedback: 'Evaluate $\\lfloor 50 \\cdot 0.30103 \\rfloor + 1$, and remember to add $1$ after taking the floor.',
        revealAnswer: 'Answer: $16$, because $\\lfloor 50 \\log_{10} 2 \\rfloor + 1 = \\lfloor 15.0515 \\rfloor + 1 = 16$.',
      },
    },
    proof: {
      eyebrow: 'Logarithm Bounds + Squeeze Theorem',
      title: 'Proof of the Digit-Count Formula and Limit',
      tone: 'gold',
      steps: [
        {
          heading: '1. Part (a): take $\\log_b$ of the power bracket',
          whyMove: 'Theorem 3.1 brackets every $D$-digit number between $b^{D-1}$ and $b^D$, so applying $\\log_b$ isolates $D - 1$.',
          lines: [
            {
              math: 'D := D_b(N) \\iff b^{D-1} \\le N < b^D',
              reason: 'By Thm 3.1, a $D$-digit base-$b$ integer is at least $b^{D-1}$ and at most $b^D - 1$.',
            },
            {
              math: 'b > 1 \\implies \\log_b \\text{ is strictly increasing} \\implies D - 1 \\le \\log_b N < D',
              reason: 'Since $b > 1$, $\\log_b$ is strictly increasing and preserves both inequalities.',
            },
            {
              math: 'D - 1 \\in \\mathbb{Z},\\; D - 1 \\le \\log_b N < D \\iff D - 1 = \\lfloor \\log_b N \\rfloor \\implies D_b(N) = \\lfloor \\log_b N \\rfloor + 1',
              reason: 'The integer $D - 1$ satisfies $D - 1 \\le \\log_b N < D$, which is the exact definition of $\\lfloor \\log_b N \\rfloor$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Part (b): trap $D_b(a^n)$ within width $1$ and divide by $n$',
          whyMove: 'Bound the floor $\\lfloor n \\log_b a \\rfloor$ from both sides so the error vanishes after dividing by $n$.',
          lines: [
            {
              math: 'D_b(a^n) = \\lfloor \\log_b(a^n) \\rfloor + 1 = \\lfloor n \\log_b a \\rfloor + 1',
              reason: 'Apply part (a) to $N = a^n$ and bring down the exponent using $\\log_b(a^n) = n \\log_b a$.',
            },
            {
              math: 'n \\log_b a - 1 < \\lfloor n \\log_b a \\rfloor \\le n \\log_b a \\implies n \\log_b a < D_b(a^n) \\le n \\log_b a + 1',
              reason: 'Add $1$ to all three parts of the standard floor inequality $x - 1 < \\lfloor x \\rfloor \\le x$.',
            },
            {
              math: '\\log_b a < \\frac{D_b(a^n)}{n} \\le \\log_b a + \\frac{1}{n} \\xrightarrow{n \\to \\infty} \\lim_{n \\to \\infty} \\frac{D_b(a^n)}{n} = \\log_b a',
              reason: 'Dividing by $n > 0$ sends $1/n \\to 0$, so the Squeeze Theorem forces the limit to be $\\log_b a$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm33-ratio',
        label: 'Comparing two bases:',
        prompt: 'For any fixed integer $a \\ge 2$, what is $\\lim_{n \\to \\infty} \\frac{D_{10}(a^n)}{D_2(a^n)}$?',
        answer: 'Dividing top and bottom by $n$ yields $\\frac{\\log_{10} a}{\\log_2 a} = \\log_{10} 2 \\approx 0.30103$, regardless of $a$: decimal needs roughly $0.301$ times as many digits as binary.',
      },
    ],
    thinkPrompt: {
      question: 'Think: why does $\\lceil \\log_b N \\rceil$ fail as a digit-count formula even though it works for most integers?',
      answer: 'At any exact power $N = b^k$ ($k \\ge 0$), $\\log_b(b^k) = k$ is already an integer, so $\\lceil \\log_b(b^k) \\rceil = k$ misses the $k + 1$ digits of $(1\\underbrace{0\\dots 0}_k)_b$ by $1$.',
    },
  },

  '3/def-3.4': {
    intuition: {
      kind: 'basic',
      text: 'Place value extends past the radix point using negative powers $b^{-1}, b^{-2}, \\dots$ for the fractional part. Every tail either ends in zeros, repeats, or never settles.',
    },
    statementFlow: {
      label: 'Definition:',
      subtitle: 'for base $b > 1$ and real $x > 0$',
      rows: [
        {
          badge: 'Radix Series',
          title: 'Integer + Tail',
          highlight: true,
          parts: [
            { type: 'pill', math: 'x = \\sum_{i=0}^{k} a_i b^i + \\sum_{j=1}^{\\infty} a_{-j} b^{-j}', tone: 'blue' },
            { type: 'connector', text: 'written', tone: 'accent' },
            { type: 'pill', math: '(a_k \\dots a_0 . a_{-1} a_{-2} \\dots)_b', tone: 'green' },
          ],
        },
        {
          badge: 'Terminating',
          title: 'Zero Tail',
          parts: [
            { type: 'pill', math: '\\exists\\, t \\ge 0:\\; a_{-j} = 0 \\; (\\forall j > t)', tone: 'gold' },
            { type: 'connector', text: 'finite fractional part', tone: 'accent' },
          ],
        },
        {
          badge: 'Periodic',
          title: 'Repeating Tail',
          parts: [
            { type: 'pill', math: 't \\ge 0,\\; L \\ge 1', tone: 'violet' },
            { type: 'connector', text: '&' },
            { type: 'pill', math: 'a_{-(j+L)} = a_{-j} \\; (\\forall j > t)', tone: 'green' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'How one fraction changes tail type across bases',
      caption: 'Termination and repetition depend on both the fraction and the base $b$.',
      headers: ['Fraction $x$', 'Base $b$', 'Radix expansion', 'Tail classification'],
      rows: [
        { cells: ['$\\frac{7}{16}$', '$b = 2$', '$(0.0111)_2$', 'Terminating ($4$ places)'] },
        { cells: ['$\\frac{5}{12}$', '$b = 12$', '$(0.5)_{12}$', 'Terminating ($1$ place)'], highlight: true },
        { cells: ['$\\frac{5}{12}$', '$b = 10$', '$(0.41\\overline{6})_{10}$', 'Eventually periodic ($t = 2$, $L = 1$)'] },
        { cells: ['$\\frac{2}{5}$', '$b = 2$', '$(0.\\overline{0110})_2$', 'Purely periodic ($t = 0$, $L = 4$)'] },
      ],
      footer: 'Notice $\\frac{5}{12}$: it repeats after $2$ digits in base $10$, yet finishes in a single digit in base $12$.',
    },
    example: {
      heading: 'Evaluate a terminating base-$5$ fraction:',
      setupMath: 'x = (0.23)_5',
      branches: [
        {
          pillMath: 'a_{-1} = 2,\\; a_{-2} = 3,\\; a_{-j} = 0 \\; (j \\ge 3)',
          pillTone: 'blue',
          label: 'stops after $2$ fractional digits',
        },
        {
          pillMath: 'x = 2\\cdot 5^{-1} + 3\\cdot 5^{-2} = \\frac{10}{25} + \\frac{3}{25}',
          pillTone: 'gold',
          label: 'rewrites both terms over denominator $5^2 = 25$',
        },
      ],
      conclusion: {
        connector: 'give',
        pillMath: '(0.23)_5 = \\frac{13}{25}',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'Write $(0.34)_5$ as a fraction $\\frac{u}{25}$. What is the numerator $u$?',
        inputPrefix: '$u =$',
        acceptedAnswers: ['19'],
        correctFeedback: 'Right: $(0.34)_5 = \\frac{3}{5} + \\frac{4}{25} = \\frac{15 + 4}{25} = \\frac{19}{25}$.',
        wrongFeedback: 'Add $3 \\cdot 5^{-1} + 4 \\cdot 5^{-2}$ over the common denominator $25$.',
        revealAnswer: 'Answer: $u = 19$, since $\\frac{3}{5} + \\frac{4}{25} = \\frac{19}{25}$.',
      },
    },
    proof: {
      eyebrow: 'Geometric Series Check',
      title: 'Why Every Radix Tail Converges Inside $[0, 1]$',
      tone: 'blue',
      steps: [
        {
          heading: '1. Bound any digit tail by the all-$(b - 1)$ series',
          whyMove: 'Replace every digit by its largest allowed value $b - 1$ to get a simple geometric upper bound.',
          lines: [
            {
              math: '0 \\le a_{-j} b^{-j} \\le (b - 1) b^{-j} \\qquad (\\forall\\, j \\ge 1)',
              reason: 'Every fractional digit satisfies $0 \\le a_{-j} \\le b - 1$, and $b^{-j} > 0$.',
            },
            {
              math: '\\sum_{j=1}^{k} (b - 1) b^{-j} = (b - 1) \\cdot \\frac{b^{-1}(1 - b^{-k})}{1 - b^{-1}} = 1 - b^{-k} \\xrightarrow{k \\to \\infty} 1',
              reason: 'The finite geometric sum collapses to $1 - b^{-k}$, which approaches $1$ since $b \\ge 2$.',
              highlight: true,
            },
            {
              math: '0 \\le \\sum_{j=1}^{\\infty} a_{-j} b^{-j} \\le \\sum_{j=1}^{\\infty} (b - 1) b^{-j} = 1',
              reason: 'Increasing partial sums bounded above by $1$ must converge to a limit inside $[0, 1]$.',
            },
          ],
        },
        {
          heading: '2. Read preperiod $t$ and period $L$ on two tails',
          whyMove: 'Locate where repetition starts and sum a purely periodic block as a geometric series.',
          lines: [
            {
              math: '(0.41\\overline{6})_{10}:\\; a_{-1} = 4,\\; a_{-2} = 1,\\; a_{-j} = 6 \\; (j \\ge 3) \\implies t = 2,\\; L = 1',
              reason: 'Matching $a_{-(j+1)} = a_{-j}$ fails at $j = 2$ ($6 \\neq 1$) and holds for every $j > 2$.',
            },
            {
              math: '(0.\\overline{0110})_2 = \\frac{0\\cdot 8 + 1\\cdot 4 + 1\\cdot 2 + 0}{2^4 - 1} = \\frac{6}{15} = \\frac{2}{5} \\qquad (t = 0,\\; L = 4)',
              reason: 'An $L$-digit repeating block sums using $\\sum_{j=1}^{\\infty} b^{-jL} = 1/(b^L - 1)$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-def34-term-per',
        label: 'Edge case:',
        prompt: 'Does Definition 3.4 count every terminating expansion as eventually periodic?',
        answer: 'Yes. Once $a_{-j} = 0$ for all $j > t$, we have $a_{-(j+1)} = a_{-j} = 0$ for all $j > t$, which is eventually periodic with preperiod $t$ and period $L = 1$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: why did our upper bound give the closed interval $[0, 1]$ instead of $[0, 1)$?',
      answer: 'Setting every fractional digit to $b - 1$ makes $(0.\\overline{b - 1})_b$ converge to $1$ itself. That endpoint tie creates the dual spelling $(1.000\\dots)_b = (0.\\overline{b - 1})_b$ proved in the next theorem.',
    },
  },

  '3/thm-3.5': {
    intuition: {
      kind: 'key-tip',
      text: 'Long division of a reduced fraction $p/q$ in base $b$ tracks only remainders modulo $q$. Factors of $q$ shared with $b$ clear out first, and the rest settles into a cycle.',
    },
    statementFlow: {
      label: 'Statement:',
      subtitle: 'for base $b > 1$ and $x > 0$ (if $x \\in \\mathbb{Q} \\setminus \\mathbb{Z}$, write $\\{x\\} = p/q$ reduced with $q = q_0 q_1$, $q_0$ $b$-smooth)',
      rows: [
        {
          badge: '(a)',
          title: 'Greedy Existence',
          parts: [
            { type: 'pill', math: 'r_0 = \\{x\\},\\; a_{-j} = \\lfloor b r_{j-1} \\rfloor', tone: 'blue' },
            { type: 'connector', text: '&' },
            { type: 'pill', math: 'r_j = \\{b r_{j-1}\\} \\in [0, 1)', tone: 'green' },
          ],
        },
        {
          badge: '(b)',
          title: 'Two Expansions ($b$-adic)',
          parts: [
            { type: 'pill', math: '\\text{Two expansions (unique otherwise)}', tone: 'red' },
            { type: 'connector', text: '⇔', tone: 'accent' },
            { type: 'pill', math: 'x = m / b^k \\; (m \\in \\mathbb{Z}_{>0},\\; k \\in \\mathbb{Z}_{\\ge 0})', tone: 'gold' },
          ],
        },
        {
          badge: '(c)',
          title: 'Preperiod & Period',
          highlight: true,
          parts: [
            { type: 'pill', math: 'q = q_0 q_1 \\; (\\gcd(q_1, b) = 1)', tone: 'blue' },
            { type: 'connector', text: 'gives', tone: 'accent' },
            { type: 'pill', math: 't = \\min\\{k \\ge 0 : q_0 \\mid b^k\\}', tone: 'violet' },
            { type: 'connector', text: '&' },
            { type: 'pill', math: 'q_1 = 1 \\text{ (term.)} \\;\\lor\\; L = \\operatorname{ord}_{q_1}(b)', tone: 'green' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Reading termination, preperiod $t$, and period $L$ from $q = q_0 q_1$',
      caption: 'Split the reduced denominator $q$ into primes dividing $b$ ($q_0$) and primes coprime to $b$ ($q_1$).',
      headers: ['Reduced $p/q$ & base $b$', 'Split $q = q_0 \\cdot q_1$', 'Predicted $(t, L)$', 'Actual expansion'],
      rows: [
        { cells: ['$\\frac{3}{16}$ in base $10$', '$q_0 = 2^4 = 16,\\; q_1 = 1$', 'Terminates ($t = 4$, since $16 \\mid 10^4$)', '$0.1875$ (dual $0.1874\\overline{9}$)'] },
        { cells: ['$\\frac{5}{18}$ in base $10$', '$q_0 = 2,\\; q_1 = 9$', '$t = 1,\\; L = \\operatorname{ord}_9(10) = 1$', '$0.2\\overline{7}$'] },
        { cells: ['$\\frac{11}{28}$ in base $10$', '$q_0 = 2^2 = 4,\\; q_1 = 7$', '$t = 2,\\; L = \\operatorname{ord}_7(10) = 6$', '$0.39\\overline{285714}$'], highlight: true },
        { cells: ['$\\frac{1}{15}$ in base $2$', '$q_0 = 1,\\; q_1 = 15$', '$t = 0,\\; L = \\operatorname{ord}_{15}(2) = 4$', '$(0.\\overline{0001})_2$'] },
      ],
      footer: 'Here $q_0$ sets only the preperiod $t$ and $q_1$ sets only the period $L$; once $\\gcd(p, q) = 1$, the numerator $p$ changes neither.',
    },
    example: {
      heading: 'Predict the decimal structure of a fresh fraction:',
      setupMath: '\\frac{5}{26} \\text{ in base } b = 10 \\qquad (\\gcd(5, 26) = 1)',
      branches: [
        {
          pillMath: '26 = 2 \\cdot 13 \\implies q_0 = 2,\\; q_1 = 13',
          pillTone: 'blue',
          label: '$2 \\nmid 1$ while $2 \\mid 10$ fixes the preperiod at $t = 1$',
        },
        {
          pillMath: '10^1\\equiv 10,\\; 10^2\\equiv 9,\\; 10^3\\equiv -1,\\; 10^6\\equiv 1 \\pmod{13}',
          pillTone: 'gold',
          label: 'smallest positive exponent with $13 \\mid (10^L - 1)$ is $L = 6$',
        },
      ],
      conclusion: {
        connector: 'confirm',
        pillMath: '\\frac{5}{26} = 0.1\\overline{923076} \\; (t = 1,\\; L = 6)',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'For the reduced fraction $\\frac{5}{44}$ in base $10$, what is its minimal period length $L$?',
        inputPrefix: '$L =$',
        acceptedAnswers: ['2'],
        correctFeedback: 'Right: $44 = 4 \\cdot 11$ gives $q_1 = 11$, and $10^1 \\equiv -1$, $10^2 \\equiv 1 \\pmod{11}$, so $L = \\operatorname{ord}_{11}(10) = 2$ (matching $5/44 = 0.11\\overline{36}$).',
        wrongFeedback: 'Factor $44 = q_0 q_1$ with $q_0 = 4$ and $q_1 = 11$, then find the smallest $L \\ge 1$ with $11 \\mid (10^L - 1)$.',
        revealAnswer: 'Answer: $L = 2$, since $q_1 = 11$ divides $10^2 - 1 = 99$ but not $9$, matching $5/44 = 0.11\\overline{36}$.',
      },
    },
    proof: {
      eyebrow: 'Greedy Remainders + Pigeonhole + Coprime Split',
      title: 'Proof of Existence, Dual Spellings, and Exact Periods',
      tone: 'violet',
      steps: [
        {
          heading: '1. Part (a): greedy extraction converges without $(b - 1)$-tails',
          whyMove: 'Unroll the greedy recursion step by step so the leftover error shrinks geometrically to $0$.',
          lines: [
            {
              math: 'r_0 = \\{x\\} \\in [0, 1); \\qquad a_{-j} = \\lfloor b r_{j-1} \\rfloor \\in \\{0, \\dots, b - 1\\},\\; r_j = b r_{j-1} - a_{-j} \\in [0, 1)',
              reason: 'Since $0 \\le b r_{j-1} < b$, its floor is a valid base-$b$ digit and the fractional part stays in $[0, 1)$.',
            },
            {
              math: '0 \\le r_0 - \\left(\\frac{a_{-1}}{b} + \\frac{a_{-2}}{b^2} + \\dots + \\frac{a_{-j}}{b^j}\\right) = \\frac{r_j}{b^j} < b^{-j} \\xrightarrow{j \\to \\infty} 0',
              reason: 'Unrolling shows the series hits $\\{x\\}$ (and cannot end in all $(b - 1)$s, or else $r_t = 1$, contradicting $r_t < 1$).',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Part (b): two expansions occur only for $b$-adic rationals',
          whyMove: 'Compare two distinct expansions at their highest differing position and bound the remaining tail against $1$.',
          lines: [
            {
              math: 's := \\max\\{j : a_j \\neq c_j\\}, \\quad a_s > c_s \\implies 1 \\le a_s - c_s = \\sum_{j=1}^{\\infty} (c_{s-j} - a_{s-j}) b^{-j} \\le \\sum_{j=1}^{\\infty} (b - 1)b^{-j} = 1',
              reason: 'After padding the shorter integer part with zeros and taking $a_s > c_s$ by symmetry, both bounds must tighten to equality at every $j \\ge 1$.',
              highlight: true,
            },
            {
              math: 'a_s - c_s = 1,\\; c_{s-j} = b - 1,\\; a_{s-j} = 0 \\; (\\forall j \\ge 1) \\implies x = \\frac{m}{b^{\\max(0, -s)}}',
              reason: 'Any pair of distinct expansions must be one terminating and one $(b - 1)$-tail, giving at most two; every $m/b^k$ has both since $\\sum_{j=1}^{\\infty}(b - 1)b^{-j} = 1$.',
            },
          ],
        },
        {
          heading: '3. Part (c): periodicity $\\iff$ rationality, termination, and $L = \\operatorname{ord}_{q_1}(b)$',
          whyMove: 'Sum periodic tails as rationals, and in reverse track the base-$b$ remainders modulo $q$ with Pigeonhole.',
          lines: [
            {
              math: '\\text{Eventually periodic} \\implies x = I + \\frac{m_1}{b^t} + \\frac{m_2}{b^t(b^L - 1)} \\in \\mathbb{Q}',
              reason: 'With integer part $I = \\sum_{i=0}^k a_i b^i$, preperiod $m_1 = \\sum_{j=1}^t a_{-j} b^{t-j}$, and period block $m_2 = \\sum_{j=1}^L a_{-(t+j)} b^{L-j}$, the geometric sum places $x \\in \\mathbb{Q}$ (even when $I = x - 1$ with a $(b - 1)$-tail).',
            },
            {
              math: '\\{x\\} = \\frac{p}{q} \\; (\\gcd(p, q) = 1),\\; q = q_0 q_1 \\; (\\gcd(q_1, b) = 1),\\; p_j := q r_j \\equiv b^j p \\pmod{q}',
              reason: 'If $\\{x\\} = 0$, the tail terminates with $r_j = 0$; otherwise $\\gcd(p, q) = 1$ gives $r_j = 0 \\iff q_0 q_1 \\mid b^j$, which happens iff $q_1 = 1$.',
            },
            {
              math: 'q_1 > 1 \\xrightarrow{\\text{Pigeonhole on } 1, b, \\dots, b^{q_1}} q_1 \\mid b^{j_1}(b^{j_2 - j_1} - 1) \\xrightarrow{\\text{Thm 1.8(d)}} q_1 \\mid (b^{j_2 - j_1} - 1)',
              reason: 'Two powers $0 \\le j_1 < j_2 \\le q_1$ match mod $q_1$; since $\\gcd(q_1, b^{j_1}) = 1$, Thm 1.8(d) cancels $b^{j_1}$, so a least $L = \\operatorname{ord}_{q_1}(b)$ exists.',
              highlight: true,
            },
          ],
        },
        {
          heading: '4. Minimality of $t$ and $L$ when $q_1 > 1$',
          whyMove: 'Turn digit repetition into equal remainders and split divisibility across the coprime factors $q_0$ and $q_1$.',
          lines: [
            {
              math: 'a_{-(j+L_0)} = a_{-j} \\; (\\forall j > t_0) \\iff r_{j+L_0} = r_j \\; (\\forall j \\ge t_0) \\iff q_0 q_1 \\mid b^j(b^{L_0} - 1)p',
              reason: 'Equal remainders produce identical greedy digits, and identical tails yield equal remainders $r_j = (0.a_{-(j+1)} a_{-(j+2)}\\dots)_b$.',
            },
            {
              math: '\\gcd(p, q_0 q_1) = \\gcd(q_0, q_1) = \\gcd(q_0, b^{L_0} - 1) = \\gcd(q_1, b^j) = 1',
              reason: 'Every prime dividing $q_0$ divides $b$ and hence cannot divide $b^{L_0} - 1$; likewise $q_1$ shares no prime with $b^j$.',
            },
            {
              math: 'q_0 q_1 \\mid b^j(b^{L_0} - 1)p \\xrightarrow{\\text{Thm 1.8(c)–(d)}} \\bigl(q_0 \\mid b^j \\;\\land\\; q_1 \\mid (b^{L_0} - 1)\\bigr) \\iff \\bigl(j \\ge t \\;\\land\\; L \\mid L_0\\bigr)',
              reason: 'By Lem 1.17, $q_1 \\mid (b^{L_0} - 1)$ implies $q_1 \\mid b^{\\gcd(L_0, L)} - 1$, so minimality of $L$ forces $L \\mid L_0$, proving both $t$ and $L$ minimal.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm35-reduced',
        label: 'Why reduce first:',
        prompt: 'What goes wrong if you apply Theorem 3.5(c) to $\\frac{7}{28}$ before canceling common factors?',
        answer: 'Using unreduced $q = 28 = 4 \\cdot 7$ gives $q_1 = 7$ and predicts period $L = 6$. Reducing first yields $\\frac{1}{4}$ with $q_0 = 4, q_1 = 1$, which terminates as $0.25$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: why does the decimal preperiod of $\\frac{p}{q}$ equal $t = \\max(v_2(q), v_5(q))$?',
      answer: 'For base $10 = 2 \\cdot 5$, we have $q_0 = 2^{v_2(q)} 5^{v_5(q)}$. By Thm 2.13(2), $q_0 \\mid 10^t = 2^t 5^t$ holds iff $t \\ge v_2(q)$ and $t \\ge v_5(q)$, so the least such $t$ is $\\max(v_2(q), v_5(q))$.',
    },
  },

  '3/thm-3.7': {
    intuition: {
      kind: 'key-tip',
      text: 'A base-$b$ number is just a polynomial $P(b)$ in its base. Replacing $b$ with $1$, $-1$, or $0$ modulo $d$ gives the digit-sum, alternating, and trailing-digit tests.',
    },
    statementFlow: {
      label: 'Universal Rules:',
      subtitle: 'for $P(x) = \\sum_{i=0}^{k} a_i x^i \\in \\mathbb{Z}[x]$ in (a), and $N = (a_k \\dots a_0)_b = P(b)$ in (b)–(d)',
      rows: [
        {
          badge: '(a)',
          title: 'Polynomial Law',
          highlight: true,
          parts: [
            { type: 'pill', math: 'u \\equiv v \\pmod{d}', tone: 'blue' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: 'P(u) \\equiv P(v) \\pmod{d}', tone: 'green' },
          ],
        },
        {
          badge: '(b)',
          title: 'Divisors of $b - 1$',
          parts: [
            { type: 'pill', math: 'd \\mid (b - 1)', tone: 'gold' },
            { type: 'connector', text: 'gives', tone: 'accent' },
            { type: 'pill', math: 'N \\equiv \\sum_{i=0}^{k} a_i \\pmod{d}', tone: 'green' },
          ],
        },
        {
          badge: '(c)',
          title: 'Divisors of $b + 1$',
          parts: [
            { type: 'pill', math: 'd \\mid (b + 1)', tone: 'violet' },
            { type: 'connector', text: 'gives', tone: 'accent' },
            { type: 'pill', math: 'N \\equiv \\sum_{i=0}^{k} (-1)^i a_i \\pmod{d}', tone: 'green' },
          ],
        },
        {
          badge: '(d)',
          title: 'Divisors of $b^r$',
          parts: [
            { type: 'pill', math: 'd \\mid b^r', tone: 'blue' },
            { type: 'connector', text: 'gives', tone: 'accent' },
            { type: 'pill', math: 'N \\equiv \\sum_{i=0}^{\\min(k, r-1)} a_i b^i \\pmod{d}', tone: 'green' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Three divisibility tests on $N = (29A)_{12} = 406$ ($A = 10$)',
      caption: 'The single polynomial $P(x) = 2x^2 + 9x + 10$ at $x = 12$ handles three different divisors.',
      headers: ['Rule & modulus', 'Base reduction', 'Shortcut evaluation', 'Exact check on $406$'],
      rows: [
        { cells: ['Part (b): $d = 11 \\mid (12 - 1)$', '$12 \\equiv 1 \\pmod{11}$', '$P(1) = 2 + 9 + 10 = 21 \\equiv 10 \\pmod{11}$', '$406 = 11(36) + 10$'] },
        { cells: ['Part (c): $d = 13 \\mid (12 + 1)$', '$12 \\equiv -1 \\pmod{13}$', '$P(-1) = 10 - 9 + 2 = 3 \\pmod{13}$', '$406 = 13(31) + 3$'], highlight: true },
        { cells: ['Part (d): $d = 9 \\mid 12^2 = 144$', '$12^2 \\equiv 0 \\pmod{9}$', 'Last $2$ digits $(9A)_{12} = 118 \\equiv 1 \\pmod{9}$', '$406 = 9(45) + 1$'] },
      ],
      footer: 'In Part (c), signs start with $+1$ on the units digit: $+a_0 - a_1 + a_2 = 10 - 9 + 2 = 3$.',
    },
    example: {
      heading: 'Use parts (b) and (c) in base $9$ on:',
      setupMath: 'N = (3475)_9 = 2579',
      branches: [
        {
          pillMath: '8 = 9 - 1 \\implies N \\equiv 3 + 4 + 7 + 5 = 19 \\equiv 3 \\pmod{8}',
          pillTone: 'blue',
          label: 'matches $2579 = 8(322) + 3$',
        },
        {
          pillMath: '10 = 9 + 1 \\implies N \\equiv 5 - 7 + 4 - 3 = -1 \\equiv 9 \\pmod{10}',
          pillTone: 'gold',
          label: 'finds the decimal units digit $9$ without converting $N$',
        },
      ],
      conclusion: {
        connector: 'give',
        pillMath: 'N \\equiv 3 \\pmod{8},\\quad N \\equiv 9 \\pmod{10}',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'Find the remainder when the base-$7$ integer $(4263)_7$ is divided by $6$:',
        inputPrefix: 'remainder $=$',
        acceptedAnswers: ['3'],
        correctFeedback: 'Right: since $7 \\equiv 1 \\pmod{6}$, $(4263)_7 \\equiv 4 + 2 + 6 + 3 = 15 \\equiv 3 \\pmod{6}$ (matching $1515 = 6 \\cdot 252 + 3$).',
        wrongFeedback: 'Since $6 = 7 - 1$, add the base-$7$ digits $4 + 2 + 6 + 3$ and reduce modulo $6$.',
        revealAnswer: 'Answer: $3$, since $7 \\equiv 1 \\pmod{6}$ gives $(4263)_7 \\equiv 4 + 2 + 6 + 3 = 15 \\equiv 3 \\pmod{6}$.',
      },
    },
    proof: {
      eyebrow: 'Power-Difference Factorization (Thm 2.15)',
      title: 'Proof of the Polynomial Law and Base-$b$ Rules',
      tone: 'blue',
      steps: [
        {
          heading: '1. Part (a): show $d \\mid (u - v) \\implies d \\mid (P(u) - P(v))$',
          whyMove: 'Factor $u - v$ from each power difference $u^i - v^i$ and combine the terms linearly.',
          lines: [
            {
              math: 'P(u) - P(v) = \\sum_{i=0}^{k} a_i (u^i - v^i) = \\sum_{i=1}^{k} a_i (u^i - v^i)',
              reason: 'The constant terms $a_0 - a_0 = 0$ cancel out.',
            },
            {
              math: 'i \\ge 1 \\implies u^i - v^i = (u - v)(u^{i-1} + u^{i-2}v + \\dots + v^{i-1}) \\xrightarrow{d \\mid (u - v)} d \\mid (u^i - v^i)',
              reason: 'By Thm 2.15(2) and transitivity (Thm 1.5(d)), $d$ divides each monomial difference $u^i - v^i$.',
              highlight: true,
            },
            {
              math: 'a_i \\in \\mathbb{Z} \\xrightarrow{\\text{Thm 1.5(g)}} d \\mid \\sum_{i=1}^{k} a_i (u^i - v^i) = P(u) - P(v)',
              reason: 'Any integer linear combination of multiples of $d$ is also divisible by $d$.',
            },
          ],
        },
        {
          heading: '2. Parts (b) and (c): plug $v = 1$ and $v = -1$ into $P(x) = \\sum_{i=0}^k a_i x^i$',
          whyMove: 'View $N = P(b)$ as a polynomial value and substitute $b \\equiv 1$ or $b \\equiv -1$ modulo $d$.',
          lines: [
            {
              math: 'd \\mid (b - 1) \\implies N = P(b) \\equiv P(1) = \\sum_{i=0}^{k} a_i \\pmod{d}',
              reason: 'Apply part (a) with $u = b$ and $v = 1$.',
            },
            {
              math: 'd \\mid (b + 1) = b - (-1) \\implies N = P(b) \\equiv P(-1) = \\sum_{i=0}^{k} (-1)^i a_i \\pmod{d}',
              reason: 'Apply part (a) with $u = b$ and $v = -1$, so the units digit $a_0$ carries $(-1)^0 = +1$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Part (d): drop all terms at index $i \\ge r$ when $d \\mid b^r$',
          whyMove: 'Separate the last $r$ digits from the higher terms, which all share a factor of $b^r$.',
          lines: [
            {
              math: 'N = \\sum_{i=0}^{\\min(k, r-1)} a_i b^i + b^r \\sum_{i=r}^{k} a_i b^{i-r}',
              reason: 'Split $N$ into its trailing $r$ digits plus a multiple of $b^r$ (empty sum when $k < r$).',
            },
            {
              math: 'd \\mid b^r \\implies d \\mid \\left(N - \\sum_{i=0}^{\\min(k, r-1)} a_i b^i\\right) \\implies N \\equiv \\sum_{i=0}^{\\min(k, r-1)} a_i b^i \\pmod{d}',
              reason: 'Since $d \\mid b^r$, every term with $i \\ge r$ vanishes modulo $d$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm37-nonint',
        label: 'Integer-coefficient check:',
        prompt: 'Does part (a) still hold if $P(x)$ has rational coefficients, such as $P(x) = \\frac{1}{2}x(x + 1)$?',
        answer: 'No. For $P(x) = \\frac{1}{2}x(x + 1)$ and $d = 2$, we have $0 \\equiv 2 \\pmod{2}$, yet $P(0) = 0$ while $P(2) = 3 \\equiv 1 \\pmod{2}$. Any denominator sharing a factor with $d$ can break part (a).',
      },
    ],
    thinkPrompt: {
      question: 'Think: how does Theorem 3.7 give the $3$-digit decimal block tests with no extra proof?',
      answer: 'Grouping decimal digits in threes rewrites $N$ in base $B = 1000$. Applying parts (b) and (c) to $B - 1 = 999 = 27 \\cdot 37$ and $B + 1 = 1001 = 7 \\cdot 11 \\cdot 13$ gives both rules directly.',
    },
  },

  '3/def-3.10': {
    intuition: {
      kind: 'basic',
      text: 'A string of $n$ ones in base $b$ is just the geometric sum $(b^n - 1)/(b - 1)$. Writing it as one fraction turns digit-string questions into plain exponential algebra.',
    },
    statementFlow: {
      label: 'Definition:',
      subtitle: 'for base $b \\ge 2$ and length $n \\in \\mathbb{Z}_{>0}$',
      rows: [
        {
          badge: 'Base $b$',
          title: 'Generalized Repunit',
          highlight: true,
          parts: [
            { type: 'pill', math: 'R_n^{(b)} := (\\underbrace{11\\dots 1}_{n})_b', tone: 'blue' },
            { type: 'connector', text: '$=$', tone: 'accent' },
            { type: 'pill', math: '\\sum_{j=0}^{n-1} b^j = \\dfrac{b^n - 1}{b - 1}', tone: 'green' },
          ],
        },
        {
          badge: 'Base $10$',
          title: 'Decimal Repunit',
          parts: [
            { type: 'pill', math: 'R_n = \\dfrac{10^n - 1}{9}', tone: 'gold' },
            { type: 'connector', text: '&' },
            { type: 'pill', math: 'R_1 = 1,\\; R_2 = 11,\\; R_3 = 111,\\; \\dots', tone: 'violet' },
          ],
        },
        {
          badge: 'Base $2$',
          title: 'Mersenne Numbers',
          parts: [
            { type: 'pill', math: 'R_n^{(2)} = 2^n - 1 = M_n', tone: 'blue' },
            { type: 'connector', text: 'since $b - 1 = 1$', tone: 'accent' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'property-grid',
      heading: 'Four key patterns of base-$b$ repunits',
      cards: [
        {
          math: 'R_4^{(3)} = (1111)_3 = \\frac{3^4 - 1}{2} = 40',
          label: 'Splits into $2$-digit blocks: $R_2^{(3)} R_2^{(9)} = (11)_3(101)_3 = 4 \\cdot 10 = 40$.',
          tone: 'blue',
        },
        {
          math: 'R_3^{(5)} = (111)_5 = \\frac{5^3 - 1}{4} = 31',
          label: 'Prime index $n = 3$ gives a prime here, though in base $10$, $R_3 = 111 = 3 \\cdot 37$ is composite.',
          tone: 'green',
        },
        {
          math: 'R_6^{(b)} = R_2^{(b)} R_3^{(b^2)} = R_3^{(b)} R_2^{(b^3)}',
          label: 'Grouping $6$ ones as $3$ pairs or $2$ triples produces two different factorizations.',
          tone: 'gold',
        },
        {
          math: 'R_{m+n}^{(b)} = b^n R_m^{(b)} + R_n^{(b)}',
          label: 'Joining $m$ ones to $n$ ones shifts the left block by $b^n$.',
          tone: 'violet',
        },
      ],
    },
    example: {
      heading: 'See both block factorizations on the base-$3$ repunit:',
      setupMath: 'R_6^{(3)} = (111111)_3 = \\frac{3^6 - 1}{2} = 364',
      branches: [
        {
          pillMath: '3\\text{ blocks of } 2:\\; (11)_3 (10101)_3 = 4 \\cdot 91 = 364',
          pillTone: 'blue',
          label: 'uses $R_2^{(3)} = 4$ and $R_3^{(9)} = 1 + 9 + 81 = 91$',
        },
        {
          pillMath: '2\\text{ blocks of } 3:\\; (111)_3 (1001)_3 = 13 \\cdot 28 = 364',
          pillTone: 'gold',
          label: 'uses $R_3^{(3)} = 13$ and $R_2^{(27)} = 1 + 27 = 28$',
        },
      ],
      conclusion: {
        connector: 'match',
        pillMath: '364 = 4 \\cdot 91 = 13 \\cdot 28',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'Compute the decimal value of the base-$4$ repunit $R_4^{(4)} = (1111)_4$:',
        inputPrefix: '$R_4^{(4)} =$',
        acceptedAnswers: ['85'],
        correctFeedback: 'Right: $R_4^{(4)} = \\frac{4^4 - 1}{4 - 1} = \\frac{255}{3} = 85$ (or $64 + 16 + 4 + 1 = 85$).',
        wrongFeedback: 'Compute $\\frac{4^4 - 1}{4 - 1} = \\frac{255}{3}$, or add $4^3 + 4^2 + 4 + 1$.',
        revealAnswer: 'Answer: $85$, since $R_4^{(4)} = (4^4 - 1)/3 = 255/3 = 85$.',
      },
    },
    proof: {
      eyebrow: 'Geometric Sum & Block Grouping',
      title: 'Closed Form and Block Factorization',
      tone: 'gold',
      steps: [
        {
          heading: '1. Closed formula $R_n^{(b)} = (b^n - 1)/(b - 1)$',
          whyMove: 'Multiply $R_n^{(b)}$ by $b - 1$ so every interior power of $b$ cancels in pairs.',
          lines: [
            {
              math: '(b - 1) R_n^{(b)} = (b - 1)\\sum_{j=0}^{n-1} b^j = \\sum_{j=0}^{n-1} (b^{j+1} - b^j) = b^n - 1',
              reason: 'Every middle term $b, b^2, \\dots, b^{n-1}$ cancels in pairs (Thm 2.15(2)).',
              highlight: true,
            },
            {
              math: 'b \\ge 2 \\implies b - 1 \\ge 1 > 0 \\implies R_n^{(b)} = \\frac{b^n - 1}{b - 1}',
              reason: 'Since $b - 1 \\ge 1$, dividing both sides by $b - 1$ gives the closed form for every $n \\ge 1$.',
            },
          ],
        },
        {
          heading: '2. Block factorization $R_{km}^{(b)} = R_m^{(b)} \\cdot R_k^{(b^m)}$',
          whyMove: 'Group $km$ ones into $k$ equal chunks of length $m$ and factor out $R_m^{(b)}$.',
          lines: [
            {
              math: 'R_{km}^{(b)} = \\frac{(b^m)^k - 1}{b - 1} = \\frac{b^m - 1}{b - 1} \\sum_{j=0}^{k-1} (b^m)^j = R_m^{(b)} \\cdot R_k^{(b^m)}',
              reason: 'Factoring $b^m - 1$ from $(b^m)^k - 1$ splits the repunit into $k$ blocks of $m$ ones.',
              highlight: true,
            },
            {
              math: 'k, m \\ge 2 \\implies R_m^{(b)} \\ge b + 1 > 1 \\;\\land\\; R_k^{(b^m)} \\ge b^m + 1 > 1 \\implies R_{km}^{(b)} \\text{ composite}',
              reason: 'Both factors exceed $1$ when $k, m \\ge 2$, so a prime repunit with $n \\ge 2$ must have prime index $n$.',
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-def310-converse',
        label: 'Converse check:',
        prompt: 'If $p$ is prime, must the decimal repunit $R_p = (10^p - 1)/9$ be prime?',
        answer: 'No. Prime index is necessary for $n \\ge 2$, not sufficient: $R_3 = 3 \\cdot 37$, $R_5 = 41 \\cdot 271$, and $R_7 = 239 \\cdot 4649$ are all composite. After $R_2 = 11$, the next prime is $R_{19}$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: why do we require $n \\ge 2$ when saying a prime repunit must have prime index $n$?',
      answer: 'At $n = 1$, $R_1^{(b)} = 1$ is neither prime nor composite (Def 2.1), and $1$ is not prime; the block factorization $n = km$ with $k, m \\ge 2$ applies only to composite indices $n \\ge 4$.',
    },
  },

  '3/lem-3.11': {
    intuition: {
      kind: 'key-tip',
      text: 'Multiplying $R_m^{(b)}$ and $R_n^{(b)}$ by $b - 1$ clears the denominator and turns their GCD into $\\gcd(b^m - 1, b^n - 1)$, which Lemma 1.17 already solves.',
    },
    statementFlow: {
      label: 'Statement:',
      subtitle: 'for base $b \\ge 2$ and positive integers $m, n$',
      rows: [
        {
          badge: '(a)',
          title: 'Divisibility Equivalence',
          parts: [
            { type: 'pill', math: 'R_m^{(b)} \\mid R_n^{(b)}', tone: 'blue' },
            { type: 'connector', text: '⇔', tone: 'accent' },
            { type: 'pill', math: 'm \\mid n', tone: 'green' },
          ],
        },
        {
          badge: '(b)',
          title: 'Strong Divisibility GCD',
          highlight: true,
          parts: [
            { type: 'pill', math: '\\gcd\\!\\left(R_m^{(b)},\\; R_n^{(b)}\\right)', tone: 'gold' },
            { type: 'connector', text: '$=$', tone: 'accent' },
            { type: 'pill', math: 'R_{\\gcd(m, n)}^{(b)}', tone: 'green' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'factor-overlap',
      heading: 'Block divisors of $R_{12}$ and $R_{18}$ meet at $\\gcd(12, 18) = 6$',
      caption: 'Each divisor of the index produces a repunit divisor, and the largest shared index sets the GCD.',
      rows: [
        {
          label: 'Divisors of $R_{12}$:',
          items: [
            { math: 'R_1', tone: 'blue' },
            { math: 'R_2', tone: 'blue' },
            { math: 'R_3', tone: 'blue' },
            { math: 'R_4', tone: 'violet' },
            { math: 'R_6', tone: 'green', highlight: true },
            { math: 'R_{12}', tone: 'violet' },
          ],
          note: 'indices $d \\mid 12$',
        },
        {
          label: 'Divisors of $R_{18}$:',
          items: [
            { math: 'R_1', tone: 'blue' },
            { math: 'R_2', tone: 'blue' },
            { math: 'R_3', tone: 'blue' },
            { math: 'R_6', tone: 'green', highlight: true },
            { math: 'R_9', tone: 'gold' },
            { math: 'R_{18}', tone: 'gold' },
          ],
          note: 'indices $d \\mid 18$',
        },
      ],
      takeawayMath: '\\gcd(R_{12}^{(b)}, R_{18}^{(b)}) = R_{\\gcd(12, 18)}^{(b)} = R_6^{(b)} \\qquad (\\text{for } b = 2:\\; \\gcd(4095, 262143) = 63 = 2^6 - 1)',
      takeawayNote: 'No extra prime factor slips into $\\gcd(R_{12}^{(b)}, R_{18}^{(b)})$ beyond $R_6^{(b)}$ itself.',
    },
    example: {
      heading: 'Follow Euclidean reduction inside the indices:',
      setupMath: '\\gcd(R_{14},\\; R_6) \\quad (b = 10)',
      branches: [
        {
          pillMath: 'R_{14} - 10^8 R_6 = R_8,\\quad R_8 - 10^2 R_6 = R_2',
          pillTone: 'blue',
          label: 'mirrors $14 = 2(6) + 2$ directly on the lengths',
        },
        {
          pillMath: '\\gcd(R_{14}, R_6) = \\gcd(R_2, R_6) = R_2 = 11',
          pillTone: 'gold',
          label: 'since $2 \\mid 6$ gives $R_2 \\mid R_6$',
        },
      ],
      conclusion: {
        connector: 'confirm',
        pillMath: '\\gcd(R_{14}, R_6) = R_{\\gcd(14, 6)} = R_2 = 11',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'Find the exact decimal integer $\\gcd(R_{12}, R_{16})$:',
        inputPrefix: '$\\gcd(R_{12}, R_{16}) =$',
        acceptedAnswers: ['1111'],
        correctFeedback: 'Right: $\\gcd(12, 16) = 4$, so $\\gcd(R_{12}, R_{16}) = R_4 = 1111$.',
        wrongFeedback: 'Find $d = \\gcd(12, 16)$ first, then write the $d$-digit decimal repunit $R_d$.',
        revealAnswer: 'Answer: $1111$, because $\\gcd(12, 16) = 4$ gives $\\gcd(R_{12}, R_{16}) = R_4 = 1111$.',
      },
    },
    proof: {
      eyebrow: 'GCD Scaling + Exponential GCD (Lem 1.17)',
      title: 'Proof of the Repunit GCD and Divisibility Laws',
      tone: 'green',
      steps: [
        {
          heading: '1. Part (b): scale by $b - 1$ and apply Lemma 1.17',
          whyMove: 'Scale both repunits by $b - 1$ using Thm 1.11 to turn them into $b^m - 1$ and $b^n - 1$.',
          lines: [
            {
              math: '(b - 1)\\gcd\\!\\left(R_m^{(b)},\\; R_n^{(b)}\\right) = \\gcd\\!\\left((b - 1)R_m^{(b)},\\; (b - 1)R_n^{(b)}\\right) = \\gcd(b^m - 1,\\; b^n - 1)',
              reason: 'Pull $b - 1 \\ge 1$ inside the GCD (Thm 1.11) and use $(b - 1)R_n^{(b)} = b^n - 1$ (Def 3.10).',
            },
            {
              math: '\\gcd(b^m - 1,\\; b^n - 1) = b^{\\gcd(m, n)} - 1 = (b - 1) R_{\\gcd(m, n)}^{(b)}',
              reason: 'Apply Lem 1.17 to $b^m - 1$ and $b^n - 1$ (valid since $b > 1$ and $\\gcd(b, 1) = 1$).',
              highlight: true,
            },
            {
              math: 'b - 1 > 0 \\implies \\gcd\\!\\left(R_m^{(b)},\\; R_n^{(b)}\\right) = R_{\\gcd(m, n)}^{(b)}',
              reason: 'Divide both sides by $b - 1 > 0$ to obtain part (b).',
            },
          ],
        },
        {
          heading: '2. Part (a): deduce $R_m^{(b)} \\mid R_n^{(b)} \\iff m \\mid n$',
          whyMove: 'Combine part (b) with the strict growth of $R_n^{(b)}$ as $n$ increases.',
          lines: [
            {
              math: 'R_m^{(b)} \\mid R_n^{(b)} \\iff \\gcd\\!\\left(R_m^{(b)},\\; R_n^{(b)}\\right) = R_m^{(b)} \\iff R_{\\gcd(m, n)}^{(b)} = R_m^{(b)}',
              reason: 'A positive integer divides another iff their GCD equals the first; then substitute part (b).',
            },
            {
              math: 'R_{n+1}^{(b)} - R_n^{(b)} = b^n > 0 \\implies R_1^{(b)} < R_2^{(b)} < R_3^{(b)} < \\dots',
              reason: 'Because $n \\mapsto R_n^{(b)}$ is strictly increasing on $\\mathbb{Z}_{>0}$, equal outputs force equal indices.',
            },
            {
              math: 'R_{\\gcd(m, n)}^{(b)} = R_m^{(b)} \\iff \\gcd(m, n) = m \\iff m \\mid n',
              reason: 'Matching the indices establishes both directions of $R_m^{(b)} \\mid R_n^{(b)} \\iff m \\mid n$ at once.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-lem311-coprime',
        label: 'Prime-indexed repunits:',
        prompt: 'What does Lemma 3.11 imply for the sequence $R_2, R_3, R_5, R_7, R_{11}, \\dots$ at prime indices?',
        answer: 'For distinct primes $p \\neq q$, $\\gcd(p, q) = 1$ gives $\\gcd(R_p, R_q) = R_1 = 1$. Every pair is coprime, giving another proof that infinitely many primes exist.',
      },
    ],
    thinkPrompt: {
      question: 'Think: why did Step 2 need $R_1^{(b)} < R_2^{(b)} < \\dots$ in its final step?',
      answer: 'The equality $R_{\\gcd(m, n)}^{(b)} = R_m^{(b)}$ matches two outputs of $n \\mapsto R_n^{(b)}$. Strict growth makes the map one-to-one, so equal outputs force $\\gcd(m, n) = m$.',
    },
  },

  '3/thm-3.12': {
    intuition: {
      kind: 'key-tip',
      text: 'For $R_n = (10^n - 1)/9$, primes split three ways: $2$ and $5$ never divide $R_n$, $3$ tracks $v_3(n)$, and every $p \\ge 7$ follows $\\operatorname{ord}_p(10) \\mid n$.',
    },
    statementFlow: {
      label: 'Three Prime Cases:',
      subtitle: 'for decimal repunits $R_n = (10^n - 1)/9$ ($n \\in \\mathbb{Z}_{>0}$)',
      rows: [
        {
          badge: '(a)',
          title: 'Primes $2$ and $5$',
          parts: [
            { type: 'pill', math: 'p \\in \\{2, 5\\}', tone: 'red' },
            { type: 'connector', text: 'implies', tone: 'accent' },
            { type: 'pill', math: 'p \\nmid R_n \\; (\\forall n \\ge 1)', tone: 'blue' },
          ],
        },
        {
          badge: '(b)',
          title: 'Exact $3$-adic Law',
          highlight: true,
          parts: [
            { type: 'pill', math: '3^a \\mid R_n \\iff 3^a \\mid n', tone: 'gold' },
            { type: 'connector', text: 'precisely', tone: 'accent' },
            { type: 'pill', math: 'v_3(R_n) = v_3(n)', tone: 'green' },
          ],
        },
        {
          badge: '(c)',
          title: 'Primes $p \\ge 7$ & Coprime $k$',
          parts: [
            { type: 'pill', math: 'p \\notin \\{2, 3, 5\\}:\\; p \\mid R_n \\iff \\operatorname{ord}_p(10) \\mid n', tone: 'violet' },
            { type: 'connector', text: '&' },
            { type: 'pill', math: '\\gcd(k, 10) = 1 \\implies k \\mid R_{m\\operatorname{ord}_{9k}(10)}', tone: 'green' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'How primes divide decimal repunits $R_n$',
      caption: 'Powers of $3$ follow $v_3(n)$, while primes $p \\ge 7$ wait for multiples of $\\operatorname{ord}_p(10)$.',
      headers: ['Divisor', 'Regime', 'Exact criterion for $d \\mid R_n$', 'First witness $R_n$'],
      rows: [
        { cells: ['$2$ or $5$', 'Part (a)', 'Never ($R_n \\equiv 1 \\pmod{10}$)', 'None'] },
        { cells: ['$3^3 = 27$', 'Part (b)', '$v_3(n) \\ge 3 \\iff 27 \\mid n$', '$R_{27}$ (since $v_3(27) = 3$)'], highlight: true },
        { cells: ['$11$', 'Part (c)', '$\\operatorname{ord}_{11}(10) = 2 \\mid n$', '$R_2 = 11$'] },
        { cells: ['$101$', 'Part (c)', '$\\operatorname{ord}_{101}(10) = 4 \\mid n$', '$R_4 = 1111 = 11 \\cdot 101$'] },
        { cells: ['$41$', 'Part (c)', '$\\operatorname{ord}_{41}(10) = 5 \\mid n$', '$R_5 = 11111 = 41 \\cdot 271$'] },
        { cells: ['$13$', 'Part (c)', '$\\operatorname{ord}_{13}(10) = 6 \\mid n$', '$R_6 = 111111 = 111 \\cdot 7 \\cdot 11 \\cdot 13$'] },
      ],
      footer: 'For a composite coprime divisor $k$, combine prime-power conditions with $\\operatorname{lcm}$ (or use $L = \\operatorname{ord}_{9k}(10)$ directly).',
    },
    example: {
      heading: 'Combine parts (b) and (c) for $k = 21$:',
      setupMath: 'k = 21 = 3 \\cdot 7 \\qquad (\\gcd(21, 10) = 1)',
      branches: [
        {
          pillMath: '3 \\mid R_n \\iff 3 \\mid n, \\qquad 7 \\mid R_n \\iff 6 \\mid n',
          pillTone: 'blue',
          label: 'part (b) gives $3 \\mid n$ and part (c) gives $\\operatorname{ord}_7(10) = 6 \\mid n$',
        },
        {
          pillMath: '9k = 189 \\implies 10^6 - 1 = 999999 = 189 \\cdot 5291',
          pillTone: 'gold',
          label: 'checks $L = \\operatorname{ord}_{189}(10) = 6$, so $21 \\mid R_{6m}$ for every $m \\ge 1$',
        },
      ],
      conclusion: {
        connector: 'give',
        pillMath: '21 \\mid R_n \\iff 6 \\mid n',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'What is the smallest positive integer $n$ with both $27 \\mid R_n$ and $11 \\mid R_n$?',
        inputPrefix: '$n =$',
        acceptedAnswers: ['54'],
        correctFeedback: 'Right: part (b) forces $27 \\mid n$ and part (c) forces $\\operatorname{ord}_{11}(10) = 2 \\mid n$, so the smallest match is $\\operatorname{lcm}(27, 2) = 54$.',
        wrongFeedback: 'Use part (b) for $27 = 3^3$ and part (c) for $11$ ($\\operatorname{ord}_{11}(10) = 2$), then take their least common multiple.',
        revealAnswer: 'Answer: $n = 54$, since $27 \\mid R_n \\iff 27 \\mid n$ and $11 \\mid R_n \\iff 2 \\mid n$, giving $\\operatorname{lcm}(27, 2) = 54$.',
      },
    },
    proof: {
      eyebrow: '3-adic Induction + Multiplicative Order',
      title: 'Proof of the Three Repunit Divisibility Laws',
      tone: 'violet',
      steps: [
        {
          heading: '1. Part (a): rule out $2$ and $5$',
          whyMove: 'Check the units digit of $R_n$ modulo $10$ to rule out $2$ and $5$ right away.',
          lines: [
            {
              math: 'R_n = 10 R_{n-1} + 1 \\equiv 1 \\pmod{10} \\qquad (R_0 := 0)',
              reason: 'Every decimal repunit ends in $1$, so neither $2$ nor $5$ divides $R_n$.',
            },
          ],
        },
        {
          heading: '2. Part (b): prove $v_3(R_{3^a}) = a$ and extend to $n = 3^a m$',
          whyMove: 'Reduce the block ratio $R_{3^{a+1}}/R_{3^a}$ modulo $9$ to show tripling the index adds one factor of $3$.',
          lines: [
            {
              math: 'a = 0:\\; R_1 = 1 \\implies v_3(R_1) = 0; \\qquad 10 \\equiv 1 \\pmod{9} \\implies 10^{3^a} \\equiv 1 \\pmod{9}',
              reason: 'Base case $a = 0$ holds directly, and $10 \\equiv 1 \\pmod 9$ stays $1 \\pmod 9$ under any power $3^a$.',
            },
            {
              math: '\\frac{R_{3^{a+1}}}{R_{3^a}} = 10^{2\\cdot 3^a} + 10^{3^a} + 1 \\equiv 1 + 1 + 1 = 3 \\pmod{9} \\implies v_3\\!\\left(\\frac{R_{3^{a+1}}}{R_{3^a}}\\right) = 1',
              reason: 'By block factorization (Def 3.10), this ratio is $3 \\pmod 9$: divisible by $3$ but not by $9$, so its $v_3$ equals $1$.',
              highlight: true,
            },
            {
              math: 'v_3(R_{3^{a+1}}) = v_3(R_{3^a}) + 1 \\implies v_3(R_{3^a}) = a \\quad (\\forall\\, a \\ge 0)',
              reason: 'Induction (Thm 1.2) and additivity of $v_3$ (Thm 2.13(1)) give $v_3(R_{3^a}) = a$ for all $a \\ge 0$.',
            },
            {
              math: 'n = 3^a m \\; (3 \\nmid m) \\implies \\frac{R_n}{R_{3^a}} = 1 + 10^{3^a} + \\dots + 10^{(m-1)3^a} \\equiv m \\not\\equiv 0 \\pmod{3}',
              reason: 'Since $10^{3^a} \\equiv 1 \\pmod 3$, the $m$-term cofactor is $m \\not\\equiv 0 \\pmod 3$ and adds no factor of $3$, so $v_3(R_n) = a = v_3(n)$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Part (c): primes $p \\notin \\{2, 3, 5\\}$ and general coprime $k$',
          whyMove: 'Clear the denominator $9$ using $\\gcd(p, 9) = 1$, then apply Lemma 3.11 with the order of $10$ modulo $p$.',
          lines: [
            {
              math: 'p \\notin \\{2, 3, 5\\} \\implies \\gcd(p, 9) = 1 \\xrightarrow{\\text{Thm 1.8(d)}} \\bigl(p \\mid R_n \\iff p \\mid (10^n - 1)\\bigr)',
              reason: 'Because $9 R_n = 10^n - 1$ and $\\gcd(p, 9) = 1$, Thm 1.8(d) strips away the factor of $9$.',
            },
            {
              math: 'L := \\operatorname{ord}_p(10) \\text{ is the least positive index with } p \\mid R_L; \\qquad L \\mid n \\xrightarrow{\\text{Lem 3.11(a)}} R_L \\mid R_n \\implies p \\mid R_n',
              reason: 'Since $\\gcd(p, 10) = 1$, Thm 3.5(c) guarantees $L = \\operatorname{ord}_p(10)$ exists; $L \\mid n$ then yields $p \\mid R_L \\mid R_n$.',
            },
            {
              math: 'p \\mid R_n \\;\\land\\; p \\mid R_L \\implies p \\mid \\gcd(R_n, R_L) = R_{\\gcd(n, L)} \\implies \\gcd(n, L) = L \\iff L \\mid n',
              reason: 'By Lem 3.11(b), $p \\mid R_{\\gcd(n, L)}$, so minimality of $L$ forces $\\gcd(n, L) = L$, meaning $L \\mid n$.',
              highlight: true,
            },
            {
              math: '\\gcd(k, 10) = 1 \\implies \\gcd(9k, 10) = 1 \\xrightarrow{\\text{Thm 3.5}} \\operatorname{ord}_{9k}(10) \\text{ exists}',
              reason: 'Because $\\gcd(9, 10) = 1$, $\\gcd(9k, 10) = 1$ as well, so Thm 3.5 guarantees $\\operatorname{ord}_{9k}(10)$ exists.',
            },
            {
              math: 'L = \\operatorname{ord}_{9k}(10) \\implies 9k \\mid (10^{mL} - 1) = 9 R_{mL} \\implies k \\mid R_{mL} \\quad (\\forall\\, m \\ge 1)',
              reason: 'Keeping $9$ inside the modulus gives $9k \\mid 9 R_{mL}$; canceling $9$ yields $k \\mid R_{mL}$ for every $m \\ge 1$.',
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm312-why-9k',
        label: 'Why $\\operatorname{ord}_{9k}(10)$?',
        prompt: 'In the last line of Step 3, why is $L = \\operatorname{ord}_k(10)$ not enough when $3 \\mid k$?',
        answer: 'Take $k = 3$: $\\operatorname{ord}_3(10) = 1$, yet $3 \\nmid R_1 = 1$ because dividing $10^1 - 1 = 9$ by $9$ cancels both factors of $3$. Using $9k$ keeps enough $3$s to survive dividing by $9$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: why did Step 2 reduce $10^{2\\cdot 3^a} + 10^{3^a} + 1$ modulo $9$ instead of modulo $3$?',
      answer: 'Modulo $3$, $1 + 1 + 1 \\equiv 0 \\pmod{3}$ only tells us $v_3 \\ge 1$. Modulo $9$, $1 + 1 + 1 \\equiv 3 \\pmod{9}$ proves both $3 \\mid$ and $9 \\nmid$, pinning $v_3$ to $1$ exactly.',
    },
  },

  '3/thm-3.13': {
    intuition: {
      kind: 'basic',
      text: 'Factorial base weights column $i$ by $i!$ and caps its digit at $i$. Even maxing out columns $1$ to $m$ stops at $(m + 1)! - 1$, so lower digits never reach $(m + 1)!$.',
    },
    statementFlow: {
      label: 'Statement:',
      subtitle: 'for every positive integer $N$',
      rows: [
        {
          badge: 'Expansion',
          title: 'Factorial Weights',
          highlight: true,
          parts: [
            { type: 'pill', math: 'N = \\sum_{i=1}^{m} f_i \\cdot i!', tone: 'green' },
            { type: 'connector', text: 'unique with', tone: 'accent' },
            { type: 'pill', math: '0 \\le f_i \\le i \\; (1 \\le i \\le m)', tone: 'blue' },
            { type: 'connector', text: '&' },
            { type: 'pill', math: 'f_m > 0', tone: 'gold' },
          ],
        },
        {
          badge: 'Key Bound',
          title: 'Max Lower Tail',
          parts: [
            { type: 'pill', math: '\\sum_{i=1}^{m} i \\cdot i! = (m + 1)! - 1', tone: 'violet' },
            { type: 'connector', text: '$<$', tone: 'accent' },
            { type: 'pill', math: '(m + 1)!', tone: 'blue' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'parallel-table',
      heading: 'Why lower factorial digits stay below the next weight',
      caption: 'Setting every digit $f_i = i$ in slots $1$ through $m$ lands $1$ short of $(m + 1)!$.',
      headers: ['Slots $1, \\dots, m$', 'Maximal sum $\\sum_{i=1}^m i \\cdot i!$', 'Exact value', 'Next weight $(m + 1)!$'],
      rows: [
        { cells: ['$m = 1$', '$1 \\cdot 1!$', '$1$', '$2! = 2$'] },
        { cells: ['$m = 2$', '$1 \\cdot 1! + 2 \\cdot 2!$', '$5$', '$3! = 6$'] },
        { cells: ['$m = 3$', '$1 \\cdot 1! + 2 \\cdot 2! + 3 \\cdot 3!$', '$23$', '$4! = 24$'] },
        { cells: ['$m = 4$', '$1 \\cdot 1! + 2 \\cdot 2! + 3 \\cdot 3! + 4 \\cdot 4!$', '$119$', '$5! = 120$'], highlight: true },
      ],
      footer: 'Every row hits $(m + 1)! - 1 < (m + 1)!$, playing the same role as $99\\dots 9 = 10^m - 1 < 10^m$ in base $10$.',
    },
    example: {
      heading: 'Write $N = 85$ in factorial base:',
      setupMath: 'N = 85 \\qquad (4! = 24 \\le 85 < 120 = 5!)',
      branches: [
        {
          pillMath: '85 = 3\\cdot 24 + 13,\\quad 13 = 2\\cdot 6 + 1',
          pillTone: 'blue',
          label: 'sets $f_4 = 3$ and $f_3 = 2$, leaving $1$',
        },
        {
          pillMath: '1 = 0\\cdot 2 + 1 = 0\\cdot 2! + 1\\cdot 1!',
          pillTone: 'gold',
          label: 'sets $f_2 = 0$ and $f_1 = 1$, with $0 \\le f_i \\le i$ in every slot',
        },
      ],
      conclusion: {
        connector: 'give',
        pillMath: '85 = 3\\cdot 4! + 2\\cdot 3! + 0\\cdot 2! + 1\\cdot 1!',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'In the factorial base expansion of $N = 67 = f_4 \\cdot 4! + f_3 \\cdot 3! + f_2 \\cdot 2! + f_1 \\cdot 1!$, what is $f_3$?',
        inputPrefix: '$f_3 =$',
        acceptedAnswers: ['3'],
        correctFeedback: 'Right: $67 = 2 \\cdot 24 + 19$ and $19 = 3 \\cdot 6 + 1$, so $f_3 = 3$ (valid since $0 \\le f_3 \\le 3$).',
        wrongFeedback: 'Subtract $2 \\cdot 4! = 48$ from $67$ to get $19$, then divide $19$ by $3! = 6$.',
        revealAnswer: 'Answer: $f_3 = 3$, because $67 = 2 \\cdot 4! + 3 \\cdot 3! + 0 \\cdot 2! + 1 \\cdot 1! = 48 + 18 + 1$.',
      },
    },
    proof: {
      eyebrow: 'Strong Induction + Telescoping Uniqueness',
      title: 'Proof of Factorial Base Existence and Uniqueness',
      tone: 'blue',
      steps: [
        {
          heading: '1. Existence by greedy strong induction on $N$',
          whyMove: 'Trap $N$ between consecutive factorials so dividing by the lower one gives a legal top digit.',
          lines: [
            {
              math: 'N = 1:\\; 1 = 1 \\cdot 1!; \\qquad N > 1:\\; \\exists\\, m \\ge 1 \\text{ with } m! \\le N < (m + 1)!',
              reason: 'Since $m!$ grows strictly without bound for $m \\ge 1$, a unique interval $[m!, (m + 1)!)$ contains $N$.',
            },
            {
              math: 'N = f_m \\cdot m! + N\' \\qquad (0 \\le N\' < m!)',
              reason: 'Divide $N$ by $m!$ using the Division Algorithm (Thm 1.3).',
            },
            {
              math: 'm! \\le N < (m + 1)m! \\implies 1 \\le f_m \\le m; \\qquad N\' < m! \\le N',
              reason: 'If $N\' = 0$, set $f_1 = \\dots = f_{m-1} = 0$; otherwise strong induction (Thm 1.2) expands $N\'$ in slots $\\le m - 1$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Telescoping upper bound on lower slots',
          whyMove: 'Rewrite $i \\cdot i! = (i + 1)! - i!$ so the sum of maximal lower digits telescopes.',
          lines: [
            {
              math: 'i \\cdot i! = (i + 1 - 1)\\, i! = (i + 1)! - i!',
              reason: 'Rewrite $i$ as $(i + 1) - 1$ and distribute $i!$ for each $i \\ge 1$.',
            },
            {
              math: '\\sum_{i=1}^{m} i \\cdot i! = \\sum_{i=1}^{m} \\bigl((i + 1)! - i!\\bigr) = (m + 1)! - 1! = (m + 1)! - 1 < (m + 1)!',
              reason: 'All middle factorials $2!, 3!, \\dots, m!$ cancel in adjacent pairs.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Uniqueness of top index $m$ and every digit $f_i$',
          whyMove: 'Compare two expansions at their highest mismatch, where one unit outweighs the entire lower tail.',
          lines: [
            {
              math: 'm! \\le f_m m! \\le N \\le \\sum_{i=1}^{m} i \\cdot i! = (m + 1)! - 1 < (m + 1)!',
              reason: 'Step 2 traps $N$ in $[m!, (m + 1)!)$, locking the top index $m$ uniquely.',
            },
            {
              math: 'k := \\max\\{i : f_i \\neq g_i\\}, \\quad f_k > g_k \\implies (f_k - g_k)\\, k! = \\sum_{i=1}^{k - 1} (g_i - f_i)\\, i!',
              reason: 'Drop matching slots above $k$ and isolate the difference at index $k$ (assuming $f_k > g_k$ by symmetry).',
            },
            {
              math: 'k! \\le (f_k - g_k)\\, k! \\le \\sum_{i=1}^{k - 1} i \\cdot i! = k! - 1 < k! \\quad (\\bot)',
              reason: 'Step 2 bounds the right side by $k! - 1$ (empty sum $0 = 1! - 1$ if $k = 1$), contradicting $k! \\le k! - 1$.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm313-bottom-up',
        label: 'Right-to-left method:',
        prompt: 'How can you find $(f_1, f_2, \\dots, f_m)$ from right to left without computing $m!$ first?',
        answer: 'Divide $N$ by $2$ (remainder $f_1$), that quotient by $3$ (remainder $f_2$), the next by $4$ (remainder $f_3$), and so on until the quotient hits $0$. Since $N = f_1 + 2(f_2 + 3(f_3 + \\dots))$, each step extracts $f_i$.',
      },
    ],
    thinkPrompt: {
      question: 'Think: why must factorial base start at $1!$ instead of $0!$, and cap $f_i$ at $i$ instead of $i + 1$?',
      answer: 'Since $0! = 1! = 1$, including $0!$ gives two weight-$1$ slots ($1 = 1\\cdot 0! = 1\\cdot 1!$). Allowing $f_i = i + 1$ also creates ties via $(i + 1)\\cdot i! = (i + 1)!$.',
    },
  },

  '3/thm-3.14': {
    intuition: {
      kind: 'key-tip',
      text: 'Unlike $10^k$, factorial denominators $n!$ eventually absorb any integer denominator. Once that denominator divides $n!$, the remainder hits $0$ and the sum stops.',
    },
    statementFlow: {
      label: 'Statement:',
      subtitle: 'for every positive rational $q \\in \\mathbb{Q}_{>0}$',
      rows: [
        {
          badge: 'Finite Sum',
          title: 'Rational Cantor Form',
          highlight: true,
          parts: [
            { type: 'pill', math: 'q = a_1 + \\dfrac{a_2}{2!} + \\dfrac{a_3}{3!} + \\dots + \\dfrac{a_n}{n!}', tone: 'green' },
            { type: 'connector', text: 'unique with', tone: 'accent' },
            { type: 'pill', math: 'a_1 \\in \\mathbb{Z}_{\\ge 0}', tone: 'blue' },
          ],
        },
        {
          badge: 'Digit Caps',
          title: 'Bounded Numerators',
          parts: [
            { type: 'pill', math: '0 \\le a_k \\le k - 1 \\; (2 \\le k \\le n)', tone: 'gold' },
            { type: 'connector', text: '&' },
            { type: 'pill', math: 'n = 1 \\;\\text{ or }\\; a_n \\neq 0', tone: 'violet' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'step-ladder',
      heading: 'Greedy factorial expansion of $q = \\frac{7}{10}$ stops at $5!$',
      caption: 'At step $k$, multiply the remainder by $k$: the floor is $a_k$ and the leftover fractional part is $r_k$.',
      arrowLabel: 'next $k$',
      nodes: [
        { math: 'r_1 = \\frac{7}{10}', sublabel: '$a_1 = 0$', tone: 'blue' },
        { math: '2r_1 = 1 + \\frac{2}{5}', sublabel: '$a_2 = 1$', tone: 'gold' },
        { math: '3r_2 = 1 + \\frac{1}{5}', sublabel: '$a_3 = 1$', tone: 'gold' },
        { math: '4r_3 = 0 + \\frac{4}{5}', sublabel: '$a_4 = 0$', tone: 'violet' },
        { math: '5r_4 = 4 + 0', sublabel: '$a_5 = 4,\\; r_5 = 0$', tone: 'green' },
      ],
      footer: 'Check: $\\frac{1}{2!} + \\frac{1}{3!} + \\frac{0}{4!} + \\frac{4}{5!} = \\frac{84}{120} = \\frac{7}{10}$. It stops at $k = 5$ because $10 \\mid 5! = 120$.',
    },
    example: {
      heading: 'Compare how early termination depends on the denominator:',
      setupMath: '\\frac{7}{10} \\text{ (above) vs. } \\frac{1}{7}',
      branches: [
        {
          pillMath: '10 \\mid 5! = 120 \\implies \\frac{7}{10} \\text{ stops at } n = 5',
          pillTone: 'blue',
          label: 'composite denominator $10 = 2 \\cdot 5$ clears before $10!$',
        },
        {
          pillMath: '\\frac{1}{7} = \\frac{3}{4!} + \\frac{2}{5!} + \\frac{0}{6!} + \\frac{6}{7!}',
          pillTone: 'gold',
          label: 'prime $7 \\nmid 6!$ forces full length $n = 7$ ($\\frac{105 + 14 + 1}{840} = \\frac{1}{7}$)',
        },
      ],
      conclusion: {
        connector: 'confirm',
        pillMath: '10 \\mid 5! \\text{ and } 7 \\mid 7! \\text{ explain both lengths}',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'Write $\\frac{19}{24} = 0 + \\frac{a_2}{2!} + \\frac{a_3}{3!} + \\frac{a_4}{4!}$ in factorial base. What is $a_4$?',
        inputPrefix: '$a_4 =$',
        acceptedAnswers: ['3'],
        correctFeedback: 'Right: $2(19/24) = 1 + 7/12$ ($a_2 = 1$), $3(7/12) = 1 + 3/4$ ($a_3 = 1$), and $4(3/4) = 3$ ($a_4 = 3$), matching $\\frac{1}{2} + \\frac{1}{6} + \\frac{3}{24} = \\frac{19}{24}$.',
        wrongFeedback: 'Run $a_k = \\lfloor k r_{k-1} \\rfloor$ from $r_1 = 19/24$: compute $a_2, r_2$, then $a_3, r_3$, and finish with $a_4 = 4 r_3$.',
        revealAnswer: 'Answer: $a_4 = 3$, since $\\frac{19}{24} = \\frac{12 + 4 + 3}{24} = \\frac{1}{2!} + \\frac{1}{3!} + \\frac{3}{4!}$.',
      },
    },
    proof: {
      eyebrow: 'Denominator Clearing + Telescoping Tail',
      title: 'Proof of Finite Existence and Uniqueness for Rationals',
      tone: 'green',
      steps: [
        {
          heading: '1. Greedy steps clear any denominator by $d!$',
          whyMove: 'Pick a denominator $d$ for $q$ and scale by $d!$ to trap the leftover remainder in $\\mathbb{Z} \\cap [0, 1)$.',
          lines: [
            {
              math: 'a_1 = \\lfloor q \\rfloor, \\qquad r_1 = q - a_1 \\in (0, 1) \\qquad (q \\notin \\mathbb{Z},\\; d q \\in \\mathbb{Z},\\; d \\ge 2)',
              reason: 'If $q \\in \\mathbb{Z}_{>0}$, set $n = 1, a_1 = q$; otherwise $r_1 \\in (0, 1)$ and some integer $d \\ge 2$ satisfies $d q \\in \\mathbb{Z}$.',
            },
            {
              math: 'a_k := \\lfloor k r_{k-1} \\rfloor \\in \\{0, \\dots, k - 1\\}, \\quad r_k := k r_{k-1} - a_k \\in [0, 1) \\quad (k = 2, \\dots, d)',
              reason: 'Unrolling $r_{k-1} = (a_k + r_k)/k$ gives $q = a_1 + \\sum_{k=2}^{d} \\frac{a_k}{k!} + \\frac{r_d}{d!}$.',
            },
            {
              math: 'r_d = d! q - d!\\left(a_1 + \\sum_{k=2}^{d} \\frac{a_k}{k!}\\right) = (d - 1)!(d q) - d!\\, a_1 - \\sum_{k=2}^{d} \\frac{d!}{k!}\\, a_k \\in \\mathbb{Z} \\cap [0, 1) \\implies r_d = 0',
              reason: 'Because $d q \\in \\mathbb{Z}$ and $k! \\mid d!$ for $k \\le d$, every term on the right is an integer, forcing $r_d = 0$; then trim trailing zeros.',
              highlight: true,
            },
          ],
        },
        {
          heading: '2. Telescoping upper bound on finite tails',
          whyMove: 'Maximize every numerator $a_k \\le k - 1$ and telescope $\\frac{k - 1}{k!} = \\frac{1}{(k - 1)!} - \\frac{1}{k!}$.',
          lines: [
            {
              math: '\\frac{k - 1}{k!} = \\frac{k}{k!} - \\frac{1}{k!} = \\frac{1}{(k - 1)!} - \\frac{1}{k!}',
              reason: 'Rational counterpart to the integer identity $i \\cdot i! = (i + 1)! - i!$ in Thm 3.13.',
            },
            {
              math: '0 \\le \\sum_{k=j}^{n} \\frac{a_k}{k!} \\le \\sum_{k=j}^{n} \\left(\\frac{1}{(k - 1)!} - \\frac{1}{k!}\\right) = \\frac{1}{(j - 1)!} - \\frac{1}{n!} < \\frac{1}{(j - 1)!} \\qquad (2 \\le j \\le n)',
              reason: 'Since $n$ is finite, subtracting $1/n! > 0$ keeps the sum strictly below $1/(j - 1)!$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Extract $a_j = c_j$ by multiplying by $j!$ and taking floors',
          whyMove: 'Match coefficients left to right: scaling by each factorial shrinks both remaining tails into $[0, 1)$.',
          lines: [
            {
              math: '\\text{Pad both finite sums to common length } n: \\qquad a_1 + \\sum_{k=2}^{n} \\frac{a_k}{k!} = c_1 + \\sum_{k=2}^{n} \\frac{c_k}{k!}',
              reason: 'At $j = 2$, Step 2 puts both fractional tails in $[0, 1)$, so taking floors locks $a_1 = \\lfloor q \\rfloor = c_1$.',
            },
            {
              math: 'a_j + j!\\sum_{k=j+1}^{n} \\frac{a_k}{k!} = c_j + j!\\sum_{k=j+1}^{n} \\frac{c_k}{k!}, \\qquad 0 \\le j!\\sum_{k=j+1}^{n} \\frac{a_k}{k!} < 1',
              reason: 'After matching up to $j - 1$, scaling by $j!$ traps both tails in $[0, 1)$ (empty sum $0$ when $j = n$), forcing $a_j = c_j$.',
              highlight: true,
            },
            {
              math: '\\forall k,\\; a_k = c_k \\;\\land\\; (n = 1 \\text{ or } a_n \\neq 0) \\implies \\text{identical lengths and coefficients}',
              reason: 'Banning trailing zeros fixes the final length $n$ uniquely as well.',
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm314-irrational',
        label: 'Irrationality of $e$:',
        prompt: 'How does this proof show that $e = \\sum_{k=0}^{\\infty} \\frac{1}{k!}$ is irrational?',
        answer: 'In $e - 1 = 1 + \\frac{1}{2!} + \\frac{1}{3!} + \\dots$, every digit satisfies $a_k = 1 \\le k - 1$ ($k \\ge 2$) and never stops. If $e$ had denominator $d$, multiplying by $d!$ would force the tail $d!\\sum_{k=d+1}^{\\infty} 1/k! \\in (0, 1)$ to be an integer, a contradiction.',
      },
    ],
    thinkPrompt: {
      question: 'Think: why does Theorem 3.14 avoid the dual-expansion tie we saw in base $10$ ($0.5 = 0.4\\overline{9}$)?',
      answer: 'Theorem 3.14 allows only finite sums of length $n$. The tail bound $\\frac{1}{(j - 1)!} - \\frac{1}{n!}$ stays strictly below $\\frac{1}{(j - 1)!}$ for finite $n$; only an infinite maximal tail can tie it.',
    },
  },

  '3/thm-3.15': {
    intuition: {
      kind: 'basic',
      text: 'Since $F_{k-1} + F_k = F_{k+1}$, any two neighboring Fibonacci numbers merge into the next one. Forbidding adjacent terms removes every carry and leaves one unique sum.',
    },
    statementFlow: {
      label: 'Statement:',
      subtitle: 'for Fibonacci numbers $F_1 = 1, F_2 = 1, F_3 = 2, F_4 = 3, F_5 = 5, \\dots$ ($F_{n+2} = F_{n+1} + F_n$)',
      rows: [
        {
          badge: 'Zeckendorf',
          title: 'Unique Sparse Sum',
          highlight: true,
          parts: [
            { type: 'pill', math: 'N \\in \\mathbb{Z}_{>0}', tone: 'blue' },
            { type: 'connector', text: 'writes uniquely as', tone: 'accent' },
            { type: 'pill', math: 'N = \\sum_{j=1}^{r} F_{k_j}', tone: 'green' },
          ],
        },
        {
          badge: 'Index Rules',
          title: 'Gap $\\ge 2$, Start at $F_2$',
          parts: [
            { type: 'pill', math: 'k_1 \\ge 2', tone: 'gold' },
            { type: 'connector', text: '&' },
            { type: 'pill', math: 'k_{j+1} \\ge k_j + 2 \\; (1 \\le j < r)', tone: 'violet' },
          ],
        },
      ],
    },
    visualLab: {
      kind: 'step-ladder',
      heading: 'Greedy Zeckendorf steps on $N = 75$ keep every index gap $\\ge 2$',
      caption: 'Subtract the largest $F_k \\le N$; since $N - F_k < F_{k+1} - F_k = F_{k-1}$, the neighbor $F_{k-1}$ cannot fit next.',
      arrowLabel: 'peel max $F_k$',
      nodes: [
        { math: '75', sublabel: '$F_{10} = 55 \\le 75 < 89$', tone: 'blue' },
        { math: '20', sublabel: 'gap $10 - 7 = 3$', tone: 'gold' },
        { math: '7', sublabel: 'gap $7 - 5 = 2$', tone: 'gold' },
        { math: '2', sublabel: 'gap $5 - 3 = 2$', tone: 'violet' },
        { math: '0', sublabel: '$F_{10} + F_7 + F_5 + F_3$', tone: 'green' },
      ],
      footer: 'Check: $55 + 13 + 5 + 2 = 75$ with indices $10, 7, 5, 3$. As a bit-string over $(F_{10}, \\dots, F_2)$, $75 = (100101010)_F$ has no adjacent $11$.',
    },
    example: {
      heading: 'Check the alternating telescoping bound behind uniqueness:',
      setupMath: 'F_2 + F_4 + F_6 + F_8 \\quad \\text{and} \\quad F_3 + F_5 + F_7 + F_9',
      branches: [
        {
          pillMath: '1 + 3 + 8 + 21 = 33 = 34 - 1 = F_9 - 1',
          pillTone: 'blue',
          label: 'largest non-consecutive sum up to even index $k = 8$',
        },
        {
          pillMath: '2 + 5 + 13 + 34 = 54 = 55 - 1 = F_{10} - 1',
          pillTone: 'gold',
          label: 'largest non-consecutive sum up to odd index $k = 9$',
        },
      ],
      conclusion: {
        connector: 'stay below',
        pillMath: '\\sum F_{k - 2j} = F_{k+1} - 1 < F_{k+1}',
        pillTone: 'green',
      },
      interactiveCheck: {
        promptText: 'Write $N = 45$ in Zeckendorf form (using $1, 2, 3, 5, 8, 13, 21, 34, 55$). What is the smallest Fibonacci number in this sum?',
        inputPrefix: 'smallest $F_k =$',
        acceptedAnswers: ['3'],
        correctFeedback: 'Right: $45 - 34 = 11$ and $11 - 8 = 3$, giving $45 = 34 + 8 + 3 = F_9 + F_6 + F_4$, with smallest term $F_4 = 3$.',
        wrongFeedback: 'Subtract the largest Fibonacci number $\\le 45$ ($34$), then the largest $\\le 11$ ($8$), and check what is left.',
        revealAnswer: 'Answer: $3$, since $45 = 34 + 8 + 3 = F_9 + F_6 + F_4$ (with index gaps $9 - 6 = 3$ and $6 - 4 = 2$).',
      },
    },
    proof: {
      eyebrow: 'Greedy Strong Induction + Telescoping Bound',
      title: 'Proof of Existence and Uniqueness in Zeckendorf’s Theorem',
      tone: 'violet',
      steps: [
        {
          heading: '1. Existence by greedy strong induction on $N$',
          whyMove: 'Subtract the largest Fibonacci number at most $N$ so the recurrence pushes the remainder past its neighbor.',
          lines: [
            {
              math: 'N = 1:\\; 1 = F_2; \\qquad N > 1:\\; \\exists\\, k \\ge 2 \\text{ with } F_k \\le N < F_{k+1}',
              reason: 'Since $(F_n)_{n \\ge 2}$ rises strictly without bound, a unique interval $[F_k, F_{k+1})$ contains $N$.',
            },
            {
              math: 'N\' := N - F_k \\implies 0 \\le N\' < F_{k+1} - F_k = F_{k-1}',
              reason: 'If $N\' = 0$, then $N = F_k$ is already valid; otherwise $1 \\le N\' < F_{k-1} \\le N$.',
              highlight: true,
            },
            {
              math: 'N\' = \\sum_{j=1}^{r-1} F_{k_j} \\; (k_{r-1} \\le k - 2) \\implies N = F_k + \\sum_{j=1}^{r-1} F_{k_j} \\quad (k - k_{r-1} \\ge 2)',
              reason: 'Strong induction expands $N\'$, and $N\' < F_{k-1}$ excludes $F_{k-1}$, keeping every gap at least $2$.',
            },
          ],
        },
        {
          heading: '2. Telescoping bound on valid sums up to index $k$',
          whyMove: 'Rewrite $F_n = F_{n+1} - F_{n-1}$ so alternating Fibonacci sums collapse to $F_{k+1} - 1$.',
          lines: [
            {
              math: 'k \\ge 2 \\text{ even}:\\quad F_2 + F_4 + \\dots + F_k = (F_3 - F_1) + (F_5 - F_3) + \\dots + (F_{k+1} - F_{k-1}) = F_{k+1} - 1',
              reason: 'Even-indexed terms telescope in pairs using $F_1 = 1$.',
            },
            {
              math: 'k \\ge 3 \\text{ odd}:\\quad F_3 + F_5 + \\dots + F_k = (F_4 - F_2) + (F_6 - F_4) + \\dots + (F_{k+1} - F_{k-1}) = F_{k+1} - 1',
              reason: 'Odd indices telescope via $F_2 = 1$; any valid sum $F_{m_1} + \\dots + F_{m_s}$ ($m_1 \\ge 2$, gaps $\\ge 2$, $m_s \\le k$) has $m_{s-t} \\le k - 2t$, so monotonicity bounds it by $F_{k+1} - 1 < F_{k+1}$.',
              highlight: true,
            },
          ],
        },
        {
          heading: '3. Uniqueness after canceling shared terms',
          whyMove: 'Cancel common terms so the larger remaining top term outweighs the entire other sum.',
          lines: [
            {
              math: '\\text{Cancel common terms} \\implies N\' = \\sum_{j=1}^{r} F_{k_j} = \\sum_{j=1}^{s} F_{m_j} > 0',
              reason: 'Neither side can vanish since every $F_n \\ge 1$, and disjoint indices force distinct top indices $k_r \\neq m_s$.',
            },
            {
              math: '\\text{Assume } k_r > m_s \\implies k_r \\ge m_s + 1 \\implies N\' \\ge F_{k_r} \\ge F_{m_s + 1}',
              reason: 'Assuming $k_r > m_s$ by symmetry, the left sum is at least its top term $F_{k_r} \\ge F_{m_s + 1}$.',
            },
            {
              math: 'N\' = \\sum_{j=1}^{s} F_{m_j} \\le F_{m_s + 1} - 1 < F_{m_s + 1} \\le N\' \\quad (\\bot)',
              reason: 'Step 2 traps the right sum below $F_{m_s + 1}$, contradicting $N\' \\ge F_{m_s + 1}$ and proving uniqueness.',
              highlight: true,
            },
          ],
        },
      ],
    },
    postProofQuestions: [
      {
        id: 'q1-thm315-family',
        label: 'One shared theme:',
        prompt: 'What single inequality drives uniqueness in Base $b$ (Thm 3.1), Factorial Base (Thm 3.13), and Zeckendorf (Thm 3.15)?',
        answer: 'In all three systems, the largest legal tail below a basis weight equals that weight minus $1$: $(b - 1)\\sum_{i=0}^{k-1} b^i = b^k - 1$, $\\sum_{i=1}^{m} i \\cdot i! = (m + 1)! - 1$, and $\\sum F_{k - 2j} = F_{k+1} - 1$. Staying below the next weight rules out carry ties.',
      },
    ],
    thinkPrompt: {
      question: 'Think: why must Zeckendorf indices start at $k_1 \\ge 2$, and what breaks if adjacent indices are allowed?',
      answer: 'Because $F_1 = F_2 = 1$, including $F_1$ lets $1$ be written two ways ($F_1$ or $F_2$). Allowing adjacent indices lets $F_{k+1}$ split into $F_k + F_{k-1}$, as in $13 = F_7 = F_6 + F_5$.',
    },
  },
};
