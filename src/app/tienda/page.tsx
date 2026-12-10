"use client";

import Link from "next/link";
import { Suspense, useCallback, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  RAIL_GARMENTS,
  TOTAL_PIECES,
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
  const [quickLookGarment, setQuickLookGarment] = useState<RailGarment | null>(
    null
  );

  const { addItem, buyNow, totalCount } = useBag();

  const filtered = useMemo(() => {
    const byCat =
      activeCategory === "Todo"
        ? RAIL_GARMENTS
        : RAIL_GARMENTS.filter((g) => g.category === activeCategory);

    if (sortBy === "featured") return sortFeatured(byCat);

    return [...byCat].sort((a, b) => {
      if (sortBy === "asc") return a.priceAmount - b.priceAmount;
      if (sortBy === "desc") return b.priceAmount - a.priceAmount;
      return 0;
    });
  }, [activeCategory, sortBy]);

  const handleOrder = (g: RailGarment, size?: string) => {
    const preferredSize =
      size ??
      g.variants.find((v) => v.available && v.size === "M")?.size ??
      g.variants.find((v) => v.available)?.size ??
      "M";
    buyNow(g, preferredSize, 1);
  };

  const handleAddToBag = (g: RailGarment, size?: string) => {
    const preferredSize =
      size ??
      g.variants.find((v) => v.available && v.size === "M")?.size ??
      g.variants.find((v) => v.available)?.size ??
      "M";
    addItem(g, preferredSize, 1);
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
    <>
      <main className="flex-1 pt-24 pb-20 sm:pt-28">
        <div className="container-editorial">
          <div className="flex flex-col justify-between gap-4 border-b border-bg-dark/10 pb-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow">Tienda completa · Daily Boutique</p>
              <h1 className="display-l mt-1.5 uppercase">Todas las prendas</h1>
              <p className="mt-2 max-w-[54ch] text-[13.5px] leading-relaxed text-text-secondary">
                Tops, corsés estructurados, blusas en satén, conjuntos y
                vestidos listos para envío nacional en tallas XS a L.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link href="/bolsa" className="btn-secondary">
                <span>Mi bolsa</span>
                <span className="rounded-[2px] bg-bg-dark px-1.5 py-0.5 font-mono text-[10px] leading-none text-text-on-dark tabular-nums">
                  {totalCount}
                </span>
              </Link>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-text-muted tabular-nums">
                {filtered.length} {filtered.length === 1 ? "pieza" : "piezas"}
              </span>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div
              role="group"
              aria-label="Filtrar por categoría"
              className="no-scrollbar flex gap-2 overflow-x-auto"
            >
              {CATEGORY_FILTERS.map((cat) => {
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

            <EditorialSortSelect
              ariaLabel="Ordenar productos"
              value={sortBy}
              options={
                [
                  { value: "featured", label: "Destacadas" },
                  { value: "asc", label: "Menor precio" },
                  { value: "desc", label: "Mayor precio" },
                ] as const
              }
              onChange={(next) => runViewTransition(() => setSortBy(next))}
            />
          </div>

          <div
            style={{ viewTransitionName: "catalog-grid" }}
            className="mt-8 grid grid-cols-2 gap-3.5 sm:gap-5 md:grid-cols-3 lg:grid-cols-4"
          >
            {filtered.map((g, idx) => (
              <CatalogProductCard
                key={g.id}
                garment={g}
                priority={idx < 4}
                onOrder={handleOrder}
                onAddToBag={handleAddToBag}
                onQuickLook={setQuickLookGarment}
              />
            ))}
          </div>

          <section
            aria-label="Explorar escaparate"
            className="mt-16 flex flex-col items-start justify-between gap-5 border border-bg-dark/10 bg-bg-surface px-6 py-8 sm:flex-row sm:items-center sm:px-8"
          >
            <div>
              <p className="eyebrow">Daily Boutique · Colombia</p>
              <h2 className="display-m mt-1 uppercase">
                ¿Buscas asesoría personalizada?
              </h2>
              <p className="mt-1 text-[13.5px] text-text-secondary">
                Explora las {TOTAL_PIECES} prendas de temporada o consulta tu
                talla ideal directo por WhatsApp.
              </p>
            </div>
            <Link href="/#escaparate" className="btn-primary">
              <span>Volver al inicio</span>
              <span aria-hidden="true">→</span>
            </Link>
          </section>
        </div>
      </main>

      <QuickLookModal
        garment={quickLookGarment}
        onClose={() => setQuickLookGarment(null)}
        onAddToBag={(g, size) => addItem(g, size, 1)}
        onBuyNow={(g, size) => buyNow(g, size, 1)}
        onStepGarment={handleStepQuickLook}
      />
    </>
  );
}

export default function TiendaPage() {
  return (
    <div className="flex min-h-screen flex-col bg-bg-primary text-text-primary">
      <SiteHeader />
      <Suspense
        fallback={
          <main className="container-editorial flex-1 pt-28 pb-20">
            <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-text-muted">
              Cargando catálogo...
            </p>
          </main>
        }
      >
        <TiendaContent />
      </Suspense>
      <SiteFooter />
    </div>
  );
}
