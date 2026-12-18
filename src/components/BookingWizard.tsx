import {
  useEffect,
  useRef,
  useState,
  type Dispatch,
  type SetStateAction,
} from "react";
import { Check, Copy, RotateCcw } from "lucide-react";
import type { BookingSelection } from "../App";
import {
  WHATSAPP_DISPLAY_PHONE,
  ZERO_TYPING_AREA_CHIPS,
  buildZeroTypingWhatsAppMessage,
  buildZeroTypingWhatsAppUrl,
  resolveAreaChipFromLabel,
} from "../utils/whatsappBooking";
import {
  clearRecentBookings,
  loadRecentBookings,
  saveRecentBooking,
  type SavedPickupEntry,
} from "../utils/recentBookings";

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
    garmentCount: "60 garments / mo",
  },
  {
    planName: "30-Cloth Starter Pass",
    priceLabel: "₹1,649",
    garmentCount: "30 garments / mo",
  },
  {
    planName: "Dry Clean / Specialty",
    priceLabel: "From ₹120",
    garmentCount: "Custom per-piece care",
  },
];

const DAY_CHIPS = ["Today", "Tomorrow"] as const;

const SLOT_CHIPS = [
  "Morning (8:30–11 AM)",
  "Afternoon (12–4 PM)",
  "Evening (5:30–8:30 PM)",
] as const;

const COPY_SUCCESS_MESSAGE = "WhatsApp booking message copied to clipboard.";
const COPY_ERROR_MESSAGE =
  "Unable to copy automatically. Please copy the WhatsApp message preview manually.";

type CopyStatus = "idle" | "copied" | "error";

export default function BookingWizard({
  selectedOffer,
  onChangeOffer,
}: BookingWizardProps) {
  const [pickupDay, setPickupDay] = useState<string>("Tomorrow");
  const [timeSlot, setTimeSlot] = useState<string>(SLOT_CHIPS[0]);
  const [area, setArea] = useState<string>(ZERO_TYPING_AREA_CHIPS[0]);
  const [society, setSociety] = useState("");
  const [copyStatus, setCopyStatus] = useState<CopyStatus>("idle");
  const [copyAnnouncement, setCopyAnnouncement] = useState("");
  const copyTimeoutRef = useRef<number | null>(null);
  const announceTimeoutRef = useRef<number | null>(null);
  const [recentBookings, setRecentBookings] = useState<SavedPickupEntry[]>(() =>
    loadRecentBookings()
  );

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current !== null) {
        window.clearTimeout(copyTimeoutRef.current);
      }
      if (announceTimeoutRef.current !== null) {
        window.clearTimeout(announceTimeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (selectedOffer.areaHint) {
      setArea(selectedOffer.areaHint);
    } else {
      const matchedArea = resolveAreaChipFromLabel(selectedOffer.planName);
      if (matchedArea) {
        setArea(matchedArea);
      }
    }

    if (typeof selectedOffer.societyHint === "string") {
      setSociety(selectedOffer.societyHint);
    }
  }, [
    selectedOffer.planName,
    selectedOffer.areaHint,
    selectedOffer.societyHint,
  ]);

  const messagePreview = buildZeroTypingWhatsAppMessage({
    selectedOffer,
    pickupDay,
    timeSlot,
    area,
    society,
  });

  const whatsappUrl = buildZeroTypingWhatsAppUrl({
    selectedOffer,
    pickupDay,
    timeSlot,
    area,
    society,
  });

  const persistCurrentBooking = () => {
    const updated = saveRecentBooking({
      selectedOffer: {
        planName: selectedOffer.planName,
        priceLabel: selectedOffer.priceLabel,
        garmentCount: selectedOffer.garmentCount,
      },
      pickupDay,
      timeSlot,
      area,
      society,
    });
    setRecentBookings(updated);
  };

  const handleCopyMessage = async () => {
    persistCurrentBooking();

    if (copyTimeoutRef.current !== null) {
      window.clearTimeout(copyTimeoutRef.current);
      copyTimeoutRef.current = null;
    }
    if (announceTimeoutRef.current !== null) {
      window.clearTimeout(announceTimeoutRef.current);
      announceTimeoutRef.current = null;
    }

    const hadAnnouncement = copyAnnouncement !== "";
    if (hadAnnouncement) {
      setCopyAnnouncement("");
    }

    const setAnnouncementText = (message: string) => {
      if (hadAnnouncement) {
        announceTimeoutRef.current = window.setTimeout(() => {
          setCopyAnnouncement(message);
          announceTimeoutRef.current = null;
        }, 0);
      } else {
        setCopyAnnouncement(message);
      }
    };

    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard API unavailable");
      }
      await navigator.clipboard.writeText(messagePreview);
      setCopyStatus("copied");
      setAnnouncementText(COPY_SUCCESS_MESSAGE);
      copyTimeoutRef.current = window.setTimeout(() => {
        setCopyStatus("idle");
        setCopyAnnouncement("");
        copyTimeoutRef.current = null;
      }, 2000);
    } catch {
      setCopyStatus("error");
      setAnnouncementText(COPY_ERROR_MESSAGE);
    }
  };

  const handleRestoreRecent = (entry: SavedPickupEntry) => {
    onChangeOffer({
      planName: entry.selectedOffer.planName,
      priceLabel: entry.selectedOffer.priceLabel,
      garmentCount: entry.selectedOffer.garmentCount,
      areaHint: entry.area,
      societyHint: entry.society,
    });
    setPickupDay(entry.pickupDay);
    setTimeSlot(entry.timeSlot);
    setArea(entry.area);
    setSociety(entry.society);
  };

  const handleClearRecent = () => {
    clearRecentBookings();
    setRecentBookings([]);
  };

  return (
    <div
      data-testid="booking-wizard-card"
      className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm space-y-6"
    >
      {recentBookings.length > 0 && (
        <div
          data-testid="recent-pickups-shelf"
          className="pb-5 border-b border-slate-200 space-y-2.5"
        >
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-blue-700">
              Recent Pickups · 1-Tap Re-Book
            </p>
            <button
              type="button"
              onClick={handleClearRecent}
              className="inline-flex min-h-[36px] items-center px-2 text-xs font-medium text-slate-500 hover:text-slate-800 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
            >
              Clear
            </button>
          </div>

          <div className="space-y-2">
            {recentBookings.map((entry) => {
              const directRepeatUrl = buildZeroTypingWhatsAppUrl({
                selectedOffer: entry.selectedOffer,
                pickupDay: entry.pickupDay,
                timeSlot: entry.timeSlot,
                area: entry.area,
                society: entry.society,
              });
              const locationDisplay = entry.society
                ? `${entry.society} (${entry.area})`
                : entry.area;

              return (
                <div
                  key={entry.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 rounded-xl border border-slate-200 bg-slate-50/70 p-3"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-950 truncate">
                      {entry.selectedOffer.planName} · {entry.selectedOffer.priceLabel}
                    </p>
                    <p className="text-xs text-slate-600 truncate">
                      {entry.pickupDay}, {entry.timeSlot} · {locationDisplay}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleRestoreRecent(entry)}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 whitespace-nowrap hover:bg-slate-50 active:scale-[0.98] touch-manipulation cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Use</span>
                    </button>
                    <a
                      href={directRepeatUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-blue-700 px-3 py-1.5 text-xs font-semibold text-white whitespace-nowrap hover:bg-blue-800 active:scale-[0.98] touch-manipulation focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                    >
                      Book Again →
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500 mb-2.5">
          1. Tap Offer or Pass
        </p>
        <div
          role="group"
          aria-label="Tap Offer or Pass"
          className="grid grid-cols-1 sm:grid-cols-2 gap-2.5"
        >
          {OFFER_OPTIONS.map((option) => {
            const active =
              selectedOffer.planName === option.planName ||
              (option.planName === "Dry Clean / Specialty" &&
                selectedOffer.planName.startsWith("Dry Clean"));
            return (
              <button
                key={option.planName}
                type="button"
                aria-pressed={active}
                onClick={() =>
                  onChangeOffer({
                    ...option,
                    areaHint: selectedOffer.areaHint,
                    societyHint: selectedOffer.societyHint,
                  })
                }
                className={`min-h-[60px] text-left rounded-xl border p-3.5 transition active:scale-[0.98] touch-manipulation cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-1 ${
                  active
                    ? "border-blue-700 bg-blue-50/60 ring-1 ring-blue-700"
                    : "border-slate-200 bg-white hover:bg-slate-50"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-slate-950">
                    {option.planName}
                  </span>
                  <span className="text-xs font-bold text-blue-700 tabular-nums shrink-0">
                    {option.priceLabel}
                  </span>
                </div>
                {option.garmentCount && (
                  <p className="mt-0.5 text-xs text-slate-500 tabular-nums">
                    {option.garmentCount} · 48h delivery
                  </p>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
          2. Tap Pickup Day &amp; Slot
        </p>
        <div
          role="group"
          aria-label="Pickup Day"
          className="grid grid-cols-2 gap-2.5"
        >
          {DAY_CHIPS.map((day) => {
            const active = pickupDay === day;
            return (
              <button
                key={day}
                type="button"
                aria-pressed={active}
                onClick={() => setPickupDay(day)}
                className={`min-h-[46px] rounded-xl border py-2.5 px-4 text-sm font-semibold whitespace-nowrap transition active:scale-[0.98] touch-manipulation cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                  active
                    ? "border-blue-700 bg-blue-700 text-white"
                    : "border-slate-200 bg-white text-slate-800 hover:bg-slate-50"
                }`}
              >
                {day}
              </button>
            );
          })}
        </div>

        <div
          role="group"
          aria-label="Pickup Time Slot"
          className="grid grid-cols-1 sm:grid-cols-3 gap-2"
        >
          {SLOT_CHIPS.map((slot) => {
            const active = timeSlot === slot;
            return (
              <button
                key={slot}
                type="button"
                aria-pressed={active}
                onClick={() => setTimeSlot(slot)}
                className={`min-h-[46px] rounded-xl border py-2.5 px-3 text-xs font-semibold whitespace-nowrap transition tabular-nums active:scale-[0.98] touch-manipulation cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                  active
                    ? "border-blue-700 bg-blue-50/70 text-blue-900 ring-1 ring-blue-700"
                    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                }`}
              >
                {slot}
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
          3. Tap Faridabad Area
        </p>
        <div
          role="group"
          aria-label="Faridabad Area"
          className="grid grid-cols-1 sm:grid-cols-2 gap-2"
        >
          {ZERO_TYPING_AREA_CHIPS.map((chip) => {
            const active = area === chip;
            return (
              <button
                key={chip}
                type="button"
                aria-pressed={active}
                onClick={() => setArea(chip)}
                className={`min-h-[46px] text-left rounded-xl border py-2.5 px-3.5 text-xs font-semibold transition active:scale-[0.98] touch-manipulation cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                  active
                    ? "border-blue-700 bg-blue-50/70 text-blue-900 ring-1 ring-blue-700"
                    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                }`}
              >
                {chip}
              </button>
            );
          })}
        </div>

        <input
          type="text"
          value={society}
          onChange={(e) => setSociety(e.target.value)}
          placeholder="Optional: Society / Sector (e.g. Sector 86, Park Grandeura)"
          aria-label="Optional society or sector name"
          className="w-full min-h-[46px] rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-base sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/20"
        />
      </div>

      <div className="rounded-xl border border-slate-200/90 bg-slate-50/70 p-3.5 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500 tabular-nums">
            Pre-filled WhatsApp Message · {WHATSAPP_DISPLAY_PHONE}
          </p>
          <button
            type="button"
            onClick={handleCopyMessage}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-200/70 transition cursor-pointer touch-manipulation focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            {copyStatus === "copied" ? (
              <>
                <Check className="h-3.5 w-3.5 text-blue-700" aria-hidden="true" />
                <span className="text-blue-700">Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                <span>Copy</span>
              </>
            )}
          </button>
          <span
            role="status"
            aria-live="polite"
            aria-atomic="true"
            className="sr-only"
          >
            {copyStatus === "copied" ? copyAnnouncement : ""}
          </span>
          <span role="alert" className="sr-only">
            {copyStatus === "error" ? copyAnnouncement : ""}
          </span>
        </div>
        <pre
          data-testid="booking-whatsapp-preview"
          className="whitespace-pre-wrap break-words font-sans text-xs leading-relaxed text-slate-700"
        >
          {messagePreview}
        </pre>
      </div>

      <div className="pt-1 space-y-2">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={persistCurrentBooking}
          data-testid="booking-zero-typing-cta"
          className="inline-flex w-full min-h-[52px] items-center justify-center rounded-xl bg-blue-700 px-6 py-3.5 text-sm font-semibold text-white whitespace-nowrap shadow-sm transition hover:bg-blue-800 active:scale-[0.98] touch-manipulation focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
        >
          Book on WhatsApp · Zero Typing →
        </a>
        <p className="text-center text-xs text-slate-500">
          Opens WhatsApp with your selections pre-filled &amp; saves for 1-tap
          repeat pickup
        </p>
      </div>
    </div>
  );
}
