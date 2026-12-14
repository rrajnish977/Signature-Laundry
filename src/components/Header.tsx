import { useState } from "react";
import { Menu, X } from "lucide-react";

interface HeaderProps {
  onBookClick: () => void;
}

const NAV_LINKS = [
  { href: "#plans", label: "Plans" },
  { href: "#dry-cleaning", label: "Specialty Care" },
  { href: "#how-it-works", label: "How It Works" },
  { href: "#areas", label: "Service Areas" },
  { href: "#faq", label: "FAQs" },
] as const;

export default function Header({ onBookClick }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleBookClick = () => {
    setMobileMenuOpen(false);
    onBookClick();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/90 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 sm:gap-8 px-4 sm:h-[72px] sm:px-6 lg:px-8">
        <a
          href="#"
          className="inline-flex min-h-[44px] items-center text-lg font-bold tracking-tight text-slate-950 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 rounded"
        >
          Signature Laundry
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 hover:text-slate-950 underline-offset-[6px] hover:underline decoration-blue-700/60 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleBookClick}
            className="hidden sm:inline-flex min-h-[44px] items-center justify-center rounded-xl bg-blue-700 px-4 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 shadow-xs transition hover:bg-blue-800 active:scale-[0.98] touch-manipulation focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 cursor-pointer"
          >
            Book ₹399 Trial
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
            <div className="pt-3 mt-2 border-t border-slate-200 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={handleBookClick}
                className="w-full min-h-[48px] rounded-xl bg-blue-700 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-800 active:scale-[0.98] touch-manipulation transition cursor-pointer"
              >
                Book 10-Cloth Trial · ₹399
              </button>
              <a
                href="https://wa.me/917982728745"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[48px] inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50 active:scale-[0.98] touch-manipulation transition"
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
