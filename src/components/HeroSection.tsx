import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Truck,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { SITE_CONTACT, SITE_IMAGES } from '../data/siteContent';

interface HeroSectionProps {
  onBookPickup: () => void;
  onBookTrial: () => void;
}

const TRUST_STRIP_ITEMS = [
  {
    title: 'Per-Piece Plans',
    subtitle: '30, 60 or 100 clothes · no weighing',
    hoverCue: 'Compare 30, 60 & 100 passes',
    href: '#plans',
    icon: CheckCircle2,
    iconHoverClass: 'group-hover:scale-110 group-hover:-rotate-6',
  },
  {
    title: 'Counted at Doorstep',
    subtitle: 'Confirmed with you before wash',
    hoverCue: 'Check what counts as 1 garment',
    href: '#garment-count',
    icon: ShieldCheck,
    iconHoverClass: 'group-hover:scale-110 group-hover:rotate-3',
  },
  {
    title: '48-Hour Delivery',
    subtitle: 'Washed & crisp steam-ironed',
    hoverCue: 'Book pickup on WhatsApp now',
    action: 'book' as const,
    icon: Clock,
    iconHoverClass: 'group-hover:scale-110 group-hover:rotate-12',
  },
  {
    title: 'Separate-Drum Wash',
    subtitle: 'Hygienic care, never mixed',
    hoverCue: 'See our 4-step wash process',
    href: '#how-it-works',
    icon: Sparkles,
    iconHoverClass: 'group-hover:scale-110 group-hover:rotate-12',
  },
] as const;

const REVEAL_EASE = [0.16, 1, 0.3, 1] as const;

export function HeroSection({ onBookPickup, onBookTrial }: HeroSectionProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="top"
      className="relative overflow-x-clip bg-[#FCFDFF] text-[#071422] border-b border-[#D8E2EC]"
    >
      {/* Subtle Architectural Dot Canvas inspired by signaturelaundry.in */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            'radial-gradient(rgba(10, 94, 176, 0.085) 1px, transparent 1px)',
          backgroundSize: '26px 26px',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(14,133,153,0.08),_transparent_58%)]"
      />

      {/* Primary 2-Column Split Hero */}
      <div className="relative z-10 mx-auto max-w-6xl px-4 pt-10 pb-12 sm:px-6 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-center">
          {/* Left Column: Crisp Editorial Proposition + Instant Booking CTAs */}
          <div className="lg:col-span-6 max-w-xl">
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: REVEAL_EASE }}
              className="inline-flex items-center gap-2.5 text-[13px] font-semibold tracking-[0.03em] text-[#0B7C90]"
            >
              <span aria-hidden="true" className="h-px w-6 bg-[#0B7C90]/70" />
              <span>Per-piece monthly laundry · Faridabad</span>
            </motion.p>

            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05, ease: REVEAL_EASE }}
              className="mt-4 font-display text-[clamp(2.75rem,4.7vw,4.55rem)] font-semibold leading-[1.03] tracking-[-0.025em] text-[#071422]"
            >
              <span className="block">Your Time Matters.</span>
              <span className="mt-1 inline-flex flex-wrap items-baseline gap-x-2">
                <span className="hero-heading-pulse">We Clean</span>
                <span className="relative inline-block">
                  <span className="hero-heading-pulse italic pr-1">Fast.</span>
                  <span
                    aria-hidden="true"
                    className="hero-accent-pulse pointer-events-none absolute -bottom-1 left-0 right-1 h-[3px] rounded-full bg-gradient-to-r from-[#0A5EB0] via-[#0B7C90] to-transparent"
                  />
                </span>
              </span>
            </motion.h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12, ease: REVEAL_EASE }}
              className="mt-5 max-w-[495px] text-[15.5px] sm:text-[16.5px] leading-[1.7] text-[#3A4D61]"
            >
              48-hour doorstep laundry plans in Faridabad starting at ₹1,599/month. Counted by the piece, washed separately, and delivered steam-ironed.
            </motion.p>

            {/* Primary Dual Action Row with subtle conversion pulse & light sheen */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18, ease: REVEAL_EASE }}
              className="mt-7 flex flex-wrap items-center gap-3"
            >
              <button
                type="button"
                onClick={onBookPickup}
                className="hero-cta-pulse group inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-lg bg-[#0A5EB0] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 hover:bg-[#084B8E] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.985] transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A5EB0]"
              >
                <span className="relative z-10">Book Free Pickup</span>
                <ArrowRight
                  aria-hidden="true"
                  className="relative z-10 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                />
              </button>

              <a
                href={SITE_CONTACT.phoneHref}
                aria-label={`Call Signature Laundry Faridabad at ${SITE_CONTACT.phoneDisplay}`}
                className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-[#C6D5E3] bg-white px-5 py-3 text-sm font-semibold text-[#071422] whitespace-nowrap shrink-0 hover:border-[#0A5EB0] hover:text-[#0A5EB0] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.985] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A5EB0]"
              >
                <Phone
                  aria-hidden="true"
                  className="h-4 w-4 text-[#0A5EB0] transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-6"
                />
                <span>Call Now</span>
              </a>
            </motion.div>

            {/* Quick Inline Trial & Plans Links */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.24, ease: REVEAL_EASE }}
              className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[13px] text-[#5F7286]"
            >
              <button
                type="button"
                onClick={onBookTrial}
                className="group inline-flex items-center gap-1 font-semibold text-[#0A5EB0] underline underline-offset-4 hover:text-[#084B8E] transition-colors cursor-pointer"
              >
                <span>Try 10 clothes for ₹399</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </button>
              <span aria-hidden="true">·</span>
              <a
                href="#plans"
                className="font-medium text-[#3A4D61] hover:text-[#0A5EB0] transition-colors"
              >
                View monthly plans
              </a>
            </motion.div>

            {/* Clean Unboxed Inline Proof Row with WhatsApp Conversion Pulse & Micro-Interactions */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.28, ease: REVEAL_EASE }}
              className="mt-7 pt-5 border-t border-[#DCE5EE] flex flex-wrap items-center gap-x-4 gap-y-2.5 text-[12.5px] sm:text-[13px] font-medium text-[#3A4D61]"
            >
              <button
                type="button"
                onClick={onBookPickup}
                className="group inline-flex items-center gap-1.5 whitespace-nowrap hover:text-[#0A5EB0] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A5EB0] rounded"
              >
                <Clock
                  aria-hidden="true"
                  className="h-3.5 w-3.5 text-[#0A5EB0] transition-transform duration-200 group-hover:rotate-12 group-hover:scale-110"
                />
                <span>48-hour delivery</span>
              </button>
              <button
                type="button"
                onClick={onBookPickup}
                className="group inline-flex items-center gap-1.5 whitespace-nowrap hover:text-[#0B7C90] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A5EB0] rounded"
              >
                <Truck
                  aria-hidden="true"
                  className="h-3.5 w-3.5 text-[#0B7C90] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:scale-105"
                />
                <span>Free doorstep pickup</span>
              </button>
              <button
                type="button"
                onClick={onBookPickup}
                data-testid="hero-whatsapp-trigger"
                className="group inline-flex items-center gap-1.5 whitespace-nowrap text-[#071422] font-semibold hover:text-[#15803D] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A5EB0] rounded"
              >
                <span className="hero-whatsapp-pulse inline-flex h-5 w-5 shrink-0 items-center justify-center rounded bg-[#E9F7EF] text-[#15803D] transition-all duration-200 group-hover:bg-[#15803D] group-hover:text-white group-hover:scale-105">
                  <MessageCircle
                    aria-hidden="true"
                    className="h-3 w-3 transition-transform duration-200 group-hover:scale-110"
                  />
                </span>
                <span>Instant WhatsApp booking</span>
                <ArrowRight
                  aria-hidden="true"
                  className="h-3.5 w-3.5 text-[#15803D] opacity-70 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0.5"
                />
              </button>
            </motion.div>
          </div>

          {/* Right Column: Framed Garment Care Showcase + Interactive Floating Trust Callout Badges */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: REVEAL_EASE }}
            className="lg:col-span-6 relative"
          >
            <div className="group relative overflow-hidden rounded-2xl border border-[#D8E2EC] bg-[#EEF3F8] shadow-[0_22px_50px_-24px_rgba(7,20,34,0.22)]">
              {!heroImgFailed ? (
                <img
                  src={SITE_IMAGES.heroFolded}
                  alt="Crisply folded, wrinkle-free stack of freshly washed and steam-ironed white, sky-blue, navy and beige garments on a bright marble counter"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="aspect-[16/11] w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                />
              ) : (
                <div className="aspect-[16/11] w-full flex flex-col items-center justify-center bg-gradient-to-br from-[#072B56] to-[#0B7C90] p-8 text-center text-white">
                  <p className="font-display text-3xl font-medium">Signature Laundry</p>
                  <p className="mt-2 text-sm text-white/80">
                    Freshly washed &amp; steam-ironed across Faridabad
                  </p>
                </div>
              )}
            </div>

            {/* Top-Right Floating Trust Badge (48 Hours) with Hover Conversion Swap */}
            <button
              type="button"
              onClick={onBookPickup}
              data-testid="hero-floating-badge-delivery"
              aria-label="48 Hours crisp delivery — Book a free pickup on WhatsApp"
              className="hero-badge-pulse group absolute top-3 right-3 sm:-top-4 sm:-right-3 lg:-top-5 lg:-right-4 z-10 flex items-center gap-3 rounded-xl border border-[#DCE5EE] bg-white/98 px-3.5 py-2.5 sm:px-4 sm:py-3 text-left hover:-translate-y-1 hover:border-[#0A5EB0]/50 hover:shadow-[0_18px_36px_-12px_rgba(10,94,176,0.28)] active:translate-y-0 active:scale-[0.985] transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A5EB0]"
            >
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EBF4FC] text-[#0A5EB0] transition-all duration-200 group-hover:bg-[#0A5EB0] group-hover:text-white group-hover:scale-105">
                <Clock
                  className="h-4 w-4 transition-transform duration-200 group-hover:rotate-12"
                  aria-hidden="true"
                />
              </span>
              <div className="leading-tight min-w-[110px]">
                <p className="text-[13px] font-bold text-[#071422] tabular-nums whitespace-nowrap group-hover:text-[#0A5EB0] transition-colors">
                  48 Hours
                </p>
                <div className="relative mt-0.5 h-[15px] overflow-hidden">
                  <p className="text-[11.5px] text-[#5F7286] whitespace-nowrap transition-transform duration-200 ease-out group-hover:-translate-y-full group-focus-visible:-translate-y-full">
                    Crisp delivery
                  </p>
                  <p className="text-[11.5px] font-semibold text-[#0A5EB0] whitespace-nowrap transition-transform duration-200 ease-out group-hover:-translate-y-full group-focus-visible:-translate-y-full">
                    Book via WhatsApp →
                  </p>
                </div>
              </div>
            </button>

            {/* Bottom-Left Floating Trust Badge (Free Pickup) with Icon Halo Pulse & Hover Swap */}
            <button
              type="button"
              onClick={onBookPickup}
              data-testid="hero-floating-badge-pickup"
              aria-label="Free Pickup counted at your door — Schedule pickup now on WhatsApp"
              className="hero-badge-pulse-delayed group absolute bottom-3 left-3 sm:-bottom-4 sm:-left-3 lg:-bottom-5 lg:-left-4 z-10 flex items-center gap-3 rounded-xl border border-[#DCE5EE] bg-white/98 px-3.5 py-2.5 sm:px-4 sm:py-3 text-left hover:-translate-y-1 hover:border-[#0B7C90]/55 hover:shadow-[0_18px_36px_-12px_rgba(11,124,144,0.26)] active:translate-y-0 active:scale-[0.985] transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A5EB0]"
            >
              <span className="hero-icon-pulse inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#E6F6F9] text-[#0B7C90] transition-all duration-200 group-hover:bg-[#0B7C90] group-hover:text-white group-hover:scale-105">
                <Truck
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
              <div className="leading-tight min-w-[126px]">
                <p className="text-[13px] font-bold text-[#071422] whitespace-nowrap group-hover:text-[#0B7C90] transition-colors">
                  Free Pickup
                </p>
                <div className="relative mt-0.5 h-[15px] overflow-hidden">
                  <p className="text-[11.5px] text-[#5F7286] whitespace-nowrap transition-transform duration-200 ease-out group-hover:-translate-y-full group-focus-visible:-translate-y-full">
                    Counted at your door
                  </p>
                  <p className="text-[11.5px] font-semibold text-[#0B7C90] whitespace-nowrap transition-transform duration-200 ease-out group-hover:-translate-y-full group-focus-visible:-translate-y-full">
                    Schedule 2-hr slot →
                  </p>
                </div>
              </div>
            </button>
          </motion.div>
        </div>
      </div>

      {/* Full-Width 4-Item Trust Bar Directly Below Hero Split with Interactive Hover/Focus Micro-Interactions */}
      <div
        data-testid="hero-trust-strip"
        className="relative z-10 border-t border-[#DCE5EE] bg-[#F3F6FA]/90"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[#DCE5EE]">
            {TRUST_STRIP_ITEMS.map((item, idx) => {
              const Icon = item.icon;
              const spacingClass =
                idx === 0
                  ? 'lg:pl-0 lg:pr-5'
                  : idx === TRUST_STRIP_ITEMS.length - 1
                    ? 'lg:pl-5 lg:pr-0'
                    : 'lg:px-5';
              const innerContent = (
                <>
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#DCE5EE] bg-white text-[#0A5EB0] shadow-[0_1px_2px_rgba(7,20,34,0.04)] transition-all duration-200 group-hover:border-[#0A5EB0]/45 group-hover:bg-[#EBF4FC] group-hover:shadow-[0_6px_14px_-6px_rgba(10,94,176,0.35)] group-hover:-translate-y-0.5">
                    <Icon
                      aria-hidden="true"
                      className={`h-4 w-4 transition-transform duration-200 ${item.iconHoverClass}`}
                    />
                  </span>
                  <div className="min-w-0 flex-1 leading-tight">
                    <div className="flex items-center justify-between gap-1.5">
                      <p className="text-[13.5px] font-semibold text-[#071422] truncate transition-colors duration-150 group-hover:text-[#0A5EB0]">
                        {item.title}
                      </p>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-3.5 w-3.5 shrink-0 text-[#0A5EB0] opacity-0 -translate-x-1 translate-y-0.5 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:translate-y-0"
                      />
                    </div>
                    <div className="relative mt-0.5 h-[16px] overflow-hidden">
                      <p className="text-xs text-[#5F7286] truncate transition-transform duration-200 ease-out group-hover:-translate-y-full group-focus-visible:-translate-y-full">
                        {item.subtitle}
                      </p>
                      <p className="text-xs font-medium text-[#0A5EB0] truncate transition-transform duration-200 ease-out group-hover:-translate-y-full group-focus-visible:-translate-y-full">
                        {item.hoverCue}
                      </p>
                    </div>
                  </div>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#0A5EB0] to-[#0B7C90] transition-transform duration-300 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100"
                  />
                </>
              );

              const sharedClass = `group relative flex w-full items-center gap-3 py-4 sm:py-5 text-left transition-colors duration-200 hover:bg-white/80 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0A5EB0] ${spacingClass}`;

              if ('action' in item) {
                return (
                  <button
                    key={item.title}
                    type="button"
                    onClick={onBookPickup}
                    className={`${sharedClass} cursor-pointer`}
                  >
                    {innerContent}
                  </button>
                );
              }

              return (
                <a key={item.title} href={item.href} className={sharedClass}>
                  {innerContent}
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

