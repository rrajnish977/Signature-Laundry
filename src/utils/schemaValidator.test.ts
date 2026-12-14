import test from 'node:test';
import assert from 'node:assert/strict';
import { SEO_LANDING_PAGES } from '../data/seoPages';
import { buildJsonLdGraph, HOME_SEO_META } from './seo';
import {
  buildRichResultsTestUrl,
  buildSchemaOrgValidatorUrl,
  isSchemaAuditQuery,
  validateJsonLdString,
} from './schemaValidator';

test('validateJsonLdString passes 8/8 checks on Homepage and 9/9 checks (with BreadcrumbList) on all 6 Faridabad SEO pages', () => {
  const homeUrl = 'https://signaturelaundry.in/';
  const absOgImage = 'https://signaturelaundry.in/src/assets/images/hero_atelier_showcase_1797184007184.jpg';
  const homeJson = JSON.stringify(buildJsonLdGraph(null, homeUrl));
  const homeReport = validateJsonLdString(homeJson, {
    expectedCanonicalUrl: homeUrl,
    pageTitle: HOME_SEO_META.title,
    metaDescription: HOME_SEO_META.description,
    ogImageUrl: absOgImage,
  });

  assert.equal(homeReport.status, 'valid');
  assert.equal(homeReport.errorCount, 0);
  assert.equal(homeReport.warningCount, 0);
  assert.equal(homeReport.passedCount, 8);
  assert.equal(homeReport.totalChecks, 8);
  assert.equal(homeReport.entities.length, 3);

  const relativeOgReport = validateJsonLdString(homeJson, {
    expectedCanonicalUrl: homeUrl,
    pageTitle: HOME_SEO_META.title,
    metaDescription: HOME_SEO_META.description,
    ogImageUrl: '/src/assets/images/relative.jpg',
  });
  assert.equal(relativeOgReport.status, 'warning');

  for (const page of SEO_LANDING_PAGES) {
    const pageUrl = `https://signaturelaundry.in${page.slug}`;
    const pageJson = JSON.stringify(buildJsonLdGraph(page, pageUrl));
    const report = validateJsonLdString(pageJson, {
      expectedCanonicalUrl: pageUrl,
      pageTitle: page.title,
      metaDescription: page.metaDescription,
      ogImageUrl: absOgImage,
    });
    assert.equal(report.status, 'valid', `Expected valid JSON-LD for ${page.slug}`);
    assert.equal(report.errorCount, 0);
    assert.equal(report.passedCount, 9);
    assert.equal(report.totalChecks, 9);
    assert.equal(report.entities.length, 4);
  }
});

test('validateJsonLdString catches malformed JSON syntax cleanly', () => {
  const report = validateJsonLdString('{ "@context": "https://schema.org", broken }');
  assert.equal(report.status, 'error');
  assert.equal(report.errorCount, 1);
  assert.equal(report.checks[0].id, 'json-syntax');
  assert.equal(report.checks[0].severity, 'error');
  assert.match(report.checks[0].detail, /JSON\.parse failed/);
});

test('validateJsonLdString flags invalid @context, missing offers, and non-standard PIN code', () => {
  const flawedSchema = JSON.stringify({
    '@context': 'https://example.com/bad-context',
    '@graph': [
      {
        '@type': 'LocalBusiness',
        name: 'Signature Laundry',
        telephone: '+91-7982728745',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Tigaon Road',
          addressLocality: 'Faridabad',
          postalCode: '121007',
        },
        openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', opens: '09:00', closes: '20:30' }],
      },
    ],
  });

  const report = validateJsonLdString(flawedSchema);
  assert.equal(report.status, 'error');
  const contextCheck = report.checks.find((c) => c.id === 'schema-context');
  const napCheck = report.checks.find((c) => c.id === 'local-business-nap');
  const offerCheck = report.checks.find((c) => c.id === 'offer-catalog');
  const serviceCheck = report.checks.find((c) => c.id === 'service-sla');
  const faqCheck = report.checks.find((c) => c.id === 'faq-rich-results');

  assert.equal(contextCheck?.severity, 'error');
  assert.equal(napCheck?.severity, 'warning');
  assert.equal(offerCheck?.severity, 'error');
  assert.equal(serviceCheck?.severity, 'error');
  assert.equal(faqCheck?.severity, 'warning');
});

test('isSchemaAuditQuery and external validator URL builders work accurately', () => {
  assert.equal(isSchemaAuditQuery('?schema=check'), true);
  assert.equal(isSchemaAuditQuery('?seo-audit=1'), true);
  assert.equal(isSchemaAuditQuery('?offer=399trial'), false);
  assert.equal(isSchemaAuditQuery(''), false);

  assert.equal(
    buildRichResultsTestUrl('https://signaturelaundry.in/'),
    'https://search.google.com/test/rich-results?url=https%3A%2F%2Fsignaturelaundry.in%2F'
  );
  assert.equal(
    buildSchemaOrgValidatorUrl('https://signaturelaundry.in/'),
    'https://validator.schema.org/#url=https%3A%2F%2Fsignaturelaundry.in%2F'
  );
});

test('index.html embedded JSON-LD script passes all 8 crawler checks with synced offers and FAQs', async () => {
  const { readFileSync } = await import('node:fs');
  const html = readFileSync('index.html', 'utf8');
  const scriptMatch = html.match(
    /<script\s+type="application\/ld\+json"\s+data-seo-schema="primary">([\s\S]*?)<\/script>/
  );
  assert.ok(scriptMatch, 'Expected primary JSON-LD script in index.html');

  const canonicalMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/);
  const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]+)"/s);
  const ogImgMatch = html.match(/<meta\s+property="og:image"\s+content="([^"]+)"/s);

  const report = validateJsonLdString(scriptMatch[1], {
    expectedCanonicalUrl: canonicalMatch?.[1] ?? 'https://signaturelaundry.in/',
    metaDescription: descMatch?.[1] ?? '',
    ogImageUrl: ogImgMatch?.[1] ?? '',
  });

  assert.equal(report.status, 'valid');
  assert.equal(report.errorCount, 0);
  assert.equal(report.warningCount, 0);
  assert.equal(report.passedCount, 8);
  assert.equal(report.totalChecks, 8);
  assert.match(report.formattedJson, /1649/);
  assert.match(report.formattedJson, /2999/);
  assert.match(report.formattedJson, /399/);
});
