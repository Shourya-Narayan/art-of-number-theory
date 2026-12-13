import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';
import { atlasEntries } from './src/data/atlasEntries';
import { atlasSearch } from './src/data/atlasSearch';
import { pyqMeta } from './src/data/pyqMeta';
import {VitePWA} from 'vite-plugin-pwa';

const KINDS = ['Bridge', 'Def', 'Thm', 'Lem', 'WE', 'L1', 'L2', 'L3', 'Ref'] as const;
const STAGES = ['Thm', 'Ex', 'L1', 'L2', 'L3', 'Ref'] as const;
const PRIORITIES = ['normal', 'essential', 'low-prob', 'both'] as const;

function buildCompactAtlasModule(): string {
  const rows = atlasEntries.map((it) => [
    it.chapter,
    it.id,
    it.badge,
    it.title,
    KINDS.indexOf(it.kind),
    STAGES.indexOf(it.stage),
    it.mode === 'live' ? 1 : 0,
    it.liveModuleId || '',
    it.source || '',
    it.isPyq ? 1 : 0,
    PRIORITIES.indexOf(it.priority ?? 'normal'),
    it.refs && it.refs.length > 0 ? it.refs : 0,
  ]);
  return [
    `const K=${JSON.stringify(KINDS)},S=${JSON.stringify(STAGES)},P=${JSON.stringify(PRIORITIES)};`,
    `const R=${JSON.stringify(rows)};`,
    `export const atlasEntries=R.map(r=>({`,
    `  chapter:r[0],id:r[1],badge:r[2],title:r[3],kind:K[r[4]],stage:S[r[5]],`,
    `  mode:r[6]?'live':'algebraic',`,
    `  ...(r[7]?{liveModuleId:r[7]}:{}),`,
    `  ...(r[8]?{source:r[8]}:{}),`,
    `  ...(r[9]?{isPyq:true}:{}),`,
    `  priority:P[r[10]],`,
    `  ...(r[11]?{refs:r[11]}:{}),`,
    `}));`,
  ].join('\n');
}

function buildCompactAtlasSearchModule(): string {
  const orderedTexts = atlasEntries.map(
    (it) => atlasSearch[`${it.chapter}/${it.id}`] || ''
  );
  return [
    `import { atlasEntries } from './atlasEntries';`,
    `const T=${JSON.stringify(orderedTexts)};`,
    `export const atlasSearch=Object.fromEntries(atlasEntries.map((it,i)=>[it.chapter+'/'+it.id,T[i]]));`,
  ].join('\n');
}

function buildCompactPyqMetaModule(): string {
  const rows = pyqMeta.map((p) =>
    p.topicTag ? [p.chapter, p.targetId, p.label, p.topicTag] : [p.chapter, p.targetId, p.label]
  );
  return `export const pyqMeta=${JSON.stringify(rows)}.map(r=>({chapter:r[0],targetId:r[1],label:r[2],...(r[3]?{topicTag:r[3]}:{})}));`;
}

export default defineConfig(() => {
  const configuredBase = process.env.VITE_BASE_PATH || '/';
  const base = configuredBase.endsWith('/') ? configuredBase : `${configuredBase}/`;
  return {
    base,
    plugins: [
      {
        name: 'atlas-search-index',
        enforce: 'pre',
        transform(_source, id) {
          if (id.endsWith('/src/data/atlasEntries.ts')) return buildCompactAtlasModule();
          if (id.endsWith('/src/data/atlasSearch.ts')) return buildCompactAtlasSearchModule();
          if (id.endsWith('/src/data/pyqMeta.ts')) return buildCompactPyqMetaModule();
        },
      },
      react(),
      tailwindcss(),
      VitePWA({
        registerType: 'autoUpdate',
        includeAssets: [
          'favicon.ico',
          'favicon.svg',
          'apple-touch-icon.png',
          'pwa-192x192.png',
          'pwa-512x512.png',
          'pwa-maskable-512x512.png',
        ],
        manifest: {
          id: base,
          name: 'The Art of Number Theory',
          short_name: 'NumberTheory',
          description:
            'Interactive visual proofs, KaTeX derivations, dependency maps, and ISI/CMI PYQ index across 12 chapters of Number Theory.',
          theme_color: '#ffffff',
          background_color: '#ffffff',
          display: 'standalone',
          orientation: 'any',
          icons: [
            {
              src: 'pwa-192x192.png',
              sizes: '192x192',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: 'pwa-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: 'pwa-maskable-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'maskable',
            },
          ],
        },
        workbox: {
          maximumFileSizeToCacheInBytes: 2 * 1024 * 1024,
          cleanupOutdatedCaches: true,
          navigateFallback: null,
          globPatterns: [
            'favicon.{ico,svg}',
            'apple-touch-icon.png',
            'pwa-*.png',
            'assets/vendor-react-*.js',
            'assets/vendor-icons-*.js',
          ],
          runtimeCaching: [
            {
              urlPattern: ({ request }) => request.mode === 'navigate',
              handler: 'NetworkFirst',
              options: {
                cacheName: 'html-shell',
                networkTimeoutSeconds: 3,
                expiration: {
                  maxEntries: 5,
                  maxAgeSeconds: 60 * 60 * 24 * 7,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            {
              urlPattern: ({ url }) =>
                url.pathname.includes('/assets/') && /\.(?:js|css|woff2)$/i.test(url.pathname),
              handler: 'CacheFirst',
              options: {
                cacheName: 'app-chunks-and-fonts',
                expiration: {
                  maxEntries: 180,
                  maxAgeSeconds: 60 * 60 * 24 * 30,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            {
              urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'google-fonts-cache',
                expiration: {
                  maxEntries: 10,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            {
              urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'gstatic-fonts-cache',
                expiration: {
                  maxEntries: 10,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
          ],
        },
        devOptions: {
          enabled: true,
          type: 'module',
        },
      }),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(import.meta.dirname, 'dist');
          const srcAssets = path.resolve(import.meta.dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    build: {
      chunkSizeWarningLimit: 600,
      rolldownOptions: {
        output: {
          codeSplitting: {
            groups: [
              {
                name: 'vendor-firebase-firestore',
                test: /node_modules[\\/]@firebase[\\/]firestore[\\/]/,
                priority: 35,
              },
              {
                name: 'vendor-firebase-core',
                test: /node_modules[\\/](?:firebase|@firebase)[\\/]/,
                priority: 30,
              },
              {
                name: 'vendor-katex',
                test: /node_modules[\\/]katex[\\/]/,
                priority: 25,
              },
              {
                name: 'vendor-react',
                test: /node_modules[\\/](?:react|react-dom|scheduler)[\\/]/,
                priority: 20,
              },
              {
                name: 'vendor-icons',
                test: /node_modules[\\/]lucide-react[\\/]/,
                priority: 15,
              },
            ],
          },
        },
      },
    },
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
