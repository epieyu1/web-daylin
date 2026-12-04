"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { RAIL_GARMENTS, type RailGarment } from "@/content/rail-data";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { useBag } from "@/components/store/BagContext";
import { CatalogProductCard } from "@/components/store/CatalogProductCard";

const FILTERS = [
  "Todo",
  "Tops",
  "Corsés",
  "Blusas",
  "Conjuntos",
  "Vestidos",
] as const;

export default function ColeccionPage() {
  const [activeCategory, setActiveCategory] = useState<string>("Todo");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [sortBy, setSortBy] = useState<"rail" | "asc" | "desc">("rail");
  const { addItem, buyNow } = useBag();

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const byCat =
      activeCategory === "Todo"
        ? RAIL_GARMENTS
        : RAIL_GARMENTS.filter((g) => g.category === activeCategory);
    const bySearch = q
      ? byCat.filter(
          (g) =>
            g.title.toLowerCase().includes(q) ||
            g.colorLabel.toLowerCase().includes(q) ||
            g.collectionName.toLowerCase().includes(q) ||
            g.category.toLowerCase().includes(q)
        )
      : byCat;

    return [...bySearch].sort((a, b) => {
      if (sortBy === "asc") return a.priceAmount - b.priceAmount;
      if (sortBy === "desc") return b.priceAmount - a.priceAmount;
      return 0;
    });
  }, [activeCategory, searchQuery, sortBy]);

  const handleOrder = (g: RailGarment) => {
    const firstAvail = g.variants.find((v) => v.available)?.size ?? "M";
    buyNow(g, firstAvail, 1);
  };

  const handleAdd = (g: RailGarment) => {
    const firstAvail = g.variants.find((v) => v.available)?.size ?? "M";
    addItem(g, firstAvail, 1);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#E9DFD6] text-[#0F0F0F]">
      <SiteHeader />
      <main className="flex-1 px-5 pt-24 pb-20 sm:px-8 sm:pt-28">
        <div className="mx-auto max-w-[1360px]">
          <div className="flex flex-col justify-between gap-4 pb-6 lg:flex-row lg:items-end">
            <div>
              <p className="eyebrow">
                <span
                  className="inline-block size-1.5 rounded-full bg-[#B01E1A]"
                  aria-hidden="true"
                />
                Catálogo · Dailyn Boutique
              </p>
              <h1 className="display-l mt-1.5">Colección activa</h1>
            </div>
            <div className="flex items-center justify-between gap-4">
              <Link href="/#escaparate" className="btn-secondary">
                ← Escaparate
              </Link>
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#6E6765]">
                {filtered.length} {filtered.length === 1 ? "pieza" : "piezas"}
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-3 pb-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1 sm:max-w-[420px]">
              <svg
                viewBox="0 0 24 24"
                className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-[#6E6765]"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar tops, corsés, blusas, conjuntos..."
                aria-label="Buscar prendas"
                className="min-h-[44px] w-full rounded-full bg-[#F4ECE4] pl-11 pr-4 text-[13.5px] text-[#0F0F0F] shadow-xs outline-none placeholder:text-[#6E6765] focus:ring-2 focus:ring-[#0F0F0F]/20"
              />
            </div>

            <select
              aria-label="Ordenar catálogo"
              value={sortBy}
              onChange={(e) =>
                setSortBy(e.target.value as "rail" | "asc" | "desc")
              }
              className="min-h-[44px] rounded-full bg-[#F4ECE4] px-4 text-[12.5px] font-medium text-[#0F0F0F] shadow-xs outline-none"
            >
              <option value="rail">Orden editorial</option>
              <option value="asc">Menor precio</option>
              <option value="desc">Mayor precio</option>
            </select>
          </div>

          <div className="no-scrollbar flex gap-2 overflow-x-auto pb-6">
            {FILTERS.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`min-h-[38px] shrink-0 rounded-full px-4 text-[12.5px] font-semibold transition-colors cursor-pointer ${
                    active
                      ? "bg-[#0F0F0F] text-[#F4ECE4]"
                      : "bg-[#F4ECE4] text-[#4A4545] shadow-xs hover:bg-[#DECCBF]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-3xl bg-[#F4ECE4] p-10 text-center shadow-xs">
              <p className="text-[15px] font-medium text-[#0F0F0F]">
                No encontramos prendas con ese filtro.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory("Todo");
                  setSearchQuery("");
                }}
                className="btn-primary mt-4"
              >
                Ver todas las prendas
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
              {filtered.map((g) => (
                <CatalogProductCard
                  key={g.id}
                  garment={g}
                  onOrder={handleOrder}
                  onAddToBag={handleAdd}
                />
              ))}
            </div>
          )}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
