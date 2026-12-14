import { useState } from 'react';
import {
  Check,
  CheckCheck,
  ChevronDown,
  Copy,
  MessageCircle,
  Pencil,
} from 'lucide-react';
import { SITE_CONTACT } from '../data/siteContent';
import { buildWhatsAppBookingMessage, type BookingFormValues } from '../utils/laundry';

interface WhatsAppMessagePreviewCardProps {
  values: BookingFormValues;
  defaultExpanded?: boolean;
  collapsible?: boolean;
  onEditStep?: (step: 1 | 2) => void;
  testId?: string;
}

export function WhatsAppMessagePreviewCard({
  values,
  defaultExpanded = true,
  collapsible = true,
  onEditStep,
  testId = 'whatsapp-message-preview-card',
}: WhatsAppMessagePreviewCardProps) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const [copied, setCopied] = useState(false);

  const previewMessage = buildWhatsAppBookingMessage(values);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(previewMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      data-testid={testId}
      className="rounded-lg border border-[#CBE2D6] bg-[#F4FAF7] overflow-hidden transition-colors"
    >
      {/* Interactive Preview Header */}
      <div className="flex items-center justify-between gap-2 px-3 py-2 bg-[#E9F5EE] border-b border-[#CBE2D6]/80">
        {collapsible ? (
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            className="flex min-w-0 flex-1 items-center gap-2 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A5EB0] rounded"
          >
            <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#15803D] text-white">
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <div className="min-w-0 leading-tight">
              <p className="text-[11.5px] font-semibold text-[#071422] truncate">
                WhatsApp Message Preview
              </p>
              <p className="text-[10.5px] text-[#3A5A49] tabular-nums whitespace-nowrap">
                To {SITE_CONTACT.phoneDisplay}
              </p>
            </div>
            <ChevronDown
              aria-hidden="true"
              className={`ml-auto h-4 w-4 shrink-0 text-[#3A5A49] transition-transform duration-200 ${
                expanded ? 'rotate-180' : ''
              }`}
            />
          </button>
        ) : (
          <div className="flex min-w-0 flex-1 items-center gap-2">
            <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#15803D] text-white">
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <div className="min-w-0 leading-tight">
              <p className="text-[11.5px] font-semibold text-[#071422] truncate">
                WhatsApp Message Preview
              </p>
              <p className="text-[10.5px] text-[#3A5A49] tabular-nums whitespace-nowrap">
                To {SITE_CONTACT.phoneDisplay}
              </p>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy pre-formatted WhatsApp message"
          className="inline-flex h-7 shrink-0 items-center gap-1 rounded border border-[#BDD9CA] bg-white px-2 text-[11px] font-semibold text-[#071422] hover:border-[#15803D] hover:text-[#15803D] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A5EB0]"
        >
          {copied ? (
            <>
              <Check className="h-3 w-3 text-[#15803D]" aria-hidden="true" />
              <span className="text-[#15803D]">Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3 w-3 text-[#3A5A49]" aria-hidden="true" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      {/* Authentic Pre-Formatted Outgoing WhatsApp Chat Bubble */}
      {expanded && (
        <div className="p-2.5 sm:p-3 space-y-2">
          <div className="rounded-lg rounded-tr-xs border border-[#CFE7D9] bg-white px-3 py-2.5 shadow-[0_1px_2px_rgba(7,20,34,0.04)]">
            <pre
              data-testid={`${testId}-text`}
              className="whitespace-pre-wrap break-words font-sans text-[11.5px] sm:text-xs leading-[1.48] text-[#071422]"
            >
              {previewMessage}
            </pre>
            <div className="mt-1.5 flex items-center justify-end gap-1 text-[10px] font-medium text-[#4D6E5C]">
              <span>Exact message ready to send</span>
              <CheckCheck className="h-3.5 w-3.5 text-[#0A5EB0]" aria-hidden="true" />
            </div>
          </div>

          {onEditStep && (
            <div className="flex flex-wrap items-center justify-between gap-2 px-0.5 text-[11px] text-[#3A5A49]">
              <span>Updates live as you switch plans or slots.</span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => onEditStep(1)}
                  className="inline-flex items-center gap-1 font-semibold text-[#0A5EB0] hover:text-[#084B8E] underline underline-offset-2 cursor-pointer"
                >
                  <Pencil className="h-2.5 w-2.5" aria-hidden="true" />
                  <span>Edit details</span>
                </button>
                <button
                  type="button"
                  onClick={() => onEditStep(2)}
                  className="inline-flex items-center gap-1 font-semibold text-[#0A5EB0] hover:text-[#084B8E] underline underline-offset-2 cursor-pointer"
                >
                  <Pencil className="h-2.5 w-2.5" aria-hidden="true" />
                  <span>Edit time</span>
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
