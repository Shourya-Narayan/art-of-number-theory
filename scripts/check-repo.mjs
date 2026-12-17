#!/usr/bin/env node
/**
 * Single-command verification gate for contributors and AI agents (`npm run check`):
 *   1. Strict TypeScript check (`tsc --noEmit --noUnusedLocals --noUnusedParameters`)
 *   2. Repo-wide prose & source hygiene check (zero em-dashes, zero banned buzzwords)
 *   3. Security rules lint (`eslint .` covering `firestore.rules`)
 *   4. Documentation, `.env.example`, and `usesPointerHover` declaration check
 *   5. Non-AI mathematical prose-voice linter (`scripts/proseVoiceCheck.ts`)
 *   6. Full unit & syllabus test suite (`npm test`)
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const BANNED_BUZZWORDS =
  /\b(effortlessly|effortless|superpower|superpowers|crush|crushes|crushed|devastating|seamless|seamlessly)\b/i;

function walk(dir, exts) {
  if (!fs.existsSync(dir)) return [];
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
    ...walk(path.join(ROOT, 'server'), ['.ts']),
    ...walk(path.join(ROOT, 'scripts'), ['.mjs']),
    path.join(ROOT, 'server.ts'),
    path.join(ROOT, 'index.html'),
    path.join(ROOT, 'README.md'),
    path.join(ROOT, 'ARCHITECTURE.md'),
    path.join(ROOT, 'AGENTS.md'),
    path.join(ROOT, 'CLAUDE.md'),
    path.join(ROOT, '.github/copilot-instructions.md'),
    path.join(ROOT, '.github/PULL_REQUEST_TEMPLATE.md'),
  ].filter((f) => fs.existsSync(f));

  const violations = [];
  for (const file of targets) {
    const rel = path.relative(ROOT, file).split(path.sep).join('/');
    const lines = fs.readFileSync(file, 'utf8').split('\n');
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      // Allow explicit prohibition regex/assertion lines in tests, AGENTS.md, and this script
      if (rel.endsWith('.test.ts') && (line.includes('em-dash') || line.includes('buzzRe'))) {
        continue;
      }
      if (rel === 'AGENTS.md' && line.includes('banned')) {
        continue;
      }
      if (rel === 'scripts/check-repo.mjs' && (line.includes('BANNED_BUZZWORDS') || line.includes('effortlessly|effortless'))) {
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

const ROOT_FILES = new Set([
  'AGENTS.md',
  'CLAUDE.md',
  'ARCHITECTURE.md',
  'README.md',
  'package.json',
  'tsconfig.json',
  'vite.config.ts',
  'eslint.config.js',
  'firestore.rules',
  'firestore.rules.test.ts',
  'firebase-blueprint.json',
  'firebase-applet-config.json',
  'firebase.emulator.json',
  'index.html',
  'metadata.json',
  'server.ts',
  '.env.example',
  '.gitignore',
  '.editorconfig',
  '.gitattributes',
]);

function expandBracePath(token) {
  const m = token.match(/^(.*)\{([^{}]+)\}(.*)$/);
  if (!m) return [token];
  const [, prefix, inner, suffix] = m;
  return inner
    .split(',')
    .map((part) => part.trim())
    .filter(Boolean)
    .flatMap((part) => expandBracePath(`${prefix}${part}${suffix}`));
}

function isRepoPathCandidate(raw) {
  if (!raw || /\s/.test(raw)) return false;
  if (raw.includes('://') || raw.startsWith('#') || raw.startsWith('-')) return false;
  const cleaned = raw.replace(/^\.\//, '').replace(/(?::\d+(?:-\d+)?|#.*)$/, '');
  if (
    !cleaned ||
    cleaned.includes('*') ||
    cleaned.includes('<') ||
    cleaned.includes('>') ||
    cleaned.includes('$') ||
    cleaned.includes('..') ||
    cleaned.includes('XX')
  ) {
    return false;
  }
  if (
    cleaned.startsWith('dist/') ||
    cleaned.startsWith('dev-dist/') ||
    cleaned.startsWith('coverage/') ||
    cleaned.startsWith('node_modules/') ||
    cleaned === '.env'
  ) {
    return false;
  }
  if (
    cleaned.startsWith('src/') ||
    cleaned.startsWith('server/') ||
    cleaned.startsWith('scripts/') ||
    cleaned.startsWith('tests/') ||
    cleaned.startsWith('public/') ||
    cleaned.startsWith('.github/')
  ) {
    return true;
  }
  return ROOT_FILES.has(cleaned);
}

function runDocAndConfigCheck() {
  const errors = [];

  // 1. Validate .env.example exists and documents key env variables
  const envExamplePath = path.join(ROOT, '.env.example');
  if (!fs.existsSync(envExamplePath)) {
    errors.push('Missing .env.example referenced in README.md');
  } else {
    const envText = fs.readFileSync(envExamplePath, 'utf8');
    for (const key of ['PORT', 'TRUSTED_PROXY_CIDRS', 'DISABLE_HMR', 'VITE_BASE_PATH']) {
      if (!new RegExp(`^${key}=`, 'm').test(envText)) {
        errors.push(`.env.example is missing ${key}= entry`);
      }
    }
  }

  // 2. Validate backtick-quoted repo paths in documentation files exist on disk
  const docFiles = [
    'AGENTS.md',
    'CLAUDE.md',
    'ARCHITECTURE.md',
    'README.md',
    '.github/copilot-instructions.md',
  ];
  for (const relDoc of docFiles) {
    const fullDoc = path.join(ROOT, relDoc);
    if (!fs.existsSync(fullDoc)) continue;
    const text = fs.readFileSync(fullDoc, 'utf8');
    const lines = text.split('\n');
    let inFence = false;
    for (let li = 0; li < lines.length; li++) {
      const line = lines[li];
      if (line.trim().startsWith('```')) {
        inFence = !inFence;
        continue;
      }
      if (inFence) continue;
      for (const m of line.matchAll(/`([^`]+)`/g)) {
        const token = m[1].trim();
        if (!isRepoPathCandidate(token)) continue;
        const cleaned = token.replace(/^\.\//, '').replace(/(?::\d+(?:-\d+)?|#.*)$/, '');
        for (const expanded of expandBracePath(cleaned)) {
          if (!fs.existsSync(path.join(ROOT, expanded))) {
            errors.push(`${relDoc}:${li + 1} references missing path \`${expanded}\``);
          }
        }
      }
    }
  }

  // 3. Validate declarative usesPointerHover matches render({ ..., pointer }) usage across src/proofs/
  for (const proofFile of walk(path.join(ROOT, 'src/proofs'), ['.ts'])) {
    if (proofFile.endsWith('.test.ts')) continue;
    const proofText = fs.readFileSync(proofFile, 'utf8');
    const relProof = path.relative(ROOT, proofFile).split(path.sep).join('/');
    const readsPointer = /render:\s*\(\{[^}]*\bpointer\b[^}]*\}\)/.test(proofText);
    const declaresHover = /\busesPointerHover:\s*true\b/.test(proofText);
    if (readsPointer && !declaresHover) {
      errors.push(`${relProof} reads \`pointer\` in render() without \`usesPointerHover: true\``);
    } else if (!readsPointer && declaresHover) {
      errors.push(`${relProof} sets \`usesPointerHover: true\` without reading \`pointer\` in render()`);
    }
  }

  if (errors.length > 0) {
    console.error('Doc & config integrity check failed:');
    for (const e of errors) console.error(`  - ${e}`);
    process.exit(1);
  }
  console.log('[check] Docs, .env.example & hover registry OK');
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
runStep('Security Rules ESLint', process.execPath, [
  path.join(ROOT, 'node_modules', 'eslint', 'bin', 'eslint.js'),
  '.',
]);
runDocAndConfigCheck();
runStep('Prose Voice & Non-AI Linter', process.execPath, [
  path.join(ROOT, 'node_modules', 'tsx', 'dist', 'cli.mjs'),
  path.join(ROOT, 'scripts', 'proseVoiceCheck.ts'),
]);
const [testRunner, ...testArgs] = JSON.parse(
  fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8')
).scripts.test.split(/\s+/);
if (testRunner !== 'tsx') throw new Error(`Unsupported test runner: ${testRunner}`);
runStep('Unit & Syllabus Tests', process.execPath, [
  path.join(ROOT, 'node_modules', 'tsx', 'dist', 'cli.mjs'),
  ...testArgs,
]);
console.log('[check] All gates passed.');
