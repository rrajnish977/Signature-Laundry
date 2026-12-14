import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import type { BookingFormValues } from '../utils/laundry';
import { BookingWizard, type WizardStep } from './BookingWizard';

interface PickupBookingModalProps {
  open: boolean;
  values: BookingFormValues;
  onChange: (next: BookingFormValues) => void;
  onClose: () => void;
  initialStep?: WizardStep;
}

export function PickupBookingModal({
  open,
  values,
  onChange,
  onClose,
  initialStep = 1,
}: PickupBookingModalProps) {
  const nameRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    const focusTimer = setTimeout(() => {
      if (initialStep === 1) {
        nameRef.current?.focus({ preventScroll: true });
      }
    }, 80);
    return () => {
      window.removeEventListener('keydown', handleKey);
      clearTimeout(focusTimer);
    };
  }, [open, onClose, initialStep]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#061220]/72 p-3 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pickup-booking-modal-title"
      data-testid="pickup-booking-modal"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-[560px] lg:max-w-[880px] rounded-xl border border-[#D8E2EC] bg-[#FCFDFF] shadow-2xl max-h-[92vh] overflow-y-auto">
        {/* Refined Signature Blue-to-Teal Header Banner */}
        <div className="relative bg-gradient-to-br from-[#072B56] via-[#0A5EB0] to-[#0B7C90] text-white px-5 sm:px-6 pt-4 pb-4 rounded-t-xl">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[11.5px] font-medium tracking-[0.04em] text-[#B7ECF7]">
                Free doorstep pickup · Faridabad
              </p>
              <h2
                id="pickup-booking-modal-title"
                className="mt-1 font-display text-[25px] sm:text-[28px] font-medium leading-[1.08]"
              >
                Schedule Your Laundry Pickup
              </h2>
              <p className="mt-1 text-xs sm:text-[13px] text-white/85 leading-relaxed">
                Fill in your details in 3 quick steps and we&apos;ll be at your doorstep.
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close booking dialog"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-white/85 hover:bg-white/15 transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Unboxed Clean Service Guarantees */}
          <div className="mt-3 pt-2.5 border-t border-white/20 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11.5px] font-medium text-white/95">
            <span>48-hr delivery</span>
            <span aria-hidden="true" className="text-white/45">
              ·
            </span>
            <span>Free pickup</span>
            <span aria-hidden="true" className="text-white/45">
              ·
            </span>
            <span>Counted at your doorstep</span>
          </div>
        </div>

        {/* 3-Step Guided Wizard Body */}
        <div className="p-5 sm:px-6 sm:py-5">
          <BookingWizard
            values={values}
            onChange={onChange}
            idPrefix="modal-booking"
            nameInputRef={nameRef}
            onCancel={onClose}
            initialStep={initialStep}
            showLivePreview={true}
          />
        </div>
      </div>
    </div>
  );
}
