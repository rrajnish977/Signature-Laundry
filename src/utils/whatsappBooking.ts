export const WHATSAPP_NUMBER = "917982728745";
export const WHATSAPP_DISPLAY_PHONE = "+91 7982728745";

export interface OfferPayload {
  planName: string;
  priceLabel: string;
  garmentCount?: string;
}

export interface PickupBookingPayload {
  selectedOffer: OfferPayload;
  name: string;
  phone: string;
  locality: string;
  pickupDay: string;
  timeSlot: string;
  notes?: string;
}

export interface PickupValidationResult {
  valid: boolean;
  error: string | null;
}

/**
 * Builds a pre-filled 1-tap WhatsApp message directly from a pricing,
 * specialty care, or service area card.
 */
export function buildDirectOfferWhatsAppMessage(
  offer: OfferPayload,
  contextNote?: string
): string {
  const lines = [
    "Hi Signature Laundry, I'd like to book a doorstep pickup in Faridabad.",
    `Plan / Offer: ${offer.planName} (${offer.priceLabel})`,
    offer.garmentCount ? `Garments: ${offer.garmentCount} · 48-hour turnaround` : null,
    contextNote?.trim() ? `Note: ${contextNote.trim()}` : null,
    "Please share the next available pickup slot.",
  ].filter(Boolean);

  return lines.join("\n");
}

/**
 * Encodes a direct 1-tap WhatsApp deep link for an offer or specialty service.
 */
export function buildDirectOfferWhatsAppUrl(
  offer: OfferPayload,
  contextNote?: string
): string {
  const message = buildDirectOfferWhatsAppMessage(offer, contextNote);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/**
 * Validates required contact and locality details for the full booking card.
 */
export function validatePickupBookingInputs(params: {
  name: string;
  phone: string;
  locality: string;
}): PickupValidationResult {
  if (!params.name.trim() || !params.phone.trim() || !params.locality.trim()) {
    return {
      valid: false,
      error:
        "Please enter your name, WhatsApp number, and Faridabad sector or society.",
    };
  }
  return { valid: true, error: null };
}

/**
 * Builds the detailed pre-formatted WhatsApp pickup message from the booking card.
 */
export function buildPickupWhatsAppMessage(
  params: PickupBookingPayload
): string {
  const lines = [
    "Hi Signature Laundry, I'd like to book a pickup in Faridabad.",
    `Plan / Offer: ${params.selectedOffer.planName} (${params.selectedOffer.priceLabel})`,
    params.name.trim() ? `Name: ${params.name.trim()}` : null,
    params.phone.trim() ? `Phone: ${params.phone.trim()}` : null,
    params.locality.trim()
      ? `Faridabad Sector / Society: ${params.locality.trim()}`
      : "Faridabad Sector / Society: To be shared on WhatsApp",
    `Preferred Pickup: ${params.pickupDay} · ${params.timeSlot}`,
    params.notes?.trim() ? `Notes: ${params.notes.trim()}` : null,
  ].filter(Boolean);

  return lines.join("\n");
}

/**
 * Encodes the booking card WhatsApp URL.
 */
export function buildPickupWhatsAppUrl(params: PickupBookingPayload): string {
  const message = buildPickupWhatsAppMessage(params);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
