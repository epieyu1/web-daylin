"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { RailGarment } from "@/content/rail-data";
import { useBag } from "./BagContext";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";

export function ProductDetailClient({ garment }: { garment: RailGarment }) {
  const { addItem, openBag } = useBag();
  const [view, setView] = useState<"front" | "side" | "wear">("front");
  const [size, setSize] = useState<string>(garment.variants.find((v) => v.available)?.size ?? "M");
  const [qty, setQty] = useState(1);

  const isAvailable = garment.variants.find((v) => v.size === size)?.available ?? true;
  const handleAdd = () => {
    addItem(garment, size, qty);
    openBag();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#E9DFD6] text-[#0F0F0F]">
      <SiteHeader />
      <main className="flex-1 px-5 pt-24 pb-24 sm:px-10">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-8 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#6E6765]">
            <Link href="/coleccion" className="hover:text-[#0F0F0F]">← Catálogo</Link>
            <span>/</span>
            <span className="text-[#0F0F0F]">{garment.title}</span>
          </div>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="relative flex aspect-[4/5] w-full items-center justify-center overflow-hidden rounded-3xl bg-[#F4ECE4] p-6">
                <Image
                  src={garment.images[view]}
                  alt={`${garment.title} (${view})`}
                  fill
                  priority
                  sizes="(min-width: 1024px) 55vw, 94vw"
                  className="object-cover object-top"
                />
              </div>

              <div className="mt-4 grid grid-cols-3 gap-3">
                {(["front", "side", "wear"] as const).map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setView(v)}
                    className={`min-h-[42px] rounded-full font-mono text-[11px] uppercase transition-colors cursor-pointer ${
                      view === v ? "bg-[#0F0F0F] text-[#F4ECE4] font-semibold" : "bg-[#F4ECE4] text-[#4A4545] hover:bg-[#DECCBF]"
                    }`}
                  >
                    {v === "front" ? "Frente" : v === "side" ? "Lado" : "Puesta"}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 lg:sticky lg:top-24 lg:self-start">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#6E6765]">
                Pieza {garment.indexLabel} / 12 · {garment.collectionName}
              </p>
              <h1 className="display-l mt-2">{garment.title}</h1>
              <p className="mt-2 font-mono text-[13px] text-[#4A4545]">{garment.colorLabel}</p>

              <div className="mt-6 flex items-baseline gap-3">
                <b className="font-mono text-[26px] font-bold">{garment.priceFormatted} COP</b>
              </div>

              <p className="mt-5 text-[15px] leading-relaxed text-[#4A4545]">{garment.blurb}</p>

              <dl className="mt-6 grid grid-cols-2 gap-4 rounded-2xl bg-[#F4ECE4] p-5 text-[13px]">
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6E6765]">Composición</dt>
                  <dd className="mt-1 font-medium text-[#0F0F0F]">{garment.composition}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6E6765]">Calce</dt>
                  <dd className="mt-1 font-medium text-[#0F0F0F]">{garment.fit}</dd>
                </div>
              </dl>

              <div className="mt-7">
                <div className="flex justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-[#6E6765]">
                  <span>Talla</span>
                  <b className="text-[#0F0F0F]">{size}</b>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {garment.variants.map((v) => (
                    <button
                      key={v.id}
                      type="button"
                      disabled={!v.available}
                      onClick={() => setSize(v.size)}
                      className={`min-h-[44px] min-w-[52px] rounded-full px-4 font-mono text-[12px] transition-colors cursor-pointer ${
                        size === v.size ? "bg-[#0F0F0F] text-[#F4ECE4] font-semibold" : "bg-[#F4ECE4] text-[#0F0F0F] hover:bg-[#DECCBF]"
                      } ${!v.available ? "opacity-35 line-through cursor-not-allowed" : ""}`}
                    >
                      {v.size}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex items-center gap-3">
                <div className="inline-flex h-[48px] items-center rounded-full bg-[#F4ECE4] px-2">
                  <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} className="flex size-9 items-center justify-center text-[16px] cursor-pointer">−</button>
                  <span className="w-8 text-center font-mono text-[13px] font-semibold">{qty}</span>
                  <button type="button" onClick={() => setQty((q) => q + 1)} className="flex size-9 items-center justify-center text-[16px] cursor-pointer">+</button>
                </div>
                <button type="button" disabled={!isAvailable} onClick={handleAdd} className="btn-primary flex-1 justify-between disabled:opacity-40">
                  <span>{isAvailable ? "Añadir a la bolsa" : "Agotada"}</span>
                  <span className="font-mono text-[12px]">{garment.priceFormatted}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
