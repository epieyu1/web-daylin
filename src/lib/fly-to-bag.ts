"use client";

import { flushSync } from "react-dom";

type DocumentWithViewTransition = Document & {
  startViewTransition?: (callback: () => void) => { finished: Promise<void> };
};

/**
 * Ejecuta una actualización de UI aprovechando la View Transitions API nativa
 * cuando el navegador la soporta y el usuario no pidió reducir movimiento.
 */
export function runViewTransition(update: () => void): void {
  if (typeof window === "undefined") {
    update();
    return;
  }

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const doc = document as DocumentWithViewTransition;

  if (reduced || typeof doc.startViewTransition !== "function") {
    update();
    return;
  }

  try {
    doc.startViewTransition(() => {
      flushSync(() => {
        update();
      });
    });
  } catch {
    update();
  }
}

/**
 * Animación física en el compositor (Web Animations API) desde el elemento de origen
 * hacia el ícono de bolsa del header describiendo una curva Bézier cuadrática.
 */
export function flyToBag(
  sourceEl: HTMLElement | null,
  imageSrc: string
): void {
  if (typeof window === "undefined" || !sourceEl) return;

  const targetEl = document.querySelector<HTMLElement>("[data-bag-trigger]");
  if (!targetEl) return;

  const pulseBag = () => {
    targetEl.classList.remove("hg-landed");
    void targetEl.offsetWidth;
    targetEl.classList.add("hg-landed");
  };

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) {
    pulseBag();
    return;
  }

  const startRect = sourceEl.getBoundingClientRect();
  const endRect = targetEl.getBoundingClientRect();

  const size = 56;
  const startX = startRect.left + startRect.width / 2 - size / 2;
  const startY = startRect.top + startRect.height / 2 - size / 2;
  const endX = endRect.left + endRect.width / 2 - size / 2;
  const endY = endRect.top + endRect.height / 2 - size / 2;

  // Punto de control elevado para arco natural
  const ctrlX = (startX + endX) * 0.5 + (endX > startX ? -36 : 36);
  const ctrlY = Math.min(startY, endY) - Math.min(140, Math.max(64, Math.abs(startY - endY) * 0.35));

  const ghost = document.createElement("div");
  ghost.setAttribute("aria-hidden", "true");
  Object.assign(ghost.style, {
    position: "fixed",
    left: "0px",
    top: "0px",
    width: `${size}px`,
    height: `${Math.round(size * 1.22)}px`,
    borderRadius: "4px",
    overflow: "hidden",
    pointerEvents: "none",
    zIndex: "2147483000",
    border: "1.5px solid var(--bg-primary)",
    boxShadow: "0 18px 34px -8px rgba(22, 42, 69, 0.34)",
    backgroundColor: "var(--bg-elevated)",
    backgroundImage: `url("${imageSrc}")`,
    backgroundSize: "cover",
    backgroundPosition: "center top",
    willChange: "transform, opacity",
  });

  document.body.appendChild(ghost);

  const steps = 14;
  const keyframes: Keyframe[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const inv = 1 - t;
    const x = inv * inv * startX + 2 * inv * t * ctrlX + t * t * endX;
    const y = inv * inv * startY + 2 * inv * t * ctrlY + t * t * endY;
    const scale = 1 - t * 0.66;
    const rotate = (t - 0.5) * 10;
    const opacity = t < 0.82 ? 1 : Math.max(0.18, 1 - (t - 0.82) / 0.18);

    keyframes.push({
      transform: `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)}) rotate(${rotate.toFixed(1)}deg)`,
      opacity,
    });
  }

  const anim = ghost.animate(keyframes, {
    duration: 560,
    easing: "cubic-bezier(0.22, 1, 0.36, 1)",
    fill: "forwards",
  });

  anim.onfinish = () => {
    ghost.remove();
    pulseBag();
  };
  anim.oncancel = () => {
    ghost.remove();
  };
}
