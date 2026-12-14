"use client";

import { BrandSignature } from "@/components/ui/BrandSignature";

type Props = {
  variant?: "light-bg" | "dark-bg";
  size?: "sm" | "md";
  animated?: boolean;
  trigger?: "mount" | "scroll";
  replayOnHover?: boolean;
};

export function BrandLogo({
  variant = "light-bg",
  size = "md",
  animated = true,
  trigger = "mount",
  replayOnHover = false,
}: Props) {
  const isDark = variant === "dark-bg";
  const textColor = isDark ? "text-text-on-dark" : "text-text-primary";
  const subColor = isDark ? "text-text-on-dark/72" : "text-text-muted";
  const lineColor = isDark ? "bg-text-on-dark/35" : "bg-bg-dark/25";
  const sigHeight =
    size === "sm"
      ? "h-[28px] w-auto"
      : "h-[32px] w-auto sm:h-[36px] md:h-[40px]";

  return (
    <span className="inline-flex flex-col items-center select-none leading-none">
      <span className="sr-only">Dailyn</span>
      <BrandSignature
        animated={animated}
        trigger={trigger}
        replayOnHover={replayOnHover}
        className={`${sigHeight} ${textColor}`}
        label="Dailyn"
      />
      <span className="mt-0.5 flex w-full items-center gap-1.5">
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
