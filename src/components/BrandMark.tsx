interface BrandMarkProps {
  size?: "sm" | "md";
}

export default function BrandMark({ size = "md" }: BrandMarkProps) {
  const sizeClass =
    size === "sm" ? "h-8 w-8 rounded-[8px]" : "h-9 w-9 rounded-[9px]";

  return (
    <span
      aria-hidden="true"
      className={`relative inline-block shrink-0 overflow-hidden bg-blue-900 shadow-xs ring-1 ring-slate-900/10 ${sizeClass}`}
    >
      <img
        src="/assets/aistudio/Gemini_Generated_Image_snx36esnx36esnx3_9e0e9660.png"
        alt=""
        className="pointer-events-none absolute -left-[140%] -top-[118.5%] h-[380%] w-[380%] max-w-none select-none"
      />
    </span>
  );
}
