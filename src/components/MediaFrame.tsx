import { useState } from 'react';

interface MediaFrameProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
  imgClassName?: string;
}

export function MediaFrame({
  src,
  alt,
  fallbackTitle,
  className = '',
  imgClassName = 'h-full w-full object-cover',
}: MediaFrameProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#E8F0F8] border border-[#D8E2EC] p-8 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <span className="font-display text-lg font-medium text-[#071422]">{fallbackTitle}</span>
        <span className="mt-1.5 text-xs text-[#3A4D61] max-w-xs">{alt}</span>
      </div>
    );
  }

  return (
    <div className={`group overflow-hidden bg-[#E8F0F8] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`${imgClassName} transition-transform duration-700 ease-out group-hover:scale-[1.02]`}
      />
    </div>
  );
}
