import { SITE_CONTACT, SITE_IMAGES } from '../data/siteContent';

interface BrandMarkProps {
  size?: 'header' | 'footer';
}

export function BrandMark({ size = 'header' }: BrandMarkProps) {
  const boxClass = size === 'header' ? 'h-9 w-9 rounded-[9px]' : 'h-10 w-10 rounded-[10px]';
  const textClass =
    size === 'header'
      ? 'font-display text-[23px] sm:text-[25px] font-semibold tracking-[-0.015em] leading-none text-[#071422]'
      : 'font-display text-[24px] font-semibold tracking-[-0.015em] leading-none text-[#071422]';

  return (
    <span className="inline-flex items-center gap-3 whitespace-nowrap shrink-0">
      <span
        className={`relative inline-block overflow-hidden shrink-0 ${boxClass}`}
        aria-hidden="true"
      >
        <img
          src={SITE_IMAGES.logo}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover scale-[3.65] translate-y-[5.5%]"
        />
      </span>
      <span className={textClass}>{SITE_CONTACT.brandName}</span>
    </span>
  );
}
