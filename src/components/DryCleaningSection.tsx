import { MessageCircle } from "lucide-react";
import MediaFrame from "./MediaFrame";
import dryCleanRailImg from "../assets/images/crisp_dry_clean_rail_1797182837209.jpg";
import { buildDirectOfferWhatsAppUrl } from "../utils/whatsappBooking";

interface DryCleaningSectionProps {
  onBookSpecialty: (serviceLabel: string) => void;
}

interface SpecialtyItem {
  label: string;
  detail: string;
}

const SPECIALTY_SERVICES: SpecialtyItem[] = [
  {
    label: "Suits, Blazers & Coats",
    detail: "Structured solvent dry cleaning and shape-safe steam finishing.",
  },
  {
    label: "Sarees & Occasion Wear",
    detail: "Gentle care for silk, embroidered, and delicate festive fabrics.",
  },
  {
    label: "Blankets, Quilts & Razais",
    detail: "Deep hygienic cleaning and full drying for winter bedding.",
  },
  {
    label: "Curtains & Household Linens",
    detail: "Dust extraction, gentle wash, and crease-free pressing.",
  },
];

export default function DryCleaningSection({
  onBookSpecialty,
}: DryCleaningSectionProps) {
  return (
    <section
      id="dry-cleaning"
      className="bg-slate-50 border-y border-slate-200/70 py-14 sm:py-24 lg:py-28 scroll-mt-16 sm:scroll-mt-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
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
                For garments that need dedicated dry cleaning.
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Send blazers, silk sarees, heavy blankets, or household curtains
                alongside your regular pickup. Rates are confirmed transparently
                on WhatsApp before processing.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {SPECIALTY_SERVICES.map((service) => {
                const quoteUrl = buildDirectOfferWhatsAppUrl(
                  {
                    planName: `Dry Clean — ${service.label}`,
                    priceLabel: "Per-Piece Quote",
                  },
                  "Please confirm per-piece dry cleaning rate and pickup slot."
                );

                return (
                  <div
                    key={service.label}
                    className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 transition hover:border-slate-300"
                  >
                    <div>
                      <h3 className="text-sm font-bold text-slate-950">
                        {service.label}
                      </h3>
                      <p className="mt-1 text-xs text-slate-600 leading-relaxed">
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
                          onBookSpecialty(`Dry Clean — ${service.label}`)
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
      </div>
    </section>
  );
}
