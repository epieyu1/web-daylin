"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  RAIL_GARMENTS,
  TOTAL_PIECES,
  sortFeatured,
  type RailGarment,
} from "@/content/rail-data";
import { dailyBoutique } from "@/content/site";
import { useBag } from "./BagContext";
import { CatalogProductCard } from "./CatalogProductCard";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { runViewTransition } from "@/lib/fly-to-bag";
import { ScrollTrigger } from "@/lib/motion/gsap";

type CategoryFilter =
  | "Todo"
  | "Tops"
  | "Corsés"
  | "Blusas"
  | "Conjuntos & Vestidos";

const DEFAULT_FEATURED_IDS = ["d08", "d12", "d10", "d11"] as const;

const EDITORIAL_BANNER_SLIDES = [
  {
    src: "/images/looks/hero-03.avif",
    alt: "Blusa Satén Oliva — Daily Boutique",
    pos: "object-[50%_16%]",
  },
  {
    src: "/images/catalog/d08.avif",
    alt: "Blusa Satén Mostaza — Daily Boutique",
    pos: "object-[50%_15%]",
  },
] as const;

const TRUST_BENEFITS = [
  {
    title: "Pago seguro",
    subtitle: "100% confiable",
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="4" y="11" width="16" height="10" rx="2" />
        <path d="M8 11V7a4 4 0 0 1 8 0v4" />
      </svg>
    ),
  },
  {
    title: "Cambios fáciles",
    subtitle: "Asesoría por talla",
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
        <path d="m3.3 7 8.7 5 8.7-5" />
        <path d="M12 22V12" />
      </svg>
    ),
  },
  {
    title: "Atención directa",
    subtitle: "Vía WhatsApp",
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z" />
        <path d="M21 16v2a4 4 0 0 1-4 4h-3" />
      </svg>
    ),
  },
] as const;

export function InteractiveScrollShowcase({
  onQuickLook,
}: {
  onQuickLook?: (garment: RailGarment) => void;
}) {
  const { addItem, buyNow } = useBag();

  const [activeFilter, setActiveFilter] = useState<CategoryFilter>("Todo");
  const [showAllProducts, setShowAllProducts] = useState(false);
  const [bannerSlideIdx, setBannerSlideIdx] = useState(0);

  const zoomSectionRef = useRef<HTMLElement>(null);
  const zoomWindowRef = useRef<HTMLDivElement>(null);
  const zoomSvgDesktopRef = useRef<SVGSVGElement>(null);
  const zoomSvgMobileRef = useRef<SVGSVGElement>(null);
  const zoomVeilDecorRef = useRef<HTMLDivElement>(null);
  const zoomContentRef = useRef<HTMLDivElement>(null);

  // Portal tipográfico con curva exponencial perceptual y único reloj GSAP ScrollTrigger
  useEffect(() => {
    const section = zoomSectionRef.current;
    if (!section) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const smoothstep = (edge0: number, edge1: number, x: number) => {
      const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
      return t * t * (3 - 2 * t);
    };

    const easeCubic = (x: number) =>
      x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;

    const applyPortal = (p: number) => {
      const zoomT = easeCubic(Math.max(0, Math.min(1, p / 0.76)));
      const portalScale = Math.pow(22, zoomT);
      const veilOpacity = 1 - smoothstep(0.34, 0.76, p);
      const decorOpacity = 1 - smoothstep(0.04, 0.3, p);
      const contentT = smoothstep(0.58, 0.86, p);
      const bgScale = 1.08 - smoothstep(0.08, 0.82, p) * 0.08;

      if (zoomWindowRef.current) {
        zoomWindowRef.current.style.transform = `scale3d(${bgScale.toFixed(3)}, ${bgScale.toFixed(3)}, 1)`;
      }
      for (const svg of [
        zoomSvgDesktopRef.current,
        zoomSvgMobileRef.current,
      ]) {
        if (svg) {
          svg.style.opacity = veilOpacity.toFixed(3);
          svg.style.transform = `scale(${portalScale.toFixed(3)})`;
        }
      }
      if (zoomVeilDecorRef.current) {
        zoomVeilDecorRef.current.style.opacity = decorOpacity.toFixed(3);
      }
      if (zoomContentRef.current) {
        const y = (1 - contentT) * 24;
        const cScale = 0.98 + contentT * 0.02;
        zoomContentRef.current.style.opacity = contentT.toFixed(3);
        zoomContentRef.current.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) scale(${cScale.toFixed(3)})`;
      }
    };

    applyPortal(0);

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: "bottom bottom",
      scrub: reduced ? true : 0.7,
      onUpdate: (self) => applyPortal(self.progress),
    });

    ScrollTrigger.refresh();

    return () => {
      trigger.kill();
    };
  }, []);

  const filteredProducts = useMemo(() => {
    if (activeFilter === "Todo") return sortFeatured(RAIL_GARMENTS);
    if (activeFilter === "Conjuntos & Vestidos") {
      return sortFeatured(
        RAIL_GARMENTS.filter(
          (p) => p.category === "Conjuntos" || p.category === "Vestidos"
        )
      );
    }
    return sortFeatured(
      RAIL_GARMENTS.filter((p) => p.category === activeFilter)
    );
  }, [activeFilter]);

  const isCompactFour = activeFilter === "Todo" && !showAllProducts;
  const visibleProducts = useMemo(() => {
    if (!isCompactFour) return filteredProducts;
    return DEFAULT_FEATURED_IDS.map((id) =>
      RAIL_GARMENTS.find((g) => g.id === id)
    ).filter((g): g is RailGarment => Boolean(g));
  }, [filteredProducts, isCompactFour]);

  const categoryTiles = useMemo(
    () => [
      {
        title: "Tops",
        href: "/tienda?categoria=tops",
        image: "/images/catalog/d12.avif",
        objectPosition: "object-[60%_16%]",
        count: RAIL_GARMENTS.filter((g) => g.category === "Tops").length,
      },
      {
        title: "Corsés",
        href: "/tienda?categoria=corses",
        image: "/images/catalog/d03.avif",
        objectPosition: "object-[50%_20%]",
        count: RAIL_GARMENTS.filter((g) => g.category === "Corsés").length,
      },
      {
        title: "Blusas",
        href: "/tienda?categoria=blusas",
        image: "/images/catalog/d08.avif",
        objectPosition: "object-[50%_15%]",
        count: RAIL_GARMENTS.filter((g) => g.category === "Blusas").length,
      },
      {
        title: "Conjuntos",
        href: "/coleccion",
        image: "/images/catalog/d06.avif",
        objectPosition: "object-[50%_15%]",
        count: RAIL_GARMENTS.filter(
          (g) => g.category === "Conjuntos" || g.category === "Vestidos"
        ).length,
      },
    ],
    []
  );

  const phone =
    dailyBoutique.whatsappNumber?.replace(/\D/g, "") || "573000000000";
  const conciergeWaHref = `https://wa.me/${phone}?text=${encodeURIComponent(
    "Hola Daily Boutique, quiero asesoría de talla y conocer la disponibilidad."
  )}`;

  const handleOrderProduct = (g: RailGarment, size?: string) => {
    const preferredSize =
      size ??
      g.variants.find((v) => v.available && v.size === "M")?.size ??
      g.variants.find((v) => v.available)?.size ??
      "M";
    buyNow(g, preferredSize, 1);
  };

  const handleAddProductToBag = (g: RailGarment, size?: string) => {
    const preferredSize =
      size ??
      g.variants.find((v) => v.available && v.size === "M")?.size ??
      g.variants.find((v) => v.available)?.size ??
      "M";
    addItem(g, preferredSize, 1);
  };

  const handleFilterChange = (tab: CategoryFilter) => {
    runViewTransition(() => {
      setActiveFilter(tab);
      setShowAllProducts(tab !== "Todo");
    });
  };

  const handleToggleAll = () => {
    runViewTransition(() => {
      setShowAllProducts((v) => !v);
    });
  };

  return (
    <div>
      {/* 1. PIEZAS DESTACADAS */}
      <section
        id="tienda"
        aria-label="Piezas destacadas de Daily Boutique"
        className="scroll-mt-20 bg-bg-primary py-14 md:py-22"
      >
        <div id="categorias" className="container-editorial scroll-mt-20">
          <div className="flex items-end justify-between gap-4 pb-6">
            <div>
              <p className="hidden text-[10.5px] font-medium uppercase tracking-[0.22em] text-accent sm:inline-flex">
                Colección
              </p>
              <SplitReveal as="h2" className="serif-section mt-1 text-text-primary">
                Piezas destacadas
              </SplitReveal>
            </div>

            <Link
              href="/tienda"
              className="inline-flex shrink-0 items-center gap-2 border-b border-bg-dark/25 pb-1 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-text-primary transition-colors hover:border-accent hover:text-accent"
            >
              <span>Ver todo</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          {/* Filtros minimalistas con hairline inferior y View Transitions */}
          <div
            role="tablist"
            aria-label="Filtrar selección por categoría"
            className="no-scrollbar -mx-4 mb-7 flex items-center justify-start gap-6 overflow-x-auto border-b border-bg-dark/10 px-4 sm:mx-0 sm:px-0"
          >
            {(
              [
                "Todo",
                "Tops",
                "Corsés",
                "Blusas",
                "Conjuntos & Vestidos",
              ] as const
            ).map((tab) => {
              const active = activeFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleFilterChange(tab)}
                  className={`relative shrink-0 border-b-2 pb-3 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                    active
                      ? "border-bg-dark text-text-primary"
                      : "border-transparent text-text-muted hover:text-text-primary"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          {/* Grilla frameless táctil */}
          <div
            style={{ viewTransitionName: "catalog-grid" }}
            className={`grid grid-cols-2 gap-x-3.5 gap-y-7 sm:gap-x-5 sm:gap-y-9 ${
              isCompactFour
                ? "md:grid-cols-2 lg:grid-cols-4"
                : "md:grid-cols-3 lg:grid-cols-4"
            }`}
          >
            {visibleProducts.map((garment) => (
              <CatalogProductCard
                key={garment.id}
                garment={garment}
                onOrder={handleOrderProduct}
                onAddToBag={handleAddProductToBag}
                onQuickLook={onQuickLook}
              />
            ))}
          </div>

          {activeFilter === "Todo" && filteredProducts.length > 4 && (
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleToggleAll}
                className="btn-secondary"
              >
                {showAllProducts
                  ? "Mostrar selección principal (4)"
                  : `Ver las ${TOTAL_PIECES} piezas`}
              </button>
              <Link href="/coleccion" className="btn-primary">
                <span>Colección completa</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* 2. BANNER EDITORIAL CON PROTAGONISMO DE IMAGEN SIN SOMBRAS NI NIEBLA */}
      <section
        id="edicion-editorial"
        aria-label="Tu estilo, tu historia — Daily Boutique"
        className="bg-bg-dark text-text-on-dark"
      >
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-center md:grid-cols-12 md:gap-8 md:px-8 md:py-12 lg:px-12 lg:py-14">
          <div className="order-2 flex flex-col justify-center bg-bg-dark px-6 py-9 text-text-on-dark md:order-1 md:col-span-5 md:px-0 md:py-0">
            <SplitReveal
              as="h2"
              className="font-serif text-[1.65rem] font-normal uppercase leading-[1.04] tracking-[0.01em] text-text-on-dark sm:text-[2.1rem] lg:text-[2.75rem]"
            >
              <span className="block">Tu estilo.</span>
              <span className="block text-accent-light">Tu historia.</span>
            </SplitReveal>

            <p className="mt-4 hidden max-w-[30ch] text-[13.5px] leading-relaxed text-text-on-dark/75 md:block">
              Siluetas diseñadas para destacar con naturalidad de día y de
              noche.
            </p>

            <div className="mt-6 md:mt-7">
              <Link
                href="/coleccion"
                className="btn-roll bg-accent-warm text-text-on-dark hover:bg-accent-light hover:text-bg-dark"
              >
                <span className="btn-roll__mask">
                  <span className="btn-roll__line">Explorar colección</span>
                  <span
                    aria-hidden="true"
                    className="btn-roll__line btn-roll__line--ghost"
                  >
                    Explorar colección
                  </span>
                </span>
                <span aria-hidden="true" className="btn-roll__arrow">
                  →
                </span>
              </Link>
            </div>
          </div>

          <div className="order-1 md:order-2 md:col-span-7">
            <div className="relative mx-auto aspect-[4/5] w-full overflow-hidden bg-bg-elevated md:max-w-[500px] lg:max-w-[540px]">
              {EDITORIAL_BANNER_SLIDES.map((slide, idx) => {
                const active = idx === bannerSlideIdx;
                return (
                  <div
                    key={slide.src}
                    aria-hidden={!active}
                    className="absolute inset-0 transition-opacity duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                    style={{ opacity: active ? 1 : 0, zIndex: active ? 2 : 1 }}
                  >
                    <Image
                      src={slide.src}
                      alt={slide.alt}
                      fill
                      sizes="(min-width: 1024px) 540px, (min-width: 768px) 500px, 100vw"
                      className={`object-cover ${slide.pos} brightness-100`}
                    />
                  </div>
                );
              })}

              <button
                type="button"
                onClick={() =>
                  setBannerSlideIdx(
                    (i) => (i + 1) % EDITORIAL_BANNER_SLIDES.length
                  )
                }
                aria-label="Cambiar fotografía editorial"
                className="absolute bottom-3 right-3 z-10 inline-flex h-8 items-center gap-1.5 rounded-full border border-bg-dark/14 bg-bg-surface/92 px-3 text-[10px] font-medium tracking-[0.14em] text-text-primary backdrop-blur-xs transition-[background-color,color,transform] duration-150 hover:bg-bg-dark hover:text-text-on-dark active:scale-[0.96] md:bottom-5 md:right-5 cursor-pointer"
              >
                <span className="tabular-nums">
                  0{bannerSlideIdx + 1} / 0{EDITORIAL_BANNER_SLIDES.length}
                </span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FRANJA DE 3 PILARES EN UNA SOLA FILA (SUBTÍTULO OCULTO EN MÓVIL) */}
      <section
        aria-label="Beneficios de compra Daily Boutique"
        className="border-y border-bg-dark/10 bg-bg-elevated py-5 sm:py-7"
      >
        <div className="container-editorial grid grid-cols-3 divide-x divide-bg-dark/10">
          {TRUST_BENEFITS.map((item) => (
            <div
              key={item.title}
              className="flex flex-col items-center px-2 text-center sm:flex-row sm:items-center sm:justify-center sm:gap-3.5 sm:px-4 sm:text-left"
            >
              <span className="shrink-0 text-accent">{item.icon}</span>
              <div>
                <p className="mt-1.5 text-[9.5px] font-semibold uppercase tracking-[0.1em] text-text-primary sm:mt-0 sm:text-[10.5px] sm:tracking-[0.14em]">
                  {item.title}
                </p>
                <p className="mt-0.5 hidden text-[11.5px] leading-snug text-text-muted sm:block">
                  {item.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. PORTAL DE SCROLL SUAVE — DAILY BOUTIQUE · MI HISTORIA */}
      <section
        id="dailyn-portal"
        ref={zoomSectionRef}
        aria-label="Mi historia — Daily Boutique"
        className="relative h-[230svh] bg-bg-dark text-text-on-dark md:h-[265svh]"
      >
        <div className="sticky top-0 flex h-[100svh] w-full items-center justify-center overflow-hidden">
          <div
            ref={zoomWindowRef}
            className="absolute inset-0 flex items-center justify-center bg-bg-dark will-change-transform"
            style={{ transform: "scale3d(1.08, 1.08, 1)" }}
          >
            {/* Fondo ambiental sutil solo en escritorio para enmarcar el retrato vertical */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/catalog/d12.avif"
              alt=""
              aria-hidden="true"
              width={780}
              height={1200}
              loading="lazy"
              decoding="async"
              className="pointer-events-none absolute inset-0 hidden h-full w-full scale-110 object-cover object-[62%_16%] opacity-25 blur-2xl md:block"
            />
            <div className="relative h-full w-full md:max-w-[680px] lg:max-w-[720px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/catalog/d12.avif"
                alt="Creadora de Daily Boutique — Mi historia"
                width={780}
                height={1200}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-[62%_16%]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 hidden w-24 bg-gradient-to-r from-bg-dark to-transparent md:block"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 hidden w-24 bg-gradient-to-l from-bg-dark to-transparent md:block"
              />
            </div>
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-bg-dark/82 via-bg-dark/45 to-bg-dark/18"
            />
          </div>

          <svg
            ref={zoomSvgMobileRef}
            aria-hidden="true"
            viewBox="0 0 420 840"
            preserveAspectRatio="xMidYMid slice"
            shapeRendering="geometricPrecision"
            className="pointer-events-none absolute inset-0 z-[3] h-full w-full origin-center md:hidden"
          >
            <defs>
              <radialGradient id="daily-veil-grad-m" cx="50%" cy="50%" r="65%">
                <stop offset="0%" stopColor="var(--bg-surface)" />
                <stop offset="100%" stopColor="var(--bg-hero)" />
              </radialGradient>
              <mask id="daily-portal-mask-mobile" maskUnits="userSpaceOnUse">
                <rect width="420" height="840" fill="#ffffff" />
                <text
                  x="210"
                  y="390"
                  fill="#000000"
                  textAnchor="middle"
                  dominantBaseline="central"
                  textRendering="geometricPrecision"
                  style={{
                    fontFamily: "var(--font-instrument), Georgia, serif",
                    fontWeight: 400,
                    fontSize: "58px",
                    letterSpacing: "0.08em",
                  }}
                >
                  DAILY
                </text>
                <text
                  x="210"
                  y="452"
                  fill="#000000"
                  textAnchor="middle"
                  dominantBaseline="central"
                  textRendering="geometricPrecision"
                  style={{
                    fontFamily: "var(--font-instrument), Georgia, serif",
                    fontWeight: 400,
                    fontSize: "52px",
                    letterSpacing: "0.06em",
                  }}
                >
                  BOUTIQUE
                </text>
              </mask>
            </defs>
            <rect
              width="420"
              height="840"
              fill="url(#daily-veil-grad-m)"
              mask="url(#daily-portal-mask-mobile)"
            />
          </svg>

          <svg
            ref={zoomSvgDesktopRef}
            aria-hidden="true"
            viewBox="0 0 1600 900"
            preserveAspectRatio="xMidYMid slice"
            shapeRendering="geometricPrecision"
            className="pointer-events-none absolute inset-0 z-[3] hidden h-full w-full origin-center md:block"
          >
            <defs>
              <radialGradient id="daily-veil-grad-d" cx="50%" cy="50%" r="68%">
                <stop offset="0%" stopColor="var(--bg-surface)" />
                <stop offset="100%" stopColor="var(--bg-hero)" />
              </radialGradient>
              <mask id="daily-portal-mask-desktop" maskUnits="userSpaceOnUse">
                <rect width="1600" height="900" fill="#ffffff" />
                <text
                  x="800"
                  y="382"
                  fill="#000000"
                  textAnchor="middle"
                  dominantBaseline="central"
                  textRendering="geometricPrecision"
                  style={{
                    fontFamily: "var(--font-instrument), Georgia, serif",
                    fontWeight: 400,
                    fontSize: "162px",
                    letterSpacing: "0.08em",
                  }}
                >
                  DAILY
                </text>
                <text
                  x="800"
                  y="534"
                  fill="#000000"
                  textAnchor="middle"
                  dominantBaseline="central"
                  textRendering="geometricPrecision"
                  style={{
                    fontFamily: "var(--font-instrument), Georgia, serif",
                    fontWeight: 400,
                    fontSize: "148px",
                    letterSpacing: "0.06em",
                  }}
                >
                  BOUTIQUE
                </text>
              </mask>
            </defs>
            <rect
              width="1600"
              height="900"
              fill="url(#daily-veil-grad-d)"
              mask="url(#daily-portal-mask-desktop)"
            />
          </svg>

          <div
            ref={zoomVeilDecorRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[5] flex flex-col items-center justify-between px-6 pt-24 pb-16 text-text-primary md:py-24"
          >
            <div className="flex flex-col items-center gap-3 text-center">
              <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-text-secondary">
                Mi historia · La creadora
              </span>
              <span className="h-7 w-px bg-bg-dark/20" />
            </div>

            <div className="flex flex-col items-center gap-2.5 text-center">
              <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-text-secondary">
                Detrás de cada prenda
              </span>
              <p className="font-serif text-[18px] font-normal uppercase tracking-[0.06em] text-text-primary sm:text-[22px]">
                Mi historia
              </p>
              <span className="mt-1 text-[9.5px] font-medium uppercase tracking-[0.2em] text-text-muted">
                Desliza ↓
              </span>
            </div>
          </div>

          <div
            ref={zoomContentRef}
            className="relative z-10 mx-auto max-w-[640px] px-6 text-center will-change-transform"
            style={{
              opacity: 0,
              transform: "translate3d(0, 24px, 0) scale(0.98)",
            }}
          >
            <p className="text-[10.5px] font-medium uppercase tracking-[0.22em] text-accent-light">
              Mi historia · Daily Boutique
            </p>
            <h2 className="display-l mt-2 uppercase text-text-on-dark">
              Moda pensada para sentirse propia.
            </h2>
            <p className="mx-auto mt-3.5 max-w-[46ch] text-[13.5px] leading-relaxed text-text-on-dark/90 sm:text-[15px]">
              Daily Boutique nació de la pasión de su creadora por elegir cada
              pieza como si fuera para su propio clóset: siluetas que favorecen,
              telas con caída real y asesoría cercana en cada pedido, sin
              filtros ni intermediarios.
            </p>
            <div className="mt-6 flex justify-center">
              <Link
                href="/coleccion"
                className="btn-roll bg-bg-surface text-text-primary hover:bg-accent-warm hover:text-text-on-dark"
              >
                <span className="btn-roll__mask">
                  <span className="btn-roll__line">Conocer la colección</span>
                  <span
                    aria-hidden="true"
                    className="btn-roll__line btn-roll__line--ghost"
                  >
                    Conocer la colección
                  </span>
                </span>
                <span aria-hidden="true" className="btn-roll__arrow">
                  →
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. SECCIÓN DE CIERRE CLARA MINIMALISTA ANTES DEL FOOTER OSCURO */}
      <section
        id="atelier-cierre"
        aria-label="Explora por silueta y asesoría de talla"
        className="border-t border-bg-dark/8 bg-bg-primary py-14 text-text-primary md:py-22"
      >
        <div className="container-editorial">
          <SplitReveal
            as="h2"
            className="serif-section text-center text-text-primary"
          >
            Explora por silueta
          </SplitReveal>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {categoryTiles.map((tile) => (
              <Link key={tile.title} href={tile.href} className="group block">
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-bg-elevated">
                  <Image
                    src={tile.image}
                    alt={tile.title}
                    fill
                    sizes="(min-width: 1024px) 23vw, 47vw"
                    className={`object-cover ${tile.objectPosition} transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]`}
                  />
                </div>
                <div className="mt-2.5 flex items-baseline justify-between gap-2 border-b border-bg-dark/10 pb-2">
                  <h3 className="font-serif text-[17px] font-normal uppercase leading-none text-text-primary transition-colors group-hover:text-accent sm:text-[20px]">
                    {tile.title}
                  </h3>
                  <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-text-muted tabular-nums">
                    {tile.count} →
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* Concierge arquitectónico minimalista */}
          <div className="mt-12 flex flex-col gap-5 border-t border-bg-dark/12 pt-9 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-[10.5px] font-medium uppercase tracking-[0.2em] text-accent">
                Asesoría personalizada
              </p>
              <SplitReveal
                as="h3"
                className="mt-1.5 font-serif text-[20px] font-normal uppercase leading-tight text-text-primary sm:text-[25px]"
              >
                ¿Dudas con tu talla?
              </SplitReveal>
              <p className="mt-1.5 hidden max-w-[44ch] text-[13.5px] text-text-secondary md:block">
                Validamos medidas y disponibilidad contigo en minutos antes de
                despachar tu pedido.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={conciergeWaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-roll w-full justify-center bg-bg-dark text-text-on-dark hover:bg-accent sm:w-auto"
              >
                <span className="btn-roll__mask">
                  <span className="btn-roll__line">
                    Consultar por WhatsApp
                  </span>
                  <span
                    aria-hidden="true"
                    className="btn-roll__line btn-roll__line--ghost"
                  >
                    Consultar por WhatsApp
                  </span>
                </span>
                <span aria-hidden="true" className="btn-roll__arrow">
                  →
                </span>
              </a>

              <Link
                href="/preguntas#tallas"
                className="inline-flex h-[44px] w-full items-center justify-center rounded-[2px] border border-bg-dark/18 px-5 text-[10.5px] font-semibold uppercase tracking-[0.15em] text-text-primary transition-[background-color,color,border-color,transform] duration-150 hover:border-bg-dark hover:bg-bg-dark hover:text-text-on-dark active:scale-[0.97] sm:w-auto"
              >
                Guía de tallas
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
