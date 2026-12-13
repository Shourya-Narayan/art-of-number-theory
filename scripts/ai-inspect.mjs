#!/usr/bin/env node
/**
 * Zero-guesswork AI repo lookup CLI.
 *
 * Usage:
 *   npm run ai:inspect -- --summary [--json]
 *   npm run ai:inspect -- --files [--json]
 *   npm run ai:inspect -- --live [--json]
 *   npm run ai:inspect -- --bridges [--json]
 *   npm run ai:inspect -- --chapter <1..12> [--json]
 *   npm run ai:inspect -- --graph <query> [--json]
 *   npm run ai:inspect -- --show <query> [--json]
 *   npm run ai:inspect -- [--text] [--full] [--json] <query>
 */
import fs from 'node:fs';
import path from 'node:path';
import { atlasSearch } from '../src/data/atlasSearch.ts';
import { CHAPTER_METAS, LIVE_PROOF_ITEMS } from '../src/data/catalogIndex.ts';
import { ALL_PROOF_ITEMS } from '../src/data/chapterSources.ts';
import { LEARNING_AIDS } from '../src/data/learningAids.ts';
import { loadRenderer } from '../src/data/loadProof.ts';
import { pyqMeta } from '../src/data/pyqMeta.ts';
import { buildProofGraph, getProofNeighborhood, getProofNodeKey } from '../src/engine/proofGraph.ts';

const ROOT = process.cwd();

function toPosix(relPath) {
  return relPath.split(path.sep).join('/');
}

function relPosix(absPath) {
  return toPosix(path.relative(ROOT, absPath));
}

function listFiles(dir, exts, { includeTests = true } = {}) {
  if (!fs.existsSync(dir)) return [];
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'node_modules' || entry.name === 'dist' || entry.name === 'dev-dist') continue;
      out.push(...listFiles(full, exts, { includeTests }));
    } else if (exts.some((ext) => entry.name.endsWith(ext))) {
      if (!includeTests && entry.name.endsWith('.test.ts')) continue;
      out.push(full);
    }
  }
  return out.sort();
}

function listTsFiles(dir, opts) {
  return listFiles(dir, ['.ts', '.tsx'], opts);
}

const fileTextCache = new Map();
function readCached(filePath) {
  let text = fileTextCache.get(filePath);
  if (text === undefined) {
    text = fs.readFileSync(filePath, 'utf8');
    fileTextCache.set(filePath, text);
  }
  return text;
}

function countLines(filePath) {
  return readCached(filePath).split('\n').length;
}

/**
 * Computes exact `{ startLine, endLine }` 1-based line range of the enclosing `{ ... }` object
 * containing `matchIdx`, accurately skipping JS strings, nested templates, and comments.
 */
function findEnclosingObjectLineRange(content, matchIdx) {
  const braceStack = [];
  const modes = ['code'];
  let i = 0;
  const n = content.length;
  let targetStartIdx = -1;

  while (i < n) {
    const mode = modes[modes.length - 1];
    const ch = content[i];
    const next = i + 1 < n ? content[i + 1] : '';

    if (mode === 'line_comment') {
      if (ch === '\n') modes.pop();
      i += 1;
      continue;
    }
    if (mode === 'block_comment') {
      if (ch === '*' && next === '/') {
        modes.pop();
        i += 2;
      } else {
        i += 1;
      }
      continue;
    }
    if (mode === 'single') {
      if (ch === '\\') {
        i += 2;
        continue;
      }
      if (ch === "'") modes.pop();
      i += 1;
      continue;
    }
    if (mode === 'double') {
      if (ch === '\\') {
        i += 2;
        continue;
      }
      if (ch === '"') modes.pop();
      i += 1;
      continue;
    }
    if (mode === 'template') {
      if (ch === '\\') {
        i += 2;
        continue;
      }
      if (ch === '`') {
        modes.pop();
        i += 1;
        continue;
      }
      if (ch === '$' && next === '{') {
        modes.push('template_expr');
        braceStack.push({ kind: 'template_expr', idx: i + 1 });
        i += 2;
        continue;
      }
      i += 1;
      continue;
    }

    // code or template_expr
    if (ch === '/' && next === '/') {
      modes.push('line_comment');
      i += 2;
      continue;
    }
    if (ch === '/' && next === '*') {
      modes.push('block_comment');
      i += 2;
      continue;
    }
    if (ch === "'") {
      modes.push('single');
      i += 1;
      continue;
    }
    if (ch === '"') {
      modes.push('double');
      i += 1;
      continue;
    }
    if (ch === '`') {
      modes.push('template');
      i += 1;
      continue;
    }
    if (ch === '{') {
      braceStack.push({ kind: 'brace', idx: i });
      if (targetStartIdx === -1 && i >= matchIdx) {
        targetStartIdx = i;
      }
      i += 1;
      continue;
    }
    if (ch === '}') {
      const top = braceStack.pop();
      if (top?.kind === 'template_expr') {
        if (mode === 'template_expr') modes.pop();
        i += 1;
        continue;
      }
      if (top && targetStartIdx !== -1 && top.idx === targetStartIdx) {
        const startLine = content.slice(0, top.idx).split('\n').length;
        const endLine = content.slice(0, i + 1).split('\n').length;
        return { startLine, endLine };
      }
      i += 1;
      continue;
    }

    if (targetStartIdx === -1 && i >= matchIdx) {
      const enclosingBrace = [...braceStack].reverse().find((b) => b.kind === 'brace');
      if (enclosingBrace) {
        targetStartIdx = enclosingBrace.idx;
      } else {
        break;
      }
    }
    i += 1;
  }

  const line = content.slice(0, matchIdx).split('\n').length;
  return { startLine: line, endLine: line };
}

function findExactLocation(files, pattern, { enterChildBrace = false } = {}) {
  for (const file of files) {
    const content = readCached(file);
    let idx = content.indexOf(pattern);
    if (idx === -1) continue;
    if (enterChildBrace) {
      const childOpen = content.indexOf('{', idx + pattern.length);
      if (childOpen !== -1) idx = childOpen + 1;
    }
    const { startLine, endLine } = findEnclosingObjectLineRange(content, idx);
    const rel = relPosix(file);
    return {
      file: rel,
      startLine,
      endLine,
      range: startLine === endLine ? `${rel}:${startLine}` : `${rel}:${startLine}-${endLine}`,
    };
  }
  return null;
}

function findDataLocation(item) {
  const chTag = `ch${String(item.chapter).padStart(2, '0')}`;
  if (item.kind === 'Bridge') {
    const bridgeFile = path.join(ROOT, 'src/data/bridges', `${chTag}.ts`);
    const candidates = fs.existsSync(bridgeFile)
      ? [bridgeFile]
      : [path.join(ROOT, 'src/data/bridges.ts')];
    return (
      findExactLocation(candidates, `id: '${item.id}'`) ??
      findExactLocation(candidates, `id: "${item.id}"`) ??
      { file: `src/data/bridges/${chTag}.ts`, startLine: 1, endLine: 1, range: `src/data/bridges/${chTag}.ts` }
    );
  }
  const dataDir = path.join(ROOT, 'src/data');
  const candidates = listTsFiles(dataDir, { includeTests: false }).filter((f) => {
    const rel = path.relative(dataDir, f);
    return !rel.includes(path.sep) && path.basename(f).startsWith(chTag);
  });
  return (
    findExactLocation(candidates, `id: '${item.id}'`) ??
    findExactLocation(candidates, `id: "${item.id}"`) ??
    { file: `src/data/${chTag}.ts`, startLine: 1, endLine: 1, range: `src/data/${chTag}.ts` }
  );
}

function findAidLocation(item) {
  const chTag = `ch${String(item.chapter).padStart(2, '0')}`;
  const aidFile = path.join(ROOT, 'src/data/aids', `${chTag}.ts`);
  if (!fs.existsSync(aidFile)) return null;
  const key = `${item.chapter}/${item.id}`;
  return (
    findExactLocation([aidFile], `'${key}'`, { enterChildBrace: true }) ??
    findExactLocation([aidFile], `"${key}"`, { enterChildBrace: true })
  );
}

function findLiveRendererLocation(liveModuleId) {
  if (!liveModuleId) return null;
  const proofFiles = listTsFiles(path.join(ROOT, 'src/proofs'), { includeTests: false });
  return (
    findExactLocation(proofFiles, `id: '${liveModuleId}'`) ??
    findExactLocation(proofFiles, `id: "${liveModuleId}"`)
  );
}

function getPointerHoverProofSet() {
  const canvasPath = path.join(ROOT, 'src/components/WhiteboardCanvas.tsx');
  if (!fs.existsSync(canvasPath)) return new Set();
  const content = readCached(canvasPath);
  const match = content.match(/const\s+POINTER_HOVER_PROOFS\s*=\s*new\s+Set\(\[([\s\S]*?)\]\)/);
  if (!match) return new Set();
  const ids = [];
  for (const m of match[1].matchAll(/['"]([^'"]+)['"]/g)) {
    ids.push(m[1]);
  }
  return new Set(ids);
}

function printFileMap(asJson) {
  const testFiles = [
    ...listTsFiles(path.join(ROOT, 'src')).filter((f) => f.endsWith('.test.ts')),
    ...listTsFiles(path.join(ROOT, 'server')).filter((f) => f.endsWith('.test.ts')),
    ...listTsFiles(path.join(ROOT, 'tests')),
    path.join(ROOT, 'firestore.rules.test.ts'),
  ].filter((f) => fs.existsSync(f));

  const groups = [
    [
      'App, Server & Config',
      [
        path.join(ROOT, 'src/App.tsx'),
        path.join(ROOT, 'src/main.tsx'),
        path.join(ROOT, 'src/index.css'),
        path.join(ROOT, 'server.ts'),
        path.join(ROOT, 'server/middleware.ts'),
        path.join(ROOT, 'vite.config.ts'),
        path.join(ROOT, 'firestore.rules'),
        path.join(ROOT, 'firebase-blueprint.json'),
        path.join(ROOT, 'eslint.config.js'),
        path.join(ROOT, 'tsconfig.json'),
        path.join(ROOT, 'package.json'),
      ],
    ],
    ['Styles', listFiles(path.join(ROOT, 'src/styles'), ['.css'])],
    ['Hooks', listTsFiles(path.join(ROOT, 'src/hooks'), { includeTests: false })],
    [
      'Context & Types',
      [
        ...listTsFiles(path.join(ROOT, 'src/context'), { includeTests: false }),
        ...listTsFiles(path.join(ROOT, 'src/types'), { includeTests: false }),
      ],
    ],
    ['Components', listTsFiles(path.join(ROOT, 'src/components'), { includeTests: false })],
    ['Engine', listTsFiles(path.join(ROOT, 'src/engine'), { includeTests: false })],
    [
      'Data Core',
      listTsFiles(path.join(ROOT, 'src/data'), { includeTests: false }).filter((f) => {
        const rel = path.relative(path.join(ROOT, 'src/data'), f);
        return !rel.includes(path.sep) && !/^ch\d{2}/.test(rel);
      }),
    ],
    [
      'Curriculum Data (Ch. 1-12)',
      listTsFiles(path.join(ROOT, 'src/data'), { includeTests: false }).filter((f) => {
        const rel = path.relative(path.join(ROOT, 'src/data'), f);
        return !rel.includes(path.sep) && /^ch\d{2}/.test(rel);
      }),
    ],
    [
      'Per-Chapter Bridges & Aids',
      [
        ...listTsFiles(path.join(ROOT, 'src/data/bridges'), { includeTests: false }),
        ...listTsFiles(path.join(ROOT, 'src/data/aids'), { includeTests: false }),
      ],
    ],
    ['Live Canvas Renderers', listTsFiles(path.join(ROOT, 'src/proofs'), { includeTests: false })],
    ['Firebase & Persistence', listTsFiles(path.join(ROOT, 'src/lib'), { includeTests: false })],
    [
      'Scripts & Tests',
      [
        ...listFiles(path.join(ROOT, 'scripts'), ['.mjs']),
        ...testFiles,
      ],
    ],
  ];

  const payload = groups.map(([label, files]) => ({
    group: label,
    files: files
      .filter((f) => fs.existsSync(f))
      .map((f) => ({ path: relPosix(f), lines: countLines(f) })),
  }));

  if (asJson) {
    console.log(JSON.stringify(payload, null, 2));
    return;
  }

  console.log('=== The Art of Number Theory: Complete Module Map (with line counts) ===\n');
  for (const { group, files } of payload) {
    console.log(`${group}:`);
    for (const file of files) {
      console.log(`  ${String(file.lines).padStart(4, ' ')} lines  ${file.path}`);
    }
    console.log('');
  }
}

function printSummary(asJson) {
  const bridges = ALL_PROOF_ITEMS.filter((it) => it.kind === 'Bridge').length;
  const pyqs = ALL_PROOF_ITEMS.filter((it) => it.isPyq).length;
  const hoverSet = getPointerHoverProofSet();

  const chapters = CHAPTER_METAS.map((ch) => {
    const items = ALL_PROOF_ITEMS.filter((it) => it.chapter === ch.number);
    return {
      chapter: ch.number,
      title: ch.title,
      shortTitle: ch.shortTitle,
      items: items.length,
      live: items.filter((it) => it.mode === 'live').length,
      bridges: items.filter((it) => it.kind === 'Bridge').length,
      pyqs: items.filter((it) => it.isPyq).length,
    };
  });

  const liveProofs = LIVE_PROOF_ITEMS.map((item) => {
    const renderer = findLiveRendererLocation(item.liveModuleId);
    const data = findDataLocation(item);
    return {
      key: `ch${item.chapter}/${item.id}`,
      liveModuleId: item.liveModuleId,
      data: data?.range ?? 'MISSING',
      renderer: renderer?.range ?? 'MISSING',
      pointerHover: hoverSet.has(item.liveModuleId),
    };
  });

  if (asJson) {
    console.log(
      JSON.stringify(
        {
          totals: {
            chapters: CHAPTER_METAS.length,
            items: ALL_PROOF_ITEMS.length,
            live: LIVE_PROOF_ITEMS.length,
            bridges,
            pyqs,
            ch12PyqRows: pyqMeta.length,
          },
          chapters,
          liveProofs,
        },
        null,
        2
      )
    );
    return;
  }

  console.log('=== The Art of Number Theory: AI Repo Summary ===');
  console.log(
    `Totals: ${CHAPTER_METAS.length} chapters | ${ALL_PROOF_ITEMS.length} items | ${LIVE_PROOF_ITEMS.length} LIVE canvas proofs | ${bridges} Bridges | ${pyqs} tagged PYQs (${pyqMeta.length} Ch.12 PYQ rows)`
  );
  console.log('');
  console.log('Chapters:');
  for (const ch of chapters) {
    console.log(
      `  Ch.${String(ch.chapter).padStart(2, ' ')} (${String(ch.items).padStart(2, ' ')} items, ${ch.live} LIVE, ${ch.bridges} Bridge): ${ch.title}`
    );
  }
  console.log('');
  console.log('Live Visual Proofs (id -> renderer & data):');
  for (const lp of liveProofs) {
    const hoverTag = lp.pointerHover ? ' [pointerHover]' : '';
    console.log(`  #${lp.key} (${lp.liveModuleId}) -> ${lp.renderer} | ${lp.data}${hoverTag}`);
  }
  console.log('');
  console.log('Commands:');
  console.log('  npm run ai:inspect -- --files             Complete module & line-count map');
  console.log('  npm run ai:inspect -- --live              All 28 live modules, sliders & hover flags');
  console.log('  npm run ai:inspect -- --bridges           All 20 Foundation Bridges & learning aids');
  console.log('  npm run ai:inspect -- --chapter <1..12>   Every item in a chapter with line ranges');
  console.log('  npm run ai:inspect -- --show <query>      Full item dump (statement, steps, aids)');
  console.log('  npm run ai:inspect -- --graph <query>     Dependency graph neighborhood & PYQ reach');
  console.log('  npm run ai:inspect -- <query>             Locate exact data, aid, renderer & refs');
  console.log('  Add --json to any command for structured machine-readable JSON output.');
}

async function printLive(asJson) {
  const hoverSet = getPointerHoverProofSet();
  const rows = await Promise.all(
    LIVE_PROOF_ITEMS.map(async (item) => {
      const mod = await loadRenderer(item);
      const data = findDataLocation(item);
      const renderer = findLiveRendererLocation(item.liveModuleId);
      return {
        key: `ch${item.chapter}/${item.id}`,
        badge: item.badge,
        liveModuleId: item.liveModuleId,
        moduleTitle: mod?.title ?? '',
        titleLen: mod?.title.length ?? 0,
        steps: mod?.steps.length ?? 0,
        slider: mod?.slider
          ? {
              label: mod.slider.label,
              min: mod.slider.min,
              max: mod.slider.max,
              step: mod.slider.step,
              defaultValue: mod.slider.defaultValue,
            }
          : null,
        extraKeys: mod?.defaultExtra ? Object.keys(mod.defaultExtra) : [],
        pointerHover: hoverSet.has(item.liveModuleId),
        data: data?.range ?? 'MISSING',
        renderer: renderer?.range ?? 'MISSING',
      };
    })
  );

  if (asJson) {
    console.log(JSON.stringify(rows, null, 2));
    return;
  }

  console.log(`=== Live Canvas Proofs (${rows.length}) ===\n`);
  for (const row of rows) {
    const sliderStr = row.slider
      ? `${row.slider.label} [${row.slider.min}..${row.slider.max}, step=${row.slider.step}, def=${row.slider.defaultValue}]`
      : 'none';
    const extraStr = row.extraKeys.length > 0 ? ` | extra=[${row.extraKeys.join(', ')}]` : '';
    const hoverStr = row.pointerHover ? ' | pointerHover=true' : '';
    const titleWarn = row.titleLen > 38 ? ' [WARNING >38 chars]' : '';
    console.log(`#${row.key} (${row.liveModuleId}): "${row.moduleTitle}" (${row.titleLen}/38 chars)${titleWarn}`);
    console.log(`  steps=${row.steps} | slider=${sliderStr}${extraStr}${hoverStr}`);
    console.log(`  data:     ${row.data}`);
    console.log(`  renderer: ${row.renderer}`);
    console.log('');
  }
}

function printBridges(asJson) {
  const bridges = ALL_PROOF_ITEMS.filter((it) => it.kind === 'Bridge').map((item) => {
    const data = findDataLocation(item);
    const aid = findAidLocation(item);
    const aidEntry = LEARNING_AIDS[`${item.chapter}/${item.id}`];
    return {
      key: `ch${item.chapter}/${item.id}`,
      badge: item.badge,
      title: item.title,
      steps: item.steps.length,
      hasWhyItWorks: Boolean(item.whyItWorks || aidEntry?.whyItWorks),
      hasToyExample: Boolean(item.toyExample || aidEntry?.toyExample),
      hasQuickCheck: Boolean(item.quickCheck || aidEntry?.quickCheck),
      data: data?.range ?? 'MISSING',
      aid: aid?.range ?? 'MISSING',
    };
  });

  if (asJson) {
    console.log(JSON.stringify(bridges, null, 2));
    return;
  }

  console.log(`=== Foundation Bridges (${bridges.length}) ===\n`);
  for (const b of bridges) {
    console.log(`#${b.key} (${b.badge}): ${b.title}`);
    console.log(
      `  steps=${b.steps} | why=${b.hasWhyItWorks} | toy=${b.hasToyExample} | check=${b.hasQuickCheck}`
    );
    console.log(`  data: ${b.data}`);
    console.log(`  aid:  ${b.aid}`);
    console.log('');
  }
}

function printChapter(chapterNum, asJson) {
  const meta = CHAPTER_METAS.find((c) => c.number === chapterNum);
  if (!meta) {
    console.error(`Unknown chapter ${chapterNum}. Expected 1..12.`);
    process.exit(1);
  }
  const items = ALL_PROOF_ITEMS.filter((it) => it.chapter === chapterNum).map((item) => {
    const data = findDataLocation(item);
    const aid = findAidLocation(item);
    return {
      key: `ch${item.chapter}/${item.id}`,
      id: item.id,
      badge: item.badge,
      kind: item.kind,
      stage: item.stage,
      mode: item.mode,
      liveModuleId: item.liveModuleId ?? null,
      isPyq: Boolean(item.isPyq),
      steps: item.steps.length,
      altSolutions: item.altSolutions?.length ?? 0,
      hasAid: Boolean(aid),
      data: data?.range ?? 'MISSING',
      aid: aid?.range ?? null,
      title: item.title,
    };
  });

  if (asJson) {
    console.log(JSON.stringify({ chapter: meta, items }, null, 2));
    return;
  }

  console.log(`=== Chapter ${meta.number}: ${meta.title} (${items.length} items) ===\n`);
  for (const it of items) {
    const tags = [
      it.kind,
      it.mode === 'live' ? `LIVE:${it.liveModuleId}` : 'alg',
      `${it.steps}s`,
      it.altSolutions ? `+${it.altSolutions}alt` : null,
      it.isPyq ? 'PYQ' : null,
      it.hasAid ? 'aid' : null,
    ]
      .filter(Boolean)
      .join(' | ');
    console.log(`  #${it.key.padEnd(18, ' ')} [${tags}] ${it.title}`);
    console.log(`    data: ${it.data}${it.aid ? ` | aid: ${it.aid}` : ''}`);
  }
}

function resolveMatches(rawQuery, { forceText = false } = {}) {
  const q = rawQuery.toLowerCase();
  const chSlash = q.match(/^#?ch(\d+)\/(.+)$/);
  if (chSlash && !forceText) {
    const chNum = Number(chSlash[1]);
    const idQ = chSlash[2];
    const exact = ALL_PROOF_ITEMS.filter(
      (it) =>
        it.chapter === chNum &&
        (it.id.toLowerCase() === idQ || it.liveModuleId?.toLowerCase() === idQ)
    );
    if (exact.length > 0) return { matches: exact, matchMode: 'exact' };
    const partial = ALL_PROOF_ITEMS.filter(
      (it) =>
        it.chapter === chNum &&
        (it.id.toLowerCase().includes(idQ) || it.liveModuleId?.toLowerCase().includes(idQ))
    );
    if (partial.length > 0) return { matches: partial, matchMode: 'chapter-partial' };
  }

  if (!forceText) {
    const exactId = ALL_PROOF_ITEMS.filter(
      (it) => it.id.toLowerCase() === q || it.liveModuleId?.toLowerCase() === q
    );
    if (exactId.length > 0) return { matches: exactId, matchMode: 'id' };

    const metaMatches = ALL_PROOF_ITEMS.filter((it) => {
      const hay = [
        `ch${it.chapter}/${it.id}`,
        it.id,
        it.liveModuleId ?? '',
        it.badge,
        it.title,
        it.source ?? '',
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
    if (metaMatches.length > 0) return { matches: metaMatches, matchMode: 'metadata' };
  }

  const tokens = q.split(/\s+/).filter(Boolean);
  const textMatches = ALL_PROOF_ITEMS.filter((it) => {
    const key = `${it.chapter}/${it.id}`;
    const corpus = `${it.title} ${it.statement} ${it.keyIdea} ${it.takeaway} ${atlasSearch[key] ?? ''}`.toLowerCase();
    return tokens.every((tok) => corpus.includes(tok));
  });
  return { matches: textMatches, matchMode: 'full-text' };
}

function buildItemPayload(item, graph, { full = false } = {}) {
  const key = `ch${item.chapter}/${item.id}`;
  const nodeKey = getProofNodeKey(item);
  const data = findDataLocation(item);
  const aidLoc = findAidLocation(item);
  const liveLoc = findLiveRendererLocation(item.liveModuleId);
  const aidEntry = LEARNING_AIDS[`${item.chapter}/${item.id}`];
  const refs = (graph.dependsOnByKey.get(nodeKey) ?? []).map((n) => `ch${n.item.chapter}/${n.item.id}`);
  const usedBy = (graph.usedByByKey.get(nodeKey) ?? []).map((n) => `ch${n.item.chapter}/${n.item.id}`);

  const base = {
    key,
    chapter: item.chapter,
    id: item.id,
    badge: item.badge,
    title: item.title,
    kind: item.kind,
    stage: item.stage,
    mode: item.mode,
    liveModuleId: item.liveModuleId ?? null,
    source: item.source ?? null,
    isPyq: Boolean(item.isPyq),
    stepsCount: item.steps.length,
    altSolutionsCount: item.altSolutions?.length ?? 0,
    locations: {
      data: data?.range ?? null,
      aid: aidLoc?.range ?? null,
      renderer: liveLoc?.range ?? null,
    },
    refs,
    usedBy,
  };

  if (!full) return base;

  return {
    ...base,
    statement: item.statement,
    keyIdea: item.keyIdea,
    whyItWorks: item.whyItWorks ?? aidEntry?.whyItWorks ?? null,
    takeaway: item.takeaway,
    pitfall: item.pitfall ?? null,
    steps: item.steps.map((s, idx) => ({
      index: idx + 1,
      label: s.label,
      noteChars: s.note.trim().length,
      mathCount: s.math?.length ?? 0,
      chipsCount: s.chips?.length ?? 0,
      isKeyManipulation: Boolean(s.isKeyManipulation),
      note: s.note,
      math: s.math ?? [],
    })),
    altSolutions: (item.altSolutions ?? []).map((alt) => ({
      title: alt.title,
      summary: alt.summary ?? null,
      stepsCount: alt.steps.length,
    })),
    toyExample: item.toyExample ?? aidEntry?.toyExample ?? null,
    quickCheck: item.quickCheck ?? aidEntry?.quickCheck ?? null,
  };
}

function printGraph(rawQuery, asJson) {
  const { matches } = resolveMatches(rawQuery);
  if (matches.length === 0) {
    console.error(`No proof item matched "${rawQuery}". Try "npm run ai:inspect -- --summary".`);
    process.exit(1);
  }
  const item = matches[0];
  const hood = getProofNeighborhood(item);
  if (!hood) {
    console.error(`No graph node for #ch${item.chapter}/${item.id}.`);
    process.exit(1);
  }

  const payload = {
    center: {
      key: `ch${hood.center.item.chapter}/${hood.center.item.id}`,
      badge: hood.center.item.badge,
      title: hood.center.item.title,
      pyqLabels: hood.center.pyqLabels,
      pyqTopic: hood.center.pyqTopic ?? null,
    },
    dependsOn: hood.dependsOn.map((n) => ({
      key: `ch${n.item.chapter}/${n.item.id}`,
      badge: n.item.badge,
      title: n.item.title,
    })),
    usedBy: hood.usedBy.map((n) => ({
      key: `ch${n.item.chapter}/${n.item.id}`,
      badge: n.item.badge,
      kind: n.item.kind,
      isPyq: n.isPyq,
      title: n.item.title,
      pyqLabels: n.pyqLabels,
    })),
    indirectPyqs: hood.indirectPyqs.map((link) => ({
      key: `ch${link.node.item.chapter}/${link.node.item.id}`,
      via: `ch${link.via.item.chapter}/${link.via.item.id}`,
      title: link.node.item.title,
      pyqLabels: link.node.pyqLabels,
    })),
    counts: {
      directPyqs: hood.directPyqCount,
      theoryUsedBy: hood.theoryUsedByCount,
      totalPyqs: hood.totalPyqCount,
    },
  };

  if (asJson) {
    console.log(JSON.stringify(payload, null, 2));
    return;
  }

  console.log(`=== Dependency Graph for #${payload.center.key} (${payload.center.badge}: ${payload.center.title}) ===`);
  if (payload.center.pyqLabels.length > 0) {
    console.log(`  PYQ tags: ${payload.center.pyqLabels.join(', ')}`);
  }
  console.log(`\nDepends On (${payload.dependsOn.length}):`);
  for (const d of payload.dependsOn) {
    console.log(`  <- #${d.key} (${d.badge}): ${d.title}`);
  }
  console.log(`\nUsed By (${payload.usedBy.length}; ${payload.counts.theoryUsedBy} theory/ex, ${payload.counts.directPyqs} direct PYQs):`);
  for (const u of payload.usedBy) {
    const pyq = u.pyqLabels.length > 0 ? ` [${u.pyqLabels.join(', ')}]` : u.isPyq ? ' [PYQ]' : '';
    console.log(`  -> #${u.key} (${u.badge}, ${u.kind})${pyq}: ${u.title}`);
  }
  if (payload.indirectPyqs.length > 0) {
    console.log(`\nIndirect 2-Hop PYQs (${payload.indirectPyqs.length}):`);
    for (const ind of payload.indirectPyqs.slice(0, 15)) {
      console.log(`  ~> #${ind.key} (via #${ind.via}) [${ind.pyqLabels.join(', ')}]: ${ind.title}`);
    }
    if (payload.indirectPyqs.length > 15) {
      console.log(`  ... (+${payload.indirectPyqs.length - 15} more)`);
    }
  }
}

function printHelp() {
  console.log(`Zero-guesswork AI repo lookup CLI

Usage:
  npm run ai:inspect -- --summary [--json]       Totals, chapter summary & 28 live proofs
  npm run ai:inspect -- --files [--json]         Complete repo module map with line counts
  npm run ai:inspect -- --live [--json]          Live canvas proofs, sliders & hover flags
  npm run ai:inspect -- --bridges [--json]       All 20 Foundation Bridges & learning aids
  npm run ai:inspect -- --chapter <N> [--json]   Every item in Chapter N with line ranges
  npm run ai:inspect -- --graph <query> [--json] Dependency neighborhood & PYQ reach
  npm run ai:inspect -- --show <query> [--json]  Full item breakdown (statement, steps, aids)
  npm run ai:inspect -- <query> [--full] [--text] [--json]`);
}

async function main() {
  const rawArgs = process.argv.slice(2).filter((a) => a !== '--');
  const flags = new Set();
  const positional = [];
  let chapterArg = null;
  let graphArg = null;
  let showArg = null;

  for (let i = 0; i < rawArgs.length; i++) {
    const arg = rawArgs[i];
    if (arg === '--json') {
      flags.add('json');
    } else if (arg === '--full') {
      flags.add('full');
    } else if (arg === '--text') {
      flags.add('text');
    } else if (arg === '--summary' || arg === '-s') {
      flags.add('summary');
    } else if (arg === '--files' || arg === '-f') {
      flags.add('files');
    } else if (arg === '--live') {
      flags.add('live');
    } else if (arg === '--bridges') {
      flags.add('bridges');
    } else if (arg === '--help' || arg === '-h') {
      flags.add('help');
    } else if (arg === '--chapter' || arg === '-c') {
      chapterArg = rawArgs[i + 1] ?? '';
      i += 1;
    } else if (arg === '--graph' || arg === '-g') {
      graphArg = rawArgs[i + 1] ?? '';
      i += 1;
    } else if (arg === '--show') {
      showArg = rawArgs[i + 1] ?? '';
      flags.add('full');
      i += 1;
    } else {
      positional.push(arg);
    }
  }

  const asJson = flags.has('json');

  if (flags.has('help')) {
    printHelp();
    return;
  }
  if (flags.has('files')) {
    printFileMap(asJson);
    return;
  }
  if (flags.has('live')) {
    await printLive(asJson);
    return;
  }
  if (flags.has('bridges')) {
    printBridges(asJson);
    return;
  }
  if (chapterArg !== null) {
    printChapter(Number(chapterArg), asJson);
    return;
  }
  if (graphArg !== null) {
    printGraph(graphArg || positional.join(' '), asJson);
    return;
  }
  if ((rawArgs.length === 0 || flags.has('summary')) && !showArg && positional.length === 0) {
    printSummary(asJson);
    return;
  }

  const rawQuery = (showArg ?? positional.join(' ')).trim();
  if (!rawQuery) {
    printSummary(asJson);
    return;
  }

  const { matches, matchMode } = resolveMatches(rawQuery, { forceText: flags.has('text') });
  if (matches.length === 0) {
    console.error(`No proof item matched "${rawQuery}". Try "npm run ai:inspect -- --summary".`);
    process.exit(1);
  }

  const graph = buildProofGraph(ALL_PROOF_ITEMS, pyqMeta);
  const full = flags.has('full');
  const limit = full ? 5 : 12;
  const shown = matches.slice(0, limit);
  const payloads = shown.map((item) => buildItemPayload(item, graph, { full }));

  if (asJson) {
    console.log(
      JSON.stringify(
        {
          query: rawQuery,
          matchMode,
          totalMatches: matches.length,
          shown: payloads,
        },
        null,
        2
      )
    );
    return;
  }

  console.log(
    `Matched ${matches.length} item(s) for "${rawQuery}" via ${matchMode} (showing ${shown.length}):\n`
  );

  for (const p of payloads) {
    console.log(`[#${p.key}] ${p.badge}: ${p.title}`);
    console.log(
      `  kind=${p.kind} | mode=${p.mode} | steps=${p.stepsCount}${p.altSolutionsCount ? ` (+${p.altSolutionsCount} alt)` : ''}${p.source ? ` | source=${p.source}` : ''}`
    );
    console.log(`  data:     ${p.locations.data}`);
    if (p.locations.aid) console.log(`  aid:      ${p.locations.aid}`);
    if (p.locations.renderer) {
      console.log(`  renderer: ${p.locations.renderer} (liveModuleId: ${p.liveModuleId})`);
    }
    if (p.refs.length > 0) console.log(`  refs:     ${p.refs.join(', ')}`);
    if (p.usedBy.length > 0) {
      const extra = p.usedBy.length > 8 ? ` (+${p.usedBy.length - 8} more)` : '';
      console.log(`  usedBy:   ${p.usedBy.slice(0, 8).join(', ')}${extra}`);
    }

    if (full) {
      console.log(`  statement: ${p.statement}`);
      console.log(`  keyIdea:   ${p.keyIdea}`);
      if (p.whyItWorks) console.log(`  why:       ${p.whyItWorks}`);
      console.log('  steps:');
      for (const st of p.steps) {
        const keyFlag = st.isKeyManipulation ? ' [KEY]' : '';
        console.log(
          `    ${st.index}. ${st.label}${keyFlag} (note=${st.noteChars} chars, math=${st.mathCount}, chips=${st.chipsCount})`
        );
        console.log(`       ${st.note}`);
      }
      if (p.altSolutions.length > 0) {
        console.log(`  altSolutions: ${p.altSolutions.map((a) => `${a.title} (${a.stepsCount} steps)`).join(' | ')}`);
      }
      console.log(`  takeaway:  ${p.takeaway}`);
      if (p.pitfall) console.log(`  pitfall:   ${p.pitfall}`);
      if (p.toyExample) console.log(`  toy:       ${p.toyExample.title}`);
      if (p.quickCheck) console.log(`  check:     ${p.quickCheck.question}`);
    }
    console.log('');
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
