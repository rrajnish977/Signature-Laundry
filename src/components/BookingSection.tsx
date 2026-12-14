import type { Dispatch, SetStateAction } from "react";
import { MessageCircle, Phone } from "lucide-react";
import type { BookingSelection } from "../App";
import {
  WHATSAPP_DISPLAY_PHONE,
  buildDirectOfferWhatsAppUrl,
} from "../utils/whatsappBooking";
import BookingWizard from "./BookingWizard";

interface BookingSectionProps {
  selectedOffer: BookingSelection;
  onChangeOffer: Dispatch<SetStateAction<BookingSelection>>;
}

export default function BookingSection({
  selectedOffer,
  onChangeOffer,
}: BookingSectionProps) {
  const instantWhatsAppUrl = buildDirectOfferWhatsAppUrl(selectedOffer);

  return (
    <section
      id="booking"
      className="bg-slate-50 border-t border-slate-200/80 py-14 sm:py-24 lg:py-28 scroll-mt-16 sm:scroll-mt-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">
              Schedule Pickup
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 text-balance">
              Book your doorstep pickup in Faridabad.
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Select your trial or monthly garment-count pass, tap your
              Faridabad sector and slot, and send your booking straight to
              WhatsApp.
            </p>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3 text-sm">
              <div className="space-y-1">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
                  Selected Option
                </p>
                <p
                  data-testid="selected-offer-summary"
                  className="text-base font-bold text-slate-950 tabular-nums"
                >
                  {selectedOffer.planName} · {selectedOffer.priceLabel}
                </p>
                {selectedOffer.garmentCount && (
                  <p className="text-xs text-slate-600 tabular-nums">
                    Allocation: {selectedOffer.garmentCount} · 48-hour turnaround
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                <a
                  href={instantWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="selected-offer-whatsapp-link"
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-blue-50 px-3.5 py-2.5 text-xs font-semibold text-blue-700 whitespace-nowrap transition hover:bg-blue-100 active:scale-[0.98] touch-manipulation focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>1-Tap WhatsApp</span>
                </a>

                <a
                  href="tel:+917982728745"
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-800 whitespace-nowrap tabular-nums transition hover:bg-slate-50 active:scale-[0.98] touch-manipulation focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                >
                  <Phone className="h-3.5 w-3.5 shrink-0 text-slate-500" aria-hidden="true" />
                  <span>{WHATSAPP_DISPLAY_PHONE}</span>
                </a>
              </div>
            </div>

            <p className="text-xs text-slate-500 tabular-nums">
              Pickup &amp; support hours: Mon–Sun, 9:00 AM – 8:30 PM
            </p>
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
