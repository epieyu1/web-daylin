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
        <div role="status" aria-live="polite" className="fixed left-1/2 top-20 z-50 -translate-x-1/2">
          <div className="flex items-center gap-4 rounded-full bg-[#0F0F0F] px-5 py-2.5 text-[12px] text-[#F4ECE4] shadow-xl">
            <span>{toastMessage}</span>
            <button
              type="button"
              onClick={openBag}
              className="rounded-full bg-[#F4ECE4] px-3 py-1 text-[11px] font-semibold text-[#0F0F0F] cursor-pointer"
            >
              Ver bolsa ({totalCount})
            </button>
          </div>
        </div>
      )}

      <div
        className={`fixed inset-0 z-50 transition-opacity duration-300 ${isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
        aria-hidden={!isOpen}
      >
        <div className="absolute inset-0 bg-[#0F0F0F]/40" onClick={closeBag} />
        <aside
          role="dialog"
          aria-modal="true"
          aria-label="Tu bolsa de compras"
          className={`absolute right-0 top-0 flex h-full w-full max-w-[440px] flex-col justify-between bg-[#F4ECE4] text-[#0F0F0F] shadow-2xl transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${isOpen ? "translate-x-0" : "translate-x-full"}`}
        >
          <div>
            <div className="flex items-center justify-between px-6 py-5">
              <div className="flex items-baseline gap-2.5">
                <h2 className="font-display text-[26px] tracking-[-0.02em]">Tu Bolsa</h2>
                <span className="rounded-full bg-[#E9DFD6] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#0F0F0F]">
                  {totalCount}
                </span>
              </div>
              <button
                type="button"
                onClick={closeBag}
                aria-label="Cerrar bolsa"
                className="flex size-10 items-center justify-center rounded-full bg-[#E9DFD6] text-[13px] hover:bg-[#DECCBF] cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="bg-[#E9DFD6] px-6 py-3.5">
              <p className="text-[12px] text-[#4A4545]">
                {remaining > 0 ? (
                  <>
                    Te faltan <b className="font-mono text-[#0F0F0F]">${remaining.toLocaleString("es-CO")} COP</b> para envío gratis
                  </>
                ) : (
                  <b className="text-[#0F0F0F]">Envío nacional gratis incluido</b>
                )}
              </p>
              <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-[#0F0F0F]/10">
                <div
                  className="h-full origin-left bg-[#B01E1A] transition-transform duration-500"
                  style={{ transform: `scaleX(${progressRatio})` }}
                />
              </div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto px-6 py-4">
            {items.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center text-center">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#6E6765]">Bolsa vacía</p>
                <p className="mt-2 max-w-[26ch] font-display text-[22px]">
                  Selecciona una prenda del escaparate para comenzar.
                </p>
                <button type="button" onClick={closeBag} className="btn-primary mt-6">
                  Explorar escaparate
                </button>
              </div>
            ) : (
              <ul className="space-y-4">
                {items.map((line) => (
                  <li key={line.lineId} className="flex gap-4 rounded-2xl bg-[#E9DFD6] p-3">
                    <div className="relative h-24 w-18 flex-none overflow-hidden rounded-xl bg-[#F4ECE4]">
                      <Image src={line.garment.images.front} alt={line.garment.title} fill sizes="80px" className="object-cover object-top" />
                    </div>
                    <div className="flex flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <Link href={`/coleccion/${line.garment.slug}`} onClick={closeBag} className="font-display text-[17px] hover:underline">
                            {line.garment.title}
                          </Link>
                          <p className="font-mono text-[11px] text-[#6E6765]">
                            {line.garment.colorLabel} · Talla {line.size}
                          </p>
                        </div>
                        <button type="button" onClick={() => removeItem(line.lineId)} className="text-[11px] font-medium text-[#6E6765] hover:text-[#0F0F0F] cursor-pointer">
                          Quitar
                        </button>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center rounded-full bg-[#F4ECE4] px-1">
                          <button type="button" onClick={() => updateQuantity(line.lineId, -1)} aria-label="Disminuir cantidad" className="flex size-8 items-center justify-center text-[13px] cursor-pointer">−</button>
                          <span className="px-2 font-mono text-[12px] font-semibold">{line.quantity}</span>
                          <button type="button" onClick={() => updateQuantity(line.lineId, 1)} aria-label="Aumentar cantidad" className="flex size-8 items-center justify-center text-[13px] cursor-pointer">+</button>
                        </div>
                        <span className="font-mono text-[13px] font-semibold">
                          ${(line.garment.priceAmount * line.quantity).toLocaleString("es-CO")} COP
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="bg-[#E9DFD6] px-6 py-5">
            <div className="flex items-baseline justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6E6765]">Subtotal</span>
              <b className="font-mono text-[19px] font-bold">${subtotalCop.toLocaleString("es-CO")} COP</b>
            </div>
            <a
              href={buildWhatsAppOrderUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className={`btn-primary mt-4 w-full justify-between ${items.length === 0 ? "opacity-40 pointer-events-none" : ""}`}
            >
              <span>Finalizar pedido por WhatsApp</span>
              <span>↗</span>
            </a>
            <p className="mt-3 text-center font-mono text-[10px] uppercase tracking-[0.12em] text-[#6E6765]">
              Dailyn Boutique · Envíos en Colombia
            </p>
          </div>
        </aside>
      </div>
    </>
  );
}
