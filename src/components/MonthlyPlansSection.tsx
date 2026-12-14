import { ArrowRight, MessageCircle } from "lucide-react";
import type { BookingSelection } from "../App";
import { buildDirectOfferWhatsAppUrl } from "../utils/whatsappBooking";

interface MonthlyPlansSectionProps {
  onSelectPlan: (selection: BookingSelection) => void;
}

interface PlanItem {
  id: string;
  name: string;
  audience: string;
  price: string;
  cadence: string;
  perItemNote: string;
  featured?: boolean;
  ctaLabel: string;
  whatsappLabel: string;
  garmentCount: string;
  features: string[];
}

const PLANS: PlanItem[] = [
  {
    id: "trial-10",
    name: "10-Cloth Trial",
    audience: "First-time test load in Faridabad",
    price: "₹399",
    cadence: "one-time trial",
    perItemNote: "10 garments · Wash & Steam Iron",
    ctaLabel: "Schedule Slot on Form",
    whatsappLabel: "1-Tap WhatsApp · ₹399",
    garmentCount: "10 garments",
    features: [
      "10 everyday garments washed & steam-pressed",
      "48-hour doorstep pickup & return cycle",
      "Doorstep garment count & WhatsApp summary",
      "Ideal before switching to a monthly pass",
    ],
  },
  {
    id: "flagship-60",
    name: "60-Cloth Monthly Pass",
    audience: "Regular households & busy professionals",
    price: "₹2,999",
    cadence: "/ month",
    perItemNote: "60 garments · ~₹49.98 / cloth",
    featured: true,
    ctaLabel: "Schedule Slot on Form",
    whatsappLabel: "1-Tap WhatsApp · ₹2,999",
    garmentCount: "60 garments",
    features: [
      "60 garments/month with Wash & Steam Iron",
      "48-hour turnaround on scheduled pickups",
      "Complimentary seasonal blanket or blazer care perk",
      "Priority WhatsApp slot scheduling in Faridabad",
    ],
  },
  {
    id: "starter-30",
    name: "30-Cloth Starter Pass",
    audience: "Singles, couples & lighter monthly loads",
    price: "₹1,649",
    cadence: "/ month",
    perItemNote: "30 garments · Wash & Steam Iron",
    ctaLabel: "Schedule Slot on Form",
    whatsappLabel: "1-Tap WhatsApp · ₹1,649",
    garmentCount: "30 garments",
    features: [
      "30 garments/month with Wash & Steam Iron",
      "48-hour doorstep turnaround",
      "Clear item-count rules on bulky linens",
      "Easy WhatsApp renewal and slot updates",
    ],
  },
];

export default function MonthlyPlansSection({
  onSelectPlan,
}: MonthlyPlansSectionProps) {
  return (
    <section
      id="plans"
      className="bg-white py-14 sm:py-24 lg:py-28 scroll-mt-16 sm:scroll-mt-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">
            Garment-Count Plans
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 text-balance">
            Simple garment counts. Zero weight guesswork.
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            Every plan runs on our 48-hour turnaround in Faridabad. Book in one
            tap on WhatsApp or customize your pickup slot below.
          </p>
        </div>

        <div className="mt-8 sm:mt-12 grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6 items-stretch">
          {PLANS.map((plan) => {
            const directWhatsAppUrl = buildDirectOfferWhatsAppUrl({
              planName: plan.name,
              priceLabel: plan.price,
              garmentCount: plan.garmentCount,
            });

            return (
              <div
                key={plan.id}
                data-testid={`plan-card-${plan.id}`}
                className={`rounded-2xl p-5 sm:p-7 flex flex-col justify-between transition ${
                  plan.featured
                    ? "border-2 border-blue-700 bg-slate-50/70 shadow-sm"
                    : "border border-slate-200 bg-white"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-lg font-bold text-slate-950">
                      {plan.name}
                    </h3>
                    {plan.featured && (
                      <span className="text-xs font-semibold text-blue-700 whitespace-nowrap shrink-0">
                        Flagship Pass
                      </span>
                    )}
                  </div>

                  <p className="mt-1.5 text-sm text-slate-600">
                    {plan.audience}
                  </p>

                  <div className="mt-5 sm:mt-6 pb-5 sm:pb-6 border-b border-slate-200/80">
                    <div className="flex items-baseline gap-1.5 tabular-nums">
                      <span className="text-4xl font-bold tracking-tight text-slate-950">
                        {plan.price}
                      </span>
                      <span className="text-sm font-medium text-slate-500">
                        {plan.cadence}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs font-medium text-slate-500 tabular-nums">
                      {plan.perItemNote}
                    </p>
                  </div>

                  <ul className="mt-5 sm:mt-6 space-y-3 text-sm text-slate-700">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-700"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 sm:mt-8 flex flex-col gap-2.5">
                  <a
                    href={directWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid={`plan-whatsapp-${plan.id}`}
                    className={`inline-flex w-full min-h-[48px] items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold whitespace-nowrap transition active:scale-[0.98] touch-manipulation focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 ${
                      plan.featured
                        ? "bg-blue-700 text-white shadow-sm hover:bg-blue-800"
                        : "bg-slate-900 text-white hover:bg-slate-800"
                    }`}
                  >
                    <MessageCircle
                      className="h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{plan.whatsappLabel}</span>
                  </a>

                  <button
                    type="button"
                    data-testid={`plan-select-${plan.id}`}
                    onClick={() =>
                      onSelectPlan({
                        planName: plan.name,
                        priceLabel: plan.price,
                        garmentCount: plan.garmentCount,
                      })
                    }
                    className="inline-flex w-full min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 whitespace-nowrap transition hover:bg-slate-50 active:scale-[0.98] touch-manipulation focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 cursor-pointer"
                  >
                    <span>{plan.ctaLabel}</span>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-slate-500"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
