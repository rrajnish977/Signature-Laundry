import { useEffect, useState } from 'react';
import { AlertCircle, AlertTriangle, ExternalLink, ShieldCheck, X } from 'lucide-react';
import { SEO_LANDING_PAGES, type SeoPageSlug } from '../data/seoPages';
import { DRY_CLEANING_ITEMS, SITE_CONTACT } from '../data/siteContent';
import { buildDryCleaningQuoteMessage, buildDryCleaningQuoteUrl } from '../utils/laundry';
import type { SchemaValidationReport } from '../utils/schemaValidator';
import { BrandMark } from './BrandMark';

export type LegalDocType = 'terms' | 'privacy' | null;

interface FooterProps {
  onOpenLegal: (doc: Exclude<LegalDocType, null>) => void;
  onNavigateHome: (sectionHash?: string) => void;
  onNavigateSeoPage: (slug: SeoPageSlug) => void;
  schemaReport: SchemaValidationReport | null;
  onOpenSchemaValidator: () => void;
}

export function FinalCtaAndFooter({
  onOpenLegal,
  onNavigateHome,
  onNavigateSeoPage,
  schemaReport,
  onOpenSchemaValidator,
}: FooterProps) {
  return (
    <>
      {/* Final CTA Band in Deep Midnight Atelier */}
      <section className="relative overflow-hidden bg-[#061220] text-white py-20 sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(14,133,153,0.16),_transparent_55%)]"
        />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <h2 className="font-display text-[clamp(2.35rem,3.8vw,3.25rem)] font-medium tracking-[-0.02em] leading-[1.06]">
              Make laundry one less thing to plan.
            </h2>
            <p className="mt-3.5 text-[15.5px] text-white/80 leading-relaxed">
              Choose a monthly garment plan and schedule your first pickup.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 shrink-0">
            <a
              href="#plans"
              onClick={(e) => {
                e.preventDefault();
                onNavigateHome('#plans');
              }}
              className="inline-flex min-h-[48px] items-center justify-center rounded-md bg-white px-6 py-3 text-sm font-semibold text-[#071422] whitespace-nowrap hover:bg-[#E8F3FC] transition-colors"
            >
              Choose Your Plan
            </a>
            <a
              href={SITE_CONTACT.whatsappBaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with Signature Laundry Faridabad on WhatsApp"
              className="inline-flex min-h-[48px] items-center justify-center rounded-md border border-white/30 bg-white/[0.06] px-6 py-3 text-sm font-medium text-white whitespace-nowrap hover:bg-white/[0.14] transition-colors"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Quiet Editorial Footer with Standardized NAP (121002) & Faridabad SEO Hub */}
      <footer id="contact" className="bg-[#FCFDFF] border-t border-[#D8E2EC] pb-20 md:pb-0">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
            <div className="md:col-span-4 space-y-3">
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateHome();
                }}
                aria-label="Signature Laundry — Home"
                className="inline-flex"
              >
                <BrandMark size="footer" />
              </a>
              <p className="text-sm text-[#3A4D61] max-w-xs leading-relaxed">
                {SITE_CONTACT.tagline}
              </p>
              <address className="not-italic text-xs leading-relaxed text-[#5F7286] pt-1">
                <p className="font-medium text-[#071422]">{SITE_CONTACT.addressShort}</p>
                <p className="mt-1">{SITE_CONTACT.hoursDisplay}</p>
              </address>
            </div>

            <div className="md:col-span-3 space-y-2 text-sm text-[#3A4D61]">
              <p className="font-semibold text-[#071422]">Contact</p>
              <p>
                Phone / WhatsApp:{' '}
                <a
                  href={SITE_CONTACT.whatsappBaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Message Signature Laundry Faridabad on WhatsApp at +91 79827 28745"
                  className="text-[#071422] hover:text-[#0A5EB0] underline underline-offset-4 tabular-nums"
                >
                  {SITE_CONTACT.phoneDisplay}
                </a>
              </p>
              <p>
                Email:{' '}
                <a
                  href={`mailto:${SITE_CONTACT.email}`}
                  className="text-[#071422] hover:text-[#0A5EB0] underline underline-offset-4"
                >
                  {SITE_CONTACT.email}
                </a>
              </p>
              <p>Website: {SITE_CONTACT.website}</p>
            </div>

            <div className="md:col-span-3 space-y-2 text-sm text-[#3A4D61]">
              <p className="font-semibold text-[#071422]">Faridabad Guides</p>
              <ul className="space-y-1.5 text-[13px]">
                {SEO_LANDING_PAGES.map((page) => (
                  <li key={page.slug}>
                    <a
                      href={page.slug}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigateSeoPage(page.slug);
                      }}
                      className="hover:text-[#071422] hover:underline underline-offset-4 transition-colors"
                    >
                      {page.navLabel}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-2 space-y-2 text-sm text-[#3A4D61]">
              <p className="font-semibold text-[#071422]">Links</p>
              <ul className="space-y-1.5 text-[13px]">
                <li>
                  <a
                    href="#plans"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateHome('#plans');
                    }}
                    className="hover:text-[#071422] transition-colors"
                  >
                    Plans
                  </a>
                </li>
                <li>
                  <a
                    href="#how-it-works"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateHome('#how-it-works');
                    }}
                    className="hover:text-[#071422] transition-colors"
                  >
                    How It Works
                  </a>
                </li>
                <li>
                  <a
                    href="#faqs"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateHome('#faqs');
                    }}
                    className="hover:text-[#071422] transition-colors"
                  >
                    FAQs
                  </a>
                </li>
                <li>
                  <a
                    href="#service-areas"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateHome('#service-areas');
                    }}
                    className="hover:text-[#071422] transition-colors"
                  >
                    Service Areas
                  </a>
                </li>
                <li>
                  <a
                    href="#book"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateHome('#book');
                    }}
                    className="hover:text-[#071422] transition-colors"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-[#D8E2EC] flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs text-[#5F7286]">
            <p>
              © {new Date().getFullYear()} {SITE_CONTACT.brandName} · Tigaon Road, Neharpar, Faridabad {SITE_CONTACT.pinCode}.
            </p>
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              {schemaReport && (
                <>
                  <button
                    type="button"
                    onClick={onOpenSchemaValidator}
                    data-testid="schema-status-indicator"
                    aria-label={`Inspect JSON-LD Schema markup (${schemaReport.passedCount} of ${schemaReport.totalChecks} checks passed)`}
                    className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[11.5px] font-medium transition-colors cursor-pointer ${
                      schemaReport.status === 'valid'
                        ? 'border-[#0E7A5F]/25 bg-[#F2FBF8] text-[#0B5E49] hover:border-[#0E7A5F]/50 hover:bg-[#E6F7F1]'
                        : schemaReport.status === 'warning'
                          ? 'border-[#D97706]/35 bg-[#FFFBEB] text-[#92400E] hover:bg-[#FEF3C7]'
                          : 'border-[#DC2626]/35 bg-[#FEF2F2] text-[#991B1B] hover:bg-[#FEE2E2]'
                    }`}
                  >
                    {schemaReport.status === 'valid' ? (
                      <ShieldCheck className="h-3.5 w-3.5 text-[#0E7A5F]" aria-hidden="true" />
                    ) : schemaReport.status === 'warning' ? (
                      <AlertTriangle className="h-3.5 w-3.5 text-[#D97706]" aria-hidden="true" />
                    ) : (
                      <AlertCircle className="h-3.5 w-3.5 text-[#DC2626]" aria-hidden="true" />
                    )}
                    <span className="tabular-nums">
                      {schemaReport.status === 'valid'
                        ? `Schema Verified · ${schemaReport.passedCount}/${schemaReport.totalChecks}`
                        : schemaReport.status === 'warning'
                          ? `Schema Warnings · ${schemaReport.passedCount}/${schemaReport.totalChecks}`
                          : `Schema Errors · ${schemaReport.errorCount}`}
                    </span>
                  </button>
                  <span aria-hidden="true" className="hidden sm:inline">
                    ·
                  </span>
                </>
              )}
              <button
                type="button"
                onClick={() => onOpenLegal('terms')}
                className="hover:text-[#071422] underline-offset-4 hover:underline cursor-pointer"
              >
                Terms &amp; Conditions
              </button>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => onOpenLegal('privacy')}
                className="hover:text-[#071422] underline-offset-4 hover:underline cursor-pointer"
              >
                Privacy Policy
              </button>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

interface MobileStickyBarProps {
  onBookPickup: () => void;
  hidden?: boolean;
}

export function MobileStickyBar({ onBookPickup, hidden }: MobileStickyBarProps) {
  if (hidden) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#DCE5EE] bg-white/95 backdrop-blur-md px-4 py-1.5 md:hidden">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onBookPickup}
          className="flex-1 h-10 rounded-md bg-[#0A5EB0] px-4 text-sm font-medium text-white whitespace-nowrap hover:bg-[#084B8E] transition-colors cursor-pointer"
        >
          Book a Pickup
        </button>
        <a
          href={SITE_CONTACT.whatsappBaseUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Signature Laundry Faridabad on WhatsApp"
          className="inline-flex h-10 items-center justify-center rounded-md border border-[#C6D5E3] bg-white px-3.5 text-sm font-medium text-[#071422] whitespace-nowrap hover:bg-[#F3F6FA] transition-colors"
        >
          WhatsApp
        </a>
      </div>
    </div>
  );
}

interface DryCleaningQuoteModalProps {
  open: boolean;
  initialItems: string[];
  initialAddress: string;
  onClose: () => void;
}

export function DryCleaningQuoteModal({
  open,
  initialItems,
  initialAddress,
  onClose,
}: DryCleaningQuoteModalProps) {
  const [selected, setSelected] = useState<string[]>(initialItems);
  const [address, setAddress] = useState(initialAddress);

  useEffect(() => {
    if (open) {
      setSelected(initialItems);
      setAddress(initialAddress);
    }
  }, [open, initialItems, initialAddress]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const toggleItem = (item: string) => {
    setSelected((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const previewMsg = buildDryCleaningQuoteMessage(selected, address);
  const quoteUrl = buildDryCleaningQuoteUrl(selected, address);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0C1B2A]/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dry-cleaning-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-lg rounded-xl border border-[#DCE5EE] bg-white p-6 shadow-xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3
              id="dry-cleaning-modal-title"
              className="font-display text-xl font-medium text-[#0C1B2A]"
            >
              Ask for a Dry-Cleaning Quote
            </h3>
            <p className="mt-1 text-sm text-[#3E5063]">
              Select the items you need cleaned and send the message on WhatsApp for rates.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dry-cleaning quote dialog"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md text-[#3E5063] hover:bg-[#F4F7FA] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 space-y-2">
          {DRY_CLEANING_ITEMS.map((item) => (
            <label
              key={item}
              className="flex items-center gap-3 rounded-md border border-[#DCE5EE] px-3 py-2.5 text-sm text-[#0C1B2A] cursor-pointer hover:bg-[#F4F7FA]"
            >
              <input
                type="checkbox"
                checked={selected.includes(item)}
                onChange={() => toggleItem(item)}
                className="h-4 w-4 accent-[#0A5EB0]"
              />
              <span>{item}</span>
            </label>
          ))}
        </div>

        <div className="mt-4">
          <label htmlFor="quote-area" className="block text-xs font-medium text-[#3E5063]">
            Sector or society in Faridabad (optional)
          </label>
          <input
            id="quote-area"
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="e.g. Sector 79, Greater Faridabad"
            className="mt-1.5 w-full min-h-[42px] rounded-md border border-[#C6D5E3] px-3 py-2 text-sm text-[#0C1B2A] focus:border-[#0A5EB0] focus:outline-none focus:ring-2 focus:ring-[#0A5EB0]/15"
          />
        </div>

        <div className="mt-4">
          <p className="text-xs font-medium text-[#64748B]">Prefilled WhatsApp message</p>
          <pre className="mt-1.5 whitespace-pre-wrap rounded-md border border-[#DCE5EE] bg-[#F4F7FA] p-3 font-sans text-xs leading-relaxed text-[#3E5063]">
            {previewMsg}
          </pre>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[42px] rounded-md border border-[#C6D5E3] px-4 py-2 text-sm font-medium text-[#0C1B2A] hover:bg-[#F4F7FA] cursor-pointer"
          >
            Cancel
          </button>
          <a
            href={quoteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-[#0A5EB0] px-5 py-2 text-sm font-medium text-white hover:bg-[#084B8E]"
          >
            <span>Send Quote Request on WhatsApp</span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}

interface LegalModalProps {
  doc: LegalDocType;
  onClose: () => void;
}

export function LegalModal({ doc, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!doc) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [doc, onClose]);

  if (!doc) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0C1B2A]/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-lg rounded-xl border border-[#DCE5EE] bg-white p-6 shadow-xl max-h-[85vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-4 border-b border-[#DCE5EE] pb-4">
          <h3
            id="legal-modal-title"
            className="font-display text-xl font-medium text-[#0C1B2A]"
          >
            {doc === 'terms' ? 'Terms & Conditions' : 'Privacy Policy'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close legal dialog"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md text-[#3E5063] hover:bg-[#F4F7FA] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {doc === 'terms' ? (
          <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#3E5063]">
            <p>
              Monthly plans cover eligible everyday garments washed and steam-ironed within your selected monthly garment allowance.
            </p>
            <p>
              Garments are counted at pickup and confirmed with you before processing. Bulky items, household linens, delicate fabrics and dry-clean-only items may count differently or be quoted separately.
            </p>
            <p>
              Pickup slots, delivery estimates, pause requests, cancellations and extra-garment rates are confirmed directly on WhatsApp ({SITE_CONTACT.phoneDisplay}) before processing.
            </p>
          </div>
        ) : (
          <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#3E5063]">
            <p>
              Signature Laundry collects only the contact name, mobile number, pickup address and plan preference you enter so we can coordinate doorstep pickup and delivery in Faridabad via WhatsApp.
            </p>
            <p>
              Your booking draft may be saved locally in your browser so you do not have to re-enter your address on future visits. We do not sell or share your personal details with third-party marketers.
            </p>
            <p>
              For data or service queries, email {SITE_CONTACT.email} or message {SITE_CONTACT.phoneDisplay}.
            </p>
          </div>
        )}

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] rounded-md bg-[#0A5EB0] px-5 py-2 text-sm font-medium text-white hover:bg-[#084B8E] cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
