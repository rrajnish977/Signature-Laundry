import { useState } from "react";
import SchemaInspectorBox from "./SchemaInspectorBox";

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
      className="bg-white py-14 sm:py-24 lg:py-28 border-t border-slate-200/70 scroll-mt-16 sm:scroll-mt-20"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">
            Frequently Asked Questions
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 text-balance">
            Clear answers before your first pickup.
          </h2>
        </div>

        <div className="mt-8 sm:mt-10 divide-y divide-slate-200 border-y border-slate-200">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full min-h-[52px] items-center justify-between gap-4 py-4 text-left touch-manipulation cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 rounded"
                >
                  <span className="text-base font-semibold text-slate-950">
                    {item.question}
                  </span>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-base font-semibold text-blue-700 shrink-0 tabular-nums">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                {isOpen && (
                  <p className="pb-5 text-sm sm:text-base text-slate-600 leading-relaxed max-w-3xl">
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <SchemaInspectorBox />
      </div>
    </section>
  );
}
