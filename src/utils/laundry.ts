import type { SeoPageSlug } from '../data/seoPages';
import {
  BOOKING_PLAN_OPTIONS,
  GARMENT_GUIDE_ITEMS,
  MONTHLY_PLANS,
  SITE_CONTACT,
  type GarmentGuideItem,
  type MonthlyPlan,
  type PickupSlot,
  type PlanId,
} from '../data/siteContent';

export interface WeeklyLoadInput {
  shirtsAndTops: number;
  trousersAndJeans: number;
  kurtasAndDresses: number;
  otherEveryday: number;
}

export interface PlanRecommendation {
  weeklyTotal: number;
  monthlyTotal: number;
  recommendedPlan: MonthlyPlan;
  utilizationPercent: number;
  exceedsLargestPlan: boolean;
}

export interface BookingFormValues {
  name: string;
  mobile: string;
  address: string;
  planId: PlanId;
  slot: PickupSlot;
  pickupDate?: string;
}

export interface BookingValidationErrors {
  name?: string;
  mobile?: string;
  address?: string;
  pickupDate?: string;
  slot?: string;
}

export interface PickupDateOption {
  isoDate: string;
  shortLabel: string;
  dayLabel: string;
}

export interface AreaCheckResult {
  status: 'priority' | 'confirm' | 'empty';
  matchedZone?: string;
  matchedGuideSlug?: SeoPageSlug;
  matchedGuideLabel?: string;
  query: string;
  message: string;
}

/**
 * Formats a Date into local YYYY-MM-DD for HTML date inputs and stable storage.
 */
export function toLocalIsoDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Returns the next N upcoming pickup dates (Today, Tomorrow, and subsequent days).
 */
export function getUpcomingPickupDates(baseDate: Date = new Date(), count = 4): PickupDateOption[] {
  const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const results: PickupDateOption[] = [];

  for (let i = 0; i < count; i += 1) {
    const d = new Date(baseDate.getFullYear(), baseDate.getMonth(), baseDate.getDate() + i);
    const isoDate = toLocalIsoDate(d);
    const shortLabel = i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : weekdays[d.getDay()];
    const dayLabel = `${d.getDate()} ${months[d.getMonth()]}`;
    results.push({ isoDate, shortLabel, dayLabel });
  }
  return results;
}

/**
 * Formats an ISO YYYY-MM-DD pickup date into a human-friendly label (e.g. "Mon, 14 Dec 2026").
 */
export function formatPickupDateLabel(isoDate?: string): string {
  if (!isoDate || !/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return '';
  const [y, m, d] = isoDate.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  if (Number.isNaN(date.getTime())) return isoDate;
  const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${weekdays[date.getDay()]}, ${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
}

/**
 * Estimates monthly eligible everyday garment count (4 weeks) and selects the best-fitting plan.
 */
export function calculatePlanRecommendation(input: WeeklyLoadInput): PlanRecommendation {
  const safe = (n: number) => (Number.isFinite(n) ? Math.max(0, Math.round(n)) : 0);
  const weeklyTotal =
    safe(input.shirtsAndTops) +
    safe(input.trousersAndJeans) +
    safe(input.kurtasAndDresses) +
    safe(input.otherEveryday);

  const monthlyTotal = weeklyTotal * 4;

  let recommendedPlan: MonthlyPlan;
  if (monthlyTotal <= 30) {
    recommendedPlan = MONTHLY_PLANS[0]; // Smart 30
  } else if (monthlyTotal <= 60) {
    recommendedPlan = MONTHLY_PLANS[1]; // Signature 60
  } else {
    recommendedPlan = MONTHLY_PLANS[2]; // Household 100
  }

  const utilizationPercent = Math.min(
    100,
    Math.round((monthlyTotal / recommendedPlan.garmentsPerMonth) * 100)
  );

  return {
    weeklyTotal,
    monthlyTotal,
    recommendedPlan,
    utilizationPercent,
    exceedsLargestPlan: monthlyTotal > 100,
  };
}

/**
 * Normalizes an Indian mobile number input (strips spaces, dashes, optional +91/0 prefix).
 */
export function normalizeIndianMobile(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  return digits;
}

/**
 * Validates Step 1 (contact & pickup address) without silently substituting defaults.
 */
export function validateBookingForm(values: BookingFormValues): BookingValidationErrors {
  const errors: BookingValidationErrors = {};
  const trimmedName = values.name.trim();
  const normalizedMobile = normalizeIndianMobile(values.mobile);
  const trimmedAddress = values.address.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your name.';
  }

  if (!/^[6-9]\d{9}$/.test(normalizedMobile)) {
    errors.mobile = 'Enter a valid 10-digit Indian mobile number.';
  }

  if (trimmedAddress.length < 5) {
    errors.address = 'Enter your sector, society or pickup address in Faridabad.';
  }

  return errors;
}

/**
 * Validates Step 2 (pickup date & time slot) for the 3-step booking wizard.
 */
export function validateBookingSchedule(values: BookingFormValues): BookingValidationErrors {
  const errors: BookingValidationErrors = {};
  if (!values.pickupDate || !/^\d{4}-\d{2}-\d{2}$/.test(values.pickupDate)) {
    errors.pickupDate = 'Please choose a pickup date.';
  }
  if (!values.slot || !values.slot.trim()) {
    errors.slot = 'Please select a preferred time slot.';
  }
  return errors;
}

export function getPlanDisplayLabel(planId: PlanId): string {
  const match = BOOKING_PLAN_OPTIONS.find((item) => item.id === planId);
  return match ? match.label : 'Signature 60 — ₹2,999 / month';
}

/**
 * Builds the prefilled WhatsApp booking message including optional pickup date & slot.
 */
export function buildWhatsAppBookingMessage(values: BookingFormValues): string {
  const planLabel = getPlanDisplayLabel(values.planId);
  const formattedDate = formatPickupDateLabel(values.pickupDate);
  const lines = [
    'Hi Signature Laundry, I would like to book a pickup.',
    '',
    `Name: ${values.name.trim()}`,
    `Mobile: ${values.mobile.trim()}`,
    `Address: ${values.address.trim()}`,
    `Plan: ${planLabel}`,
  ];
  if (formattedDate) {
    lines.push(`Pickup date: ${formattedDate}`);
  }
  lines.push(`Preferred slot: ${values.slot}`, '', 'Please confirm availability and the next steps.');
  return lines.join('\n');
}

export function buildWhatsAppBookingUrl(values: BookingFormValues): string {
  const message = buildWhatsAppBookingMessage(values);
  return `${SITE_CONTACT.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export function buildDryCleaningQuoteMessage(items: string[], address?: string): string {
  const itemText = items.length > 0 ? items.join(', ') : 'Dry-cleaning / special-care garments';
  const lines = [
    'Hi Signature Laundry, I would like a quote for dry-cleaning / special-care garments.',
    '',
    `Items: ${itemText}`,
  ];
  if (address && address.trim().length > 0) {
    lines.push(`Area / Address: ${address.trim()}`);
  }
  lines.push('', 'Please share the rates and pickup availability.');
  return lines.join('\n');
}

export function buildDryCleaningQuoteUrl(items: string[], address?: string): string {
  return `${SITE_CONTACT.whatsappBaseUrl}?text=${encodeURIComponent(
    buildDryCleaningQuoteMessage(items, address)
  )}`;
}

export function buildAreaInquiryUrl(areaQuery: string): string {
  const cleanArea = areaQuery.trim() || 'Faridabad';
  const message = `Hi Signature Laundry, could you please confirm if doorstep pickup is available in ${cleanArea}, Faridabad?`;
  return `${SITE_CONTACT.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

const GREATER_FARIDABAD_SECTORS = new Set([
  '75', '76', '77', '78', '79', '80', '81', '82', '83', '84', '85', '86', '87', '88', '89',
]);

const CENTRAL_FARIDABAD_SECTORS = new Set([
  '14', '15', '16', '17', '21c', '28', '29', '31',
]);

const NEHARPAR_KEYWORDS = [
  'neharpar',
  'greater faridabad',
  'tigaon road',
  'park grandeura',
  'bptp',
  'princess park',
  'parklands',
  'omaxe',
  'puri pranayam',
  'puri amanvilas',
  'rps savana',
  'klj',
  'srs residency',
  'amolik',
  'sainik colony',
];

const CENTRAL_SURAJKUND_KEYWORDS = [
  'charmwood',
  'surajkund',
  'greenfields',
  'eros lakewood',
];

/**
 * Checks whether a Faridabad sector or society matches priority pickup zones.
 * Always keeps wording honest — confirms slot availability via WhatsApp.
 */
export function checkFaridabadArea(rawQuery: string): AreaCheckResult {
  const query = rawQuery.trim();
  if (!query) {
    return {
      status: 'empty',
      query: '',
      message: 'Enter your Faridabad sector or society to check priority pickup coverage.',
    };
  }

  const lower = query.toLowerCase();

  // Match explicit sector numbers like "Sector 79", "Sec 21C", "84", "sec-15"
  const sectorMatches = Array.from(lower.matchAll(/(?:sec(?:tor)?[\s\-]*)?(\d{1,2}c?)\b/g)).map(
    (m) => m[1]
  );

  for (const sec of sectorMatches) {
    if (GREATER_FARIDABAD_SECTORS.has(sec)) {
      return {
        status: 'priority',
        matchedZone: 'Greater Faridabad / Neharpar',
        matchedGuideSlug: '/laundry-service-greater-faridabad-neharpar',
        matchedGuideLabel: 'Greater Faridabad & Neharpar guide',
        query,
        message: `Sector ${sec.toUpperCase()} is in our priority Greater Faridabad / Neharpar zone. Share your address in the booking form and we will confirm an available pickup slot on WhatsApp.`,
      };
    }
    if (CENTRAL_FARIDABAD_SECTORS.has(sec)) {
      const is21C = sec === '21c';
      return {
        status: 'priority',
        matchedZone: is21C ? 'Sector 21C & Surajkund' : 'Central Faridabad',
        matchedGuideSlug: is21C
          ? '/laundry-service-sector-21c-surajkund-charmwood'
          : '/laundry-service-sector-14-15-16-faridabad',
        matchedGuideLabel: is21C
          ? 'Sector 21C & Surajkund guide'
          : 'Central Faridabad (Sectors 14–16) guide',
        query,
        message: `Sector ${sec.toUpperCase()} is in our priority ${
          is21C ? 'Sector 21C / Surajkund' : 'Central Faridabad'
        } pickup zone. Share your address in the booking form and we will confirm an available pickup slot on WhatsApp.`,
      };
    }
  }

  if (NEHARPAR_KEYWORDS.some((kw) => lower.includes(kw))) {
    return {
      status: 'priority',
      matchedZone: 'Greater Faridabad / Neharpar',
      matchedGuideSlug: '/laundry-service-greater-faridabad-neharpar',
      matchedGuideLabel: 'Greater Faridabad & Neharpar guide',
      query,
      message: `${query} falls within our priority Greater Faridabad / Neharpar service zone near Tigaon Road. Continue to the booking form and our team will confirm your pickup slot on WhatsApp.`,
    };
  }

  if (CENTRAL_SURAJKUND_KEYWORDS.some((kw) => lower.includes(kw))) {
    return {
      status: 'priority',
      matchedZone: 'Central Faridabad & Surajkund',
      matchedGuideSlug: '/laundry-service-sector-21c-surajkund-charmwood',
      matchedGuideLabel: 'Sector 21C, Surajkund & Charmwood guide',
      query,
      message: `${query} falls within our priority Sector 21C / Surajkund / Charmwood route. Continue to the booking form and our team will confirm your pickup slot on WhatsApp.`,
    };
  }

  return {
    status: 'confirm',
    query,
    message: `We are actively expanding routes across Faridabad. Message us on WhatsApp with "${query}" and our team will confirm whether doorstep pickup is currently available at your address.`,
  };
}

/**
 * Filters the garment-count guide by category and search query.
 */
export function filterGarmentGuide(
  category: 'all' | 'standard' | 'special',
  searchQuery: string
): GarmentGuideItem[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return GARMENT_GUIDE_ITEMS.filter((item) => {
    if (category !== 'all' && item.category !== category) {
      return false;
    }
    if (!normalizedQuery) {
      return true;
    }
    return (
      item.name.toLowerCase().includes(normalizedQuery) ||
      item.examples.toLowerCase().includes(normalizedQuery) ||
      item.countNote.toLowerCase().includes(normalizedQuery)
    );
  });
}
