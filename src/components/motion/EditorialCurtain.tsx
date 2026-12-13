"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/motion/gsap";

type Props = {
  children: React.ReactNode;
  className?: string;
  /** Retraso sutil para grupos pequeños (máx. 4 elementos). */
  delay?: number;
  /** Activa paralaje vertical sutil ligado al scroll (solo escritorio). */
  parallax?: boolean;
};

/**
 * Velo editorial de tela (clip-path + asentamiento de escala GPU-only).
 * Inspirado en el estándar Anti-Slop de movimiento (Emil Kowalski + GSAP ScrollTrigger):
 * cero fadeInUp genérico, solo transform y clip-path, con fallback estático en reduced-motion.
 */
export function EditorialCurtain({
  children,
  className = "",
  delay = 0,
  parallax = false,
}: Props) {
  const frameRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const frame = frameRef.current;
    const inner = innerRef.current;
    if (!frame || !inner) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(frame, { clipPath: "inset(0% 0% 0% 0%)" });
      gsap.set(inner, { scale: 1, yPercent: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        frame,
        { clipPath: "inset(12% 0% 0% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 0.85,
          delay,
          ease: "expo.out",
          scrollTrigger: {
            trigger: frame,
            start: "top 88%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        inner,
        { scale: 1.07 },
        {
          scale: 1,
          duration: 1.05,
          delay,
          ease: "expo.out",
          scrollTrigger: {
            trigger: frame,
            start: "top 88%",
            once: true,
          },
        }
      );

      if (parallax && window.matchMedia("(hover: hover) and (min-width: 768px)").matches) {
        gsap.fromTo(
          inner,
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: "none",
            scrollTrigger: {
              trigger: frame,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.7,
            },
          }
        );
      }
    }, frame);

    return () => ctx.revert();
  }, [delay, parallax]);

  return (
    <div ref={frameRef} className={`overflow-hidden ${className}`}>
      <div
        ref={innerRef}
        className="relative h-full w-full will-change-transform"
      >
        {children}
      </div>
    </div>
  );
}
