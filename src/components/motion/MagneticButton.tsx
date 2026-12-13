"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/motion/gsap";

type Props = {
  children: React.ReactNode;
  className?: string;
  /** Desplazamiento máximo en píxeles (sutil, 4-6px). */
  strength?: number;
};

/**
 * Atracción magnética sutil en escritorio (@media hover: hover) usando gsap.quickTo.
 * Totalmente inactiva en táctil y en prefers-reduced-motion: reduce.
 */
export function MagneticButton({
  children,
  className = "",
  strength = 5,
}: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!canHover || reduced) return;

    const xTo = gsap.quickTo(el, "x", { duration: 0.35, ease: "expo.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.35, ease: "expo.out" });

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
      const relY = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
      xTo(relX * strength * 2);
      yTo(relY * strength * 2);
    };

    const onLeave = () => {
      xTo(0);
      yTo(0);
    };

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, [strength]);

  return (
    <div ref={wrapRef} className={`inline-block will-change-transform ${className}`}>
      {children}
    </div>
  );
}
