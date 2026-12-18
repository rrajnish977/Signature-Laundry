import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {describe, it} from 'node:test';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import MediaFrame from '../src/components/MediaFrame.tsx';

const ROOT_DIR = path.resolve(import.meta.dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const DIST_INDEX_HTML = path.join(DIST_DIR, 'index.html');
const HERO_BASENAME = 'crisp_hero_pressed_stack_1797182838720';

describe('Hero image preload and fetchPriority', () => {
  it('injects a hashed hero preload link in dist/index.html head before the module script', () => {
    assert.ok(
      fs.existsSync(DIST_INDEX_HTML),
      'dist/index.html not found; run "npm run build" before running tests'
    );

    const html = fs.readFileSync(DIST_INDEX_HTML, 'utf8');
    const headMatch = html.match(/<head>([\s\S]*?)<\/head>/i);
    assert.ok(headMatch, 'dist/index.html must contain a <head> section');

    const headHtml = headMatch[1];
    const preloadMatch = headHtml.match(
      /<link\b[^>]*\brel=["']preload["'][^>]*>/i
    );
    assert.ok(
      preloadMatch,
      'dist/index.html <head> must include a hero <link rel="preload"> tag'
    );

    const preloadTag = preloadMatch[0];
    assert.match(preloadTag, /\bas=["']image["']/i);
    assert.match(preloadTag, /\bfetchpriority=["']high["']/i);

    const hrefMatch = preloadTag.match(/\bhref=["']([^"']+)["']/i);
    assert.ok(hrefMatch, 'preload link must have an href attribute');

    const preloadHref = hrefMatch[1];
    assert.ok(
      !preloadHref.includes('/src/assets/'),
      `preload href must use the bundled hashed asset URL, got: ${preloadHref}`
    );
    assert.match(
      preloadHref,
      new RegExp(`^/assets/${HERO_BASENAME}-[A-Za-z0-9_-]+\\.jpg$`),
      `preload href must match hashed hero asset filename, got: ${preloadHref}`
    );

    // Preload tag must appear before the module script tag in <head>
    const moduleScriptIndex = headHtml.search(/<script\b[^>]*\btype=["']module["']/i);
    assert.ok(moduleScriptIndex !== -1, '<head> must contain the module script tag');
    const preloadIndex = headHtml.indexOf(preloadTag);
    assert.ok(
      preloadIndex < moduleScriptIndex,
      'hero preload link must appear before the module script tag in <head>'
    );

    // Referenced hashed asset must exist in dist/
    const assetDiskPath = path.join(DIST_DIR, preloadHref.replace(/^\/+/, ''));
    assert.ok(
      fs.existsSync(assetDiskPath),
      `preloaded asset does not exist on disk: ${assetDiskPath}`
    );

    // Main JS bundle must reference the exact same hashed hero asset filename
    const assetsDir = path.join(DIST_DIR, 'assets');
    const jsFiles = fs
      .readdirSync(assetsDir)
      .filter((file) => file.endsWith('.js'));
    assert.ok(jsFiles.length > 0, 'expected bundled JS files in dist/assets');

    const expectedAssetFileName = path.basename(preloadHref);
    const referencedInBundle = jsFiles.some((file) =>
      fs
        .readFileSync(path.join(assetsDir, file), 'utf8')
        .includes(expectedAssetFileName)
    );
    assert.ok(
      referencedInBundle,
      `bundled JS must reference the exact preloaded hero asset (${expectedAssetFileName})`
    );

    // Existing copy-unbundled-src-assets hook must remain intact for OG URLs
    const unbundledHeroPath = path.join(
      DIST_DIR,
      'src/assets/images',
      `${HERO_BASENAME}.jpg`
    );
    assert.ok(
      fs.existsSync(unbundledHeroPath),
      'unbundled hero image must still be copied into dist/src/assets/images/'
    );
  });

  it('renders MediaFrame with fetchpriority="high" only when priority is true', () => {
    const priorityMarkup = renderToStaticMarkup(
      React.createElement(MediaFrame, {
        src: '/assets/hero.jpg',
        alt: 'Hero image',
        priority: true,
      })
    );
    assert.match(priorityMarkup, /\bloading="eager"/);
    assert.match(priorityMarkup, /\bdecoding="sync"/);
    assert.match(priorityMarkup, /\bfetchpriority="high"/i);

    const lazyMarkup = renderToStaticMarkup(
      React.createElement(MediaFrame, {
        src: '/assets/below-fold.jpg',
        alt: 'Below fold image',
      })
    );
    assert.match(lazyMarkup, /\bloading="lazy"/);
    assert.match(lazyMarkup, /\bdecoding="async"/);
    assert.doesNotMatch(lazyMarkup, /\bfetchpriority=/i);
  });
});
