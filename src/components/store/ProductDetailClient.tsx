"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import {
  RAIL_GARMENTS,
  TOTAL_PIECES,
  type RailGarment,
} from "@/content/rail-data";
import { useBag } from "./BagContext";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { CatalogProductCard } from "./CatalogProductCard";
import { flyToBag } from "@/lib/fly-to-bag";

const SIZE_GUIDE: Record<string, string> = {
  XS: "Busto 80–84 cm · Cintura 60–64 cm",
  S: "Busto 85–89 cm · Cintura 65–69 cm",
  M: "Busto 90–95 cm · Cintura 70–75 cm",
  L: "Busto 96–102 cm · Cintura 76–82 cm",
};

export function ProductDetailClient({ garment }: { garment: RailGarment }) {
  const { addItem, buyNow } = useBag();
  const [view, setView] = useState<"front" | "side" | "wear">("front");
  const [size, setSize] = useState<string>(
    garment.variants.find((v) => v.available && v.size === "M")?.size ??
      garment.variants.find((v) => v.available)?.size ??
      "M"
  );
  const [qty, setQty] = useState(1);
  const [zoomActive, setZoomActive] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 35 });
  const stageRef = useRef<HTMLDivElement>(null);

  const isAvailable =
    garment.variants.find((v) => v.size === size)?.available ?? true;

  const related = RAIL_GARMENTS.filter((g) => g.id !== garment.id).slice(0, 4);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100;
    const y = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 100;
    setZoomOrigin({
      x: Math.max(0, Math.min(100, x)),
      y: Math.max(0, Math.min(100, y)),
    });
  };

  const handleAdd = () => {
    flyToBag(stageRef.current, garment.images.front);
    addItem(garment, size, qty);
  };

  const handleBuyDirect = () => {
    buyNow(garment, size, qty);
  };

  return (
    <div className="flex min-h-screen flex-col bg-bg-primary text-text-primary">
      <SiteHeader />
      <main className="flex-1 pt-24 pb-20 sm:pt-28">
        <div className="container-editorial">
          <nav
            aria-label="Ruta de navegación"
            className="mb-7 flex flex-wrap items-center gap-2.5 font-mono text-[10.5px] uppercase tracking-[0.15em] text-text-muted"
          >
            <Link href="/" className="hover:text-text-primary">
              Inicio
            </Link>
            <span>/</span>
            <Link href="/coleccion" className="hover:text-text-primary">
              Colección
            </Link>
            <span>/</span>
            <span className="text-text-primary">{garment.title}</span>
          </nav>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 lg:gap-12">
            {/* Visor principal con lupa óptica */}
            <div className="md:col-span-6 lg:col-span-6">
              <div
                ref={stageRef}
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse") setZoomActive(true);
                }}
                onPointerLeave={() => setZoomActive(false)}
                onPointerMove={handlePointerMove}
                onClick={() => setZoomActive((z) => !z)}
                className="relative mx-auto aspect-[4/5] w-full max-w-[560px] overflow-hidden border border-bg-dark/10 bg-bg-hero cursor-zoom-in"
              >
                <Image
                  src={garment.images[view]}
                  alt={`${garment.title} (${view})`}
                  fill
                  priority
                  sizes="(min-width: 1024px) 560px, (min-width: 768px) 50vw, 94vw"
                  className="object-cover object-[50%_16%] transition-transform duration-300 ease-out"
                  style={{
                    transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                    transform: zoomActive ? "scale(1.65)" : "scale(1)",
                  }}
                />
                <span className="pointer-events-none absolute bottom-3 right-3 rounded-[2px] bg-bg-surface/90 px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.14em] text-text-primary backdrop-blur-xs">
                  {zoomActive ? "Zoom activo" : "Lupa interactiva"}
                </span>
              </div>

              <div className="mt-3 grid grid-cols-3 gap-2.5">
                {(["front", "side", "wear"] as const).map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setView(v)}
                    className={`min-h-[44px] rounded-[2px] font-mono text-[10.5px] uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                      view === v
                        ? "bg-bg-dark text-text-on-dark font-semibold"
                        : "border border-bg-dark/12 bg-bg-surface text-text-secondary hover:border-bg-dark/35"
                    }`}
                  >
                    {v === "front"
                      ? "Frente"
                      : v === "side"
                        ? "Detalle"
                        : "Look"}
                  </button>
                ))}
              </div>
            </div>

            {/* Panel de compra sticky */}
            <div className="md:col-span-6 lg:col-span-5 md:sticky md:top-24 md:self-start">
              <p className="eyebrow">
                Pieza {garment.indexLabel} / {TOTAL_PIECES} ·{" "}
                {garment.collectionName}
              </p>
              <h1 className="display-l mt-2 uppercase">{garment.title}</h1>
              <p className="mt-1.5 font-mono text-[12px] uppercase tracking-[0.12em] text-text-muted">
                {garment.colorLabel}
              </p>

              {garment.isNew && (
                <div className="mt-3 flex flex-wrap items-center gap-1.5">
                  <span className="rounded-[2px] bg-bg-dark px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.14em] text-text-on-dark">
                    Nuevo ingreso
                  </span>
                </div>
              )}

              <div className="mt-5 flex items-baseline gap-3">
                <b className="font-mono text-[24px] font-bold tabular-nums sm:text-[26px]">
                  {garment.priceFormatted} COP
                </b>
              </div>

              <p className="mt-4 text-[14.5px] leading-relaxed text-text-secondary">
                {garment.blurb}
              </p>

              <dl className="mt-6 grid grid-cols-2 gap-4 border border-bg-dark/10 bg-bg-surface p-4 text-[13px]">
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-text-muted">
                    Composición
                  </dt>
                  <dd className="mt-1 font-medium text-text-primary">
                    {garment.composition}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-text-muted">
                    Calce
                  </dt>
                  <dd className="mt-1 font-medium text-text-primary">
                    {garment.fit}
                  </dd>
                </div>
              </dl>

              <div className="mt-6">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                  <span className="font-semibold uppercase tracking-[0.14em] text-text-primary">
                    Talla: <b className="font-mono text-accent">{size}</b>
                  </span>
                  <span className="font-mono text-[10.5px] text-text-muted">
                    {SIZE_GUIDE[size]}
                  </span>
                </div>
                <div className="mt-2.5 grid grid-cols-4 gap-2">
                  {garment.variants.map((v) => (
                    <button
                      key={v.id}
                      type="button"
                      disabled={!v.available}
                      onClick={() => setSize(v.size)}
                      className={`min-h-[44px] rounded-[2px] font-mono text-[12px] transition-colors cursor-pointer ${
                        size === v.size
                          ? "bg-bg-dark text-text-on-dark font-semibold"
                          : "border border-bg-dark/15 bg-bg-surface text-text-primary hover:border-bg-dark"
                      } ${
                        !v.available
                          ? "opacity-35 line-through cursor-not-allowed"
                          : ""
                      }`}
                    >
                      {v.size}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-7 flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <div className="inline-flex h-[46px] items-center rounded-[2px] border border-bg-dark/15 bg-bg-surface px-1">
                    <button
                      type="button"
                      aria-label="Disminuir cantidad"
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      className="flex size-10 items-center justify-center text-[15px] cursor-pointer"
                    >
                      −
                    </button>
                    <span className="w-8 text-center font-mono text-[13px] font-semibold tabular-nums">
                      {qty}
                    </span>
                    <button
                      type="button"
                      aria-label="Aumentar cantidad"
                      onClick={() => setQty((q) => q + 1)}
                      className="flex size-10 items-center justify-center text-[15px] cursor-pointer"
                    >
                      +
                    </button>
                  </div>

                  <button
                    type="button"
                    disabled={!isAvailable}
                    onClick={handleAdd}
                    className="btn-primary flex-1 disabled:opacity-40"
                  >
                    <span>
                      {isAvailable ? "Añadir a la bolsa" : "Agotada"}
                    </span>
                  </button>
                </div>

                <button
                  type="button"
                  disabled={!isAvailable}
                  onClick={handleBuyDirect}
                  className="btn-accent w-full disabled:opacity-40"
                >
                  <span>Comprar ahora por WhatsApp →</span>
                </button>
              </div>
            </div>
          </div>

          {/* Recomendaciones curadas */}
          <section
            aria-label="Completa tu selección"
            className="mt-16 border-t border-bg-dark/10 pt-12"
          >
            <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="eyebrow">También te puede gustar</p>
                <h2 className="serif-section mt-1 text-text-primary">
                  Piezas complementarias
                </h2>
              </div>
              <Link
                href="/tienda"
                className="text-[11px] font-semibold uppercase tracking-[0.16em] text-text-primary hover:text-accent"
              >
                Ver tienda →
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
              {related.map((item) => (
                <CatalogProductCard
                  key={item.id}
                  garment={item}
                  onOrder={(g, s) => buyNow(g, s ?? "M", 1)}
                  onAddToBag={(g, s) => addItem(g, s ?? "M", 1)}
                />
              ))}
            </div>
          </section>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
