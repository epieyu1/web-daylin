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
          <div className="type-ui flex items-center justify-between gap-3 rounded-[3px] border border-text-on-dark/15 bg-bg-dark px-4 py-3 text-text-on-dark shadow-2xl">
            <span className="truncate">{toastMessage}</span>
            <button
              type="button"
              onClick={openBag}
              className="type-meta shrink-0 rounded-[2px] bg-accent-warm px-3 py-1.5 text-text-on-dark transition-colors hover:bg-accent-light hover:text-bg-dark cursor-pointer"
            >
              Ver bolsa ({totalCount})
            </button>
          </div>
        </div>
      )}

      <div
        className={`fixed inset-0 z-50 overflow-hidden transition-opacity duration-300 ${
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
          className={`absolute right-0 top-0 flex h-full w-full max-w-[min(440px,100vw)] flex-col justify-between overflow-x-hidden bg-bg-surface text-text-primary shadow-2xl transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div>
            <div className="flex items-center justify-between border-b border-bg-dark/10 px-4 py-4 sm:px-6 sm:py-5">
              <div className="flex items-baseline gap-2.5">
                <h2 className="display-m leading-none">Tu bolsa</h2>
                <span className="type-meta rounded-[2px] bg-bg-dark px-2 py-0.5 text-text-on-dark tabular-nums">
                  {totalCount}
                </span>
              </div>
              <button
                type="button"
                onClick={closeBag}
                aria-label="Cerrar bolsa"
                className="type-ui flex size-10 items-center justify-center rounded-full border border-bg-dark/12 bg-bg-primary transition-colors hover:bg-bg-dark hover:text-text-on-dark cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="border-b border-bg-dark/10 bg-bg-primary px-4 py-3.5 sm:px-6">
              <p className="type-ui text-text-secondary">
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

          <div className="flex-1 overflow-x-hidden overflow-y-auto px-4 py-4 sm:px-6">
            {items.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center text-center">
                <p className="eyebrow">Bolsa vacía</p>
                <p className="display-m mt-2 max-w-[26ch]">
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
                    className="flex min-w-0 gap-3 rounded-[4px] border border-bg-dark/10 bg-bg-primary p-3 sm:gap-3.5"
                  >
                    <Link
                      href={`/coleccion/${line.garment.slug}`}
                      onClick={closeBag}
                      className="relative h-24 w-[72px] flex-none overflow-hidden rounded-[4px] bg-bg-hero"
                    >
                      <Image
                        src={line.garment.images.front}
                        alt={line.garment.title}
                        fill
                        sizes="80px"
                        className="object-cover object-top"
                      />
                    </Link>
                    <div className="flex min-w-0 flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0 flex-1">
                          <Link
                            href={`/coleccion/${line.garment.slug}`}
                            onClick={closeBag}
                            className="type-body-sm block truncate font-semibold text-text-primary hover:text-accent"
                          >
                            {line.garment.title}
                          </Link>
                          <p className="type-meta mt-0.5 truncate text-text-muted">
                            {line.garment.colorLabel} · Talla {line.size}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(line.lineId)}
                          className="type-ui shrink-0 text-text-muted hover:text-text-primary cursor-pointer"
                        >
                          Quitar
                        </button>
                      </div>

                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                        <div className="inline-flex items-center rounded-[2px] border border-bg-dark/12 bg-bg-surface">
                          <button
                            type="button"
                            onClick={() => updateQuantity(line.lineId, -1)}
                            aria-label="Disminuir cantidad"
                            className="type-ui flex size-8 items-center justify-center hover:bg-bg-elevated cursor-pointer"
                          >
                            −
                          </button>
                          <span className="type-ui px-2.5 font-semibold tabular-nums">
                            {line.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(line.lineId, 1)}
                            aria-label="Aumentar cantidad"
                            className="type-ui flex size-8 items-center justify-center hover:bg-bg-elevated cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                        <span className="type-price text-text-primary">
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

          <div className="border-t border-bg-dark/10 bg-bg-primary px-4 py-4 sm:px-6 sm:py-5">
            <div className="flex items-baseline justify-between">
              <span className="type-meta text-text-muted">
                Subtotal
              </span>
              <b className="type-price-lg text-text-primary">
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
            <p className="type-meta mt-3 text-center text-text-muted">
              Dailyn Boutique · Envíos en Colombia
            </p>
          </div>
        </aside>
      </div>
    </>
  );
}
