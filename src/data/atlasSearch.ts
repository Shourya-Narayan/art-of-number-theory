import { ALL_PROOF_ITEMS } from './chapterSources';
import { getContentId } from './contentIdentity';

// Pure grammatical filler omitted to compact atlasSearch payload while keeping all math/exam terms.
const SEARCH_STOP_WORDS = new Set([
  'the', 'and', 'for', 'that', 'this', 'with', 'from', 'are', 'was', 'were',
  'been', 'being', 'have', 'has', 'had', 'into', 'onto', 'upon', 'between',
  'among', 'such', 'then', 'thus', 'hence', 'therefore', 'since', 'because',
  'when', 'where', 'while', 'which', 'than', 'but', 'can', 'must', 'also',
  'if', 'or', 'as', 'of', 'in', 'on', 'to', 'by', 'at', 'is', 'it', 'be',
  'an', 'we', 'let', 'show', 'prove', 'check', 'given', 'called', 'follows',
  'following', 'using', 'used', 'uses', 'make', 'makes', 'made', 'take', 'takes',
]);

function normalizeWords(raw: string): string[] {
  return raw
    .replace(/\\(?:text|operatorname|mathbf|mathbb|mathcal|mathrm|left|right|bigl|bigr|Bigl|Bigr|quad|qquad|displaystyle|frac|cdot|times|equiv|pmod|bmod|mid|nmid|le|ge|neq|approx|implies|iff|dots|cdots|ldots|to|mapsto|sum|prod|lfloor|rfloor|lceil|rceil|langle|rangle)\b/g, ' ')
    .replace(/[$*{}()[\]\\^_,;:!?"'`~]+/g, ' ')
    .toLowerCase()
    .split(/\s+/)
    .filter((w) => w.length >= 2);
}

function compactSearchText(raw: string, metaRaw: string): string {
  const seen = new Set<string>(normalizeWords(metaRaw));
  const words: string[] = [];
  for (const w of normalizeWords(raw)) {
    if (SEARCH_STOP_WORDS.has(w)) continue;
    if (!seen.has(w)) {
      seen.add(w);
      words.push(w);
    }
  }
  return words.join(' ');
}

export const atlasSearch: Record<string, string> = Object.fromEntries(
  ALL_PROOF_ITEMS.map((item) => [
    getContentId(item),
    compactSearchText(
      [item.statement, item.keyIdea, item.whyItWorks || '', item.takeaway].join(' '),
      [item.badge, item.title, item.source || ''].join(' ')
    ),
  ])
);
