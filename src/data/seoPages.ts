import type { PlanId } from './siteContent';

export type SeoPageSlug =
  | '/laundry-service-greater-faridabad-neharpar'
  | '/laundry-service-sector-14-15-16-faridabad'
  | '/laundry-service-sector-21c-surajkund-charmwood'
  | '/60-clothes-monthly-laundry-plan-faridabad'
  | '/399-trial-laundry-pickup-faridabad'
  | '/blanket-blazer-dry-cleaning-faridabad';

export interface SeoLandingPageConfig {
  slug: SeoPageSlug;
  navLabel: string;
  categoryLabel: string;
  title: string;
  metaDescription: string;
  kicker: string;
  headline: string;
  headlineAccent: string;
  intro: string;
  directAnswerTitle: string;
  directAnswerCopy: string;
  highlights: Array<{ label: string; value: string; detail: string }>;
  coveredAreas: string[];
  coveredAreasHeading: string;
  defaultPlanId: PlanId;
  defaultAddressHint: string;
  isDryCleaningFocus?: boolean;
  faqs: Array<{ question: string; answer: string }>;
}

export const SEO_LANDING_PAGES: SeoLandingPageConfig[] = [
  {
    slug: '/laundry-service-greater-faridabad-neharpar',
    navLabel: 'Greater Faridabad & Neharpar (Sectors 75–89)',
    categoryLabel: 'Hyper-Local Zone',
    title: 'Laundry Service in Greater Faridabad & Neharpar (Sectors 75–89) | Signature Laundry',
    metaDescription:
      'Doorstep laundry pickup across Sectors 75–89, Park Grandeura, Puri Pranayam, BPTP Princess Park & Omaxe Heights. 60 clothes @ ₹2,999/mo or 10-cloth trial @ ₹399.',
    kicker: 'Greater Faridabad · Neharpar (Sectors 75–89)',
    headline: 'Doorstep laundry in Greater Faridabad,',
    headlineAccent: 'counted at your gate.',
    intro:
      'Operating directly from Tigaon Road (near Sector 82 & 86), Signature Laundry serves high-rise societies across Neharpar with transparent per-piece monthly passes, separate-drum hygienic washing, and crisp 48-hour steam-ironed delivery.',
    directAnswerTitle: 'Greater Faridabad & Neharpar Quick Summary',
    directAnswerCopy:
      'Signature Laundry on Tigaon Road (Near Park Grandeura, Sector 82/86, Faridabad 121002) provides doorstep laundry pickup and 48-hour steam-ironed delivery across Sectors 75 to 89 in Greater Faridabad, including Park Grandeura, Puri Pranayam, BPTP Princess Park, Omaxe Heights, and RPS Savana. Plans start at ₹399 for a 10-cloth trial and ₹2,999/month for 60 clothes.',
    highlights: [
      {
        label: 'Store proximity',
        value: 'Tigaon Road',
        detail: 'Located minutes from Sector 82, Sector 86 & Park Grandeura for dependable pickups.',
      },
      {
        label: 'Turnaround SLA',
        value: '48 Hours',
        detail: 'Washed separately in hygienic drums and returned crisp, steam-ironed and folded.',
      },
      {
        label: 'Flagship pass',
        value: '₹2,999 / mo',
        detail: '60 everyday clothes + 2 free blazers or 1 blanket dry-clean included.',
      },
    ],
    coveredAreasHeading: 'Societies & sectors served in Greater Faridabad',
    coveredAreas: [
      'Park Grandeura (Sector 82)',
      'Puri Pranayam (Sector 82–85)',
      'BPTP Princess Park (Sector 86)',
      'Omaxe Heights (Sector 86)',
      'RPS Savana (Sector 88)',
      'Puri Amanvilas & BPTP Parklands',
      'Sector 75, 76, 77, 78, 79',
      'Sector 81, 82, 83, 84, 85',
      'Sector 86, 87, 88, 89',
    ],
    defaultPlanId: 'signature-60',
    defaultAddressHint: 'Sector 82 / Neharpar, Greater Faridabad',
    faqs: [
      {
        question: 'Do you pick up directly from towers inside Park Grandeura, Puri Pranayam and BPTP Princess Park?',
        answer:
          'Yes. Because our processing studio is on Tigaon Road right beside Sectors 82 and 86, we run regular morning, afternoon and evening doorstep pickups across Park Grandeura, Puri Pranayam, BPTP Princess Park, Omaxe Heights, RPS Savana and surrounding Neharpar sectors.',
      },
      {
        question: 'Are clothes from different households mixed in the same wash?',
        answer:
          'No. Every customer order is counted transparently at pickup and washed separately in hygienic drums without mixing with other households.',
      },
      {
        question: 'Can I test the service before buying a monthly pass?',
        answer:
          'Yes. First-time customers in Greater Faridabad can book our 10-Garment Trial for ₹399 with wash, steam iron and 48-hour doorstep delivery.',
      },
    ],
  },
  {
    slug: '/laundry-service-sector-14-15-16-faridabad',
    navLabel: 'Central Faridabad (Sectors 14, 15 & 16)',
    categoryLabel: 'Hyper-Local Zone',
    title: 'Laundry & Dry Cleaning in Sector 14, 15 & 16 Faridabad | Signature Laundry',
    metaDescription:
      'Premium doorstep laundry & dry cleaning in Sector 14, 15 & 16 Faridabad. Flat per-cloth monthly passes (60 clothes @ ₹2,999/mo), separate wash & 48-hr delivery.',
    kicker: 'Central Faridabad · Sectors 14, 15 & 16',
    headline: 'Per-piece monthly laundry for',
    headlineAccent: 'Sectors 14, 15 & 16.',
    intro:
      'Skip unreliable local ironing carts and opaque per-kilo billing. Signature Laundry brings scheduled doorstep pickup, separate hygienic wash cycles, and boutique-grade steam pressing straight to Central Faridabad homes.',
    directAnswerTitle: 'Central Faridabad Service Summary',
    directAnswerCopy:
      'Signature Laundry provides scheduled doorstep laundry pickup, steam ironing, and blazer/blanket dry cleaning across Sector 14, Sector 15, Sector 16, Sector 17, Sector 28 and Sector 29 in Central Faridabad. Customers can choose the ₹399 10-cloth trial or monthly garment passes starting at ₹1,599/month.',
    highlights: [
      {
        label: 'No weight billing',
        value: 'Per-Piece',
        detail: 'Counted transparently at your doorstep so your monthly budget stays predictable.',
      },
      {
        label: 'Hygienic care',
        value: 'Separate Wash',
        detail: 'Each family’s clothes are washed in dedicated drums and steam-pressed to finish.',
      },
      {
        label: 'Family option',
        value: '100 Clothes',
        detail: 'Household 100 Pass (₹4,499/mo) includes 6 monthly pickups & 2 free blankets dry-clean.',
      },
    ],
    coveredAreasHeading: 'Central Faridabad neighbourhoods covered',
    coveredAreas: [
      'Sector 14 Faridabad',
      'Sector 15 & 15A Faridabad',
      'Sector 16 & 16A Faridabad',
      'Sector 17 Faridabad',
      'Sector 28 & Sector 29',
      'Sector 31 Faridabad',
    ],
    defaultPlanId: 'signature-60',
    defaultAddressHint: 'Sector 15, Faridabad',
    faqs: [
      {
        question: 'How does doorstep pickup work in Sector 14, 15 and 16?',
        answer:
          'Choose a Morning, Afternoon or Evening slot on our booking form or WhatsApp (+91 79827 28745). Our rider confirms the slot, counts your garments at your doorstep, and returns them washed and steam-ironed within 48 hours.',
      },
      {
        question: 'Do you also dry-clean blazers, silk sarees and winter blankets in Sector 15?',
        answer:
          'Yes. Signature 60 includes 2 free blazers or 1 blanket dry-clean each month, Household 100 includes 2 free blankets dry-clean, and standalone dry-cleaning quotes are confirmed on WhatsApp before pickup.',
      },
    ],
  },
  {
    slug: '/laundry-service-sector-21c-surajkund-charmwood',
    navLabel: 'Sector 21C, Surajkund & Charmwood Village',
    categoryLabel: 'Hyper-Local Zone',
    title: 'Doorstep Laundry in Sector 21C, Surajkund & Charmwood | Signature Laundry',
    metaDescription:
      'Scheduled doorstep laundry pickup & steam ironing in Sector 21C, Surajkund and Charmwood Village, Faridabad. 60 clothes @ ₹2,999/mo or try 10 clothes @ ₹399.',
    kicker: 'Faridabad · Sector 21C, Surajkund & Charmwood',
    headline: 'Effortless weekly laundry across',
    headlineAccent: 'Sector 21C & Surajkund.',
    intro:
      'Built for working professionals and families in Sector 21C, Charmwood Village, and Surajkund Road who want crisp office shirts, clean everyday wear, and transparent monthly garment allowances without weekend laundry chores.',
    directAnswerTitle: 'Sector 21C, Surajkund & Charmwood Summary',
    directAnswerCopy:
      'Signature Laundry serves Sector 21C, Charmwood Village, and Surajkund in Faridabad with scheduled doorstep laundry pickup, separate-drum washing, steam ironing, and 48-hour delivery. Monthly plans start at ₹1,599 for 30 clothes, with a ₹399 trial for 10 clothes.',
    highlights: [
      {
        label: 'Starter trial',
        value: '₹399 / 10 pcs',
        detail: 'Experience our wash, steam-iron finish and 48-hour delivery before subscribing.',
      },
      {
        label: 'Office wear ready',
        value: 'Steam Pressed',
        detail: 'Crisp collars, smooth pleats and zero damp smell on formal shirts and trousers.',
      },
      {
        label: 'Scheduled slots',
        value: '7 Days Open',
        detail: 'Open Monday to Sunday, 9:00 AM – 8:30 PM with WhatsApp slot confirmation.',
      },
    ],
    coveredAreasHeading: 'Residential belts covered on this route',
    coveredAreas: [
      'Sector 21C Faridabad',
      'Sector 21A, 21B & 21D',
      'Charmwood Village',
      'Surajkund Road Societies',
      'Eros Lakewood & Kenwood Towers',
      'Greenfields & Nearby Enclaves',
    ],
    defaultPlanId: 'signature-60',
    defaultAddressHint: 'Sector 21C / Charmwood Village, Faridabad',
    faqs: [
      {
        question: 'Can I schedule weekend pickups in Sector 21C or Charmwood Village?',
        answer:
          'Yes. Signature Laundry operates Monday to Sunday from 9:00 AM to 8:30 PM, with Morning, Afternoon and Evening slots confirmed via WhatsApp.',
      },
      {
        question: 'Which monthly pass fits a 2-person flat in Surajkund or Sector 21C?',
        answer:
          'Most couples and flatmates choose Signature 60 (₹2,999/month for 60 clothes and up to 4 scheduled pickups), while solo professionals often start with Smart 30 (₹1,599/month).',
      },
    ],
  },
  {
    slug: '/60-clothes-monthly-laundry-plan-faridabad',
    navLabel: 'Signature 60 Pass (₹2,999/Mo)',
    categoryLabel: 'Monthly Subscription',
    title: '60 Clothes Monthly Laundry Plan in Faridabad @ ₹2,999 | Signature Laundry',
    metaDescription:
      'Get 60 washed & steam-ironed clothes every month in Faridabad for ₹2,999 + 2 free blazers or 1 blanket dry-clean. 4 doorstep pickups, separate wash & 48-hr delivery.',
    kicker: 'Flagship Monthly Pass · Faridabad',
    headline: '60 crisp clothes every month.',
    headlineAccent: '₹2,999 flat.',
    intro:
      'Our most popular monthly laundry pass for couples, flatmates, and busy Faridabad households. Enjoy up to 60 washed and steam-ironed everyday clothes, four scheduled doorstep pickups, separate-drum washing, and complimentary monthly dry cleaning.',
    directAnswerTitle: 'Signature 60 Monthly Pass Facts',
    directAnswerCopy:
      'The Signature 60 Pass from Signature Laundry Faridabad costs ₹2,999 per month and includes up to 60 washed and steam-ironed everyday garments (approx. ₹49.98 per piece), up to 4 scheduled doorstep pickups, separate hygienic washing, 48-hour delivery, plus 2 free blazers or 1 blanket dry-clean.',
    highlights: [
      {
        label: 'Monthly allowance',
        value: '60 Clothes',
        detail: 'Effective average of approx. ₹49.98 per washed and steam-ironed garment.',
      },
      {
        label: 'Bonus dry-clean',
        value: '2 Blazers / 1 Blanket',
        detail: 'Complimentary monthly dry-cleaning included inside the Signature 60 Pass.',
      },
      {
        label: 'Pickup rhythm',
        value: '4 Pickups / Mo',
        detail: 'Ideal weekly pickup cadence with 48-hour doorstep delivery across Faridabad.',
      },
    ],
    coveredAreasHeading: 'What is included inside Signature 60',
    coveredAreas: [
      'Up to 60 everyday garments (shirts, tees, trousers, jeans, kurtas, tops)',
      'Separate-drum hygienic washing (never mixed with other orders)',
      'Professional steam ironing and crisp folding',
      '2 free blazers or 1 blanket dry-clean every month',
      'Up to 4 scheduled doorstep pickups across Faridabad',
      'Transparent garment count confirmed at your doorstep',
    ],
    defaultPlanId: 'signature-60',
    defaultAddressHint: 'Sector 82 / 86 / 15, Faridabad',
    faqs: [
      {
        question: 'How does the free blazer or blanket dry-clean work on Signature 60?',
        answer:
          'Active Signature 60 subscribers can include either 2 blazers or 1 blanket for dry cleaning during their monthly cycle at no additional charge. Simply mention it when scheduling your pickup on WhatsApp.',
      },
      {
        question: 'What if I send slightly more than 60 clothes in a month?',
        answer:
          'Any garments beyond your 60-piece monthly balance are counted and confirmed with you transparently on WhatsApp before processing.',
      },
    ],
  },
  {
    slug: '/399-trial-laundry-pickup-faridabad',
    navLabel: '₹399 Trial (10 Clothes)',
    categoryLabel: 'First-Time Offer',
    title: '₹399 Trial Laundry Pickup in Faridabad (10 Clothes) | Signature Laundry',
    metaDescription:
      'Try Signature Laundry in Faridabad for ₹399: 10 everyday clothes washed separately, steam-ironed, and delivered to your doorstep in 48 hours. Zero commitment.',
    kicker: 'First-Time Customer Trial · Faridabad',
    headline: 'Try 10 clothes for ₹399.',
    headlineAccent: 'Delivered crisp in 48 hours.',
    intro:
      'New to per-piece monthly laundry? Test our doorstep counting, separate-drum hygienic wash, and boutique steam-iron finish on 10 everyday garments for a flat ₹399—with zero subscription lock-in.',
    directAnswerTitle: '₹399 10-Garment Trial Summary',
    directAnswerCopy:
      'First-time customers in Faridabad can book Signature Laundry’s 10-Garment Trial for ₹399, covering 10 everyday clothes washed separately, steam-ironed, and delivered to the doorstep within 48 hours. Customers who upgrade to the ₹2,999 Signature 60 Pass within 24 hours of trial delivery receive ₹200 off Month 1 (₹2,799).',
    highlights: [
      {
        label: 'Flat trial price',
        value: '₹399 Total',
        detail: '10 eligible everyday clothes washed and steam-ironed—just ₹39.90 per piece.',
      },
      {
        label: 'Turnaround time',
        value: '48 Hours',
        detail: 'Scheduled doorstep pickup and crisp, ready-to-wear delivery back home.',
      },
      {
        label: 'Upgrade benefit',
        value: '₹200 Cashback',
        detail: 'Upgrade to Signature 60 within 24 hrs of trial delivery for ₹2,799 in Month 1.',
      },
    ],
    coveredAreasHeading: 'Eligible items for your 10-Garment Trial',
    coveredAreas: [
      'Formal & casual cotton shirts',
      'T-shirts & polo shirts',
      'Trousers, chinos & denim jeans',
      'Everyday kurtas, kurtis & tops',
      'Shorts, leggings & casual dresses',
      'Doorstep pickup across Neharpar & Central Faridabad',
    ],
    defaultPlanId: 'trial-10',
    defaultAddressHint: 'Park Grandeura / Puri Pranayam / Sector 82, Faridabad',
    faqs: [
      {
        question: 'Is there any automatic renewal after the ₹399 trial?',
        answer:
          'No. The ₹399 trial is a one-time first-order experience with zero lock-in. You only subscribe to a monthly pass if you love the quality.',
      },
      {
        question: 'How do I claim the ₹200 upgrade cashback on Signature 60?',
        answer:
          'When your 10 trial garments are delivered, simply reply on WhatsApp within 24 hours to activate the Signature 60 Pass and your first month will be billed at ₹2,799 instead of ₹2,999.',
      },
    ],
  },
  {
    slug: '/blanket-blazer-dry-cleaning-faridabad',
    navLabel: 'Blanket & Blazer Dry Cleaning',
    categoryLabel: 'Special Garment Care',
    title: 'Blanket, Blazer & Saree Dry Cleaning in Faridabad | Signature Laundry',
    metaDescription:
      'Fabric-safe dry cleaning for blazers, suits, heavy blankets, quilts & silk sarees in Faridabad with doorstep pickup. Transparent WhatsApp quotes before processing.',
    kicker: 'Special-Care & Dry Cleaning · Faridabad',
    headline: 'Precision dry cleaning for',
    headlineAccent: 'blazers, sarees & blankets.',
    intro:
      'Structured suits, embroidered occasion wear, winter coats, and heavy quilts deserve fabric-appropriate solvents and controlled steam finishing—not rough machine washes. Request a transparent quote on WhatsApp with doorstep pickup across Faridabad.',
    directAnswerTitle: 'Faridabad Dry Cleaning Quick Facts',
    directAnswerCopy:
      'Signature Laundry (Tigaon Road, Neharpar, Faridabad 121002) offers doorstep dry cleaning for suits, blazers, coats, silk sarees, heavy blankets, quilts and curtains across Faridabad. Monthly subscribers on Signature 60 receive 2 free blazers or 1 blanket dry-clean, and Household 100 includes 2 free blankets dry-clean.',
    highlights: [
      {
        label: 'Tailored wear',
        value: 'Suits & Blazers',
        detail: 'Collar-safe solvent care and crisp structure-preserving steam finishing.',
      },
      {
        label: 'Winter textiles',
        value: 'Blankets & Quilts',
        detail: 'Deep sanitised cleaning and thorough drying for single and double razais.',
      },
      {
        label: 'Pass member perk',
        value: 'Included Free',
        detail: 'Signature 60 includes 2 blazers or 1 blanket; Household 100 includes 2 blankets.',
      },
    ],
    coveredAreasHeading: 'Special-care garments we dry-clean',
    coveredAreas: [
      'Suits, blazers, tuxedos & structured coats',
      'Silk sarees, lehengas & embroidered occasion wear',
      'Winter jackets, woollen overcoats & delicate knits',
      'Single & double blankets, comforters & quilts',
      'Window curtains & heavy household drapes',
      'Doorstep pickup across Neharpar, Sector 14–16 & 21C',
    ],
    defaultPlanId: 'signature-60',
    defaultAddressHint: 'Sector 82 / 86 / 15, Faridabad',
    isDryCleaningFocus: true,
    faqs: [
      {
        question: 'How do I know the exact dry-cleaning price before handing over my blazer or blanket?',
        answer:
          'Message us or submit our quick Dry-Cleaning Quote selector. We share clear item-wise rates on WhatsApp and confirm your approval before processing.',
      },
      {
        question: 'Can I send dry-cleaning items along with my monthly laundry pickup?',
        answer:
          'Yes. You can hand over dry-cleaning garments during any scheduled pickup—and if you are on Signature 60 or Household 100, your included monthly blazer/blanket allowance applies automatically.',
      },
    ],
  },
];
