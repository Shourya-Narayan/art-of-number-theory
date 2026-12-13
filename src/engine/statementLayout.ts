export type ListStyle = 'numeric' | 'alpha' | 'roman';

export interface StructuredListItem {
  marker: string;
  heading?: string;
  body: string;
  subBlocks?: StructuredBlock[];
}

export interface ChoiceOption {
  letter: string;
  text: string;
}

export type ChoiceLayout = 'compact' | 'two-col' | 'stacked';

export type StructuredBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'list'; style: ListStyle; items: StructuredListItem[] }
  | { type: 'choices'; items: ChoiceOption[]; layout: ChoiceLayout };

const LIST_SEQUENCES: Record<ListStyle, readonly string[]> = {
  numeric: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'],
  alpha: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j'],
  roman: ['i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii'],
};

const CHOICE_LETTERS = ['A', 'B', 'C', 'D', 'E'] as const;

const REF_PREFIX_RE =
  /(?:Theorem|Thm|Lemma|Lem|Proposition|Prop|Definition|Def|Corollary|Cor|Example|Ex|Problem|Prob|Part|Step|Case|Eq|Equation|Formula|Identity|Property)\.?\s+\d[\dA-Za-z.]*[ \t]*$/i;

const INLINE_PROSE_REF_PREFIX_RE =
  /\b(?:for|in|of|from|by|to|via|see|use|using|under|into|onto|part|parts|item|items|condition|conditions|claim|claims|statement|statements|proves|proving|prove|proved|gives|giving|shows|showing|handles|handling|combines|combining|comparing|compare|between|with|applying|apply|multiply|multiplying|check|checking|verify|verifying|than|equals|equal)[ \t]+$/i;

const FIRST_MARKER_INTRO_WORDS_RE =
  /\b(?:satisfying|satisfies|satisfy|such that|that|then|both|either|following|iff|are|is|be|have|has|holds|hold|prove|show|find|compute|determine|verify|check|decide|evaluate|compare|express|describe|state|give|obtain|equals|equal)[ \t]+$/i;

const NON_HEADING_PREFIXES = new Set([
  'prove that',
  'show that',
  'note that',
  'notice that',
  'recall that',
  'suppose that',
  'assume that',
  'observe that',
  'verify that',
  'check that',
  'conclude that',
  'deduce that',
  'the following are equivalent',
  'following are equivalent',
  'then',
  'hence',
  'thus',
  'therefore',
  'equivalently',
  'consequently',
  'moreover',
  'furthermore',
  'otherwise',
  'specifically',
  'in particular',
  'for example',
  'for instance',
  'for',
  'if',
  'when',
  'where',
  'let',
  'suppose',
  'assume',
  'given',
  'find',
  'compute',
  'determine',
  'prove',
  'show',
  'deduce',
  'evaluate',
  'decide',
]);

const TINY_CONJUNCTION_RE = /^(?:and|or|&|,|;|\/|-|\u2013|\u2014|\s)+$/i;

interface MarkerHit {
  token: string;
  start: number;
  end: number;
  openedBold: boolean;
}

/**
 * Replaces every character inside $...$ and $$...$$ math spans with a neutral
 * non-whitespace placeholder (preserving newlines) so marker scanning never matches
 * inside LaTeX math and never collapses math into whitespace, while keeping exact
 * 1-to-1 character indices with the original string.
 */
export function maskMathSpans(input: string): string {
  const n = input.length;
  const out = new Array<string>(n);
  let i = 0;

  while (i < n) {
    if (input[i] === '\\' && i + 1 < n && input[i + 1] === '$') {
      out[i] = input[i];
      out[i + 1] = input[i + 1];
      i += 2;
      continue;
    }

    // Display math $$...$$
    if (input[i] === '$' && i + 1 < n && input[i + 1] === '$') {
      const end = input.indexOf('$$', i + 2);
      if (end !== -1) {
        for (let k = i; k < end + 2; k++) {
          out[k] = input[k] === '\n' ? '\n' : '\u0001';
        }
        i = end + 2;
        continue;
      }
    }

    // Inline math $...$
    if (input[i] === '$') {
      let end = -1;
      for (let j = i + 1; j < n; j++) {
        if (input[j] === '\\' && j + 1 < n) {
          j++;
          continue;
        }
        if (input[j] === '$') {
          end = j;
          break;
        }
      }
      if (end !== -1 && end > i + 1) {
        for (let k = i; k <= end; k++) {
          out[k] = input[k] === '\n' ? '\n' : '\u0001';
        }
        i = end + 1;
        continue;
      }
    }

    out[i] = input[i];
    i++;
  }

  return out.join('');
}

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function isBoundaryBefore(masked: string, idx: number): boolean {
  if (idx === 0) return true;
  const prev = masked[idx - 1];
  return /\s/.test(prev);
}

function isBoundaryAfter(masked: string, endIdx: number): boolean {
  if (endIdx >= masked.length) return true;
  const next = masked[endIdx];
  return /\s/.test(next);
}

function isValidFirstListMarker(masked: string, start: number, allowLooseIntro: boolean): boolean {
  const before = masked.slice(0, start);
  const trimmedBefore = before.trimEnd();
  if (trimmedBefore.length === 0) return true;
  if (REF_PREFIX_RE.test(before)) return false;

  // Explicit newline before first marker is always valid
  if (before.slice(trimmedBefore.length).includes('\n')) return true;

  const lastChar = trimmedBefore[trimmedBefore.length - 1];
  if (lastChar === ':' || lastChar === '.' || lastChar === '?' || lastChar === '!' || lastChar === ';') {
    return true;
  }

  if (allowLooseIntro && FIRST_MARKER_INTRO_WORDS_RE.test(before)) {
    return true;
  }

  return false;
}

function isValidSubsequentMarker(masked: string, start: number): boolean {
  const before = masked.slice(0, start);
  if (REF_PREFIX_RE.test(before)) return false;
  if (INLINE_PROSE_REF_PREFIX_RE.test(before)) return false;
  return true;
}

/**
 * Finds the next occurrence of a marker like `(a)`, `**(a)**`, or `**(a) Title**`
 * in `masked` starting at `fromIdx`.
 */
function findNextMarker(
  masked: string,
  token: string,
  fromIdx: number,
  isFirst: boolean,
  allowLooseIntro: boolean
): MarkerHit | null {
  const re = new RegExp(`(\\*\\*)?\\(${escapeRegExp(token)}\\)(\\*\\*)?`, 'g');
  re.lastIndex = fromIdx;

  let m: RegExpExecArray | null;
  while ((m = re.exec(masked)) !== null) {
    const start = m.index;
    const end = start + m[0].length;
    if (!isBoundaryBefore(masked, start) || !isBoundaryAfter(masked, end)) {
      continue;
    }
    if (isFirst) {
      if (!isValidFirstListMarker(masked, start, allowLooseIntro)) continue;
      if (INLINE_PROSE_REF_PREFIX_RE.test(masked.slice(0, start))) {
        if (!(allowLooseIntro && FIRST_MARKER_INTRO_WORDS_RE.test(masked.slice(0, start)))) {
          continue;
        }
      }
    } else {
      if (!isValidSubsequentMarker(masked, start)) continue;
    }
    return {
      token,
      start,
      end,
      openedBold: Boolean(m[1]) && !Boolean(m[2]),
    };
  }
  return null;
}

/**
 * Finds a complete strictly sequential marker run (`(1),(2)...`, `(a),(b)...`, `(i),(ii)...`, or `(A),(B)...`).
 * Requires at least 2 consecutive markers with substantive content between them.
 */
function findMarkerSequence(
  raw: string,
  masked: string,
  tokens: readonly string[],
  allowLooseIntro: boolean
): MarkerHit[] | null {
  const firstRe = new RegExp(`(\\*\\*)?\\(${escapeRegExp(tokens[0])}\\)(\\*\\*)?`, 'g');
  let m: RegExpExecArray | null;

  while ((m = firstRe.exec(masked)) !== null) {
    const start = m.index;
    const end = start + m[0].length;
    if (!isBoundaryBefore(masked, start) || !isBoundaryAfter(masked, end)) continue;
    if (!isValidFirstListMarker(masked, start, allowLooseIntro)) continue;
    if (
      INLINE_PROSE_REF_PREFIX_RE.test(masked.slice(0, start)) &&
      !(allowLooseIntro && FIRST_MARKER_INTRO_WORDS_RE.test(masked.slice(0, start)))
    ) {
      continue;
    }

    const hits: MarkerHit[] = [
      {
        token: tokens[0],
        start,
        end,
        openedBold: Boolean(m[1]) && !Boolean(m[2]),
      },
    ];
    let cursor = end;

    for (let tIdx = 1; tIdx < tokens.length; tIdx++) {
      const nextHit = findNextMarker(masked, tokens[tIdx], cursor, false, false);
      if (!nextHit) break;

      const between = raw.slice(hits[hits.length - 1].end, nextHit.start).trim();
      if (between.length < 2 || TINY_CONJUNCTION_RE.test(between)) {
        // Inline prose like "(a) and (b)" -> abort this candidate sequence
        break;
      }

      hits.push(nextHit);
      cursor = nextHit.end;
    }

    if (hits.length >= 2) {
      // Ensure final item also has real content
      const tail = raw.slice(hits[hits.length - 1].end).trim();
      if (tail.length >= 1) {
        return hits;
      }
    }
  }

  return null;
}

/**
 * Strips trailing list glue like `, and` or `; and` between stacked items,
 * while preserving logical `or` and normal punctuation.
 */
function cleanInterItemGlue(text: string): string {
  const trimmed = text.trim();
  // Remove trailing ", and" or "; and" that only served to join inline items
  return trimmed.replace(/([,;])\s+and$/i, '$1').trim();
}

/**
 * Extracts an optional bold or plain-text sub-part heading like:
 *  - "**Product Rule**: $v_p(ab) = ...$"
 *  - "**Newton Expansion:** There exist..."
 *  - "Scaling Law: For any nonzero integer $k$, ..."
 */
export function extractItemHeading(rawBody: string): { heading?: string; body: string } {
  const trimmed = rawBody.trim();

  // Pattern 1: **Bold Heading**: body   or   **Bold Heading:** body
  const boldColon = trimmed.match(/^\*\*([^*]+?)\*\*\s*:\s+([\s\S]+)$/);
  if (boldColon) {
    const h = boldColon[1].trim().replace(/:$/, '').trim();
    if (h.length >= 2 && h.length <= 72 && !NON_HEADING_PREFIXES.has(h.toLowerCase())) {
      return { heading: h, body: boldColon[2].trim() };
    }
  }

  const boldInsideColon = trimmed.match(/^\*\*([^*]+?):\*\*\s+([\s\S]+)$/);
  if (boldInsideColon) {
    const h = boldInsideColon[1].trim();
    if (h.length >= 2 && h.length <= 72 && !NON_HEADING_PREFIXES.has(h.toLowerCase())) {
      return { heading: h, body: boldInsideColon[2].trim() };
    }
  }

  // Pattern 2: Plain short title followed by ": " (e.g. "Linear Determinant Bound: For integers...")
  // Must have no $ (math), no markdown *, no sentence punctuation, start uppercase, and be <= 46 chars.
  const plainColon = trimmed.match(/^([A-Z][^$.;?!\n:*]{1,45}):\s+([\s\S]+)$/);
  if (plainColon) {
    const candidate = plainColon[1].trim();
    const lower = candidate.toLowerCase();
    const wordCount = candidate.split(/\s+/).length;
    if (
      wordCount <= 6 &&
      !NON_HEADING_PREFIXES.has(lower) &&
      !/^(?:prove|show|deduce|find|compute|determine|let|suppose|assume|for|if|when|given|warm up)\b/i.test(
        lower
      )
    ) {
      return { heading: candidate, body: plainColon[2].trim() };
    }
  }

  return { body: trimmed };
}

function estimateVisualLength(latexMixed: string): number {
  const stripped = latexMixed
    .replace(/\\(?:text|operatorname|mathbb|mathbf|mathrm|mathcal|left|right|dfrac|tfrac|frac|displaystyle)\b/g, '')
    .replace(/[{}$\\]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  return stripped.length;
}

function pickChoiceLayout(items: ChoiceOption[]): ChoiceLayout {
  const maxLen = Math.max(...items.map((o) => estimateVisualLength(o.text)));
  const hasTallMath = items.some((o) => /\\(?:d?frac|sum|prod|int|binom)\b/.test(o.text));
  if (maxLen <= 14 && !hasTallMath && items.length <= 4) {
    return 'compact';
  }
  if (maxLen <= 46) {
    return 'two-col';
  }
  return 'stacked';
}

function splitParagraphs(text: string): StructuredBlock[] {
  const trimmed = text.trim();
  if (!trimmed) return [];
  const parts = trimmed
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);
  return parts.map((p) => ({ type: 'paragraph' as const, text: p }));
}

/**
 * Checks if the final item of a list actually ends with a complete sentence followed by
 * a transition sentence and a brand-new sibling list (e.g. Ch.1 L2.3: conditions (1)-(3),
 * then "Determine which statements MUST be true: (i)...(iv)").
 */
function splitSiblingListFromLastItem(
  lastItemText: string,
  allowedNextStyles: ListStyle[]
): { itemText: string; trailingBlocks: StructuredBlock[] } | null {
  const masked = maskMathSpans(lastItemText);

  for (const style of allowedNextStyles) {
    const hits = findMarkerSequence(lastItemText, masked, LIST_SEQUENCES[style], false);
    if (!hits) continue;

    // Look backward from hits[0].start for a sentence terminator (`. `, `? `, `! `, or `\n`)
    // that separates the last item's own body from the new list's lead-in sentence.
    const beforeList = masked.slice(0, hits[0].start);
    const sentenceBreak = beforeList.match(/([\s\S]*?[.?!])(\s+)([A-Z][\s\S]*)$/);
    if (!sentenceBreak) continue;

    const itemPart = lastItemText.slice(0, sentenceBreak[1].length).trim();
    const remainderStart = sentenceBreak[1].length + sentenceBreak[2].length;
    const remainder = lastItemText.slice(remainderStart).trim();
    if (itemPart.length < 4 || remainder.length < 8) continue;

    const trailingBlocks = parseListBlocks(remainder, allowedNextStyles, true);
    if (trailingBlocks.some((b) => b.type === 'list')) {
      return { itemText: itemPart, trailingBlocks };
    }
  }

  return null;
}

/**
 * Checks if the final item of a short inline list (like Def 1.6 `(i)... and (ii)...`)
 * has a completely separate follow-up paragraph appended after a period.
 * Only triggers for clear standalone follow-up definitions/notes so normal multi-sentence
 * sub-parts stay intact inside their item.
 */
function splitTrailingNoteFromLastItem(
  lastItemText: string,
  style: ListStyle,
  itemCount: number
): { itemText: string; trailingParagraph: string } | null {
  // Only split clear follow-up sentences on roman lists like Def 1.6 / Thm 10.11(b)
  if (style !== 'roman') return null;
  const masked = maskMathSpans(lastItemText);

  const followUpRe =
    /([\s\S]*?\.)\s+((?:In particular,|Integers\s|A tuple\s|Note that\s|Remark:|Equivalently,)\s*[\s\S]+)$/;
  const match = masked.match(followUpRe);
  if (!match) return null;

  const cutIdx = match[1].length;
  const itemText = lastItemText.slice(0, cutIdx).trim();
  const trailingParagraph = lastItemText.slice(cutIdx).trim();
  if (itemCount >= 2 && itemText.length >= 6 && trailingParagraph.length >= 16) {
    return { itemText, trailingParagraph };
  }
  return null;
}

function parseListBlocks(
  raw: string,
  allowedStyles: ListStyle[],
  allowLooseIntro: boolean
): StructuredBlock[] {
  const trimmed = raw.trim();
  if (!trimmed) return [];

  const masked = maskMathSpans(trimmed);

  // Pick whichever allowed style starts earliest in the text
  let bestStyle: ListStyle | null = null;
  let bestHits: MarkerHit[] | null = null;

  for (const style of allowedStyles) {
    const hits = findMarkerSequence(trimmed, masked, LIST_SEQUENCES[style], allowLooseIntro);
    if (!hits) continue;
    if (!bestHits || hits[0].start < bestHits[0].start) {
      bestHits = hits;
      bestStyle = style;
    }
  }

  if (!bestStyle || !bestHits) {
    return splitParagraphs(trimmed);
  }

  const blocks: StructuredBlock[] = [];
  const leadIn = trimmed.slice(0, bestHits[0].start).trim();
  if (leadIn) {
    blocks.push(...splitParagraphs(leadIn));
  }

  const remainingStyles = allowedStyles.filter((s) => s !== bestStyle);
  const nestedAllowed: ListStyle[] =
    bestStyle === 'roman' ? [] : remainingStyles.filter((s) => s === 'roman');

  const items: StructuredListItem[] = [];
  let trailingSiblingBlocks: StructuredBlock[] = [];

  for (let i = 0; i < bestHits.length; i++) {
    const cur = bestHits[i];
    const nextStart = i + 1 < bestHits.length ? bestHits[i + 1].start : trimmed.length;
    let rawItemBody = trimmed.slice(cur.end, nextStart).trim();
    if (cur.openedBold) {
      rawItemBody = `**${rawItemBody}`;
    }

    if (i < bestHits.length - 1) {
      rawItemBody = cleanInterItemGlue(rawItemBody);
    } else {
      // Check if the last item is followed by a sibling list (e.g. (1)-(3) then (i)-(iv))
      const siblingSplit = splitSiblingListFromLastItem(rawItemBody, remainingStyles);
      if (siblingSplit) {
        rawItemBody = siblingSplit.itemText;
        trailingSiblingBlocks = siblingSplit.trailingBlocks;
      } else {
        const trailingNote = splitTrailingNoteFromLastItem(rawItemBody, bestStyle, bestHits.length);
        if (trailingNote) {
          rawItemBody = trailingNote.itemText;
          trailingSiblingBlocks = [{ type: 'paragraph', text: trailingNote.trailingParagraph }];
        }
      }
    }

    const { heading, body } = extractItemHeading(rawItemBody);

    // Check for nested sub-list (e.g. (i),(ii),(iii) inside (b))
    let finalBody = body;
    let subBlocks: StructuredBlock[] | undefined;

    if (nestedAllowed.length > 0) {
      const nestedMasked = maskMathSpans(body);
      const nestedHits = findMarkerSequence(body, nestedMasked, LIST_SEQUENCES.roman, true);
      if (nestedHits) {
        const parsedNested = parseListBlocks(body, ['roman'], true);
        if (parsedNested.some((b) => b.type === 'list')) {
          if (parsedNested[0]?.type === 'paragraph') {
            finalBody = parsedNested[0].text;
            subBlocks = parsedNested.slice(1);
          } else {
            finalBody = '';
            subBlocks = parsedNested;
          }
        }
      }
    }

    items.push({
      marker: `(${cur.token})`,
      ...(heading ? { heading } : {}),
      body: finalBody,
      ...(subBlocks && subBlocks.length > 0 ? { subBlocks } : {}),
    });
  }

  blocks.push({
    type: 'list',
    style: bestStyle,
    items,
  });

  if (trailingSiblingBlocks.length > 0) {
    blocks.push(...trailingSiblingBlocks);
  }

  return blocks;
}

export interface ParseStructuredOptions {
  /** Whether to detect MCQ (A)(B)(C)(D) option grids. Default: true */
  detectChoices?: boolean;
  /** Whether to allow loose prose intros like "satisfying (i)... and (ii)...". Default: true */
  allowLooseIntro?: boolean;
}

/**
 * Parses a mathematical statement or multi-part prose string into structured blocks:
 * lead-in paragraphs, ordered sub-part lists ((1)/(2), (a)/(b), (i)/(ii)), nested
 * sub-lists, and multiple-choice option grids ((A)/(B)/(C)/(D)).
 *
 * Single-paragraph text with no multi-part markers returns a single paragraph block.
 */
export function parseStructuredStatement(
  input: string,
  options: ParseStructuredOptions = {}
): StructuredBlock[] {
  const trimmed = input.trim();
  if (!trimmed) return [];

  const detectChoices = options.detectChoices ?? true;
  const allowLooseIntro = options.allowLooseIntro ?? true;
  const masked = maskMathSpans(trimmed);

  // Step 1: Detect MCQ choices block (A) ... (B) ... (C) ... (D) ...
  if (detectChoices) {
    const choiceHits = findMarkerSequence(trimmed, masked, CHOICE_LETTERS, true);
    if (choiceHits && choiceHits.length >= 2) {
      const stem = trimmed.slice(0, choiceHits[0].start).trim();
      const choiceItems: ChoiceOption[] = choiceHits.map((hit, idx) => {
        const nextStart =
          idx + 1 < choiceHits.length ? choiceHits[idx + 1].start : trimmed.length;
        let text = trimmed.slice(hit.end, nextStart).trim();
        // Clean trailing single period only on the final option when options are tiny numeric values
        if (idx === choiceHits.length - 1 && text.endsWith('.') && estimateVisualLength(text) <= 20) {
          text = text.slice(0, -1).trim();
        }
        return { letter: hit.token, text };
      });

      const stemBlocks = stem
        ? parseListBlocks(stem, ['numeric', 'alpha', 'roman'], allowLooseIntro)
        : [];
      return [
        ...stemBlocks,
        {
          type: 'choices',
          items: choiceItems,
          layout: pickChoiceLayout(choiceItems),
        },
      ];
    }
  }

  // Step 2: Detect structured sub-part lists ((1)/(2), (a)/(b), (i)/(ii))
  return parseListBlocks(trimmed, ['numeric', 'alpha', 'roman'], allowLooseIntro);
}

/** Convenience helper: returns true if the parsed structure has lists, choices, or multiple paragraphs. */
export function hasStructuredLayout(blocks: StructuredBlock[]): boolean {
  return blocks.length > 1 || blocks.some((b) => b.type !== 'paragraph');
}
