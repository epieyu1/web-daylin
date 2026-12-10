"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/motion/gsap";

type Props = {
  children: React.ReactNode;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  delay?: number;
};

/**
 * Masked line-reveal heading synchronized with GSAP ScrollTrigger (`once: true`).
 * Keeps a single accessible text node inside the semantic heading tag and renders
 * statically under `prefers-reduced-motion: reduce`.
 */
export function SplitReveal({
  children,
  as: Tag = "h2",
  className = "",
  delay = 0,
}: Props) {
  const rootRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const inner = innerRef.current;
    if (!root || !inner) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(inner, { yPercent: 0 });
      return;
    }

    const tween = gsap.fromTo(
      inner,
      { yPercent: 105 },
      {
        yPercent: 0,
        duration: 0.9,
        delay,
        ease: "expo.out",
        scrollTrigger: {
          trigger: root,
          start: "top 88%",
          once: true,
        },
      }
    );

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [delay]);

  return (
    <Tag ref={rootRef as never} className={className}>
      <span className="split-line-mask">
        <span ref={innerRef} className="block will-change-transform">
          {children}
        </span>
      </span>
    </Tag>
  );
}
