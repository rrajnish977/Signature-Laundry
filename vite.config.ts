import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig, type Plugin} from 'vite';

const HERO_IMAGE_FILENAME = 'crisp_hero_pressed_stack_1797182838720.jpg';
const HERO_IMAGE_SRC_PATH = `src/assets/images/${HERO_IMAGE_FILENAME}`;
const HERO_IMAGE_BASENAME = path.parse(HERO_IMAGE_FILENAME).name;

function joinBase(base: string, assetPath: string): string {
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const normalizedAsset = assetPath.replace(/^\/+/, '');
  return `${normalizedBase}${normalizedAsset}`;
}

function preloadHeroImagePlugin(): Plugin {
  let base = '/';

  return {
    name: 'preload-hero-image',
    configResolved(config) {
      base = config.base || '/';
    },
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        let heroHref: string | undefined;

        if (ctx.bundle) {
          const heroAsset = Object.values(ctx.bundle).find((item) => {
            if (item.type !== 'asset') {
              return false;
            }
            if (item.originalFileNames?.includes(HERO_IMAGE_SRC_PATH)) {
              return true;
            }
            if (item.names?.includes(HERO_IMAGE_FILENAME)) {
              return true;
            }
            return path.basename(item.fileName).startsWith(HERO_IMAGE_BASENAME);
          });

          if (heroAsset) {
            heroHref = joinBase(base, heroAsset.fileName);
          }
        } else if (ctx.server) {
          heroHref = joinBase(base, HERO_IMAGE_SRC_PATH);
        }

        if (!heroHref) {
          return html;
        }

        return {
          html,
          tags: [
            {
              tag: 'link',
              attrs: {
                rel: 'preload',
                as: 'image',
                href: heroHref,
                fetchpriority: 'high',
              },
              injectTo: 'head-prepend',
            },
          ],
        };
      },
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      preloadHeroImagePlugin(),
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
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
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
