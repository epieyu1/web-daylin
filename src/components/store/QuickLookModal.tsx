"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { TOTAL_PIECES, type RailGarment } from "@/content/rail-data";
import { flyToBag } from "@/lib/fly-to-bag";

interface QuickLookModalProps {
  garment: RailGarment | null;
  onClose: () => void;
  onAddToBag: (garment: RailGarment, size: string) => void;
  onBuyNow: (garment: RailGarment, size: string) => void;
  onStepGarment?: (delta: number) => void;
}

const SIZE_GUIDE: Record<string, string> = {
  XS: "Busto 80–84 cm · Cintura 60–64 cm",
  S: "Busto 85–89 cm · Cintura 65–69 cm",
  M: "Busto 90–95 cm · Cintura 70–75 cm",
  L: "Busto 96–102 cm · Cintura 76–82 cm",
};

function QuickLookDialog({
  garment,
  onClose,
  onAddToBag,
  onBuyNow,
  onStepGarment,
}: Omit<QuickLookModalProps, "garment"> & { garment: RailGarment }) {
  const defaultSize =
    garment.variants.find((v) => v.available && v.size === "M")?.size ??
    garment.variants.find((v) => v.available)?.size ??
    "M";

  const [selectedSize, setSelectedSize] = useState<string>(defaultSize);
  const [activeView, setActiveView] = useState<"front" | "side" | "wear">(
    "front"
  );
  const [zoomActive, setZoomActive] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 35 });
  const imageBoxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight" && onStepGarment) onStepGarment(1);
      if (e.key === "ArrowLeft" && onStepGarment) onStepGarment(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose, onStepGarment]);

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

  const handleQuickAdd = () => {
    flyToBag(imageBoxRef.current, garment.images.front);
    onAddToBag(garment, selectedSize);
    onClose();
  };

  const handleQuickBuy = () => {
    onBuyNow(garment, selectedSize);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`Vista rápida: ${garment.title}`}
    >
      <div
        className="absolute inset-0 bg-bg-dark/55 backdrop-blur-[4px] transition-opacity"
        onClick={onClose}
      />

      <div className="card-enter relative z-10 flex max-h-[92dvh] w-full max-w-[960px] flex-col overflow-hidden rounded-t-2xl border border-bg-dark/12 bg-bg-surface text-text-primary shadow-2xl sm:max-h-[88dvh] sm:rounded-[4px] md:grid md:grid-cols-12">
        {/* Visor interactivo con lupa óptica */}
        <div className="relative bg-bg-hero md:col-span-6">
          <div
            ref={imageBoxRef}
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") setZoomActive(true);
            }}
            onPointerLeave={() => setZoomActive(false)}
            onPointerMove={handlePointerMove}
            onClick={() => setZoomActive((z) => !z)}
            className="relative aspect-[4/5] max-h-[44dvh] w-full overflow-hidden sm:max-h-[52dvh] md:h-full md:max-h-none cursor-zoom-in"
          >
            <Image
              src={garment.images[activeView]}
              alt={`${garment.title} — ${garment.colorLabel}`}
              fill
              sizes="(min-width: 768px) 480px, 100vw"
              className="object-cover object-[50%_16%] transition-transform duration-300 ease-out"
              style={{
                transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                transform: zoomActive ? "scale(1.65)" : "scale(1)",
              }}
            />

            <div className="pointer-events-none absolute left-3 top-3 flex items-center gap-1.5">
              {garment.isNew && (
                <span className="rounded-[2px] bg-bg-dark px-2.5 py-1 text-[9.5px] font-semibold uppercase tracking-[0.16em] text-text-on-dark">
                  Nuevo ingreso
                </span>
              )}
              <span className="rounded-[2px] bg-bg-surface/90 px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.14em] text-text-primary backdrop-blur-xs">
                {zoomActive ? "Zoom activo" : "Toca o pasa para lupa"}
              </span>
            </div>

            {onStepGarment && (
              <div className="pointer-events-none absolute inset-x-2 inset-y-0 flex items-center justify-between">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onStepGarment(-1);
                  }}
                  aria-label="Prenda anterior"
                  className="pointer-events-auto flex size-9 items-center justify-center rounded-full bg-bg-surface/88 text-text-primary shadow-sm backdrop-blur-xs transition-colors hover:bg-bg-dark hover:text-text-on-dark cursor-pointer"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onStepGarment(1);
                  }}
                  aria-label="Siguiente prenda"
                  className="pointer-events-auto flex size-9 items-center justify-center rounded-full bg-bg-surface/88 text-text-primary shadow-sm backdrop-blur-xs transition-colors hover:bg-bg-dark hover:text-text-on-dark cursor-pointer"
                >
                  →
                </button>
              </div>
            )}

            {/* Selector de ángulo sobre la foto */}
            <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full bg-bg-dark/70 p-1 backdrop-blur-md">
              {(["front", "side", "wear"] as const).map((v) => {
                const active = activeView === v;
                return (
                  <button
                    key={v}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveView(v);
                    }}
                    className={`rounded-full px-3 py-1 text-[10px] font-medium uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                      active
                        ? "bg-bg-surface text-text-primary"
                        : "text-text-on-dark/78 hover:text-text-on-dark"
                    }`}
                  >
                    {v === "front"
                      ? "Frente"
                      : v === "side"
                        ? "Detalle"
                        : "Look"}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Panel de selección y compra */}
        <div className="flex flex-1 flex-col justify-between overflow-y-auto p-5 sm:p-7 md:col-span-6">
          <div>
            <div className="flex items-start justify-between gap-3">
              <p className="text-[10.5px] font-medium uppercase tracking-[0.22em] text-accent">
                Pieza {garment.indexLabel} / {TOTAL_PIECES} ·{" "}
                {garment.collectionName}
              </p>
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar vista rápida"
                className="flex size-9 shrink-0 items-center justify-center rounded-full border border-bg-dark/12 bg-bg-primary text-[13px] text-text-primary transition-colors hover:bg-bg-dark hover:text-text-on-dark cursor-pointer"
              >
                ✕
              </button>
            </div>

            <h2 className="mt-2 font-serif text-[22px] font-normal uppercase leading-[1.08] text-text-primary sm:text-[28px]">
              {garment.title}
            </h2>
            <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2">
              <span className="text-[19px] font-semibold text-text-primary tabular-nums">
                {garment.priceFormatted} COP
              </span>
              <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-text-muted">
                {garment.colorLabel}
              </span>
            </div>

            <p className="mt-3.5 text-[13.5px] leading-relaxed text-text-secondary">
              {garment.blurb}
            </p>

            <dl className="mt-4 grid grid-cols-2 gap-3 border-y border-bg-dark/10 py-3.5 text-[12px]">
              <div>
                <dt className="text-[9.5px] font-medium uppercase tracking-[0.18em] text-text-muted">
                  Composición
                </dt>
                <dd className="mt-0.5 font-medium text-text-primary">
                  {garment.composition}
                </dd>
              </div>
              <div>
                <dt className="text-[9.5px] font-medium uppercase tracking-[0.18em] text-text-muted">
                  Calce
                </dt>
                <dd className="mt-0.5 font-medium text-text-primary">
                  {garment.fit}
                </dd>
              </div>
            </dl>

            {/* Selector interactivo de talla con guía en vivo */}
            <div className="mt-4">
              <div className="flex flex-wrap items-center justify-between gap-1 text-[11px]">
                <span className="font-semibold uppercase tracking-[0.14em] text-text-primary">
                  Selecciona tu talla:{" "}
                  <b className="font-semibold text-accent">{selectedSize}</b>
                </span>
                <span className="text-[10.5px] text-text-muted tabular-nums">
                  {SIZE_GUIDE[selectedSize]}
                </span>
              </div>

              <div className="mt-2.5 grid grid-cols-4 gap-2">
                {garment.variants.map((v) => {
                  const active = selectedSize === v.size;
                  return (
                    <button
                      key={v.id}
                      type="button"
                      disabled={!v.available}
                      onClick={() => setSelectedSize(v.size)}
                      className={`min-h-[44px] rounded-[2px] text-[12px] font-medium transition-colors cursor-pointer ${
                        active
                          ? "bg-bg-dark text-text-on-dark font-semibold"
                          : "border border-bg-dark/16 bg-bg-primary text-text-primary hover:border-bg-dark"
                      } ${
                        !v.available
                          ? "opacity-35 line-through cursor-not-allowed"
                          : ""
                      }`}
                    >
                      {v.size}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-2.5">
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <button
                type="button"
                onClick={handleQuickAdd}
                className="btn-primary w-full"
              >
                <span>Añadir a bolsa</span>
              </button>
              <button
                type="button"
                onClick={handleQuickBuy}
                className="btn-accent w-full"
              >
                <span>Comprar ahora →</span>
              </button>
            </div>
            <Link
              href={`/coleccion/${garment.slug}`}
              onClick={onClose}
              className="mt-1 inline-flex items-center justify-center gap-1.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-text-muted transition-colors hover:text-text-primary"
            >
              <span>Ver ficha completa de la prenda</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export function QuickLookModal(props: QuickLookModalProps) {
  if (!props.garment) return null;
  return <QuickLookDialog key={props.garment.id} {...props} garment={props.garment} />;
}
