import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Check, Copy, ExternalLink, X } from 'lucide-react';
import { PICKUP_SLOTS, SITE_CONTACT, type PickupSlot } from '../data/siteContent';
import {
  buildWhatsAppBookingMessage,
  buildWhatsAppBookingUrl,
  validateBookingForm,
  type BookingFormValues,
  type BookingValidationErrors,
} from '../utils/laundry';
import { WhatsAppMessagePreviewCard } from './WhatsAppMessagePreviewCard';

interface TrialOfferModalProps {
  open: boolean;
  initialValues: BookingFormValues;
  onClose: () => void;
  onSyncDraft: (next: BookingFormValues) => void;
}

const NEHARPAR_SOCIETY_PICKS = [
  'Park Grandeura, Sector 82',
  'Puri Pranayam, Sector 82–85',
  'BPTP Princess Park, Sector 86',
  'Omaxe Heights, Sector 86',
  'RPS Savana, Sector 88',
] as const;

export function TrialOfferModal({
  open,
  initialValues,
  onClose,
  onSyncDraft,
}: TrialOfferModalProps) {
  const normalizeTrialSlot = (slot: PickupSlot): PickupSlot =>
    PICKUP_SLOTS.some((item) => item.id === slot) ? slot : 'Morning';

  const [formValues, setFormValues] = useState<BookingFormValues>({
    ...initialValues,
    planId: 'trial-10',
    slot: normalizeTrialSlot(initialValues.slot),
  });
  const [errors, setErrors] = useState<BookingValidationErrors>({});
  const [submitted, setSubmitted] = useState<BookingFormValues | null>(null);
  const [copied, setCopied] = useState(false);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (open && !wasOpenRef.current) {
      setFormValues({
        ...initialValues,
        planId: 'trial-10',
        slot: normalizeTrialSlot(initialValues.slot),
      });
      setErrors({});
      setSubmitted(null);
      setCopied(false);
    }
    wasOpenRef.current = open;
  }, [open, initialValues]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const updateField = <K extends keyof BookingFormValues>(
    field: K,
    value: BookingFormValues[K]
  ) => {
    const next = { ...formValues, [field]: value, planId: 'trial-10' as const };
    setFormValues(next);
    onSyncDraft(next);
    if (errors[field as keyof BookingValidationErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitted) setSubmitted(null);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validateBookingForm(formValues);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted({ ...formValues, planId: 'trial-10' });
  };

  const handleCopy = async () => {
    if (!submitted) return;
    try {
      await navigator.clipboard.writeText(buildWhatsAppBookingMessage(submitted));
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const confirmedUrl = submitted ? buildWhatsAppBookingUrl(submitted) : '';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#061220]/72 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="trial-offer-modal-title"
      data-testid="trial-offer-modal"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-lg lg:max-w-[840px] rounded-xl border border-[#D8E2EC] bg-[#FCFDFF] shadow-2xl max-h-[92vh] overflow-y-auto">
        <div className="bg-[#061220] text-white px-6 py-5 rounded-t-xl flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#8CE0F3]">
              First-Time Faridabad Offer · 48-Hr Doorstep Delivery
            </p>
            <h2
              id="trial-offer-modal-title"
              className="mt-1 font-display text-2xl sm:text-[28px] font-medium leading-tight"
            >
              10 Clothes Trial — ₹399
            </h2>
            <p className="mt-1 text-xs text-white/75 leading-relaxed">
              Separate-drum hygienic wash &amp; steam iron. Upgrade to Signature 60 within 24 hrs of delivery for ₹200 off Month 1.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close ₹399 Trial booking dialog"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-white/80 hover:bg-white/10 cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6">
          {submitted ? (
            <div data-testid="trial-modal-confirmation" className="space-y-5">
              <div>
                <p className="text-xs font-semibold text-[#0B7C90]">Trial pickup request ready</p>
                <p className="mt-1 text-sm text-[#3A4D61] leading-relaxed">
                  Tap below to send your prefilled ₹399 Trial request to {SITE_CONTACT.phoneDisplay} on WhatsApp.
                </p>
              </div>
              <WhatsAppMessagePreviewCard
                values={submitted}
                defaultExpanded={true}
                collapsible={false}
                testId="trial-modal-confirmation-preview"
              />
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={confirmedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Send ₹399 10-Garment Trial booking request on WhatsApp"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#0A5EB0] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#084B8E]"
                >
                  <span>Open WhatsApp</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-[#C6D5E3] px-4 py-2 text-sm font-medium text-[#071422] hover:bg-[#F3F6FA] cursor-pointer"
                >
                  {copied ? <Check className="h-4 w-4 text-[#0A5EB0]" /> : <Copy className="h-4 w-4" />}
                  <span>{copied ? 'Copied' : 'Copy message'}</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="lg:grid lg:grid-cols-12 lg:gap-6 lg:items-start">
              <form onSubmit={handleSubmit} noValidate className="space-y-4 lg:col-span-7">
              <div>
                <p className="text-xs font-medium text-[#5F7286]">Quick society select (Neharpar)</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {NEHARPAR_SOCIETY_PICKS.map((society) => (
                    <button
                      key={society}
                      type="button"
                      onClick={() => updateField('address', `${society}, Faridabad`)}
                      className="rounded border border-[#D8E2EC] bg-[#F3F6FA] px-2.5 py-1.5 text-xs font-medium text-[#071422] hover:border-[#0A5EB0] hover:text-[#0A5EB0] transition-colors cursor-pointer"
                    >
                      {society.split(',')[0]}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label htmlFor="trial-name" className="block text-xs font-semibold text-[#071422]">
                    Your name
                  </label>
                  <input
                    id="trial-name"
                    type="text"
                    autoComplete="name"
                    value={formValues.name}
                    onChange={(e) => updateField('name', e.target.value)}
                    placeholder="Full name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'trial-name-error' : undefined}
                    className={`mt-1 w-full min-h-[44px] rounded-md border bg-white px-3 py-2 text-sm text-[#071422] focus:outline-none focus:ring-2 ${
                      errors.name
                        ? 'border-red-600 focus:border-red-600 focus:ring-red-600/15'
                        : 'border-[#C6D5E3] focus:border-[#0A5EB0] focus:ring-[#0A5EB0]/15'
                    }`}
                  />
                  {errors.name && (
                    <p id="trial-name-error" className="mt-1 text-xs font-medium text-red-700">
                      {errors.name}
                    </p>
                  )}
                </div>
                <div>
                  <label htmlFor="trial-mobile" className="block text-xs font-semibold text-[#071422]">
                    Mobile number
                  </label>
                  <input
                    id="trial-mobile"
                    type="tel"
                    autoComplete="tel"
                    value={formValues.mobile}
                    onChange={(e) => updateField('mobile', e.target.value)}
                    placeholder="10-digit WhatsApp number"
                    aria-invalid={Boolean(errors.mobile)}
                    aria-describedby={errors.mobile ? 'trial-mobile-error' : undefined}
                    className={`mt-1 w-full min-h-[44px] rounded-md border bg-white px-3 py-2 text-sm text-[#071422] tabular-nums focus:outline-none focus:ring-2 ${
                      errors.mobile
                        ? 'border-red-600 focus:border-red-600 focus:ring-red-600/15'
                        : 'border-[#C6D5E3] focus:border-[#0A5EB0] focus:ring-[#0A5EB0]/15'
                    }`}
                  />
                  {errors.mobile && (
                    <p id="trial-mobile-error" className="mt-1 text-xs font-medium text-red-700">
                      {errors.mobile}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="trial-address" className="block text-xs font-semibold text-[#071422]">
                  Tower / Flat &amp; Society (Faridabad)
                </label>
                <input
                  id="trial-address"
                  type="text"
                  autoComplete="street-address"
                  value={formValues.address}
                  onChange={(e) => updateField('address', e.target.value)}
                  placeholder="Tower/Flat, Society & Sector (Faridabad)"
                  aria-invalid={Boolean(errors.address)}
                  aria-describedby={errors.address ? 'trial-address-error' : undefined}
                  className={`mt-1 w-full min-h-[44px] rounded-md border bg-white px-3 py-2 text-sm text-[#071422] focus:outline-none focus:ring-2 ${
                    errors.address
                      ? 'border-red-600 focus:border-red-600 focus:ring-red-600/15'
                      : 'border-[#C6D5E3] focus:border-[#0A5EB0] focus:ring-[#0A5EB0]/15'
                  }`}
                />
                {errors.address && (
                  <p id="trial-address-error" className="mt-1 text-xs font-medium text-red-700">
                    {errors.address}
                  </p>
                )}
              </div>

              <fieldset>
                <legend className="text-xs font-semibold text-[#071422]">Preferred pickup slot</legend>
                <div className="mt-1.5 grid grid-cols-3 gap-2">
                  {PICKUP_SLOTS.map((slot) => {
                    const active = formValues.slot === slot.id;
                    return (
                      <button
                        key={slot.id}
                        type="button"
                        onClick={() => updateField('slot', slot.id as PickupSlot)}
                        aria-pressed={active}
                        className={`min-h-[48px] rounded-md border px-2 sm:px-2.5 py-2 text-left text-xs transition-colors cursor-pointer ${
                          active
                            ? 'border-[#0A5EB0] bg-[#E8F0F8] text-[#071422] font-semibold'
                            : 'border-[#C6D5E3] bg-white text-[#3A4D61] hover:bg-[#F3F6FA]'
                        }`}
                      >
                        <span className="block">{slot.label}</span>
                        <span className="block text-[10.5px] text-[#5F7286] tabular-nums whitespace-nowrap sm:hidden">
                          {slot.shortWindowHint}
                        </span>
                        <span className="hidden sm:block text-[10.5px] text-[#5F7286] tabular-nums whitespace-nowrap">
                          {slot.windowHint}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <div className="lg:hidden">
                <WhatsAppMessagePreviewCard
                  values={formValues}
                  defaultExpanded={false}
                  collapsible={true}
                  testId="trial-modal-live-preview"
                />
              </div>

              <button
                type="submit"
                aria-label="Book 10-Garment Trial for ₹399 on WhatsApp"
                className="w-full min-h-[46px] rounded-md bg-[#0A5EB0] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#084B8E] transition-colors cursor-pointer"
              >
                Book 10 Clothes @ ₹399 on WhatsApp
              </button>
              </form>

              <aside className="hidden lg:block lg:col-span-5 lg:border-l lg:border-[#E2EAF2] lg:pl-6 space-y-2.5">
                <div>
                  <p className="text-xs font-semibold text-[#0B7C90]">Live trial summary</p>
                  <p className="mt-0.5 text-[11.5px] text-[#5F7286] leading-relaxed">
                    Preview the exact WhatsApp message before tapping send.
                  </p>
                </div>
                <WhatsAppMessagePreviewCard
                  values={formValues}
                  defaultExpanded={true}
                  collapsible={false}
                  testId="trial-modal-desktop-preview"
                />
                <p className="text-[11px] text-[#5F7286] leading-relaxed">
                  Nothing is sent automatically. You review and tap send inside WhatsApp whenever you&apos;re ready.
                </p>
              </aside>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
