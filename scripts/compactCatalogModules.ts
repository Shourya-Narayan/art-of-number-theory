import { isDeepStrictEqual } from 'node:util';
import type { Plugin } from 'vite';
import { packAtlasEntries, unpackAtlasEntries } from '../src/data/atlasCodec.ts';
import { getContentId } from '../src/data/contentIdentity.ts';
import type { PyqMetaEntry } from '../src/data/pyqMeta.ts';
import type { ProofSummary } from '../src/data/types.ts';

export interface CompactCatalogSource {
  readonly entries: readonly ProofSummary[];
  readonly searchByContentId: Readonly<Record<string, string>>;
  readonly pyqRows: readonly PyqMetaEntry[];
}

export interface CompactCatalogPluginOptions extends CompactCatalogSource {
  readonly validateOnBuild?: () => Promise<void>;
}

export function buildCompactAtlasModule(entries: readonly ProofSummary[]): string {
  const rows = packAtlasEntries(entries);
  return [
    `import { unpackAtlasEntries } from './atlasCodec';`,
    `const ROWS=${JSON.stringify(rows)};`,
    `export const atlasEntries=unpackAtlasEntries(ROWS);`,
  ].join('\n');
}

export function buildCompactAtlasSearchModule(
  entries: readonly ProofSummary[],
  searchByContentId: Readonly<Record<string, string>>
): string {
  const orderedTexts = entries.map((entry) => {
    const contentId = getContentId(entry);
    if (!Object.prototype.hasOwnProperty.call(searchByContentId, contentId)) {
      throw new Error(
        `Missing atlasSearch text for ${contentId} (field: atlasSearch)`
      );
    }
    return searchByContentId[contentId];
  });
  return [
    `import { atlasEntries } from './atlasEntries';`,
    `import { getContentId } from './contentIdentity';`,
    `const TEXTS=${JSON.stringify(orderedTexts)};`,
    `export const atlasSearch=Object.fromEntries(atlasEntries.map((entry,entryIdx)=>[getContentId(entry),TEXTS[entryIdx]]));`,
  ].join('\n');
}

export function buildCompactPyqMetaModule(rows: readonly PyqMetaEntry[]): string {
  const packedRows = rows.map((row) =>
    row.topicTag ? [row.chapter, row.targetId, row.label, row.topicTag] : [row.chapter, row.targetId, row.label]
  );
  return [
    `const ROWS=${JSON.stringify(packedRows)};`,
    `export const pyqMeta=ROWS.map(row=>({chapter:row[0],targetId:row[1],label:row[2],...(row[3]?{topicTag:row[3]}:{})}));`,
  ].join('\n');
}

export function assertCompactCatalogParity(source: CompactCatalogSource): void {
  const roundTrippedEntries = unpackAtlasEntries(packAtlasEntries(source.entries));
  if (roundTrippedEntries.length !== source.entries.length) {
    throw new Error(
      `Packed atlasEntries count mismatch: expected ${source.entries.length}, got ${roundTrippedEntries.length}`
    );
  }

  const seenSearchKeys = new Set<string>();
  for (let entryIndex = 0; entryIndex < source.entries.length; entryIndex++) {
    const expectedEntry = source.entries[entryIndex];
    const actualEntry = roundTrippedEntries[entryIndex];
    const contentId = getContentId(expectedEntry);
    if (!isDeepStrictEqual(actualEntry, expectedEntry)) {
      throw new Error(
        `Packed atlasEntries parity mismatch at index ${entryIndex} (${contentId})`
      );
    }
    if (!Object.prototype.hasOwnProperty.call(source.searchByContentId, contentId)) {
      throw new Error(`Missing atlasSearch text for ${contentId} during parity check`);
    }
    seenSearchKeys.add(contentId);
  }

  const searchKeys = Object.keys(source.searchByContentId);
  if (searchKeys.length !== seenSearchKeys.size) {
    const extraKeys = searchKeys.filter((searchKey) => !seenSearchKeys.has(searchKey));
    throw new Error(
      `atlasSearch contains ${extraKeys.length} key(s) absent from atlasEntries: ${extraKeys.join(', ')}`
    );
  }
}

export function createAtlasCompactPlugin(options: CompactCatalogPluginOptions): Plugin {
  return {
    name: 'atlas-search-index',
    enforce: 'pre',
    async buildStart() {
      if (options.validateOnBuild) {
        await options.validateOnBuild();
      }
      assertCompactCatalogParity(options);
    },
    transform(_source, moduleId) {
      const normalizedId = moduleId.replace(/\\/g, '/');
      if (normalizedId.endsWith('/src/data/atlasEntries.ts')) {
        return buildCompactAtlasModule(options.entries);
      }
      if (normalizedId.endsWith('/src/data/atlasSearch.ts')) {
        return buildCompactAtlasSearchModule(options.entries, options.searchByContentId);
      }
      if (normalizedId.endsWith('/src/data/pyqMeta.ts')) {
        return buildCompactPyqMetaModule(options.pyqRows);
      }
      return undefined;
    },
  };
}
