"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import type { RailGarment } from "@/content/rail-data";
import { flyToBag } from "@/lib/fly-to-bag";

type Props = {
  garment: RailGarment;
  priority?: boolean;
  onOrder: (garment: RailGarment, size?: string) => void;
  onAddToBag: (garment: RailGarment, size?: string) => void;
  onQuickLook?: (garment: RailGarment) => void;
};

export function CatalogProductCard({
  garment,
  priority = false,
  onOrder,
  onAddToBag,
  onQuickLook,
}: Props) {
  const defaultSize =
    garment.variants.find((v) => v.available && v.size === "M")?.size ??
    garment.variants.find((v) => v.available)?.size ??
    "M";

  const [detailZoom, setDetailZoom] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [addedSize, setAddedSize] = useState<string | null>(null);
  const mediaRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratioX = (e.clientX - rect.left) / Math.max(1, rect.width);
    setDetailZoom(ratioX > 0.54);
  };

  const handlePointerLeave = () => {
    if (!pickerOpen) setDetailZoom(false);
  };

  const handlePickSize = (size: string) => {
    flyToBag(mediaRef.current, garment.images.front);
    onAddToBag(garment, size);
    setAddedSize(size);
    setPickerOpen(false);
    window.setTimeout(() => setAddedSize(null), 1300);
  };

  return (
    <article className="product-card-cq card-enter group flex flex-col">
      {/* Fotografía frameless 3:4 con inspección dual en vivo y selector + Talla táctil */}
      <div
        ref={mediaRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative aspect-[3/4] w-full select-none overflow-hidden bg-bg-elevated"
      >
        {/* Indicador superior de 2 vistas (1.5px hairlines) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-10 grid grid-cols-2 gap-1 px-2.5 pt-2.5"
        >
          <span
            className={`h-[1.5px] transition-colors duration-300 ${
              !detailZoom ? "bg-bg-dark/80" : "bg-bg-dark/20"
            }`}
          />
          <span
            className={`h-[1.5px] transition-colors duration-300 ${
              detailZoom ? "bg-bg-dark/80" : "bg-bg-dark/20"
            }`}
          />
        </div>

        <Link
          href={`/coleccion/${garment.slug}`}
          className="relative block h-full w-full"
        >
          <Image
            src={garment.images.front}
            alt={`${garment.title} — ${garment.colorLabel}`}
            fill
            priority={priority}
            sizes="(min-width: 1024px) 23vw, (min-width: 640px) 32vw, 47vw"
            className="object-cover object-[50%_16%] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform"
            style={{
              transformOrigin: detailZoom ? "50% 38%" : "50% 18%",
              transform: detailZoom ? "scale(1.28)" : "scale(1)",
            }}
          />
        </Link>

        {/* Etiqueta discreta Nuevo (desktop) + Toggle táctil de detalle (móvil/touch) */}
        {garment.isNew && (
          <span className="pointer-events-none absolute left-2.5 top-4 z-10 hidden rounded-[2px] bg-bg-surface/92 px-2 py-0.5 text-[8.5px] font-semibold uppercase tracking-[0.16em] text-text-primary md:inline-block">
            Nuevo
          </span>
        )}

        <button
          type="button"
          onClick={() => setDetailZoom((z) => !z)}
          aria-pressed={detailZoom}
          aria-label={
            detailZoom
              ? `Ver vista completa de ${garment.title}`
              : `Acercar detalle de ${garment.title}`
          }
          className="absolute left-2 top-4 z-10 inline-flex items-center gap-1 rounded-full border border-bg-dark/12 bg-bg-surface/92 px-2.5 py-1 text-[9.5px] font-semibold uppercase tracking-[0.1em] text-text-primary backdrop-blur-xs transition-[background-color,color,transform] duration-150 hover:bg-bg-dark hover:text-text-on-dark active:scale-[0.96] md:hidden cursor-pointer"
        >
          <span>{detailZoom ? "1/2" : "Detalle"}</span>
        </button>

        {/* Selector morfológico + Talla (funciona igual con tap móvil o clic desktop) */}
        {!pickerOpen ? (
          <button
            type="button"
            onClick={() => setPickerOpen(true)}
            aria-label={`Elegir talla para añadir ${garment.title} a la bolsa`}
            className={`absolute bottom-2.5 right-2.5 z-10 inline-flex h-9 items-center gap-1 rounded-full border border-bg-dark/14 px-3 text-[10.5px] font-semibold uppercase tracking-[0.12em] backdrop-blur-md transition-[transform,background-color,color] duration-150 active:scale-[0.96] cursor-pointer ${
              addedSize
                ? "bg-accent-warm text-text-on-dark border-accent-warm"
                : "bg-bg-surface/95 text-text-primary hover:bg-bg-dark hover:text-text-on-dark"
            }`}
          >
            <span>{addedSize ? `✓ ${addedSize}` : "+ Talla"}</span>
          </button>
        ) : (
          <div
            role="group"
            aria-label={`Seleccionar talla de ${garment.title}`}
            className="absolute inset-x-2 bottom-2 z-10 flex items-center justify-between gap-1 rounded-[3px] border border-bg-dark/14 bg-bg-surface/96 px-1.5 py-1.5 backdrop-blur-md"
          >
            {garment.variants.map((v) => (
              <button
                key={v.id}
                type="button"
                disabled={!v.available}
                onClick={() => handlePickSize(v.size)}
                aria-label={`Añadir talla ${v.size} de ${garment.title} a la bolsa`}
                className={`min-h-[34px] flex-1 rounded-[2px] text-[11px] font-semibold transition-[background-color,color,transform] duration-150 active:scale-[0.96] cursor-pointer ${
                  addedSize === v.size
                    ? "bg-accent-warm text-text-on-dark"
                    : "text-text-primary hover:bg-bg-dark hover:text-text-on-dark"
                } ${!v.available ? "opacity-35 line-through cursor-not-allowed" : ""}`}
              >
                {v.size}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setPickerOpen(false)}
              aria-label="Cerrar selector de talla"
              className="flex size-8 shrink-0 items-center justify-center rounded-[2px] text-[11px] text-text-muted transition-colors hover:text-text-primary cursor-pointer"
            >
              ✕
            </button>
          </div>
        )}
      </div>

      {/* Fila meta minimalista bajo la fotografía */}
      <div className="mt-2.5 flex items-start justify-between gap-2">
        <div className="min-w-0">
          <Link
            href={`/coleccion/${garment.slug}`}
            className="block truncate text-[12px] font-medium tracking-[0.03em] text-text-primary transition-colors hover:text-accent sm:text-[12.5px]"
          >
            {garment.title}
          </Link>
          <p className="mt-0.5 text-[12.5px] text-text-muted tabular-nums">
            {garment.priceFormatted}
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            onQuickLook ? onQuickLook(garment) : onOrder(garment, defaultSize)
          }
          aria-label={`Vista rápida de ${garment.title}`}
          title="Vista rápida"
          className="flex size-8 shrink-0 items-center justify-center rounded-full border border-bg-dark/12 text-text-secondary transition-[transform,background-color,color] duration-150 hover:bg-bg-dark hover:text-text-on-dark active:scale-[0.95] cursor-pointer"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
            <circle cx="12" cy="12" r="3" />
          </svg>
        </button>
      </div>
    </article>
  );
}
