"use client";

import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { useBag } from "@/components/store/BagContext";

export default function BolsaPage() {
  const {
    items,
    totalCount,
    subtotalCop,
    freeShippingThresholdCop,
    updateQuantity,
    removeItem,
    clearBag,
    buildWhatsAppOrderUrl,
  } = useBag();

  const missingFree = Math.max(0, freeShippingThresholdCop - subtotalCop);

  return (
    <div className="flex min-h-screen flex-col bg-bg-primary text-text-primary">
      <SiteHeader />
      <main className="flex-1 pt-24 pb-20 sm:pt-28">
        <div className="container-editorial max-w-[1160px]">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-bg-dark/10 pb-6">
            <div>
              <p className="eyebrow">Tu selección · Daily Boutique</p>
              <h1 className="display-l mt-1.5 uppercase">
                Mi bolsa ({totalCount})
              </h1>
            </div>
            <Link href="/tienda" className="btn-secondary">
              ← Seguir viendo prendas
            </Link>
          </div>

          {items.length === 0 ? (
            <div className="mt-10 border border-bg-dark/10 bg-bg-surface p-10 text-center">
              <p className="font-serif text-[28px] uppercase text-text-primary">
                Tu bolsa está vacía
              </p>
              <p className="mt-2 text-[13.5px] text-text-secondary">
                Explora la selección o la tienda para añadir tus piezas
                favoritas.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Link href="/#escaparate" className="btn-primary">
                  Ir al inicio
                </Link>
                <Link href="/tienda" className="btn-secondary">
                  Ver tienda completa
                </Link>
              </div>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-8">
                {items.map((item) => (
                  <div
                    key={item.lineId}
                    className="flex gap-4 border border-bg-dark/10 bg-bg-surface p-4"
                  >
                    <Link
                      href={`/coleccion/${item.garment.slug}`}
                      className="relative h-28 w-22 shrink-0 overflow-hidden bg-bg-hero"
                    >
                      <Image
                        src={item.garment.images.front}
                        alt={item.garment.title}
                        fill
                        sizes="96px"
                        className="object-cover object-top"
                      />
                    </Link>

                    <div className="flex flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <Link
                            href={`/coleccion/${item.garment.slug}`}
                            className="text-[13px] font-semibold uppercase tracking-[0.06em] text-text-primary hover:text-accent"
                          >
                            {item.garment.title}
                          </Link>
                          <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.12em] text-text-muted">
                            Talla {item.size} · {item.garment.colorLabel}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(item.lineId)}
                          className="text-[12px] font-medium text-text-muted hover:text-text-primary cursor-pointer"
                        >
                          Quitar
                        </button>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center rounded-[2px] border border-bg-dark/12 bg-bg-primary">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.lineId, -1)}
                            aria-label="Disminuir cantidad"
                            className="flex size-9 items-center justify-center text-[14px] hover:bg-bg-elevated cursor-pointer"
                          >
                            −
                          </button>
                          <span className="px-3 font-mono text-[12px] font-semibold tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.lineId, 1)}
                            aria-label="Aumentar cantidad"
                            className="flex size-9 items-center justify-center text-[14px] hover:bg-bg-elevated cursor-pointer"
                          >
                            +
                          </button>
                        </div>

                        <span className="font-mono text-[14px] font-semibold text-text-primary tabular-nums">
                          $
                          {(
                            item.garment.priceAmount * item.quantity
                          ).toLocaleString("es-CO")}{" "}
                          COP
                        </span>
                      </div>
                    </div>
                  </div>
                ))}

                <button
                  type="button"
                  onClick={clearBag}
                  className="text-[12px] font-medium text-text-muted underline underline-offset-4 hover:text-text-primary cursor-pointer"
                >
                  Vaciar bolsa
                </button>
              </div>

              <aside className="h-fit border border-bg-dark/10 bg-bg-surface p-6 lg:col-span-4">
                <h2 className="font-serif text-[26px] uppercase text-text-primary">
                  Resumen del pedido
                </h2>
                <p className="mt-2 text-[12.5px] text-text-secondary">
                  {missingFree === 0
                    ? "Tu pedido aplica para envío nacional gratis."
                    : `Te faltan $${missingFree.toLocaleString("es-CO")} COP para envío nacional gratis.`}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-bg-dark/10 pt-4">
                  <span className="text-[13px] font-medium text-text-secondary">
                    Subtotal
                  </span>
                  <b className="font-mono text-[18px] font-bold text-text-primary tabular-nums">
                    ${subtotalCop.toLocaleString("es-CO")} COP
                  </b>
                </div>

                <a
                  href={buildWhatsAppOrderUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary mt-6 w-full justify-between"
                >
                  <span>Enviar pedido por WhatsApp</span>
                  <span aria-hidden="true">↗</span>
                </a>
                <p className="mt-3 text-center text-[11.5px] text-text-muted">
                  Confirmaremos tallas y método de pago contigo antes del
                  despacho.
                </p>
              </aside>
            </div>
          )}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
