import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { SITE_IMAGES } from '../data/siteContent';

interface HeroSectionProps {
  onBookTrial: () => void;
}

const PROOF_POINTS = [
  {
    index: '01',
    title: 'Per-piece plans',
    description: 'Choose the number of garments that works for your household.',
  },
  {
    index: '02',
    title: 'Counted at pickup',
    description: 'Your garment count is confirmed before processing.',
  },
  {
    index: '03',
    title: 'Doorstep service',
    description: 'Schedule a pickup without making a trip to the laundry.',
  },
] as const;

const REVEAL_EASE = [0.16, 1, 0.3, 1] as const;

export function HeroSection({ onBookTrial }: HeroSectionProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#061220] text-white border-b border-[#142538] flex flex-col justify-between lg:min-h-[calc(100vh-108px)] lg:max-h-[840px]"
    >
      {/* Desktop Full-Bleed Architectural Atelier Photograph */}
      {!heroImgFailed && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden lg:block"
        >
          <img
            src={SITE_IMAGES.heroAtelier}
            alt=""
            referrerPolicy="no-referrer"
            onError={() => setHeroImgFailed(true)}
            className="h-full w-full object-cover object-right"
          />
          {/* Measured Multi-Stop Scrim: preserves luminous sunlit shirts on right, guarantees high-contrast reading on left */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#05101C] via-[#061220]/84 via-[46%] to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#05101C]/88 via-transparent via-[28%] to-[#05101C]/35" />
        </div>
      )}

      {/* Subtle Ambient Depth when photo is hidden on mobile or fallback */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 lg:hidden bg-[radial-gradient(ellipse_at_top_right,_rgba(14,133,153,0.18),_transparent_58%)]"
      />

      {/* Primary Hero Content Canvas */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pt-10 pb-8 sm:px-6 lg:flex-1 lg:flex lg:items-center lg:py-10">
        <div className="max-w-[590px]">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: REVEAL_EASE }}
            className="inline-flex items-center gap-3 text-[13px] font-medium tracking-[0.04em] text-[#8CE0F3]"
          >
            <span aria-hidden="true" className="h-px w-7 bg-[#8CE0F3]/65" />
            <span>Monthly laundry, made simple · Faridabad</span>
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06, ease: REVEAL_EASE }}
            className="mt-5 font-display text-[clamp(2.55rem,4.45vw,4.15rem)] font-medium leading-[1.03] tracking-[-0.02em] text-white"
          >
            Your laundry.
            <br />
            <span className="italic font-normal text-[#8CE0F3]">Counted by the piece.</span>
            <br />
            Planned by the month.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: REVEAL_EASE }}
            className="mt-5 max-w-[495px] text-[15px] leading-[1.7] text-white/80 sm:text-[16.5px]"
          >
            Choose a monthly garment plan that suits your routine. We pick up from your doorstep, count each item with you, and return your clothes washed and steam-ironed.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.22, ease: REVEAL_EASE }}
            className="mt-7 flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#plans"
              className="group inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-md bg-white px-6 py-3 text-sm font-semibold text-[#071422] whitespace-nowrap shrink-0 hover:bg-[#E8F3FC] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>View Monthly Plans</span>
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 text-[#0A5EB0] transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </a>

            <button
              type="button"
              onClick={onBookTrial}
              className="inline-flex min-h-[48px] items-center justify-center rounded-md border border-white/30 bg-white/[0.06] px-6 py-3 text-sm font-medium text-white backdrop-blur-sm whitespace-nowrap shrink-0 hover:bg-white/[0.14] hover:border-white/55 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Book a Trial
            </button>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.55, delay: 0.3, ease: REVEAL_EASE }}
            className="mt-7 pt-5 border-t border-white/15 text-[13.5px] leading-relaxed text-white/70"
          >
            No weighing your laundry. No guessing the bill. Just a clear monthly garment allowance.
          </motion.p>
        </div>

        {/* Mobile & Tablet Sunlit Garment Care Showcase Frame */}
        {!heroImgFailed && (
          <div className="mt-8 lg:hidden overflow-hidden rounded-xl border border-white/15 bg-[#0A1A2B]">
            <img
              src={SITE_IMAGES.heroAtelier}
              alt="Freshly washed and steam-ironed white and pale blue cotton dress shirts hanging neatly beside a tailored navy blazer and folded linen stacks"
              referrerPolicy="no-referrer"
              onError={() => setHeroImgFailed(true)}
              className="aspect-[16/10] w-full object-cover object-right scale-[1.52] origin-right"
            />
          </div>
        )}
      </div>

      {/* Integrated Full-Width Architectural Proof Ledger */}
      <div className="relative z-10 border-t border-white/15 bg-[#05101C]/78 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-4 py-5 sm:px-6 lg:py-6">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-white/15">
            {PROOF_POINTS.map((point, index) => (
              <div
                key={point.title}
                className={`space-y-1 ${
                  index === 0 ? 'sm:pr-8' : index === 1 ? 'sm:px-8' : 'sm:pl-8'
                }`}
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-display text-lg font-semibold text-[#8CE0F3] tabular-nums leading-none">
                    {point.index}
                  </span>
                  <h2 className="text-[14.5px] font-semibold tracking-[0.01em] text-white">
                    {point.title}
                  </h2>
                </div>
                <p className="text-[13.5px] leading-relaxed text-white/75 sm:pl-7">
                  {point.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
