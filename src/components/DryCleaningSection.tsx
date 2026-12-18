import { useState } from "react";
import { MessageCircle } from "lucide-react";
import MediaFrame from "./MediaFrame";
import dryCleanRailImg from "../assets/images/crisp_dry_clean_rail_1797182837209.jpg";
import { buildDirectOfferWhatsAppUrl } from "../utils/whatsappBooking";
import {
  DRY_CLEAN_RATE_CARD,
  type DryCleanRateItem,
} from "../utils/faridabadCoverage";
import type { BookingSelection } from "../App";

interface DryCleaningSectionProps {
  onBookSpecialty: (selection: BookingSelection) => void;
}

interface SpecialtyItem {
  label: string;
  startingPrice: string;
  detail: string;
  filterCategory: DryCleanRateItem["category"];
}

const SPECIALTY_SERVICES: SpecialtyItem[] = [
  {
    label: "Suits, Blazers & Coats",
    startingPrice: "From ₹250",
    detail: "Structured solvent dry cleaning and shape-safe steam finishing.",
    filterCategory: "Suits & Blazers",
  },
  {
    label: "Sarees & Occasion Wear",
    startingPrice: "From ₹250",
    detail: "Gentle care for silk, embroidered, and delicate festive fabrics.",
    filterCategory: "Sarees & Occasion",
  },
  {
    label: "Blankets, Quilts & Razais",
    startingPrice: "From ₹250",
    detail: "Deep hygienic cleaning and full drying for winter bedding.",
    filterCategory: "Winter & Bedding",
  },
  {
    label: "Curtains & Household Linens",
    startingPrice: "From ₹150",
    detail: "Dust extraction, gentle wash, and crease-free pressing.",
    filterCategory: "Curtains & Linens",
  },
];

const RATE_CATEGORIES: Array<"All" | DryCleanRateItem["category"]> = [
  "All",
  "Suits & Blazers",
  "Sarees & Occasion",
  "Winter & Bedding",
  "Curtains & Linens",
];

export default function DryCleaningSection({
  onBookSpecialty,
}: DryCleaningSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | DryCleanRateItem["category"]
  >("All");

  const visibleRates =
    selectedCategory === "All"
      ? DRY_CLEAN_RATE_CARD
      : DRY_CLEAN_RATE_CARD.filter((row) => row.category === selectedCategory);

  return (
    <section
      id="dry-cleaning"
      className="bg-slate-50 border-y border-slate-200/70 py-14 sm:py-24 lg:py-28 scroll-mt-16 sm:scroll-mt-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <MediaFrame
              src={dryCleanRailImg}
              alt="Freshly dry-cleaned tailored navy blazers, crisp dress shirts, and silk sarees on wooden hangers"
              aspectClass="aspect-[4/3]"
            />
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2 space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">
                Dry Cleaning &amp; Specialty Care
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 text-balance">
                Transparent dry-cleaning rates. Zero surprise add-ons.
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Send blazers, silk sarees, heavy blankets, or household curtains
                alongside your regular pickup. Indicative per-piece rates are
                listed below and confirmed at pickup before processing.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {SPECIALTY_SERVICES.map((service) => {
                const quoteUrl = buildDirectOfferWhatsAppUrl(
                  {
                    planName: `Dry Clean — ${service.label}`,
                    priceLabel: service.startingPrice,
                  },
                  "Please confirm per-piece dry cleaning rate and pickup slot."
                );

                return (
                  <div
                    key={service.label}
                    className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 transition hover:border-slate-300"
                  >
                    <div>
                      <div className="flex items-baseline justify-between gap-2">
                        <h3 className="text-sm font-bold text-slate-950">
                          {service.label}
                        </h3>
                        <span className="text-xs font-semibold text-blue-700 tabular-nums whitespace-nowrap shrink-0">
                          {service.startingPrice}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                        {service.detail}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center gap-2">
                      <a
                        href={quoteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`WhatsApp quote for ${service.label}`}
                        className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700 whitespace-nowrap transition hover:bg-blue-100 active:scale-[0.98] touch-manipulation focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                      >
                        <MessageCircle
                          className="h-3.5 w-3.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>WhatsApp</span>
                      </a>

                      <button
                        type="button"
                        onClick={() =>
                          onBookSpecialty({
                            planName: `Dry Clean — ${service.label}`,
                            priceLabel: service.startingPrice,
                            garmentCount: "Custom per-piece care",
                          })
                        }
                        className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800 whitespace-nowrap transition hover:bg-slate-50 active:scale-[0.98] touch-manipulation focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 cursor-pointer"
                      >
                        Book Pickup
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div
          data-testid="dry-clean-rate-card"
          className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-slate-200">
            <div className="space-y-1">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">
                Per-Piece Rate Card
              </p>
              <h3 className="text-xl font-bold tracking-tight text-slate-950">
                Indicative Faridabad Dry-Cleaning &amp; Bedding Tariffs
              </h3>
            </div>

            <div
              role="group"
              aria-label="Filter dry cleaning rates by category"
              className="flex flex-wrap items-center gap-1 rounded-xl bg-slate-100 p-1"
            >
              {RATE_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`min-h-[40px] rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition touch-manipulation cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                      active
                        ? "bg-white text-slate-950 shadow-sm"
                        : "text-slate-600 hover:text-slate-950"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="divide-y divide-slate-200/80">
            {visibleRates.map((row) => (
              <div
                key={row.item}
                className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="min-w-0 space-y-0.5">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                    <span className="text-sm font-bold text-slate-950">
                      {row.item}
                    </span>
                    <span className="text-xs text-slate-400" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-xs font-medium text-slate-500 tabular-nums">
                      {row.turnaround}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600">{row.careNote}</p>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
                  <span className="text-sm font-bold text-slate-950 tabular-nums whitespace-nowrap">
                    {row.rateRange}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onBookSpecialty({
                        planName: `Dry Clean — ${row.item}`,
                        priceLabel: row.rateRange,
                        garmentCount: `${row.turnaround} turnaround`,
                      })
                    }
                    className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-blue-700 whitespace-nowrap transition hover:bg-blue-50 active:scale-[0.98] touch-manipulation cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                  >
                    Select Rate →
                  </button>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-4 pt-4 border-t border-slate-200/80 text-xs text-slate-500">
            Final quote depends on fabric delicate work or heavy stain
            pre-treatment and is always confirmed via WhatsApp before washing.
          </p>
        </div>
      </div>
    </section>
  );
}
