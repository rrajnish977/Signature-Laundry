import { MessageCircle } from "lucide-react";
import type { BookingSelection } from "../App";
import { buildDirectOfferWhatsAppUrl } from "../utils/whatsappBooking";

interface MobileStickyBookingBarProps {
  selectedOffer: BookingSelection;
}

export default function MobileStickyBookingBar({
  selectedOffer,
}: MobileStickyBookingBarProps) {
  const directWhatsAppUrl = buildDirectOfferWhatsAppUrl(selectedOffer);

  return (
    <div
      data-testid="mobile-sticky-whatsapp-bar"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-slate-200/90 bg-white/95 backdrop-blur-md px-3.5 py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-[0_-4px_16px_rgba(15,23,42,0.06)]"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2.5">
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-medium text-slate-500 truncate">
            48h Faridabad Pickup
          </p>
          <p
            data-testid="mobile-sticky-offer"
            className="flex items-baseline gap-1.5 text-sm font-bold text-slate-950 tabular-nums"
          >
            <span className="truncate">{selectedOffer.planName}</span>
            <span className="shrink-0 text-blue-700">
              {selectedOffer.priceLabel}
            </span>
          </p>
        </div>

        <a
          href={directWhatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-testid="mobile-sticky-whatsapp-cta"
          className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-1.5 rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white whitespace-nowrap shadow-xs transition hover:bg-blue-800 active:scale-[0.98] touch-manipulation focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
        >
          <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>1-Tap WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
