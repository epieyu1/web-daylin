"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { RAIL_GARMENTS, type RailGarment } from "@/content/rail-data";
import { useBag } from "./BagContext";
import { CatalogProductCard } from "./CatalogProductCard";

type CategoryFilter = "Todo" | "Tops" | "Corsés" | "Blusas" | "Conjuntos & Vestidos";

const EDITORIAL_STYLES = [
  {
    id: "noche",
    index: "01",
    chip: "Noche · Brillo",
    headline: "Malla metálica y pedrería",
    detail: "Prendas protagonistas pensadas para salidas nocturnas y eventos.",
    image: "/images/catalog/d01.avif",
    filter: "Tops" as CategoryFilter,
  },
  {
    id: "estructura",
    index: "02",
    chip: "Corsés",
    headline: "Encaje floral y varillas",
    detail: "Estructura definida con terminaciones limpias en cada detalle.",
    image: "/images/catalog/d03.avif",
    filter: "Corsés" as CategoryFilter,
  },
  {
    id: "editorial",
    index: "03",
    chip: "Editorial",
    headline: "Sastrería y satén fluido",
    detail: "Conjuntos de impacto y blusas en satén para elevar tu diario.",
    image: "/images/catalog/d06.avif",
    filter: "Conjuntos & Vestidos" as CategoryFilter,
  },
] as const;

const CATEGORY_CARDS: Array<{
  id: string;
  label: string;
  image: string;
  filter: CategoryFilter;
}> = [
  {
    id: "tops",
    label: "Tops",
    image: "/images/catalog/d01.avif",
    filter: "Tops",
  },
  {
    id: "corses",
    label: "Corsés",
    image: "/images/catalog/d03.avif",
    filter: "Corsés",
  },
  {
    id: "blusas",
    label: "Blusas",
    image: "/images/catalog/d08.avif",
    filter: "Blusas",
  },
  {
    id: "conjuntos",
    label: "Conjuntos & Vestidos",
    image: "/images/catalog/d06.avif",
    filter: "Conjuntos & Vestidos",
  },
];

export function InteractiveScrollShowcase() {
  const { addItem, buyNow } = useBag();

  const [activeFilter, setActiveFilter] = useState<CategoryFilter>("Todo");
  const [showAllProducts, setShowAllProducts] = useState(false);
  const [editorialIdx, setEditorialIdx] = useState(0);

  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const zoomSectionRef = useRef<HTMLElement>(null);
  const zoomWindowRef = useRef<HTMLDivElement>(null);
  const zoomSvgDesktopRef = useRef<SVGSVGElement>(null);
  const zoomSvgMobileRef = useRef<SVGSVGElement>(null);
  const zoomVeilDecorRef = useRef<HTMLDivElement>(null);
  const zoomContentRef = useRef<HTMLDivElement>(null);

  // Portal Tipográfico DAILYN BUTI con foto d12.avif al hacer scroll
  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const smoothstep = (edge0: number, edge1: number, x: number) => {
      const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
      return t * t * (3 - 2 * t);
    };

    let rafId = 0;
    let targetP = 0;
    let smoothP = 0;
    let lastTs = performance.now();

    const applyPortal = (p: number) => {
      const zoomT = Math.max(0, Math.min(1, p / 0.5));
      const portalScale = 1 + Math.pow(zoomT, 2.0) * 18;
      const veilOpacity = 1 - smoothstep(0.24, 0.48, p);
      const photoT = smoothstep(0.08, 0.7, p);
      const contentT = smoothstep(0.46, 0.74, p);

      if (zoomWindowRef.current) {
        const bgScale = 1.06 - photoT * 0.06;
        const brightness = 0.78 - photoT * 0.22;
        zoomWindowRef.current.style.transform = `scale3d(${bgScale.toFixed(3)}, ${bgScale.toFixed(3)}, 1)`;
        zoomWindowRef.current.style.filter = `brightness(${brightness.toFixed(3)})`;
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
        const decorOpacity = 1 - smoothstep(0.05, 0.24, p);
        zoomVeilDecorRef.current.style.opacity = decorOpacity.toFixed(3);
      }
      if (zoomContentRef.current) {
        const y = (1 - contentT) * 28;
        const cScale = 0.97 + contentT * 0.03;
        zoomContentRef.current.style.opacity = contentT.toFixed(3);
        zoomContentRef.current.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) scale(${cScale.toFixed(3)})`;
      }
    };

    const readTarget = () => {
      if (!zoomSectionRef.current) return;
      const rect = zoomSectionRef.current.getBoundingClientRect();
      const totalScroll = Math.max(1, rect.height - window.innerHeight);
      const scrolled = Math.max(0, Math.min(totalScroll, -rect.top));
      targetP = scrolled / totalScroll;
    };

    const tick = (now: number) => {
      rafId = 0;
      const dtSec = Math.min(0.08, Math.max(0.004, (now - lastTs) / 1000));
      lastTs = now;
      if (reduced || Math.abs(targetP - smoothP) > 0.45) {
        smoothP = targetP;
      } else {
        const alpha = 1 - Math.exp(-10 * dtSec);
        smoothP += (targetP - smoothP) * alpha;
      }
      applyPortal(smoothP);
      if (!reduced && Math.abs(targetP - smoothP) > 0.0005) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const onScroll = () => {
      readTarget();
      if (!rafId) {
        lastTs = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    readTarget();
    smoothP = targetP;
    applyPortal(smoothP);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const filteredProducts = useMemo(() => {
    if (activeFilter === "Todo") return RAIL_GARMENTS;
    if (activeFilter === "Conjuntos & Vestidos") {
      return RAIL_GARMENTS.filter(
        (p) => p.category === "Conjuntos" || p.category === "Vestidos"
      );
    }
    return RAIL_GARMENTS.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  const visibleProducts =
    activeFilter === "Todo" && !showAllProducts
      ? filteredProducts.slice(0, 5)
      : filteredProducts;

  const handleOrderProduct = (g: RailGarment) => {
    const preferredSize =
      g.variants.find((v) => v.available && v.size === "M")?.size ??
      g.variants.find((v) => v.available)?.size ??
      "M";
    buyNow(g, preferredSize, 1);
  };

  const handleAddProductToBag = (g: RailGarment) => {
    const preferredSize =
      g.variants.find((v) => v.available && v.size === "M")?.size ??
      g.variants.find((v) => v.available)?.size ??
      "M";
    addItem(g, preferredSize, 1);
  };

  const activeEditorial = EDITORIAL_STYLES[editorialIdx];

  const handleCategoryClick = (filter: CategoryFilter) => {
    setActiveFilter(filter);
    setShowAllProducts(true);
    document.getElementById("tienda")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim() || !newsletterEmail.includes("@")) return;
    setNewsletterSubscribed(true);
    setNewsletterEmail("");
  };

  return (
    <div>
      {/* 1. COMPRA POR CATEGORÍA */}
      <section
        id="categorias"
        aria-label="Compra por categoría"
        className="scroll-mt-20 bg-[#F4ECE4]/65 px-5 py-14 sm:px-8 md:py-20"
      >
        <div className="mx-auto max-w-[1360px]">
          <div className="flex flex-wrap items-end justify-between gap-4 pb-8">
            <div>
              <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#6E6765]">
                Compra por categoría
              </p>
              <h2 className="font-display mt-1.5 text-[34px] font-normal leading-[1.08] tracking-[-0.015em] text-[#0F0F0F] sm:text-[40px]">
                Encuentra tu estilo ideal
              </h2>
            </div>

            <Link
              href="/tienda"
              className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0F0F0F] transition-colors hover:text-[#B01E1A]"
            >
              <span>Ver todas las categorías</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {CATEGORY_CARDS.map((card) => (
              <button
                key={card.id}
                type="button"
                onClick={() => handleCategoryClick(card.filter)}
                className="group relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#DECCBF] text-left transition-shadow duration-300 hover:shadow-[0_14px_30px_-14px_rgba(15,15,15,0.22)] cursor-pointer"
              >
                <Image
                  src={card.image}
                  alt={card.label}
                  fill
                  sizes="(min-width: 1024px) 23vw, (min-width: 640px) 24vw, 46vw"
                  className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0F0F0F]/75 via-[#0F0F0F]/25 to-transparent"
                />
                <div className="absolute inset-x-4 bottom-3.5 text-[#F4ECE4]">
                  <span className="block font-display text-[20px] leading-tight sm:text-[22px]">
                    {card.label}
                  </span>
                  <span className="mt-1 inline-flex items-center gap-1 text-[11.5px] font-medium text-[#F4ECE4]/85">
                    <span>Explorar</span>
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:translate-x-0.5"
                    >
                      →
                    </span>
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 2. OPCIONES DE OFERTA Y NUEVOS INGRESOS (2 TARJETAS LADO A LADO COMO LA REFERENCIA) */}
      <section
        id="ofertas"
        aria-label="Selección destacada y nuevos ingresos"
        className="bg-[#E9DFD6] px-5 pt-12 pb-6 sm:px-8 md:pt-16"
      >
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-5 md:grid-cols-2">
          {/* Tarjeta izquierda: Selección destacada / Oferta especial */}
          <div className="grid grid-cols-12 overflow-hidden rounded-2xl bg-[#F4ECE4] shadow-xs">
            <div className="col-span-7 flex flex-col justify-center p-6 sm:p-8">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#B01E1A]">
                Selección especial
              </p>
              <h2 className="font-display mt-2 text-[28px] leading-[1.06] text-[#0F0F0F] sm:text-[34px]">
                Tops &amp; Corsés de Temporada
              </h2>
              <p className="mt-2 text-[12.5px] leading-relaxed text-[#4A4545]">
                Piezas estructuradas y metálicas listas para envío inmediato.
              </p>
              <div className="mt-5">
                <button
                  type="button"
                  onClick={() => handleCategoryClick("Corsés")}
                  className="btn-primary"
                >
                  Ver selección →
                </button>
              </div>
            </div>
            <div className="relative col-span-5 min-h-[230px] bg-[#DECCBF]/50">
              <Image
                src="/images/catalog/d03.avif"
                alt="Corsé Encaje Romántico — Dailyn Boutique"
                fill
                sizes="(min-width: 768px) 20vw, 40vw"
                className="object-cover object-top"
              />
            </div>
          </div>

          {/* Tarjeta derecha: Nuevos ingresos */}
          <div className="grid grid-cols-12 overflow-hidden rounded-2xl bg-[#F4ECE4] shadow-xs">
            <div className="col-span-7 flex flex-col justify-center p-6 sm:p-8">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E6765]">
                Nuevos ingresos
              </p>
              <h2 className="font-display mt-2 text-[28px] leading-[1.06] text-[#0F0F0F] sm:text-[34px]">
                Estilos recién llegados
              </h2>
              <p className="mt-2 text-[12.5px] leading-relaxed text-[#4A4545]">
                Blusas en satén luminoso y conjuntos sastre para cada ocasión.
              </p>
              <div className="mt-5">
                <Link href="/coleccion" className="btn-primary">
                  Explorar lo nuevo →
                </Link>
              </div>
            </div>
            <div className="relative col-span-5 min-h-[230px] bg-[#DECCBF]/50">
              <Image
                src="/images/catalog/d08.avif"
                alt="Blusa Satén Mostaza — Dailyn Boutique"
                fill
                sizes="(min-width: 768px) 20vw, 40vw"
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. COLECCIÓN DESTACADA / MÁS VENDIDOS */}
      <section
        id="tienda"
        aria-label="Colección destacada y compra directa"
        className="scroll-mt-20 bg-[#E9DFD6] px-5 pt-10 pb-16 sm:px-8 md:pb-20"
      >
        <div className="mx-auto max-w-[1360px]">
          <div className="flex flex-col justify-between gap-4 border-b border-[#0F0F0F]/10 pb-5 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#6E6765]">
                Colección destacada
              </p>
              <h2 className="font-display mt-1 text-[34px] leading-[1.06] tracking-[-0.02em] text-[#0F0F0F] sm:text-[40px]">
                Más Vendidos
              </h2>
              <p className="mt-1 text-[13px] text-[#4A4545]">
                Las 12 piezas disponibles de nuestra temporada listas para envío.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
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
                    onClick={() => {
                      setActiveFilter(tab);
                      setShowAllProducts(tab !== "Todo");
                    }}
                    className={`rounded-full px-3.5 py-1.5 text-[12px] font-medium transition-colors cursor-pointer ${
                      active
                        ? "bg-[#0F0F0F] text-[#F4ECE4]"
                        : "bg-[#F4ECE4] text-[#4A4545] hover:bg-[#DECCBF]"
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}

              <Link
                href="/tienda"
                className="ml-2 inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#0F0F0F] transition-colors hover:text-[#B01E1A]"
              >
                <span>Ver tienda</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 lg:grid-cols-5 lg:gap-x-5">
            {visibleProducts.map((garment) => (
              <CatalogProductCard
                key={garment.id}
                garment={garment}
                onOrder={handleOrderProduct}
                onAddToBag={handleAddProductToBag}
              />
            ))}
          </div>

          {activeFilter === "Todo" && filteredProducts.length > 5 && (
            <div className="mt-9 flex justify-center">
              <button
                type="button"
                onClick={() => setShowAllProducts((v) => !v)}
                className="min-h-[40px] rounded-full bg-[#F4ECE4] px-6 text-[12.5px] font-semibold text-[#0F0F0F] transition-colors hover:bg-[#DECCBF] cursor-pointer"
              >
                {showAllProducts
                  ? "Mostrar selección principal (5)"
                  : `Ver todas las piezas (${filteredProducts.length})`}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 4. EDICIÓN DÍA & NOCHE */}
      <section
        id="edicion-editorial"
        aria-label="Edición Día y Noche Dailyn Boutique"
        className="bg-[#E9DFD6] pb-14 lg:px-8 lg:pb-24"
      >
        <div className="relative min-h-[540px] w-full overflow-hidden bg-[#0F0F0F] text-[#F4ECE4] lg:hidden">
          {EDITORIAL_STYLES.map((styleItem, idx) => {
            const active = idx === editorialIdx;
            return (
              <div
                key={styleItem.id}
                aria-hidden={!active}
                className="absolute inset-0 transition-[clip-path,transform,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  clipPath: active
                    ? "inset(0% 0% 0% 0%)"
                    : "inset(0% 0% 100% 0%)",
                  transform: active ? "scale(1)" : "scale(1.05)",
                  opacity: active ? 1 : 0.35,
                  zIndex: active ? 2 : 1,
                }}
              >
                <Image
                  src={styleItem.image}
                  alt={`${styleItem.chip} — ${styleItem.headline}`}
                  fill
                  sizes="100vw"
                  className="object-cover object-top"
                />
              </div>
            );
          })}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[3] bg-gradient-to-b from-[#0F0F0F]/55 via-[#0F0F0F]/15 to-[#0F0F0F]/92"
          />

          <div className="relative z-10 flex items-center justify-between gap-2 px-4 pt-5">
            <div
              role="tablist"
              aria-label="Explorar estilos de Dailyn Boutique"
              className="inline-flex items-center gap-1 rounded-full border border-[#F4ECE4]/16 bg-[#0F0F0F]/55 p-1 backdrop-blur-md"
            >
              {EDITORIAL_STYLES.map((styleItem, idx) => {
                const active = idx === editorialIdx;
                return (
                  <button
                    key={styleItem.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setEditorialIdx(idx)}
                    className={`rounded-full px-3 py-1.5 text-[11px] font-medium transition-colors cursor-pointer ${
                      active
                        ? "bg-[#F4ECE4] text-[#0F0F0F]"
                        : "text-[#F4ECE4]/82 hover:text-[#F4ECE4]"
                    }`}
                  >
                    {styleItem.chip}
                  </button>
                );
              })}
            </div>

            <span className="font-mono text-[10.5px] tracking-[0.14em] text-[#F4ECE4]/80 tabular-nums">
              {activeEditorial.index}/0{EDITORIAL_STYLES.length}
            </span>
          </div>

          <div className="relative z-10 mt-64 px-5 pb-7 pt-10">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#F4ECE4]/72">
              Edición Día &amp; Noche · {activeEditorial.headline}
            </p>
            <h2 className="font-display mt-1.5 text-[34px] font-normal leading-[1.06] tracking-[-0.015em] text-[#F4ECE4]">
              Diseño único en cada look
            </h2>
            <p className="mt-2 max-w-[34ch] text-[13px] leading-relaxed text-[#F4ECE4]/82">
              {activeEditorial.detail}
            </p>

            <div className="mt-5 flex items-center gap-3">
              <button
                type="button"
                onClick={() => handleCategoryClick(activeEditorial.filter)}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full bg-[#F4ECE4] px-5 text-[12.5px] font-semibold text-[#0F0F0F] transition-colors hover:bg-[#DECCBF] cursor-pointer"
              >
                <span>Ver esta línea</span>
                <span aria-hidden="true">→</span>
              </button>
              <Link
                href="/coleccion"
                className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#F4ECE4]/28 px-4 text-[12px] font-medium text-[#F4ECE4] transition-colors hover:bg-[#F4ECE4]/10"
              >
                Catálogo
              </Link>
            </div>
          </div>
        </div>

        <div className="mx-auto hidden max-w-[1360px] lg:block">
          <div className="grid grid-cols-12 overflow-hidden rounded-2xl bg-[#0F0F0F] text-[#F4ECE4]">
            <div className="col-span-5 flex flex-col justify-center p-12">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#F4ECE4]/65">
                Edición Día &amp; Noche
              </p>
              <h2 className="font-display mt-2 text-[40px] font-normal leading-[1.08] tracking-[-0.015em] text-[#F4ECE4]">
                Diseño único en cada detalle
              </h2>
              <p className="mt-3 max-w-[38ch] text-[13.5px] leading-relaxed text-[#F4ECE4]/75">
                Tops metálicos, corsés en encaje, satén luminoso y conjuntos
                sastre listos para entrega por tallas con envío nacional.
              </p>
              <div className="mt-6 flex items-center gap-4">
                <Link
                  href="/tienda"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#F4ECE4] px-5 text-[13px] font-semibold text-[#0F0F0F] transition-colors hover:bg-[#DECCBF]"
                >
                  <span>Explorar colección</span>
                  <span aria-hidden="true">→</span>
                </Link>
                <Link
                  href="/envios"
                  className="text-[12.5px] font-medium text-[#F4ECE4]/80 underline underline-offset-4 transition-colors hover:text-[#F4ECE4]"
                >
                  Ver envíos nacionales
                </Link>
              </div>
            </div>

            <div className="col-span-7 grid min-h-[320px] grid-cols-3">
              <div className="relative overflow-hidden bg-[#1D1B1A]">
                <Image
                  src="/images/catalog/d01.avif"
                  alt="Top Malla Dorada Dailyn Boutique"
                  fill
                  sizes="20vw"
                  className="object-cover object-top"
                />
              </div>
              <div className="relative overflow-hidden bg-[#262220]">
                <Image
                  src="/images/catalog/d05.avif"
                  alt="Vestido Corsé Pedrería Dailyn Boutique"
                  fill
                  sizes="20vw"
                  className="object-cover object-top"
                />
              </div>
              <div className="relative overflow-hidden bg-[#2E2926]">
                <Image
                  src="/images/catalog/d06.avif"
                  alt="Conjunto Sastre Carmín Dailyn Boutique"
                  fill
                  sizes="20vw"
                  className="object-cover object-top brightness-90"
                />
                <div className="absolute inset-0 flex items-center justify-center p-3">
                  <div className="rounded-lg bg-[#F4ECE4]/95 px-3.5 py-4 text-center text-[#0F0F0F] shadow-lg">
                    <p className="font-display text-[17px] tracking-[0.06em] uppercase">
                      Dailyn Boutique
                    </p>
                    <p className="mt-1 font-mono text-[8.5px] uppercase tracking-[0.14em] text-[#6E6765]">
                      Colombia
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. PORTAL TIPOGRÁFICO DAILYN BUTI */}
      <section
        id="dailyn-portal"
        ref={zoomSectionRef}
        aria-label="Universo Dailyn Boutique"
        className="relative h-[190svh] bg-[#0F0F0F] text-[#F4ECE4] md:h-[235svh]"
      >
        <div className="sticky top-0 flex h-[100svh] w-full items-center justify-center overflow-hidden">
          <div
            ref={zoomWindowRef}
            className="absolute inset-0 bg-[#0F0F0F] will-change-transform"
            style={{
              transform: "scale3d(1.06, 1.06, 1)",
              filter: "brightness(0.78)",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/catalog/d12.avif"
              alt=""
              aria-hidden="true"
              width={780}
              height={1200}
              loading="lazy"
              decoding="async"
              className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover object-center opacity-45 blur-2xl"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/catalog/d12.avif"
              alt="Top Halter Coral — Dailyn Boutique"
              width={780}
              height={1200}
              loading="lazy"
              decoding="async"
              className="relative z-[1] h-full w-full object-contain object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 z-[2] bg-gradient-to-t from-[#0F0F0F]/75 via-[#0F0F0F]/28 to-[#0F0F0F]/45"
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
              <radialGradient id="dailyn-veil-grad-m" cx="50%" cy="50%" r="65%">
                <stop offset="0%" stopColor="#F4ECE4" />
                <stop offset="100%" stopColor="#DECCBF" />
              </radialGradient>
              <mask id="dailyn-portal-mask-mobile" maskUnits="userSpaceOnUse">
                <rect width="420" height="840" fill="#ffffff" />
                <text
                  x="210"
                  y="420"
                  fill="#000000"
                  textAnchor="middle"
                  dominantBaseline="central"
                  textRendering="geometricPrecision"
                  style={{
                    fontFamily: "var(--font-jakarta), system-ui, sans-serif",
                    fontWeight: 600,
                    fontSize: "44px",
                    letterSpacing: "0.04em",
                  }}
                >
                  DAILYN BUTI
                </text>
              </mask>
            </defs>
            <rect
              width="420"
              height="840"
              fill="url(#dailyn-veil-grad-m)"
              mask="url(#dailyn-portal-mask-mobile)"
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
              <radialGradient id="dailyn-veil-grad-d" cx="50%" cy="50%" r="68%">
                <stop offset="0%" stopColor="#F4ECE4" />
                <stop offset="100%" stopColor="#DECCBF" />
              </radialGradient>
              <mask id="dailyn-portal-mask-desktop" maskUnits="userSpaceOnUse">
                <rect width="1600" height="900" fill="#ffffff" />
                <text
                  x="800"
                  y="450"
                  fill="#000000"
                  textAnchor="middle"
                  dominantBaseline="central"
                  textRendering="geometricPrecision"
                  style={{
                    fontFamily: "var(--font-jakarta), system-ui, sans-serif",
                    fontWeight: 600,
                    fontSize: "165px",
                    letterSpacing: "0.04em",
                  }}
                >
                  DAILYN BUTI
                </text>
              </mask>
            </defs>
            <rect
              width="1600"
              height="900"
              fill="url(#dailyn-veil-grad-d)"
              mask="url(#dailyn-portal-mask-desktop)"
            />
          </svg>

          <div
            ref={zoomVeilDecorRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[5] flex flex-col items-center justify-between px-6 pt-24 pb-16 text-[#0F0F0F] transition-opacity duration-200 md:py-24"
          >
            <div className="flex flex-col items-center gap-3 text-center">
              <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#4A4545]">
                Colombia · Envíos Nacionales
              </span>
              <span className="h-7 w-px bg-[#0F0F0F]/20" />
            </div>

            <div className="flex flex-col items-center gap-3 text-center">
              <div className="flex items-center gap-3.5">
                <span className="h-px w-8 bg-[#0F0F0F]/25 sm:w-12" />
                <span className="font-mono text-[10.5px] uppercase tracking-[0.24em] text-[#0F0F0F]/80">
                  Moda Femenina
                </span>
                <span className="h-px w-8 bg-[#0F0F0F]/25 sm:w-12" />
              </div>
              <p className="font-display text-[19px] tracking-[-0.01em] text-[#4A4545] sm:text-[21px]">
                Dailyn Boutique
              </p>
              <span className="mt-1 font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#6E6765]">
                Desliza para descubrir ↓
              </span>
            </div>
          </div>

          <div
            ref={zoomContentRef}
            className="relative z-10 mx-auto max-w-[720px] px-6 text-center will-change-transform"
            style={{
              opacity: 0,
              transform: "translate3d(0, 28px, 0) scale(0.97)",
            }}
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#F4ECE4]/80">
              Dailyn Boutique · Colombia
            </p>
            <h2 className="display-l mt-3 text-[#F4ECE4] drop-shadow-xs">
              Piezas pensadas para brillar sin esfuerzo
            </h2>
            <p className="mx-auto mt-4 max-w-[44ch] text-[14px] leading-relaxed text-[#F4ECE4]/90 sm:text-[15px]">
              Descubre tops metálicos, corsés estructurados, blusas en satén y
              conjuntos listos para envío a todo el país.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/coleccion"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#F4ECE4] px-6 text-[13px] font-semibold text-[#0F0F0F] transition-colors hover:bg-[#DECCBF]"
              >
                <span>Ver colección completa</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. BANDA NEWSLETTER */}
      <section
        id="newsletter"
        aria-label="Suscríbete a novedades de Dailyn Boutique"
        className="relative overflow-hidden bg-[#DECCBF]/55 px-5 py-12 sm:px-8 md:py-14"
      >
        <svg
          aria-hidden="true"
          width="110"
          height="110"
          viewBox="0 0 110 110"
          fill="none"
          className="pointer-events-none absolute -bottom-3 left-2 text-[#0F0F0F]/10 sm:left-8"
        >
          <path
            d="M18 102 C34 74, 48 48, 76 16"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M42 64 C24 58, 18 44, 30 36 C42 40, 46 52, 42 64Z"
            stroke="currentColor"
            strokeWidth="1.1"
          />
          <path
            d="M54 46 C70 42, 82 48, 78 60 C64 62, 56 54, 54 46Z"
            stroke="currentColor"
            strokeWidth="1.1"
          />
        </svg>

        <div className="relative z-10 mx-auto flex max-w-[1360px] flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-[28px] leading-tight tracking-[-0.02em] text-[#0F0F0F] sm:text-[32px]">
              Únete a nuestra lista
            </h2>
            <p className="mt-1.5 max-w-[44ch] text-[13px] leading-relaxed text-[#4A4545]">
              Sé la primera en conocer nuevos ingresos, colecciones de temporada
              y disponibilidad por talla.
            </p>
          </div>

          <div className="w-full md:w-auto">
            {newsletterSubscribed ? (
              <p className="rounded-lg bg-[#F4ECE4] px-5 py-3 text-[13px] font-medium text-[#0F0F0F] shadow-xs">
                ¡Listo! Quedaste registrada para recibir nuestras novedades.
              </p>
            ) : (
              <form
                onSubmit={handleNewsletterSubmit}
                className="flex w-full flex-col gap-2 sm:flex-row md:w-[440px]"
              >
                <label htmlFor="newsletter-email" className="sr-only">
                  Tu correo electrónico
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Tu correo electrónico"
                  className="min-h-[44px] flex-1 rounded-lg bg-[#F4ECE4] px-4 text-[13px] text-[#0F0F0F] shadow-xs outline-none ring-1 ring-[#0F0F0F]/10 placeholder:text-[#6E6765] focus:ring-[#0F0F0F]"
                />
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-lg bg-[#0F0F0F] px-5 text-[12.5px] font-semibold text-[#F4ECE4] transition-colors hover:bg-[#B01E1A] cursor-pointer"
                >
                  <span>Suscribirme</span>
                  <span aria-hidden="true">→</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
