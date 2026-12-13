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

type ActionMode = "order" | "bag" | null;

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
  const [actionMode, setActionMode] = useState<ActionMode>(null);
  const [addedSize, setAddedSize] = useState<string | null>(null);
  const mediaRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratioX = (e.clientX - rect.left) / Math.max(1, rect.width);
    const ratioY = (e.clientY - rect.top) / Math.max(1, rect.height);
    e.currentTarget.style.setProperty("--pointer-x", `${(ratioX * 100).toFixed(1)}%`);
    e.currentTarget.style.setProperty("--pointer-y", `${(ratioY * 100).toFixed(1)}%`);
    setDetailZoom(ratioX > 0.54);
  };

  const handlePointerLeave = () => {
    if (!actionMode) setDetailZoom(false);
  };

  const handlePickSize = (size: string) => {
    if (actionMode === "order") {
      setActionMode(null);
      onOrder(garment, size);
      return;
    }
    flyToBag(mediaRef.current, garment.images.front);
    onAddToBag(garment, size);
    setAddedSize(size);
    setActionMode(null);
    window.setTimeout(() => setAddedSize(null), 1400);
  };

  return (
    <article className="product-card-cq card-enter group flex flex-col">
      {/* Fotografía limpia 3:4 sin botones que tapen la prenda */}
      <div
        ref={mediaRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative aspect-[3/4] w-full select-none overflow-hidden bg-bg-elevated"
      >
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
              transform: detailZoom ? "scale(1.2)" : "scale(1)",
            }}
          />
          <span
            aria-hidden="true"
            className="editorial-sheen pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
        </Link>

        {/* Etiqueta discreta Nuevo */}
        {garment.isNew && (
          <span className="pointer-events-none absolute left-2 top-2 z-10 rounded-[2px] bg-bg-surface/92 px-2 py-0.5 text-[8.5px] font-semibold uppercase tracking-[0.14em] text-text-primary md:left-2.5 md:top-2.5">
            Nuevo
          </span>
        )}

        {/* Selector de talla al pulsar Pedir o Bolsa */}
        {actionMode && (
          <div
            role="group"
            aria-label={
              actionMode === "order"
                ? `Elegir talla para pedir ${garment.title} por WhatsApp`
                : `Elegir talla para añadir ${garment.title} a la bolsa`
            }
            className="size-drawer-enter absolute inset-x-1.5 bottom-1.5 z-10 rounded-[2px] border border-bg-dark/15 bg-bg-surface/96 p-1.5 backdrop-blur-md md:inset-x-2 md:bottom-2 md:p-2"
          >
            <div className="mb-1.5 flex items-center justify-between gap-1 px-0.5">
              <span className="text-[9px] font-semibold uppercase tracking-[0.1em] text-text-muted md:text-[9.5px]">
                {actionMode === "order"
                  ? "Pedir por WhatsApp:"
                  : "Añadir a bolsa:"}
              </span>
              <button
                type="button"
                onClick={() => setActionMode(null)}
                aria-label="Cerrar selector de talla"
                className="flex size-5 items-center justify-center text-[10px] text-text-muted hover:text-text-primary cursor-pointer"
              >
                ✕
              </button>
            </div>
            <div className="grid grid-cols-4 gap-1">
              {garment.variants.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  disabled={!v.available}
                  onClick={() => handlePickSize(v.size)}
                  aria-label={
                    actionMode === "order"
                      ? `Pedir talla ${v.size} de ${garment.title}`
                      : `Añadir talla ${v.size} de ${garment.title} a la bolsa`
                  }
                  className={`min-h-[32px] rounded-[2px] text-[10.5px] font-semibold transition-[background-color,color,transform] duration-150 active:scale-[0.96] cursor-pointer ${
                    actionMode === "order"
                      ? "bg-bg-primary text-text-primary hover:bg-bg-dark hover:text-text-on-dark"
                      : "bg-bg-primary text-text-primary hover:bg-accent hover:text-text-on-dark"
                  } ${!v.available ? "opacity-35 line-through cursor-not-allowed" : ""}`}
                >
                  {v.size}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Información de prenda */}
      <div className="mt-2.5 flex items-start justify-between gap-2">
        <div className="min-w-0">
          <Link
            href={`/coleccion/${garment.slug}`}
            className="type-body-sm block truncate text-text-primary transition-colors hover:text-accent"
          >
            {garment.title}
          </Link>
          <p className="type-price mt-0.5 text-text-muted">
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
          className="flex size-7 shrink-0 items-center justify-center rounded-full border border-bg-dark/12 text-text-secondary transition-[transform,background-color,color] duration-150 hover:bg-bg-dark hover:text-text-on-dark active:scale-[0.95] md:size-8 cursor-pointer"
        >
          <svg
            width="13"
            height="13"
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

      {/* Acciones principales alineadas al propósito de venta: Pedir (WhatsApp) y Bolsa */}
      <div className="mt-2.5 grid grid-cols-2 gap-1.5">
        <button
          type="button"
          onClick={() =>
            setActionMode((curr) => (curr === "order" ? null : "order"))
          }
          aria-expanded={actionMode === "order"}
          aria-label={`Pedir ${garment.title} por WhatsApp`}
          className="inline-flex min-h-[34px] items-center justify-center rounded-[2px] bg-bg-dark px-2 text-[9.5px] font-semibold uppercase tracking-[0.1em] text-text-on-dark transition-[background-color,transform] duration-150 hover:bg-accent active:scale-[0.97] md:min-h-[36px] md:text-[10.5px] cursor-pointer"
        >
          Pedir
        </button>

        <button
          type="button"
          onClick={() =>
            setActionMode((curr) => (curr === "bag" ? null : "bag"))
          }
          aria-expanded={actionMode === "bag"}
          aria-label={`Añadir ${garment.title} a la bolsa`}
          className={`inline-flex min-h-[34px] items-center justify-center rounded-[2px] border px-2 text-[9.5px] font-semibold uppercase tracking-[0.1em] transition-[background-color,color,border-color,transform] duration-150 active:scale-[0.97] md:min-h-[36px] md:text-[10.5px] cursor-pointer ${
            addedSize
              ? "border-accent-warm bg-accent-warm text-text-on-dark"
              : "border-bg-dark/20 bg-bg-surface text-text-primary hover:border-bg-dark hover:bg-bg-dark hover:text-text-on-dark"
          }`}
        >
          {addedSize ? `✓ ${addedSize}` : "Bolsa"}
        </button>
      </div>
    </article>
  );
}
