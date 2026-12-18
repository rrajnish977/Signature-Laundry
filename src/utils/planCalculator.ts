export interface CalculatorInput {
  weeklyShirtsAndTops: number;
  weeklyTrousersAndJeans: number;
  weeklyKurtasAndHomewear: number;
  monthlyDoubleBedsheets: number;
}

export interface PlanRecommendation {
  planId: "trial-10" | "starter-30" | "flagship-60";
  planName: string;
  priceLabel: string;
  priceInr: number;
  garmentCount: string;
  includedGarments: number;
  estimatedMonthlyGarments: number;
  effectivePerGarmentInr: number;
  typicalMarketSpendInr: number;
  estimatedMonthlySavingsInr: number;
  fitNote: string;
}

export const TYPICAL_MARKET_PER_GARMENT_INR = 70;

export const HOUSEHOLD_PRESETS: Array<{
  id: string;
  label: string;
  subtitle: string;
  input: CalculatorInput;
}> = [
  {
    id: "solo",
    label: "Working Professional",
    subtitle: "6–8 garments / week",
    input: {
      weeklyShirtsAndTops: 4,
      weeklyTrousersAndJeans: 2,
      weeklyKurtasAndHomewear: 1,
      monthlyDoubleBedsheets: 1,
    },
  },
  {
    id: "couple",
    label: "Couple / 2 Adults",
    subtitle: "12–15 garments / week",
    input: {
      weeklyShirtsAndTops: 7,
      weeklyTrousersAndJeans: 4,
      weeklyKurtasAndHomewear: 3,
      monthlyDoubleBedsheets: 2,
    },
  },
  {
    id: "family",
    label: "Family Household",
    subtitle: "15–20 garments / week",
    input: {
      weeklyShirtsAndTops: 8,
      weeklyTrousersAndJeans: 5,
      weeklyKurtasAndHomewear: 4,
      monthlyDoubleBedsheets: 3,
    },
  },
];

export function calculateMonthlyGarmentCount(input: CalculatorInput): number {
  const weeklyEveryday =
    Math.max(0, input.weeklyShirtsAndTops) +
    Math.max(0, input.weeklyTrousersAndJeans) +
    Math.max(0, input.weeklyKurtasAndHomewear);
  const monthlyEveryday = Math.round(weeklyEveryday * 4);
  const bedsheetUnits = Math.max(0, input.monthlyDoubleBedsheets) * 2;
  return monthlyEveryday + bedsheetUnits;
}

export function recommendLaundryPlan(input: CalculatorInput): PlanRecommendation {
  const estimatedMonthlyGarments = calculateMonthlyGarmentCount(input);
  const typicalMarketSpendInr =
    estimatedMonthlyGarments * TYPICAL_MARKET_PER_GARMENT_INR;

  if (estimatedMonthlyGarments <= 14) {
    const priceInr = 399;
    const includedGarments = 10;
    return {
      planId: "trial-10",
      planName: "10-Cloth Trial",
      priceLabel: "₹399",
      priceInr,
      garmentCount: "10 garments",
      includedGarments,
      estimatedMonthlyGarments,
      effectivePerGarmentInr: Number((priceInr / includedGarments).toFixed(2)),
      typicalMarketSpendInr: Math.max(
        includedGarments * TYPICAL_MARKET_PER_GARMENT_INR,
        typicalMarketSpendInr
      ),
      estimatedMonthlySavingsInr: Math.max(
        0,
        includedGarments * TYPICAL_MARKET_PER_GARMENT_INR - priceInr
      ),
      fitNote:
        "Best starting fit for lighter loads—test our 48-hour wash & steam press before committing monthly.",
    };
  }

  if (estimatedMonthlyGarments <= 36) {
    const priceInr = 1649;
    const includedGarments = 30;
    const marketComparison =
      Math.max(includedGarments, estimatedMonthlyGarments) *
      TYPICAL_MARKET_PER_GARMENT_INR;
    return {
      planId: "starter-30",
      planName: "30-Cloth Starter Pass",
      priceLabel: "₹1,649",
      priceInr,
      garmentCount: "30 garments / mo",
      includedGarments,
      estimatedMonthlyGarments,
      effectivePerGarmentInr: Number((priceInr / includedGarments).toFixed(2)),
      typicalMarketSpendInr: marketComparison,
      estimatedMonthlySavingsInr: Math.max(0, marketComparison - priceInr),
      fitNote:
        "Covers regular weekly office wear & light linens without paying for unused capacity.",
    };
  }

  const priceInr = 2999;
  const includedGarments = 60;
  const marketComparison =
    Math.max(includedGarments, estimatedMonthlyGarments) *
    TYPICAL_MARKET_PER_GARMENT_INR;
  return {
    planId: "flagship-60",
    planName: "60-Cloth Monthly Pass",
    priceLabel: "₹2,999",
    priceInr,
    garmentCount: "60 garments / mo",
    includedGarments,
    estimatedMonthlyGarments,
    effectivePerGarmentInr: Number((priceInr / includedGarments).toFixed(2)),
    typicalMarketSpendInr: marketComparison,
    estimatedMonthlySavingsInr: Math.max(0, marketComparison - priceInr),
    fitNote:
      "Lowest per-cloth rate (~₹49.98/garment) plus a complimentary seasonal blanket or blazer care perk.",
  };
}
