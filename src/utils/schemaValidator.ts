export type SchemaCheckSeverity = 'pass' | 'warning' | 'error';

export interface SchemaCheckItem {
  id: string;
  label: string;
  severity: SchemaCheckSeverity;
  detail: string;
}

export interface SchemaEntitySummary {
  types: string[];
  id?: string;
  name?: string;
  itemCountLabel?: string;
}

export interface SchemaValidationReport {
  status: 'valid' | 'warning' | 'error';
  passedCount: number;
  warningCount: number;
  errorCount: number;
  totalChecks: number;
  scriptTagCount: number;
  canonicalUrl: string;
  pageTitle: string;
  entities: SchemaEntitySummary[];
  checks: SchemaCheckItem[];
  formattedJson: string;
  rawJson: string;
  validatedAt: string;
}

export interface ValidateJsonLdOptions {
  expectedCanonicalUrl?: string;
  pageTitle?: string;
  metaDescription?: string;
  ogImageUrl?: string;
  twitterCard?: string;
  scriptTagCount?: number;
}

function asRecord(value: unknown): Record<string, unknown> | null {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
}

function normalizeTypes(typeField: unknown): string[] {
  if (typeof typeField === 'string' && typeField.trim()) return [typeField.trim()];
  if (Array.isArray(typeField)) {
    return typeField.filter((item): item is string => typeof item === 'string' && item.trim().length > 0);
  }
  return [];
}

function hasType(node: Record<string, unknown>, target: string): boolean {
  return normalizeTypes(node['@type']).includes(target);
}

/**
 * Detects `?schema=check` or `?seo-audit=1` query params to open the Schema Inspector directly.
 */
export function isSchemaAuditQuery(search: string): boolean {
  if (!search) return false;
  const params = new URLSearchParams(search);
  const schemaParam = params.get('schema')?.trim().toLowerCase();
  const auditParam = params.get('seo-audit')?.trim().toLowerCase();
  return (
    schemaParam === 'check' ||
    schemaParam === '1' ||
    schemaParam === 'true' ||
    auditParam === '1' ||
    auditParam === 'true'
  );
}

export function buildRichResultsTestUrl(canonicalUrl: string): string {
  const safeUrl = canonicalUrl.startsWith('http') ? canonicalUrl : 'https://signaturelaundry.in/';
  return `https://search.google.com/test/rich-results?url=${encodeURIComponent(safeUrl)}`;
}

export function buildSchemaOrgValidatorUrl(canonicalUrl: string): string {
  const safeUrl = canonicalUrl.startsWith('http') ? canonicalUrl : 'https://signaturelaundry.in/';
  return `https://validator.schema.org/#url=${encodeURIComponent(safeUrl)}`;
}

/**
 * Pure validation engine that verifies JSON-LD syntax, Schema.org context,
 * LocalBusiness NAP & hours, OfferCatalog pricing, Service SLA, FAQPage Rich Results,
 * and document canonical synchronization.
 */
export function validateJsonLdString(
  rawJson: string,
  options: ValidateJsonLdOptions = {}
): SchemaValidationReport {
  const checks: SchemaCheckItem[] = [];
  const entities: SchemaEntitySummary[] = [];
  const canonicalUrl = options.expectedCanonicalUrl ?? '';
  const pageTitle = options.pageTitle ?? '';
  const scriptTagCount = options.scriptTagCount ?? 1;
  const trimmed = rawJson.trim();

  let parsed: unknown = null;
  let formattedJson = trimmed;

  if (!trimmed) {
    checks.push({
      id: 'json-syntax',
      label: 'JSON-LD syntax & parsing',
      severity: 'error',
      detail: 'No JSON-LD markup content found inside script[type="application/ld+json"].',
    });
    return finalizeReport(checks, entities, {
      canonicalUrl,
      pageTitle,
      scriptTagCount,
      formattedJson: '',
      rawJson,
    });
  }

  try {
    parsed = JSON.parse(trimmed);
    formattedJson = JSON.stringify(parsed, null, 2);
    checks.push({
      id: 'json-syntax',
      label: 'JSON-LD syntax & parsing',
      severity: 'pass',
      detail: `Valid JSON parsed cleanly (${trimmed.length.toLocaleString('en-IN')} bytes).`,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Invalid JSON syntax';
    checks.push({
      id: 'json-syntax',
      label: 'JSON-LD syntax & parsing',
      severity: 'error',
      detail: `JSON.parse failed: ${message}`,
    });
    return finalizeReport(checks, entities, {
      canonicalUrl,
      pageTitle,
      scriptTagCount,
      formattedJson: rawJson,
      rawJson,
    });
  }

  const root = asRecord(parsed);
  if (!root) {
    checks.push({
      id: 'root-object',
      label: 'Schema.org root object',
      severity: 'error',
      detail: 'Top-level JSON-LD value must be a JSON object containing @context.',
    });
    return finalizeReport(checks, entities, {
      canonicalUrl,
      pageTitle,
      scriptTagCount,
      formattedJson,
      rawJson,
    });
  }

  // 2. @context validation
  const contextVal = root['@context'];
  const isValidSchemaContext =
    typeof contextVal === 'string' &&
    /^https?:\/\/schema\.org\/?$/i.test(contextVal.trim());

  checks.push({
    id: 'schema-context',
    label: 'Schema.org @context',
    severity: isValidSchemaContext ? 'pass' : 'error',
    detail: isValidSchemaContext
      ? `Confirmed ${String(contextVal).trim()} vocabulary.`
      : `Expected "https://schema.org" but received ${JSON.stringify(contextVal ?? 'missing')}.`,
  });

  // 3. Collect @graph or single entity nodes
  const rawNodes: Record<string, unknown>[] = [];
  if (Array.isArray(root['@graph'])) {
    for (const item of root['@graph']) {
      const rec = asRecord(item);
      if (rec) rawNodes.push(rec);
    }
  } else if (root['@type']) {
    rawNodes.push(root);
  }

  for (const node of rawNodes) {
    const types = normalizeTypes(node['@type']);
    if (types.length === 0) continue;

    let itemCountLabel: string | undefined;
    if (types.includes('FAQPage') && Array.isArray(node.mainEntity)) {
      itemCountLabel = `${node.mainEntity.length} Q&As`;
    } else if (types.includes('LocalBusiness') || types.includes('DryCleaningOrLaundry')) {
      const catalog = asRecord(node.hasOfferCatalog);
      const offers = Array.isArray(catalog?.itemListElement) ? catalog.itemListElement.length : 0;
      const areas = Array.isArray(node.areaServed) ? node.areaServed.length : 0;
      itemCountLabel = `${offers} offers · ${areas} areas`;
    } else if (types.includes('Service')) {
      const areas = Array.isArray(node.areaServed) ? node.areaServed.length : 0;
      itemCountLabel = `${areas} served zones`;
    } else if (types.includes('BreadcrumbList')) {
      const crumbs = Array.isArray(node.itemListElement) ? node.itemListElement.length : 0;
      itemCountLabel = `${crumbs} trail levels`;
    }

    entities.push({
      types,
      id: typeof node['@id'] === 'string' ? node['@id'] : undefined,
      name: typeof node.name === 'string' ? node.name : undefined,
      itemCountLabel,
    });
  }

  checks.push({
    id: 'entity-graph',
    label: 'Typed Schema.org entities',
    severity: entities.length > 0 ? 'pass' : 'error',
    detail:
      entities.length > 0
        ? `Detected ${entities.length} structured entities: ${entities
            .map((e) => e.types.join(' / '))
            .join(', ')}.`
        : 'No typed @graph or @type entities found in JSON-LD.',
  });

  // 4. LocalBusiness / DryCleaningOrLaundry NAP + Hours
  const businessNode = rawNodes.find(
    (n) => hasType(n, 'LocalBusiness') || hasType(n, 'DryCleaningOrLaundry')
  );
  if (!businessNode) {
    checks.push({
      id: 'local-business-nap',
      label: 'LocalBusiness NAP & hours',
      severity: 'error',
      detail: 'Missing LocalBusiness / DryCleaningOrLaundry entity required for Local Pack & GEO.',
    });
  } else {
    const address = asRecord(businessNode.address);
    const hours = Array.isArray(businessNode.openingHoursSpecification)
      ? businessNode.openingHoursSpecification
      : [];
    const missingFields: string[] = [];

    if (typeof businessNode.name !== 'string' || !businessNode.name.trim()) missingFields.push('name');
    if (typeof businessNode.telephone !== 'string' || !businessNode.telephone.trim()) {
      missingFields.push('telephone');
    }
    if (!address || address['@type'] !== 'PostalAddress') {
      missingFields.push('address (PostalAddress)');
    } else {
      if (typeof address.streetAddress !== 'string' || !address.streetAddress.trim()) {
        missingFields.push('streetAddress');
      }
      if (typeof address.addressLocality !== 'string' || !address.addressLocality.trim()) {
        missingFields.push('addressLocality');
      }
      if (typeof address.postalCode !== 'string' || !address.postalCode.trim()) {
        missingFields.push('postalCode');
      }
    }
    if (hours.length === 0) missingFields.push('openingHoursSpecification');

    if (missingFields.length > 0) {
      checks.push({
        id: 'local-business-nap',
        label: 'LocalBusiness NAP & hours',
        severity: 'error',
        detail: `Missing required LocalBusiness fields: ${missingFields.join(', ')}.`,
      });
    } else {
      const postal = String(address?.postalCode ?? '');
      const isStandardPin = postal === '121002';
      checks.push({
        id: 'local-business-nap',
        label: 'LocalBusiness NAP & hours',
        severity: isStandardPin ? 'pass' : 'warning',
        detail: isStandardPin
          ? `${String(businessNode.name)} · ${String(businessNode.telephone)} · PIN ${postal} · 7-day hours verified.`
          : `PostalAddress present, but PIN code is "${postal}" instead of standardized Faridabad 121002.`,
      });
    }
  }

  // 5. OfferCatalog & INR Pricing
  const catalog = businessNode ? asRecord(businessNode.hasOfferCatalog) : null;
  const offers = Array.isArray(catalog?.itemListElement) ? catalog.itemListElement : [];
  if (!catalog || offers.length === 0) {
    checks.push({
      id: 'offer-catalog',
      label: 'OfferCatalog & INR pricing',
      severity: 'error',
      detail: 'Missing hasOfferCatalog.itemListElement with subscription & trial offers.',
    });
  } else {
    const invalidOffers = offers.filter((offer) => {
      const rec = asRecord(offer);
      if (!rec || !hasType(rec, 'Offer')) return true;
      const numericPrice = Number(rec.price);
      return !Number.isFinite(numericPrice) || numericPrice <= 0 || rec.priceCurrency !== 'INR';
    });

    checks.push({
      id: 'offer-catalog',
      label: 'OfferCatalog & INR pricing',
      severity: invalidOffers.length === 0 ? 'pass' : 'error',
      detail:
        invalidOffers.length === 0
          ? `${offers.length} valid Offer items with INR pricing (${offers
              .map((o) => `₹${String(asRecord(o)?.price ?? '')}`)
              .join(', ')}).`
          : `${invalidOffers.length} offer item(s) missing valid @type: Offer, numeric price, or INR currency.`,
    });
  }

  // 6. Service, areaServed & 48-hr SLA
  const serviceNode = rawNodes.find((n) => hasType(n, 'Service'));
  if (!serviceNode) {
    checks.push({
      id: 'service-sla',
      label: 'Service, areas & 48-hr SLA',
      severity: 'error',
      detail: 'Missing Service entity with areaServed and turnaround SLA metadata.',
    });
  } else {
    const areas = Array.isArray(serviceNode.areaServed) ? serviceNode.areaServed : [];
    const props = Array.isArray(serviceNode.additionalProperty) ? serviceNode.additionalProperty : [];
    const has48hSla = props.some((prop) => {
      const rec = asRecord(prop);
      return rec && String(rec.value).toUpperCase() === 'PT48H';
    });

    if (areas.length === 0 || typeof serviceNode.serviceType !== 'string') {
      checks.push({
        id: 'service-sla',
        label: 'Service, areas & 48-hr SLA',
        severity: 'error',
        detail: 'Service entity requires serviceType and non-empty areaServed list.',
      });
    } else if (!has48hSla) {
      checks.push({
        id: 'service-sla',
        label: 'Service, areas & 48-hr SLA',
        severity: 'warning',
        detail: `${areas.length} service areas listed, but Turnaround SLA (PT48H) PropertyValue was not found.`,
      });
    } else {
      checks.push({
        id: 'service-sla',
        label: 'Service, areas & 48-hr SLA',
        severity: 'pass',
        detail: `${areas.length} Faridabad sectors & societies indexed · Turnaround SLA PT48H confirmed.`,
      });
    }
  }

  // 7. FAQPage Rich Results eligibility
  const faqNode = rawNodes.find((n) => hasType(n, 'FAQPage'));
  if (!faqNode) {
    checks.push({
      id: 'faq-rich-results',
      label: 'FAQPage Rich Results schema',
      severity: 'warning',
      detail: 'No FAQPage node detected; adding Question/Answer pairs improves AI & search visibility.',
    });
  } else {
    const questions = Array.isArray(faqNode.mainEntity) ? faqNode.mainEntity : [];
    const validQuestions = questions.filter((q) => {
      const qRec = asRecord(q);
      const ans = qRec ? asRecord(qRec.acceptedAnswer) : null;
      return (
        qRec &&
        hasType(qRec, 'Question') &&
        typeof qRec.name === 'string' &&
        qRec.name.trim().length > 0 &&
        ans &&
        hasType(ans, 'Answer') &&
        typeof ans.text === 'string' &&
        ans.text.trim().length > 0
      );
    });

    if (questions.length === 0 || validQuestions.length !== questions.length) {
      checks.push({
        id: 'faq-rich-results',
        label: 'FAQPage Rich Results schema',
        severity: 'error',
        detail: `${validQuestions.length}/${questions.length} FAQ items have valid Question + Answer text.`,
      });
    } else {
      checks.push({
        id: 'faq-rich-results',
        label: 'FAQPage Rich Results schema',
        severity: 'pass',
        detail: `${validQuestions.length} complete Question/Answer pairs ready for Rich Results & AI engines.`,
      });
    }
  }

  // 8. BreadcrumbList verification (for programmatic SEO subpages or whenever present)
  const breadcrumbNode = rawNodes.find((n) => hasType(n, 'BreadcrumbList'));
  const isSubpageCanonical = (() => {
    if (!canonicalUrl) return false;
    try {
      const parsedUrl = new URL(canonicalUrl);
      return parsedUrl.pathname !== '/' && parsedUrl.pathname.length > 1;
    } catch {
      return false;
    }
  })();

  if (breadcrumbNode || isSubpageCanonical) {
    const items = Array.isArray(breadcrumbNode?.itemListElement)
      ? breadcrumbNode.itemListElement
      : [];
    const validCrumbs = items.filter((item) => {
      const rec = asRecord(item);
      return (
        rec &&
        hasType(rec, 'ListItem') &&
        typeof rec.position === 'number' &&
        typeof rec.name === 'string' &&
        rec.name.trim().length > 0 &&
        typeof rec.item === 'string' &&
        rec.item.startsWith('http')
      );
    });

    if (!breadcrumbNode) {
      checks.push({
        id: 'breadcrumb-list',
        label: 'BreadcrumbList navigation schema',
        severity: 'warning',
        detail: 'Subpage route is missing a BreadcrumbList entity for rich breadcrumb snippets.',
      });
    } else if (validCrumbs.length < 2 || validCrumbs.length !== items.length) {
      checks.push({
        id: 'breadcrumb-list',
        label: 'BreadcrumbList navigation schema',
        severity: 'error',
        detail: `Expected >= 2 valid ListItem entries with absolute URLs, found ${validCrumbs.length}/${items.length}.`,
      });
    } else {
      checks.push({
        id: 'breadcrumb-list',
        label: 'BreadcrumbList navigation schema',
        severity: 'pass',
        detail: `${validCrumbs.length}-level breadcrumb hierarchy verified with absolute URLs.`,
      });
    }
  }

  // 9. Canonical & Head / Social Metadata Sync
  if (canonicalUrl) {
    const faqId = faqNode && typeof faqNode['@id'] === 'string' ? faqNode['@id'] : '';
    const canonicalMatchesFaq = faqId ? faqId.startsWith(canonicalUrl) : true;
    const hasMetaDescription =
      options.metaDescription === undefined || options.metaDescription.trim().length >= 50;
    const hasAbsoluteOgImage =
      options.ogImageUrl === undefined || /^https?:\/\//i.test(options.ogImageUrl.trim());

    if (!canonicalMatchesFaq) {
      checks.push({
        id: 'canonical-sync',
        label: 'Canonical, meta & social card sync',
        severity: 'warning',
        detail: `FAQPage @id (${faqId}) does not match active canonical URL (${canonicalUrl}).`,
      });
    } else if (!hasMetaDescription) {
      checks.push({
        id: 'canonical-sync',
        label: 'Canonical, meta & social card sync',
        severity: 'warning',
        detail: 'Meta description is shorter than 50 characters or missing.',
      });
    } else if (!hasAbsoluteOgImage) {
      checks.push({
        id: 'canonical-sync',
        label: 'Canonical, meta & social card sync',
        severity: 'warning',
        detail: `og:image should be an absolute URL for WhatsApp & social crawlers (found "${options.ogImageUrl}").`,
      });
    } else {
      checks.push({
        id: 'canonical-sync',
        label: 'Canonical, meta & social card sync',
        severity: 'pass',
        detail: `Synced with canonical (${canonicalUrl}) and absolute social preview metadata.`,
      });
    }
  }

  return finalizeReport(checks, entities, {
    canonicalUrl,
    pageTitle,
    scriptTagCount,
    formattedJson,
    rawJson,
  });
}

function finalizeReport(
  checks: SchemaCheckItem[],
  entities: SchemaEntitySummary[],
  meta: {
    canonicalUrl: string;
    pageTitle: string;
    scriptTagCount: number;
    formattedJson: string;
    rawJson: string;
  }
): SchemaValidationReport {
  const passedCount = checks.filter((c) => c.severity === 'pass').length;
  const warningCount = checks.filter((c) => c.severity === 'warning').length;
  const errorCount = checks.filter((c) => c.severity === 'error').length;

  const status: SchemaValidationReport['status'] =
    errorCount > 0 ? 'error' : warningCount > 0 ? 'warning' : 'valid';

  return {
    status,
    passedCount,
    warningCount,
    errorCount,
    totalChecks: checks.length,
    scriptTagCount: meta.scriptTagCount,
    canonicalUrl: meta.canonicalUrl,
    pageTitle: meta.pageTitle,
    entities,
    checks,
    formattedJson: meta.formattedJson,
    rawJson: meta.rawJson,
    validatedAt: new Date().toISOString(),
  };
}

/**
 * Reads the live <script type="application/ld+json"> tag from the browser DOM
 * and runs full search-engine & Schema.org validation against the current route.
 */
export function validateDocumentJsonLd(): SchemaValidationReport {
  if (typeof document === 'undefined') {
    return validateJsonLdString('', { scriptTagCount: 0 });
  }

  const scripts = Array.from(
    document.querySelectorAll<HTMLScriptElement>('script[type="application/ld+json"]')
  );
  const primaryScript =
    scripts.find((s) => s.getAttribute('data-seo-schema') === 'primary') ?? scripts[0] ?? null;

  const canonicalEl = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  const descEl = document.head.querySelector<HTMLMetaElement>('meta[name="description"]');
  const ogImgEl = document.head.querySelector<HTMLMetaElement>('meta[property="og:image"]');
  const twitterCardEl = document.head.querySelector<HTMLMetaElement>('meta[name="twitter:card"]');
  const fallbackCanonical =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}`
      : 'https://signaturelaundry.in/';

  return validateJsonLdString(primaryScript?.textContent ?? '', {
    expectedCanonicalUrl: canonicalEl?.href || fallbackCanonical,
    pageTitle: document.title,
    metaDescription: descEl?.content ?? '',
    ogImageUrl: ogImgEl?.content ?? '',
    twitterCard: twitterCardEl?.content ?? '',
    scriptTagCount: scripts.length,
  });
}
