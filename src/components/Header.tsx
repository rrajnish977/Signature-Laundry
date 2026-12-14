import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SITE_CONTACT } from '../data/siteContent';
import { BrandMark } from './BrandMark';

interface HeaderProps {
  onBookPickup: () => void;
  onNavigateHome?: (sectionHash?: string) => void;
}

const NAV_LINKS = [
  { href: '#plans', label: 'Plans' },
  { href: '#how-it-works', label: 'How It Works' },
  { href: '#garment-count', label: 'Garment Count' },
  { href: '#faqs', label: 'FAQs' },
  { href: '#service-areas', label: 'Service Areas' },
] as const;

export function Header({ onBookPickup, onNavigateHome }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setMobileMenuOpen(false);
    if (onNavigateHome) {
      e.preventDefault();
      onNavigateHome(href);
    }
  };

  const handleMobileBookClick = () => {
    setMobileMenuOpen(false);
    onBookPickup();
  };

  return (
    <>
      {/* Slim Non-Sticky Announcement Bar */}
      <div className="bg-[#05101C] text-white border-b border-white/10">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2 text-xs sm:px-6 sm:text-[13px]">
          <p className="text-white/85 leading-snug tracking-[0.01em] truncate">
            <span className="sm:hidden">Faridabad doorstep laundry · 48-hr delivery</span>
            <span className="hidden sm:inline">
              Now serving Faridabad — monthly laundry plans, counted by the piece.
            </span>
          </p>
          <a
            href="#plans"
            onClick={(e) => handleNavLinkClick(e, '#plans')}
            className="whitespace-nowrap shrink-0 font-medium text-[#8CE0F3] underline underline-offset-4 decoration-[#8CE0F3]/40 hover:decoration-[#8CE0F3] transition-colors"
          >
            Explore Plans
          </a>
        </div>
      </div>

      {/* Strict 3-Zone Sticky Top Bar */}
      <header className="sticky top-0 z-40 border-b border-[#D8E2EC] bg-[#FCFDFF]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:h-[72px] sm:px-6">
          {/* Zone 1: Brand lockup */}
          <a
            href="/"
            onClick={(e) => {
              if (onNavigateHome) {
                e.preventDefault();
                onNavigateHome();
              }
            }}
            aria-label="Signature Laundry — Home"
            className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A5EB0] rounded"
          >
            <BrandMark size="header" />
          </a>

          {/* Zone 2: 5 concise single-line text links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-8 text-[13.5px] font-medium text-[#3A4D61]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavLinkClick(e, link.href)}
                className="whitespace-nowrap shrink-0 py-1 hover:text-[#071422] underline-offset-[7px] hover:underline decoration-[#0A5EB0]/55 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A5EB0]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 primary action (plus mobile menu button on small viewports) */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onBookPickup}
              className="hidden sm:inline-flex items-center justify-center rounded-md bg-[#071422] px-5 py-2.5 text-[13.5px] font-medium text-white whitespace-nowrap shrink-0 hover:bg-[#0A5EB0] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A5EB0]"
            >
              Book a Pickup
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-panel"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-11 w-11 items-center justify-center rounded-md text-[#071422] hover:bg-[#F3F6FA] md:hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A5EB0]"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Panel */}
        {mobileMenuOpen && (
          <nav
            id="mobile-navigation-panel"
            aria-label="Mobile navigation"
            className="border-t border-[#D8E2EC] bg-white px-4 py-4 md:hidden"
          >
            <div className="flex flex-col space-y-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavLinkClick(e, link.href)}
                  className="rounded-md px-3 py-2.5 text-sm font-medium text-[#071422] hover:bg-[#F3F6FA] transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-3 border-t border-[#D8E2EC] mt-2 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={handleMobileBookClick}
                  className="w-full rounded-md bg-[#0A5EB0] px-4 py-3 text-sm font-medium text-white hover:bg-[#084B8E] transition-colors cursor-pointer"
                >
                  Book a Pickup
                </button>
                <a
                  href={SITE_CONTACT.whatsappBaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat with Signature Laundry Faridabad on WhatsApp"
                  className="w-full rounded-md border border-[#D8E2EC] bg-white px-4 py-3 text-center text-sm font-medium text-[#071422] hover:bg-[#F3F6FA] transition-colors"
                >
                  WhatsApp Us ({SITE_CONTACT.phoneDisplay})
                </a>
              </div>
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
