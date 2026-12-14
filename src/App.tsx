import { useEffect, useRef, useState } from 'react';
import { Calendar } from 'lucide-react';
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
import { PickupBookingModal } from './components/PickupBookingModal';
import { SchemaValidatorModal } from './components/SchemaValidatorModal';
import { SeoLandingPage } from './components/SeoLandingPage';
import { ServiceAreasSection } from './components/ServiceAreasSection';
import { TrialOfferModal } from './components/TrialOfferModal';
import type { SeoPageSlug } from './data/seoPages';
import { BOOKING_TIME_SLOTS, type PickupSlot, type PlanId } from './data/siteContent';
import { getUpcomingPickupDates, type BookingFormValues } from './utils/laundry';
import {
  isSchemaAuditQuery,
  validateDocumentJsonLd,
  type SchemaValidationReport,
} from './utils/schemaValidator';
import { isTrialOfferQuery, resolveSeoPageByPath, syncDocumentSeo } from './utils/seo';

declare global {
  interface Window {
    __validateSignatureSchema?: () => SchemaValidationReport;
  }
}

const STORAGE_KEY = 'signature_laundry_booking_draft_v1';

const VALID_SLOTS = new Set<PickupSlot>([
  ...BOOKING_TIME_SLOTS.map((s) => s.id),
  'Morning',
  'Afternoon',
  'Evening',
]);

function getDefaultPickupDate(): string {
  const upcoming = getUpcomingPickupDates(new Date(), 2);
  return upcoming[1]?.isoDate || upcoming[0]?.isoDate || '';
}

function getDefaultBookingValues(): BookingFormValues {
  return {
    name: '',
    mobile: '',
    address: '',
    planId: 'signature-60',
    slot: '10–12 PM',
    pickupDate: getDefaultPickupDate(),
  };
}

function loadInitialBookingDraft(): BookingFormValues {
  const defaults = getDefaultBookingValues();
  if (typeof window === 'undefined') return defaults;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Partial<BookingFormValues>;
    const parsedSlot =
      typeof parsed.slot === 'string' && VALID_SLOTS.has(parsed.slot as PickupSlot)
        ? (parsed.slot as PickupSlot)
        : defaults.slot;
    const normalizedSlot: PickupSlot =
      parsedSlot === 'Morning'
        ? '10–12 PM'
        : parsedSlot === 'Afternoon'
          ? '2–4 PM'
          : parsedSlot === 'Evening'
            ? '6–8 PM'
            : parsedSlot;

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
      slot: normalizedSlot,
      pickupDate:
        typeof parsed.pickupDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(parsed.pickupDate)
          ? parsed.pickupDate
          : defaults.pickupDate,
    };
  } catch {
    return defaults;
  }
}

export default function App() {
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );
  const [bookingValues, setBookingValues] = useState<BookingFormValues>(loadInitialBookingDraft);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [quoteItems, setQuoteItems] = useState<string[]>([]);
  const [legalDoc, setLegalDoc] = useState<LegalDocType>(null);
  const [trialModalOpen, setTrialModalOpen] = useState<boolean>(() =>
    typeof window !== 'undefined' ? isTrialOfferQuery(window.location.search) : false
  );
  const [schemaModalOpen, setSchemaModalOpen] = useState<boolean>(() =>
    typeof window !== 'undefined' ? isSchemaAuditQuery(window.location.search) : false
  );
  const [schemaReport, setSchemaReport] = useState<SchemaValidationReport | null>(null);
  const [bookingInView, setBookingInView] = useState(false);

  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const activeSeoPage = resolveSeoPageByPath(pathname);

  useEffect(() => {
    const handlePopState = () => {
      setPathname(window.location.pathname);
      if (isTrialOfferQuery(window.location.search)) {
        setTrialModalOpen(true);
      }
      if (isSchemaAuditQuery(window.location.search)) {
        setSchemaModalOpen(true);
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    syncDocumentSeo(activeSeoPage);
    setSchemaReport(validateDocumentJsonLd());
    window.__validateSignatureSchema = validateDocumentJsonLd;
    return () => {
      delete window.__validateSignatureSchema;
    };
  }, [activeSeoPage]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(bookingValues));
    } catch {
      // Ignore storage quota or private browsing errors
    }
  }, [bookingValues]);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') return;
    const bookEl = document.getElementById('book');
    if (!bookEl) {
      setBookingInView(false);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        setBookingInView(entries.some((entry) => entry.isIntersecting));
      },
      { threshold: 0.12 }
    );
    observer.observe(bookEl);
    return () => observer.disconnect();
  }, [pathname]);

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

  const openBookingModal = (planId?: PlanId) => {
    if (planId) {
      setBookingValues((prev) => ({ ...prev, planId }));
    }
    setBookingModalOpen(true);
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
    openBookingModal(planId);
  };

  const handleUseAreaInBooking = (areaText: string) => {
    setBookingValues((prev) => ({ ...prev, address: areaText }));
    setBookingModalOpen(true);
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

  const handleCloseSchemaModal = () => {
    setSchemaModalOpen(false);
    if (typeof window !== 'undefined' && isSchemaAuditQuery(window.location.search)) {
      const cleanUrl = `${window.location.pathname}${window.location.hash}`;
      window.history.replaceState({}, '', cleanUrl);
    }
  };

  const handleRescanSchema = () => {
    setSchemaReport(validateDocumentJsonLd());
  };

  const anyModalOpen =
    bookingModalOpen || quoteModalOpen || legalDoc !== null || trialModalOpen || schemaModalOpen;

  return (
    <div className="min-h-screen bg-[#FCFDFF] text-[#071422]">
      <Header onBookPickup={() => openBookingModal()} onNavigateHome={navigateHome} />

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
            onBookPickup={() => openBookingModal(activeSeoPage.defaultPlanId)}
          />
        ) : (
          <>
            <HeroSection
              onBookPickup={() => openBookingModal()}
              onBookTrial={() => openBookingModal('trial-10')}
            />

            <MonthlyPlansSection
              selectedPlanId={bookingValues.planId}
              onSelectPlan={handleSelectPlan}
              onBookTrial={() => openBookingModal('trial-10')}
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
        schemaReport={schemaReport}
        onOpenSchemaValidator={() => {
          handleRescanSchema();
          setSchemaModalOpen(true);
        }}
      />

      {/* Desktop Floating Quick-Book Button inspired by signaturelaundry.in */}
      {!anyModalOpen && !bookingInView && (
        <button
          type="button"
          onClick={() => openBookingModal()}
          aria-label="Schedule a laundry pickup"
          className="hidden md:inline-flex fixed bottom-6 right-6 z-40 h-13 w-13 items-center justify-center rounded-full bg-[#0A5EB0] text-white shadow-[0_12px_28px_-6px_rgba(10,94,176,0.55)] hover:bg-[#084B8E] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A5EB0]"
        >
          <Calendar className="h-5 w-5" aria-hidden="true" />
        </button>
      )}

      <MobileStickyBar
        onBookPickup={() => openBookingModal()}
        hidden={anyModalOpen || bookingInView}
      />

      <PickupBookingModal
        open={bookingModalOpen}
        values={bookingValues}
        onChange={setBookingValues}
        onClose={() => setBookingModalOpen(false)}
      />

      <TrialOfferModal
        open={trialModalOpen}
        initialValues={bookingValues}
        onClose={handleCloseTrialModal}
        onSyncDraft={setBookingValues}
      />

      <SchemaValidatorModal
        open={schemaModalOpen}
        report={schemaReport}
        onRescan={handleRescanSchema}
        onClose={handleCloseSchemaModal}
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
