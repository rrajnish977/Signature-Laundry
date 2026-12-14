import { useState } from "react";
import { Menu, X } from "lucide-react";
import { DIRECT_WHATSAPP_URL } from "../utils/whatsappBooking";
import BrandMark from "./BrandMark";

interface HeaderProps {
  onBookClick: () => void;
}

const NAV_LINKS = [
  { label: "Plans", href: "#plans" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Areas", href: "#areas" },
  { label: "FAQ", href: "#faq" },
] as const;

export default function Header({ onBookClick }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleBookClick = () => {
    setMobileMenuOpen(false);
    onBookClick();
  };

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-14 sm:h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="#"
          className="inline-flex min-h-[44px] items-center gap-2.5 text-base font-bold tracking-tight text-slate-950 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 rounded"
        >
          <BrandMark />
          <span>Signature Laundry</span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 py-1 transition hover:text-slate-950"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleBookClick}
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-blue-700 px-4 py-2 text-xs sm:text-sm font-semibold text-white whitespace-nowrap transition hover:bg-blue-800 active:scale-[0.98] touch-manipulation cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            Book Pickup
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-11 w-11 min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-slate-800 hover:bg-slate-100 active:scale-[0.96] touch-manipulation md:hidden cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="border-t border-slate-200 bg-white px-4 py-3 md:hidden"
        >
          <div className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-xl px-3 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50 transition-colors touch-manipulation"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 mt-2 border-t border-slate-200 flex flex-col gap-2">
              <a
                href={DIRECT_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[46px] inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 hover:bg-slate-50 active:scale-[0.98] touch-manipulation transition"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
