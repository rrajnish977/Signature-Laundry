import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildDryCleaningQuoteMessage,
  buildWhatsAppBookingMessage,
  buildWhatsAppBookingUrl,
  calculatePlanRecommendation,
  checkFaridabadArea,
  filterGarmentGuide,
  normalizeIndianMobile,
  validateBookingForm,
} from './laundry';

test('calculatePlanRecommendation recommends Smart 30, Signature 60, and Household 100 accurately', () => {
  const lightLoad = calculatePlanRecommendation({
    shirtsAndTops: 3,
    trousersAndJeans: 2,
    kurtasAndDresses: 1,
    otherEveryday: 1,
  });
  assert.equal(lightLoad.weeklyTotal, 7);
  assert.equal(lightLoad.monthlyTotal, 28);
  assert.equal(lightLoad.recommendedPlan.id, 'smart-30');
  assert.equal(lightLoad.exceedsLargestPlan, false);

  const mediumLoad = calculatePlanRecommendation({
    shirtsAndTops: 6,
    trousersAndJeans: 4,
    kurtasAndDresses: 2,
    otherEveryday: 2,
  });
  assert.equal(mediumLoad.monthlyTotal, 56);
  assert.equal(mediumLoad.recommendedPlan.id, 'signature-60');

  const familyLoad = calculatePlanRecommendation({
    shirtsAndTops: 10,
    trousersAndJeans: 6,
    kurtasAndDresses: 4,
    otherEveryday: 2,
  });
  assert.equal(familyLoad.monthlyTotal, 88);
  assert.equal(familyLoad.recommendedPlan.id, 'household-100');

  const heavyFamilyLoad = calculatePlanRecommendation({
    shirtsAndTops: 14,
    trousersAndJeans: 8,
    kurtasAndDresses: 5,
    otherEveryday: 3,
  });
  assert.equal(heavyFamilyLoad.monthlyTotal, 120);
  assert.equal(heavyFamilyLoad.recommendedPlan.id, 'household-100');
  assert.equal(heavyFamilyLoad.exceedsLargestPlan, true);
});

test('normalizeIndianMobile handles country code, leading zero, and formatting spaces', () => {
  assert.equal(normalizeIndianMobile('+91 79827 28745'), '7982728745');
  assert.equal(normalizeIndianMobile('098101-23456'), '9810123456');
  assert.equal(normalizeIndianMobile('9810123456'), '9810123456');
});

test('validateBookingForm rejects empty or invalid fields and accepts valid details', () => {
  const invalid = validateBookingForm({
    name: ' ',
    mobile: '12345',
    address: 'Sec',
    planId: 'signature-60',
    slot: 'Morning',
  });
  assert.ok(invalid.name);
  assert.ok(invalid.mobile);
  assert.ok(invalid.address);

  const valid = validateBookingForm({
    name: 'Aarav Sharma',
    mobile: '+91 98101 23456',
    address: 'Tower B, Sector 79, Greater Faridabad',
    planId: 'signature-60',
    slot: 'Evening',
  });
  assert.deepEqual(valid, {});
});

test('buildWhatsAppBookingMessage and URL match the exact required prefilled format', () => {
  const values = {
    name: 'Meera Nair',
    mobile: '9810123456',
    address: 'Sector 15, Faridabad',
    planId: 'smart-30' as const,
    slot: 'Morning' as const,
  };

  const message = buildWhatsAppBookingMessage(values);
  assert.match(message, /^Hi Signature Laundry, I would like to book a pickup\./);
  assert.match(message, /Name: Meera Nair/);
  assert.match(message, /Mobile: 9810123456/);
  assert.match(message, /Address: Sector 15, Faridabad/);
  assert.match(message, /Plan: Smart 30 — ₹1,599 \/ month/);
  assert.match(message, /Preferred slot: Morning/);
  assert.match(message, /Please confirm availability and the next steps\.$/);

  const url = buildWhatsAppBookingUrl(values);
  assert.ok(url.startsWith('https://wa.me/917982728745?text='));
  assert.equal(decodeURIComponent(url.split('?text=')[1]), message);
});

test('buildDryCleaningQuoteMessage lists selected special-care categories', () => {
  const msg = buildDryCleaningQuoteMessage(['Suits, blazers and coats', 'Sarees and occasion wear'], 'Sector 86');
  assert.match(msg, /Suits, blazers and coats, Sarees and occasion wear/);
  assert.match(msg, /Area \/ Address: Sector 86/);
});

test('checkFaridabadArea identifies Greater Faridabad, Central Faridabad, societies, and general areas accurately', () => {
  const neharpar = checkFaridabadArea('Sector 79, BPTP');
  assert.equal(neharpar.status, 'priority');
  assert.equal(neharpar.matchedZone, 'Greater Faridabad / Neharpar');

  const grandeura = checkFaridabadArea('Park Grandeura');
  assert.equal(grandeura.status, 'priority');
  assert.equal(grandeura.matchedZone, 'Greater Faridabad / Neharpar');

  const surajkund = checkFaridabadArea('Charmwood Village, Surajkund');
  assert.equal(surajkund.status, 'priority');
  assert.equal(surajkund.matchedZone, 'Central Faridabad & Surajkund');

  const central = checkFaridabadArea('Sec 21C');
  assert.equal(central.status, 'priority');
  assert.equal(central.matchedZone, 'Central Faridabad');

  const outside = checkFaridabadArea('Ballabgarh');
  assert.equal(outside.status, 'confirm');

  const empty = checkFaridabadArea('   ');
  assert.equal(empty.status, 'empty');
});

test('filterGarmentGuide filters by standard vs special and keyword search', () => {
  const all = filterGarmentGuide('all', '');
  assert.equal(all.length, 8);

  const standard = filterGarmentGuide('standard', '');
  assert.equal(standard.length, 4);
  assert.ok(standard.every((i) => i.category === 'standard'));

  const bedsheet = filterGarmentGuide('all', 'bedsheet');
  assert.equal(bedsheet.length, 1);
  assert.equal(bedsheet[0].category, 'special');

  const kurta = filterGarmentGuide('standard', 'kurta');
  assert.equal(kurta.length, 1);
  assert.equal(kurta[0].id, 'kurtas-kurtis');
});
