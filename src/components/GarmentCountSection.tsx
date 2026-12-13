import { useState } from 'react';
import { Search } from 'lucide-react';
import { SITE_IMAGES } from '../data/siteContent';
import { filterGarmentGuide } from '../utils/laundry';
import { MediaFrame } from './MediaFrame';

type FilterTab = 'all' | 'standard' | 'special';

const FILTER_TABS: Array<{ id: FilterTab; label: string }> = [
  { id: 'all', label: 'All items' },
  { id: 'standard', label: '1 garment' },
  { id: 'special', label: 'Special / quoted' },
];

export function GarmentCountSection() {
  const [activeFilter, setActiveFilter] = useState<FilterTab>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = filterGarmentGuide(activeFilter, searchQuery);

  return (
    <section id="garment-count" className="bg-[#F3F6FA] py-20 sm:py-28 border-b border-[#D8E2EC]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Top Aligned Section Header */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <p className="inline-flex items-center gap-2.5 text-[13px] font-medium tracking-[0.03em] text-[#0B7C90]">
              <span aria-hidden="true" className="h-px w-5 bg-[#0B7C90]/60" />
              <span>Garment-count guide</span>
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.3rem,3.8vw,3.25rem)] font-medium tracking-[-0.02em] text-[#071422] leading-[1.06]">
              Know what your plan covers.
            </h2>
          </div>
          <div className="lg:col-span-6">
            <p className="text-[15.5px] leading-[1.7] text-[#3A4D61]">
              Your monthly balance is calculated by the number of eligible garments, not by the weight of the bag.
            </p>
          </div>
        </div>

        {/* Aligned 2-Column Content Row */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-start">
          {/* Left Column: Photo + Core Distinction */}
          <div className="lg:col-span-5 space-y-6">
            <MediaFrame
              src={SITE_IMAGES.garmentSorting}
              alt="Everyday clothes being folded and counted next to a canvas laundry bag on a clean stone counter"
              fallbackTitle="Garments counted at pickup"
              className="w-full rounded-xl border border-[#DCE5EE] aspect-[4/3]"
              imgClassName="h-full w-full object-cover"
            />

            <div className="divide-y divide-[#DCE5EE] border-t border-b border-[#DCE5EE] text-sm leading-relaxed text-[#3E5063]">
              <div className="py-4">
                <h3 className="font-semibold text-[#0C1B2A]">Usually counted as one garment</h3>
                <p className="mt-1">
                  Shirts, T-shirts, trousers, jeans, kurtas, kurtis, tops, dresses, leggings, shorts and similar everyday clothing.
                </p>
              </div>
              <div className="py-4">
                <h3 className="font-semibold text-[#0C1B2A]">Counted differently or quoted separately</h3>
                <p className="mt-1">
                  Bedsheets, towels, heavy garments, blankets, quilts, curtains, delicate fabrics and dry-clean-only items may use a different count or service rate.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Single-Line Filter Toolbar + Clean Architectural Ledger */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-[#DCE5EE] bg-white p-5 sm:p-7">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div
                  className="inline-flex items-center gap-1 rounded-md bg-[#F4F7FA] border border-[#DCE5EE] p-1 shrink-0"
                  role="tablist"
                  aria-label="Filter garment categories"
                >
                  {FILTER_TABS.map((tab) => {
                    const active = activeFilter === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveFilter(tab.id)}
                        className={`rounded px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#0C1B2A] text-white'
                            : 'text-[#3E5063] hover:text-[#0C1B2A]'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                <div className="relative flex-1 sm:max-w-[230px]">
                  <label htmlFor="garment-search" className="sr-only">
                    Search garment type
                  </label>
                  <Search
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]"
                  />
                  <input
                    id="garment-search"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search kurta, bedsheet..."
                    className="w-full min-h-[40px] rounded-md border border-[#C6D5E3] bg-white pl-9 pr-3 py-1.5 text-sm text-[#0C1B2A] placeholder:text-[#94A3B8] focus:border-[#0A5EB0] focus:outline-none focus:ring-2 focus:ring-[#0A5EB0]/15"
                  />
                </div>
              </div>

              {filteredItems.length === 0 ? (
                <div className="py-12 text-center">
                  <p className="text-sm font-medium text-[#0C1B2A]">
                    No garment types matched "{searchQuery}".
                  </p>
                  <p className="mt-1 text-xs text-[#64748B]">
                    Ask our team on WhatsApp or during pickup and we will confirm how your item is counted.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setActiveFilter('all');
                    }}
                    className="mt-4 text-xs font-medium text-[#0A5EB0] underline underline-offset-4 hover:text-[#084B8E] cursor-pointer"
                  >
                    Reset filter
                  </button>
                </div>
              ) : (
                <ul className="mt-6 divide-y divide-[#DCE5EE] border-t border-[#DCE5EE]">
                  {filteredItems.map((item) => (
                    <li
                      key={item.id}
                      className="py-4 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#0C1B2A]">{item.name}</p>
                        <p className="mt-0.5 text-xs sm:text-[13px] text-[#3E5063] leading-relaxed">
                          {item.examples}
                        </p>
                      </div>
                      <span
                        className={`text-xs font-medium whitespace-nowrap shrink-0 ${
                          item.category === 'standard' ? 'text-[#0A5EB0]' : 'text-[#64748B]'
                        }`}
                      >
                        {item.countNote}
                      </span>
                    </li>
                  ))}
                </ul>
              )}

              <p className="mt-5 pt-4 border-t border-[#DCE5EE] text-xs leading-relaxed text-[#64748B]">
                Every item is counted with you at pickup. Any bulky item or separate quote is confirmed with you before your laundry is processed.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
