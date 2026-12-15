import type { Dispatch, SetStateAction } from "react";
import type { BookingSelection } from "../App";
import BookingWizard from "./BookingWizard";

interface BookingSectionProps {
  selectedOffer: BookingSelection;
  onChangeOffer: Dispatch<SetStateAction<BookingSelection>>;
}

export default function BookingSection({
  selectedOffer,
  onChangeOffer,
}: BookingSectionProps) {
  return (
    <section
      id="booking"
      className="bg-slate-50 border-t border-slate-200/80 py-16 sm:py-24 lg:py-28 scroll-mt-16 sm:scroll-mt-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">
              3-Tap Booking
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 text-balance">
              Book your doorstep pickup in Faridabad.
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Tap your offer, day, time slot, and Faridabad area—no typing
              required—and send straight to WhatsApp for confirmation.
            </p>

            <div
              role="status"
              aria-live="polite"
              aria-atomic="true"
              className="rounded-2xl border border-slate-200 bg-white p-5 space-y-2 text-sm"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
                Selected Option
              </p>
              <p
                data-testid="selected-offer-summary"
                className="font-bold text-slate-950 tabular-nums"
              >
                {selectedOffer.planName} · {selectedOffer.priceLabel}
              </p>
              {selectedOffer.garmentCount && (
                <p className="text-xs text-slate-600 tabular-nums">
                  Allocation: {selectedOffer.garmentCount} · 48-hour turnaround
                </p>
              )}
            </div>
          </div>

          <div className="lg:col-span-7">
            <BookingWizard
              selectedOffer={selectedOffer}
              onChangeOffer={onChangeOffer}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
