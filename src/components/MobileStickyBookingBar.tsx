import { MessageCircle } from "lucide-react";
import type { BookingSelection } from "../App";
import { buildDirectOfferWhatsAppUrl } from "../utils/whatsappBooking";

interface MobileStickyBookingBarProps {
  selectedOffer: BookingSelection;
  onBookSelected: () => void;
}

export default function MobileStickyBookingBar({
  selectedOffer,
  onBookSelected,
}: MobileStickyBookingBarProps) {
  const offerWhatsAppUrl = buildDirectOfferWhatsAppUrl({
    planName: selectedOffer.planName,
    priceLabel: selectedOffer.priceLabel,
    garmentCount: selectedOffer.garmentCount,
  });

  return (
    <div
      data-testid="mobile-sticky-whatsapp-bar"
      className="fixed bottom-0 inset-x-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur px-3 py-1.5 pb-[max(0.375rem,env(safe-area-inset-bottom))] md:hidden"
    >
      <div className="mx-auto flex max-w-md items-center gap-2">
        <button
          type="button"
          onClick={onBookSelected}
          data-testid="mobile-sticky-trial-cta"
          className="flex-1 min-w-0 min-h-[44px] rounded-xl bg-blue-700 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-blue-800 active:scale-[0.98] touch-manipulation tabular-nums cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-1"
        >
          <span className="block truncate whitespace-nowrap">
            Book {selectedOffer.planName} · {selectedOffer.priceLabel}
          </span>
        </button>
        <a
          href={offerWhatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-testid="mobile-sticky-whatsapp-cta"
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-900 whitespace-nowrap shrink-0 transition hover:bg-slate-50 active:scale-[0.98] touch-manipulation focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-1"
        >
          <MessageCircle className="h-3.5 w-3.5 text-blue-700" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
