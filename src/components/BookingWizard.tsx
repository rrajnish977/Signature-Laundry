import {
  useEffect,
  useState,
  type Dispatch,
  type FormEvent,
  type SetStateAction,
} from "react";
import { Check, Copy, ExternalLink, MessageCircle } from "lucide-react";
import type { BookingSelection } from "../App";
import {
  WHATSAPP_DISPLAY_PHONE,
  WHATSAPP_NUMBER,
  buildPickupWhatsAppMessage,
  buildPickupWhatsAppUrl,
  validatePickupBookingInputs,
} from "../utils/whatsappBooking";

interface BookingWizardProps {
  selectedOffer: BookingSelection;
  onChangeOffer: Dispatch<SetStateAction<BookingSelection>>;
}

const OFFER_OPTIONS: BookingSelection[] = [
  {
    planName: "10-Cloth Trial",
    priceLabel: "₹399",
    garmentCount: "10 garments",
  },
  {
    planName: "60-Cloth Monthly Pass",
    priceLabel: "₹2,999",
    garmentCount: "60 garments / month",
  },
  {
    planName: "30-Cloth Starter Pass",
    priceLabel: "₹1,649",
    garmentCount: "30 garments / month",
  },
  {
    planName: "Dry Clean / Specialty Care",
    priceLabel: "Per-Piece",
    garmentCount: "Custom care",
  },
];

const QUICK_SECTORS = [
  "Sector 86, Faridabad",
  "Sector 82, Faridabad",
  "Sector 15, Faridabad",
  "Sector 21C, Faridabad",
  "Surajkund / Charmwood",
] as const;

const PICKUP_DAYS = ["Today", "Tomorrow", "Within 2 Days"] as const;

const TIME_SLOTS = [
  {
    value: "Morning (8:30 AM – 11:00 AM)",
    label: "Morning",
    window: "8:30 – 11:00 AM",
  },
  {
    value: "Afternoon (12:00 PM – 4:00 PM)",
    label: "Afternoon",
    window: "12:00 – 4:00 PM",
  },
  {
    value: "Evening (5:30 PM – 8:30 PM)",
    label: "Evening",
    window: "5:30 – 8:30 PM",
  },
] as const;

export default function BookingWizard({
  selectedOffer,
  onChangeOffer,
}: BookingWizardProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [locality, setLocality] = useState("");
  const [pickupDay, setPickupDay] = useState<string>("Tomorrow");
  const [timeSlot, setTimeSlot] = useState<string>(TIME_SLOTS[0].value);
  const [notes, setNotes] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmedMessage, setConfirmedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const matchesPreset = OFFER_OPTIONS.some(
      (opt) => opt.planName === selectedOffer.planName
    );
    if (!matchesPreset) {
      setNotes(`Selected: ${selectedOffer.planName}`);
    }
    setConfirmedMessage(null);
  }, [selectedOffer.planName]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const validation = validatePickupBookingInputs({ name, phone, locality });
    if (!validation.valid) {
      setFormError(validation.error);
      return;
    }

    setFormError(null);
    const message = buildPickupWhatsAppMessage({
      selectedOffer,
      name,
      phone,
      locality,
      pickupDay,
      timeSlot,
      notes,
    });
    setConfirmedMessage(message);
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!confirmedMessage) return;
    try {
      await navigator.clipboard.writeText(confirmedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const whatsappUrl = confirmedMessage
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        confirmedMessage
      )}`
    : "";

  const quickWhatsAppUrl = buildPickupWhatsAppUrl({
    selectedOffer,
    name,
    phone,
    locality,
    pickupDay,
    timeSlot,
    notes,
  });

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      data-testid="booking-wizard-card"
      className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm space-y-5 sm:space-y-6"
    >
      <div>
        <p className="block text-xs font-semibold uppercase tracking-[0.12em] text-slate-600 mb-2.5">
          1. Choose Plan or Service
        </p>
        <div
          role="group"
          aria-label="Choose Plan or Service"
          className="grid grid-cols-1 sm:grid-cols-2 gap-2.5"
        >
          {OFFER_OPTIONS.map((option) => {
            const isSelected = selectedOffer.planName === option.planName;
            return (
              <button
                key={option.planName}
                type="button"
                aria-pressed={isSelected}
                onClick={() => onChangeOffer(option)}
                className={`min-h-[60px] text-left rounded-xl border p-3.5 sm:p-4 transition active:scale-[0.98] touch-manipulation cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-1 ${
                  isSelected
                    ? "border-blue-700 bg-blue-50/50 ring-1 ring-blue-700"
                    : "border-slate-200 bg-white hover:bg-slate-50"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-950">
                    {isSelected && (
                      <Check
                        className="h-4 w-4 shrink-0 text-blue-700"
                        aria-hidden="true"
                      />
                    )}
                    <span>{option.planName}</span>
                  </span>
                  <span className="text-xs font-semibold text-blue-700 tabular-nums shrink-0">
                    {option.priceLabel}
                  </span>
                </div>
                {option.garmentCount && (
                  <p className="mt-1 text-xs text-slate-500 tabular-nums">
                    {option.garmentCount} · 48h delivery
                  </p>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="booking-name"
            className="block text-xs font-semibold text-slate-700 mb-1.5"
          >
            Your Name
          </label>
          <input
            id="booking-name"
            type="text"
            required
            autoComplete="name"
            enterKeyHint="next"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setConfirmedMessage(null);
            }}
            placeholder="e.g. Rohan Sharma"
            className="w-full min-h-[48px] rounded-xl border border-slate-300 px-3.5 py-2.5 text-base sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
          />
        </div>

        <div>
          <label
            htmlFor="booking-phone"
            className="block text-xs font-semibold text-slate-700 mb-1.5"
          >
            WhatsApp / Mobile Number
          </label>
          <input
            id="booking-phone"
            type="tel"
            inputMode="tel"
            required
            autoComplete="tel"
            enterKeyHint="next"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              setConfirmedMessage(null);
            }}
            placeholder="+91 98XXX XXXXX"
            className="w-full min-h-[48px] rounded-xl border border-slate-300 px-3.5 py-2.5 text-base sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-600/20 tabular-nums"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="booking-locality"
          className="block text-xs font-semibold text-slate-700 mb-1.5"
        >
          Sector, Society or Landmark in Faridabad
        </label>
        <input
          id="booking-locality"
          type="text"
          required
          autoComplete="street-address"
          enterKeyHint="done"
          value={locality}
          onChange={(e) => {
            setLocality(e.target.value);
            setConfirmedMessage(null);
          }}
          placeholder="e.g. Sector 86, Park Grandeura"
          className="w-full min-h-[48px] rounded-xl border border-slate-300 px-3.5 py-2.5 text-base sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
        />

        <div
          role="group"
          aria-label="Quick select Faridabad sector"
          className="mt-2.5 flex flex-wrap gap-2"
        >
          {QUICK_SECTORS.map((sector) => {
            const isMatched = locality.trim() === sector;
            const shortLabel = sector.replace(", Faridabad", "");
            return (
              <button
                key={sector}
                type="button"
                aria-pressed={isMatched}
                onClick={() => {
                  setLocality(sector);
                  setConfirmedMessage(null);
                }}
                className={`inline-flex min-h-[44px] items-center justify-center rounded-xl border px-3 py-2 text-xs font-semibold whitespace-nowrap transition active:scale-[0.98] touch-manipulation cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                  isMatched
                    ? "border-blue-700 bg-blue-50 text-blue-800"
                    : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                }`}
              >
                {shortLabel}
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <p className="block text-xs font-semibold text-slate-700 mb-2">
            Pickup Day
          </p>
          <div
            role="group"
            aria-label="Pickup Day"
            className="grid grid-cols-3 gap-2"
          >
            {PICKUP_DAYS.map((day) => {
              const isSelected = pickupDay === day;
              return (
                <button
                  key={day}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => {
                    setPickupDay(day);
                    setConfirmedMessage(null);
                  }}
                  className={`inline-flex min-h-[48px] items-center justify-center rounded-xl border px-2.5 py-2.5 text-xs sm:text-sm font-semibold whitespace-nowrap transition active:scale-[0.98] touch-manipulation cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                    isSelected
                      ? "border-blue-700 bg-blue-50/60 text-blue-800 ring-1 ring-blue-700"
                      : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {day}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <p className="block text-xs font-semibold text-slate-700 mb-2">
            Preferred Time Window
          </p>
          <div
            role="group"
            aria-label="Preferred Time Window"
            className="grid grid-cols-1 sm:grid-cols-3 gap-2"
          >
            {TIME_SLOTS.map((slot) => {
              const isSelected = timeSlot === slot.value;
              return (
                <button
                  key={slot.value}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => {
                    setTimeSlot(slot.value);
                    setConfirmedMessage(null);
                  }}
                  className={`flex min-h-[52px] flex-row sm:flex-col items-center sm:items-start justify-between sm:justify-center gap-1 rounded-xl border px-3.5 py-2.5 text-left transition active:scale-[0.98] touch-manipulation cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                    isSelected
                      ? "border-blue-700 bg-blue-50/60 text-blue-900 ring-1 ring-blue-700"
                      : "border-slate-200 bg-white text-slate-800 hover:bg-slate-50"
                  }`}
                >
                  <span className="text-sm font-semibold">{slot.label}</span>
                  <span className="text-xs text-slate-500 tabular-nums whitespace-nowrap">
                    {slot.window}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div>
        <label
          htmlFor="booking-notes"
          className="block text-xs font-semibold text-slate-700 mb-1.5"
        >
          Garment Notes (Optional)
        </label>
        <input
          id="booking-notes"
          type="text"
          enterKeyHint="done"
          value={notes}
          onChange={(e) => {
            setNotes(e.target.value);
            setConfirmedMessage(null);
          }}
          placeholder="Stain notes, garment count, or bulky items"
          className="w-full min-h-[48px] rounded-xl border border-slate-300 px-3.5 py-2.5 text-base sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
        />
      </div>

      {formError && (
        <p role="alert" className="text-xs font-semibold text-red-700">
          {formError}
        </p>
      )}

      {!confirmedMessage ? (
        <div className="space-y-2.5">
          <button
            type="submit"
            className="w-full min-h-[52px] rounded-xl bg-blue-700 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-800 active:scale-[0.98] touch-manipulation focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 cursor-pointer"
          >
            Confirm Pickup via WhatsApp
          </button>

          <a
            href={quickWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="booking-quick-whatsapp-link"
            className="inline-flex w-full min-h-[48px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 whitespace-nowrap transition hover:bg-slate-50 active:scale-[0.98] touch-manipulation focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            <MessageCircle className="h-4 w-4 shrink-0 text-blue-700" aria-hidden="true" />
            <span>Skip Form · 1-Tap WhatsApp Now</span>
          </a>
        </div>
      ) : (
        <div
          data-testid="booking-whatsapp-confirmation"
          className="rounded-xl border border-blue-200 bg-blue-50/50 p-4 space-y-3.5"
        >
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-blue-700">
              WhatsApp Message Ready · {WHATSAPP_DISPLAY_PHONE}
            </p>
            <button
              type="button"
              onClick={() => setConfirmedMessage(null)}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg px-3 text-xs font-semibold text-slate-700 hover:bg-blue-100/60 hover:text-slate-950 underline underline-offset-2 touch-manipulation cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              Edit
            </button>
          </div>

          <pre
            data-testid="booking-whatsapp-preview"
            className="whitespace-pre-wrap break-words rounded-lg border border-slate-200 bg-white p-3.5 font-sans text-xs leading-relaxed text-slate-800"
          >
            {confirmedMessage}
          </pre>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[52px] sm:flex-1 items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-800 active:scale-[0.98] touch-manipulation focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 whitespace-nowrap"
            >
              <span>Open WhatsApp to Send</span>
              <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-50 active:scale-[0.98] touch-manipulation cursor-pointer whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-blue-700" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-slate-500" aria-hidden="true" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </form>
  );
}
