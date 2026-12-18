import type { OfferPayload } from "./whatsappBooking";

export interface SavedPickupEntry {
  id: string;
  selectedOffer: OfferPayload;
  pickupDay: string;
  timeSlot: string;
  area: string;
  society: string;
  savedAtIso: string;
}

export const RECENT_BOOKINGS_STORAGE_KEY = "signature_laundry_recent_pickups_v1";
export const MAX_RECENT_BOOKINGS = 3;

export function buildBookingSignature(entry: {
  selectedOffer: OfferPayload;
  pickupDay: string;
  timeSlot: string;
  area: string;
  society: string;
}): string {
  return [
    entry.selectedOffer.planName.trim().toLowerCase(),
    entry.pickupDay.trim().toLowerCase(),
    entry.timeSlot.trim().toLowerCase(),
    entry.area.trim().toLowerCase(),
    entry.society.trim().toLowerCase(),
  ].join("|");
}

export function loadRecentBookings(storage?: Pick<Storage, "getItem"> | null): SavedPickupEntry[] {
  const target =
    storage ?? (typeof window !== "undefined" ? window.localStorage : null);
  if (!target) return [];

  try {
    const raw = target.getItem(RECENT_BOOKINGS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (item): item is SavedPickupEntry =>
          Boolean(
            item &&
              typeof item.id === "string" &&
              item.selectedOffer &&
              typeof item.selectedOffer.planName === "string" &&
              typeof item.selectedOffer.priceLabel === "string" &&
              typeof item.pickupDay === "string" &&
              typeof item.timeSlot === "string" &&
              typeof item.area === "string"
          )
      )
      .slice(0, MAX_RECENT_BOOKINGS);
  } catch {
    return [];
  }
}

export function saveRecentBooking(
  entry: Omit<SavedPickupEntry, "id" | "savedAtIso">,
  storage?: Pick<Storage, "getItem" | "setItem"> | null,
  nowIso: string = new Date().toISOString()
): SavedPickupEntry[] {
  const target =
    storage ?? (typeof window !== "undefined" ? window.localStorage : null);
  const existing = loadRecentBookings(target);
  const signature = buildBookingSignature(entry);

  const nextEntry: SavedPickupEntry = {
    ...entry,
    society: entry.society.trim(),
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    savedAtIso: nowIso,
  };

  const deduped = existing.filter(
    (item) => buildBookingSignature(item) !== signature
  );
  const updated = [nextEntry, ...deduped].slice(0, MAX_RECENT_BOOKINGS);

  if (target) {
    try {
      target.setItem(RECENT_BOOKINGS_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore quota/private mode errors cleanly
    }
  }

  return updated;
}

export function clearRecentBookings(
  storage?: Pick<Storage, "removeItem"> | null
): void {
  const target =
    storage ?? (typeof window !== "undefined" ? window.localStorage : null);
  if (!target) return;
  try {
    target.removeItem(RECENT_BOOKINGS_STORAGE_KEY);
  } catch {
    // Ignore cleanly
  }
}
