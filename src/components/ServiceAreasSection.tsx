import { useState, type FormEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SEO_LANDING_PAGES, type SeoPageSlug } from '../data/seoPages';
import { PRIORITY_AREA_GROUPS, SITE_CONTACT } from '../data/siteContent';
import {
  buildAreaInquiryUrl,
  checkFaridabadArea,
  type AreaCheckResult,
} from '../utils/laundry';

interface ServiceAreasSectionProps {
  onUseAreaInBooking: (areaText: string) => void;
  onNavigateSeoPage: (slug: SeoPageSlug) => void;
}

const QUICK_AREA_EXAMPLES = [
  'Park Grandeura',
  'Puri Pranayam',
  'Sector 15',
  'Sector 21C',
] as const;

export function ServiceAreasSection({
  onUseAreaInBooking,
  onNavigateSeoPage,
}: ServiceAreasSectionProps) {
  const [areaInput, setAreaInput] = useState('');
  const [result, setResult] = useState<AreaCheckResult | null>(null);

  const runCheck = (query: string) => {
    setAreaInput(query);
    setResult(checkFaridabadArea(query));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setResult(checkFaridabadArea(areaInput));
  };

  return (
    <section id="service-areas" className="bg-[#FCFDFF] py-20 sm:py-28 border-b border-[#D8E2EC]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14 items-start">
          {/* Left Column: Faridabad Priority Areas */}
          <div className="lg:col-span-6">
            <p className="inline-flex items-center gap-2.5 text-[13px] font-medium tracking-[0.03em] text-[#0B7C90]">
              <span aria-hidden="true" className="h-px w-5 bg-[#0B7C90]/60" />
              <span>Service areas</span>
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.3rem,3.8vw,3.2rem)] font-medium tracking-[-0.02em] text-[#071422] leading-[1.06]">
              Doorstep laundry service across Faridabad.
            </h2>
            <p className="mt-4 text-[15.5px] leading-[1.7] text-[#3A4D61]">
              Operating from {SITE_CONTACT.addressShort}, we serve high-rise societies across Greater Faridabad (Neharpar) and Central Faridabad seven days a week.
            </p>

            <div className="mt-8 divide-y divide-[#D8E2EC] border-t border-b border-[#D8E2EC]">
              {PRIORITY_AREA_GROUPS.map((group) => (
                <div key={group.region} className="py-5">
                  <h3 className="text-base font-semibold text-[#071422]">{group.region}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#3A4D61]">{group.summary}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Interactive Check Your Area Panel */}
          <div className="lg:col-span-6">
            <div className="rounded-xl border border-[#D8E2EC] bg-[#F3F6FA] p-6 sm:p-8">
              <h3 className="font-display text-2xl font-medium text-[#071422]">Check Your Area</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#3A4D61]">
                Enter your sector number or residential society in Faridabad to check our priority pickup zones.
              </p>

              <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-3 sm:flex-row">
                <label htmlFor="faridabad-area-input" className="sr-only">
                  Your Faridabad sector or society
                </label>
                <input
                  id="faridabad-area-input"
                  type="text"
                  value={areaInput}
                  onChange={(e) => setAreaInput(e.target.value)}
                  placeholder="e.g. Park Grandeura, Sector 82, Sector 15..."
                  className="flex-1 min-h-[46px] rounded-md border border-[#C6D5E3] bg-white px-3.5 py-2.5 text-sm text-[#071422] placeholder:text-[#94A3B8] focus:border-[#0A5EB0] focus:outline-none focus:ring-2 focus:ring-[#0A5EB0]/15"
                />
                <button
                  type="submit"
                  className="min-h-[46px] rounded-md bg-[#0A5EB0] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 hover:bg-[#084B8E] transition-colors cursor-pointer"
                >
                  Check Your Area
                </button>
              </form>

              <div className="mt-3.5 flex flex-wrap items-center gap-x-3.5 gap-y-1 text-xs text-[#5F7286]">
                <span>Try:</span>
                {QUICK_AREA_EXAMPLES.map((example) => (
                  <button
                    key={example}
                    type="button"
                    onClick={() => runCheck(example)}
                    className="font-medium text-[#0A5EB0] underline underline-offset-4 hover:text-[#084B8E] cursor-pointer"
                  >
                    {example}
                  </button>
                ))}
              </div>

              {result && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-6 rounded-lg border border-[#D8E2EC] bg-white p-4 sm:p-5"
                >
                  <p className="text-xs font-semibold text-[#0B7C90]">
                    {result.status === 'priority'
                      ? `Priority zone · ${result.matchedZone}`
                      : result.status === 'confirm'
                        ? 'Route confirmation needed'
                        : 'Enter an area'}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#3A4D61]">
                    {result.message}
                  </p>

                  {result.status === 'priority' && (
                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => onUseAreaInBooking(`${result.query}, Faridabad`)}
                        className="inline-flex min-h-[40px] items-center justify-center rounded-md bg-[#0A5EB0] px-4 py-2 text-xs font-medium text-white whitespace-nowrap hover:bg-[#084B8E] transition-colors cursor-pointer"
                      >
                        Book pickup for {result.query}
                      </button>
                      {result.matchedGuideSlug && (
                        <a
                          href={result.matchedGuideSlug}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigateSeoPage(result.matchedGuideSlug!);
                          }}
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#0A5EB0] underline underline-offset-4 hover:text-[#084B8E]"
                        >
                          <span>View {result.matchedGuideLabel}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  )}

                  {result.status === 'confirm' && (
                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <a
                        href={buildAreaInquiryUrl(result.query)}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Confirm pickup availability in ${result.query} on WhatsApp`}
                        className="inline-flex min-h-[40px] items-center justify-center rounded-md bg-[#0A5EB0] px-4 py-2 text-xs font-medium text-white whitespace-nowrap hover:bg-[#084B8E] transition-colors"
                      >
                        Confirm on WhatsApp
                      </a>
                      <button
                        type="button"
                        onClick={() => onUseAreaInBooking(`${result.query}, Faridabad`)}
                        className="text-xs font-medium text-[#0A5EB0] underline underline-offset-4 hover:text-[#084B8E] cursor-pointer"
                      >
                        Still fill booking form
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Direct-Answer Faridabad Laundry Guide (GEO / AI Citation Block + Programmatic Local Guides) */}
        <div
          id="faridabad-laundry-guide"
          className="mt-14 pt-12 border-t border-[#D8E2EC] grid grid-cols-1 gap-10 lg:grid-cols-12 items-start"
        >
          <div className="lg:col-span-5">
            <p className="inline-flex items-center gap-2.5 text-[13px] font-medium tracking-[0.03em] text-[#0B7C90]">
              <span aria-hidden="true" className="h-px w-5 bg-[#0B7C90]/60" />
              <span>Faridabad Laundry Guide</span>
            </p>
            <h3 className="mt-3 font-display text-[clamp(1.85rem,3vw,2.45rem)] font-medium tracking-[-0.02em] text-[#071422] leading-[1.1]">
              Direct facts on our Faridabad doorstep service.
            </h3>
            <p className="mt-4 text-sm sm:text-[15px] leading-[1.75] text-[#3A4D61]">
              Signature Laundry (located at {SITE_CONTACT.addressShort}) is a subscription-based doorstep laundry and steam-ironing service offering 60 clothes per month for ₹2,999 with a 48-hour turnaround and separate-drum hygienic washing.
            </p>
            <dl className="mt-6 grid grid-cols-2 gap-4 pt-5 border-t border-[#D8E2EC] text-xs sm:text-[13px]">
              <div>
                <dt className="text-[#5F7286]">Operating hours</dt>
                <dd className="mt-1 font-semibold text-[#071422]">{SITE_CONTACT.hoursDisplay}</dd>
              </div>
              <div>
                <dt className="text-[#5F7286]">Turnaround &amp; trial</dt>
                <dd className="mt-1 font-semibold text-[#071422]">48-hr delivery · 10 clothes @ ₹399</dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.02em] text-[#5F7286]">
              Explore local sector &amp; plan pages in Faridabad
            </p>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 gap-3">
              {SEO_LANDING_PAGES.map((page) => (
                <a
                  key={page.slug}
                  href={page.slug}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateSeoPage(page.slug);
                  }}
                  className="group flex items-start justify-between gap-3 rounded-lg border border-[#D8E2EC] bg-[#FCFDFF] p-4 hover:border-[#0A5EB0]/45 hover:bg-[#F3F6FA] transition-colors"
                >
                  <div className="min-w-0">
                    <span className="block text-[11.5px] font-medium text-[#0B7C90]">
                      {page.categoryLabel}
                    </span>
                    <span className="mt-1 block text-sm font-semibold text-[#071422] group-hover:text-[#0A5EB0] transition-colors leading-snug">
                      {page.navLabel}
                    </span>
                  </div>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-[#5F7286] group-hover:text-[#0A5EB0] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 mt-0.5"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
