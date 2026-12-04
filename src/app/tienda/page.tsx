"use client";

import Link from "next/link";
import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { RAIL_GARMENTS, type RailGarment } from "@/content/rail-data";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { useBag } from "@/components/store/BagContext";
import { CatalogProductCard } from "@/components/store/CatalogProductCard";

const CATEGORY_FILTERS = [
  "Todo",
  "Tops",
  "Corsés",
  "Blusas",
  "Conjuntos",
  "Vestidos",
] as const;
type CategoryOption = (typeof CATEGORY_FILTERS)[number];

function parseCategoryParam(raw: string | null): CategoryOption {
  if (!raw) return "Todo";
  const normalized = raw.trim().toLowerCase();
  if (normalized === "tops") return "Tops";
  if (normalized === "corsés" || normalized === "corses") return "Corsés";
  if (normalized === "blusas") return "Blusas";
  if (normalized === "conjuntos") return "Conjuntos";
  if (normalized === "vestidos") return "Vestidos";
  return "Todo";
}

function TiendaContent() {
  const searchParams = useSearchParams();
  const initialCategory = parseCategoryParam(searchParams.get("categoria"));

  const [activeCategory, setActiveCategory] =
    useState<CategoryOption>(initialCategory);
  const [sortBy, setSortBy] = useState<"featured" | "asc" | "desc">("featured");

  const { addItem, buyNow, totalCount } = useBag();

  const filtered = useMemo(() => {
    const byCat =
      activeCategory === "Todo"
        ? RAIL_GARMENTS
        : RAIL_GARMENTS.filter((g) => g.category === activeCategory);

    return [...byCat].sort((a, b) => {
      if (sortBy === "asc") return a.priceAmount - b.priceAmount;
      if (sortBy === "desc") return b.priceAmount - a.priceAmount;
      return 0;
    });
  }, [activeCategory, sortBy]);

  const handleOrder = (g: RailGarment) => {
    const preferredSize =
      g.variants.find((v) => v.available && v.size === "M")?.size ??
      g.variants.find((v) => v.available)?.size ??
      "M";
    buyNow(g, preferredSize, 1);
  };

  const handleAddToBag = (g: RailGarment) => {
    const preferredSize =
      g.variants.find((v) => v.available && v.size === "M")?.size ??
      g.variants.find((v) => v.available)?.size ??
      "M";
    addItem(g, preferredSize, 1);
  };

  return (
    <main className="flex-1 px-5 pt-24 pb-20 sm:px-8 sm:pt-28">
      <div className="mx-auto max-w-[1360px]">
        <div className="flex flex-col justify-between gap-4 border-b border-[#0F0F0F]/10 pb-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#6E6765]">
              Tienda completa · Dailyn Boutique
            </p>
            <h1 className="font-display mt-1.5 text-[36px] font-normal leading-[1.06] tracking-[-0.015em] sm:text-[46px]">
              Todas las prendas
            </h1>
            <p className="mt-2 max-w-[54ch] text-[13.5px] leading-relaxed text-[#4A4545]">
              Tops, corsés estructurados, blusas en satén, conjuntos y vestidos
              listos para envío nacional en tallas XS a L.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/bolsa"
              className="inline-flex min-h-[38px] items-center gap-2 rounded-full border border-[#0F0F0F]/16 bg-[#F4ECE4] px-4 text-[12px] font-medium text-[#0F0F0F] transition-colors hover:bg-[#DECCBF]"
            >
              <span>Mi bolsa</span>
              <span className="rounded-full bg-[#0F0F0F] px-1.5 py-0.5 font-mono text-[10px] leading-none text-[#F4ECE4] tabular-nums">
                {totalCount}
              </span>
            </Link>
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#6E6765] tabular-nums">
              {filtered.length} {filtered.length === 1 ? "pieza" : "piezas"}
            </span>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="group"
            aria-label="Filtrar por categoría"
            className="no-scrollbar flex gap-1.5 overflow-x-auto"
          >
            {CATEGORY_FILTERS.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`min-h-[36px] shrink-0 rounded-full px-4 text-[12px] font-medium transition-colors cursor-pointer ${
                    active
                      ? "bg-[#0F0F0F] text-[#F4ECE4]"
                      : "bg-[#F4ECE4] text-[#4A4545] hover:bg-[#DECCBF]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <select
            aria-label="Ordenar productos"
            value={sortBy}
            onChange={(e) =>
              setSortBy(e.target.value as "featured" | "asc" | "desc")
            }
            className="min-h-[38px] rounded-full bg-[#F4ECE4] px-4 text-[12px] font-medium text-[#0F0F0F] shadow-xs outline-none ring-1 ring-[#0F0F0F]/10 focus:ring-[#0F0F0F]"
          >
            <option value="featured">Destacadas</option>
            <option value="asc">Menor precio</option>
            <option value="desc">Mayor precio</option>
          </select>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
          {filtered.map((g) => (
            <CatalogProductCard
              key={g.id}
              garment={g}
              onOrder={handleOrder}
              onAddToBag={handleAddToBag}
            />
          ))}
        </div>

        <section
          aria-label="Explorar escaparate"
          className="mt-16 flex flex-col items-start justify-between gap-5 rounded-2xl bg-[#F4ECE4] px-6 py-8 sm:flex-row sm:items-center sm:px-8"
        >
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E6765]">
              Dailyn Boutique · Colombia
            </p>
            <h2 className="font-display mt-1 text-[26px] leading-tight text-[#0F0F0F] sm:text-[30px]">
              ¿Quieres recorrer el escaparate interactivo?
            </h2>
            <p className="mt-1 text-[13px] text-[#4A4545]">
              Explora las 12 prendas en nuestro estudio orbital 3D o consulta
              directo por WhatsApp.
            </p>
          </div>
          <Link
            href="/#escaparate"
            className="inline-flex min-h-[42px] items-center rounded-full bg-[#0F0F0F] px-5 text-[12.5px] font-medium text-[#F4ECE4] transition-colors hover:bg-[#B01E1A]"
          >
            Ir al escaparate →
          </Link>
        </section>
      </div>
    </main>
  );
}

export default function TiendaPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#E9DFD6] text-[#0F0F0F]">
      <SiteHeader />
      <Suspense
        fallback={
          <main className="flex-1 px-5 pt-28 pb-20 sm:px-8">
            <div className="mx-auto max-w-[1360px] text-[13px] text-[#6E6765]">
              Cargando tienda…
            </div>
          </main>
        }
      >
        <TiendaContent />
      </Suspense>
      <SiteFooter />
    </div>
  );
}
