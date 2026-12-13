#!/usr/bin/env node
/**
 * Zero-guesswork AI repo lookup CLI.
 *
 * Usage:
 *   npm run ai:inspect -- --summary
 *   npm run ai:inspect -- --files
 *   npm run ai:inspect -- <query>      (e.g. carrom, thm-9.15, ch1/l2.4, vieta, bridge-1)
 */
import fs from 'node:fs';
import path from 'node:path';
import { CHAPTER_METAS, LIVE_PROOF_ITEMS } from '../src/data/catalogIndex.ts';
import { ALL_PROOF_ITEMS } from '../src/data/chapterSources.ts';
import { pyqMeta } from '../src/data/pyqMeta.ts';
import { buildProofGraph, getProofNodeKey } from '../src/engine/proofGraph.ts';

const ROOT = process.cwd();

function listFiles(dir, exts) {
  if (!fs.existsSync(dir)) return [];
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...listFiles(full, exts));
    } else if (exts.some((ext) => entry.name.endsWith(ext))) {
      out.push(full);
    }
  }
  return out.sort();
}

function listTsFiles(dir) {
  return listFiles(dir, ['.ts', '.tsx']);
}

function countLines(filePath) {
  return fs.readFileSync(filePath, 'utf8').split('\n').length;
}

function findExactLine(files, pattern) {
  for (const file of files) {
    const content = fs.readFileSync(file, 'utf8');
    const idx = content.indexOf(pattern);
    if (idx === -1) continue;
    const line = content.slice(0, idx).split('\n').length;
    return `${path.relative(ROOT, file)}:${line}`;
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
      findExactLine(candidates, `id: '${item.id}'`) ??
      findExactLine(candidates, `id: "${item.id}"`) ??
      `src/data/bridges/${chTag}.ts`
    );
  }
  const dataDir = path.join(ROOT, 'src/data');
  const candidates = listTsFiles(dataDir).filter((f) => {
    const rel = path.relative(dataDir, f);
    return !rel.includes(path.sep) && path.basename(f).startsWith(chTag);
  });
  return (
    findExactLine(candidates, `id: '${item.id}'`) ??
    findExactLine(candidates, `id: "${item.id}"`) ??
    `src/data/${chTag}.ts`
  );
}

function findAidLocation(item) {
  const chTag = `ch${String(item.chapter).padStart(2, '0')}`;
  const aidFile = path.join(ROOT, 'src/data/aids', `${chTag}.ts`);
  if (!fs.existsSync(aidFile)) return null;
  const key = `${item.chapter}/${item.id}`;
  return (
    findExactLine([aidFile], `'${key}'`) ??
    findExactLine([aidFile], `"${key}"`)
  );
}

function findLiveRendererLocation(liveModuleId) {
  if (!liveModuleId) return null;
  const proofFiles = listTsFiles(path.join(ROOT, 'src/proofs'));
  return (
    findExactLine(proofFiles, `id: '${liveModuleId}'`) ??
    findExactLine(proofFiles, `id: "${liveModuleId}"`)
  );
}

function printFileMap() {
  console.log('=== The Art of Number Theory: Module Map (with line counts) ===\n');
  const groups = [
    ['App & Styles', [path.join(ROOT, 'src/App.tsx'), path.join(ROOT, 'src/main.tsx'), path.join(ROOT, 'src/index.css'), ...listFiles(path.join(ROOT, 'src/styles'), ['.css'])]],
    ['Hooks', listTsFiles(path.join(ROOT, 'src/hooks'))],
    ['Components', listTsFiles(path.join(ROOT, 'src/components'))],
    ['Engine', listTsFiles(path.join(ROOT, 'src/engine')).filter((f) => !f.endsWith('.test.ts'))],
    ['Data Core', listTsFiles(path.join(ROOT, 'src/data')).filter((f) => {
      const rel = path.relative(path.join(ROOT, 'src/data'), f);
      return !rel.includes(path.sep) && !/^ch\d{2}/.test(rel) && !rel.endsWith('.test.ts');
    })],
    ['Per-Chapter Bridges & Aids', [
      ...listTsFiles(path.join(ROOT, 'src/data/bridges')),
      ...listTsFiles(path.join(ROOT, 'src/data/aids')),
    ]],
  ];

  for (const [label, files] of groups) {
    console.log(`${label}:`);
    for (const file of files) {
      if (!fs.existsSync(file)) continue;
      console.log(`  ${String(countLines(file)).padStart(4, ' ')} lines  ${path.relative(ROOT, file)}`);
    }
    console.log('');
  }
}

function printSummary() {
  const bridges = ALL_PROOF_ITEMS.filter((it) => it.kind === 'Bridge').length;
  const pyqs = ALL_PROOF_ITEMS.filter((it) => it.isPyq).length;

  console.log('=== The Art of Number Theory: AI Repo Summary ===');
  console.log(
    `Totals: ${CHAPTER_METAS.length} chapters | ${ALL_PROOF_ITEMS.length} items | ${LIVE_PROOF_ITEMS.length} LIVE canvas proofs | ${bridges} Bridges | ${pyqs} PYQs`
  );
  console.log('');
  console.log('Chapters:');
  for (const ch of CHAPTER_METAS) {
    const items = ALL_PROOF_ITEMS.filter((it) => it.chapter === ch.number);
    const live = items.filter((it) => it.mode === 'live').length;
    console.log(
      `  Ch.${String(ch.number).padStart(2, ' ')} (${String(items.length).padStart(2, ' ')} items, ${live} LIVE): ${ch.title}`
    );
  }
  console.log('');
  console.log('Live Visual Proofs (id -> renderer file):');
  for (const item of LIVE_PROOF_ITEMS) {
    const loc = findLiveRendererLocation(item.liveModuleId) ?? 'MISSING';
    console.log(`  #ch${item.chapter}/${item.id} (${item.liveModuleId}) -> ${loc}`);
  }
  console.log('');
  console.log('Commands:');
  console.log('  npm run ai:inspect -- --files   Compact architecture map of hooks, UI, styles, engine & data');
  console.log('  npm run ai:inspect -- <query>   Locate any item, data line, learning aid, renderer & graph links');
  console.log('  npm run test:fast               Fast unit tests (<500ms, skips 12-ch KaTeX sweep)');
  console.log('  npm run check                   Full strict tsc + prose hygiene + all unit tests');
  console.log('  npm run build                   Production Vite + PWA bundle');
}

function main() {
  const args = process.argv.slice(2).filter((a) => a !== '--');
  if (args.length === 0 || args.includes('--summary') || args.includes('-s')) {
    printSummary();
    return;
  }
  if (args.includes('--files') || args.includes('-f')) {
    printFileMap();
    return;
  }

  const rawQuery = args.join(' ').trim();
  const q = rawQuery.toLowerCase();

  // Support exact "chN/id" lookup first
  const chSlash = q.match(/^#?ch(\d+)\/(.+)$/);
  let matches = [];
  if (chSlash) {
    const chNum = Number(chSlash[1]);
    const idQ = chSlash[2];
    matches = ALL_PROOF_ITEMS.filter(
      (it) =>
        it.chapter === chNum &&
        (it.id.toLowerCase() === idQ ||
          it.liveModuleId?.toLowerCase() === idQ ||
          it.id.toLowerCase().includes(idQ))
    );
  }

  if (matches.length === 0) {
    matches = ALL_PROOF_ITEMS.filter((it) => {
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
  }

  if (matches.length === 0) {
    console.error(`No proof item matched "${rawQuery}". Try "npm run ai:inspect -- --summary".`);
    process.exit(1);
  }

  const graph = buildProofGraph(ALL_PROOF_ITEMS, pyqMeta);
  const shown = matches.slice(0, 12);
  console.log(`Matched ${matches.length} item(s) for "${rawQuery}" (showing ${shown.length}):\n`);

  for (const item of shown) {
    const key = `ch${item.chapter}/${item.id}`;
    const nodeKey = getProofNodeKey(item);
    const dataLoc = findDataLocation(item);
    const aidLoc = findAidLocation(item);
    const liveLoc = findLiveRendererLocation(item.liveModuleId);
    const refs = (graph.dependsOnByKey.get(nodeKey) ?? []).map((n) => `ch${n.item.chapter}/${n.item.id}`);
    const usedBy = (graph.usedByByKey.get(nodeKey) ?? []).map((n) => `ch${n.item.chapter}/${n.item.id}`);

    console.log(`[#${key}] ${item.badge}: ${item.title}`);
    console.log(
      `  kind=${item.kind} | mode=${item.mode} | steps=${item.steps.length}${item.altSolutions?.length ? ` (+${item.altSolutions.length} alt)` : ''}${item.source ? ` | source=${item.source}` : ''}`
    );
    console.log(`  data:     ${dataLoc}`);
    if (aidLoc) {
      console.log(`  aid:      ${aidLoc}`);
    }
    if (liveLoc) {
      console.log(`  renderer: ${liveLoc} (liveModuleId: ${item.liveModuleId})`);
    }
    if (refs.length > 0) console.log(`  refs:     ${refs.join(', ')}`);
    if (usedBy.length > 0) {
      const extra = usedBy.length > 8 ? ` (+${usedBy.length - 8} more)` : '';
      console.log(`  usedBy:   ${usedBy.slice(0, 8).join(', ')}${extra}`);
    }
    console.log('');
  }
}

main();
