import { useState, type FormEvent, type RefObject } from 'react';
import { Check, Copy, ExternalLink } from 'lucide-react';
import {
  BOOKING_PLAN_OPTIONS,
  MONTHLY_PLANS,
  PICKUP_SLOTS,
  SITE_CONTACT,
  TRIAL_OFFER,
  type PickupSlot,
  type PlanId,
} from '../data/siteContent';
import {
  buildWhatsAppBookingMessage,
  buildWhatsAppBookingUrl,
  validateBookingForm,
  type BookingFormValues,
  type BookingValidationErrors,
} from '../utils/laundry';

interface BookingSectionProps {
  values: BookingFormValues;
  onChange: (next: BookingFormValues) => void;
  nameInputRef: RefObject<HTMLInputElement | null>;
}

export function BookingSection({ values, onChange, nameInputRef }: BookingSectionProps) {
  const [errors, setErrors] = useState<BookingValidationErrors>({});
  const [submittedValues, setSubmittedValues] = useState<BookingFormValues | null>(null);
  const [copied, setCopied] = useState(false);

  const selectedPlanSummary =
    values.planId === 'trial-10'
      ? {
          name: TRIAL_OFFER.name,
          priceText: `₹${TRIAL_OFFER.priceInr}`,
          allowanceText: '10 eligible everyday garments',
          pickupText: 'Doorstep pickup & delivery, subject to availability',
        }
      : (() => {
          const plan = MONTHLY_PLANS.find((p) => p.id === values.planId) ?? MONTHLY_PLANS[1];
          return {
            name: plan.name,
            priceText: `₹${plan.priceInr.toLocaleString('en-IN')} / month`,
            allowanceText: `${plan.garmentsPerMonth} garments per month`,
            pickupText: plan.pickupCopy,
          };
        })();

  const updateField = <K extends keyof BookingFormValues>(
    field: K,
    value: BookingFormValues[K]
  ) => {
    const next = { ...values, [field]: value };
    onChange(next);
    if (errors[field as keyof BookingValidationErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submittedValues) {
      setSubmittedValues(null);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validateBookingForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedValues(null);
      return;
    }
    setErrors({});
    setSubmittedValues({ ...values });
  };

  const handleCopyMessage = async () => {
    if (!submittedValues) return;
    const text = buildWhatsAppBookingMessage(submittedValues);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const livePreviewMessage = buildWhatsAppBookingMessage({
    name: values.name.trim() || '[Your name]',
    mobile: values.mobile.trim() || '[Mobile number]',
    address: values.address.trim() || '[Sector / Society / Address]',
    planId: values.planId,
    slot: values.slot,
  });

  const confirmedUrl = submittedValues ? buildWhatsAppBookingUrl(submittedValues) : '';
  const confirmedMessage = submittedValues ? buildWhatsAppBookingMessage(submittedValues) : '';

  return (
    <section id="book" className="bg-[#F3F6FA] py-20 sm:py-28 border-b border-[#D8E2EC]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2.5 text-[13px] font-medium tracking-[0.03em] text-[#0B7C90]">
            <span aria-hidden="true" className="h-px w-5 bg-[#0B7C90]/60" />
            <span>Schedule doorstep pickup</span>
          </p>
          <h2 className="mt-3 font-display text-[clamp(2.3rem,3.8vw,3.25rem)] font-medium tracking-[-0.02em] text-[#071422] leading-[1.06]">
            Book your laundry pickup
          </h2>
          <p className="mt-3.5 text-[15.5px] leading-[1.7] text-[#3A4D61]">
            Share a few details and our team will confirm your plan and pickup slot on WhatsApp.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Left Column: Validated 5-Field Form or Confirmation Panel */}
          <div className="lg:col-span-7 rounded-xl border border-[#D8E2EC] bg-[#FCFDFF] p-6 sm:p-9">
            {submittedValues ? (
              <div data-testid="booking-confirmation" className="space-y-6">
                <div className="border-b border-[#DCE5EE] pb-5">
                  <p className="text-sm font-semibold text-[#0E8599]">Pickup request ready</p>
                  <h3 className="mt-1.5 font-display text-2xl font-medium text-[#0C1B2A]">
                    Send your details on WhatsApp to confirm your slot.
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#3E5063]">
                    Your message is prefilled for {SITE_CONTACT.phoneDisplay}. Our team will confirm pickup availability and delivery timing directly on WhatsApp.
                  </p>
                </div>

                <div>
                  <p className="text-xs font-medium text-[#64748B]">Prefilled WhatsApp message</p>
                  <pre className="mt-2 whitespace-pre-wrap rounded-lg border border-[#DCE5EE] bg-[#F4F7FA] p-4 font-sans text-sm leading-relaxed text-[#0C1B2A]">
                    {confirmedMessage}
                  </pre>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={confirmedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Send prefilled Signature Laundry pickup request on WhatsApp"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#0A5EB0] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap hover:bg-[#084B8E] transition-colors"
                  >
                    <span>Open WhatsApp</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-[#C6D5E3] bg-white px-4 py-2.5 text-sm font-medium text-[#0C1B2A] whitespace-nowrap hover:bg-[#F4F7FA] transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-[#0A5EB0]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        <span>Copy message</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setSubmittedValues(null)}
                    className="min-h-[44px] px-2 text-sm font-medium text-[#3E5063] underline underline-offset-4 hover:text-[#0C1B2A] whitespace-nowrap cursor-pointer"
                  >
                    Edit details
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-sm font-medium text-[#0C1B2A]"
                    >
                      Your name
                    </label>
                    <input
                      ref={nameInputRef}
                      id="booking-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={values.name}
                      onChange={(e) => updateField('name', e.target.value)}
                      placeholder="Full name"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'booking-name-error' : undefined}
                      className={`mt-1.5 w-full min-h-[44px] rounded-md border bg-white px-3.5 py-2.5 text-sm text-[#0C1B2A] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 ${
                        errors.name
                          ? 'border-red-600 focus:border-red-600 focus:ring-red-600/15'
                          : 'border-[#C6D5E3] focus:border-[#0A5EB0] focus:ring-[#0A5EB0]/15'
                      }`}
                    />
                    {errors.name && (
                      <p id="booking-name-error" className="mt-1.5 text-xs font-medium text-red-700">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-mobile"
                      className="block text-sm font-medium text-[#0C1B2A]"
                    >
                      Mobile number
                    </label>
                    <input
                      id="booking-mobile"
                      name="mobile"
                      type="tel"
                      autoComplete="tel"
                      value={values.mobile}
                      onChange={(e) => updateField('mobile', e.target.value)}
                      placeholder="10-digit WhatsApp / mobile number"
                      aria-invalid={Boolean(errors.mobile)}
                      aria-describedby={errors.mobile ? 'booking-mobile-error' : undefined}
                      className={`mt-1.5 w-full min-h-[44px] rounded-md border bg-white px-3.5 py-2.5 text-sm text-[#0C1B2A] tabular-nums placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 ${
                        errors.mobile
                          ? 'border-red-600 focus:border-red-600 focus:ring-red-600/15'
                          : 'border-[#C6D5E3] focus:border-[#0A5EB0] focus:ring-[#0A5EB0]/15'
                      }`}
                    />
                    {errors.mobile && (
                      <p
                        id="booking-mobile-error"
                        className="mt-1.5 text-xs font-medium text-red-700"
                      >
                        {errors.mobile}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-address"
                    className="block text-sm font-medium text-[#0C1B2A]"
                  >
                    Sector / society / pickup address
                  </label>
                  <input
                    id="booking-address"
                    name="address"
                    type="text"
                    autoComplete="street-address"
                    value={values.address}
                    onChange={(e) => updateField('address', e.target.value)}
                    placeholder="House or flat no., society, sector (Faridabad)"
                    aria-invalid={Boolean(errors.address)}
                    aria-describedby={errors.address ? 'booking-address-error' : undefined}
                    className={`mt-1.5 w-full min-h-[44px] rounded-md border bg-white px-3.5 py-2.5 text-sm text-[#0C1B2A] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 ${
                      errors.address
                        ? 'border-red-600 focus:border-red-600 focus:ring-red-600/15'
                        : 'border-[#C6D5E3] focus:border-[#0A5EB0] focus:ring-[#0A5EB0]/15'
                    }`}
                  />
                  {errors.address && (
                    <p
                      id="booking-address-error"
                      className="mt-1.5 text-xs font-medium text-red-700"
                    >
                      {errors.address}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-plan"
                    className="block text-sm font-medium text-[#0C1B2A]"
                  >
                    Choose a plan
                  </label>
                  <select
                    id="booking-plan"
                    name="planId"
                    value={values.planId}
                    onChange={(e) => updateField('planId', e.target.value as PlanId)}
                    className="mt-1.5 w-full min-h-[44px] rounded-md border border-[#C6D5E3] bg-white px-3.5 py-2.5 text-sm text-[#0C1B2A] focus:border-[#0A5EB0] focus:outline-none focus:ring-2 focus:ring-[#0A5EB0]/15 cursor-pointer"
                  >
                    {BOOKING_PLAN_OPTIONS.map((option) => (
                      <option key={option.id} value={option.id}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>

                <fieldset>
                  <legend className="block text-sm font-medium text-[#0C1B2A]">
                    Preferred pickup slot
                  </legend>
                  <div className="mt-2 grid grid-cols-3 gap-2.5">
                    {PICKUP_SLOTS.map((slotOption) => {
                      const active = values.slot === slotOption.id;
                      return (
                        <button
                          key={slotOption.id}
                          type="button"
                          onClick={() => updateField('slot', slotOption.id as PickupSlot)}
                          aria-pressed={active}
                          className={`min-h-[54px] rounded-md border px-3 py-2 text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A5EB0] ${
                            active
                              ? 'border-[#0A5EB0] bg-[#EBF2F8] text-[#0C1B2A]'
                              : 'border-[#C6D5E3] bg-white text-[#3E5063] hover:bg-[#F4F7FA]'
                          }`}
                        >
                          <span className="block text-sm font-semibold text-[#0C1B2A]">
                            {slotOption.label}
                          </span>
                          <span className="mt-0.5 block text-[11px] text-[#64748B] tabular-nums">
                            {slotOption.windowHint}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <button
                    type="submit"
                    className="inline-flex min-h-[46px] items-center justify-center rounded-md bg-[#0A5EB0] px-7 py-3 text-sm font-medium text-white whitespace-nowrap hover:bg-[#084B8E] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A5EB0]"
                  >
                    Continue on WhatsApp
                  </button>
                  <p className="text-xs text-[#64748B]">
                    No upfront online payment required to request a slot.
                  </p>
                </div>
              </form>
            )}
          </div>

          {/* Right Column: Selected Plan Ledger & Preview / Next Steps */}
          <aside className="lg:col-span-5 rounded-xl border border-[#DCE5EE] bg-white p-6 sm:p-7 space-y-6">
            <div>
              <p className="text-xs font-medium text-[#0E8599]">Selected option</p>
              <div className="mt-1.5 flex items-baseline justify-between gap-3">
                <h3 className="font-display text-xl font-medium text-[#0C1B2A]">
                  {selectedPlanSummary.name}
                </h3>
                <span className="text-lg font-bold text-[#0A5EB0] tabular-nums whitespace-nowrap">
                  {selectedPlanSummary.priceText}
                </span>
              </div>
              <p className="mt-1 text-sm font-medium text-[#334155]">
                {selectedPlanSummary.allowanceText}
              </p>
              <p className="mt-1 text-xs text-[#64748B]">{selectedPlanSummary.pickupText}</p>
            </div>

            <div className="border-t border-[#DCE5EE] pt-5">
              {submittedValues ? (
                <div>
                  <p className="text-xs font-medium text-[#64748B]">What happens next</p>
                  <ol className="mt-3 space-y-3 text-sm text-[#3E5063]">
                    <li className="flex items-start gap-2.5">
                      <span className="font-semibold text-[#0A5EB0] tabular-nums">1.</span>
                      <span>Send the prefilled message to {SITE_CONTACT.phoneDisplay} on WhatsApp.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="font-semibold text-[#0A5EB0] tabular-nums">2.</span>
                      <span>Our team confirms your pickup slot and expected delivery time.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="font-semibold text-[#0A5EB0] tabular-nums">3.</span>
                      <span>Garments are counted with you at doorstep pickup before processing.</span>
                    </li>
                  </ol>
                </div>
              ) : (
                <div>
                  <p className="text-xs font-medium text-[#64748B]">
                    WhatsApp message preview ({SITE_CONTACT.phoneDisplay})
                  </p>
                  <pre className="mt-2.5 whitespace-pre-wrap rounded-lg border border-[#DCE5EE] bg-[#F4F7FA] p-4 font-sans text-xs leading-relaxed text-[#3E5063]">
                    {livePreviewMessage}
                  </pre>
                </div>
              )}
            </div>

            <div className="border-t border-[#DCE5EE] pt-4 text-xs leading-relaxed text-[#64748B]">
              Prefer to message us directly? Write to{' '}
              <a
                href={SITE_CONTACT.whatsappBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#0A5EB0] underline underline-offset-4 hover:text-[#084B8E]"
              >
                {SITE_CONTACT.phoneDisplay}
              </a>{' '}
              on WhatsApp or email{' '}
              <a
                href={`mailto:${SITE_CONTACT.email}`}
                className="font-medium text-[#0A5EB0] underline underline-offset-4 hover:text-[#084B8E]"
              >
                {SITE_CONTACT.email}
              </a>
              .
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
