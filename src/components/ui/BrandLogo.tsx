"use client";

type Props = {
  variant?: "light-bg" | "dark-bg";
  size?: "sm" | "md";
};

export function BrandLogo({ variant = "light-bg", size = "md" }: Props) {
  const isDark = variant === "dark-bg";
  const textColor = isDark ? "text-text-on-dark" : "text-text-primary";
  const subColor = isDark ? "text-text-on-dark/72" : "text-text-muted";
  const lineColor = isDark ? "bg-text-on-dark/35" : "bg-bg-dark/25";
  const titleSize =
    size === "sm"
      ? "text-[17px] tracking-[0.13em]"
      : "text-[19px] tracking-[0.14em] sm:text-[23px] md:text-[26px] md:tracking-[0.16em]";

  return (
    <span className="inline-flex flex-col items-center select-none leading-none">
      <span className={`font-serif uppercase leading-[0.9] ${titleSize} ${textColor}`}>
        Dailyn
      </span>
      <span className="mt-1 flex w-full items-center gap-1.5">
        <span className={`h-px flex-1 ${lineColor}`} aria-hidden="true" />
        <span
          className={`text-[6.5px] font-medium uppercase tracking-[0.24em] sm:text-[7.5px] sm:tracking-[0.28em] ${subColor}`}
        >
          Boutique
        </span>
        <span className={`h-px flex-1 ${lineColor}`} aria-hidden="true" />
      </span>
    </span>
  );
}
