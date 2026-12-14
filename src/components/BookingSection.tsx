import { useState, type RefObject } from 'react';
import {
  MONTHLY_PLANS,
  SITE_CONTACT,
  TRIAL_OFFER,
} from '../data/siteContent';
import {
  buildWhatsAppBookingMessage,
  type BookingFormValues,
} from '../utils/laundry';
import { BookingWizard } from './BookingWizard';

interface BookingSectionProps {
  values: BookingFormValues;
  onChange: (next: BookingFormValues) => void;
  nameInputRef: RefObject<HTMLInputElement | null>;
}

export function BookingSection({ values, onChange, nameInputRef }: BookingSectionProps) {
  const [submittedValues, setSubmittedValues] = useState<BookingFormValues | null>(null);

  const selectedPlanSummary =
    values.planId === 'trial-10'
      ? {
          name: TRIAL_OFFER.name,
          priceText: `₹${TRIAL_OFFER.priceInr}`,
          allowanceText: '10 eligible everyday garments',
          pickupText: 'Separate-drum wash, steam iron & 48-hour doorstep delivery',
          perkHighlight:
            'Upgrade to Signature 60 within 24 hrs of trial delivery for ₹200 off Month 1 (₹2,799).',
        }
      : (() => {
          const plan = MONTHLY_PLANS.find((p) => p.id === values.planId) ?? MONTHLY_PLANS[1];
          const perkHighlight =
            plan.id === 'signature-60'
              ? 'Includes 2 free blazers or 1 blanket dry-clean + 48-hour delivery.'
              : plan.id === 'household-100'
                ? 'Includes 2 free blankets dry-clean + 48-hour delivery.'
                : 'Includes separate-drum wash, steam iron & 48-hour delivery.';
          return {
            name: plan.name,
            priceText: `₹${plan.priceInr.toLocaleString('en-IN')} / month`,
            allowanceText: `${plan.garmentsPerMonth} garments per month`,
            pickupText: plan.pickupCopy,
            perkHighlight,
          };
        })();

  const livePreviewMessage = buildWhatsAppBookingMessage({
    name: values.name.trim() || '[Your name]',
    mobile: values.mobile.trim() || '[Mobile number]',
    address: values.address.trim() || '[Sector / Society / Address]',
    planId: values.planId,
    slot: values.slot,
    pickupDate: values.pickupDate,
  });

  return (
    <section id="book" className="bg-[#F3F6FA] py-20 sm:py-28 border-b border-[#D8E2EC]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2.5 text-[13px] font-medium tracking-[0.03em] text-[#0B7C90]">
            <span aria-hidden="true" className="h-px w-5 bg-[#0B7C90]/60" />
            <span>Schedule doorstep pickup</span>
          </p>
          <h2 className="mt-3 font-display text-[clamp(2.3rem,3.8vw,3.25rem)] font-medium tracking-[-0.02em] text-[#071422] leading-[1.06]">
            Book your laundry pickup in 3 quick steps.
          </h2>
          <p className="mt-3.5 text-[15.5px] leading-[1.7] text-[#3A4D61]">
            Share your Faridabad address, pick a 2-hour pickup window, choose your per-piece plan and confirm instantly on WhatsApp.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Left Column: Simple 3-Step Guided Wizard */}
          <div className="lg:col-span-7 rounded-xl border border-[#D8E2EC] bg-[#FCFDFF] p-5 sm:p-8">
            <BookingWizard
              values={values}
              onChange={onChange}
              idPrefix="booking"
              nameInputRef={nameInputRef}
              onSubmittedChange={setSubmittedValues}
            />
          </div>

          {/* Right Column: Selected Plan Ledger & Live WhatsApp Preview */}
          <aside className="lg:col-span-5 rounded-xl border border-[#DCE5EE] bg-white p-6 sm:p-7 space-y-6">
            <div>
              <p className="text-xs font-medium text-[#0B7C90]">Selected option</p>
              <div className="mt-1.5 flex items-baseline justify-between gap-3">
                <h3 className="font-display text-xl font-medium text-[#071422]">
                  {selectedPlanSummary.name}
                </h3>
                <span className="text-lg font-bold text-[#0A5EB0] tabular-nums whitespace-nowrap">
                  {selectedPlanSummary.priceText}
                </span>
              </div>
              <p className="mt-1 text-sm font-medium text-[#334155]">
                {selectedPlanSummary.allowanceText}
              </p>
              <p className="mt-1 text-xs text-[#5F7286]">{selectedPlanSummary.pickupText}</p>
              <p className="mt-3 pt-3 border-t border-[#E6EEF5] text-xs font-medium text-[#0B7C90] leading-relaxed">
                {selectedPlanSummary.perkHighlight}
              </p>
            </div>

            <div className="border-t border-[#DCE5EE] pt-5">
              {submittedValues ? (
                <div>
                  <p className="text-xs font-medium text-[#5F7286]">What happens next</p>
                  <ol className="mt-3 space-y-3 text-sm text-[#3A4D61]">
                    <li className="flex items-start gap-2.5">
                      <span className="font-semibold text-[#0A5EB0] tabular-nums">1.</span>
                      <span>
                        Send the prefilled message to {SITE_CONTACT.phoneDisplay} on WhatsApp.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="font-semibold text-[#0A5EB0] tabular-nums">2.</span>
                      <span>
                        Our team confirms your 2-hour pickup window and 48-hour delivery time.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="font-semibold text-[#0A5EB0] tabular-nums">3.</span>
                      <span>
                        Garments are counted with you at doorstep pickup before separate-drum washing.
                      </span>
                    </li>
                  </ol>
                </div>
              ) : (
                <div>
                  <p className="text-xs font-medium text-[#5F7286]">
                    WhatsApp message preview ({SITE_CONTACT.phoneDisplay})
                  </p>
                  <pre className="mt-2.5 whitespace-pre-wrap rounded-lg border border-[#DCE5EE] bg-[#F3F6FA] p-4 font-sans text-xs leading-relaxed text-[#3A4D61]">
                    {livePreviewMessage}
                  </pre>
                </div>
              )}
            </div>

            <div className="border-t border-[#DCE5EE] pt-4 text-xs leading-relaxed text-[#5F7286]">
              Prefer to call or message us directly? Call{' '}
              <a
                href={SITE_CONTACT.phoneHref}
                className="font-medium text-[#0A5EB0] underline underline-offset-4 hover:text-[#084B8E]"
              >
                {SITE_CONTACT.phoneDisplay}
              </a>{' '}
              or write to{' '}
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
