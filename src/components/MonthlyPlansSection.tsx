import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { MONTHLY_PLANS, TRIAL_OFFER, type PlanId } from '../data/siteContent';
import { calculatePlanRecommendation, type WeeklyLoadInput } from '../utils/laundry';

interface MonthlyPlansSectionProps {
  selectedPlanId: PlanId;
  onSelectPlan: (planId: PlanId) => void;
  onBookTrial: () => void;
}

const HOUSEHOLD_PRESETS: Array<{ label: string; load: WeeklyLoadInput }> = [
  {
    label: '1 person',
    load: { shirtsAndTops: 4, trousersAndJeans: 2, kurtasAndDresses: 1, otherEveryday: 0 },
  },
  {
    label: '2 people / flatmates',
    load: { shirtsAndTops: 7, trousersAndJeans: 4, kurtasAndDresses: 2, otherEveryday: 1 },
  },
  {
    label: 'Household (3–4)',
    load: { shirtsAndTops: 11, trousersAndJeans: 6, kurtasAndDresses: 4, otherEveryday: 2 },
  },
];

const LOAD_FIELDS: Array<{ key: keyof WeeklyLoadInput; label: string; hint: string }> = [
  { key: 'shirtsAndTops', label: 'Shirts & T-shirts', hint: 'per week' },
  { key: 'trousersAndJeans', label: 'Trousers & jeans', hint: 'per week' },
  { key: 'kurtasAndDresses', label: 'Kurtas, kurtis & tops', hint: 'per week' },
  { key: 'otherEveryday', label: 'Shorts, leggings & other', hint: 'per week' },
];

export function MonthlyPlansSection({
  selectedPlanId,
  onSelectPlan,
  onBookTrial,
}: MonthlyPlansSectionProps) {
  const [weeklyLoad, setWeeklyLoad] = useState<WeeklyLoadInput>(HOUSEHOLD_PRESETS[1].load);
  const [estimatorInteracted, setEstimatorInteracted] = useState(false);

  const recommendation = calculatePlanRecommendation(weeklyLoad);

  const updateCount = (key: keyof WeeklyLoadInput, delta: number) => {
    setEstimatorInteracted(true);
    setWeeklyLoad((prev) => ({
      ...prev,
      [key]: Math.max(0, Math.min(35, prev[key] + delta)),
    }));
  };

  const applyPreset = (load: WeeklyLoadInput) => {
    setEstimatorInteracted(true);
    setWeeklyLoad(load);
  };

  return (
    <section id="plans" className="bg-[#F3F6FA] py-20 sm:py-28 border-b border-[#D8E2EC]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Editorial Split Section Header */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2.5 text-[13px] font-medium tracking-[0.03em] text-[#0B7C90]">
              <span aria-hidden="true" className="h-px w-5 bg-[#0B7C90]/60" />
              <span>Choose your monthly plan</span>
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.35rem,3.9vw,3.35rem)] font-medium tracking-[-0.02em] text-[#071422] leading-[1.06]">
              A plan for your everyday laundry.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[15.5px] leading-[1.7] text-[#3A4D61]">
              A fixed monthly garment allowance makes regular laundry easier to plan. Choose the plan that fits how much you usually send.
            </p>
          </div>
        </div>

        {/* Unified Architectural 3-Column Plan Ledger with Inverted Midnight Feature Column */}
        <div className="mt-12 rounded-xl border border-[#D8E2EC] bg-[#FCFDFF] overflow-hidden grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-[#D8E2EC]">
          {MONTHLY_PLANS.map((plan) => {
            const isHighlighted = estimatorInteracted
              ? recommendation.recommendedPlan.id === plan.id
              : Boolean(plan.recommended);
            const isSelectedInBooking = selectedPlanId === plan.id;

            return (
              <article
                key={plan.id}
                className={`flex flex-col justify-between p-8 sm:p-10 transition-colors duration-150 ${
                  isHighlighted ? 'bg-[#071422] text-white' : 'bg-[#FCFDFF] text-[#071422]'
                }`}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-lg font-semibold tracking-tight">{plan.name}</h3>
                    {estimatorInteracted && recommendation.recommendedPlan.id === plan.id ? (
                      <span className="text-xs font-medium text-[#7DD3E8] whitespace-nowrap">
                        Matches your estimate
                      </span>
                    ) : isSelectedInBooking ? (
                      <span
                        className={`text-xs font-medium whitespace-nowrap ${
                          isHighlighted ? 'text-[#7DD3E8]' : 'text-[#0B7C90]'
                        }`}
                      >
                        Selected plan
                      </span>
                    ) : plan.recommended && !estimatorInteracted ? (
                      <span className="text-xs font-medium text-[#7DD3E8] whitespace-nowrap">
                        Weekly household fit
                      </span>
                    ) : null}
                  </div>

                  <p
                    className={`mt-2 text-sm leading-relaxed ${
                      isHighlighted ? 'text-white/75' : 'text-[#3E5063]'
                    }`}
                  >
                    {plan.audience}
                  </p>

                  {/* Dominant Price & Garment Allowance */}
                  <div
                    className={`mt-7 pb-6 border-b ${
                      isHighlighted ? 'border-white/15' : 'border-[#DCE5EE]'
                    }`}
                  >
                    <div className="flex items-baseline gap-2 tabular-nums">
                      <span className="font-display text-5xl sm:text-[52px] font-medium tracking-[-0.02em] leading-none">
                        ₹{plan.priceInr.toLocaleString('en-IN')}
                      </span>
                      <span
                        className={`text-sm ${isHighlighted ? 'text-white/70' : 'text-[#5F7286]'}`}
                      >
                        / month
                      </span>
                    </div>

                    <p
                      className={`mt-3.5 text-[15px] font-semibold tabular-nums ${
                        isHighlighted ? 'text-[#8CE0F3]' : 'text-[#0A5EB0]'
                      }`}
                    >
                      {plan.garmentsPerMonth} garments per month
                    </p>
                    <p
                      className={`mt-1 text-xs tabular-nums ${
                        isHighlighted ? 'text-white/65' : 'text-[#5F7286]'
                      }`}
                    >
                      Effective price per included garment: approx. {plan.effectivePerGarment}
                    </p>
                  </div>

                  {/* Clean Feature List */}
                  <ul
                    className={`mt-6 space-y-3 text-sm ${
                      isHighlighted ? 'text-white/90' : 'text-[#334155]'
                    }`}
                  >
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 leading-snug">
                        <span
                          aria-hidden="true"
                          className={`mt-2 h-px w-3 shrink-0 ${
                            isHighlighted ? 'bg-[#7DD3E8]' : 'bg-[#0A5EB0]'
                          }`}
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-9 pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectPlan(plan.id)}
                    className={`w-full min-h-[46px] rounded-md px-5 py-3 text-sm font-medium whitespace-nowrap transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${
                      isHighlighted
                        ? 'bg-[#0A5EB0] text-white hover:bg-[#1472CE] focus-visible:outline-white'
                        : 'border border-[#C6D5E3] bg-white text-[#0C1B2A] hover:bg-[#F4F7FA] hover:border-[#0A5EB0]/40 focus-visible:outline-[#0A5EB0]'
                    }`}
                  >
                    {plan.ctaLabel}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Plan Guarantees & Eligibility Note */}
        <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-[13px] font-medium text-[#071422]">
          <span>Separate-drum hygienic wash</span>
          <span aria-hidden="true" className="text-[#8DA7BE]">·</span>
          <span>Counted at your doorstep</span>
          <span aria-hidden="true" className="text-[#8DA7BE]">·</span>
          <span>48-hour delivery</span>
          <span aria-hidden="true" className="text-[#8DA7BE]">·</span>
          <span>Complimentary dry-clean perks on Signature 60 &amp; Household 100</span>
        </div>
        <p className="mt-2.5 text-xs sm:text-[13px] leading-relaxed text-[#3E5063] max-w-4xl">
          Each plan covers eligible everyday garments as defined in the garment-count guide. Bulky items, delicate garments and dry-clean-only items may be counted differently or charged separately. Effective per-garment figures are monthly plan averages, not standalone single-piece prices.
        </p>

        {/* Interactive Monthly Garment Estimator */}
        <div
          id="plan-estimator"
          className="mt-10 rounded-xl border border-[#D8E2EC] bg-[#FCFDFF] p-6 sm:p-9"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div>
                <h3 className="font-display text-2xl sm:text-[26px] font-medium tracking-[-0.015em] text-[#071422]">
                  Estimate your monthly garment count
                </h3>
                <p className="mt-1.5 text-sm text-[#3A4D61]">
                  Adjust how many everyday clothes you send in a typical week to find your monthly fit.
                </p>
              </div>

              {/* Quick Household Presets */}
              <div
                className="mt-5 inline-flex flex-wrap items-center gap-1 rounded-md bg-[#F4F7FA] p-1 border border-[#DCE5EE]"
                role="group"
                aria-label="Household size presets"
              >
                {HOUSEHOLD_PRESETS.map((preset) => {
                  const isActive =
                    preset.load.shirtsAndTops === weeklyLoad.shirtsAndTops &&
                    preset.load.trousersAndJeans === weeklyLoad.trousersAndJeans &&
                    preset.load.kurtasAndDresses === weeklyLoad.kurtasAndDresses &&
                    preset.load.otherEveryday === weeklyLoad.otherEveryday;
                  return (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => applyPreset(preset.load)}
                      className={`rounded px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#0C1B2A] text-white'
                          : 'text-[#3E5063] hover:text-[#0C1B2A]'
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>

              {/* Weekly Steppers */}
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {LOAD_FIELDS.map((field) => (
                  <div
                    key={field.key}
                    className="flex items-center justify-between gap-3 border-b border-[#DCE5EE] pb-3.5"
                  >
                    <div>
                      <p className="text-sm font-medium text-[#0C1B2A]">{field.label}</p>
                      <p className="text-xs text-[#64748B]">{field.hint}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => updateCount(field.key, -1)}
                        aria-label={`Decrease weekly ${field.label}`}
                        className="inline-flex h-9 w-9 items-center justify-center rounded border border-[#C6D5E3] bg-white text-[#0C1B2A] hover:bg-[#F4F7FA] transition-colors cursor-pointer disabled:opacity-40"
                        disabled={weeklyLoad[field.key] === 0}
                      >
                        <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <span
                        data-testid={`estimator-count-${field.key}`}
                        className="w-7 text-center text-sm font-semibold text-[#0C1B2A] tabular-nums"
                      >
                        {weeklyLoad[field.key]}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateCount(field.key, 1)}
                        aria-label={`Increase weekly ${field.label}`}
                        className="inline-flex h-9 w-9 items-center justify-center rounded border border-[#C6D5E3] bg-white text-[#0C1B2A] hover:bg-[#F4F7FA] transition-colors cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommendation Summary Column */}
            <div className="lg:col-span-5 lg:border-l lg:border-[#DCE5EE] lg:pl-8">
              <div className="space-y-4">
                <div className="flex items-baseline justify-between gap-4 text-sm text-[#3E5063]">
                  <span>Estimated weekly load</span>
                  <span className="font-semibold text-[#0C1B2A] tabular-nums whitespace-nowrap shrink-0">
                    {recommendation.weeklyTotal} garments
                  </span>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-b border-[#DCE5EE] pb-4">
                  <div>
                    <span className="text-sm text-[#3E5063] block">Estimated monthly total</span>
                    <span className="text-xs text-[#64748B]">Based on 4 weeks</span>
                  </div>
                  <span
                    data-testid="estimator-monthly-total"
                    className="font-display text-2xl font-medium text-[#0C1B2A] tabular-nums whitespace-nowrap shrink-0"
                  >
                    {recommendation.monthlyTotal} garments
                  </span>
                </div>

                <div>
                  <p className="text-xs font-medium text-[#0E8599]">Suggested plan</p>
                  <div className="mt-1 flex items-baseline justify-between gap-2">
                    <p
                      data-testid="estimator-recommended-plan"
                      className="text-lg font-bold text-[#0C1B2A] whitespace-nowrap"
                    >
                      {recommendation.recommendedPlan.name}
                    </p>
                    <p className="text-base font-semibold text-[#0A5EB0] tabular-nums whitespace-nowrap shrink-0">
                      ₹{recommendation.recommendedPlan.priceInr.toLocaleString('en-IN')} / month
                    </p>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#3E5063]">
                    {recommendation.exceedsLargestPlan
                      ? `Your estimate is above 100 garments/month. Household 100 is our largest standard plan — confirm any extra garments on WhatsApp.`
                      : `Covers up to ${recommendation.recommendedPlan.garmentsPerMonth} eligible garments (${recommendation.utilizationPercent}% of plan allowance).`}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPlan(recommendation.recommendedPlan.id)}
                  className="w-full min-h-[44px] rounded-md bg-[#0A5EB0] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap hover:bg-[#084B8E] transition-colors cursor-pointer"
                >
                  Select {recommendation.recommendedPlan.name}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Trial Offer Editorial Band */}
        <div className="mt-8 rounded-xl border border-[#C6DAEA] bg-[#E8F0F8] p-7 sm:p-9 lg:p-11">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <p className="inline-flex items-center gap-2.5 text-[13px] font-medium tracking-[0.03em] text-[#0B7C90]">
                <span aria-hidden="true" className="h-px w-5 bg-[#0B7C90]/60" />
                <span>{TRIAL_OFFER.kicker}</span>
              </p>
              <h3 className="mt-2.5 font-display text-[clamp(1.85rem,3vw,2.45rem)] font-medium tracking-[-0.02em] text-[#071422] leading-[1.1]">
                {TRIAL_OFFER.heading}
              </h3>
              <p className="mt-3 max-w-2xl text-sm sm:text-[15.5px] leading-relaxed text-[#3A4D61]">
                {TRIAL_OFFER.description}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm font-medium text-[#071422]">
                {TRIAL_OFFER.inclusions.map((item, idx) => (
                  <span key={item} className="inline-flex items-center gap-3">
                    {idx > 0 && (
                      <span aria-hidden="true" className="text-[#8DA7BE]">
                        ·
                      </span>
                    )}
                    <span>{item}</span>
                  </span>
                ))}
              </div>
              <p className="mt-4 text-xs leading-relaxed text-[#3A4D61]">
                {TRIAL_OFFER.smallPrint}
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col lg:items-end justify-center gap-3.5">
              <div className="lg:text-right tabular-nums">
                <span className="font-display text-5xl font-medium text-[#071422] leading-none">
                  ₹399
                </span>{' '}
                <span className="text-sm text-[#3A4D61]">for 10 garments</span>
              </div>
              <button
                type="button"
                onClick={onBookTrial}
                className="inline-flex min-h-[46px] w-full lg:w-auto items-center justify-center rounded-md bg-[#071422] px-6 py-3 text-sm font-medium text-white whitespace-nowrap hover:bg-[#0A5EB0] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A5EB0]"
              >
                {TRIAL_OFFER.ctaLabel}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
