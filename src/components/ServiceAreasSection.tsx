import { useState } from "react";
import { Search, X } from "lucide-react";
import type { BookingSelection } from "../App";
import {
  LOCAL_FARIDABAD_REVIEWS,
  filterFaridabadCoverage,
  type CoverageZoneFilter,
} from "../utils/faridabadCoverage";
import { buildDirectOfferWhatsAppUrl } from "../utils/whatsappBooking";

interface ServiceAreasSectionProps {
  onBookArea: (selection: BookingSelection) => void;
}

interface AreaCluster {
  zone: Exclude<CoverageZoneFilter, "All Zones">;
  shortLabel: string;
  subtitle: string;
  sectors: string[];
}

const AREA_CLUSTERS: AreaCluster[] = [
  {
    zone: "Greater Faridabad (Neharpar)",
    shortLabel: "Greater Faridabad",
    subtitle: "High-frequency daily pickup & 48-hour delivery routes",
    sectors: [
      "Sector 75 & Sector 76",
      "Sector 77, 78 & 79",
      "Sector 81, 82 & 83",
      "Sector 84, 85 & 86",
      "Sector 87, 88 & 89",
    ],
  },
  {
    zone: "Central & Established Faridabad",
    shortLabel: "Central Sectors",
    subtitle: "Scheduled doorstep service for independent homes & builder floors",
    sectors: [
      "Sector 14 & Sector 15",
      "Sector 16 & Sector 17",
      "Sector 21C & Sector 21D",
      "Sector 28 & Sector 29",
      "Sector 30 & Sector 31",
    ],
  },
  {
    zone: "Surajkund & North Faridabad Belt",
    shortLabel: "Surajkund Belt",
    subtitle: "48-hour scheduled pickup windows",
    sectors: [
      "Charmwood Village",
      "Greenfields Colony",
      "Surajkund Road Societies",
      "Sector 37 & Sector 46",
      "Ashoka Enclave",
    ],
  },
];

const ZONE_FILTER_TABS: Array<{ id: CoverageZoneFilter; label: string }> = [
  { id: "All Zones", label: "All Zones" },
  { id: "Greater Faridabad (Neharpar)", label: "Greater Faridabad" },
  { id: "Central & Established Faridabad", label: "Central Sectors" },
  { id: "Surajkund & North Faridabad Belt", label: "Surajkund Belt" },
];

export default function ServiceAreasSection({
  onBookArea,
}: ServiceAreasSectionProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [zoneFilter, setZoneFilter] = useState<CoverageZoneFilter>("All Zones");
  const [showAllMatches, setShowAllMatches] = useState(false);

  const matches = filterFaridabadCoverage(searchQuery, zoneFilter);
  const isFiltering = searchQuery.trim().length > 0 || zoneFilter !== "All Zones";
  const visibleMatches =
    isFiltering || showAllMatches ? matches : matches.slice(0, 6);

  const customAreaWhatsAppUrl = buildDirectOfferWhatsAppUrl(
    {
      planName: "Coverage Check — 10-Cloth Trial / Monthly Pass",
      priceLabel: "₹399 / ₹2,999",
    },
    searchQuery.trim()
      ? `Checking doorstep pickup slot availability for: ${searchQuery.trim()}, Faridabad`
      : "Checking doorstep pickup slot availability in my Faridabad sector."
  );

  return (
    <section
      id="areas"
      className="bg-white py-16 sm:py-24 lg:py-28 border-t border-slate-200/70 scroll-mt-16 sm:scroll-mt-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-14 sm:space-y-16">
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">
                Faridabad Service Coverage
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 text-balance">
                Doorstep pickup across Faridabad.
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Operating from Tigaon Road (Neharpar) with reliable 48-hour
                pickup and delivery loops. Search your society or sector below
                to pre-fill your pickup booking.
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                onBookArea({
                  planName: "10-Cloth Trial",
                  priceLabel: "₹399",
                  garmentCount: "10 garments",
                })
              }
              className="w-full sm:w-auto self-start md:self-auto inline-flex min-h-[48px] items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-900 whitespace-nowrap transition hover:bg-slate-50 active:scale-[0.98] touch-manipulation cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              Book ₹399 Trial in Your Sector
            </button>
          </div>

          <div
            data-testid="coverage-finder"
            className="mt-8 sm:mt-10 rounded-2xl border border-slate-200 bg-slate-50/60 p-5 sm:p-6 space-y-5"
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="relative flex-1">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  data-testid="coverage-search-input"
                  placeholder="Search society or sector (e.g. Park Grandeura, Sector 15, RPS Savana)"
                  aria-label="Search Faridabad society or sector"
                  className="w-full min-h-[46px] rounded-xl border border-slate-200 bg-white pl-10 pr-11 py-2.5 text-base sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                />
                {searchQuery && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => setSearchQuery("")}
                    className="absolute right-1.5 top-1/2 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>

              <div
                role="group"
                aria-label="Filter Faridabad coverage zones"
                className="flex flex-wrap items-center gap-1 rounded-xl bg-slate-200/70 p-1 shrink-0"
              >
                {ZONE_FILTER_TABS.map((tab) => {
                  const active = zoneFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setZoneFilter(tab.id)}
                      className={`min-h-[40px] rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition touch-manipulation cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                        active
                          ? "bg-white text-slate-950 shadow-sm"
                          : "text-slate-600 hover:text-slate-950"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {visibleMatches.length > 0 ? (
              <div className="space-y-4">
                <div
                  data-testid="coverage-results-grid"
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3"
                >
                  {visibleMatches.map((entry) => (
                    <button
                      key={entry.name}
                      type="button"
                      onClick={() =>
                        onBookArea({
                          planName: "10-Cloth Trial",
                          priceLabel: "₹399",
                          garmentCount: "10 garments",
                          areaHint: entry.areaChip,
                          societyHint: `${entry.name} (${entry.sectorOrBelt})`,
                        })
                      }
                      className="text-left rounded-xl border border-slate-200 bg-white p-4 transition hover:border-blue-700 hover:bg-blue-50/30 active:scale-[0.99] touch-manipulation cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 flex flex-col justify-between gap-2.5"
                    >
                      <div>
                        <p className="text-sm font-bold text-slate-950">
                          {entry.name}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-500">
                          {entry.sectorOrBelt}
                        </p>
                      </div>
                      <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100 text-xs">
                        <span className="text-slate-600 truncate">
                          {entry.pickupCadence}
                        </span>
                        <span className="font-semibold text-blue-700 whitespace-nowrap shrink-0">
                          Book →
                        </span>
                      </div>
                    </button>
                  ))}
                </div>

                {!isFiltering && matches.length > 6 && (
                  <div className="flex justify-center">
                    <button
                      type="button"
                      onClick={() => setShowAllMatches((prev) => !prev)}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 whitespace-nowrap hover:bg-slate-50 transition cursor-pointer touch-manipulation focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                    >
                      {showAllMatches
                        ? "Show top 6 hubs"
                        : `View all ${matches.length} listed Faridabad hubs`}
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div
                data-testid="coverage-empty-state"
                className="rounded-xl border border-slate-200 bg-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <p className="text-sm font-bold text-slate-950">
                    Need pickup in &ldquo;{searchQuery.trim()}&rdquo;?
                  </p>
                  <p className="text-xs text-slate-600">
                    We expand Neharpar and central Faridabad loops weekly.
                    Confirm instant slot availability on WhatsApp or pre-fill it
                    in your pickup request.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 shrink-0">
                  <a
                    href={customAreaWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-blue-700 px-4 py-2.5 text-xs font-semibold text-white whitespace-nowrap transition hover:bg-blue-800 active:scale-[0.98] touch-manipulation"
                  >
                    Ask on WhatsApp →
                  </a>
                  <button
                    type="button"
                    onClick={() =>
                      onBookArea({
                        planName: "10-Cloth Trial",
                        priceLabel: "₹399",
                        garmentCount: "10 garments",
                        areaHint: "Other Faridabad Sector",
                        societyHint: searchQuery.trim(),
                      })
                    }
                    className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 whitespace-nowrap transition hover:bg-slate-50 cursor-pointer touch-manipulation"
                  >
                    Pre-fill Booking
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {AREA_CLUSTERS.map((cluster) => (
              <div
                key={cluster.zone}
                className="rounded-2xl border border-slate-200 bg-slate-50/50 p-6 flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-lg font-bold text-slate-950">
                    {cluster.zone}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    {cluster.subtitle}
                  </p>

                  <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
                    {cluster.sectors.map((sector) => (
                      <li key={sector} className="flex items-center gap-2.5">
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-blue-700 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{sector}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onBookArea({
                      planName: "10-Cloth Trial",
                      priceLabel: "₹399",
                      garmentCount: "10 garments",
                      areaHint:
                        cluster.zone === "Greater Faridabad (Neharpar)"
                          ? "Greater Faridabad (Sec 75–89)"
                          : cluster.zone === "Central & Established Faridabad"
                          ? "Central Faridabad (Sec 14–21C)"
                          : "South / NIT / Surajkund",
                    })
                  }
                  className="mt-4 inline-flex min-h-[44px] items-center text-left text-xs font-semibold text-blue-700 hover:text-blue-800 transition cursor-pointer touch-manipulation focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
                >
                  Book pickup in {cluster.zone} →
                </button>
              </div>
            ))}
          </div>
        </div>

        <div
          data-testid="faridabad-local-reviews"
          className="pt-12 border-t border-slate-200 space-y-8"
        >
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">
              Neighborhood Feedback
            </p>
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
              Trusted by households across Faridabad sectors.
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {LOCAL_FARIDABAD_REVIEWS.map((review) => (
              <blockquote
                key={review.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-col justify-between gap-5"
              >
                <p className="text-sm text-slate-700 leading-relaxed">
                  &ldquo;{review.quote}&rdquo;
                </p>
                <footer className="pt-4 border-t border-slate-100 space-y-0.5">
                  <p className="text-sm font-bold text-slate-950">
                    {review.residentName}
                  </p>
                  <p className="text-xs text-slate-500">
                    <span>{review.neighborhood}</span>
                    <span aria-hidden="true"> · </span>
                    <span className="font-medium text-blue-700">
                      {review.planUsed}
                    </span>
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
