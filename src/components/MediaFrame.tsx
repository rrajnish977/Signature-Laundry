import { useState } from "react";

interface MediaFrameProps {
  src: string;
  alt: string;
  aspectClass?: string;
  priority?: boolean;
  className?: string;
  fallbackTitle?: string;
}

export default function MediaFrame({
  src,
  alt,
  aspectClass = "aspect-[4/3]",
  priority = false,
  className = "",
  fallbackTitle = "Signature Laundry · Faridabad",
}: MediaFrameProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 p-8 text-center ${aspectClass} ${className}`}
      >
        <p className="text-base font-bold text-slate-900">{fallbackTitle}</p>
        <p className="mt-1.5 max-w-xs text-xs text-slate-500">{alt}</p>
      </div>
    );
  }

  return (
    <div
      className={`group overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-100 shadow-sm ${aspectClass} ${className}`}
    >
      <img
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        fetchPriority={priority ? "high" : undefined}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
      />
    </div>
  );
}
