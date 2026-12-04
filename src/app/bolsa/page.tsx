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
    <div className="flex min-h-screen flex-col bg-[#E9DFD6] text-[#0F0F0F]">
      <SiteHeader />
      <main className="flex-1 px-5 pt-24 pb-20 sm:px-8 sm:pt-28">
        <div className="mx-auto max-w-[1120px]">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#0F0F0F]/10 pb-6">
            <div>
              <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#6E6765]">
                Tu selección · Dailyn Boutique
              </p>
              <h1 className="font-display mt-1 text-[36px] leading-none sm:text-[46px]">
                Mi bolsa ({totalCount})
              </h1>
            </div>
            <Link href="/tienda" className="btn-secondary">
              ← Seguir viendo prendas
            </Link>
          </div>

          {items.length === 0 ? (
            <div className="mt-10 rounded-3xl bg-[#F4ECE4] p-10 text-center shadow-xs">
              <p className="font-display text-[26px] text-[#0F0F0F]">
                Tu bolsa está vacía
              </p>
              <p className="mt-2 text-[13.5px] text-[#4A4545]">
                Explora el escaparate o la tienda para añadir tus piezas
                favoritas.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Link href="/#escaparate" className="btn-primary">
                  Ir al escaparate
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
                    className="flex gap-4 rounded-2xl bg-[#F4ECE4] p-4 shadow-xs"
                  >
                    <Link
                      href={`/coleccion/${item.garment.slug}`}
                      className="relative h-28 w-22 shrink-0 overflow-hidden rounded-xl bg-[#DECCBF]/40"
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
                            className="text-[15px] font-semibold text-[#0F0F0F] hover:text-[#B01E1A]"
                          >
                            {item.garment.title}
                          </Link>
                          <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#6E6765]">
                            Talla {item.size} · {item.garment.colorLabel}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(item.lineId)}
                          className="text-[12px] font-medium text-[#6E6765] hover:text-[#B01E1A] cursor-pointer"
                        >
                          Quitar
                        </button>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center rounded-full bg-[#E9DFD6] p-0.5">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.lineId, -1)}
                            aria-label="Disminuir cantidad"
                            className="flex size-8 items-center justify-center rounded-full text-[14px] hover:bg-[#DECCBF] cursor-pointer"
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
                            className="flex size-8 items-center justify-center rounded-full text-[14px] hover:bg-[#DECCBF] cursor-pointer"
                          >
                            +
                          </button>
                        </div>

                        <span className="font-mono text-[14px] font-semibold text-[#0F0F0F] tabular-nums">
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
                  className="text-[12px] font-medium text-[#6E6765] underline underline-offset-4 hover:text-[#0F0F0F] cursor-pointer"
                >
                  Vaciar bolsa
                </button>
              </div>

              <aside className="h-fit rounded-2xl bg-[#F4ECE4] p-6 shadow-xs lg:col-span-4">
                <h2 className="font-display text-[24px] text-[#0F0F0F]">
                  Resumen del pedido
                </h2>
                <p className="mt-2 text-[12.5px] text-[#4A4545]">
                  {missingFree === 0
                    ? "Tu pedido aplica para envío nacional gratis."
                    : `Te faltan $${missingFree.toLocaleString("es-CO")} COP para envío nacional gratis.`}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-[#0F0F0F]/10 pt-4">
                  <span className="text-[13px] font-medium text-[#4A4545]">
                    Subtotal
                  </span>
                  <span className="font-mono text-[17px] font-bold text-[#0F0F0F] tabular-nums">
                    ${subtotalCop.toLocaleString("es-CO")} COP
                  </span>
                </div>

                <a
                  href={buildWhatsAppOrderUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary mt-6 w-full"
                >
                  Enviar pedido por WhatsApp →
                </a>
              </aside>
            </div>
          )}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
