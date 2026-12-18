import test from "node:test";
import assert from "node:assert/strict";
import {
  calculateMonthlyGarmentCount,
  recommendLaundryPlan,
} from "./planCalculator";
import { filterFaridabadCoverage } from "./faridabadCoverage";
import {
  clearRecentBookings,
  loadRecentBookings,
  saveRecentBooking,
} from "./recentBookings";

function createMemoryStorage(): Storage {
  const map = new Map<string, string>();
  return {
    get length() {
      return map.size;
    },
    clear() {
      map.clear();
    },
    getItem(key: string) {
      return map.has(key) ? map.get(key)! : null;
    },
    key(index: number) {
      return Array.from(map.keys())[index] ?? null;
    },
    removeItem(key: string) {
      map.delete(key);
    },
    setItem(key: string, value: string) {
      map.set(key, value);
    },
  };
}

test("calculateMonthlyGarmentCount totals weekly garments and double bedsheets", () => {
  const total = calculateMonthlyGarmentCount({
    weeklyShirtsAndTops: 5,
    weeklyTrousersAndJeans: 3,
    weeklyKurtasAndHomewear: 2,
    monthlyDoubleBedsheets: 2,
  });
  assert.equal(total, 44);
});

test("recommendLaundryPlan selects trial, starter, and flagship tiers accurately", () => {
  const light = recommendLaundryPlan({
    weeklyShirtsAndTops: 2,
    weeklyTrousersAndJeans: 1,
    weeklyKurtasAndHomewear: 0,
    monthlyDoubleBedsheets: 0,
  });
  assert.equal(light.planId, "trial-10");
  assert.equal(light.estimatedMonthlyGarments, 12);

  const medium = recommendLaundryPlan({
    weeklyShirtsAndTops: 4,
    weeklyTrousersAndJeans: 2,
    weeklyKurtasAndHomewear: 1,
    monthlyDoubleBedsheets: 1,
  });
  assert.equal(medium.planId, "starter-30");
  assert.equal(medium.estimatedMonthlyGarments, 30);
  assert.ok(medium.estimatedMonthlySavingsInr > 0);

  const heavy = recommendLaundryPlan({
    weeklyShirtsAndTops: 8,
    weeklyTrousersAndJeans: 5,
    weeklyKurtasAndHomewear: 4,
    monthlyDoubleBedsheets: 3,
  });
  assert.equal(heavy.planId, "flagship-60");
  assert.equal(heavy.estimatedMonthlyGarments, 74);
  assert.ok(heavy.estimatedMonthlySavingsInr > 0);
});

test("filterFaridabadCoverage matches society names, sector numbers, and zone filters", () => {
  const grandeura = filterFaridabadCoverage("Park Grandeura", "All Zones");
  assert.equal(grandeura.length, 1);
  assert.equal(grandeura[0].areaChip, "Greater Faridabad (Sec 75–89)");

  const centralOnly = filterFaridabadCoverage("15", "Central & Established Faridabad");
  assert.ok(centralOnly.some((entry) => entry.name.includes("Sector 15")));

  const unknown = filterFaridabadCoverage("Unknown Colony XYZ", "All Zones");
  assert.equal(unknown.length, 0);
});

test("recentBookings saves, deduplicates, caps at 3 entries, and clears cleanly", () => {
  const storage = createMemoryStorage();

  saveRecentBooking(
    {
      selectedOffer: { planName: "10-Cloth Trial", priceLabel: "₹399" },
      pickupDay: "Tomorrow",
      timeSlot: "Morning (8:30–11 AM)",
      area: "Greater Faridabad (Sec 75–89)",
      society: "Park Grandeura",
    },
    storage,
    "2026-12-17T10:00:00.000Z"
  );

  // Duplicate signature replaces prior entry instead of creating duplicate
  saveRecentBooking(
    {
      selectedOffer: { planName: "10-Cloth Trial", priceLabel: "₹399" },
      pickupDay: "Tomorrow",
      timeSlot: "Morning (8:30–11 AM)",
      area: "Greater Faridabad (Sec 75–89)",
      society: "  Park Grandeura  ",
    },
    storage,
    "2026-12-17T10:05:00.000Z"
  );

  assert.equal(loadRecentBookings(storage).length, 1);

  for (const areaName of ["Sector 15", "Sector 86", "Charmwood Village"]) {
    saveRecentBooking(
      {
        selectedOffer: { planName: "60-Cloth Monthly Pass", priceLabel: "₹2,999" },
        pickupDay: "Today",
        timeSlot: "Evening (5:30–8:30 PM)",
        area: "Central Faridabad (Sec 14–21C)",
        society: areaName,
      },
      storage
    );
  }

  const loaded = loadRecentBookings(storage);
  assert.equal(loaded.length, 3);
  assert.equal(loaded[0].society, "Charmwood Village");

  clearRecentBookings(storage);
  assert.equal(loadRecentBookings(storage).length, 0);
});
