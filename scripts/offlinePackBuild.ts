import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import type { Plugin, Rolldown } from 'vite';
import type { OfflinePackCatalog } from '../src/lib/offlinePack';

function digest(source: string | Uint8Array): string {
  return createHash('sha256').update(source).digest('hex');
}

/** Collect actual emitted chunks, including split dependencies without stable names. */
export function createOfflinePackCatalog(bundle: Rolldown.OutputBundle): OfflinePackCatalog {
  const chunks = Object.values(bundle).filter((file) => file.type === 'chunk');
  const entry = chunks.find((chunk) => chunk.isEntry && chunk.facadeModuleId?.endsWith('index.html'));
  if (!entry || !bundle['index.html']) throw new Error('Offline pack requires the app entry and shell');
  const chapterRoots = Array.from({ length: 12 }, () => new Set<string>());
  const common = new Set(['index.html', entry.fileName]);
  const found = new Set<string>();
  for (const chunk of chunks) {
    const ids = [chunk.facadeModuleId, ...chunk.moduleIds]
      .map((id) => id?.replaceAll('\\', '/') ?? '');
    let chapterRoot = false;
    for (const id of ids) {
      const match = id.match(
        /\/src\/(data(?:\/aids|\/bridges|\/boards)?|proofs)\/ch(0[1-9]|1[0-2])(?:_(theory|examples|problems(?:_part[AB])?)|Boards)?\.ts$/
      );
      if (!match) continue;
      chapterRoots[Number(match[2]) - 1].add(chunk.fileName);
      const groupKey = match[3] ? `${match[1]}:${match[3]}` : match[1];
      found.add(groupKey + '/' + Number(match[2]));
      chapterRoot = true;
    }
    // Include lazily loaded UI, graph, search and reader entry points. Firebase
    // Auth and Firestore require a network and remain separate from study packs.
    if (chunk.isDynamicEntry && !chapterRoot && !ids.some((id) =>
      /\/(?:node_modules\/(?:@firebase|firebase)\/|src\/lib\/(?:firebase\w*|studyStore|firestore\w*)\.ts$)/.test(id)
    )) common.add(chunk.fileName);
  }
  for (const file of Object.keys(bundle)) {
    if (/^assets\/[^/]+\.(?:css|woff2)$/.test(file)) common.add(file);
  }
  // Opening the installed PWA without a hash starts on the Chapter 1 flagship.
  for (const file of chapterRoots[0]) common.add(file);
  const expand = (roots: Set<string>) => {
    const files = new Set(roots);
    for (const name of files) {
      const file = bundle[name];
      if (!file) throw new Error(`Missing offline dependency ${name}`);
      if (file.type !== 'chunk') continue;
      for (const dep of file.imports) files.add(dep);
      for (const dep of file.viteMetadata?.importedCss ?? []) files.add(dep);
      for (const dep of file.viteMetadata?.importedAssets ?? []) files.add(dep);
    }
    return [...files].sort();
  };
  const shared = expand(common);
  const sharedSet = new Set(shared);
  const chapters: Record<number, string[]> = {};
  for (const [idx, roots] of chapterRoots.entries()) {
    const ch = idx + 1;
    const groups =
      ch === 12
        ? ['data', 'proofs']
        : ch === 11
          ? [
              'data:theory',
              'data:examples',
              'data:problems_partA',
              'data:problems_partB',
              'proofs',
              'data/aids',
              'data/bridges',
              'data/boards',
            ]
          : [
              'data:theory',
              'data:examples',
              'data:problems',
              'proofs',
              'data/aids',
              'data/bridges',
              'data/boards',
            ];
    for (const group of groups) {
      if (!found.has(group + '/' + ch)) throw new Error(`Missing offline root for ${group}, Ch. ${ch}`);
    }
    chapters[ch] = expand(roots).filter((name) => !sharedSet.has(name));
  }
  const hashes: Record<string, string> = {};
  for (const name of [...new Set([...shared, ...Object.values(chapters).flat()])].sort()) {
    const file = bundle[name];
    if (!file || /firebase|studyStore|firestore|aistudio/i.test(name)) {
      throw new Error(`Unexpected offline dependency ${name}`);
    }
    hashes[name] = digest(file.type === 'chunk' ? file.code : file.source);
  }
  const content = { entry: entry.fileName, shared, chapters, hashes };
  return { ...content, version: digest(JSON.stringify(content)) };
}

/**
 * Removes legacy `.woff` and `.ttf` fallbacks from KaTeX `@font-face` rules before
 * Vite's CSS asset pipeline emits them. Every browser supporting this ES-module +
 * CSS `color-mix()` app natively supports `.woff2`, saving ~798 kB of redundant
 * fonts from `dist/assets/` and the shared offline chapter pack.
 */
export function stripLegacyKatexFonts(): Plugin {
  return {
    name: 'strip-legacy-katex-fonts',
    enforce: 'pre',
    transform(code, id) {
      if (!/katex(?:\.min)?\.css(?:$|\?)/.test(id.replaceAll('\\', '/'))) return null;
      const stripped = code.replace(/,url\([^)]+\.(?:woff|ttf)\)\s*format\([^)]+\)/g, '');
      return stripped === code ? null : { code: stripped, map: null };
    },
  };
}

export function offlinePackBuild(): Plugin {
  return {
    name: 'offline-chapter-packs',
    apply: 'build',
    enforce: 'post',
    generateBundle: {
      order: 'post',
      handler(_, bundle) {
        const catalog = createOfflinePackCatalog(bundle);
        const worker = readFileSync(path.resolve(import.meta.dirname, 'offlinePackWorker.js'), 'utf8');
        this.emitFile({
          type: 'asset',
          fileName: 'offline-pack-worker.js',
          source: `const offlineCatalog = ${JSON.stringify(catalog)};\n${worker}`,
        });
      },
    },
  };
}
