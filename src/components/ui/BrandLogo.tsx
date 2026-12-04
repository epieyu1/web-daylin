"use client";

type Props = {
  variant?: "light-bg" | "dark-bg";
  size?: "sm" | "md";
};

export function BrandLogo({ variant = "light-bg", size = "md" }: Props) {
  const isDark = variant === "dark-bg";
  const textColor = isDark ? "text-[#F4ECE4]" : "text-[#0F0F0F]";
  const subColor = isDark ? "text-[#F4ECE4]/68" : "text-[#6E6765]";
  const titleSize = size === "sm" ? "text-[20px]" : "text-[23px] sm:text-[26px]";

  return (
    <span className="inline-flex items-baseline gap-1.5 select-none">
      <span
        className={`font-display leading-none tracking-[-0.02em] ${titleSize} ${textColor}`}
      >
        Dailyn
      </span>
      <span className="inline-flex items-center gap-1">
        <span
          className="inline-block size-1.5 rounded-full bg-[#B01E1A]"
          aria-hidden="true"
        />
        <span
          className={`font-mono text-[9.5px] font-medium uppercase tracking-[0.18em] ${subColor}`}
        >
          Boutique
        </span>
      </span>
    </span>
  );
}
