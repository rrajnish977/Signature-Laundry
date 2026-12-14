export default function FooterAndModals() {
  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-white/10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-14 pb-24 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="space-y-3">
            <p className="text-lg font-bold text-white tracking-tight">
              Signature Laundry
            </p>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Garment-count laundry subscriptions, steam pressing, and specialty
              care with 48-hour doorstep pickup and delivery in Faridabad.
            </p>
            <p className="text-xs text-slate-500">
              Tigaon Road, Sector 82/86 (Neharpar), Faridabad, Haryana 121002
            </p>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
              Navigation
            </p>
            <ul className="space-y-1 sm:space-y-2 text-sm">
              <li>
                <a
                  href="#plans"
                  className="inline-flex min-h-[44px] sm:min-h-0 items-center hover:text-white transition"
                >
                  Monthly Plans (₹2,999 Pass)
                </a>
              </li>
              <li>
                <a
                  href="#areas"
                  className="inline-flex min-h-[44px] sm:min-h-0 items-center hover:text-white transition"
                >
                  Faridabad Service Areas
                </a>
              </li>
              <li>
                <a
                  href="#booking"
                  className="inline-flex min-h-[44px] sm:min-h-0 items-center hover:text-white transition"
                >
                  Book ₹399 Trial / Pickup
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  className="inline-flex min-h-[44px] sm:min-h-0 items-center hover:text-white transition"
                >
                  Garment Count &amp; 48h FAQs
                </a>
              </li>
              <li>
                <a
                  href="#schema-inspector"
                  className="inline-flex min-h-[44px] sm:min-h-0 items-center hover:text-white transition"
                >
                  Schema &amp; JSON-LD Inspector
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
              Contact &amp; Hours
            </p>
            <ul className="space-y-1 sm:space-y-2 text-sm tabular-nums">
              <li>
                <a
                  href="tel:+917982728745"
                  className="inline-flex min-h-[44px] sm:min-h-0 items-center hover:text-white transition"
                >
                  +91 7982728745
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/917982728745"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] sm:min-h-0 items-center text-blue-400 hover:text-blue-300 transition"
                >
                  Chat on WhatsApp
                </a>
              </li>
              <li className="py-1 text-slate-400">Mon – Sun: 9:00 AM – 8:30 PM</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 sm:mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} Signature Laundry Faridabad. All rights
            reserved.
          </p>
          <p>48-Hour Turnaround · Doorstep Garment Count</p>
        </div>
      </div>
    </footer>
  );
}
