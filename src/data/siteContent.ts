export type PlanId = 'trial-10' | 'smart-30' | 'signature-60' | 'household-100';

export type PickupSlot =
  | '8–10 AM'
  | '10–12 PM'
  | '12–2 PM'
  | '2–4 PM'
  | '4–6 PM'
  | '6–8 PM'
  | 'Morning'
  | 'Afternoon'
  | 'Evening';

export type TwoHourPickupSlot =
  | '8–10 AM'
  | '10–12 PM'
  | '12–2 PM'
  | '2–4 PM'
  | '4–6 PM'
  | '6–8 PM';

export interface MonthlyPlan {
  id: Exclude<PlanId, 'trial-10'>;
  name: string;
  priceInr: number;
  garmentsPerMonth: number;
  effectivePerGarment: string;
  pickupsPerMonth: number;
  pickupCopy: string;
  audience: string;
  features: string[];
  ctaLabel: string;
  recommended?: boolean;
}

export interface GarmentGuideItem {
  id: string;
  name: string;
  category: 'standard' | 'special';
  countNote: string;
  examples: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const SITE_CONTACT = {
  brandName: 'Signature Laundry',
  tagline: 'Monthly laundry plans, counted by the piece.',
  phoneDisplay: '+91 79827 28745',
  phoneHref: 'tel:+917982728745',
  whatsappDigits: '917982728745',
  whatsappBaseUrl: 'https://wa.me/917982728745',
  email: 'support@signaturelaundry.in',
  website: 'signaturelaundry.in',
  city: 'Faridabad',
  addressShort: 'Shop No. 4, Tigaon Road, Near Park Grandeura, Sector 82 / 86, Neharpar, Faridabad 121002',
  pinCode: '121002',
  hoursDisplay: 'Monday – Sunday · 9:00 AM – 8:30 PM',
} as const;

export const SITE_IMAGES = {
  logo: '/assets/aistudio/Gemini_Generated_Image_snx36esnx36esnx3_9e0e9660.png',
  heroAtelier: '/src/assets/images/hero_atelier_showcase_1797184007184.jpg',
  heroFolded: '/src/assets/images/crisp_hero_pressed_stack_1797182838720.jpg',
  steamIroning: '/src/assets/images/crisp_steam_press_studio_1797182839354.jpg',
  garmentSorting: '/src/assets/images/crisp_counted_garment_pack_1797182840169.jpg',
  specialCare: '/src/assets/images/crisp_dry_clean_rail_1797182837209.jpg',
} as const;

export const MONTHLY_PLANS: MonthlyPlan[] = [
  {
    id: 'smart-30',
    name: 'Smart 30',
    priceInr: 1599,
    garmentsPerMonth: 30,
    effectivePerGarment: '₹53.30',
    pickupsPerMonth: 2,
    pickupCopy: 'Up to two scheduled pickups per month, as per available slots',
    audience: 'For individuals with a regular, lighter laundry load.',
    features: [
      'Up to 30 eligible garments each month',
      'Separate-drum hygienic wash & steam iron',
      'Up to two scheduled doorstep pickups per month',
      '48-hour delivery & doorstep garment count',
    ],
    ctaLabel: 'Choose Smart 30',
  },
  {
    id: 'signature-60',
    name: 'Signature 60',
    priceInr: 2999,
    garmentsPerMonth: 60,
    effectivePerGarment: '₹49.98',
    pickupsPerMonth: 4,
    pickupCopy: 'Up to four scheduled pickups per month',
    audience: 'For couples, flatmates and small households with regular weekly laundry.',
    features: [
      'Up to 60 eligible garments each month',
      '2 free blazers or 1 blanket dry-clean included',
      'Separate-drum wash, steam iron & 48-hr delivery',
      'Up to four scheduled doorstep pickups per month',
    ],
    ctaLabel: 'Choose Signature 60',
    recommended: true,
  },
  {
    id: 'household-100',
    name: 'Household 100',
    priceInr: 4499,
    garmentsPerMonth: 100,
    effectivePerGarment: '₹44.99',
    pickupsPerMonth: 6,
    pickupCopy: 'Up to six scheduled pickups per month',
    audience: 'For households that have a larger regular laundry load.',
    features: [
      'Up to 100 eligible garments each month',
      '2 free blankets dry-clean included',
      'Separate-drum wash, steam iron & 48-hr delivery',
      'Up to six scheduled doorstep pickups per month',
    ],
    ctaLabel: 'Choose Household 100',
  },
];

export const TRIAL_OFFER = {
  id: 'trial-10' as const,
  name: '10-Garment Trial',
  priceInr: 399,
  garments: 10,
  kicker: 'New to Signature Laundry?',
  heading: 'Try the service before choosing a monthly plan.',
  description:
    'Start with 10 eligible everyday garments for ₹399. Experience our doorstep counting, separate-drum hygienic wash, steam-iron finish and crisp 48-hour delivery.',
  inclusions: [
    '10 eligible garments',
    'Separate wash & steam iron',
    '48-hour doorstep delivery',
  ],
  ctaLabel: 'Book the 10-Garment Trial',
  smallPrint:
    'Available for first-time customers in Faridabad. Upgrade to Signature 60 within 24 hours of trial delivery to get ₹200 off Month 1 (₹2,799).',
} as const;

export const BOOKING_PLAN_OPTIONS: Array<{ id: PlanId; label: string; shortLabel: string }> = [
  { id: 'trial-10', label: '10-Garment Trial — ₹399', shortLabel: '10-Garment Trial (₹399)' },
  { id: 'smart-30', label: 'Smart 30 — ₹1,599 / month', shortLabel: 'Smart 30 (₹1,599/mo)' },
  { id: 'signature-60', label: 'Signature 60 — ₹2,999 / month', shortLabel: 'Signature 60 (₹2,999/mo)' },
  { id: 'household-100', label: 'Household 100 — ₹4,499 / month', shortLabel: 'Household 100 (₹4,499/mo)' },
];

export interface BookingPlanCardMeta {
  id: PlanId;
  name: string;
  priceDisplay: string;
  subtitle: string;
  perkNote: string;
  tag?: string;
}

export const BOOKING_PLAN_CARDS: BookingPlanCardMeta[] = [
  {
    id: 'trial-10',
    name: '10-Garment Trial',
    priceDisplay: '₹399',
    subtitle: '10 clothes · First-time tryout',
    perkNote: '₹200 off Month 1 if you upgrade within 24 hrs',
    tag: 'First Order',
  },
  {
    id: 'smart-30',
    name: 'Smart 30',
    priceDisplay: '₹1,599 / mo',
    subtitle: '30 clothes · 2 pickups / mo',
    perkNote: 'Ideal for individuals · 48-hr delivery',
  },
  {
    id: 'signature-60',
    name: 'Signature 60',
    priceDisplay: '₹2,999 / mo',
    subtitle: '60 clothes · 4 pickups / mo',
    perkNote: 'Includes 2 free blazers or 1 blanket dry-clean',
    tag: 'Most Popular',
  },
  {
    id: 'household-100',
    name: 'Household 100',
    priceDisplay: '₹4,499 / mo',
    subtitle: '100 clothes · 6 pickups / mo',
    perkNote: 'Includes 2 free blankets dry-clean',
  },
];

export const BOOKING_TIME_SLOTS: Array<{
  id: TwoHourPickupSlot;
  label: string;
  period: 'morning' | 'midday' | 'evening';
}> = [
  { id: '8–10 AM', label: '8–10 AM', period: 'morning' },
  { id: '10–12 PM', label: '10–12 PM', period: 'morning' },
  { id: '12–2 PM', label: '12–2 PM', period: 'midday' },
  { id: '2–4 PM', label: '2–4 PM', period: 'midday' },
  { id: '4–6 PM', label: '4–6 PM', period: 'evening' },
  { id: '6–8 PM', label: '6–8 PM', period: 'evening' },
];

export const PICKUP_SLOTS: Array<{
  id: 'Morning' | 'Afternoon' | 'Evening';
  label: string;
  windowHint: string;
  shortWindowHint: string;
}> = [
  { id: 'Morning', label: 'Morning', windowHint: '9:00 AM – 12:30 PM', shortWindowHint: '9 AM – 12:30' },
  { id: 'Afternoon', label: 'Afternoon', windowHint: '1:00 PM – 4:30 PM', shortWindowHint: '1 – 4:30 PM' },
  { id: 'Evening', label: 'Evening', windowHint: '5:00 PM – 8:00 PM', shortWindowHint: '5 – 8 PM' },
];

export const HOW_IT_WORKS_STEPS = [
  {
    number: '01',
    title: 'Choose your plan',
    description: 'Select a monthly plan or start with the 10-garment trial.',
  },
  {
    number: '02',
    title: 'Schedule a pickup',
    description: 'Share your address and preferred pickup time. We will confirm an available slot.',
  },
  {
    number: '03',
    title: 'Count and process',
    description: 'Your garments are counted at pickup. The confirmed count is shared with you before separate-drum processing.',
  },
  {
    number: '04',
    title: 'Get your clothes back in 48 hours',
    description: 'We return your separately washed, crisp steam-ironed garments to your doorstep within 48 hours.',
  },
] as const;

export const GARMENT_GUIDE_ITEMS: GarmentGuideItem[] = [
  {
    id: 'shirts-tshirts',
    name: 'Shirts & T-shirts',
    category: 'standard',
    countNote: '1 garment each',
    examples: 'Formal shirts, casual cotton shirts, polo tees, everyday t-shirts',
  },
  {
    id: 'trousers-jeans',
    name: 'Trousers, jeans & bottoms',
    category: 'standard',
    countNote: '1 garment each',
    examples: 'Chinos, office trousers, denim jeans, joggers, shorts, leggings',
  },
  {
    id: 'kurtas-kurtis',
    name: 'Kurtas, kurtis & tops',
    category: 'standard',
    countNote: '1 garment each',
    examples: 'Everyday cotton kurtas, kurtis, tunics, blouses, casual tops',
  },
  {
    id: 'everyday-dresses',
    name: 'Everyday dresses & sleepwear',
    category: 'standard',
    countNote: '1 garment each',
    examples: 'Casual cotton dresses, pyjama tops or bottoms (counted per piece)',
  },
  {
    id: 'bedsheets-towels',
    name: 'Bedsheets & bath towels',
    category: 'special',
    countNote: 'Counted differently / confirmed at pickup',
    examples: 'Single or double bedsheets, bath towels, heavy cotton linens',
  },
  {
    id: 'heavy-winter',
    name: 'Heavy winterwear & hoodies',
    category: 'special',
    countNote: 'Counted differently or quoted separately',
    examples: 'Thick hoodies, heavy sweaters, fleece pullovers, jackets',
  },
  {
    id: 'blankets-quilts',
    name: 'Blankets, quilts & curtains',
    category: 'special',
    countNote: 'Quoted separately',
    examples: 'Comforters, razais, heavy blankets, window curtains, household fabrics',
  },
  {
    id: 'delicates-dryclean',
    name: 'Delicate & dry-clean-only fabrics',
    category: 'special',
    countNote: 'Quoted separately',
    examples: 'Silk sarees, embroidered occasion wear, suits, blazers, coats',
  },
];

export const DRY_CLEANING_ITEMS = [
  'Suits, blazers and coats',
  'Sarees and occasion wear',
  'Jackets and delicate garments',
  'Blankets and quilts',
  'Curtains and other household fabrics',
] as const;

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'how-monthly-works',
    question: 'How does a monthly garment plan work?',
    answer:
      'Choose a plan with a monthly garment allowance. We count eligible garments at pickup and deduct the confirmed number from your plan balance.',
  },
  {
    id: 'based-on-weight',
    question: 'Is the plan based on weight?',
    answer:
      'No. The plans are based on the number of eligible garments, not kilograms.',
  },
  {
    id: 'extra-garments',
    question: 'What happens if I have more garments than my plan includes?',
    answer:
      'Any garments above your remaining allowance are confirmed and quoted with you on WhatsApp before processing.',
  },
  {
    id: 'do-all-count-as-one',
    question: 'Do all clothes count as one garment?',
    answer:
      'Most everyday clothing items count as one. Bulky items, household linen and special-care garments may count differently or be charged separately. Check the garment-count guide before booking.',
  },
  {
    id: 'pickup-frequency',
    question: 'How often can I schedule a pickup?',
    answer:
      'Pickup frequency depends on your plan and available slots. Current plans include up to two pickups per month for Smart 30, four for Signature 60 and six for Household 100.',
  },
  {
    id: 'delivery-time',
    question: 'When will my clothes be delivered?',
    answer:
      'Standard turnaround is 48 hours from doorstep pickup, with your exact delivery window confirmed on WhatsApp when your pickup slot is scheduled.',
  },
  {
    id: 'pause-cancel',
    question: 'Can I pause or cancel my monthly plan?',
    answer:
      'Contact us on WhatsApp at +91 79827 28745 for our current pause, cancellation and refund terms before activating your monthly plan.',
  },
  {
    id: 'how-to-book',
    question: 'How do I book?',
    answer:
      'Choose a plan and use the booking form on this page, or message us directly on WhatsApp. Our team will confirm your address, pickup slot and plan details.',
  },
];

export const PRIORITY_AREA_GROUPS = [
  {
    region: 'Greater Faridabad / Neharpar (Sectors 75–89)',
    sectors: ['Sector 75', 'Sector 76', 'Sector 77', 'Sector 78', 'Sector 79', 'Sector 81', 'Sector 82', 'Sector 83', 'Sector 84', 'Sector 85', 'Sector 86', 'Sector 87', 'Sector 88', 'Sector 89'],
    summary:
      'Priority doorstep pickup from our Tigaon Road studio across Park Grandeura, Puri Pranayam, BPTP Princess Park, Omaxe Heights, RPS Savana and Sectors 75–89.',
  },
  {
    region: 'Central Faridabad, Sector 21C & Surajkund',
    sectors: ['Sector 14', 'Sector 15', 'Sector 16', 'Sector 17', 'Sector 21C', 'Sector 28', 'Sector 29', 'Sector 31', 'Charmwood Village', 'Surajkund'],
    summary:
      'Scheduled pickups across Sectors 14, 15, 16, 21C, Charmwood Village and Surajkund with 48-hour delivery.',
  },
] as const;
