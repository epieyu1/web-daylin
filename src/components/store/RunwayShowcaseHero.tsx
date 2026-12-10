"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { RAIL_GARMENTS } from "@/content/rail-data";

const SLIDE_DURATION_MS = 4800;
const CROSSFADE_MS = 1400;

const HERO_SPECS = [
  { id: "d13", src: "/images/catalog/d13.avif", pos: "object-[50%_18%]" },
  { id: "d08", src: "/images/catalog/d08.avif", pos: "object-[50%_15%]" },
  { id: "d12", src: "/images/catalog/d12.avif", pos: "object-[62%_16%]" },
  { id: "d10", src: "/images/looks/hero-03.avif", pos: "object-[50%_16%]" },
  { id: "d11", src: "/images/catalog/d11.avif", pos: "object-[60%_10%]" },
] as const;

const HERO_SLIDES = HERO_SPECS.map((spec, idx) => {
  const garment =
    RAIL_GARMENTS.find((g) => g.id === spec.id) ?? RAIL_GARMENTS[0];
  return {
    id: spec.id,
    num: String(idx + 1).padStart(2, "0"),
    src: spec.src,
    pos: spec.pos,
    garment,
  };
});

export function RunwayShowcaseHero() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [prevIdx, setPrevIdx] = useState<number | null>(null);
  const [cycleKey, setCycleKey] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef({
    pending: false,
    dragging: false,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastT: 0,
    velocity: 0,
  });

  const total = HERO_SLIDES.length;
  const activeSlide = HERO_SLIDES[activeIdx];

  const goTo = useCallback(
    (nextIdx: number) => {
      const normalized = ((nextIdx % total) + total) % total;
      setActiveIdx((curr) => {
        if (curr === normalized) return curr;
        setPrevIdx(curr);
        return normalized;
      });
      setCycleKey((k) => k + 1);
    },
    [total]
  );

  const stepBy = useCallback(
    (delta: number) => {
      setActiveIdx((curr) => {
        const next = (((curr + delta) % total) + total) % total;
        setPrevIdx(curr);
        return next;
      });
      setCycleKey((k) => k + 1);
    },
    [total]
  );

  // Auto-avance infinito cada 4.8s (pausa al pasar cursor, arrastrar o pestaña oculta)
  useEffect(() => {
    if (isPaused || isDragging) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let timer: ReturnType<typeof setTimeout> | null = null;

    const schedule = () => {
      if (timer) clearTimeout(timer);
      if (document.hidden) return;
      timer = setTimeout(() => {
        stepBy(1);
      }, SLIDE_DURATION_MS);
    };

    const onVisibility = () => {
      if (document.hidden) {
        if (timer) clearTimeout(timer);
      } else {
        schedule();
      }
    };

    schedule();
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      if (timer) clearTimeout(timer);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [activeIdx, cycleKey, isPaused, isDragging, stepBy]);

  // Mantener la capa saliente sólida debajo hasta completar el fundido de 1.4s
  useEffect(() => {
    if (prevIdx === null) return;
    const t = setTimeout(() => setPrevIdx(null), CROSSFADE_MS + 80);
    return () => clearTimeout(t);
  }, [prevIdx, activeIdx]);

  const startGesture = (clientX: number, clientY: number) => {
    dragRef.current = {
      pending: true,
      dragging: false,
      startX: clientX,
      startY: clientY,
      lastX: clientX,
      lastT: performance.now(),
      velocity: 0,
    };
  };

  const moveGesture = (clientX: number, clientY: number) => {
    const d = dragRef.current;
    if (!d.pending && !d.dragging) return false;

    const dx = clientX - d.startX;
    const dy = clientY - d.startY;

    if (d.pending && !d.dragging) {
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 10) return false;
      if (Math.abs(dy) >= Math.abs(dx)) {
        d.pending = false;
        return false;
      }
      d.pending = false;
      d.dragging = true;
      setIsDragging(true);
    }

    const now = performance.now();
    const dt = Math.max(now - d.lastT, 1);
    d.velocity = (clientX - d.lastX) / dt;
    d.lastX = clientX;
    d.lastT = now;
    return true;
  };

  const finishGesture = (clientX: number) => {
    const d = dragRef.current;
    d.pending = false;
    if (!d.dragging) return;
    d.dragging = false;
    setIsDragging(false);

    const dx = clientX - d.startX;
    const projected = dx + d.velocity * 120;
    const threshold = Math.min(64, (stageRef.current?.clientWidth ?? 360) * 0.14);

    if (projected < -threshold) {
      stepBy(1);
    } else if (projected > threshold) {
      stepBy(-1);
    }
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    startGesture(e.clientX, e.clientY);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const active = moveGesture(e.clientX, e.clientY);
    if (active && !e.currentTarget.hasPointerCapture(e.pointerId)) {
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // Ignorar si no está disponible
      }
    }
  };

  const onPointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    finishGesture(e.clientX);
  };

  const onTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const t = e.touches[0];
    if (!t) return;
    startGesture(t.clientX, t.clientY);
  };

  const onTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    const t = e.touches[0];
    if (!t) return;
    moveGesture(t.clientX, t.clientY);
  };

  const onTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const t = e.changedTouches[0];
    if (!t) return;
    finishGesture(t.clientX);
  };

  return (
    <section
      id="escaparate"
      aria-label="Colección principal Daily Boutique"
      className="w-full overflow-hidden bg-bg-primary pt-[64px]"
    >
      <div className="mx-auto flex h-[calc(100svh-64px)] w-full max-w-[1440px] flex-col md:grid md:h-[calc(100svh-64px)] md:min-h-[600px] md:max-h-[860px] md:grid-cols-12">
      {/* COLUMNA DE FOTOGRAFÍA CON FUNDIDO CRUZADO SUAVE, ZOOM Y FICHA DE PRENDA */}
      <div
        ref={stageRef}
        role="region"
        aria-roledescription="carrusel editorial"
        aria-label="Looks de portada Daily Boutique"
        tabIndex={0}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        onTouchCancel={onTouchEnd}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") stepBy(1);
          if (e.key === "ArrowLeft") stepBy(-1);
          if (e.key === "Home") goTo(0);
          if (e.key === "End") goTo(total - 1);
        }}
        className="relative order-1 min-h-0 flex-1 touch-pan-y select-none overflow-hidden bg-bg-dark cursor-grab active:cursor-grabbing focus:outline-none md:order-2 md:col-span-6 md:h-full"
      >
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeIdx;
          const isOutgoing = idx === prevIdx;
          const isIncoming = isActive && prevIdx !== null;

          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`hero-slide-layer overflow-hidden ${
                isActive
                  ? isIncoming
                    ? "z-[2] animate-hero-fade-in"
                    : "z-[2] opacity-100"
                  : isOutgoing
                    ? "z-[1] opacity-100"
                    : "pointer-events-none z-0 opacity-0"
              }`}
            >
              <div
                className={`relative h-full w-full ${
                  isActive
                    ? "animate-hero-zoom"
                    : isOutgoing
                      ? "scale-[1.055]"
                      : "scale-100"
                }`}
                style={
                  isActive
                    ? ({
                        "--slide-zoom-duration": `${SLIDE_DURATION_MS + CROSSFADE_MS}ms`,
                        animationPlayState:
                          isPaused || isDragging ? "paused" : "running",
                      } as React.CSSProperties)
                    : undefined
                }
              >
                <Image
                  src={slide.src}
                  alt={`${slide.garment.title} — ${slide.garment.colorLabel}`}
                  fill
                  priority={idx === 0}
                  loading="eager"
                  draggable={false}
                  sizes="(min-width: 1440px) 720px, (min-width: 768px) 50vw, 100vw"
                  className={`pointer-events-none select-none object-cover ${slide.pos} brightness-100`}
                />
              </div>
            </div>
          );
        })}

        {/* Degradado inferior sutil solo para legibilidad de ficha de prenda */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-44 bg-gradient-to-t from-bg-dark/82 via-bg-dark/40 to-transparent md:h-52"
        />

        {/* Descripción y CTA de la prenda activa sobre la fotografía */}
        <div
          onPointerDown={(e) => e.stopPropagation()}
          onTouchStart={(e) => e.stopPropagation()}
          className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-3 px-4 pb-4 pt-6 text-text-on-dark md:px-7 md:pb-6"
        >
          <div className="min-w-0 max-w-[66%] sm:max-w-[62%]">
            <p className="text-[9.5px] font-medium uppercase tracking-[0.18em] text-accent-light">
              {activeSlide.garment.category} · {activeSlide.garment.priceFormatted}
            </p>
            <h2 className="mt-0.5 truncate font-serif text-[1.15rem] font-normal uppercase leading-tight text-text-on-dark sm:text-[1.35rem]">
              {activeSlide.garment.title}
            </h2>
            <p className="mt-1 line-clamp-2 text-[11.5px] leading-snug text-text-on-dark/85 sm:text-[12.5px]">
              {activeSlide.garment.blurb}
            </p>
          </div>

          <Link
            href={`/coleccion/${activeSlide.garment.slug}`}
            className="inline-flex h-[38px] shrink-0 items-center gap-1.5 rounded-[2px] bg-bg-surface px-3.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-text-primary transition-[background-color,color,transform] duration-150 hover:bg-accent-warm hover:text-text-on-dark active:scale-[0.97] sm:h-[42px] sm:px-4 sm:text-[10.5px]"
          >
            <span>Ver prenda</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>

      {/* COLUMNA DE PAPEL EDITORIAL MINIMALISTA */}
      <div className="order-2 shrink-0 border-t border-bg-dark/8 bg-bg-primary px-5 py-5 md:order-1 md:col-span-6 md:flex md:flex-col md:justify-between md:border-r md:border-t-0 md:px-10 md:py-12 lg:px-16">
        <div className="md:my-auto">
          <p className="inline-flex items-center gap-2 text-[9.5px] font-medium uppercase tracking-[0.18em] text-text-muted md:text-[10.5px] md:tracking-[0.22em]">
            <span
              className="size-1.5 rounded-full bg-accent"
              aria-hidden="true"
            />
            Colombia · Envíos nacionales
          </p>

          <div className="mt-1.5 flex items-end justify-between gap-4 md:mt-0 md:block">
            <h1 className="font-serif text-[1.6rem] font-normal uppercase leading-[1.02] tracking-[-0.01em] text-text-primary sm:text-[1.95rem] md:mt-4 md:text-[clamp(2.5rem,4.2vw,3.85rem)]">
              <span className="block">Viste tu</span>
              <span className="block text-accent">momento.</span>
            </h1>

            {/* CTA compacto móvil */}
            <Link
              href="/tienda"
              className="inline-flex h-[44px] shrink-0 items-center gap-2 rounded-[2px] bg-bg-dark px-5 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-text-on-dark transition-[background-color,transform] duration-150 hover:bg-accent active:scale-[0.97] md:hidden"
            >
              <span>Explorar</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          {/* CTA desktop con text-roll */}
          <div className="mt-8 hidden md:block">
            <Link
              href="/tienda"
              className="btn-roll bg-bg-dark text-text-on-dark hover:bg-accent"
            >
              <span className="btn-roll__mask">
                <span className="btn-roll__line">Ver colección</span>
                <span
                  aria-hidden="true"
                  className="btn-roll__line btn-roll__line--ghost"
                >
                  Ver colección
                </span>
              </span>
              <span aria-hidden="true" className="btn-roll__arrow">
                →
              </span>
            </Link>
          </div>
        </div>

        <p className="hidden text-[10.5px] font-medium uppercase tracking-[0.18em] text-text-muted md:block">
          Tallas XS – L · Compra asistida
        </p>
      </div>
      </div>
    </section>
  );
}
