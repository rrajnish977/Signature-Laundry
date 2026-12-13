import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/siteContent';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faqs" className="bg-[#F3F6FA] py-20 sm:py-28 border-b border-[#D8E2EC]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <p className="inline-flex items-center gap-2.5 text-[13px] font-medium tracking-[0.03em] text-[#0B7C90]">
              <span aria-hidden="true" className="h-px w-5 bg-[#0B7C90]/60" />
              <span>Frequently asked questions</span>
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.25rem,3.5vw,3rem)] font-medium tracking-[-0.02em] text-[#071422] leading-[1.08]">
              Clear answers before you book.
            </h2>
            <p className="mt-4 text-sm sm:text-[15.5px] leading-[1.7] text-[#3A4D61]">
              Everything you need to know about garment counts, pickup schedules and monthly plans.
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-[#D8E2EC] rounded-xl border border-[#D8E2EC] bg-[#FCFDFF] px-5 sm:px-8">
              {FAQ_ITEMS.map((faq) => {
                const isOpen = openId === faq.id;
                const panelId = `faq-panel-${faq.id}`;
                return (
                  <div key={faq.id}>
                    <h3>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleItem(faq.id)}
                        className="flex w-full items-center justify-between gap-4 py-5 text-left text-sm sm:text-base font-semibold text-[#0C1B2A] hover:text-[#0A5EB0] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A5EB0]"
                      >
                        <span>{faq.question}</span>
                        <span
                          aria-hidden="true"
                          className="inline-flex h-6 w-6 shrink-0 items-center justify-center text-[#0A5EB0]"
                        >
                          {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                        </span>
                      </button>
                    </h3>
                    {isOpen && (
                      <div
                        id={panelId}
                        className="pb-5 pr-8 text-sm sm:text-[15px] leading-relaxed text-[#3E5063]"
                      >
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
