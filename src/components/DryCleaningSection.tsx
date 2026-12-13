import { useState } from 'react';
import { DRY_CLEANING_ITEMS, SITE_IMAGES } from '../data/siteContent';
import { MediaFrame } from './MediaFrame';

interface DryCleaningSectionProps {
  onOpenQuote: (selectedItems: string[]) => void;
}

export function DryCleaningSection({ onOpenQuote }: DryCleaningSectionProps) {
  const [checkedItems, setCheckedItems] = useState<string[]>([]);

  const toggleItem = (item: string) => {
    setCheckedItems((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  return (
    <section id="dry-cleaning" className="bg-[#FCFDFF] py-20 sm:py-28 border-b border-[#D8E2EC]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Alternating Rhythm: Photograph Left, Editorial Checklist Right */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14 items-stretch">
          <div className="lg:col-span-6 flex order-2 lg:order-1">
            <MediaFrame
              src={SITE_IMAGES.specialCare}
              alt="Freshly dry-cleaned, wrinkle-free tailored navy suit jackets, crisp white dress shirts, and a pressed silk saree on wooden hangers"
              fallbackTitle="Dry cleaning & special-care garments"
              className="w-full rounded-xl border border-[#D8E2EC] aspect-[4/3] lg:aspect-auto lg:h-full"
              imgClassName="h-full w-full object-cover"
            />
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between order-1 lg:order-2">
            <div>
              <p className="inline-flex items-center gap-2.5 text-[13px] font-medium tracking-[0.03em] text-[#0B7C90]">
                <span aria-hidden="true" className="h-px w-5 bg-[#0B7C90]/60" />
                <span>Dry cleaning and special-care garments</span>
              </p>
              <h2 className="mt-3 font-display text-[clamp(2.3rem,3.8vw,3.2rem)] font-medium tracking-[-0.02em] text-[#071422] leading-[1.06]">
                For the clothes that need a different kind of care.
              </h2>
              <p className="mt-4 text-[15.5px] leading-[1.7] text-[#3A4D61]">
                Some garments need more than a regular wash and steam iron. Select what you have or ask us directly for a separate quote for:
              </p>

              <fieldset className="mt-6">
                <legend className="sr-only">
                  Select special-care garment categories for a dry-cleaning quote
                </legend>
                <div className="divide-y divide-[#DCE5EE] border-t border-b border-[#DCE5EE]">
                  {DRY_CLEANING_ITEMS.map((item) => {
                    const checked = checkedItems.includes(item);
                    return (
                      <label
                        key={item}
                        className="flex items-center gap-3.5 py-3.5 text-sm sm:text-[15px] text-[#0C1B2A] cursor-pointer hover:bg-[#F4F7FA] px-2 -mx-2 rounded transition-colors"
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleItem(item)}
                          className="h-4 w-4 rounded border-[#C6D5E3] accent-[#0A5EB0] cursor-pointer"
                        />
                        <span>{item}</span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenQuote(checkedItems)}
                className="inline-flex min-h-[46px] items-center justify-center rounded-md bg-[#0A5EB0] px-6 py-3 text-sm font-medium text-white whitespace-nowrap hover:bg-[#084B8E] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A5EB0]"
              >
                Ask for a Dry-Cleaning Quote
              </button>
              <p className="text-xs text-[#64748B]">
                {checkedItems.length > 0
                  ? `${checkedItems.length} ${checkedItems.length === 1 ? 'category' : 'categories'} selected for your quote`
                  : 'Rates confirmed on WhatsApp before pickup'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
