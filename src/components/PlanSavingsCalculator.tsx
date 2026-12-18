import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import type { BookingSelection } from "../App";
import {
  HOUSEHOLD_PRESETS,
  TYPICAL_MARKET_PER_GARMENT_INR,
  recommendLaundryPlan,
  type CalculatorInput,
} from "../utils/planCalculator";

interface PlanSavingsCalculatorProps {
  onSelectPlan: (selection: BookingSelection) => void;
}

interface StepperRowProps {
  id: string;
  label: string;
  helper: string;
  value: number;
  max: number;
  onChange: (next: number) => void;
}

function StepperRow({
  id,
  label,
  helper,
  value,
  max,
  onChange,
}: StepperRowProps) {
  return (
    <div className="flex items-center justify-between gap-4 py-3.5">
      <div className="min-w-0">
        <label
          htmlFor={id}
          className="block text-sm font-semibold text-slate-900"
        >
          {label}
        </label>
        <p className="text-xs text-slate-500">{helper}</p>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          aria-label={`Decrease ${label}`}
          onClick={() => onChange(Math.max(0, value - 1))}
          disabled={value <= 0}
          className="inline-flex h-11 w-11 min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-50 active:scale-[0.96] disabled:opacity-40 disabled:cursor-not-allowed touch-manipulation cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
        >
          <Minus className="h-4 w-4" aria-hidden="true" />
        </button>

        <span
          id={id}
          className="w-8 text-center text-sm font-bold text-slate-950 tabular-nums"
        >
          {value}
        </span>

        <button
          type="button"
          aria-label={`Increase ${label}`}
          onClick={() => onChange(Math.min(max, value + 1))}
          disabled={value >= max}
          className="inline-flex h-11 w-11 min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-50 active:scale-[0.96] disabled:opacity-40 disabled:cursor-not-allowed touch-manipulation cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

export default function PlanSavingsCalculator({
  onSelectPlan,
}: PlanSavingsCalculatorProps) {
  const [activePreset, setActivePreset] = useState<string>("couple");
  const [input, setInput] = useState<CalculatorInput>(
    HOUSEHOLD_PRESETS[1].input
  );

  const recommendation = recommendLaundryPlan(input);

  const handlePresetClick = (presetId: string, presetInput: CalculatorInput) => {
    setActivePreset(presetId);
    setInput(presetInput);
  };

  const updateField = (field: keyof CalculatorInput, value: number) => {
    setActivePreset("custom");
    setInput((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div
      data-testid="plan-savings-calculator"
      className="mt-12 sm:mt-16 rounded-2xl border border-slate-200 bg-slate-50/60 p-5 sm:p-8"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-slate-200">
        <div className="space-y-1.5 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">
            Monthly Load &amp; Savings Calculator
          </p>
          <h3 className="text-2xl font-bold tracking-tight text-slate-950">
            Find your right garment pass in 10 seconds.
          </h3>
          <p className="text-sm text-slate-600">
            Count your typical weekly wash &amp; steam-iron items to see your
            exact monthly count and savings versus typical ₹
            {TYPICAL_MARKET_PER_GARMENT_INR}/piece local wash &amp; press rates.
          </p>
        </div>

        <div
          role="group"
          aria-label="Household preset"
          className="flex flex-wrap sm:flex-nowrap items-center gap-1.5 rounded-xl bg-slate-200/70 p-1 shrink-0"
        >
          {HOUSEHOLD_PRESETS.map((preset) => {
            const isActive = activePreset === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => handlePresetClick(preset.id, preset.input)}
                className={`min-h-[44px] flex-1 sm:flex-initial rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition touch-manipulation cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                  isActive
                    ? "bg-white text-slate-950 shadow-sm"
                    : "text-slate-600 hover:text-slate-950"
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 divide-y divide-slate-200">
          <StepperRow
            id="calc-shirts"
            label="Shirts, T-Shirts &amp; Kurtis / week"
            helper="1 garment each"
            value={input.weeklyShirtsAndTops}
            max={25}
            onChange={(val) => updateField("weeklyShirtsAndTops", val)}
          />
          <StepperRow
            id="calc-trousers"
            label="Trousers, Jeans &amp; Lowers / week"
            helper="1 garment each"
            value={input.weeklyTrousersAndJeans}
            max={20}
            onChange={(val) => updateField("weeklyTrousersAndJeans", val)}
          />
          <StepperRow
            id="calc-homewear"
            label="Everyday Tops &amp; Homewear / week"
            helper="1 garment each"
            value={input.weeklyKurtasAndHomewear}
            max={20}
            onChange={(val) => updateField("weeklyKurtasAndHomewear", val)}
          />
          <StepperRow
            id="calc-bedsheets"
            label="Double Bedsheets / month"
            helper="Counts as 2 garments per sheet"
            value={input.monthlyDoubleBedsheets}
            max={12}
            onChange={(val) => updateField("monthlyDoubleBedsheets", val)}
          />
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-500 tabular-nums">
              <span>Estimated load</span>
              <span aria-hidden="true">·</span>
              <span data-testid="calculator-monthly-count" className="font-semibold text-slate-900">
                {recommendation.estimatedMonthlyGarments} garments / mo
              </span>
            </div>
            <h4
              data-testid="calculator-recommended-plan"
              className="text-xl font-bold tracking-tight text-slate-950"
            >
              {recommendation.planName} · {recommendation.priceLabel}
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              {recommendation.fitNote}
            </p>
          </div>

          <dl className="grid grid-cols-2 gap-4 py-4 border-y border-slate-200/80 tabular-nums">
            <div>
              <dt className="text-xs text-slate-500">Effective rate</dt>
              <dd className="mt-0.5 text-lg font-bold text-slate-950">
                ₹{recommendation.effectivePerGarmentInr.toFixed(0)} / cloth
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">Estimated savings</dt>
              <dd
                data-testid="calculator-monthly-savings"
                className="mt-0.5 text-lg font-bold text-blue-700"
              >
                ₹{recommendation.estimatedMonthlySavingsInr.toLocaleString("en-IN")} / mo
              </dd>
            </div>
          </dl>

          <div className="space-y-2.5">
            <button
              type="button"
              data-testid="calculator-select-plan-btn"
              onClick={() =>
                onSelectPlan({
                  planName: recommendation.planName,
                  priceLabel: recommendation.priceLabel,
                  garmentCount: recommendation.garmentCount,
                })
              }
              className="w-full min-h-[48px] rounded-xl bg-blue-700 px-4 py-3 text-sm font-semibold text-white whitespace-nowrap transition hover:bg-blue-800 active:scale-[0.98] touch-manipulation cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              Select {recommendation.planName} →
            </button>

            {recommendation.planId !== "trial-10" && (
              <button
                type="button"
                onClick={() =>
                  onSelectPlan({
                    planName: "10-Cloth Trial",
                    priceLabel: "₹399",
                    garmentCount: "10 garments",
                  })
                }
                className="w-full min-h-[44px] rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 whitespace-nowrap transition hover:bg-slate-50 active:scale-[0.98] touch-manipulation cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                Prefer testing first? Book 10-Cloth Trial · ₹399
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
