import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  validateJsonLdString,
  buildRichResultsTestUrl,
  buildSchemaOrgValidatorUrl,
} from './schemaValidator';

test('index.html embedded JSON-LD passes all 8 Search Engine crawler checks', () => {
  const html = fs.readFileSync(path.resolve(process.cwd(), 'index.html'), 'utf-8');
  const match = html.match(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/);
  assert.ok(match, 'index.html should contain an embedded JSON-LD script');

  const ogMatch = html.match(/<meta\s+property="og:image"\s+content="([^"]+)"/i);
  assert.ok(ogMatch, 'index.html should contain an absolute og:image meta tag');

  const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
  const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]+)"/i);
  const twitterCardMatch = html.match(/<meta\s+name="twitter:card"\s+content="([^"]+)"/i);

  const report = validateJsonLdString(match[1], {
    expectedCanonicalUrl: 'https://signaturelaundry.in/',
    pageTitle: titleMatch?.[1] ?? '',
    metaDescription: descMatch?.[1] ?? '',
    ogImageUrl: ogMatch[1],
    twitterCard: twitterCardMatch?.[1] ?? '',
  });

  assert.equal(report.status, 'valid');
  assert.equal(report.passedCount, 8);
  assert.equal(report.errorCount, 0);
  assert.equal(report.warningCount, 0);
  assert.equal(report.entities.length, 3);
});

test('validateJsonLdString catches malformed JSON and missing required fields', () => {
  const badJson = validateJsonLdString('{ "@context": "https://schema.org", ');
  assert.equal(badJson.status, 'error');
  assert.ok(badJson.errorCount >= 1);

  const incomplete = validateJsonLdString(
    JSON.stringify({
      '@context': 'http://example.com',
      '@type': 'LocalBusiness',
      name: 'Test Laundry',
      address: { '@type': 'PostalAddress', postalCode: '110001' },
    }),
    { expectedCanonicalUrl: 'https://signaturelaundry.in/', ogImageUrl: '/relative.jpg' }
  );
  assert.equal(incomplete.status, 'error');
  assert.ok(incomplete.errorCount >= 3);
});

test('external validator URL builders target Google Rich Results and Schema.org', () => {
  assert.equal(
    buildRichResultsTestUrl('https://signaturelaundry.in/'),
    'https://search.google.com/test/rich-results?url=https%3A%2F%2Fsignaturelaundry.in%2F'
  );
  assert.equal(
    buildSchemaOrgValidatorUrl('https://signaturelaundry.in/'),
    'https://validator.schema.org/#url=https%3A%2F%2Fsignaturelaundry.in%2F'
  );
});
