"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { useBag } from "./BagContext";

export function BagDrawer() {
  const {
    items,
    totalCount,
    subtotalCop,
    freeShippingThresholdCop,
    isOpen,
    toastMessage,
    openBag,
    closeBag,
    updateQuantity,
    removeItem,
    buildWhatsAppOrderUrl,
  } = useBag();

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeBag();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, closeBag]);

  const remaining = Math.max(0, freeShippingThresholdCop - subtotalCop);
  const progressRatio = Math.min(1, subtotalCop / freeShippingThresholdCop);

  return (
    <>
      {toastMessage && !isOpen && (
        <div
          role="status"
          aria-live="polite"
          className="fixed left-1/2 top-20 z-50 w-[calc(100%-2rem)] max-w-[420px] -translate-x-1/2"
        >
          <div className="flex items-center justify-between gap-3 rounded-[3px] border border-text-on-dark/15 bg-bg-dark px-4 py-3 text-[12px] text-text-on-dark shadow-2xl">
            <span className="truncate">{toastMessage}</span>
            <button
              type="button"
              onClick={openBag}
              className="shrink-0 rounded-[2px] bg-accent-warm px-3 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-text-on-dark transition-colors hover:bg-accent-light cursor-pointer"
            >
              Ver bolsa ({totalCount})
            </button>
          </div>
        </div>
      )}

      <div
        className={`fixed inset-0 z-50 transition-opacity duration-300 ${
          isOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!isOpen}
      >
        <div
          className="absolute inset-0 bg-bg-dark/45 backdrop-blur-[2px]"
          onClick={closeBag}
        />
        <aside
          role="dialog"
          aria-modal="true"
          aria-label="Tu bolsa de compras"
          className={`absolute right-0 top-0 flex h-full w-full max-w-[440px] flex-col justify-between bg-bg-surface text-text-primary shadow-2xl transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div>
            <div className="flex items-center justify-between border-b border-bg-dark/10 px-6 py-5">
              <div className="flex items-baseline gap-2.5">
                <h2 className="font-serif text-[28px] uppercase leading-none">
                  Tu bolsa
                </h2>
                <span className="rounded-[2px] bg-bg-dark px-2 py-0.5 text-[10.5px] font-semibold text-text-on-dark tabular-nums">
                  {totalCount}
                </span>
              </div>
              <button
                type="button"
                onClick={closeBag}
                aria-label="Cerrar bolsa"
                className="flex size-10 items-center justify-center rounded-full border border-bg-dark/12 bg-bg-primary text-[13px] transition-colors hover:bg-bg-dark hover:text-text-on-dark cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="border-b border-bg-dark/10 bg-bg-primary px-6 py-3.5">
              <p className="text-[12px] text-text-secondary">
                {remaining > 0 ? (
                  <>
                    Te faltan{" "}
                    <b className="font-semibold text-text-primary tabular-nums">
                      ${remaining.toLocaleString("es-CO")} COP
                    </b>{" "}
                    para envío nacional gratis
                  </>
                ) : (
                  <b className="text-accent">Envío nacional gratis incluido ✓</b>
                )}
              </p>
              <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-bg-dark/10">
                <div
                  className="h-full origin-left bg-accent-warm transition-transform duration-500"
                  style={{ transform: `scaleX(${progressRatio})` }}
                />
              </div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto px-6 py-4">
            {items.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center text-center">
                <p className="eyebrow">Bolsa vacía</p>
                <p className="mt-2 max-w-[26ch] font-serif text-[25px] uppercase leading-tight">
                  Selecciona una prenda para comenzar
                </p>
                <button
                  type="button"
                  onClick={closeBag}
                  className="btn-primary mt-6"
                >
                  Explorar selección
                </button>
              </div>
            ) : (
              <ul className="space-y-3.5">
                {items.map((line) => (
                  <li
                    key={line.lineId}
                    className="flex gap-3.5 rounded-[3px] border border-bg-dark/10 bg-bg-primary p-3"
                  >
                    <Link
                      href={`/coleccion/${line.garment.slug}`}
                      onClick={closeBag}
                      className="relative h-24 w-18 flex-none overflow-hidden bg-bg-hero"
                    >
                      <Image
                        src={line.garment.images.front}
                        alt={line.garment.title}
                        fill
                        sizes="80px"
                        className="object-cover object-top"
                      />
                    </Link>
                    <div className="flex flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <Link
                            href={`/coleccion/${line.garment.slug}`}
                            onClick={closeBag}
                            className="text-[12px] font-semibold uppercase tracking-[0.06em] text-text-primary hover:text-accent"
                          >
                            {line.garment.title}
                          </Link>
                          <p className="mt-0.5 text-[10.5px] uppercase tracking-[0.12em] text-text-muted">
                            {line.garment.colorLabel} · Talla {line.size}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(line.lineId)}
                          className="text-[11px] font-medium text-text-muted hover:text-text-primary cursor-pointer"
                        >
                          Quitar
                        </button>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center rounded-[2px] border border-bg-dark/12 bg-bg-surface">
                          <button
                            type="button"
                            onClick={() => updateQuantity(line.lineId, -1)}
                            aria-label="Disminuir cantidad"
                            className="flex size-8 items-center justify-center text-[13px] hover:bg-bg-elevated cursor-pointer"
                          >
                            −
                          </button>
                          <span className="px-2.5 text-[12px] font-semibold tabular-nums">
                            {line.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(line.lineId, 1)}
                            aria-label="Aumentar cantidad"
                            className="flex size-8 items-center justify-center text-[13px] hover:bg-bg-elevated cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                        <span className="text-[12.5px] font-semibold tabular-nums">
                          $
                          {(
                            line.garment.priceAmount * line.quantity
                          ).toLocaleString("es-CO")}{" "}
                          COP
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="border-t border-bg-dark/10 bg-bg-primary px-6 py-5">
            <div className="flex items-baseline justify-between">
              <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-text-muted">
                Subtotal
              </span>
              <b className="text-[19px] font-semibold tabular-nums">
                ${subtotalCop.toLocaleString("es-CO")} COP
              </b>
            </div>
            <a
              href={buildWhatsAppOrderUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className={`btn-primary mt-4 w-full justify-between ${
                items.length === 0 ? "pointer-events-none opacity-40" : ""
              }`}
            >
              <span>Finalizar pedido por WhatsApp</span>
              <span>↗</span>
            </a>
            <p className="mt-3 text-center text-[10px] font-medium uppercase tracking-[0.18em] text-text-muted">
              Daily Boutique · Envíos en Colombia
            </p>
          </div>
        </aside>
      </div>
    </>
  );
}
