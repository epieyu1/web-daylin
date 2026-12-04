"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { RAIL_GARMENTS, type RailGarment } from "@/content/rail-data";

interface HeroSlide {
  id: string;
  num: string;
  eyebrow: string;
  title: string;
  garment: RailGarment;
}

const SLIDE_SPECS = [
  {
    garmentId: "d06",
    num: "01",
    eyebrow: "Nueva Colección · 01",
    title: "Sastrería que impone presencia",
  },
  {
    garmentId: "d01",
    num: "02",
    eyebrow: "Edición Nocturna · 02",
    title: "Brillo metálico en cada movimiento",
  },
  {
    garmentId: "d05",
    num: "03",
    eyebrow: "Gala & Noche · 03",
    title: "Estructura diseñada para brillar",
  },
] as const;

const HERO_SLIDES: HeroSlide[] = SLIDE_SPECS.map((spec) => {
  const garment =
    RAIL_GARMENTS.find((g) => g.id === spec.garmentId) ?? RAIL_GARMENTS[0];
  return {
    id: spec.garmentId,
    num: spec.num,
    eyebrow: spec.eyebrow,
    title: spec.title,
    garment,
  };
});

const AUTO_ADVANCE_MS = 3600;

export function RunwayShowcaseHero() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);

  const touchStartXRef = useRef(0);
  const touchStartYRef = useRef(0);
  const touchLockRef = useRef<"none" | "x" | "y">("none");

  const total = HERO_SLIDES.length;
  const activeSlide = HERO_SLIDES[activeIdx] ?? HERO_SLIDES[0];

  const goTo = useCallback(
    (idx: number) => {
      const wrapped = ((idx % total) + total) % total;
      setActiveIdx(wrapped);
      setProgress(0);
    },
    [total]
  );

  const stepBy = useCallback(
    (delta: number) => {
      goTo(activeIdx + delta);
    },
    [activeIdx, goTo]
  );

  useEffect(() => {
    if (total <= 1 || isPaused) return;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) return;

    let raf = 0;
    let start = performance.now();

    const loop = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / AUTO_ADVANCE_MS);
      setProgress(ratio);
      if (elapsed >= AUTO_ADVANCE_MS) {
        start = now;
        setActiveIdx((prev) => (prev + 1) % total);
        setProgress(0);
      }
      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [total, isPaused, activeIdx]);

  const onTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length !== 1) return;
    touchStartXRef.current = e.touches[0].clientX;
    touchStartYRef.current = e.touches[0].clientY;
    touchLockRef.current = "none";
    setIsPaused(true);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length !== 1) return;
    const dx = e.touches[0].clientX - touchStartXRef.current;
    const dy = e.touches[0].clientY - touchStartYRef.current;
    if (
      touchLockRef.current === "none" &&
      (Math.abs(dx) > 8 || Math.abs(dy) > 8)
    ) {
      touchLockRef.current = Math.abs(dx) >= Math.abs(dy) ? "x" : "y";
    }
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const dx = endX - touchStartXRef.current;
    if (touchLockRef.current === "x" && Math.abs(dx) > 36) {
      stepBy(dx < 0 ? 1 : -1);
    }
    touchLockRef.current = "none";
    setIsPaused(false);
  };

  return (
    <section
      id="escaparate"
      aria-label="Colección principal Dailyn Boutique"
      className="relative overflow-x-clip bg-[#E9DFD6] pt-[62px]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="relative mx-auto grid max-w-[1440px] grid-cols-1 lg:min-h-[620px] lg:h-[calc(100svh-62px)] lg:max-h-[800px] lg:grid-cols-12">
        {/* COLUMNA IZQUIERDA: Titular limpio sin cursivas + 2 botones visibles arriba en móvil */}
        <div className="relative order-2 flex flex-col justify-center px-5 py-6 sm:px-8 sm:py-10 lg:order-1 lg:col-span-6 lg:px-14 lg:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_70%_at_18%_28%,rgba(244,236,228,0.8)_0%,rgba(233,223,214,0)_74%)]"
          />

          <div className="relative z-10 max-w-[520px]">
            <p className="eyebrow">
              <span
                className="inline-block size-1.5 rounded-full bg-[#B01E1A]"
                aria-hidden="true"
              />
              {activeSlide.eyebrow}
            </p>

            <h1 className="display-xl mt-2.5 text-[#0F0F0F]">
              {activeSlide.title}
            </h1>

            <div className="mt-5 flex flex-wrap items-center gap-3 sm:mt-7">
              <Link
                href={`/coleccion/${activeSlide.garment.slug}`}
                className="btn-roll"
              >
                <span className="btn-roll__dot" aria-hidden="true" />
                <span className="btn-roll__mask">
                  <span className="btn-roll__line">Ver y comprar</span>
                  <span className="btn-roll__line btn-roll__line--ghost">
                    Ver y comprar
                  </span>
                </span>
                <span className="btn-roll__arrow" aria-hidden="true">
                  →
                </span>
              </Link>

              <Link href="/tienda" className="btn-secondary">
                Ver catálogo
              </Link>
            </div>
          </div>
        </div>

        {/* COLUMNA DERECHA: Fotografía con capa sutil suave (menos brillo fuerte) + indicador 01 | 02 03 */}
        <div
          className="relative order-1 h-[45svh] min-h-[280px] max-h-[380px] w-full overflow-hidden bg-[#D5C3B3] sm:h-[52svh] sm:max-h-[460px] lg:order-2 lg:col-span-6 lg:h-full lg:max-h-none"
          role="region"
          aria-roledescription="carrusel editorial"
          aria-label="Destacados de colección"
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
        >
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === activeIdx;
            return (
              <Link
                key={slide.id}
                href={`/coleccion/${slide.garment.slug}`}
                aria-hidden={!isActive}
                tabIndex={isActive ? 0 : -1}
                className={`hero-slide-layer block ${
                  isActive ? "pointer-events-auto" : "pointer-events-none"
                }`}
                style={{
                  transform: isActive ? "scale(1)" : "scale(1.035)",
                  opacity: isActive ? 1 : 0,
                  zIndex: isActive ? 2 : 1,
                }}
              >
                <Image
                  src={slide.garment.images.front}
                  alt={`${slide.garment.title} — ${slide.garment.colorLabel}`}
                  fill
                  priority
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover object-top brightness-[0.9] contrast-[0.98]"
                />
              </Link>
            );
          })}

          {/* Capa sutil cálida-oscura para suavizar la luz fuerte de la foto */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[3] bg-[#0F0F0F]/14 bg-gradient-to-t from-[#0F0F0F]/30 via-transparent to-[#0F0F0F]/10"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-[4] hidden w-16 bg-gradient-to-r from-[#E9DFD6]/55 to-transparent lg:block"
          />

          {/* Indicador vertical 01 | 02 03 en escritorio */}
          <div
            role="tablist"
            aria-label="Seleccionar imagen del hero"
            className="absolute right-5 top-1/2 z-10 hidden -translate-y-1/2 flex-col items-center gap-3 lg:flex"
          >
            {HERO_SLIDES.map((slide, idx) => {
              const active = idx === activeIdx;
              return (
                <div key={slide.id} className="flex flex-col items-center gap-2">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={`Ir a ${slide.garment.title}`}
                    onClick={() => goTo(idx)}
                    className={`font-mono text-[11px] tracking-[0.14em] transition-colors cursor-pointer ${
                      active
                        ? "rounded-full bg-[#F4ECE4]/88 px-2 py-1 font-bold text-[#0F0F0F] shadow-xs"
                        : "font-medium text-[#F4ECE4] drop-shadow-sm hover:text-white"
                    }`}
                  >
                    {slide.num}
                  </button>
                  {active && (
                    <span
                      aria-hidden="true"
                      className="relative h-9 w-[2px] overflow-hidden rounded-full bg-[#F4ECE4]/45"
                    >
                      <span
                        className="absolute inset-x-0 top-0 h-full origin-top bg-[#0F0F0F]"
                        style={{ transform: `scaleY(${progress})` }}
                      />
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Selector compacto en móvil (01 · 02 · 03) */}
          <div className="absolute bottom-3 right-3 z-10 flex items-center gap-1.5 rounded-full bg-[#F4ECE4]/92 px-2.5 py-1 shadow-md backdrop-blur-xs lg:hidden">
            {HERO_SLIDES.map((slide, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={slide.id}
                  type="button"
                  aria-label={`Ver ${slide.garment.title}`}
                  onClick={() => goTo(idx)}
                  className={`min-h-[28px] min-w-[28px] rounded-full px-2 font-mono text-[10.5px] font-semibold transition-colors cursor-pointer ${
                    active
                      ? "bg-[#0F0F0F] text-[#F4ECE4]"
                      : "text-[#4A4545] hover:text-[#0F0F0F]"
                  }`}
                >
                  {slide.num}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
