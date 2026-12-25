import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';
import { atlasEntries } from './src/data/atlasEntries';
import { atlasSearch } from './src/data/atlasSearch';
import { pyqMeta } from './src/data/pyqMeta';
import { createAtlasCompactPlugin } from './scripts/compactCatalogModules';
import { offlinePackBuild, stripLegacyKatexFonts } from './scripts/offlinePackBuild';
import { formatValidationIssues, validateRepoCurriculum } from './scripts/curriculumValidation';
import {VitePWA} from 'vite-plugin-pwa';

// Workbox serializes this callback into sw.js. Keep it free of module closures.
const readDownload = {
  cachedResponseWillBeUsed: async ({ request, cachedResponse }: {
    request: Request; cachedResponse?: Response;
  }) => {
    const worker = self as typeof self & { readOfflinePack?: (request: Request) => Promise<Response | undefined> };
    return await worker.readOfflinePack?.(request).catch(() => undefined) ?? cachedResponse ?? null;
  },
};

export default defineConfig(({ command }) => {
  const configuredBase = process.env.VITE_BASE_PATH || '/';
  const base = configuredBase.endsWith('/') ? configuredBase : `${configuredBase}/`;
  return {
    base,
    plugins: [
      createAtlasCompactPlugin({
        entries: atlasEntries,
        searchByContentId: atlasSearch,
        pyqRows: pyqMeta,
        validateOnBuild:
          command === 'build'
            ? async () => {
                const report = await validateRepoCurriculum();
                if (!report.ok) {
                  throw new Error(formatValidationIssues(report.issues));
                }
              }
            : undefined,
      }),
      stripLegacyKatexFonts(),
      react(),
      tailwindcss(),
      offlinePackBuild(),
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
          importScripts: command === 'build' ? ['offline-pack-worker.js'] : [],
          maximumFileSizeToCacheInBytes: 2 * 1024 * 1024,
          cleanupOutdatedCaches: true,
          navigateFallback: null,
          globPatterns: [
            'favicon.{ico,svg}',
            'apple-touch-icon.png',
            'pwa-*.png',
            'offline-pack-worker.js',
            'registerSW.js',
          ],
          runtimeCaching: [
            {
              urlPattern: ({ request }) => request.mode === 'navigate',
              handler: 'NetworkFirst',
              options: {
                cacheName: 'aont-html-shell:' + base,
                networkTimeoutSeconds: 3,
                expiration: {
                  maxEntries: 5,
                  maxAgeSeconds: 60 * 60 * 24 * 7,
                },
                plugins: [readDownload],
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            {
              urlPattern: ({ url }) =>
                url.origin === self.location.origin && !url.searchParams.has('aont-verify') &&
                url.pathname.includes('/assets/') && /\.(?:js|css|woff2?|ttf)$/i.test(url.pathname),
              handler: 'CacheFirst',
              options: {
                cacheName: 'aont-assets:' + base,
                expiration: {
                  maxEntries: 320,
                  maxAgeSeconds: 60 * 60 * 24 * 30,
                },
                plugins: [readDownload],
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
