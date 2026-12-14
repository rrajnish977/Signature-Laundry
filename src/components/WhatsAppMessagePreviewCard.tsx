export default function WhatsAppMessagePreviewCard() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm">
      <div className="flex items-center justify-between border-b border-slate-100 pb-3.5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-blue-700">
            WhatsApp Updates
          </p>
          <p className="text-sm font-bold text-slate-950">
            Signature Laundry · Faridabad
          </p>
        </div>
        <span className="text-xs font-semibold text-slate-600 tabular-nums">
          48h SLA
        </span>
      </div>

      <div className="mt-4 space-y-3 text-sm">
        <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-4 text-slate-700 leading-relaxed space-y-2.5">
          <p className="font-semibold text-slate-900">
            Pickup &amp; Garment Count Confirmed
          </p>
          <p className="tabular-nums text-xs sm:text-sm">
            <strong>Plan / Offer:</strong> 60-Cloth Monthly Pass (₹2,999)
            <br />
            <strong>Logged Count:</strong> 18 garments (Wash &amp; Steam Iron)
            <br />
            <strong>Area:</strong> Sector 86, Greater Faridabad
            <br />
            <strong>Scheduled Return:</strong> Within 48 hours
          </p>
          <p className="text-xs text-slate-500">
            Questions or slot changes? Reply directly on WhatsApp.
          </p>
        </div>

        <div className="rounded-xl bg-blue-50/70 border border-blue-100 px-4 py-3 text-xs sm:text-sm text-slate-800">
          <span className="font-semibold text-blue-900">
            Delivery Heads-Up:{" "}
          </span>
          Your steam-pressed garments are ready and scheduled for doorstep
          delivery within our 48-hour window.
        </div>
      </div>
    </div>
  );
}
