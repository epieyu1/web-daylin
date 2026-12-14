"use client";

import { useCallback, useEffect, useRef } from "react";
import { gsap } from "@/lib/motion/gsap";

export type BrandSignatureProps = {
  /** 'mount' anima al cargar; 'scroll' anima al entrar en viewport. */
  trigger?: "mount" | "scroll";
  /** Desactiva la animación y muestra el trazo completo al instante. */
  animated?: boolean;
  /** Permite re-dibujar la firma al pasar el cursor (hover). */
  replayOnHover?: boolean;
  /** Duración base del trazo principal en segundos. */
  duration?: number;
  /** Retraso inicial en segundos antes de empezar a escribir. */
  delay?: number;
  /** Clases Tailwind para tamaño y color (`currentColor`). */
  className?: string;
  /** Etiqueta accesible opcional (por defecto "Dailyn Boutique"). */
  label?: string;
};

const SIGNATURE_STROKES = [
  {
    id: "cap-d",
    d: "M 22 45 C 20 31, 22 17, 25 11 C 29 9, 48 11, 48 27 C 48 41, 29 46, 14 44",
    strokeWidth: 3.4,
    durationRatio: 0.28,
  },
  {
    id: "script-ailyn",
    d: "M 74 29 C 69 24, 57 26, 56 36 C 55 43, 64 46, 72 39 C 74 36, 75 30, 75 28 C 74 35, 74 43, 79 44 C 83 44, 88 37, 91 28 C 91 35, 91 43, 95 44 C 98 44, 101 41, 104 37 C 110 29, 116 17, 115 11 C 114 7, 109 8, 109 15 C 108 26, 108 40, 114 44 C 118 45, 121 41, 124 37 C 127 33, 129 29, 129 28 C 128 36, 130 43, 135 43 C 139 43, 142 35, 144 28 C 144 38, 144 50, 141 56 C 138 60, 133 59, 134 53 C 136 48, 147 44, 156 38 C 159 34, 162 29, 162 28 C 162 35, 162 42, 162 44 C 163 35, 169 27, 174 28 C 178 29, 177 38, 176 44 C 178 35, 184 27, 189 28 C 193 29, 192 39, 195 43 C 198 45, 204 41, 211 36",
    strokeWidth: 3.0,
    durationRatio: 0.56,
  },
  {
    id: "dot-i",
    d: "M 90.5 16.5 C 91.3 15.5, 92.8 15.5, 93.5 16.5",
    strokeWidth: 3.8,
    durationRatio: 0.06,
  },
  {
    id: "flourish",
    d: "M 20 63 C 82 60, 152 59, 214 61",
    strokeWidth: 1.85,
    durationRatio: 0.2,
  },
] as const;

export function BrandSignature({
  trigger = "mount",
  animated = true,
  replayOnHover = false,
  duration = 1.65,
  delay = 0.08,
  className = "h-8 w-auto text-current",
  label = "Dailyn Boutique",
}: BrandSignatureProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const buildAndPlay = useCallback(
    (useScrollTrigger: boolean) => {
      const svg = svgRef.current;
      if (!svg) return;

      const paths = Array.from(
        svg.querySelectorAll<SVGPathElement>("path[data-sig-stroke]")
      );
      if (!paths.length) return;

      const reduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (!animated || reduced) {
        paths.forEach((p) => {
          p.style.strokeDasharray = "none";
          p.style.strokeDashoffset = "0";
          p.style.opacity = "1";
        });
        return;
      }

      paths.forEach((p) => {
        const len = p.getTotalLength();
        gsap.set(p, {
          strokeDasharray: len,
          strokeDashoffset: len,
          opacity: 1,
        });
      });

      const tl = gsap.timeline({
        delay: useScrollTrigger ? 0 : delay,
        scrollTrigger: useScrollTrigger
          ? {
              trigger: svg,
              start: "top 92%",
              once: true,
            }
          : undefined,
      });

      paths.forEach((p, idx) => {
        const ratio = Number(p.dataset.durationRatio ?? "0.25");
        const segDuration = Math.max(0.14, duration * ratio);
        const position = idx === 0 ? 0 : idx === 3 ? "-=0.14" : "-=0.05";

        tl.to(
          p,
          {
            strokeDashoffset: 0,
            duration: segDuration,
            ease: idx === 1 ? "power1.inOut" : "power2.out",
          },
          position
        );
      });

      tlRef.current = tl;
    },
    [animated, delay, duration]
  );

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const ctx = gsap.context(() => {
      buildAndPlay(trigger === "scroll");
    }, svg);

    return () => {
      tlRef.current = null;
      ctx.revert();
    };
  }, [buildAndPlay, trigger]);

  const handleMouseEnter = () => {
    if (!replayOnHover || !animated) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const tl = tlRef.current;
    if (tl && !tl.isActive()) {
      tl.restart();
    }
  };

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 232 70"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={label}
      onMouseEnter={handleMouseEnter}
      className={`overflow-visible select-none ${className}`}
    >
      {SIGNATURE_STROKES.map((stroke) => (
        <path
          key={stroke.id}
          data-sig-stroke={stroke.id}
          data-duration-ratio={stroke.durationRatio}
          d={stroke.d}
          stroke="currentColor"
          strokeWidth={stroke.strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
    </svg>
  );
}
