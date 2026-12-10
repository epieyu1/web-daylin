"use client";

import Link from "next/link";
import { useCallback, useMemo, useState } from "react";
import {
  RAIL_GARMENTS,
  sortFeatured,
  type RailGarment,
} from "@/content/rail-data";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { useBag } from "@/components/store/BagContext";
import { CatalogProductCard } from "@/components/store/CatalogProductCard";
import { QuickLookModal } from "@/components/store/QuickLookModal";
import { EditorialSortSelect } from "@/components/ui/EditorialSortSelect";
import { runViewTransition } from "@/lib/fly-to-bag";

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
  const [quickLookGarment, setQuickLookGarment] = useState<RailGarment | null>(
    null
  );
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

    if (sortBy === "rail") return sortFeatured(bySearch);

    return [...bySearch].sort((a, b) => {
      if (sortBy === "asc") return a.priceAmount - b.priceAmount;
      if (sortBy === "desc") return b.priceAmount - a.priceAmount;
      return 0;
    });
  }, [activeCategory, searchQuery, sortBy]);

  const handleOrder = (g: RailGarment, size?: string) => {
    const preferred =
      size ??
      g.variants.find((v) => v.available && v.size === "M")?.size ??
      g.variants.find((v) => v.available)?.size ??
      "M";
    buyNow(g, preferred, 1);
  };

  const handleAdd = (g: RailGarment, size?: string) => {
    const preferred =
      size ??
      g.variants.find((v) => v.available && v.size === "M")?.size ??
      g.variants.find((v) => v.available)?.size ??
      "M";
    addItem(g, preferred, 1);
  };

  const handleStepQuickLook = useCallback(
    (delta: number) => {
      setQuickLookGarment((curr) => {
        if (!curr || filtered.length === 0) return curr;
        const idx = filtered.findIndex((g) => g.id === curr.id);
        if (idx === -1) return curr;
        return filtered[(idx + delta + filtered.length) % filtered.length];
      });
    },
    [filtered]
  );

  return (
    <div className="flex min-h-screen flex-col bg-bg-primary text-text-primary">
      <SiteHeader />
      <main className="flex-1 pt-24 pb-20 sm:pt-28">
        <div className="container-editorial">
          <div className="flex flex-col justify-between gap-4 border-b border-bg-dark/10 pb-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow">Catálogo · Daily Boutique</p>
              <h1 className="display-l mt-1.5 uppercase">Colección completa</h1>
            </div>
            <div className="flex items-center justify-between gap-4">
              <Link href="/#escaparate" className="btn-secondary">
                ← Inicio
              </Link>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-text-muted tabular-nums">
                {filtered.length} {filtered.length === 1 ? "pieza" : "piezas"}
              </span>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-3 pb-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1 sm:max-w-[420px]">
              <svg
                viewBox="0 0 24 24"
                className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-text-muted"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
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
                placeholder="Filtrar por prenda, tono o línea..."
                aria-label="Filtrar prendas"
                className="min-h-[44px] w-full rounded-[2px] border border-bg-dark/15 bg-bg-surface pl-11 pr-4 text-[13px] text-text-primary outline-none placeholder:text-text-muted focus:border-bg-dark"
              />
            </div>

            <EditorialSortSelect
              ariaLabel="Ordenar catálogo"
              value={sortBy}
              options={
                [
                  { value: "rail", label: "Orden editorial" },
                  { value: "asc", label: "Menor precio" },
                  { value: "desc", label: "Mayor precio" },
                ] as const
              }
              onChange={(next) => runViewTransition(() => setSortBy(next))}
            />
          </div>

          <div className="no-scrollbar flex gap-2 overflow-x-auto pb-6">
            {FILTERS.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() =>
                    runViewTransition(() => setActiveCategory(cat))
                  }
                  className={`min-h-[38px] shrink-0 rounded-[2px] px-4 text-[10.5px] font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                    active
                      ? "bg-bg-dark text-text-on-dark"
                      : "border border-bg-dark/12 bg-bg-surface text-text-secondary hover:border-bg-dark/35"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {filtered.length === 0 ? (
            <div className="border border-bg-dark/10 bg-bg-surface p-10 text-center">
              <p className="font-serif text-[24px] uppercase text-text-primary">
                No encontramos prendas con ese criterio
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory("Todo");
                  setSearchQuery("");
                }}
                className="btn-primary mt-5"
              >
                Ver todas las prendas
              </button>
            </div>
          ) : (
            <div
              style={{ viewTransitionName: "catalog-grid" }}
              className="grid grid-cols-2 gap-3.5 sm:gap-5 md:grid-cols-3 lg:grid-cols-4"
            >
              {filtered.map((g, idx) => (
                <CatalogProductCard
                  key={g.id}
                  garment={g}
                  priority={idx < 4}
                  onOrder={handleOrder}
                  onAddToBag={handleAdd}
                  onQuickLook={setQuickLookGarment}
                />
              ))}
            </div>
          )}
        </div>
      </main>
      <SiteFooter />

      <QuickLookModal
        garment={quickLookGarment}
        onClose={() => setQuickLookGarment(null)}
        onAddToBag={(g, size) => addItem(g, size, 1)}
        onBuyNow={(g, size) => buyNow(g, size, 1)}
        onStepGarment={handleStepQuickLook}
      />
    </div>
  );
}
