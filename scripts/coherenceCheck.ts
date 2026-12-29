import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import katex from 'katex';
import { splitMathSegments } from '../src/components/MathText';
import { ALL_PROOF_ITEMS } from '../src/data/chapterSources';
import { CONCEPT_BOARDS } from '../src/data/boards/index';
import { getContentId, type ContentId } from '../src/data/contentIdentity';
import { LEARNING_AIDS } from '../src/data/learningAids';
import {
  checkProseVoiceText,
  computeContentWordJaccard,
} from './proseVoiceCheck';

export interface CoherenceViolation {
  chapter: number;
  source: string;
  location: string;
  rule: string;
  detail: string;
}

const byCid = new Map<ContentId, (typeof ALL_PROOF_ITEMS)[number]>();
const orderIndex = new Map<ContentId, number>();
const byBadgeNum = new Map<string, (typeof ALL_PROOF_ITEMS)[number][]>();
const subpartsByCid = new Map<ContentId, Set<string>>();

let orderCounter = 0;
for (let ch = 1; ch <= 12; ch++) {
  for (const item of ALL_PROOF_ITEMS.filter((it) => it.chapter === ch)) {
    const cid = getContentId(item);
    byCid.set(cid, item);
    orderIndex.set(cid, orderCounter++);
    const numMatch = item.badge.match(/(\d+\.\d+[a-z]?)/i);
    if (numMatch) {
      const key = numMatch[1].toLowerCase();
      const arr = byBadgeNum.get(key) ?? [];
      arr.push(item);
      byBadgeNum.set(key, arr);
    }
    const parts = new Set<string>();
    for (const m of item.statement.matchAll(/\(([a-z0-9]{1,2}|i{1,3}|iv|v)\)/gi)) {
      parts.add(m[1].toLowerCase());
    }
    subpartsByCid.set(cid, parts);
  }
}

const KIND_NORMALIZE: Record<string, string> = {
  theorem: 'thm',
  thm: 'thm',
  lemma: 'lem',
  lem: 'lem',
  definition: 'def',
  def: 'def',
  corollary: 'cor',
  cor: 'cor',
  bridge: 'bridge',
  we: 'we',
};

const EXTERNAL_BOOK_PREFIX_RE =
  /\b(?:Burton|MONT|Niven|Apostol|Hardy|Ireland|Rosen|Cox|Davenport)\s*(?:§\s*\d+(?:\.\d+)*\s*)?$/i;

const CITATION_RE =
  /\b(Theorems?|Thm|Lemmas?|Lem|Definitions?|Def|Corollaries|Corollary|Cor|Bridge|WE)\s+(\d+\.\d+[a-z]?)(?:\s*\(([a-z0-9,–\-\s]+)\))?/g;

const EXPLICIT_PREVIEW_MARKER_RE =
  /\b(?:preview|foreshadow|formalized in|proved (?:independently |formally )?in|developed (?:formally )?in|connects? to|connecting to|foundation for|feeds|used in|see (?:Ch\.|Chapter)|later in|builds toward|needed to prove|introduced in|explaining why|recovers|proved constructively in|generalizes|strengthens|established constructively in|leads directly to|sets up|as shown in|which yields)\b/i;

function checkCitations(
  out: CoherenceViolation[],
  chapter: number,
  cid: ContentId,
  field: string,
  text: string | undefined,
  isJustificationCtx: boolean
) {
  if (!text) return;
  const src = byCid.get(cid);
  if (!src) return;
  const srcOrder = orderIndex.get(cid) ?? 99999;

  for (const m of text.matchAll(CITATION_RE)) {
    const raw = m[0];
    const startIdx = m.index ?? 0;
    const before = text.slice(Math.max(0, startIdx - 42), startIdx);
    const afterEnd = startIdx + raw.length;
    // Ignore explicit external textbook references ("Burton Thm 14.5", "MONT Lem 7.4.1", "MONT §8.7 Thm 8.7.1")
    if (EXTERNAL_BOOK_PREFIX_RE.test(before)) continue;
    if (text[afterEnd] === '.' && /\d/.test(text[afterEnd + 1] ?? '')) continue;

    const kindWord = m[1].toLowerCase().replace(/s$/, '');
    const normKind = KIND_NORMALIZE[kindWord] ?? kindWord;
    const num = m[2].toLowerCase();
    const subpartRaw = m[3];
    const ctx = text
      .slice(Math.max(0, startIdx - 45), Math.min(text.length, afterEnd + 50))
      .replace(/\s+/g, ' ');

    const candidates = byBadgeNum.get(num) ?? [];
    if (candidates.length === 0) {
      const stripLetter = num.match(/^(\d+\.\d+)([a-z])$/);
      if (stripLetter && byBadgeNum.has(stripLetter[1])) {
        out.push({
          chapter,
          source: cid,
          location: field,
          rule: 'malformed-subpart-citation',
          detail: `"${raw}" should be "${m[1]} ${stripLetter[1]}(${stripLetter[2]})"`,
        });
      } else {
        out.push({
          chapter,
          source: cid,
          location: field,
          rule: 'broken-citation',
          detail: `"${raw}" points to nonexistent item ${num} | ${ctx}`,
        });
      }
      continue;
    }

    const exactMatch = candidates.find((c) => {
      const b = c.badge.toLowerCase();
      if (normKind === 'thm') return b.startsWith('thm ');
      if (normKind === 'lem') return b.startsWith('lem ');
      if (normKind === 'def') return b.startsWith('def ');
      if (normKind === 'bridge') return b.startsWith('bridge ');
      if (normKind === 'we') return b.startsWith('we ');
      if (normKind === 'cor') return b.startsWith('cor ');
      return false;
    });

    if (!exactMatch) {
      const actual = candidates.map((c) => `${getContentId(c)} [${c.badge}]`).join(', ');
      out.push({
        chapter,
        source: cid,
        location: field,
        rule: 'wrong-badge-citation',
        detail: `"${raw}" does not match catalog badge (${actual})`,
      });
      continue;
    }

    const targetCid = getContentId(exactMatch);
    const targetOrder = orderIndex.get(targetCid) ?? -1;

    if (subpartRaw && !/[–\-]/.test(subpartRaw)) {
      const subs = subpartRaw
        .split(',')
        .map((s) => s.trim().toLowerCase())
        .filter(Boolean);
      const targetSubs = subpartsByCid.get(targetCid) ?? new Set();
      for (const s of subs) {
        if (/^[a-z0-9]$/.test(s) && targetSubs.size > 0 && !targetSubs.has(s)) {
          out.push({
            chapter,
            source: cid,
            location: field,
            rule: 'missing-subpart-citation',
            detail: `"${raw}" cites (${s}) not present in ${targetCid} [${[...targetSubs].sort().join(',')}]`,
          });
        }
      }
    }

    // Flag unmarked forward dependency inside a proof/justification step (allowing explicit preview/forward-connection framing)
    if (isJustificationCtx && targetOrder > srcOrder && src.chapter <= 11) {
      const isCrossChapter = exactMatch.chapter > src.chapter;
      const isTheoryForward =
        (src.kind === 'Def' || src.kind === 'Thm' || src.kind === 'Lem') &&
        exactMatch.chapter === src.chapter &&
        targetOrder > srcOrder &&
        exactMatch.kind !== 'WE' &&
        exactMatch.kind !== 'L1' &&
        exactMatch.kind !== 'L2' &&
        exactMatch.kind !== 'L3';
      if ((isCrossChapter || isTheoryForward) && !EXPLICIT_PREVIEW_MARKER_RE.test(ctx)) {
        out.push({
          chapter,
          source: cid,
          location: field,
          rule: 'unmarked-forward-proof-ref',
          detail: `cites future ${targetCid} (${exactMatch.badge}) without explicit preview/forward note | ${ctx}`,
        });
      }
    }
  }
}

function extractLabelDeclaredVars(label: string): string[] {
  const vars = new Set<string>();
  for (const m of label.matchAll(/\b(?:Set|Let|Define|Take|Write|Choose)\s+([A-Za-z])\s*=/g)) {
    vars.add(m[1]);
  }
  for (const m of label.matchAll(
    /\b([a-zA-Z])\s*=\s*([a-zA-Z0-9()+−\-\s^²³ⁿᵏᵐ]+?)(?=[,;:\)]|$|\s+and\b|\s+for\b|\s+with\b|\s+via\b|\s+to\b|\s+in\b)/g
  )) {
    const lhs = m[1];
    if (!['a', 'I'].includes(lhs) || /\s*=\s*[a-zA-Z0-9]/.test(m[0])) {
      vars.add(lhs);
    }
    const rhs = m[2];
    for (const vm of rhs.matchAll(/\b([a-z])\b/g)) {
      vars.add(vm[1]);
    }
    for (const am of rhs.matchAll(/\b([a-z])([a-z])\b/g)) {
      const pair = am[0];
      if (
        !['in', 'to', 'of', 'by', 'or', 'if', 'is', 'as', 'at', 'on', 'no', 'so', 'an', 'be', 'do', 'we', 'up'].includes(
          pair
        )
      ) {
        vars.add(am[1]);
        vars.add(am[2]);
      }
    }
  }
  for (const m of label.matchAll(/\b([a-zA-Z])\s*[∈∣|]/g)) {
    vars.add(m[1]);
  }
  for (const m of label.matchAll(/\b(?:gcd|lcm|ord)\s*\(([^)]+)\)/g)) {
    for (const vm of m[1].matchAll(/\b([a-zA-Z])\b/g)) {
      vars.add(vm[1]);
    }
  }
  return [...vars];
}

function bodyContainsVar(body: string, v: string): boolean {
  const stripped = body.replace(/\\[a-zA-Z]+/g, ' ');
  const re = new RegExp(`(?<![a-zA-Z])${v}(?![a-zA-Z])`);
  if (re.test(stripped)) return true;
  for (const seg of splitMathSegments(body)) {
    if (seg.type !== 'text') {
      const mathClean = seg.content.replace(/\\[a-zA-Z]+/g, ' ').replace(/\\text\{[^}]*\}/g, ' ');
      if (mathClean.includes(v)) return true;
    }
  }
  return false;
}

const HANDWAVE_RE =
  /\b(obviously|clearly|trivially|it is easy to see|it is straightforward|it follows immediately)\b/gi;

function checkHandwave(
  out: CoherenceViolation[],
  chapter: number,
  cid: string,
  location: string,
  text: string | undefined
) {
  if (!text) return;
  for (const m of text.matchAll(HANDWAVE_RE)) {
    const idx = m.index ?? 0;
    const ctx = text
      .slice(Math.max(0, idx - 25), Math.min(text.length, idx + m[0].length + 45))
      .replace(/\s+/g, ' ');
    // Allow "non-trivially" / "nontrivially"
    if (/non-?$/i.test(text.slice(Math.max(0, idx - 4), idx))) continue;
    out.push({
      chapter,
      source: cid,
      location,
      rule: `handwave(${m[0].toLowerCase()})`,
      detail: ctx,
    });
  }
}

const STRAWMAN_WHYMOVE_RE =
  /(?:^(?:Do not |Never |Rather than |Instead of )|\b(?:blindly|brute[- ]?force|is tedious|is impractical|wastes effort|from scratch)\b)/i;

function checkWhyMoveClarity(
  out: CoherenceViolation[],
  chapter: number,
  cid: string,
  location: string,
  text: string | undefined
) {
  if (!text) return;
  const trimmed = text.trim();
  const m = trimmed.match(STRAWMAN_WHYMOVE_RE);
  if (m) {
    out.push({
      chapter,
      source: cid,
      location,
      rule: `strawman-whyMove(${m[0].trim().toLowerCase()})`,
      detail: trimmed.slice(0, 120),
    });
  }
}

function checkLatexClarity(
  out: CoherenceViolation[],
  chapter: number,
  cid: string,
  location: string,
  latex: string
) {
  // 1. Over-inlined \operatorname{ord} in exponent or repeated 3+ times without a local name (skip explicit small-value listing tables like ord_7(1)=1, ord_7(6)=2)
  const ordInExp = /\^\{[^}]*\\operatorname\{ord\}/.test(latex);
  if (ordInExp) {
    out.push({
      chapter,
      source: cid,
      location,
      rule: 'ord-in-exponent',
      detail: latex.slice(0, 140),
    });
  }
  const ordCount = (latex.match(/\\operatorname\{ord\}_\{?[a-zA-Z]/g) ?? []).length;
  if (ordCount >= 3) {
    out.push({
      chapter,
      source: cid,
      location,
      rule: `repeated-symbolic-ord(${ordCount}x)`,
      detail: latex.slice(0, 140),
    });
  }
  // 2. Tautological quotient fraction \frac{F - F_1}{G} G
  const taut = latex.match(
    /\\frac\{([^}]+)\}\{([A-Za-z0-9_]+)\}\s*(?:\\,)?\s*([A-Za-z0-9_]+)/
  );
  if (taut && taut[2] === taut[3]) {
    out.push({
      chapter,
      source: cid,
      location,
      rule: 'tautological-quotient-frac',
      detail: latex.slice(0, 140),
    });
  }
  // 3. Floor+bmod replacing clean Division Algorithm m = qk + r
  if (/\\lfloor\s*\\frac\{[^}]+\}\{[^}]+\}\s*\\rfloor/.test(latex) && /\\bmod/.test(latex)) {
    out.push({
      chapter,
      source: cid,
      location,
      rule: 'floor-bmod-div-alg',
      detail: latex.slice(0, 140),
    });
  }
  // 4. Repeated symbolic \gcd(...) jammed into 3+ fractions on one line (skip symmetric identity like lcm^2/(...) = gcd^2/(...))
  const gcdMatches = latex.match(/\\gcd\([^)]+\)/g) ?? [];
  if (
    gcdMatches.length >= 3 &&
    /\\frac\{[^}]*\}\{[^}]*\\gcd/.test(latex) &&
    !/\\operatorname\{lcm\}/.test(latex)
  ) {
    out.push({
      chapter,
      source: cid,
      location,
      rule: 'repeated-gcd-denominator',
      detail: latex.slice(0, 140),
    });
  }
  // 5. Giant English prose jammed inside \text{...} in display math
  for (const tm of latex.matchAll(/\\text\{([^{}]+)\}/g)) {
    if (tm[1].trim().length >= 45) {
      out.push({
        chapter,
        source: cid,
        location,
        rule: `long-prose-in-math(${tm[1].trim().length})`,
        detail: tm[0],
      });
    }
  }
  // 6. Crammed 4+ arrow horizontal chains in a single display equation
  const arrows = (
    latex.match(/\\(?:implies|iff|xRightarrow|xLeftrightarrow|Rightarrow|Leftrightarrow)/g) ?? []
  ).length;
  if (arrows >= 4) {
    out.push({
      chapter,
      source: cid,
      location,
      rule: `crammed-arrows(${arrows})`,
      detail: latex.slice(0, 140),
    });
  }
  // 7. Chained variable definitions (`:=`) buried after an implication arrow
  if (/\\(?:implies|Rightarrow|xRightarrow|iff)[^,;]*:=/.test(latex)) {
    out.push({
      chapter,
      source: cid,
      location,
      rule: 'chained-assign-after-implies',
      detail: latex.slice(0, 140),
    });
  }
}

const BOARD_HYP_CHECKS: ReadonlyArray<{ label: string; stmtRe: RegExp; flowRe: RegExp }> = [
  {
    label: 'not both zero',
    stmtRe: /not both zero|\(a,\s*b\)\s*\\ne(?:q)?\s*\(0,\s*0\)/i,
    flowRe: /not both|\(0,\s*0\)/i,
  },
  {
    label: 'odd prime',
    stmtRe: /\bodd prime\b/i,
    flowRe: /\bodd\b|p\s*>\s*2|p\s*\\ge\s*3|p\s*\\ne(?:q)?\s*2/i,
  },
  {
    label: 'gcd=1 / coprime',
    stmtRe: /\\gcd\([^)]+\)\s*=\s*1|\bcoprime\b|\brelatively prime\b/i,
    flowRe: /\\gcd|coprime|relatively prime|\\nmid/i,
  },
  {
    label: 'squarefree',
    stmtRe: /\bsquare[- ]?free\b/i,
    flowRe: /square[- ]?free|p\^2\s*\\nmid/i,
  },
  {
    label: 'monic',
    stmtRe: /\bmonic\b/i,
    flowRe: /\bmonic\b|\\operatorname\{lc\}[^=]*=\s*(?:\\pm\s*)?1/i,
  },
];

const BOARD_NOTATION_RULES: ReadonlyArray<readonly [string, RegExp]> = [
  ['nonstandard \\mathbb{P}', /\\mathbb\{P\}/],
  ['composite-base valuation v_k', /\bv_\{?(?:4|6|8|9|10|12|14|15|16|18|20)\}?\(/],
  ['informal \\square shorthand', /\\square\b/],
  ['Unicode box shorthand □', /□/],
  ['multi-modulus \\pmod{a, b}', /\\pmod\{\s*\d+\s*,/],
];

function checkBoardProseAndKatex(
  out: CoherenceViolation[],
  chapter: number,
  cid: ContentId,
  field: string,
  text: string | undefined,
  isJustification = false
) {
  if (!text) return;
  for (const v of checkProseVoiceText(`${cid}.board.${field}`, text)) {
    out.push({
      chapter,
      source: cid,
      location: `board.${field}`,
      rule: `board-voice:${v.rule}`,
      detail: v.sample,
    });
  }
  for (const [label, re] of BOARD_NOTATION_RULES) {
    if (re.test(text)) {
      out.push({
        chapter,
        source: cid,
        location: `board.${field}`,
        rule: `board-notation:${label}`,
        detail: text.slice(0, 100),
      });
    }
  }
  for (const seg of splitMathSegments(text)) {
    if (seg.type === 'text') {
      if (/\$(?!\d)/.test(seg.content)) {
        out.push({
          chapter,
          source: cid,
          location: `board.${field}`,
          rule: 'board-unparsed-dollar',
          detail: seg.content.slice(0, 100),
        });
      }
    } else {
      try {
        katex.renderToString(seg.content, {
          displayMode: seg.type === 'display',
          throwOnError: true,
          strict: false,
        });
      } catch (err) {
        out.push({
          chapter,
          source: cid,
          location: `board.${field}`,
          rule: 'board-katex-error',
          detail: `${seg.content} :: ${(err as Error).message}`,
        });
      }
    }
  }
  checkCitations(out, chapter, cid, `board.${field}`, text, isJustification);
}

function checkBoardLatex(
  out: CoherenceViolation[],
  chapter: number,
  cid: ContentId,
  field: string,
  latex: string | undefined,
  isJustification = false
) {
  if (!latex) return;
  try {
    katex.renderToString(latex, { displayMode: true, throwOnError: true, strict: false });
  } catch (err) {
    out.push({
      chapter,
      source: cid,
      location: `board.${field}`,
      rule: 'board-katex-error',
      detail: `${latex} :: ${(err as Error).message}`,
    });
  }
  for (const [label, re] of BOARD_NOTATION_RULES) {
    if (re.test(latex)) {
      out.push({
        chapter,
        source: cid,
        location: `board.${field}`,
        rule: `board-notation:${label}`,
        detail: latex.slice(0, 100),
      });
    }
  }
  checkLatexClarity(out, chapter, cid, `board.${field}`, latex);
  checkCitations(out, chapter, cid, `board.${field}`, latex, isJustification);
}

export function auditCoherence(chapterFilter?: number): CoherenceViolation[] {
  const out: CoherenceViolation[] = [];
  const items = chapterFilter
    ? ALL_PROOF_ITEMS.filter((it) => it.chapter === chapterFilter)
    : ALL_PROOF_ITEMS;

  for (const item of items) {
    const cid = getContentId(item);
    const ch = item.chapter;
    const aid = LEARNING_AIDS[cid];
    const board = CONCEPT_BOARDS[cid];

    checkCitations(out, ch, cid, 'statement', item.statement, true);
    checkCitations(out, ch, cid, 'keyIdea', item.keyIdea, false);
    checkCitations(out, ch, cid, 'whyItWorks', item.whyItWorks, false);
    checkCitations(out, ch, cid, 'takeaway', item.takeaway, false);
    checkCitations(out, ch, cid, 'pitfall', item.pitfall, false);

    const stepGroups = [
      { prefix: 'steps', steps: item.steps },
      ...(item.altSolutions ?? []).map((alt, i) => ({
        prefix: `alt[${i}].steps`,
        steps: alt.steps,
      })),
    ];

    for (const grp of stepGroups) {
      grp.steps.forEach((st, i) => {
        const loc = `${grp.prefix}[${i}]`;
        checkCitations(out, ch, cid, `${loc}.label`, st.label, true);
        checkCitations(out, ch, cid, `${loc}.whyMove`, st.whyMove, true);
        checkWhyMoveClarity(out, ch, cid, `${loc}.whyMove`, st.whyMove);
        checkCitations(out, ch, cid, `${loc}.note`, st.note, true);
        checkHandwave(out, ch, cid, `${loc}.note`, st.note);

        const bodyParts: string[] = [st.note];
        if (st.whyMove) bodyParts.push(st.whyMove);

        for (const m of st.math ?? []) {
          bodyParts.push(`$${m}$`);
          checkCitations(out, ch, cid, `${loc}.math`, m, true);
          checkLatexClarity(out, ch, cid, `${loc}.math`, m);
        }
        for (const [lIdx, line] of (st.lines ?? []).entries()) {
          bodyParts.push(`$${line.math}$`, line.reason);
          checkCitations(out, ch, cid, `${loc}.lines[${lIdx}].math`, line.math, true);
          checkCitations(out, ch, cid, `${loc}.lines[${lIdx}].reason`, line.reason, true);
          checkHandwave(out, ch, cid, `${loc}.lines[${lIdx}].reason`, line.reason);
          checkLatexClarity(out, ch, cid, `${loc}.lines[${lIdx}].math`, line.math);

          const textInMath = [...line.math.matchAll(/\\text\{([^{}]+)\}/g)]
            .map((tm) => tm[1])
            .join(' ');
          if (textInMath.length >= 25) {
            const j = computeContentWordJaccard(textInMath, line.reason);
            if (j >= 0.50) {
              out.push({
                chapter: ch,
                source: cid,
                location: `${loc}.lines[${lIdx}]`,
                rule: 'math-reason-echo',
                detail: `J=${j.toFixed(2)} | mathText="${textInMath.slice(0, 65)}"`,
              });
            }
          }
        }

        const labelVars = extractLabelDeclaredVars(st.label);
        const bodyAll = bodyParts.join('\n');
        const missing = labelVars.filter((v) => !bodyContainsVar(bodyAll, v));
        if (missing.length > 0) {
          out.push({
            chapter: ch,
            source: cid,
            location: `${loc}.label`,
            rule: 'ghost-label-variable',
            detail: `"${st.label}" declares [${missing.join(', ')}] unused in step body`,
          });
        }

        if (st.lines && st.lines.length > 0 && st.note) {
          const linesReasons = st.lines.map((l) => l.reason).join(' ');
          const j = computeContentWordJaccard(st.note, linesReasons);
          if (j >= 0.62) {
            out.push({
              chapter: ch,
              source: cid,
              location: `${loc}.note`,
              rule: 'note-echoes-lines',
              detail: `Jaccard=${j.toFixed(2)} against lines[].reason`,
            });
          }
        }
      });
    }

    if (aid) {
      checkCitations(out, ch, cid, 'aid.whyItWorks', aid.whyItWorks, false);
      if (aid.toyExample) {
        checkCitations(out, ch, cid, 'aid.toyExample.setup', aid.toyExample.setup, false);
        checkCitations(out, ch, cid, 'aid.toyExample.result', aid.toyExample.result, false);
      }
      if (aid.quickCheck) {
        checkCitations(out, ch, cid, 'aid.quickCheck.question', aid.quickCheck.question, false);
        checkCitations(
          out,
          ch,
          cid,
          'aid.quickCheck.explanation',
          aid.quickCheck.explanation,
          false
        );
      }
    }

    if (board) {
      if (board.intuition) {
        checkBoardProseAndKatex(out, ch, cid, 'intuition', board.intuition.text, false);
      }
      if (board.statementFlow) {
        checkBoardProseAndKatex(
          out,
          ch,
          cid,
          'statementFlow.subtitle',
          board.statementFlow.subtitle,
          true
        );
        checkBoardProseAndKatex(
          out,
          ch,
          cid,
          'statementFlow.caption',
          board.statementFlow.caption,
          true
        );
        for (const p of board.statementFlow.parts ?? []) {
          if (p.type === 'pill') checkBoardLatex(out, ch, cid, 'statementFlow.pill', p.math, true);
        }
        for (const [rIdx, r] of (board.statementFlow.rows ?? []).entries()) {
          for (const p of r.parts) {
            if (p.type === 'pill') {
              checkBoardLatex(out, ch, cid, `statementFlow.row[${rIdx}]`, p.math, true);
            }
          }
        }

        const flowStr = JSON.stringify(board.statementFlow);
        for (const hc of BOARD_HYP_CHECKS) {
          if (hc.stmtRe.test(item.statement) && !hc.flowRe.test(flowStr)) {
            out.push({
              chapter: ch,
              source: cid,
              location: 'board.statementFlow',
              rule: 'board-omits-hypothesis',
              detail: `statement requires "${hc.label}" but board.statementFlow omits it`,
            });
          }
        }
        for (const m of flowStr.matchAll(/([a-zA-Z]_0)\b/g)) {
          const sym = m[1];
          if (!item.statement.includes(sym) && !flowStr.includes('\\exists')) {
            out.push({
              chapter: ch,
              source: cid,
              location: 'board.statementFlow',
              rule: 'board-unquantified-symbol',
              detail: `uses "${sym}" without \\exists or formal statement definition`,
            });
            break;
          }
        }
      }
      if (board.visualLab) {
        const lab = board.visualLab;
        checkBoardProseAndKatex(out, ch, cid, 'visualLab.heading', lab.heading);
        if ('caption' in lab) checkBoardProseAndKatex(out, ch, cid, 'visualLab.caption', lab.caption);
        if ('footer' in lab) checkBoardProseAndKatex(out, ch, cid, 'visualLab.footer', lab.footer);
        if (lab.kind === 'parallel-table') {
          lab.rows.forEach((row, ri) =>
            row.cells.forEach((cell, ci) =>
              checkBoardProseAndKatex(out, ch, cid, `visualLab.table[${ri}][${ci}]`, cell)
            )
          );
        } else if (lab.kind === 'property-grid') {
          lab.cards.forEach((card, ci) => {
            checkBoardLatex(out, ch, cid, `visualLab.card[${ci}].math`, card.math);
            checkBoardProseAndKatex(out, ch, cid, `visualLab.card[${ci}].label`, card.label);
          });
        } else if (lab.kind === 'factor-overlap') {
          checkBoardLatex(out, ch, cid, 'visualLab.takeawayMath', lab.takeawayMath);
          checkBoardProseAndKatex(out, ch, cid, 'visualLab.takeawayNote', lab.takeawayNote);
        }
      }
      if (board.example) {
        const ex = board.example;
        checkBoardProseAndKatex(out, ch, cid, 'example.heading', ex.heading);
        checkBoardLatex(out, ch, cid, 'example.setupMath', ex.setupMath);
        checkBoardProseAndKatex(out, ch, cid, 'example.setupText', ex.setupText);
        ex.branches?.forEach((br, bi) => {
          checkBoardLatex(out, ch, cid, `example.branch[${bi}].pillMath`, br.pillMath);
          checkBoardProseAndKatex(out, ch, cid, `example.branch[${bi}].label`, br.label);
          checkBoardProseAndKatex(out, ch, cid, `example.branch[${bi}].hintBody`, br.hintBody);
        });
        if (ex.conclusion) checkBoardLatex(out, ch, cid, 'example.conclusion', ex.conclusion.pillMath);
        if (ex.interactiveCheck) {
          checkBoardProseAndKatex(out, ch, cid, 'example.check.prompt', ex.interactiveCheck.promptText);
          checkBoardProseAndKatex(
            out,
            ch,
            cid,
            'example.check.correct',
            ex.interactiveCheck.correctFeedback
          );
          checkBoardProseAndKatex(
            out,
            ch,
            cid,
            'example.check.wrong',
            ex.interactiveCheck.wrongFeedback
          );
          checkBoardProseAndKatex(
            out,
            ch,
            cid,
            'example.check.reveal',
            ex.interactiveCheck.revealAnswer
          );
        }
      }
      if (board.proof) {
        checkBoardProseAndKatex(out, ch, cid, 'proof.eyebrow', board.proof.eyebrow, true);
        checkBoardProseAndKatex(out, ch, cid, 'proof.title', board.proof.title, true);
        if (board.proof.caution) {
          checkBoardProseAndKatex(out, ch, cid, 'proof.caution', board.proof.caution.text);
        }
        board.proof.steps.forEach((st, sIdx) => {
          checkBoardProseAndKatex(out, ch, cid, `proof.step[${sIdx}].heading`, st.heading, true);
          checkBoardProseAndKatex(out, ch, cid, `proof.step[${sIdx}].whyMove`, st.whyMove, true);
          checkWhyMoveClarity(out, ch, cid, `board.proof.step[${sIdx}].whyMove`, st.whyMove);
          checkBoardProseAndKatex(out, ch, cid, `proof.step[${sIdx}].body`, st.body, true);
          checkHandwave(out, ch, cid, `board.proof.step[${sIdx}].body`, st.body);
          const bodyParts: string[] = [st.whyMove ?? '', st.body ?? ''];
          st.lines?.forEach((line, lIdx) => {
            checkBoardLatex(out, ch, cid, `proof.step[${sIdx}].lines[${lIdx}].math`, line.math, true);
            checkBoardProseAndKatex(
              out,
              ch,
              cid,
              `proof.step[${sIdx}].lines[${lIdx}].reason`,
              line.reason,
              true
            );
            checkHandwave(out, ch, cid, `board.proof.step[${sIdx}].lines[${lIdx}].reason`, line.reason);
            bodyParts.push(`$${line.math}$`, line.reason);

            const textInMath = [...line.math.matchAll(/\\text\{([^{}]+)\}/g)]
              .map((tm) => tm[1])
              .join(' ');
            if (textInMath.length >= 25) {
              const j = computeContentWordJaccard(textInMath, line.reason);
              if (j >= 0.50) {
                out.push({
                  chapter: ch,
                  source: cid,
                  location: `board.proof.step[${sIdx}].lines[${lIdx}]`,
                  rule: 'math-reason-echo',
                  detail: `J=${j.toFixed(2)} | mathText="${textInMath.slice(0, 65)}"`,
                });
              }
            }
          });
          st.math?.forEach((m) => {
            checkBoardLatex(out, ch, cid, `proof.step[${sIdx}].math`, m, true);
            bodyParts.push(`$${m}$`);
          });

          const labelVars = extractLabelDeclaredVars(st.heading);
          const bodyAll = bodyParts.join('\n');
          const missing = labelVars.filter((v) => !bodyContainsVar(bodyAll, v));
          if (missing.length > 0) {
            out.push({
              chapter: ch,
              source: cid,
              location: `board.proof.step[${sIdx}].heading`,
              rule: 'ghost-label-variable',
              detail: `"${st.heading}" declares [${missing.join(', ')}] unused in step body`,
            });
          }
        });
      }
      board.questions?.forEach((q, qi) => {
        checkBoardProseAndKatex(out, ch, cid, `questions[${qi}].prompt`, q.prompt);
        checkBoardProseAndKatex(out, ch, cid, `questions[${qi}].answer`, q.answer);
      });
      board.postProofQuestions?.forEach((q, qi) => {
        checkBoardProseAndKatex(out, ch, cid, `postProofQuestions[${qi}].prompt`, q.prompt);
        checkBoardProseAndKatex(out, ch, cid, `postProofQuestions[${qi}].answer`, q.answer);
      });
      if (board.thinkPrompt) {
        checkBoardProseAndKatex(out, ch, cid, 'thinkPrompt.question', board.thinkPrompt.question);
        checkBoardProseAndKatex(out, ch, cid, 'thinkPrompt.answer', board.thinkPrompt.answer);
      }
    }
  }

  // Also scan hand-coded Ch.1 bridge TSX components when auditing Ch.1 or all chapters
  if (!chapterFilter || chapterFilter === 1) {
    const bridgeDir = path.resolve(process.cwd(), 'src/components/bridges');
    if (fs.existsSync(bridgeDir)) {
      for (const fname of fs.readdirSync(bridgeDir)) {
        if (!fname.endsWith('.tsx') || fname === 'ConceptWhiteboardBoard.tsx') continue;
        const content = fs.readFileSync(path.join(bridgeDir, fname), 'utf8');
        if (/\bClearly\b/i.test(content)) {
          out.push({
            chapter: 1,
            source: `bridges/${fname}`,
            location: fname,
            rule: 'handwave(clearly)',
            detail: 'Hand-coded bridge board contains "Clearly"',
          });
        }
        if (/Think of .{1,45} (?:as|in terms of)/i.test(content)) {
          out.push({
            chapter: 1,
            source: `bridges/${fname}`,
            location: fname,
            rule: 'board-voice:ai-template',
            detail: 'Hand-coded bridge board contains "Think of ... as/in terms of"',
          });
        }
      }
    }
  }

  return out;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const chArgIdx = process.argv.indexOf('--chapter');
  const chFilter = chArgIdx >= 0 ? Number(process.argv[chArgIdx + 1]) : undefined;
  const violations = auditCoherence(Number.isFinite(chFilter) ? chFilter : undefined);
  const label = chFilter ? `Chapter ${chFilter}` : 'All Chapters (1-12)';
  if (violations.length === 0) {
    console.log(`PASS  ${label}: 0 mathematical coherence violations`);
  } else {
    console.log(`FAIL  ${label}: ${violations.length} mathematical coherence violations`);
    const byCh = new Map<number, number>();
    const byRule = new Map<string, number>();
    for (const v of violations) {
      byCh.set(v.chapter, (byCh.get(v.chapter) ?? 0) + 1);
      const rk = v.rule.replace(/\([^)]*\)/, '');
      byRule.set(rk, (byRule.get(rk) ?? 0) + 1);
    }
    if (!chFilter) {
      console.log('  By chapter:', Object.fromEntries([...byCh.entries()].sort((a, b) => a[0] - b[0])));
      console.log('  By rule:', Object.fromEntries([...byRule.entries()].sort((a, b) => b[1] - a[1])));
    }
    for (const v of violations) {
      console.log(`  [Ch.${v.chapter}][${v.rule}] ${v.source} (${v.location}) :: ${v.detail}`);
    }
    process.exitCode = 1;
  }
}
