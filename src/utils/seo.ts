import { SEO_LANDING_PAGES, type SeoLandingPageConfig } from '../data/seoPages';
import {
  FAQ_ITEMS,
  MONTHLY_PLANS,
  SITE_CONTACT,
  SITE_IMAGES,
  TRIAL_OFFER,
} from '../data/siteContent';

export const HOME_SEO_META = {
  title: 'Signature Laundry Faridabad | 60 Clothes @ ₹2,999/Mo • 48-Hr Doorstep Delivery',
  description:
    'Put your laundry on autopilot in Faridabad. Get 60 wash & steam-ironed clothes for ₹2,999/month with free doorstep pickup, separate wash, and 48-hour delivery. Try 10 clothes @ ₹399!',
} as const;

export const AREA_SERVED_LIST = [
  'Neharpar Faridabad',
  'Greater Faridabad',
  'Sector 75, Faridabad',
  'Sector 76, Faridabad',
  'Sector 77, Faridabad',
  'Sector 78, Faridabad',
  'Sector 79, Faridabad',
  'Sector 81, Faridabad',
  'Sector 82, Faridabad',
  'Sector 83, Faridabad',
  'Sector 84, Faridabad',
  'Sector 85, Faridabad',
  'Sector 86, Faridabad',
  'Sector 87, Faridabad',
  'Sector 88, Faridabad',
  'Sector 89, Faridabad',
  'Sector 14, Faridabad',
  'Sector 15, Faridabad',
  'Sector 16, Faridabad',
  'Sector 21C, Faridabad',
  'Charmwood Village, Faridabad',
  'Surajkund, Faridabad',
  'Park Grandeura, Faridabad',
  'Puri Pranayam, Faridabad',
  'BPTP Princess Park, Faridabad',
  'Omaxe Heights, Faridabad',
  'RPS Savana, Faridabad',
] as const;

/**
 * Normalizes a pathname by stripping trailing slashes (except root '/') and lowercase matching.
 */
export function normalizeRoutePath(pathname: string): string {
  const clean = pathname.trim().split('?')[0].split('#')[0];
  if (!clean || clean === '/') return '/';
  return clean.replace(/\/+$/, '').toLowerCase();
}

/**
 * Resolves one of the 6 programmatic SEO landing pages from window.location.pathname, or returns null for home.
 */
export function resolveSeoPageByPath(pathname: string): SeoLandingPageConfig | null {
  const normalized = normalizeRoutePath(pathname);
  if (normalized === '/') return null;
  return SEO_LANDING_PAGES.find((page) => page.slug === normalized) ?? null;
}

/**
 * Detects the QR-code flyer query param (`?offer=399trial`) to launch the pre-filled ₹399 Trial booking modal.
 */
export function isTrialOfferQuery(search: string): boolean {
  if (!search) return false;
  const params = new URLSearchParams(search);
  const offer = params.get('offer')?.trim().toLowerCase();
  return offer === '399trial' || offer === 'trial399';
}

/**
 * Builds the comprehensive Entity-First Schema.org JSON-LD @graph (LocalBusiness + Service + OfferCatalog + FAQPage).
 */
export function buildJsonLdGraph(activePage: SeoLandingPageConfig | null, canonicalUrl: string) {
  const origin = canonicalUrl.startsWith('http')
    ? new URL(canonicalUrl).origin
    : 'https://signaturelaundry.in';

  const faqsForSchema = activePage ? activePage.faqs : FAQ_ITEMS;

  const localBusinessNode = {
    '@type': ['DryCleaningOrLaundry', 'LocalBusiness'],
    '@id': `${origin}/#business`,
    name: SITE_CONTACT.brandName,
    alternateName: 'Signature Laundry - Doorstep Laundry & Monthly Passes Faridabad',
    description:
      'Signature Laundry (Tigaon Road, Near Park Grandeura, Sector 82/86, Neharpar, Faridabad 121002) is a subscription-based doorstep laundry and steam-ironing service offering 60 clothes per month for ₹2,999 with a 48-hour turnaround and separate-drum hygienic washing.',
    url: `${origin}/`,
    telephone: '+91-7982728745',
    email: SITE_CONTACT.email,
    priceRange: '₹399 - ₹4,499',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Shop No. 4, Tigaon Road, Near Park Grandeura, Sector 82 / Sector 86, Neharpar',
      addressLocality: 'Faridabad',
      addressRegion: 'Haryana',
      postalCode: '121002',
      addressCountry: 'IN',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: '09:00',
        closes: '20:30',
      },
    ],
    areaServed: AREA_SERVED_LIST.map((place) => ({
      '@type': 'Place',
      name: place,
    })),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Signature Laundry Monthly Passes & Trial',
      itemListElement: [
        {
          '@type': 'Offer',
          name: `${TRIAL_OFFER.name} (10 Clothes)`,
          description:
            '10 eligible everyday clothes washed separately, steam-ironed, and delivered to your doorstep in 48 hours.',
          price: String(TRIAL_OFFER.priceInr),
          priceCurrency: 'INR',
          url: `${origin}/399-trial-laundry-pickup-faridabad`,
        },
        ...MONTHLY_PLANS.map((plan) => ({
          '@type': 'Offer',
          name: `${plan.name} Monthly Pass (${plan.garmentsPerMonth} Clothes)`,
          description: `${plan.audience} Includes ${plan.features.join(', ')}.`,
          price: String(plan.priceInr),
          priceCurrency: 'INR',
          url:
            plan.id === 'signature-60'
              ? `${origin}/60-clothes-monthly-laundry-plan-faridabad`
              : `${origin}/#plans`,
        })),
      ],
    },
  };

  const serviceNode = {
    '@type': 'Service',
    '@id': `${origin}/#service`,
    name: activePage
      ? activePage.navLabel
      : 'Monthly Garment-Count Laundry Subscription & Dry Cleaning',
    serviceType: 'Monthly Garment-Count Laundry Subscription & Dry Cleaning',
    provider: { '@id': `${origin}/#business` },
    areaServed: AREA_SERVED_LIST.map((place) => ({
      '@type': 'Place',
      name: place,
    })),
    hoursAvailable: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday',
      ],
      opens: '09:00',
      closes: '20:30',
    },
    additionalProperty: [
      {
        '@type': 'PropertyValue',
        name: 'Turnaround SLA',
        value: 'PT48H',
      },
      {
        '@type': 'PropertyValue',
        name: 'Washing Method',
        value: 'Separate-drum hygienic washing without mixing loads',
      },
    ],
  };

  const faqNode = {
    '@type': 'FAQPage',
    '@id': `${canonicalUrl}#faq`,
    mainEntity: faqsForSchema.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  const graphNodes: Record<string, unknown>[] = [localBusinessNode, serviceNode, faqNode];

  if (activePage) {
    graphNodes.push({
      '@type': 'BreadcrumbList',
      '@id': `${canonicalUrl}#breadcrumb`,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: SITE_CONTACT.brandName,
          item: `${origin}/`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: activePage.navLabel,
          item: canonicalUrl,
        },
      ],
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graphNodes,
  };
}

/**
 * Synchronizes document.title, meta description, OpenGraph, Twitter Cards, canonical URL, and JSON-LD for the active route.
 */
export function syncDocumentSeo(activePage: SeoLandingPageConfig | null): void {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;

  const title = activePage ? activePage.title : HOME_SEO_META.title;
  const description = activePage ? activePage.metaDescription : HOME_SEO_META.description;
  const canonicalUrl = `${window.location.origin}${window.location.pathname}`;

  document.title = title;

  const upsertMeta = (selector: string, attrName: 'name' | 'property', attrValue: string, content: string) => {
    let el = document.head.querySelector<HTMLMetaElement>(selector);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attrName, attrValue);
      document.head.appendChild(el);
    }
    el.setAttribute('content', content);
  };

  const socialImageUrl = `${window.location.origin}${SITE_IMAGES.heroAtelier}`;
  upsertMeta('meta[name="description"]', 'name', 'description', description);
  upsertMeta('meta[property="og:title"]', 'property', 'og:title', title);
  upsertMeta('meta[property="og:description"]', 'property', 'og:description', description);
  upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
  upsertMeta('meta[property="og:image"]', 'property', 'og:image', socialImageUrl);
  upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
  upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);
  upsertMeta('meta[name="twitter:image"]', 'name', 'twitter:image', socialImageUrl);

  let canonicalLink = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonicalLink) {
    canonicalLink = document.createElement('link');
    canonicalLink.setAttribute('rel', 'canonical');
    document.head.appendChild(canonicalLink);
  }
  canonicalLink.setAttribute('href', canonicalUrl);

  const schemaJson = JSON.stringify(buildJsonLdGraph(activePage, canonicalUrl));
  let ldScript = document.head.querySelector<HTMLScriptElement>(
    'script[type="application/ld+json"][data-seo-schema="primary"]'
  );
  if (!ldScript) {
    ldScript = document.createElement('script');
    ldScript.type = 'application/ld+json';
    ldScript.setAttribute('data-seo-schema', 'primary');
    document.head.appendChild(ldScript);
  }
  ldScript.textContent = schemaJson;
}
