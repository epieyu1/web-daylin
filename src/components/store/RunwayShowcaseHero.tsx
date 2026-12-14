"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { StrokeText } from "@/components/motion/StrokeText";
import { dailyBoutique } from "@/content/site";

const SLIDE_DURATION_MS = 5200;
const CROSSFADE_MS = 900;

const BANNER_SLIDES = [
  {
    id: "slide-01",
    num: "01",
    desktopSrc: "/images/banners/hero-desktop-01.avif",
    mobileSrc: "/images/banners/hero-mobile-01.avif",
    alt: "Blusas en satén, corsé de encaje y top halter de Dailyn Boutique",
    solidTitle: "NUEVA",
    outlineTitle: "COLECCIÓN",
    subtitle: "Tu pinta lista para lucirte hoy.",
    whatsappMsg:
      "Hola Dailyn Boutique, vi la nueva colección en portada y quiero conocer las prendas disponibles hoy.",
  },
  {
    id: "slide-02",
    num: "02",
    desktopSrc: "/images/banners/hero-desktop-02.avif",
    mobileSrc: "/images/banners/hero-mobile-02.avif",
    alt: "Vestido corsé con pedrería, top de malla dorada y blusa marfil",
    solidTitle: "NUEVAS",
    outlineTitle: "PRENDAS",
    subtitle: "Blusas, tops y corsés con caída real.",
    whatsappMsg:
      "Hola Dailyn Boutique, quiero ver las nuevas blusas, tops y corsés disponibles.",
  },
  {
    id: "slide-03",
    num: "03",
    desktopSrc: "/images/banners/hero-desktop-03.avif",
    mobileSrc: "/images/banners/hero-mobile-03.avif",
    alt: "Conjunto sastre carmín, top peplum y blusa satén champaña",
    solidTitle: "ESTILO",
    outlineTitle: "PROPIO",
    subtitle: "Te ayudamos a elegir tu talla al instante.",
    whatsappMsg:
      "Hola Dailyn Boutique, necesito asesoría para elegir mi talla ideal.",
  },
] as const;

type HeroStrokeTier = {
  fontSize: number;
  fontWeight: number;
  strokeSolid: number;
  strokeOutline: number;
  letterSpacing: number;
};

function getHeroTier(width: number): HeroStrokeTier {
  if (width < 768) {
    return {
      fontSize: 26,
      fontWeight: 700,
      strokeSolid: 1.15,
      strokeOutline: 1.25,
      letterSpacing: -0.52,
    };
  }
  if (width < 1024) {
    return {
      fontSize: 36,
      fontWeight: 700,
      strokeSolid: 1.25,
      strokeOutline: 1.4,
      letterSpacing: -0.8,
    };
  }
  if (width < 1440) {
    return {
      fontSize: 48,
      fontWeight: 750,
      strokeSolid: 1.4,
      strokeOutline: 1.6,
      letterSpacing: -1.15,
    };
  }
  return {
    fontSize: 60,
    fontWeight: 800,
    strokeSolid: 1.5,
    strokeOutline: 1.75,
    letterSpacing: -1.5,
  };
}

export function RunwayShowcaseHero() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [prevIdx, setPrevIdx] = useState<number | null>(null);
  const [cycleKey, setCycleKey] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [preloadRest, setPreloadRest] = useState(false);
  const [heroTier, setHeroTier] = useState<HeroStrokeTier>(() =>
    getHeroTier(1280)
  );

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

  const total = BANNER_SLIDES.length;
  const activeSlide = BANNER_SLIDES[activeIdx];
  const phone = dailyBoutique.whatsappNumber.replace(/\D/g, "");
  const whatsappHref = `https://wa.me/${phone}?text=${encodeURIComponent(
    activeSlide.whatsappMsg
  )}`;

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

  useEffect(() => {
    const syncTier = () => {
      const next = getHeroTier(window.innerWidth);
      setHeroTier((prev) =>
        prev.fontSize === next.fontSize && prev.fontWeight === next.fontWeight
          ? prev
          : next
      );
    };
    syncTier();
    window.addEventListener("resize", syncTier, { passive: true });
    return () => window.removeEventListener("resize", syncTier);
  }, []);

  useEffect(() => {
    const id = window.setTimeout(() => setPreloadRest(true), 700);
    return () => window.clearTimeout(id);
  }, []);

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
      aria-label="Banner principal de Dailyn Boutique"
      className="w-full overflow-hidden border-b border-banner-ink/10 bg-banner-surface pt-[64px] md:bg-banner-bg"
    >
      <div
        ref={stageRef}
        role="region"
        aria-roledescription="carrusel editorial"
        aria-label="Colección destacada Dailyn Boutique"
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
        className="relative mx-auto w-full max-w-[1600px] select-none touch-pan-y cursor-grab active:cursor-grabbing focus:outline-none md:aspect-[21/9]"
      >
        {/* ============================================================
            ESCENARIO FOTOGRÁFICO ÚNICO (<picture> RESPONSIVO)
            Descarga estrictamente 1 solo banner inicial (45 KB en móvil o
            58 KB en escritorio), eliminando la doble descarga móvil+desktop.
           ============================================================ */}
        <div className="relative aspect-[3/4] w-full overflow-hidden bg-banner-bg md:absolute md:inset-0 md:aspect-auto">
          {BANNER_SLIDES.map((slide, idx) => {
            const isActive = idx === activeIdx;
            const isOutgoing = idx === prevIdx;
            const isIncoming = isActive && prevIdx !== null;
            const shouldMount = idx === 0 || preloadRest || isActive || isOutgoing;

            if (!shouldMount) return null;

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
                <picture>
                  <source
                    media="(min-width: 768px)"
                    srcSet={slide.desktopSrc}
                    type="image/avif"
                  />
                  <img
                    src={slide.mobileSrc}
                    alt={slide.alt}
                    fetchPriority={idx === 0 ? "high" : "low"}
                    loading={idx === 0 ? "eager" : "lazy"}
                    decoding={idx === 0 ? "sync" : "async"}
                    draggable={false}
                    className="pointer-events-none h-full w-full select-none object-cover object-center"
                  />
                </picture>
              </div>
            );
          })}

          {/* TÍTULO COMPACTO MÓVIL SIMÉTRICO DENTRO DEL MARCO DE MADERA REAL (19.33%..85.33%, centro 52.3%) */}
          <div className="pointer-events-none absolute top-[3%] right-[17.7%] left-[22.3%] z-10 flex h-[44%] flex-col items-center justify-center text-center md:hidden">
            <p className="type-meta text-banner-ink-muted">
              Tallas reales · Atención cercana
            </p>

            <h1 className="type-hero mt-2 w-full uppercase text-banner-ink">
              <span className="sr-only">
                {activeSlide.solidTitle} {activeSlide.outlineTitle}
              </span>
              <StrokeText
                key={`mob-solid-${activeSlide.id}`}
                text={activeSlide.solidTitle}
                strokeColor="var(--banner-ink)"
                fillColor="var(--banner-ink)"
                strokeWidth={1.15}
                drawDuration={1.15}
                fillDelay={0.12}
                stagger={0.04}
                ease="power2.out"
                trigger="mount"
                fillMode="wipe"
                wipeFrom="left"
                fontSize={26}
                fontWeight={700}
                fontFamily="var(--font-display)"
                letterSpacing={-0.52}
                align="center"
                decorative
              />
              <StrokeText
                key={`mob-outline-${activeSlide.id}`}
                text={activeSlide.outlineTitle}
                strokeColor="var(--banner-ink)"
                strokeWidth={1.25}
                drawDuration={1.35}
                fillDelay={0.2}
                stagger={0.045}
                ease="power2.out"
                trigger="mount"
                fillMode="none"
                fontSize={26}
                fontWeight={700}
                fontFamily="var(--font-display)"
                letterSpacing={-0.52}
                align="center"
                decorative
                className="-mt-1"
              />
            </h1>

            <p className="type-body mt-2 max-w-[22ch] leading-snug text-banner-ink-muted">
              {activeSlide.subtitle}
            </p>
          </div>
        </div>

        {/* FRANJA INFERIOR MÓVIL LIMPIA ALINEADA A .container-editorial */}
        <div
          onPointerDown={(e) => e.stopPropagation()}
          onTouchStart={(e) => e.stopPropagation()}
          className="relative z-10 w-full bg-banner-surface md:hidden"
        >
          <div className="container-editorial flex flex-col items-center pt-3.5 pb-5 text-center">
            <div
              className="mb-3.5 flex items-center justify-center gap-2"
              role="tablist"
              aria-label="Seleccionar diapositiva del banner"
            >
              {BANNER_SLIDES.map((slide, idx) => {
                const active = idx === activeIdx;
                return (
                  <button
                    key={`dot-mob-${slide.id}`}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={`Ver banner ${slide.num}: ${slide.solidTitle} ${slide.outlineTitle}`}
                    onClick={() => goTo(idx)}
                    className={`h-1.5 rounded-full transition-[width,background-color] duration-300 cursor-pointer ${
                      active
                        ? "w-6 bg-banner-ink"
                        : "w-1.5 bg-banner-ink/25 hover:bg-banner-ink/50"
                    }`}
                  />
                );
              })}
            </div>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="type-meta inline-flex min-h-[44px] w-full items-center justify-center gap-2.5 border border-banner-ink bg-transparent px-6 text-banner-ink transition-[background-color,color,transform] duration-200 hover:bg-banner-ink hover:text-banner-surface active:scale-[0.97]"
            >
              <span>Pedir por WhatsApp</span>
              <span aria-hidden="true">→</span>
            </a>

            <Link
              href="/tienda"
              className="type-meta mt-2.5 inline-flex min-h-[32px] items-center gap-1 border-b border-banner-ink/30 px-1 text-banner-ink-muted transition-colors hover:border-banner-accent hover:text-banner-accent"
            >
              <span>Ver tienda</span>
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>

        {/* CAPA TEXTUAL DE TABLET / LAPTOP / ESCRITORIO ANCLADA AL EJE EXACTO DE .container-editorial */}
        <div className="hidden md:pointer-events-none md:absolute md:inset-0 md:z-10 md:flex md:items-center">
          <div className="container-editorial">
            <div
              onPointerDown={(e) => e.stopPropagation()}
              onTouchStart={(e) => e.stopPropagation()}
              className="pointer-events-auto flex w-[50%] flex-col items-start justify-center py-6 text-left lg:w-[48%]"
            >
              <p className="type-meta flex flex-wrap items-center justify-start gap-x-2 gap-y-1 text-banner-ink-muted">
                <span>Tallas reales</span>
                <span aria-hidden="true" className="opacity-45">
                  |
                </span>
                <span>Atención cercana</span>
                <span aria-hidden="true" className="opacity-45">
                  |
                </span>
                <span>Pide por WhatsApp</span>
              </p>

              <h1 className="type-hero mt-2.5 w-full uppercase text-banner-ink lg:mt-3">
                <span className="sr-only">
                  {activeSlide.solidTitle} {activeSlide.outlineTitle}
                </span>
                <StrokeText
                  key={`desk-solid-${activeSlide.id}-${heroTier.fontSize}`}
                  text={activeSlide.solidTitle}
                  strokeColor="var(--banner-ink)"
                  fillColor="var(--banner-ink)"
                  strokeWidth={heroTier.strokeSolid}
                  drawDuration={1.3}
                  fillDelay={0.15}
                  stagger={0.045}
                  ease="power2.out"
                  trigger="mount"
                  fillMode="wipe"
                  wipeFrom="left"
                  fontSize={heroTier.fontSize}
                  fontWeight={heroTier.fontWeight}
                  fontFamily="var(--font-display)"
                  letterSpacing={heroTier.letterSpacing}
                  hoverRedraw
                  align="left"
                  decorative
                />
                <StrokeText
                  key={`desk-outline-${activeSlide.id}-${heroTier.fontSize}`}
                  text={activeSlide.outlineTitle}
                  strokeColor="var(--banner-ink)"
                  strokeWidth={heroTier.strokeOutline}
                  drawDuration={1.5}
                  fillDelay={0.2}
                  stagger={0.05}
                  ease="power2.out"
                  trigger="mount"
                  fillMode="none"
                  fontSize={heroTier.fontSize}
                  fontWeight={heroTier.fontWeight}
                  fontFamily="var(--font-display)"
                  letterSpacing={heroTier.letterSpacing}
                  hoverRedraw
                  align="left"
                  decorative
                  className="-mt-1 lg:-mt-1.5"
                />
              </h1>

              <p className="type-body mt-3 max-w-[34ch] leading-snug text-banner-ink-muted">
                {activeSlide.subtitle}
              </p>

              <div className="mt-5 flex flex-row flex-wrap items-center gap-4 lg:mt-6">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="type-meta inline-flex min-h-[44px] items-center justify-center gap-2.5 border border-banner-ink bg-transparent px-6 text-banner-ink transition-[background-color,color,transform] duration-200 hover:bg-banner-ink hover:text-banner-surface active:scale-[0.97] lg:min-h-[46px]"
                >
                  <span>Pedir por WhatsApp</span>
                  <span aria-hidden="true">→</span>
                </a>

                <Link
                  href="/tienda"
                  className="type-meta inline-flex min-h-[44px] items-center gap-1.5 border-b border-banner-ink/35 px-1 text-banner-ink transition-colors hover:border-banner-accent hover:text-banner-accent"
                >
                  <span>Ver tienda</span>
                  <span aria-hidden="true">↗</span>
                </Link>
              </div>

              {/* CONTROLES DE ESCRITORIO */}
              <div className="mt-5 flex items-center justify-start gap-3 lg:mt-6">
                <button
                  type="button"
                  onClick={() => stepBy(-1)}
                  aria-label="Banner anterior"
                  className="type-ui inline-flex size-10 items-center justify-center rounded-full border border-banner-ink/25 bg-banner-surface/80 text-banner-ink transition-[background-color,color,transform] duration-150 hover:bg-banner-ink hover:text-banner-surface active:scale-[0.95] cursor-pointer"
                >
                  <span aria-hidden="true">←</span>
                </button>

                <div
                  className="flex items-center gap-1.5"
                  role="tablist"
                  aria-label="Seleccionar diapositiva del banner"
                >
                  {BANNER_SLIDES.map((slide, idx) => {
                    const active = idx === activeIdx;
                    return (
                      <button
                        key={slide.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        aria-label={`Ver banner ${slide.num}: ${slide.solidTitle} ${slide.outlineTitle}`}
                        onClick={() => goTo(idx)}
                        className={`h-2 rounded-full transition-[width,background-color] duration-300 cursor-pointer ${
                          active
                            ? "w-7 bg-banner-ink"
                            : "w-2 bg-banner-ink/25 hover:bg-banner-ink/50"
                        }`}
                      />
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => stepBy(1)}
                  aria-label="Siguiente banner"
                  className="type-ui inline-flex size-10 items-center justify-center rounded-full border border-banner-ink/25 bg-banner-surface/80 text-banner-ink transition-[background-color,color,transform] duration-150 hover:bg-banner-ink hover:text-banner-surface active:scale-[0.95] cursor-pointer"
                >
                  <span aria-hidden="true">→</span>
                </button>

                <span className="type-meta ml-1 text-banner-ink-muted tabular-nums">
                  {activeSlide.num} / 0{total}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
