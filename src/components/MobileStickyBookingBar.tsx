import { DIRECT_WHATSAPP_URL } from "../utils/whatsappBooking";

interface MobileStickyBookingBarProps {
  onBookTrial: () => void;
}

export default function MobileStickyBookingBar({
  onBookTrial,
}: MobileStickyBookingBarProps) {
  return (
    <div
      data-testid="mobile-sticky-whatsapp-bar"
      className="fixed bottom-0 inset-x-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur px-4 py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] md:hidden"
    >
      <div className="mx-auto flex max-w-md items-center gap-2.5">
        <button
          type="button"
          onClick={onBookTrial}
          data-testid="mobile-sticky-trial-cta"
          className="flex-1 min-h-[44px] rounded-xl bg-blue-700 px-3.5 py-2.5 text-xs font-semibold text-white whitespace-nowrap transition hover:bg-blue-800 active:scale-[0.98] touch-manipulation tabular-nums cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-1"
        >
          Book Trial · ₹399
        </button>
        <a
          href={DIRECT_WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          data-testid="mobile-sticky-whatsapp-cta"
          className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-900 whitespace-nowrap transition hover:bg-slate-50 active:scale-[0.98] touch-manipulation focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-1"
        >
          WhatsApp
        </a>
      </div>
    </div>
  );
}
