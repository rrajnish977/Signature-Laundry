import { HOW_IT_WORKS_STEPS, SITE_IMAGES } from '../data/siteContent';
import { MediaFrame } from './MediaFrame';

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="bg-[#FCFDFF] py-20 sm:py-28 border-b border-[#D8E2EC]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-stretch">
          {/* Left Column: Editorial Intro + Steam Ironing Photo */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-7">
            <div>
              <p className="inline-flex items-center gap-2.5 text-[13px] font-medium tracking-[0.03em] text-[#0B7C90]">
                <span aria-hidden="true" className="h-px w-5 bg-[#0B7C90]/60" />
                <span>How the service works</span>
              </p>
              <h2 className="mt-3 font-display text-[clamp(2.3rem,3.8vw,3.2rem)] font-medium tracking-[-0.02em] text-[#071422] leading-[1.06]">
                Four simple steps. Laundry taken care of.
              </h2>
              <p className="mt-4 text-[15.5px] leading-[1.7] text-[#3A4D61]">
                Every pickup follows a straightforward count-and-confirm process so you always know what has been collected and when it will return.
              </p>
            </div>

            <div className="flex-1 flex flex-col">
              <MediaFrame
                src={SITE_IMAGES.steamIroning}
                alt="Garment care specialist steam-ironing a pale cotton button-down shirt on a pressing board"
                fallbackTitle="Wash and steam-iron finish"
                className="w-full flex-1 rounded-xl border border-[#D8E2EC] aspect-[4/3]"
                imgClassName="h-full w-full object-cover"
              />
              <p className="mt-3 text-xs text-[#5F7286]">
                Expected delivery time is confirmed for each booking when your pickup slot is scheduled.
              </p>
            </div>
          </div>

          {/* Right Column: Oversized Editorial Numerals + Steps */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <ol className="divide-y divide-[#D8E2EC] border-t border-b border-[#D8E2EC]">
              {HOW_IT_WORKS_STEPS.map((step) => (
                <li
                  key={step.number}
                  className="py-7 sm:py-8 grid grid-cols-1 gap-2 sm:grid-cols-12 sm:gap-6 items-baseline"
                >
                  <span className="sm:col-span-2 font-display text-3xl sm:text-[34px] font-medium text-[#0A5EB0] tabular-nums leading-none">
                    {step.number}
                  </span>
                  <div className="sm:col-span-10">
                    <h3 className="text-[17px] font-semibold text-[#071422]">{step.title}</h3>
                    <p className="mt-1.5 text-sm sm:text-[15px] leading-relaxed text-[#3A4D61]">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
