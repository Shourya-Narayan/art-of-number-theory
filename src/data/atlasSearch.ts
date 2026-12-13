import { ALL_PROOF_ITEMS } from './chapterSources';

function compactSearchText(raw: string): string {
  const cleaned = raw
    .replace(/\\(?:text|operatorname|mathbf|mathbb|mathcal|mathrm|left|right|bigl|bigr|Bigl|Bigr|quad|qquad|displaystyle|frac|cdot|times|equiv|pmod|bmod|mid|nmid|le|ge|neq|approx|implies|iff|dots|cdots|ldots|to|mapsto|sum|prod|lfloor|rfloor|lceil|rceil|langle|rangle)\b/g, ' ')
    .replace(/[$*{}()[\]\\^_,;:!?"'`~]+/g, ' ')
    .toLowerCase();
  const seen = new Set<string>();
  const words: string[] = [];
  for (const w of cleaned.split(/\s+/)) {
    if (w.length < 2) continue;
    if (!seen.has(w)) {
      seen.add(w);
      words.push(w);
    }
  }
  return words.join(' ');
}

export const atlasSearch: Record<string, string> = Object.fromEntries(
  ALL_PROOF_ITEMS.map((item) => [
    `${item.chapter}/${item.id}`,
    compactSearchText([item.statement, item.keyIdea, item.whyItWorks || '', item.takeaway].join(' ')),
  ])
);
