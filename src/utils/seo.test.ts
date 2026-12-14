import test from 'node:test';
import assert from 'node:assert/strict';
import { SEO_LANDING_PAGES } from '../data/seoPages';
import {
  buildJsonLdGraph,
  isTrialOfferQuery,
  normalizeRoutePath,
  resolveSeoPageByPath,
} from './seo';

test('normalizeRoutePath and resolveSeoPageByPath resolve all 6 Faridabad SEO routes accurately', () => {
  assert.equal(normalizeRoutePath('/'), '/');
  assert.equal(
    normalizeRoutePath('/laundry-service-greater-faridabad-neharpar/'),
    '/laundry-service-greater-faridabad-neharpar'
  );
  assert.equal(resolveSeoPageByPath('/'), null);
  assert.equal(resolveSeoPageByPath('/unknown-route'), null);

  for (const page of SEO_LANDING_PAGES) {
    const resolved = resolveSeoPageByPath(page.slug);
    assert.ok(resolved, `Expected ${page.slug} to resolve`);
    assert.equal(resolved.slug, page.slug);
  }
  assert.equal(SEO_LANDING_PAGES.length, 6);
});

test('isTrialOfferQuery detects the QR flyer ?offer=399trial parameter without false positives', () => {
  assert.equal(isTrialOfferQuery('?offer=399trial'), true);
  assert.equal(isTrialOfferQuery('?utm_source=flyer&offer=399trial'), true);
  assert.equal(isTrialOfferQuery('?offer=399TRIAL'), true);
  assert.equal(isTrialOfferQuery('?utm_source=google'), false);
  assert.equal(isTrialOfferQuery(''), false);
});

test('buildJsonLdGraph outputs verified LocalBusiness, Service, OfferCatalog, and FAQPage entities', () => {
  const graph = buildJsonLdGraph(null, 'https://signaturelaundry.in/');
  assert.equal(graph['@context'], 'https://schema.org');
  assert.equal(graph['@graph'].length, 3);

  const business = graph['@graph'][0] as Record<string, unknown>;
  const service = graph['@graph'][1] as Record<string, unknown>;
  const faq = graph['@graph'][2] as Record<string, unknown>;

  assert.equal(business.name, 'Signature Laundry');
  assert.equal(business.priceRange, '₹399 - ₹4,499');
  const address = business.address as Record<string, string>;
  assert.equal(address.postalCode, '121002');
  assert.match(address.streetAddress, /Tigaon Road/);

  const catalog = business.hasOfferCatalog as { itemListElement: Array<{ price: string }> };
  assert.equal(catalog.itemListElement.length, 4);
  assert.deepEqual(
    catalog.itemListElement.map((o) => o.price),
    ['399', '1599', '2999', '4499']
  );

  const props = service.additionalProperty as Array<{ name: string; value: string }>;
  assert.ok(props.some((p) => p.name === 'Turnaround SLA' && p.value === 'PT48H'));

  assert.equal(faq['@type'], 'FAQPage');
  assert.ok(Array.isArray(faq.mainEntity) && faq.mainEntity.length >= 6);

  const subpage = SEO_LANDING_PAGES[0];
  const subGraph = buildJsonLdGraph(subpage, `https://signaturelaundry.in${subpage.slug}`);
  assert.equal(subGraph['@graph'].length, 4);
  const breadcrumb = subGraph['@graph'][3] as Record<string, unknown>;
  assert.equal(breadcrumb['@type'], 'BreadcrumbList');
  assert.ok(Array.isArray(breadcrumb.itemListElement) && breadcrumb.itemListElement.length === 2);
});
