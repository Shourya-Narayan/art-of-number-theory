import { pathToFileURL } from 'node:url';
import katex from 'katex';
import { splitMathSegments } from '../src/components/MathText';
import { ALL_PROOF_ITEMS } from '../src/data/chapterSources';
import {
  CH12_ALL_PYQ_ROWS,
  CH12_FORMULA_CARDS,
  CH12_ITEMS,
  CH12_SPRINT_DAYS,
  CH12_SPRINT_WEEKS,
  CH12_TRIAGE_PROTOCOL,
  CH12_TRIGGER_SIGNALS,
} from '../src/data/ch12';
import { getContentId } from '../src/data/contentIdentity';
import { LEARNING_AIDS } from '../src/data/learningAids';
import { loadRenderer } from '../src/data/loadProof';

export const PROSE_SHOUTING_CAPS_RE =
  /\b(ALWAYS|NEVER|ONLY|BOTH|NOT|EVERY|ZERO|EXACTLY|MUST|INSTANTLY|IMMEDIATELY|ALL|EXACT|STRICTLY|COMPLETELY|FOREVER|DIRECTLY|INSTANT|UNIQUE|EXCEPT|STILL|EVEN|ODD|LEFT|RIGHT|DIFFERENT|SMALLER|LARGER|TRUE|FALSE|NONE|SAME|ANY|NO|ONE|TWO|FIRST|LAST|BEFORE|AFTER|WITHOUT|UNLESS|EITHER|NONZERO|UNDEFINED|IMPOSSIBLE|GUARANTEED|AUTOMATICALLY)\b/g;

export const PROSE_HYPE_RE =
  /\b(unlocks?|unlocked|cracks?\s+wide\s+open|kills?|killed|killing|wipe\s+out|wipes\s+out|wiping\s+out|weapon|weapons|engine|engines|machine|machines|microscope|toolkit|magic|magical|surgical|laser|fires?|firing|powerhouse|silver\s+bullet|master\s+key|crown\s+jewel|bombshell|knockout|checkmate|nuclear|lethal|deadly|fatal|instant\s+kill|in\s+one\s+shot|in\s+a\s+single\s+stroke|parity\s+lock|stands\s+exposed|secret|dramatically|miraculously|stunningly|brilliantly|effortless|effortlessly|superpower|superpowers|crush|crushes|crushed|devastating|seamless|seamlessly|1st-strike|2nd-strike|pre-flight|blueprint|goldmine)\b/gi;

export const PROSE_AI_TEMPLATE_RE =
  /\b(Think of .{1,45} as|Imagine\s+(?:a|an|the|that|you|writing|adding|placing|stacking|drawing|carving|tiling|spinning)|Picture\s+(?:a|an|the|tiling|carving|placing|stacking)|Never stare at|The moment you|Watch how|Here is the magic|That single\s+[a-z]+\s+powers)\b/gi;

const PROSE_BOLD_RE = /\*\*[^*]+\*\*/g;

const NOTATION_RULES: ReadonlyArray<readonly [string, RegExp]> = [
  ['nonstandard \\mathbb{P}', /\\mathbb\{P\}/],
  ['composite-base valuation v_k', /\bv_\{?(?:4|6|8|9|10|12|14|15|16|18|20)\}?\(/],
  ['informal \\square shorthand', /\\square\b/],
  ['Unicode box shorthand □', /□/],
  ['mixed set membership & \\pmod', /\\\}\s*\\pmod\b/],
  ['\\pmod followed by relation', /\\pmod\{[^}]+\}\s*(?:=|\\neq\b|\\ne\b|\\in\b)/],
  ['multi-modulus \\pmod{a, b}', /\\pmod\{\s*\d+\s*,/],
  ['bare Iverson bracket', /\[(?:n\s*=\s*1|k\s*\\mid|p\^k\s*\\mid|\\gcd\([^)]+\)\s*=\s*1)\]/],
];

const BAD_STEP_LABEL_RE = /[$\\]|_\{|_[a-zA-Z0-9\u0370-\u03ff]/;

/**
 * Checks whether a plain-text segment (outside $...$ math delimiters) contains
 * a prose exclamation mark rather than a plain-Unicode factorial such as `n!`, `(n+1)!`, or `5!`.
 */
export function findProseExclamations(text: string): string[] {
  const hits: string[] = [];
  const segs = splitMathSegments(text);
  for (let sIdx = 0; sIdx < segs.length; sIdx++) {
    const seg = segs[sIdx];
    if (seg.type === 'text') {
      const content = seg.content;
      for (let i = 0; i < content.length; i++) {
        if (content[i] !== '!') continue;
        // Skip `!=`
        if (content[i + 1] === '=') continue;
        // Immediately following a math segment: e.g. `$x = 0$!` -> prose exclamation
        if (i === 0 && sIdx > 0) {
          hits.push(`after-math "${content.slice(0, 20)}"`);
          continue;
        }
        const before = content.slice(0, i);
        const after = content.slice(i + 1);
        // Allow plain-text factorials like `n!`, `k!`, `[m!`, `(n+1)!`, `5!`, `18! ≡ −1`, `100! via Legendre`
        if (/(?:^|[\s([+\-*/·•,])(?:[a-zA-Z]|\d+|\([a-zA-Z0-9+\-−\s]{1,12}\))$/.test(before)) {
          // If followed by math continuation (e.g. `18! ≡ −1`, `n! / k!`, `5! · 2`), it is definitely a factorial.
          if (/^\s*(?:[≡=+−\-*/·⋅<>|÷^]|mod\b|and\b|or\b|is\b|gives\b|leaves\b|divides\b)/i.test(after)) {
            continue;
          }
          // Otherwise, guard against sentence-ending prose exclamations after numbers like `mod 7!` or `equals 0!`
          if (
            /(?:mod|equals|is|at|to|by|of|for|in|gives|leaves|becomes|hits|reaches|from|than|with|or|and)\s+\d+$/i.test(before) &&
            /^\s*(?:$|[.,;:)?!\]"'\u201d]|[A-Z])/.test(after)
          ) {
            hits.push(before.slice(-24) + '!');
            continue;
          }
          continue;
        }
        hits.push(before.slice(-24) + '!');
      }
    } else {
      // Check inside \text{...} within math segments
      for (const m of seg.content.matchAll(/\\text\{([^{}]+)\}/g)) {
        const inner = m[1];
        if (/[a-zA-Z]{2,}!/.test(inner)) {
          hits.push(`\\text{${inner}}`);
        }
      }
    }
  }
  return hits;
}

export interface ProseVoiceViolation {
  location: string;
  rule: string;
  sample: string;
}

export function checkProseVoiceText(
  location: string,
  text: string,
  options: { allowBold?: boolean } = {}
): ProseVoiceViolation[] {
  const out: ProseVoiceViolation[] = [];
  if (!text) return out;

  if (text.includes('\u2014')) {
    out.push({ location, rule: 'em-dash', sample: text.slice(0, 100) });
  }

  for (const hit of findProseExclamations(text)) {
    out.push({ location, rule: 'prose-exclamation', sample: hit });
  }

  const segs = splitMathSegments(text);
  for (const seg of segs) {
    if (seg.type !== 'text') continue;
    for (const m of seg.content.matchAll(PROSE_SHOUTING_CAPS_RE)) {
      // Allow "ALL" only inside exact mathematical/exam terms? No, lowercase "all" is always cleaner.
      // Allow Roman numeral "I" / "II" / "III" (not in regex).
      // Skip "NO" if part of "No." (regex is case-sensitive ALL CAPS).
      out.push({ location, rule: `shouting-caps(${m[0]})`, sample: seg.content.slice(Math.max(0, (m.index ?? 0) - 20), (m.index ?? 0) + 30) });
    }
    for (const m of seg.content.matchAll(PROSE_HYPE_RE)) {
      if (/^magic$/i.test(m[0]) && /magic[\s-]+(?:square|sum|constant|number)/i.test(seg.content)) {
        continue;
      }
      out.push({ location, rule: `hype-word(${m[0]})`, sample: seg.content.slice(Math.max(0, (m.index ?? 0) - 20), (m.index ?? 0) + 35) });
    }
    for (const m of seg.content.matchAll(PROSE_AI_TEMPLATE_RE)) {
      out.push({ location, rule: `ai-template(${m[0]})`, sample: seg.content.slice(Math.max(0, (m.index ?? 0) - 10), (m.index ?? 0) + 55) });
    }
    if (!options.allowBold) {
      for (const m of seg.content.matchAll(PROSE_BOLD_RE)) {
        out.push({ location, rule: 'mid-sentence-bold', sample: m[0] });
      }
    }
  }

  return out;
}

function checkKatexAndNotation(location: string, text: string, violations: ProseVoiceViolation[]) {
  for (const [label, re] of NOTATION_RULES) {
    if (re.test(text)) {
      violations.push({ location, rule: `notation:${label}`, sample: text.slice(0, 100) });
    }
  }
  const segs = splitMathSegments(text);
  for (const seg of segs) {
    if (seg.type === 'text') {
      if (/\$(?!\d)/.test(seg.content)) {
        violations.push({ location, rule: 'unparsed-dollar', sample: seg.content.slice(0, 100) });
      }
    } else {
      if (/(?<![\\a-zA-Z])gcd\(/.test(seg.content)) {
        violations.push({ location, rule: 'notation:bare-gcd', sample: seg.content.slice(0, 100) });
      }
      try {
        katex.renderToString(seg.content, {
          displayMode: seg.type === 'display',
          throwOnError: true,
          strict: false,
        });
      } catch (err) {
        violations.push({ location, rule: 'katex-error', sample: `${seg.content} :: ${(err as Error).message}` });
      }
    }
  }
}

export async function auditChapterVoice(chapterFilter?: number): Promise<ProseVoiceViolation[]> {
  const violations: ProseVoiceViolation[] = [];
  const items = chapterFilter
    ? ALL_PROOF_ITEMS.filter((it) => it.chapter === chapterFilter)
    : ALL_PROOF_ITEMS;

  for (const item of items) {
    const cid = getContentId(item);
    const checkField = (field: string, val: string | undefined, opts?: { allowBold?: boolean }) => {
      if (!val) return;
      violations.push(...checkProseVoiceText(`${cid}.${field}`, val, opts));
      checkKatexAndNotation(`${cid}.${field}`, val, violations);
    };

    checkField('title', item.title);
    checkField('statement', item.statement, { allowBold: true });
    checkField('keyIdea', item.keyIdea);
    checkField('whyItWorks', item.whyItWorks);
    checkField('takeaway', item.takeaway);
    checkField('pitfall', item.pitfall);

    if (item.chapter >= 2 && item.chapter <= 11 && (item.steps.length < 3 || item.steps.length > 6)) {
      violations.push({ location: cid, rule: 'step-count', sample: `got ${item.steps.length}` });
    }
    if (item.mode === 'live') {
      const mod = await loadRenderer(item);
      if (!mod || mod.steps.length !== item.steps.length) {
        violations.push({
          location: cid,
          rule: 'live-step-parity',
          sample: `item=${item.steps.length} renderer=${mod?.steps.length ?? 'missing'}`,
        });
      }
    }
    if (item.kind === 'Bridge' && (!item.whyItWorks || item.whyItWorks.trim().length <= 40)) {
      violations.push({ location: cid, rule: 'bridge-whyItWorks', sample: item.whyItWorks ?? '(missing)' });
    }

    const stepGroups: Array<{ prefix: string; steps: typeof item.steps }> = [
      { prefix: 'steps', steps: item.steps },
      ...(item.altSolutions ?? []).map((alt, idx) => {
        checkField(`alt[${idx}].title`, alt.title);
        checkField(`alt[${idx}].summary`, alt.summary);
        return { prefix: `alt[${idx}].steps`, steps: alt.steps };
      }),
    ];

    for (const grp of stepGroups) {
      grp.steps.forEach((st, i) => {
        const loc = `${cid}.${grp.prefix}[${i}]`;
        if (BAD_STEP_LABEL_RE.test(st.label)) {
          violations.push({ location: `${loc}.label`, rule: 'bad-step-label', sample: st.label });
        }
        checkField(`${grp.prefix}[${i}].label`, st.label);
        checkField(`${grp.prefix}[${i}].note`, st.note);
        if (item.chapter <= 11 && st.note.trim().length < 75) {
          violations.push({ location: `${loc}.note`, rule: 'note-too-short', sample: `len=${st.note.trim().length}` });
        }
        for (const latex of st.math ?? []) {
          try {
            katex.renderToString(latex, { displayMode: true, throwOnError: true, strict: false });
          } catch (err) {
            violations.push({ location: `${loc}.math`, rule: 'katex-error', sample: `${latex} :: ${(err as Error).message}` });
          }
          for (const [label, re] of NOTATION_RULES) {
            if (re.test(latex)) violations.push({ location: `${loc}.math`, rule: `notation:${label}`, sample: latex.slice(0, 100) });
          }
          if (/(?<![\\a-zA-Z])gcd\(/.test(latex)) {
            violations.push({ location: `${loc}.math`, rule: 'notation:bare-gcd', sample: latex.slice(0, 100) });
          }
        }
        for (const chip of st.chips ?? []) {
          checkField(`${grp.prefix}[${i}].chip`, chip.text);
        }
      });
    }

    const aid = LEARNING_AIDS[cid];
    if (aid) {
      checkField('aid.whyItWorks', aid.whyItWorks);
      if (aid.toyExample) {
        checkField('aid.toyExample.title', aid.toyExample.title);
        checkField('aid.toyExample.setup', aid.toyExample.setup);
        checkField('aid.toyExample.result', aid.toyExample.result);
        for (const latex of aid.toyExample.math) {
          try {
            katex.renderToString(latex, { displayMode: true, throwOnError: true, strict: false });
          } catch (err) {
            violations.push({ location: `${cid}.aid.toyExample.math`, rule: 'katex-error', sample: `${latex} :: ${(err as Error).message}` });
          }
        }
      }
      if (aid.quickCheck) {
        checkField('aid.quickCheck.question', aid.quickCheck.question);
        checkField('aid.quickCheck.explanation', aid.quickCheck.explanation);
        aid.quickCheck.options.forEach((opt, i) => checkField(`aid.quickCheck.options[${i}]`, opt));
      }
    }
  }

  if (!chapterFilter || chapterFilter === 12) {
    for (const step of CH12_TRIAGE_PROTOCOL) {
      violations.push(...checkProseVoiceText(`ch12.triage.${step.num}.title`, step.title));
      violations.push(...checkProseVoiceText(`ch12.triage.${step.num}.body`, step.body));
    }
    for (const card of CH12_FORMULA_CARDS) {
      violations.push(...checkProseVoiceText(`ch12.card.${card.num}.title`, card.title));
      violations.push(...checkProseVoiceText(`ch12.card.${card.num}.caption`, card.caption));
      for (const row of card.rows) {
        violations.push(...checkProseVoiceText(`ch12.card.${card.num}.${row.concept}.formula`, row.formula));
        violations.push(...checkProseVoiceText(`ch12.card.${card.num}.${row.concept}.traps`, row.traps));
      }
    }
    for (const tr of CH12_TRIGGER_SIGNALS) {
      violations.push(...checkProseVoiceText(`ch12.trigger.${tr.id}.signal`, tr.signal));
      violations.push(...checkProseVoiceText(`ch12.trigger.${tr.id}.firstStrike`, tr.firstStrike));
      violations.push(...checkProseVoiceText(`ch12.trigger.${tr.id}.secondStrike`, tr.secondStrike));
    }
    for (const row of CH12_ALL_PYQ_ROWS) {
      violations.push(...checkProseVoiceText(`ch12.pyq.${row.id}.keyIdea`, row.keyIdea));
    }
    for (const w of CH12_SPRINT_WEEKS) {
      violations.push(...checkProseVoiceText(`ch12.sprint.w${w.week}.focus`, w.focus));
    }
    for (const d of CH12_SPRINT_DAYS) {
      violations.push(...checkProseVoiceText(`ch12.sprint.${d.days}.coreTheory`, d.coreTheory));
    }
    void CH12_ITEMS;
  }

  return violations;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const chArgIdx = process.argv.indexOf('--chapter');
  const chFilter = chArgIdx >= 0 ? Number(process.argv[chArgIdx + 1]) : undefined;
  const violations = await auditChapterVoice(Number.isFinite(chFilter) ? chFilter : undefined);
  const label = chFilter ? `Chapter ${chFilter}` : 'All Chapters (1-12)';
  if (violations.length === 0) {
    console.log(`PASS  ${label}: 0 prose-voice, KaTeX, or notation violations`);
  } else {
    console.log(`FAIL  ${label}: ${violations.length} violations`);
    for (const v of violations.slice(0, 60)) {
      console.log(`  [${v.rule}] ${v.location} :: ${v.sample}`);
    }
    if (violations.length > 60) {
      console.log(`  ... and ${violations.length - 60} more`);
    }
    process.exitCode = 1;
  }
}
