import type { ZeroTypingAreaChip } from "./whatsappBooking";

export interface DryCleanRateItem {
  item: string;
  category: "Suits & Blazers" | "Sarees & Occasion" | "Winter & Bedding" | "Curtains & Linens";
  rateRange: string;
  turnaround: string;
  careNote: string;
}

export const DRY_CLEAN_RATE_CARD: DryCleanRateItem[] = [
  {
    item: "Formal Shirt / Trouser (Dry Clean)",
    category: "Suits & Blazers",
    rateRange: "₹120 – ₹150",
    turnaround: "48–72 hrs",
    careNote: "Collar spot-treatment & structured hanger finish",
  },
  {
    item: "Blazer / Nehru Jacket",
    category: "Suits & Blazers",
    rateRange: "₹250 – ₹320",
    turnaround: "72 hrs",
    careNote: "Solvent clean, lining care & shoulder steam press",
  },
  {
    item: "2-Piece Business Suit",
    category: "Suits & Blazers",
    rateRange: "₹350 – ₹450",
    turnaround: "72 hrs",
    careNote: "Protective garment bag return",
  },
  {
    item: "Silk / Banarasi / Zari Saree",
    category: "Sarees & Occasion",
    rateRange: "₹250 – ₹400",
    turnaround: "72 hrs",
    careNote: "Low-moisture solvent & tissue-interleaved fold",
  },
  {
    item: "Embroidered Suit / Lehenga",
    category: "Sarees & Occasion",
    rateRange: "₹450 – ₹900",
    turnaround: "72–96 hrs",
    careNote: "Quote confirmed after embroidery inspection",
  },
  {
    item: "Single Blanket / Light Quilt",
    category: "Winter & Bedding",
    rateRange: "₹250 – ₹320",
    turnaround: "72 hrs",
    careNote: "Deep sanitize & full airflow drying",
  },
  {
    item: "Double Heavy Mink Blanket / Razai",
    category: "Winter & Bedding",
    rateRange: "₹380 – ₹500",
    turnaround: "72 hrs",
    careNote: "Sealed storage fold ready for cupboard",
  },
  {
    item: "Window / Door Curtain (Per Panel)",
    category: "Curtains & Linens",
    rateRange: "₹150 – ₹240",
    turnaround: "72 hrs",
    careNote: "Dust extraction, ring-safe wash & steam press",
  },
];

export type CoverageZoneFilter =
  | "All Zones"
  | "Greater Faridabad (Neharpar)"
  | "Central & Established Faridabad"
  | "Surajkund & North Faridabad Belt";

export interface FaridabadLocationEntry {
  name: string;
  sectorOrBelt: string;
  zone: Exclude<CoverageZoneFilter, "All Zones">;
  areaChip: ZeroTypingAreaChip;
  pickupCadence: string;
  keywords: string[];
}

export const FARIDABAD_COVERAGE_DIRECTORY: FaridabadLocationEntry[] = [
  {
    name: "Park Grandeura",
    sectorOrBelt: "Sector 82, Neharpar",
    zone: "Greater Faridabad (Neharpar)",
    areaChip: "Greater Faridabad (Sec 75–89)",
    pickupCadence: "Daily morning & evening loop (48h delivery)",
    keywords: ["82", "bptp", "tigaon", "neharpar", "grandeura"],
  },
  {
    name: "Puri Pranayam",
    sectorOrBelt: "Sector 82 / 85, Neharpar",
    zone: "Greater Faridabad (Neharpar)",
    areaChip: "Greater Faridabad (Sec 75–89)",
    pickupCadence: "Daily morning & evening loop (48h delivery)",
    keywords: ["82", "85", "puri", "pranayam", "neharpar"],
  },
  {
    name: "BPTP Princess Park",
    sectorOrBelt: "Sector 86, Neharpar",
    zone: "Greater Faridabad (Neharpar)",
    areaChip: "Greater Faridabad (Sec 75–89)",
    pickupCadence: "Daily morning & evening loop (48h delivery)",
    keywords: ["86", "bptp", "princess park", "tigaon", "neharpar"],
  },
  {
    name: "Omaxe Heights",
    sectorOrBelt: "Sector 86, Neharpar",
    zone: "Greater Faridabad (Neharpar)",
    areaChip: "Greater Faridabad (Sec 75–89)",
    pickupCadence: "Daily morning & evening loop (48h delivery)",
    keywords: ["86", "omaxe", "heights", "neharpar"],
  },
  {
    name: "RPS Savana",
    sectorOrBelt: "Sector 88, Greater Faridabad",
    zone: "Greater Faridabad (Neharpar)",
    areaChip: "Greater Faridabad (Sec 75–89)",
    pickupCadence: "Daily morning & evening loop (48h delivery)",
    keywords: ["88", "rps", "savana", "neharpar"],
  },
  {
    name: "Puri Amanvilas & Vipul Plaza Belt",
    sectorOrBelt: "Sector 89 / Sector 81",
    zone: "Greater Faridabad (Neharpar)",
    areaChip: "Greater Faridabad (Sec 75–89)",
    pickupCadence: "Daily morning & evening loop (48h delivery)",
    keywords: ["81", "89", "amanvilas", "vipul", "parklands"],
  },
  {
    name: "BPTP Parklands & Resort",
    sectorOrBelt: "Sector 75, 76 & 84",
    zone: "Greater Faridabad (Neharpar)",
    areaChip: "Greater Faridabad (Sec 75–89)",
    pickupCadence: "Daily pickup route (48h delivery)",
    keywords: ["75", "76", "84", "parklands", "bptp", "discovery"],
  },
  {
    name: "KLJ Platinum Plus & Era Belt",
    sectorOrBelt: "Sector 77, 78 & 79",
    zone: "Greater Faridabad (Neharpar)",
    areaChip: "Greater Faridabad (Sec 75–89)",
    pickupCadence: "Daily pickup route (48h delivery)",
    keywords: ["77", "78", "79", "klj", "world street", "omaxe world street"],
  },
  {
    name: "Sector 14 & Sector 15 Market",
    sectorOrBelt: "Central Faridabad",
    zone: "Central & Established Faridabad",
    areaChip: "Central Faridabad (Sec 14–21C)",
    pickupCadence: "Scheduled morning & evening pickup (48h delivery)",
    keywords: ["14", "15", "central", "huda", "sector 14", "sector 15"],
  },
  {
    name: "Sector 16 & Sector 17",
    sectorOrBelt: "Central Faridabad",
    zone: "Central & Established Faridabad",
    areaChip: "Central Faridabad (Sec 14–21C)",
    pickupCadence: "Scheduled morning & evening pickup (48h delivery)",
    keywords: ["16", "17", "16a", "central"],
  },
  {
    name: "Sector 21C & Sector 21D",
    sectorOrBelt: "Central / Badkhal Belt",
    zone: "Central & Established Faridabad",
    areaChip: "Central Faridabad (Sec 14–21C)",
    pickupCadence: "Scheduled doorstep pickup (48h delivery)",
    keywords: ["21c", "21d", "21", "badkhal", "asian hospital"],
  },
  {
    name: "Sector 28, 29, 30 & 31",
    sectorOrBelt: "Mathura Road Corridor",
    zone: "Central & Established Faridabad",
    areaChip: "Central Faridabad (Sec 14–21C)",
    pickupCadence: "Scheduled doorstep pickup (48h delivery)",
    keywords: ["28", "29", "30", "31", "mewala", "mathura road"],
  },
  {
    name: "Charmwood Village & Eros Garden",
    sectorOrBelt: "Surajkund Road",
    zone: "Surajkund & North Faridabad Belt",
    areaChip: "South / NIT / Surajkund",
    pickupCadence: "Scheduled 48-hour Surajkund loop",
    keywords: ["charmwood", "eros", "surajkund", "39"],
  },
  {
    name: "Greenfields Colony",
    sectorOrBelt: "NHPC / North Faridabad",
    zone: "Surajkund & North Faridabad Belt",
    areaChip: "South / NIT / Surajkund",
    pickupCadence: "Scheduled 48-hour north corridor loop",
    keywords: ["greenfields", "nhpc", "42", "43"],
  },
  {
    name: "Ashoka Enclave & Sector 37 / 46",
    sectorOrBelt: "North Faridabad",
    zone: "Surajkund & North Faridabad Belt",
    areaChip: "South / NIT / Surajkund",
    pickupCadence: "Scheduled 48-hour doorstep pickup",
    keywords: ["ashoka", "37", "46", "35", "kanishka"],
  },
];

export function filterFaridabadCoverage(
  query: string,
  zoneFilter: CoverageZoneFilter
): FaridabadLocationEntry[] {
  const normalizedQuery = query.trim().toLowerCase();
  return FARIDABAD_COVERAGE_DIRECTORY.filter((entry) => {
    if (zoneFilter !== "All Zones" && entry.zone !== zoneFilter) {
      return false;
    }
    if (!normalizedQuery) {
      return true;
    }
    const haystack = [
      entry.name,
      entry.sectorOrBelt,
      entry.zone,
      ...entry.keywords,
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(normalizedQuery);
  });
}

export interface LocalReview {
  id: string;
  residentName: string;
  neighborhood: string;
  planUsed: string;
  quote: string;
}

export const LOCAL_FARIDABAD_REVIEWS: LocalReview[] = [
  {
    id: "rev-park-grandeura",
    residentName: "Ananya Mehta",
    neighborhood: "Park Grandeura, Sector 82",
    planUsed: "60-Cloth Monthly Pass",
    quote:
      "We switched from a per-kg laundry where wet jeans kept inflating the bill. Counting pieces at our door takes 30 seconds and shirts come back steam-pressed inside 48 hours.",
  },
  {
    id: "rev-sector-15",
    residentName: "Rohit Malhotra",
    neighborhood: "Sector 15, Central Faridabad",
    planUsed: "10-Cloth Trial → 30-Cloth Pass",
    quote:
      "Tested the ₹399 trial for office trousers and white shirts. Zero mix-ups, separate-drum wash, and WhatsApp reminders before the rider arrives.",
  },
  {
    id: "rev-rps-savana",
    residentName: "Priya Bansal",
    neighborhood: "RPS Savana, Sector 88",
    planUsed: "60-Cloth Pass + Winter Dry Clean",
    quote:
      "Booked our monthly pass plus two silk sarees and a winter mink blanket together. Clear rates beforehand and everything returned neatly packed.",
  },
];
