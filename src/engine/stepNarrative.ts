import type { DerivationLine } from '../data/types';

const NARRATIVE_STOPWORDS = new Set([
  'that',
  'this',
  'with',
  'from',
  'into',
  'onto',
  'over',
  'under',
  'then',
  'than',
  'when',
  'where',
  'which',
  'while',
  'whose',
  'what',
  'both',
  'each',
  'every',
  'some',
  'such',
  'only',
  'also',
  'just',
  'still',
  'here',
  'there',
  'their',
  'they',
  'them',
  'these',
  'those',
  'have',
  'has',
  'been',
  'being',
  'does',
  'must',
  'will',
  'would',
  'could',
  'should',
  'since',
  'because',
  'thus',
  'hence',
  'therefore',
  'gives',
  'give',
  'giving',
  'yields',
  'yield',
  'leaves',
  'leave',
  'leaving',
  'shows',
  'show',
  'showing',
  'proves',
  'prove',
  'proving',
  'forces',
  'force',
  'makes',
  'make',
  'making',
  'turns',
  'turn',
  'turning',
  'using',
  'used',
  'apply',
  'applying',
  'combining',
  'step',
  'steps',
  'line',
  'lines',
  'left',
  'right',
  'side',
  'hand',
  'cleanly',
  'directly',
  'immediately',
  'simply',
  'exactly',
  'always',
  'never',
  'cannot',
  'equal',
  'equals',
  'value',
  'values',
  'number',
  'numbers',
  'integer',
  'integers',
  'positive',
  'equation',
  'expression',
  'formula',
  'result',
  'answer',
  'solution',
  'solutions',
  'proof',
  'claim',
  'statement',
  'case',
  'cases',
]);

const KEEP_NOTE_SIGNAL_RE =
  /\b(?:sanity\s+check|more\s+generally|geometrically|combinatorially|equivalently|remark|caution|warning|watch\s+out|edge\s+case|counterexample|do\s+not\s+overlook|note\s+that\s+if|what\s+if|why\s+did|conversely|in\s+general)\b/i;

function stemWord(word: string): string {
  if (word.length > 6 && word.endsWith('ing')) return word.slice(0, -3).replace(/e$/, '');
  if (word.length > 5 && word.endsWith('ed')) return word.slice(0, -2).replace(/e$/, '');
  if (word.length > 5 && word.endsWith('es')) return word.slice(0, -2);
  if (word.length > 4 && word.endsWith('s')) return word.slice(0, -1);
  if (word.length > 5 && word.endsWith('e')) return word.slice(0, -1);
  return word;
}

function extractNarrativeTokens(raw: string): Set<string> {
  const out = new Set<string>();
  const cleaned = raw
    .toLowerCase()
    .replace(/\$[^$]*\$/g, ' ')
    .replace(/\\[a-z]+/g, ' ')
    .replace(/[^a-z\s]/g, ' ');
  for (const part of cleaned.split(/\s+/)) {
    if (part.length < 4 || NARRATIVE_STOPWORDS.has(part)) continue;
    const stemmed = stemWord(part);
    if (stemmed.length >= 3 && !NARRATIVE_STOPWORDS.has(stemmed)) {
      out.add(stemmed);
    }
  }
  return out;
}

function extractMathNumbers(raw: string): Set<string> {
  const nums = new Set<string>();
  for (const m of raw.matchAll(/\b\d{2,}\b/g)) {
    nums.add(m[0]);
  }
  return nums;
}

function extractCitationIds(raw: string): Set<string> {
  const refs = new Set<string>();
  for (const m of raw.matchAll(/\b(?:Thm|Theorem|Lem|Lemma|Def|Definition|Cor|Corollary|WE)\s+(\d+\.\d+[a-z]?)/gi)) {
    refs.add(m[1].toLowerCase());
  }
  return refs;
}

export interface StepNarrativeInput {
  note?: string;
  whyMove?: string;
  lines?: readonly DerivationLine[];
  label?: string;
}

/**
 * Determines whether a step's closing `note` (or board `body`) adds genuine
 * new insight beyond its `whyMove` + `lines`, or merely echoes what the
 * reader just saw in the derivation beats above.
 *
 * When `lines` is absent or empty, `note` is the step's sole prose and is
 * always shown. When `lines` is populated, echoing summaries are suppressed
 * so every step reads as a single flowing mathematical argument instead of
 * repeating the same move three times.
 */
export function shouldShowStepNote({
  note,
  whyMove,
  lines,
  label,
}: StepNarrativeInput): boolean {
  const trimmed = note?.trim() ?? '';
  if (!trimmed) return false;
  if (!lines || lines.length === 0) return true;

  // Always keep notes that explicitly provide a sanity check, generalization,
  // geometric interpretation, edge case, or cautionary remark.
  if (KEEP_NOTE_SIGNAL_RE.test(trimmed)) return true;

  const priorText = [
    label ?? '',
    whyMove ?? '',
    ...lines.map((l) => `${l.reason} ${l.math}`),
  ].join(' ');

  // Keep if the note introduces a new theorem/lemma citation not yet mentioned in the step.
  const priorCitations = extractCitationIds(priorText);
  for (const ref of extractCitationIds(trimmed)) {
    if (!priorCitations.has(ref)) return true;
  }

  // Keep if the note introduces 2+ distinct multi-digit numerical values (e.g. concrete check/example).
  const priorNums = extractMathNumbers(priorText);
  let novelNumCount = 0;
  for (const n of extractMathNumbers(trimmed)) {
    if (!priorNums.has(n)) novelNumCount++;
  }
  if (novelNumCount >= 2) return true;

  const noteTokens = extractNarrativeTokens(trimmed);
  if (noteTokens.size === 0) return false;

  const priorTokens = extractNarrativeTokens(priorText);
  let overlap = 0;
  let novel = 0;
  for (const tok of noteTokens) {
    if (priorTokens.has(tok)) overlap++;
    else novel++;
  }

  const containment = overlap / noteTokens.size;
  // When lines already walk through every derivation beat with its reason,
  // suppress short single-sentence recaps unless they contribute substantial
  // genuinely new conceptual material (< 30% overlap and >= 6 new concepts).
  if (containment >= 0.30) return false;
  if (novel < 6) return false;
  return true;
}

/**
 * Strips redundant numeric prefix ("1. ", "2. ") from a step label when
 * the UI already renders a dedicated step number badge alongside it.
 */
export function stripLeadingStepNumber(label: string): string {
  return label.replace(/^\s*\d+\.\s+/, '');
}
