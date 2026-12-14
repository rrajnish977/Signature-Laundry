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
import MobileStickyBookingBar from "./components/MobileStickyBookingBar";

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
          className="bg-slate-50 border-y border-slate-200/70 py-14 sm:py-20 lg:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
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
              priceLabel: "Per-Piece",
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
      <MobileStickyBookingBar
        onBookTrial={() =>
          handleSelectOffer({
            planName: "10-Cloth Trial",
            priceLabel: "₹399",
            garmentCount: "10 garments",
          })
        }
      />
    </div>
  );
}

export default App;
