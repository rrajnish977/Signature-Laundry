import { useEffect, useState, type RefObject } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Minus, Plus } from 'lucide-react';
import {
  SEO_LANDING_PAGES,
  type SeoLandingPageConfig,
  type SeoPageSlug,
} from '../data/seoPages';
import { SITE_CONTACT } from '../data/siteContent';
import type { BookingFormValues } from '../utils/laundry';
import { BookingSection } from './BookingSection';
import { DryCleaningSection } from './DryCleaningSection';

interface SeoLandingPageProps {
  page: SeoLandingPageConfig;
  bookingValues: BookingFormValues;
  onChangeBooking: (next: BookingFormValues) => void;
  nameInputRef: RefObject<HTMLInputElement | null>;
  onNavigateHome: (sectionHash?: string) => void;
  onNavigateSeoPage: (slug: SeoPageSlug) => void;
  onOpenDryCleaningQuote: (items: string[]) => void;
  onBookPickup: () => void;
}

export function SeoLandingPage({
  page,
  bookingValues,
  onChangeBooking,
  nameInputRef,
  onNavigateHome,
  onNavigateSeoPage,
  onOpenDryCleaningQuote,
  onBookPickup,
}: SeoLandingPageProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const relatedPages = SEO_LANDING_PAGES.filter((item) => item.slug !== page.slug);

  useEffect(() => {
    setOpenFaqIndex(0);
  }, [page.slug]);

  const whatsappDirectUrl = `${SITE_CONTACT.whatsappBaseUrl}?text=${encodeURIComponent(
    `Hi Signature Laundry, I am inquiring via ${page.navLabel}. Please confirm pickup slot availability in Faridabad.`
  )}`;

  return (
    <article>
      {/* Dedicated Midnight Architectural Hero */}
      <section className="relative overflow-hidden bg-[#061220] text-white border-b border-[#142538]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(14,133,153,0.22),_transparent_56%)]"
        />
        <div className="relative mx-auto max-w-6xl px-4 pt-10 pb-12 sm:px-6 lg:pt-14 lg:pb-16">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-white/70">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigateHome();
              }}
              className="inline-flex items-center gap-1.5 text-white/85 hover:text-[#8CE0F3] transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Signature Laundry Home</span>
            </a>
            <span aria-hidden="true">/</span>
            <span className="text-white/60">{page.categoryLabel}</span>
          </nav>

          <div className="mt-8 max-w-3xl">
            <p className="inline-flex items-center gap-3 text-[13px] font-medium tracking-[0.04em] text-[#8CE0F3]">
              <span aria-hidden="true" className="h-px w-7 bg-[#8CE0F3]/65" />
              <span>{page.kicker}</span>
            </p>
            <h1 className="mt-4 font-display text-[clamp(2.55rem,4.5vw,4.1rem)] font-medium leading-[1.04] tracking-[-0.02em] text-white">
              {page.headline}{' '}
              <span className="italic font-normal text-[#8CE0F3]">{page.headlineAccent}</span>
            </h1>
            <p className="mt-5 max-w-2xl text-[15.5px] sm:text-[17px] leading-[1.7] text-white/80">
              {page.intro}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onBookPickup}
                className="group inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-md bg-white px-6 py-3 text-sm font-semibold text-[#071422] whitespace-nowrap hover:bg-[#E8F3FC] transition-colors cursor-pointer"
              >
                <span>Schedule Doorstep Pickup</span>
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 text-[#0A5EB0] transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </button>
              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Message Signature Laundry on WhatsApp about ${page.navLabel}`}
                className="inline-flex min-h-[48px] items-center justify-center rounded-md border border-white/30 bg-white/[0.06] px-6 py-3 text-sm font-medium text-white whitespace-nowrap hover:bg-white/[0.14] transition-colors"
              >
                WhatsApp {SITE_CONTACT.phoneDisplay}
              </a>
            </div>
          </div>

          {/* 3-Column Highlights Ledger */}
          <div className="mt-12 pt-8 border-t border-white/15 grid grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-white/15">
            {page.highlights.map((item, idx) => (
              <div
                key={item.label}
                className={idx === 0 ? 'sm:pr-8' : idx === 1 ? 'sm:px-8' : 'sm:pl-8'}
              >
                <p className="text-xs font-medium text-[#8CE0F3]">{item.label}</p>
                <p className="mt-1 font-display text-3xl font-medium text-white tabular-nums">
                  {item.value}
                </p>
                <p className="mt-1.5 text-xs sm:text-[13.5px] leading-relaxed text-white/75">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Covered Areas / Plan Inclusions + Direct-Answer GEO Summary */}
      <section className="bg-[#FCFDFF] py-16 sm:py-24 border-b border-[#D8E2EC]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2.5 text-[13px] font-medium tracking-[0.03em] text-[#0B7C90]">
              <span aria-hidden="true" className="h-px w-5 bg-[#0B7C90]/60" />
              <span>Coverage &amp; inclusions</span>
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.4vw,2.9rem)] font-medium tracking-[-0.02em] text-[#071422] leading-[1.08]">
              {page.coveredAreasHeading}
            </h2>

            <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 divide-y sm:divide-y-0 border-t border-[#D8E2EC]">
              {page.coveredAreas.map((area) => (
                <li
                  key={area}
                  className="py-3.5 border-b border-[#D8E2EC] flex items-start gap-3 text-sm text-[#071422]"
                >
                  <span aria-hidden="true" className="mt-2 h-px w-3 shrink-0 bg-[#0A5EB0]" />
                  <span>{area}</span>
                </li>
              ))}
            </ul>
          </div>

          <aside className="lg:col-span-5 rounded-xl border border-[#D8E2EC] bg-[#F3F6FA] p-6 sm:p-8 space-y-5">
            <div>
              <p className="text-xs font-semibold text-[#0B7C90]">{page.directAnswerTitle}</p>
              <p className="mt-2.5 text-sm leading-[1.75] text-[#3A4D61]">
                {page.directAnswerCopy}
              </p>
            </div>
            <div className="border-t border-[#D8E2EC] pt-4 text-xs text-[#3A4D61] space-y-1.5">
              <p className="font-semibold text-[#071422]">Faridabad Processing Studio</p>
              <p>{SITE_CONTACT.addressShort}</p>
              <p>{SITE_CONTACT.hoursDisplay}</p>
            </div>
          </aside>
        </div>
      </section>

      {/* Optional Dry Cleaning Quote Builder for the Dry-Cleaning SEO page */}
      {page.isDryCleaningFocus && (
        <DryCleaningSection onOpenQuote={onOpenDryCleaningQuote} />
      )}

      {/* Route-Specific Direct-Answer FAQs */}
      <section className="bg-[#F3F6FA] py-16 sm:py-22 border-b border-[#D8E2EC]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="inline-flex items-center gap-2.5 text-[13px] font-medium tracking-[0.03em] text-[#0B7C90]">
              <span aria-hidden="true" className="h-px w-5 bg-[#0B7C90]/60" />
              <span>Local FAQs</span>
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.2vw,2.75rem)] font-medium tracking-[-0.02em] text-[#071422] leading-[1.08]">
              Common questions.
            </h2>
          </div>
          <div className="lg:col-span-8">
            <div className="divide-y divide-[#D8E2EC] rounded-xl border border-[#D8E2EC] bg-[#FCFDFF] px-5 sm:px-8">
              {page.faqs.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={faq.question}>
                    <h3>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        className="flex w-full items-center justify-between gap-4 py-5 text-left text-sm sm:text-base font-semibold text-[#071422] hover:text-[#0A5EB0] transition-colors cursor-pointer"
                      >
                        <span>{faq.question}</span>
                        <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center text-[#0A5EB0]">
                          {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                        </span>
                      </button>
                    </h3>
                    {isOpen && (
                      <div className="pb-5 pr-8 text-sm sm:text-[15px] leading-relaxed text-[#3A4D61]">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Embedded Pre-Configured Booking Form */}
      <BookingSection
        values={bookingValues}
        onChange={onChangeBooking}
        nameInputRef={nameInputRef}
      />

      {/* Cross-Link Hub to Remaining 5 Faridabad SEO Pages */}
      <section className="bg-[#FCFDFF] py-14 sm:py-18 border-b border-[#D8E2EC]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
            <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#071422]">
              More Faridabad laundry guides
            </h2>
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigateHome('#plans');
              }}
              className="text-sm font-medium text-[#0A5EB0] underline underline-offset-4 hover:text-[#084B8E]"
            >
              Compare all monthly plans on Home
            </a>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {relatedPages.map((item) => (
              <a
                key={item.slug}
                href={item.slug}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateSeoPage(item.slug);
                }}
                className="group flex items-start justify-between gap-3 rounded-lg border border-[#D8E2EC] bg-[#FCFDFF] p-4 hover:border-[#0A5EB0]/45 hover:bg-[#F3F6FA] transition-colors"
              >
                <div className="min-w-0">
                  <span className="block text-[11.5px] font-medium text-[#0B7C90]">
                    {item.categoryLabel}
                  </span>
                  <span className="mt-1 block text-sm font-semibold text-[#071422] group-hover:text-[#0A5EB0] leading-snug">
                    {item.navLabel}
                  </span>
                </div>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-[#5F7286] group-hover:text-[#0A5EB0] mt-0.5"
                />
              </a>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
