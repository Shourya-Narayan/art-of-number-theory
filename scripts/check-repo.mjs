#!/usr/bin/env node
/**
 * Single-command verification gate for contributors and AI agents (`npm run check`):
 *   1. Strict TypeScript check (`tsc --noEmit --noUnusedLocals --noUnusedParameters`)
 *   2. Repo-wide prose & source hygiene check (zero em-dashes, zero banned buzzwords)
 *   3. Full unit test suite (`npm test`)
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const BANNED_BUZZWORDS =
  /\b(effortlessly|effortless|superpower|superpowers|crush|crushes|crushed|devastating|seamless|seamlessly)\b/i;

function walk(dir, exts) {
  const files = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'node_modules' || entry.name === 'dist' || entry.name === 'dev-dist') continue;
      files.push(...walk(full, exts));
    } else if (exts.some((ext) => entry.name.endsWith(ext))) {
      files.push(full);
    }
  }
  return files;
}

function runHygieneCheck() {
  const targets = [
    ...walk(path.join(ROOT, 'src'), ['.ts', '.tsx', '.css']),
    path.join(ROOT, 'index.html'),
    path.join(ROOT, 'README.md'),
    path.join(ROOT, 'ARCHITECTURE.md'),
    path.join(ROOT, 'AGENTS.md'),
  ].filter((f) => fs.existsSync(f));

  const violations = [];
  for (const file of targets) {
    const rel = path.relative(ROOT, file);
    const lines = fs.readFileSync(file, 'utf8').split('\n');
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      // Allow test regex/assertion lines that explicitly test for em-dash / buzzword prohibition
      if (rel.endsWith('.test.ts') && (line.includes('em-dash') || line.includes('buzzRe'))) {
        continue;
      }
      if (rel === 'AGENTS.md' && line.includes('banned')) {
        continue;
      }
      if (line.includes('\u2014')) {
        violations.push(`${rel}:${i + 1} contains em-dash`);
      }
      if (BANNED_BUZZWORDS.test(line)) {
        violations.push(`${rel}:${i + 1} contains banned buzzword (${line.match(BANNED_BUZZWORDS)?.[0]})`);
      }
    }
  }

  if (violations.length > 0) {
    console.error('Hygiene check failed:');
    for (const v of violations.slice(0, 30)) console.error(`  - ${v}`);
    process.exit(1);
  }
  console.log(`[check] Hygiene OK (${targets.length} files scanned: zero em-dashes, zero buzzwords)`);
}

function runStep(label, cmd, args) {
  const start = Date.now();
  try {
    execFileSync(cmd, args, { cwd: ROOT, stdio: 'inherit' });
  } catch {
    console.error(`[check] FAILED at step: ${label}`);
    process.exit(1);
  }
  console.log(`[check] ${label} OK (${((Date.now() - start) / 1000).toFixed(2)}s)`);
}

runStep('Strict TypeScript', process.execPath, [
  path.join(ROOT, 'node_modules', 'typescript', 'bin', 'tsc'),
  '--noEmit',
  '--noUnusedLocals',
  '--noUnusedParameters',
]);
runHygieneCheck();
const [testRunner, ...testArgs] = JSON.parse(
  fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8')
).scripts.test.split(/\s+/);
if (testRunner !== 'tsx') throw new Error(`Unsupported test runner: ${testRunner}`);
runStep('Unit & Syllabus Tests', process.execPath, [
  path.join(ROOT, 'node_modules', 'tsx', 'dist', 'cli.mjs'),
  ...testArgs,
]);
console.log('[check] All gates passed.');
