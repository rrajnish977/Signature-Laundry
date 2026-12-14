import { useMemo, useState, type RefObject } from 'react';
import {
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  ExternalLink,
  MapPin,
  Phone,
  Sun,
  Sunrise,
  Sunset,
  User,
} from 'lucide-react';
import {
  BOOKING_PLAN_CARDS,
  BOOKING_TIME_SLOTS,
  SITE_CONTACT,
  type PickupSlot,
  type PlanId,
} from '../data/siteContent';
import {
  buildWhatsAppBookingMessage,
  buildWhatsAppBookingUrl,
  formatPickupDateLabel,
  getPlanDisplayLabel,
  getUpcomingPickupDates,
  toLocalIsoDate,
  validateBookingForm,
  validateBookingSchedule,
  type BookingFormValues,
  type BookingValidationErrors,
} from '../utils/laundry';

import { WhatsAppMessagePreviewCard } from './WhatsAppMessagePreviewCard';

export type WizardStep = 1 | 2 | 3;

interface BookingWizardProps {
  values: BookingFormValues;
  onChange: (next: BookingFormValues) => void;
  idPrefix?: string;
  nameInputRef?: RefObject<HTMLInputElement | null>;
  onCancel?: () => void;
  onSubmittedChange?: (submitted: BookingFormValues | null) => void;
  initialStep?: WizardStep;
  showLivePreview?: boolean;
}

const FARIDABAD_SOCIETY_PRESETS = [
  { label: 'Park Grandeura', value: 'Park Grandeura, Sector 82, Faridabad' },
  { label: 'Puri Pranayam', value: 'Puri Pranayam, Sector 82–85, Faridabad' },
  { label: 'BPTP Princess Park', value: 'BPTP Princess Park, Sector 86, Faridabad' },
  { label: 'Omaxe Heights', value: 'Omaxe Heights, Sector 86, Faridabad' },
  { label: 'Sector 15', value: 'Sector 15, Faridabad' },
  { label: 'Sector 21C', value: 'Sector 21C, Faridabad' },
] as const;

const STEP_META: Array<{ step: WizardStep; label: string }> = [
  { step: 1, label: 'Details' },
  { step: 2, label: 'Schedule' },
  { step: 3, label: 'Plan' },
];

function renderSlotIcon(period: 'morning' | 'midday' | 'evening', active: boolean) {
  const cls = `h-4 w-4 ${active ? 'text-[#0A5EB0]' : 'text-[#5F7286]'}`;
  if (period === 'morning') return <Sunrise className={cls} aria-hidden="true" />;
  if (period === 'midday') return <Sun className={cls} aria-hidden="true" />;
  return <Sunset className={cls} aria-hidden="true" />;
}

export function BookingWizard({
  values,
  onChange,
  idPrefix = 'wizard',
  nameInputRef,
  onCancel,
  onSubmittedChange,
  initialStep = 1,
  showLivePreview = false,
}: BookingWizardProps) {
  const [step, setStep] = useState<WizardStep>(initialStep);
  const [errors, setErrors] = useState<BookingValidationErrors>({});
  const [submittedValues, setSubmittedValues] = useState<BookingFormValues | null>(null);
  const [copied, setCopied] = useState(false);

  const upcomingDates = useMemo(() => getUpcomingPickupDates(new Date(), 4), []);
  const minDateIso = useMemo(() => toLocalIsoDate(new Date()), []);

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
      onSubmittedChange?.(null);
    }
  };

  const handleNextFromStep1 = () => {
    const step1Errors = validateBookingForm(values);
    if (Object.keys(step1Errors).length > 0) {
      setErrors(step1Errors);
      return;
    }
    setErrors({});
    // Ensure a sensible default date & 2-hour slot are ready if not yet set
    const needsDate = !values.pickupDate;
    const validTwoHour = BOOKING_TIME_SLOTS.some((s) => s.id === values.slot);
    if (needsDate || !validTwoHour) {
      onChange({
        ...values,
        pickupDate: values.pickupDate || upcomingDates[1]?.isoDate || upcomingDates[0]?.isoDate,
        slot: validTwoHour ? values.slot : '10–12 PM',
      });
    }
    setStep(2);
  };

  const handleNextFromStep2 = () => {
    const step2Errors = validateBookingSchedule(values);
    if (Object.keys(step2Errors).length > 0) {
      setErrors(step2Errors);
      return;
    }
    setErrors({});
    setStep(3);
  };

  const handleConfirm = () => {
    const step1Errors = validateBookingForm(values);
    if (Object.keys(step1Errors).length > 0) {
      setErrors(step1Errors);
      setStep(1);
      return;
    }
    const step2Errors = validateBookingSchedule(values);
    if (Object.keys(step2Errors).length > 0) {
      setErrors(step2Errors);
      setStep(2);
      return;
    }
    setErrors({});
    const confirmed = { ...values };
    setSubmittedValues(confirmed);
    onSubmittedChange?.(confirmed);
  };

  const handleStepClick = (targetStep: WizardStep) => {
    if (submittedValues) return;
    if (targetStep < step) {
      setErrors({});
      setStep(targetStep);
      return;
    }
    if (targetStep === 2 && step === 1) {
      handleNextFromStep1();
    } else if (targetStep === 3 && step === 2) {
      handleNextFromStep2();
    }
  };

  const handleCopyMessage = async () => {
    if (!submittedValues) return;
    try {
      await navigator.clipboard.writeText(buildWhatsAppBookingMessage(submittedValues));
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const confirmedMessage = submittedValues ? buildWhatsAppBookingMessage(submittedValues) : '';
  const confirmedUrl = submittedValues ? buildWhatsAppBookingUrl(submittedValues) : '';

  if (submittedValues) {
    return (
      <div data-testid={`${idPrefix}-confirmation`} className="space-y-5">
        <div className="border-b border-[#DCE5EE] pb-4">
          <p className="text-xs font-semibold text-[#0B7C90]">Pickup request ready</p>
          <h3 className="mt-1 font-display text-2xl font-medium text-[#071422] leading-tight">
            Send your details on WhatsApp to confirm your slot.
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-[#3A4D61]">
            Your pickup request is prefilled for {SITE_CONTACT.phoneDisplay}. Our Faridabad team will confirm your doorstep arrival window immediately on WhatsApp.
          </p>
        </div>

        <WhatsAppMessagePreviewCard
          values={submittedValues}
          defaultExpanded={true}
          collapsible={false}
          testId={`${idPrefix}-confirmation-preview`}
        />

        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          <a
            href={confirmedUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Send prefilled Signature Laundry pickup request on WhatsApp"
            className="inline-flex min-h-[46px] flex-1 sm:flex-none items-center justify-center gap-2 rounded-md bg-[#0A5EB0] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap hover:bg-[#084B8E] transition-colors"
          >
            <span>Open WhatsApp</span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={handleCopyMessage}
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md border border-[#C6D5E3] bg-white px-4 py-2.5 text-sm font-medium text-[#071422] whitespace-nowrap hover:bg-[#F3F6FA] transition-colors cursor-pointer"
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
            onClick={() => {
              setSubmittedValues(null);
              onSubmittedChange?.(null);
              setStep(1);
            }}
            className="min-h-[44px] px-2 text-sm font-medium text-[#3A4D61] underline underline-offset-4 hover:text-[#071422] whitespace-nowrap cursor-pointer"
          >
            Edit details
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      data-testid={`${idPrefix}-wizard`}
      className={showLivePreview ? 'lg:grid lg:grid-cols-12 lg:gap-6 lg:items-start' : undefined}
    >
      <div className={showLivePreview ? 'lg:col-span-7' : undefined}>
      {/* 3-Step Horizontal Stepper (Details -> Schedule -> Plan) */}
      <nav aria-label="Booking steps" className="mb-5">
        <ol className="grid grid-cols-3 items-center gap-2">
          {STEP_META.map((item, idx) => {
            const isCompleted = step > item.step;
            const isCurrent = step === item.step;
            const isClickable = item.step <= step || item.step === step + 1;

            return (
              <li key={item.step} className="relative flex flex-col items-center">
                {/* Connecting track behind circles */}
                {idx < STEP_META.length - 1 && (
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute top-[17px] left-[calc(50%+20px)] right-[calc(-50%+20px)] h-[2px] transition-colors ${
                      step > item.step ? 'bg-[#0A5EB0]' : 'bg-[#DCE5EE]'
                    }`}
                  />
                )}
                <button
                  type="button"
                  onClick={() => isClickable && handleStepClick(item.step)}
                  aria-current={isCurrent ? 'step' : undefined}
                  className={`relative z-10 flex h-9 w-9 items-center justify-center rounded-full text-xs font-semibold tabular-nums transition-colors ${
                    isCompleted
                      ? 'bg-[#0A5EB0] text-white cursor-pointer hover:bg-[#084B8E]'
                      : isCurrent
                        ? 'bg-[#0A5EB0] text-white ring-4 ring-[#0A5EB0]/15 cursor-default'
                        : 'bg-[#EEF3F8] text-[#5F7286] cursor-pointer hover:bg-[#E1EAF3]'
                  }`}
                >
                  {isCompleted ? <Check className="h-4 w-4" aria-hidden="true" /> : item.step}
                </button>
                <span
                  className={`mt-1.5 text-xs font-medium ${
                    isCurrent || isCompleted ? 'text-[#071422]' : 'text-[#5F7286]'
                  }`}
                >
                  {item.label}
                </span>
              </li>
            );
          })}
        </ol>
      </nav>

      {/* STEP 1: DETAILS */}
      {step === 1 && (
        <div className="space-y-4" data-testid={`${idPrefix}-step-1`}>
          <div className="text-center sm:text-left">
            <h3 className="font-display text-2xl font-medium text-[#071422] leading-tight">
              Your Details
            </h3>
            <p className="mt-1 text-sm text-[#5F7286]">Where should we pick up your laundry?</p>
          </div>

          <div className="space-y-3.5">
            <div>
              <label htmlFor={`${idPrefix}-name`} className="sr-only">
                Full Name
              </label>
              <div className="relative">
                <User
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0A5EB0]"
                />
                <input
                  ref={nameInputRef}
                  id={`${idPrefix}-name`}
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={values.name}
                  onChange={(e) => updateField('name', e.target.value)}
                  placeholder="Full Name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? `${idPrefix}-name-error` : undefined}
                  className={`w-full min-h-[46px] rounded-lg border bg-[#FCFDFF] pl-10 pr-3.5 py-2.5 text-sm text-[#071422] placeholder:text-[#7B8FA3] focus:outline-none focus:ring-2 ${
                    errors.name
                      ? 'border-red-600 focus:border-red-600 focus:ring-red-600/15'
                      : 'border-[#C6D5E3] focus:border-[#0A5EB0] focus:ring-[#0A5EB0]/15'
                  }`}
                />
              </div>
              {errors.name && (
                <p id={`${idPrefix}-name-error`} className="mt-1 text-xs font-medium text-red-700">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label htmlFor={`${idPrefix}-mobile`} className="sr-only">
                10-digit Phone Number
              </label>
              <div className="relative">
                <Phone
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0A5EB0]"
                />
                <input
                  id={`${idPrefix}-mobile`}
                  name="mobile"
                  type="tel"
                  autoComplete="tel"
                  value={values.mobile}
                  onChange={(e) => updateField('mobile', e.target.value)}
                  placeholder="10-digit Phone Number"
                  aria-invalid={Boolean(errors.mobile)}
                  aria-describedby={errors.mobile ? `${idPrefix}-mobile-error` : undefined}
                  className={`w-full min-h-[46px] rounded-lg border bg-[#FCFDFF] pl-10 pr-3.5 py-2.5 text-sm text-[#071422] tabular-nums placeholder:text-[#7B8FA3] focus:outline-none focus:ring-2 ${
                    errors.mobile
                      ? 'border-red-600 focus:border-red-600 focus:ring-red-600/15'
                      : 'border-[#C6D5E3] focus:border-[#0A5EB0] focus:ring-[#0A5EB0]/15'
                  }`}
                />
              </div>
              {errors.mobile && (
                <p id={`${idPrefix}-mobile-error`} className="mt-1 text-xs font-medium text-red-700">
                  {errors.mobile}
                </p>
              )}
            </div>

            <div>
              <label htmlFor={`${idPrefix}-address`} className="sr-only">
                Complete Pickup Address (with sector or society)
              </label>
              <div className="relative">
                <MapPin
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-[#0A5EB0]"
                />
                <textarea
                  id={`${idPrefix}-address`}
                  name="address"
                  rows={2}
                  autoComplete="street-address"
                  value={values.address}
                  onChange={(e) => updateField('address', e.target.value)}
                  placeholder="Flat / Tower, Society & Sector (Faridabad)"
                  aria-invalid={Boolean(errors.address)}
                  aria-describedby={errors.address ? `${idPrefix}-address-error` : undefined}
                  className={`w-full min-h-[76px] resize-none rounded-lg border bg-[#FCFDFF] pl-10 pr-3.5 py-2.5 text-sm text-[#071422] placeholder:text-[#7B8FA3] focus:outline-none focus:ring-2 ${
                    errors.address
                      ? 'border-red-600 focus:border-red-600 focus:ring-red-600/15'
                      : 'border-[#C6D5E3] focus:border-[#0A5EB0] focus:ring-[#0A5EB0]/15'
                  }`}
                />
              </div>
              <div
                className="mt-2 flex flex-wrap items-center gap-1.5"
                aria-label="Quick Faridabad society selection"
              >
                <span className="text-[11.5px] text-[#5F7286] mr-0.5">Quick fill:</span>
                {FARIDABAD_SOCIETY_PRESETS.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => updateField('address', preset.value)}
                    className="rounded border border-[#D8E2EC] bg-[#F3F6FA] px-2.5 py-1 text-[11.5px] font-medium text-[#3A4D61] hover:border-[#0A5EB0] hover:text-[#0A5EB0] transition-colors cursor-pointer"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
              {errors.address && (
                <p id={`${idPrefix}-address-error`} className="mt-1 text-xs font-medium text-red-700">
                  {errors.address}
                </p>
              )}
            </div>
          </div>

          {showLivePreview && (
            <div className="lg:hidden">
              <WhatsAppMessagePreviewCard
                values={values}
                defaultExpanded={false}
                collapsible={true}
                testId={`${idPrefix}-step1-preview`}
              />
            </div>
          )}

          <div className="pt-1 space-y-2.5">
            <button
              type="button"
              onClick={handleNextFromStep1}
              className="w-full min-h-[48px] inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#0A5EB0] px-5 py-3 text-sm font-semibold text-white hover:bg-[#084B8E] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A5EB0]"
            >
              <span>Continue</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
            {onCancel && (
              <button
                type="button"
                onClick={onCancel}
                className="w-full min-h-[40px] text-sm font-medium text-[#5F7286] hover:text-[#071422] transition-colors cursor-pointer"
              >
                Cancel
              </button>
            )}
          </div>
        </div>
      )}

      {/* STEP 2: SCHEDULE (DATE + 6 TWO-HOUR TIME SLOTS) */}
      {step === 2 && (
        <div className="space-y-5" data-testid={`${idPrefix}-step-2`}>
          <div className="text-center sm:text-left">
            <h3 className="font-display text-2xl font-medium text-[#071422] leading-tight">
              Pick a Time
            </h3>
            <p className="mt-1 text-sm text-[#5F7286]">When should our pickup partner arrive?</p>
          </div>

          {/* Pickup Date */}
          <div>
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor={`${idPrefix}-date`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#071422]"
              >
                <Calendar className="h-3.5 w-3.5 text-[#0A5EB0]" aria-hidden="true" />
                <span>Pickup Date</span>
              </label>
              <span className="text-[11.5px] text-[#5F7286]">
                {values.pickupDate ? formatPickupDateLabel(values.pickupDate) : 'Choose a date'}
              </span>
            </div>

            <div className="mt-2 grid grid-cols-2 sm:grid-cols-4 gap-2">
              {upcomingDates.map((d) => {
                const active = values.pickupDate === d.isoDate;
                return (
                  <button
                    key={d.isoDate}
                    type="button"
                    aria-pressed={active}
                    onClick={() => updateField('pickupDate', d.isoDate)}
                    className={`min-h-[54px] rounded-lg border px-2.5 py-2 text-center transition-colors cursor-pointer ${
                      active
                        ? 'border-[#0A5EB0] bg-[#E8F1FA] text-[#071422]'
                        : 'border-[#D8E2EC] bg-white text-[#3A4D61] hover:border-[#0A5EB0]/50 hover:bg-[#F3F6FA]'
                    }`}
                  >
                    <span className="block text-xs font-semibold text-[#071422] whitespace-nowrap">
                      {d.shortLabel}
                    </span>
                    <span className="mt-0.5 block text-[11px] text-[#5F7286] tabular-nums whitespace-nowrap">
                      {d.dayLabel}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-2.5">
              <input
                id={`${idPrefix}-date`}
                type="date"
                min={minDateIso}
                value={values.pickupDate || ''}
                onChange={(e) => updateField('pickupDate', e.target.value)}
                aria-label="Choose custom pickup date"
                className="w-full min-h-[42px] rounded-lg border border-[#D8E2EC] bg-[#FCFDFF] px-3 py-2 text-xs text-[#3A4D61] tabular-nums focus:border-[#0A5EB0] focus:outline-none focus:ring-2 focus:ring-[#0A5EB0]/15"
              />
            </div>

            {errors.pickupDate && (
              <p className="mt-1.5 text-xs font-medium text-red-700">{errors.pickupDate}</p>
            )}
          </div>

          {/* 6 Two-Hour Time Slots (3x2 Grid) */}
          <fieldset>
            <legend className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#071422]">
              <Clock className="h-3.5 w-3.5 text-[#0A5EB0]" aria-hidden="true" />
              <span>Time Slot</span>
            </legend>
            <div className="mt-2 grid grid-cols-2 sm:grid-cols-3 gap-2">
              {BOOKING_TIME_SLOTS.map((slotOption) => {
                const active = values.slot === slotOption.id;
                return (
                  <button
                    key={slotOption.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => updateField('slot', slotOption.id as PickupSlot)}
                    className={`min-h-[58px] flex flex-col items-center justify-center gap-1 rounded-lg border px-2 py-2.5 text-center transition-colors cursor-pointer ${
                      active
                        ? 'border-[#0A5EB0] bg-[#E8F1FA] text-[#071422] font-semibold'
                        : 'border-[#D8E2EC] bg-white text-[#3A4D61] hover:border-[#0A5EB0]/50 hover:bg-[#F3F6FA]'
                    }`}
                  >
                    {renderSlotIcon(slotOption.period, active)}
                    <span className="text-xs sm:text-[13px] tabular-nums whitespace-nowrap">
                      {slotOption.label}
                    </span>
                  </button>
                );
              })}
            </div>
            {errors.slot && <p className="mt-1.5 text-xs font-medium text-red-700">{errors.slot}</p>}
          </fieldset>

          {showLivePreview && (
            <div className="lg:hidden">
              <WhatsAppMessagePreviewCard
                values={values}
                defaultExpanded={false}
                collapsible={true}
                testId={`${idPrefix}-step2-preview`}
              />
            </div>
          )}

          <div className="grid grid-cols-2 gap-3 pt-1">
            <button
              type="button"
              onClick={() => {
                setErrors({});
                setStep(1);
              }}
              className="min-h-[48px] inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#C6D5E3] bg-white px-4 py-2.5 text-sm font-medium text-[#071422] hover:bg-[#F3F6FA] transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back</span>
            </button>
            <button
              type="button"
              onClick={handleNextFromStep2}
              className="min-h-[48px] inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#0A5EB0] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#084B8E] transition-colors cursor-pointer"
            >
              <span>Continue</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: PLAN SELECTION (2x2 PER-PIECE CARDS) */}
      {step === 3 && (
        <div className="space-y-4" data-testid={`${idPrefix}-step-3`}>
          <div className="text-center sm:text-left">
            <h3 className="font-display text-2xl font-medium text-[#071422] leading-tight">
              Choose Your Plan
            </h3>
            <p className="mt-0.5 text-sm text-[#5F7286]">
              Counted transparently by the piece — no weighing, no bill surprises.
            </p>
          </div>

          <div
            role="radiogroup"
            aria-label="Choose laundry plan"
            className="grid grid-cols-1 sm:grid-cols-2 gap-2.5"
          >
            {BOOKING_PLAN_CARDS.map((card) => {
              const active = values.planId === card.id;
              return (
                <button
                  key={card.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => updateField('planId', card.id as PlanId)}
                  className={`text-left rounded-lg border p-3 transition-colors cursor-pointer ${
                    active
                      ? 'border-[#0A5EB0] bg-[#EBF3FB] ring-1 ring-[#0A5EB0]'
                      : 'border-[#D8E2EC] bg-white hover:border-[#0A5EB0]/50 hover:bg-[#F7FAFD]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-sm font-semibold text-[#071422]">{card.name}</span>
                    {card.tag && (
                      <span className="text-[11px] font-semibold text-[#0B7C90] whitespace-nowrap">
                        {card.tag}
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-base font-bold text-[#0A5EB0] tabular-nums">
                    {card.priceDisplay}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-[#3A4D61]">{card.subtitle}</p>
                  <p className="mt-0.5 text-[11px] leading-snug text-[#5F7286]">{card.perkNote}</p>
                </button>
              );
            })}
          </div>

          {/* Live Interactive WhatsApp Message Preview Card on mobile/tablet; compact recap when inline sidebar already previews */}
          {showLivePreview ? (
            <div className="lg:hidden">
              <WhatsAppMessagePreviewCard
                values={values}
                defaultExpanded={true}
                collapsible={true}
                onEditStep={(target) => {
                  setErrors({});
                  setStep(target);
                }}
                testId={`${idPrefix}-step3-mobile-preview`}
              />
            </div>
          ) : (
            <div className="rounded-lg border border-[#DCE5EE] bg-[#F3F6FA] px-3.5 py-2.5 text-xs text-[#3A4D61] space-y-0.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-semibold text-[#071422]">{values.name.trim()}</span>
                <span className="tabular-nums text-[#5F7286]">{values.mobile.trim()}</span>
              </div>
              <p className="truncate text-[#3A4D61]">{values.address.trim()}</p>
              <p className="font-medium text-[#0B7C90] pt-0.5">
                {formatPickupDateLabel(values.pickupDate) || 'Flexible date'} · {values.slot} ·{' '}
                {getPlanDisplayLabel(values.planId)}
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="sm:col-span-4 min-h-[46px] inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#C6D5E3] bg-white px-4 py-2 text-sm font-medium text-[#071422] hover:bg-[#F3F6FA] transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back</span>
            </button>
            <button
              type="button"
              onClick={handleConfirm}
              className="sm:col-span-8 min-h-[46px] inline-flex items-center justify-center gap-2 rounded-lg bg-[#0A5EB0] px-5 py-2 text-sm font-semibold text-white hover:bg-[#084B8E] transition-colors cursor-pointer"
            >
              <span>Confirm via WhatsApp</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <p className="text-center text-[11.5px] text-[#5F7286]">
            No upfront online payment required · Counted transparently at your doorstep.
          </p>
        </div>
      )}
      </div>

      {/* Desktop Persistent Side-by-Side Live WhatsApp Message Preview Panel */}
      {showLivePreview && (
        <aside
          aria-label="Live WhatsApp message preview"
          className="hidden lg:flex lg:flex-col lg:col-span-5 lg:border-l lg:border-[#DCE5EE] lg:pl-6 space-y-3"
        >
          <div>
            <p className="text-xs font-semibold text-[#0B7C90]">Live booking summary</p>
            <p className="mt-0.5 text-xs text-[#5F7286] leading-relaxed">
              Review the exact WhatsApp message that will open for confirmation — updates automatically as you fill each step.
            </p>
          </div>

          <WhatsAppMessagePreviewCard
            values={values}
            defaultExpanded={true}
            collapsible={false}
            onEditStep={(target) => {
              setErrors({});
              setStep(target);
            }}
            testId={`${idPrefix}-desktop-preview`}
          />

          <p className="text-[11px] leading-relaxed text-[#5F7286]">
            Nothing is sent automatically. You review and tap send inside WhatsApp whenever you&apos;re ready.
          </p>
        </aside>
      )}
    </div>
  );
}
