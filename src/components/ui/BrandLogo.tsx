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
      ? "text-[21px] tracking-[0.14em]"
      : "text-[24px] sm:text-[27px] tracking-[0.16em]";

  return (
    <span className="inline-flex flex-col items-center select-none leading-none">
      <span className={`font-serif uppercase leading-[0.9] ${titleSize} ${textColor}`}>
        Dailyn
      </span>
      <span className="mt-1 flex w-full items-center gap-1.5">
        <span className={`h-px flex-1 ${lineColor}`} aria-hidden="true" />
        <span
          className={`text-[7.5px] font-medium uppercase tracking-[0.28em] ${subColor}`}
        >
          Boutique
        </span>
        <span className={`h-px flex-1 ${lineColor}`} aria-hidden="true" />
      </span>
    </span>
  );
}
