# SIGNATURE LAUNDRY (`signaturelaundry.in`) | COMPLETE TOP-1% REVAMP & CODE BUNDLE

This single master file combines your **Top-1% Design & Layout System**, **Faridabad 48-Hour Garment-Count Strategy (`₹2,999` 60-Cloth Pass + `₹399` Trial)**, and **all refactored React components** ready to paste into `rrajnish977/signature-laundry`.

---

## 1. DESIGN SYSTEM & LAYOUT ARCHITECTURE

* **Color System (60-30-10 Discipline):**
  * **60% Surface:** Crisp White (`#FFFFFF`) alternating with Off-White (`#F8FAFC`).
  * **30% Typography & Contrast:** Deep Slate Ink (`#0F172A` / `#1E293B`) and subtle `1px` borders (`#E2E8F0`).
  * **10% Primary Interactive Accent:** Electric Royal Blue (`#1D4ED8` / `#2563EB`) for primary CTAs and active states.
* **Core Conversion Flow:**
  1. `Header.tsx` (Sticky single-row nav + 1 primary CTA)
  2. `HeroSection.tsx` (48-Hour promise + ₹399 Trial & ₹2,999 Pass CTAs + clean studio photography)
  3. `GarmentCountSection.tsx` + `WhatsAppMessagePreviewCard.tsx` (Doorstep piece-count rules + live WhatsApp receipt preview)
  4. `MonthlyPlansSection.tsx` (`₹399` 10-Cloth Trial, `₹2,999` Flagship 60-Cloth Pass, `₹1,649` 30-Cloth Starter Pass)
  5. `DryCleaningSection.tsx` & `HowItWorksSection.tsx` (Specialty care + 4-step workflow)
  6. `ServiceAreasSection.tsx` (Greater Faridabad / Neharpar Sectors 75–89 & Central Faridabad Sectors 14, 15, 21C)
  7. `BookingSection.tsx` + `BookingWizard.tsx` (Single unified booking section forwarding straight to WhatsApp `+91 7982728745`—zero competing modals or admin panel)
  8. `FaqSection.tsx` + `FooterAndModals.tsx` (Objection handling + clean slate footer)

---

## 2. `src/App.tsx`

```tsx
import { useState } from "react";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import GarmentCountSection from "./components/GarmentCountSection";
import WhatsAppMessagePreviewCard from "./components/WhatsAppMessagePreviewCard";
import MonthlyPlansSection from "./components/MonthlyPlansSection";
import DryCleaningSection from "./components/DryCleaningSection";
import HowItWorksSection from "./components/HowItWorksSection";
import ServiceAreasSection from "./components/ServiceAreasSection";
import BookingSection from "./components/BookingSection";
import FaqSection from "./components/FaqSection";
import FooterAndModals from "./components/FooterAndModals";

export type BookingSelection = {
  planName: string;
  priceLabel: string;
  garmentCount?: string;
};

export function App() {
  const [selectedOffer, setSelectedOffer] = useState<BookingSelection>({
    planName: "10-Cloth Trial",
    priceLabel: "₹399",
    garmentCount: "10 garments",
  });

  const handleSelectOffer = (offer: BookingSelection) => {
    setSelectedOffer(offer);
    const target = document.getElementById("booking");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 antialiased selection:bg-blue-600 selection:text-white">
      <Header
        onBookClick={() =>
          handleSelectOffer({
            planName: "10-Cloth Trial",
            priceLabel: "₹399",
            garmentCount: "10 garments",
          })
        }
      />

      <main>
        <HeroSection
          onStartTrial={() =>
            handleSelectOffer({
              planName: "10-Cloth Trial",
              priceLabel: "₹399",
              garmentCount: "10 garments",
            })
          }
          onSeePlans={() => {
            const el = document.getElementById("plans");
            el?.scrollIntoView({ behavior: "smooth", block: "start" });
          }}
        />

        <section
          aria-label="Garment count and WhatsApp updates"
          className="bg-slate-50 border-y border-slate-200/70 py-20 lg:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <GarmentCountSection />
            </div>
            <div className="lg:col-span-5">
              <WhatsAppMessagePreviewCard />
            </div>
          </div>
        </section>

        <MonthlyPlansSection onSelectPlan={handleSelectOffer} />

        <DryCleaningSection
          onBookSpecialty={(serviceLabel) =>
            handleSelectOffer({
              planName: serviceLabel,
              priceLabel: "Custom / Per-Piece",
            })
          }
        />

        <HowItWorksSection />

        <ServiceAreasSection
          onBookArea={(areaLabel) =>
            handleSelectOffer({
              planName: `Pickup — ${areaLabel}`,
              priceLabel: "₹399 Trial / ₹2,999 Pass",
            })
          }
        />

        <BookingSection
          selectedOffer={selectedOffer}
          onChangeOffer={setSelectedOffer}
        />

        <FaqSection />
      </main>

      <FooterAndModals />
    </div>
  );
}

export default App;
```

---

## 3. `src/components/HeroSection.tsx`

```tsx
import MediaFrame from "./MediaFrame";
import heroPressedStackImg from "../assets/images/crisp_hero_pressed_stack_1797182838720.jpg";

interface HeroSectionProps {
  onStartTrial: () => void;
  onSeePlans: () => void;
}

export default function HeroSection({
  onStartTrial,
  onSeePlans,
}: HeroSectionProps) {
  return (
    <section className="bg-white pt-10 pb-16 sm:pt-14 sm:pb-24 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">
              Signature Laundry · Faridabad
            </p>

            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-950 leading-[1.08] max-w-[18ch]">
              Fresh, Crisp Clothes. Back in 48 Hours.
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-[58ch]">
              Predictable garment-count laundry and steam pressing with free
              doorstep pickup across Faridabad—paired with transparent counting
              and instant WhatsApp updates.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={onStartTrial}
                className="inline-flex items-center justify-center rounded-xl bg-blue-700 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2"
              >
                Book 10-Cloth Trial · ₹399
              </button>

              <button
                type="button"
                onClick={onSeePlans}
                className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-3.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2"
              >
                60-Cloth Monthly Pass · ₹2,999
              </button>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-500 tabular-nums">
              <span>48-hour turnaround</span>
              <span aria-hidden="true">·</span>
              <span>Garment-count clarity</span>
              <span aria-hidden="true">·</span>
              <span>WhatsApp booking &amp; updates</span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <MediaFrame
              src={heroPressedStackImg}
              alt="Neatly steam-pressed folded garments prepared by Signature Laundry in Faridabad"
              aspectClass="aspect-[4/3]"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
```

---

## 4. `src/components/GarmentCountSection.tsx`

```tsx
interface CountRule {
  title: string;
  detail: string;
}

const COUNT_RULES: CountRule[] = [
  {
    title: "Counted Piece-by-Piece at Pickup",
    detail:
      "Shirts, trousers, kurtas, tops, and everyday wear are counted clearly at your doorstep so you know your exact garment count from the start.",
  },
  {
    title: "Transparent Rules for Bulky Items",
    detail:
      "Heavy or oversized items—such as double bedsheets, quilts, winter blankets, or blazers—follow clear item-count or specialty-care rules rather than surprise weight billing.",
  },
  {
    title: "Dedicated 48-Hour Care Cycle",
    detail:
      "Every load gets proper washing, stain and collar attention, drying, and steam pressing within 48 hours across our Faridabad pickup routes.",
  },
];

export default function GarmentCountSection() {
  return (
    <div className="space-y-6">
      <div className="space-y-2.5">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">
          Garment-Count Transparency
        </p>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
          Built around exact garment counts, not guesswork.
        </h2>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-[60ch]">
          Instead of arguing over scale readings or rushing clothes out in a few
          hours, Signature Laundry pairs clear piece counts with a reliable
          48-hour turnaround in Faridabad.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {COUNT_RULES.map((rule) => (
          <div
            key={rule.title}
            className="rounded-2xl border border-slate-200/90 bg-white p-5"
          >
            <h3 className="text-sm font-bold text-slate-950">{rule.title}</h3>
            <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
              {rule.detail}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
```

---

## 5. `src/components/WhatsAppMessagePreviewCard.tsx`

```tsx
export default function WhatsAppMessagePreviewCard() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm">
      <div className="flex items-center justify-between border-b border-slate-100 pb-3.5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-blue-700">
            WhatsApp Updates
          </p>
          <p className="text-sm font-bold text-slate-950">
            Signature Laundry · Faridabad
          </p>
        </div>
        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 tabular-nums">
          48h SLA
        </span>
      </div>

      <div className="mt-4 space-y-3 text-sm">
        <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-4 text-slate-700 leading-relaxed space-y-2.5">
          <p className="font-semibold text-slate-900">
            Pickup &amp; Garment Count Confirmed
          </p>
          <p className="tabular-nums text-xs sm:text-sm">
            <strong>Plan / Offer:</strong> 60-Cloth Monthly Pass (₹2,999)
            <br />
            <strong>Logged Count:</strong> 18 garments (Wash &amp; Steam Iron)
            <br />
            <strong>Area:</strong> Sector 86, Greater Faridabad
            <br />
            <strong>Scheduled Return:</strong> Within 48 hours
          </p>
          <p className="text-xs text-slate-500">
            Questions or slot changes? Reply directly on WhatsApp.
          </p>
        </div>

        <div className="rounded-xl bg-blue-50/70 border border-blue-100 px-4 py-3 text-xs sm:text-sm text-slate-800">
          <span className="font-semibold text-blue-900">
            Delivery Heads-Up:{" "}
          </span>
          Your steam-pressed garments are ready and scheduled for doorstep
          delivery within our 48-hour window.
        </div>
      </div>
    </div>
  );
}
```

---

## 6. `src/components/MonthlyPlansSection.tsx`

```tsx
import type { BookingSelection } from "../App";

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
    ctaLabel: "Start ₹399 Trial",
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
    ctaLabel: "Choose 60-Cloth Pass",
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
    ctaLabel: "Choose 30-Cloth Pass",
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
      className="bg-white py-20 sm:py-24 lg:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">
            Garment-Count Plans
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950">
            Simple garment counts. Zero weight guesswork.
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            Every plan runs on our 48-hour turnaround in Faridabad. Start with a
            10-cloth trial or lock in monthly predictability with the 60-cloth
            pass.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`rounded-2xl p-7 flex flex-col justify-between transition ${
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
                    <span className="rounded-full bg-blue-700 px-3 py-1 text-xs font-semibold text-white">
                      Flagship Pass
                    </span>
                  )}
                </div>

                <p className="mt-1.5 text-sm text-slate-600">{plan.audience}</p>

                <div className="mt-6 pb-6 border-b border-slate-200/80">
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

                <ul className="mt-6 space-y-3 text-sm text-slate-700">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-700"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() =>
                  onSelectPlan({
                    planName: plan.name,
                    priceLabel: plan.price,
                    garmentCount: plan.garmentCount,
                  })
                }
                className={`mt-8 w-full rounded-xl px-4 py-3 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 ${
                  plan.featured
                    ? "bg-blue-700 text-white hover:bg-blue-800"
                    : "border border-slate-300 bg-white text-slate-900 hover:bg-slate-50"
                }`}
              >
                {plan.ctaLabel}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
```

---

## 7. `src/components/ServiceAreasSection.tsx`

```tsx
interface ServiceAreasSectionProps {
  onBookArea: (areaLabel: string) => void;
}

interface AreaCluster {
  zone: string;
  subtitle: string;
  sectors: string[];
}

const AREA_CLUSTERS: AreaCluster[] = [
  {
    zone: "Greater Faridabad (Neharpar)",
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

export default function ServiceAreasSection({
  onBookArea,
}: ServiceAreasSectionProps) {
  return (
    <section
      id="areas"
      className="bg-white py-20 sm:py-24 lg:py-28 border-t border-slate-200/70 scroll-mt-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">
              Faridabad Service Coverage
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950">
              Doorstep pickup across Faridabad.
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Operating from Tigaon Road (Neharpar) with reliable 48-hour
              pickup and delivery loops across Greater Faridabad and key central
              sectors.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onBookArea("Faridabad Doorstep Pickup")}
            className="self-start md:self-auto inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-50"
          >
            Check Slot in Your Sector
          </button>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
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
                onClick={() => onBookArea(cluster.zone)}
                className="mt-6 text-left text-xs font-semibold text-blue-700 hover:text-blue-800"
              >
                Book pickup in {cluster.zone} →
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
```

---

## 8. `src/components/BookingSection.tsx` & `src/components/BookingWizard.tsx`

### `src/components/BookingSection.tsx`
```tsx
import type { Dispatch, SetStateAction } from "react";
import type { BookingSelection } from "../App";
import BookingWizard from "./BookingWizard";

interface BookingSectionProps {
  selectedOffer: BookingSelection;
  onChangeOffer: Dispatch<SetStateAction<BookingSelection>>;
}

export default function BookingSection({
  selectedOffer,
  onChangeOffer,
}: BookingSectionProps) {
  return (
    <section
      id="booking"
      className="bg-slate-50 border-t border-slate-200/80 py-20 sm:py-24 lg:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">
              Schedule Pickup
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950">
              Book your doorstep pickup in Faridabad.
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Select your trial or monthly garment-count pass, choose your
              Faridabad sector or society, and send your booking straight to
              WhatsApp for instant slot confirmation.
            </p>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-2 text-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
                Selected Option
              </p>
              <p className="font-bold text-slate-950 tabular-nums">
                {selectedOffer.planName} · {selectedOffer.priceLabel}
              </p>
              {selectedOffer.garmentCount && (
                <p className="text-xs text-slate-600 tabular-nums">
                  Allocation: {selectedOffer.garmentCount} · 48-hour turnaround
                </p>
              )}
            </div>
          </div>

          <div className="lg:col-span-7">
            <BookingWizard
              selectedOffer={selectedOffer}
              onChangeOffer={onChangeOffer}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
```

### `src/components/BookingWizard.tsx`
```tsx
import {
  useEffect,
  useState,
  type Dispatch,
  type FormEvent,
  type SetStateAction,
} from "react";
import type { BookingSelection } from "../App";

interface BookingWizardProps {
  selectedOffer: BookingSelection;
  onChangeOffer: Dispatch<SetStateAction<BookingSelection>>;
}

const OFFER_OPTIONS: BookingSelection[] = [
  {
    planName: "10-Cloth Trial",
    priceLabel: "₹399",
    garmentCount: "10 garments",
  },
  {
    planName: "60-Cloth Monthly Pass",
    priceLabel: "₹2,999",
    garmentCount: "60 garments / month",
  },
  {
    planName: "30-Cloth Starter Pass",
    priceLabel: "₹1,649",
    garmentCount: "30 garments / month",
  },
  {
    planName: "Dry Clean / Specialty Care",
    priceLabel: "Per-Piece",
    garmentCount: "Custom care",
  },
];

const WHATSAPP_NUMBER = "917982728745";

export default function BookingWizard({
  selectedOffer,
  onChangeOffer,
}: BookingWizardProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [locality, setLocality] = useState("");
  const [pickupDay, setPickupDay] = useState("Tomorrow");
  const [timeSlot, setTimeSlot] = useState("Morning (8:30 AM – 11:00 AM)");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    const matchesPreset = OFFER_OPTIONS.some(
      (opt) => opt.planName === selectedOffer.planName
    );
    if (!matchesPreset) {
      setNotes((prev) => prev || `Selected: ${selectedOffer.planName}`);
    }
  }, [selectedOffer.planName]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const lines = [
      "Hi Signature Laundry, I'd like to book a pickup in Faridabad.",
      `Plan / Offer: ${selectedOffer.planName} (${selectedOffer.priceLabel})`,
      `Name: ${name.trim() || "Customer"}`,
      `Phone: ${phone.trim() || "Not provided"}`,
      `Faridabad Sector / Society: ${locality.trim() || "Faridabad"}`,
      `Preferred Pickup: ${pickupDay} · ${timeSlot}`,
      notes.trim() ? `Notes: ${notes.trim()}` : null,
    ].filter(Boolean);

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-5"
    >
      <div>
        <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-slate-600 mb-2.5">
          1. Choose Plan or Service
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {OFFER_OPTIONS.map((option) => {
            const isSelected = selectedOffer.planName === option.planName;
            return (
              <button
                key={option.planName}
                type="button"
                onClick={() => onChangeOffer(option)}
                className={`text-left rounded-xl border p-3.5 transition ${
                  isSelected
                    ? "border-blue-700 bg-blue-50/50 ring-1 ring-blue-700"
                    : "border-slate-200 bg-white hover:bg-slate-50"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-slate-950">
                    {option.planName}
                  </span>
                  <span className="text-xs font-semibold text-blue-700 tabular-nums">
                    {option.priceLabel}
                  </span>
                </div>
                {option.garmentCount && (
                  <p className="mt-1 text-xs text-slate-500 tabular-nums">
                    {option.garmentCount} · 48h delivery
                  </p>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="booking-name"
            className="block text-xs font-semibold text-slate-700 mb-1.5"
          >
            Your Name
          </label>
          <input
            id="booking-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Rohan Sharma"
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
          />
        </div>

        <div>
          <label
            htmlFor="booking-phone"
            className="block text-xs font-semibold text-slate-700 mb-1.5"
          >
            WhatsApp / Mobile Number
          </label>
          <input
            id="booking-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXX XXXXX"
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-600/20 tabular-nums"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="booking-locality"
          className="block text-xs font-semibold text-slate-700 mb-1.5"
        >
          Sector, Society or Landmark in Faridabad
        </label>
        <input
          id="booking-locality"
          type="text"
          required
          value={locality}
          onChange={(e) => setLocality(e.target.value)}
          placeholder="e.g. Sector 86, Sector 15, or Sector 21C, Faridabad"
          className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="booking-day"
            className="block text-xs font-semibold text-slate-700 mb-1.5"
          >
            Pickup Day
          </label>
          <select
            id="booking-day"
            value={pickupDay}
            onChange={(e) => setPickupDay(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
          >
            <option value="Today">Today</option>
            <option value="Tomorrow">Tomorrow</option>
            <option value="Within 2 Days">Within 2 Days</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="booking-slot"
            className="block text-xs font-semibold text-slate-700 mb-1.5"
          >
            Preferred Time Window
          </label>
          <select
            id="booking-slot"
            value={timeSlot}
            onChange={(e) => setTimeSlot(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
          >
            <option value="Morning (8:30 AM – 11:00 AM)">
              Morning (8:30 AM – 11:00 AM)
            </option>
            <option value="Afternoon (12:00 PM – 4:00 PM)">
              Afternoon (12:00 PM – 4:00 PM)
            </option>
            <option value="Evening (5:30 PM – 8:30 PM)">
              Evening (5:30 PM – 8:30 PM)
            </option>
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="booking-notes"
          className="block text-xs font-semibold text-slate-700 mb-1.5"
        >
          Garment Notes (Optional)
        </label>
        <input
          id="booking-notes"
          type="text"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Approximate garment count, stain notes, or bulky items"
          className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
        />
      </div>

      <button
        type="submit"
        className="w-full rounded-xl bg-blue-700 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2"
      >
        Confirm Pickup via WhatsApp
      </button>
    </form>
  );
}
```

---

## 9. `src/components/FaqSection.tsx`

```tsx
import { useState } from "react";

interface FaqItem {
  question: string;
  answer: string;
}

const FAQS: FaqItem[] = [
  {
    question: "How does the ₹2,999 (60-Cloth Monthly Pass) work?",
    answer:
      "You get 60 everyday garments washed and steam-pressed over the month with free doorstep pickup and a 48-hour turnaround across our Faridabad coverage sectors, plus a seasonal blanket or blazer care perk.",
  },
  {
    question: "Can I try Signature Laundry before buying a monthly pass?",
    answer:
      "Yes. Start with our 10-Cloth Trial at ₹399 (Wash & Steam Iron with 48-hour doorstep pickup and return) to experience our garment care and punctuality first.",
  },
  {
    question: "Why is the turnaround 48 hours?",
    answer:
      "A 48-hour cycle allows proper stain and collar attention, separate hygienic washing, thorough drying, and crisp steam pressing—without rushing your clothes.",
  },
  {
    question: "What counts as one garment versus bulky items?",
    answer:
      "Everyday wear such as shirts, t-shirts, trousers, jeans, kurtas, and tops count as 1 garment each. Double bedsheets, quilts, heavy winter blankets, and blazers follow clear multi-count or specialty dry-cleaning rules confirmed at pickup.",
  },
  {
    question: "How do I schedule pickups or pause my plan?",
    answer:
      "Everything runs directly on WhatsApp (+91 7982728745). Message us anytime to book a pickup slot, check remaining garment count, or pause while travelling.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="bg-white py-20 sm:py-24 lg:py-28 border-t border-slate-200/70 scroll-mt-20"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">
            Frequently Asked Questions
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950">
            Clear answers before your first pickup.
          </h2>
        </div>

        <div className="mt-10 divide-y divide-slate-200 border-y border-slate-200">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question} className="py-5">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 text-left"
                >
                  <span className="text-base font-semibold text-slate-950">
                    {item.question}
                  </span>
                  <span className="text-sm font-semibold text-blue-700 shrink-0 tabular-nums">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                {isOpen && (
                  <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
```

---

## 10. `src/components/FooterAndModals.tsx`

```tsx
export default function FooterAndModals() {
  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-white/10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="space-y-3">
            <p className="text-lg font-bold text-white tracking-tight">
              Signature Laundry
            </p>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Garment-count laundry subscriptions, steam pressing, and specialty
              care with 48-hour doorstep pickup and delivery in Faridabad.
            </p>
            <p className="text-xs text-slate-500">
              Tigaon Road, Sector 82/86 (Neharpar), Faridabad, Haryana 121002
            </p>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
              Navigation
            </p>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#plans" className="hover:text-white transition">
                  Monthly Plans (₹2,999 Pass)
                </a>
              </li>
              <li>
                <a href="#areas" className="hover:text-white transition">
                  Faridabad Service Areas
                </a>
              </li>
              <li>
                <a href="#booking" className="hover:text-white transition">
                  Book ₹399 Trial / Pickup
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition">
                  Garment Count &amp; 48h FAQs
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
              Contact &amp; Hours
            </p>
            <ul className="space-y-2 text-sm tabular-nums">
              <li>
                <a
                  href="tel:+917982728745"
                  className="hover:text-white transition"
                >
                  +91 7982728745
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/917982728745"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:text-blue-300 transition"
                >
                  Chat on WhatsApp
                </a>
              </li>
              <li className="text-slate-400">Mon – Sun: 9:00 AM – 8:30 PM</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Signature Laundry Faridabad. All rights reserved.</p>
          <p>48-Hour Turnaround · Doorstep Garment Count</p>
        </div>
      </div>
    </footer>
  );
}
```