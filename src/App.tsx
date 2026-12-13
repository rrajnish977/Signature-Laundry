import { useEffect, useRef, useState } from 'react';
import { BookingSection } from './components/BookingSection';
import { DryCleaningSection } from './components/DryCleaningSection';
import { FaqSection } from './components/FaqSection';
import {
  DryCleaningQuoteModal,
  FinalCtaAndFooter,
  LegalModal,
  MobileStickyBar,
  type LegalDocType,
} from './components/FooterAndModals';
import { GarmentCountSection } from './components/GarmentCountSection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { MonthlyPlansSection } from './components/MonthlyPlansSection';
import { SeoLandingPage } from './components/SeoLandingPage';
import { ServiceAreasSection } from './components/ServiceAreasSection';
import { TrialOfferModal } from './components/TrialOfferModal';
import type { SeoPageSlug } from './data/seoPages';
import type { PlanId } from './data/siteContent';
import type { BookingFormValues } from './utils/laundry';
import { isTrialOfferQuery, resolveSeoPageByPath, syncDocumentSeo } from './utils/seo';

const STORAGE_KEY = 'signature_laundry_booking_draft_v1';

const DEFAULT_BOOKING_VALUES: BookingFormValues = {
  name: '',
  mobile: '',
  address: '',
  planId: 'signature-60',
  slot: 'Morning',
};

function loadInitialBookingDraft(): BookingFormValues {
  if (typeof window === 'undefined') return DEFAULT_BOOKING_VALUES;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_BOOKING_VALUES;
    const parsed = JSON.parse(raw) as Partial<BookingFormValues>;
    return {
      name: typeof parsed.name === 'string' ? parsed.name : '',
      mobile: typeof parsed.mobile === 'string' ? parsed.mobile : '',
      address: typeof parsed.address === 'string' ? parsed.address : '',
      planId:
        parsed.planId === 'trial-10' ||
        parsed.planId === 'smart-30' ||
        parsed.planId === 'signature-60' ||
        parsed.planId === 'household-100'
          ? parsed.planId
          : 'signature-60',
      slot:
        parsed.slot === 'Morning' || parsed.slot === 'Afternoon' || parsed.slot === 'Evening'
          ? parsed.slot
          : 'Morning',
    };
  } catch {
    return DEFAULT_BOOKING_VALUES;
  }
}

export default function App() {
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );
  const [bookingValues, setBookingValues] = useState<BookingFormValues>(loadInitialBookingDraft);
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [quoteItems, setQuoteItems] = useState<string[]>([]);
  const [legalDoc, setLegalDoc] = useState<LegalDocType>(null);
  const [trialModalOpen, setTrialModalOpen] = useState<boolean>(() =>
    typeof window !== 'undefined' ? isTrialOfferQuery(window.location.search) : false
  );

  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const activeSeoPage = resolveSeoPageByPath(pathname);

  useEffect(() => {
    const handlePopState = () => {
      setPathname(window.location.pathname);
      if (isTrialOfferQuery(window.location.search)) {
        setTrialModalOpen(true);
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    syncDocumentSeo(activeSeoPage);
  }, [activeSeoPage]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(bookingValues));
    } catch {
      // Ignore storage quota or private browsing errors
    }
  }, [bookingValues]);

  const scrollToElementId = (elementId: string, focusName = false) => {
    const el = document.getElementById(elementId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (focusName) {
      setTimeout(() => {
        nameInputRef.current?.focus({ preventScroll: true });
      }, 350);
    }
  };

  const scrollToBooking = () => {
    scrollToElementId('book', true);
  };

  const navigateHome = (sectionHash?: string) => {
    const hashId = sectionHash?.replace(/^#/, '');
    if (pathname !== '/') {
      window.history.pushState({}, '', sectionHash ? `/${sectionHash}` : '/');
      setPathname('/');
      if (hashId) {
        setTimeout(() => scrollToElementId(hashId, hashId === 'book'), 80);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    if (hashId) {
      scrollToElementId(hashId, hashId === 'book');
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const navigateSeoPage = (slug: SeoPageSlug) => {
    const targetPage = resolveSeoPageByPath(slug);
    window.history.pushState({}, '', slug);
    setPathname(slug);
    if (targetPage) {
      setBookingValues((prev) => ({
        ...prev,
        planId: targetPage.defaultPlanId,
        address: prev.address.trim() ? prev.address : targetPage.defaultAddressHint,
      }));
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleSelectPlan = (planId: PlanId) => {
    setBookingValues((prev) => ({ ...prev, planId }));
    scrollToBooking();
  };

  const handleUseAreaInBooking = (areaText: string) => {
    setBookingValues((prev) => ({ ...prev, address: areaText }));
    scrollToBooking();
  };

  const handleOpenDryCleaningQuote = (selectedItems: string[]) => {
    setQuoteItems(selectedItems);
    setQuoteModalOpen(true);
  };

  const handleCloseTrialModal = () => {
    setTrialModalOpen(false);
    if (typeof window !== 'undefined' && isTrialOfferQuery(window.location.search)) {
      const cleanUrl = `${window.location.pathname}${window.location.hash}`;
      window.history.replaceState({}, '', cleanUrl);
    }
  };

  const anyModalOpen = quoteModalOpen || legalDoc !== null || trialModalOpen;

  return (
    <div className="min-h-screen bg-[#FCFDFF] text-[#071422]">
      <Header onBookPickup={scrollToBooking} onNavigateHome={navigateHome} />

      <main>
        {activeSeoPage ? (
          <SeoLandingPage
            page={activeSeoPage}
            bookingValues={bookingValues}
            onChangeBooking={setBookingValues}
            nameInputRef={nameInputRef}
            onNavigateHome={navigateHome}
            onNavigateSeoPage={navigateSeoPage}
            onOpenDryCleaningQuote={handleOpenDryCleaningQuote}
            onBookPickup={scrollToBooking}
          />
        ) : (
          <>
            <HeroSection onBookTrial={() => handleSelectPlan('trial-10')} />

            <MonthlyPlansSection
              selectedPlanId={bookingValues.planId}
              onSelectPlan={handleSelectPlan}
            />

            <HowItWorksSection />

            <GarmentCountSection />

            <DryCleaningSection onOpenQuote={handleOpenDryCleaningQuote} />

            <FaqSection />

            <ServiceAreasSection
              onUseAreaInBooking={handleUseAreaInBooking}
              onNavigateSeoPage={navigateSeoPage}
            />

            <BookingSection
              values={bookingValues}
              onChange={setBookingValues}
              nameInputRef={nameInputRef}
            />
          </>
        )}
      </main>

      <FinalCtaAndFooter
        onOpenLegal={setLegalDoc}
        onNavigateHome={navigateHome}
        onNavigateSeoPage={navigateSeoPage}
      />

      <MobileStickyBar onBookPickup={scrollToBooking} hidden={anyModalOpen} />

      <TrialOfferModal
        open={trialModalOpen}
        initialValues={bookingValues}
        onClose={handleCloseTrialModal}
        onSyncDraft={setBookingValues}
      />

      <DryCleaningQuoteModal
        open={quoteModalOpen}
        initialItems={quoteItems}
        initialAddress={bookingValues.address}
        onClose={() => setQuoteModalOpen(false)}
      />

      <LegalModal doc={legalDoc} onClose={() => setLegalDoc(null)} />
    </div>
  );
}
