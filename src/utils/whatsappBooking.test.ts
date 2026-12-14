import test from "node:test";
import assert from "node:assert/strict";
import {
  WHATSAPP_NUMBER,
  ZERO_TYPING_AREA_CHIPS,
  buildDirectOfferWhatsAppMessage,
  buildDirectOfferWhatsAppUrl,
  buildPickupWhatsAppMessage,
  buildPickupWhatsAppUrl,
  buildZeroTypingWhatsAppMessage,
  buildZeroTypingWhatsAppUrl,
  resolveAreaChipFromLabel,
  validatePickupBookingInputs,
} from "./whatsappBooking";

test("buildDirectOfferWhatsAppMessage and URL encode plan details cleanly for 1-tap booking", () => {
  const offer = {
    planName: "60-Cloth Monthly Pass",
    priceLabel: "₹2,999",
    garmentCount: "60 garments",
  };
  const message = buildDirectOfferWhatsAppMessage(offer);
  assert.match(message, /Plan \/ Offer: 60-Cloth Monthly Pass \(₹2,999\)/);
  assert.match(message, /Garments: 60 garments · 48-hour turnaround/);

  const url = buildDirectOfferWhatsAppUrl(offer);
  assert.ok(url.startsWith(`https://wa.me/${WHATSAPP_NUMBER}?text=`));
  assert.equal(decodeURIComponent(url.split("?text=")[1]), message);
});

test("buildDirectOfferWhatsAppMessage includes optional specialty or sector context note", () => {
  const message = buildDirectOfferWhatsAppMessage(
    {
      planName: "Dry Clean — Suits, Blazers & Coats",
      priceLabel: "Per-Piece Quote",
    },
    "Please share dry-cleaning rate card"
  );
  assert.match(message, /Dry Clean — Suits, Blazers & Coats/);
  assert.match(message, /Note: Please share dry-cleaning rate card/);
});

test("validatePickupBookingInputs rejects missing fields and accepts complete input", () => {
  const invalid = validatePickupBookingInputs({
    name: "Rohan",
    phone: "   ",
    locality: "Sector 86",
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.error);

  const valid = validatePickupBookingInputs({
    name: "Rohan Sharma",
    phone: "+91 98112 23344",
    locality: "Sector 86, Park Grandeura",
  });
  assert.equal(valid.valid, true);
  assert.equal(valid.error, null);
});

test("buildPickupWhatsAppMessage and URL handle full booking and 1-tap quick skip-form payload", () => {
  const fullPayload = {
    selectedOffer: {
      planName: "10-Cloth Trial",
      priceLabel: "₹399",
      garmentCount: "10 garments",
    },
    name: "Ananya Verma",
    phone: "+91 98100 11223",
    locality: "Sector 15, Faridabad",
    pickupDay: "Today",
    timeSlot: "Evening (5:30 PM – 8:30 PM)",
    notes: "2 shirts and 1 blazer",
  };
  const fullMsg = buildPickupWhatsAppMessage(fullPayload);
  assert.match(fullMsg, /Name: Ananya Verma/);
  assert.match(fullMsg, /Phone: \+91 98100 11223/);
  assert.match(fullMsg, /Faridabad Sector \/ Society: Sector 15, Faridabad/);
  assert.match(fullMsg, /Preferred Pickup: Today · Evening \(5:30 PM – 8:30 PM\)/);
  assert.match(fullMsg, /Notes: 2 shirts and 1 blazer/);

  const fullUrl = buildPickupWhatsAppUrl(fullPayload);
  assert.equal(decodeURIComponent(fullUrl.split("?text=")[1]), fullMsg);

  const quickMsg = buildPickupWhatsAppMessage({
    selectedOffer: fullPayload.selectedOffer,
    name: "",
    phone: "",
    locality: "",
    pickupDay: "Tomorrow",
    timeSlot: "Morning (8:30 AM – 11:00 AM)",
  });
  assert.doesNotMatch(quickMsg, /Name:/);
  assert.match(quickMsg, /To be shared on WhatsApp/);
});

test("buildZeroTypingWhatsAppMessage formats 3-tap selections with and without optional society", () => {
  const withoutSociety = buildZeroTypingWhatsAppMessage({
    selectedOffer: {
      planName: "60-Cloth Monthly Pass",
      priceLabel: "₹2,999",
      garmentCount: "60 garments / mo",
    },
    pickupDay: "Today",
    timeSlot: "Evening (5:30–8:30 PM)",
    area: ZERO_TYPING_AREA_CHIPS[1],
  });

  assert.equal(
    withoutSociety,
    [
      "Hi Signature Laundry, I want to book a pickup in Faridabad:",
      "• Plan: 60-Cloth Monthly Pass (₹2,999)",
      "• Pickup: Today, Evening (5:30–8:30 PM)",
      "• Area: Central Faridabad (Sec 14–21C)",
    ].join("\n")
  );

  const withSocietyUrl = buildZeroTypingWhatsAppUrl({
    selectedOffer: {
      planName: "10-Cloth Trial",
      priceLabel: "₹399",
      garmentCount: "10 garments",
    },
    pickupDay: "Tomorrow",
    timeSlot: "Morning (8:30–11 AM)",
    area: ZERO_TYPING_AREA_CHIPS[0],
    society: "  Sector 86, Park Grandeura  ",
  });

  assert.ok(withSocietyUrl.startsWith(`https://wa.me/${WHATSAPP_NUMBER}?text=`));
  const decoded = decodeURIComponent(withSocietyUrl.split("?text=")[1]);
  assert.match(
    decoded,
    /• Area: Sector 86, Park Grandeura, Greater Faridabad \(Sec 75–89\)/
  );
});

test("resolveAreaChipFromLabel maps Faridabad coverage zones to area chips", () => {
  assert.equal(
    resolveAreaChipFromLabel("Greater Faridabad (Neharpar)"),
    "Greater Faridabad (Sec 75–89)"
  );
  assert.equal(
    resolveAreaChipFromLabel("Central & Established Faridabad"),
    "Central Faridabad (Sec 14–21C)"
  );
  assert.equal(
    resolveAreaChipFromLabel("Surajkund & North Faridabad Belt"),
    "South / NIT / Surajkund"
  );
  assert.equal(resolveAreaChipFromLabel("Faridabad Doorstep Pickup"), null);
});
