import MediaFrame from "./MediaFrame";
import heroPressedStackImg from "../assets/images/crisp_hero_pressed_stack_1797182838720.jpg";

interface HeroSectionProps {
  onStartTrial: () => void;
  onSeePlans: () => void;
}

export default function HeroSection({
  onStartTrial,
  onSeePlans,
}: HeroSectionProps) {
  return (
    <section className="bg-white pt-8 pb-14 sm:pt-14 sm:pb-24 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-5 sm:space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">
              Signature Laundry · Faridabad
            </p>

            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-950 leading-[1.08] max-w-[18ch] text-balance">
              Fresh, Crisp Clothes. Back in 48 Hours.
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-[58ch]">
              Predictable garment-count laundry and steam pressing with free
              doorstep pickup across Faridabad—paired with transparent counting
              and instant WhatsApp updates.
            </p>

            <div className="grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onStartTrial}
                className="inline-flex w-full sm:w-auto min-h-[50px] items-center justify-center rounded-xl bg-blue-700 px-6 py-3.5 text-sm font-semibold text-white whitespace-nowrap shadow-sm transition hover:bg-blue-800 active:scale-[0.98] touch-manipulation focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 cursor-pointer"
              >
                Book 10-Cloth Trial · ₹399
              </button>

              <button
                type="button"
                onClick={onSeePlans}
                className="inline-flex w-full sm:w-auto min-h-[50px] items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-3.5 text-sm font-semibold text-slate-800 whitespace-nowrap transition hover:bg-slate-50 active:scale-[0.98] touch-manipulation focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 cursor-pointer"
              >
                60-Cloth Monthly Pass · ₹2,999
              </button>
            </div>

            <div className="pt-1 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-slate-500 tabular-nums">
              <span>48-hour turnaround</span>
              <span aria-hidden="true">·</span>
              <span>Garment-count clarity</span>
              <span aria-hidden="true">·</span>
              <span>WhatsApp booking &amp; updates</span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <MediaFrame
              src={heroPressedStackImg}
              alt="Neatly steam-pressed folded garments prepared by Signature Laundry in Faridabad"
              aspectClass="aspect-[4/3]"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
