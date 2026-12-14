interface CountRule {
  title: string;
  detail: string;
}

const COUNT_RULES: CountRule[] = [
  {
    title: "Counted Piece-by-Piece at Pickup",
    detail:
      "Shirts, trousers, kurtas, tops, and everyday wear are counted clearly at your doorstep so you know your exact garment count from the start.",
  },
  {
    title: "Transparent Rules for Bulky Items",
    detail:
      "Heavy or oversized items—such as double bedsheets, quilts, winter blankets, or blazers—follow clear item-count or specialty-care rules rather than surprise weight billing.",
  },
  {
    title: "Dedicated 48-Hour Care Cycle",
    detail:
      "Every load gets proper washing, stain and collar attention, drying, and steam pressing within 48 hours across our Faridabad pickup routes.",
  },
];

export default function GarmentCountSection() {
  return (
    <div className="space-y-6">
      <div className="space-y-2.5">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">
          Garment-Count Transparency
        </p>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
          Built around exact garment counts, not guesswork.
        </h2>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-[60ch]">
          Instead of arguing over scale readings or rushing clothes out in a few
          hours, Signature Laundry pairs clear piece counts with a reliable
          48-hour turnaround in Faridabad.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {COUNT_RULES.map((rule) => (
          <div
            key={rule.title}
            className="rounded-2xl border border-slate-200/90 bg-white p-5"
          >
            <h3 className="text-sm font-bold text-slate-950">{rule.title}</h3>
            <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
              {rule.detail}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
