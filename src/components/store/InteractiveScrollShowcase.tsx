"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo } from "react";
import {
  RAIL_GARMENTS,
  TOTAL_PIECES,
  type RailGarment,
} from "@/content/rail-data";
import { dailyBoutique } from "@/content/site";
import { useBag } from "./BagContext";
import { CatalogProductCard } from "./CatalogProductCard";
import { EditorialCurtain } from "@/components/motion/EditorialCurtain";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { SplitReveal } from "@/components/motion/SplitReveal";

const CURATED_IDS = ["d08", "d12", "d10", "d11"] as const;

export function InteractiveScrollShowcase({
  onQuickLook,
}: {
  onQuickLook?: (garment: RailGarment) => void;
}) {
  const { addItem, buyNow } = useBag();

  const curatedProducts = useMemo(
    () =>
      CURATED_IDS.map((id) => RAIL_GARMENTS.find((g) => g.id === id)).filter(
        (g): g is RailGarment => Boolean(g)
      ),
    []
  );

  const categoryTiles = useMemo(
    () => [
      {
        title: "Tops",
        href: "/tienda?categoria=tops",
        image: "/images/catalog/d12.avif",
        objectPosition: "object-[60%_16%]",
        count: RAIL_GARMENTS.filter((g) => g.category === "Tops").length,
      },
      {
        title: "Corsés",
        href: "/tienda?categoria=corses",
        image: "/images/catalog/d03.avif",
        objectPosition: "object-[50%_20%]",
        count: RAIL_GARMENTS.filter((g) => g.category === "Corsés").length,
      },
      {
        title: "Blusas",
        href: "/tienda?categoria=blusas",
        image: "/images/catalog/d08.avif",
        objectPosition: "object-[50%_15%]",
        count: RAIL_GARMENTS.filter((g) => g.category === "Blusas").length,
      },
      {
        title: "Conjuntos y vestidos",
        href: "/tienda?categoria=conjuntos",
        image: "/images/catalog/d06.avif",
        objectPosition: "object-[50%_15%]",
        count: RAIL_GARMENTS.filter(
          (g) => g.category === "Conjuntos" || g.category === "Vestidos"
        ).length,
      },
    ],
    []
  );

  const phone = dailyBoutique.whatsappNumber.replace(/\D/g, "");
  const conciergeWaHref = `https://wa.me/${phone}?text=${encodeURIComponent(
    "Hola Dailyn Boutique, quiero asesoría de talla y disponibilidad."
  )}`;

  const handleOrderProduct = (g: RailGarment, size?: string) => {
    const preferredSize =
      size ??
      g.variants.find((v) => v.available && v.size === "M")?.size ??
      g.variants.find((v) => v.available)?.size ??
      "M";
    buyNow(g, preferredSize, 1);
  };

  const handleAddProductToBag = (g: RailGarment, size?: string) => {
    const preferredSize =
      size ??
      g.variants.find((v) => v.available && v.size === "M")?.size ??
      g.variants.find((v) => v.available)?.size ??
      "M";
    addItem(g, preferredSize, 1);
  };

  return (
    <div>
      {/* 1. SELECCIÓN DESTACADA (TRAVERTINO TOSTADO CON TEXTURA ESTUCO) */}
      <section
        id="seleccion"
        aria-label="Selección destacada de Dailyn Boutique"
        className="scroll-mt-20 bg-bg-primary bg-stucco py-14 md:py-24"
      >
        <div className="container-editorial">
          <div className="flex items-end justify-between gap-4 pb-8">
            <div>
              <p className="eyebrow">Selección editorial</p>
              <SplitReveal
                as="h2"
                className="serif-section mt-1.5 text-text-primary"
              >
                Piezas destacadas
              </SplitReveal>
            </div>

            <Link
              href="/tienda"
              className="type-body-sm inline-flex shrink-0 items-center gap-2 border-b border-bg-dark/25 pb-1 text-text-primary transition-colors hover:border-accent hover:text-accent"
            >
              <span>Ver las {TOTAL_PIECES} piezas</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-4">
            {curatedProducts.map((garment) => (
              <CatalogProductCard
                key={garment.id}
                garment={garment}
                onOrder={handleOrderProduct}
                onAddToBag={handleAddProductToBag}
                onQuickLook={onQuickLook}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 2. EXPLORA POR SILUETA (DURAZNO ARCILLA APASTELADO CON TEXTURA ESTUCO) */}
      <section
        id="siluetas"
        aria-label="Explora por silueta en Dailyn Boutique"
        className="scroll-mt-20 border-y border-bg-dark/10 bg-bg-sage-soft bg-stucco py-14 text-text-primary md:py-24"
      >
        <div className="container-editorial">
          <div className="flex flex-col justify-between gap-4 pb-8 md:flex-row md:items-end">
            <div>
              <p className="eyebrow text-accent-warm">Catálogo unificado</p>
              <SplitReveal
                as="h2"
                className="serif-section mt-1.5 text-text-primary"
              >
                Explora por silueta
              </SplitReveal>
            </div>

            <p className="type-body hidden max-w-[38ch] text-text-secondary md:block">
              Cada línea está pensada por su caída, estructura y comodidad para
              lucirte del día a la noche sin complicarte.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {categoryTiles.map((tile, idx) => (
              <Link key={tile.title} href={tile.href} className="group block">
                <EditorialCurtain
                  delay={idx * 0.06}
                  className="relative aspect-[4/5] w-full rounded-[6px] bg-bg-surface"
                >
                  <Image
                    src={tile.image}
                    alt={`${tile.title} — Dailyn Boutique`}
                    fill
                    sizes="(min-width: 1024px) 23vw, 47vw"
                    className={`object-cover ${tile.objectPosition} transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]`}
                  />
                </EditorialCurtain>
                <div className="mt-3 flex items-baseline justify-between gap-2 border-b border-bg-dark/15 pb-2.5">
                  <h3 className="display-m text-text-primary transition-colors group-hover:text-accent-warm">
                    {tile.title}
                  </h3>
                  <span className="type-ui text-text-secondary tabular-nums">
                    {tile.count} →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. NUESTRA HISTORIA (TERRACOTA APASTELADO SUAVE CON TEXTURA ESTUCO) */}
      <section
        id="historia"
        aria-label="Historia de Dailyn Boutique"
        className="scroll-mt-20 bg-bg-elevated bg-stucco py-14 text-text-primary md:py-24"
      >
        <div className="container-editorial grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-5 lg:col-span-5">
            <EditorialCurtain
              parallax
              className="relative aspect-[4/5] w-full rounded-[6px] bg-bg-elevated"
            >
              <Image
                src="/images/catalog/d12.avif"
                alt="Selección de prendas en Dailyn Boutique"
                fill
                sizes="(min-width: 1024px) 460px, (min-width: 768px) 42vw, 100vw"
                className="object-cover object-[60%_16%]"
              />
            </EditorialCurtain>
          </div>

          <div className="md:col-span-7 lg:col-span-6 lg:col-start-7">
            <p className="eyebrow">Nuestra historia</p>
            <SplitReveal
              as="h2"
              className="serif-section mt-2 text-text-primary"
            >
              Prendas elegidas con gusto para vestirte sin complicarte.
            </SplitReveal>

            <p className="type-body mt-4 max-w-[48ch] text-text-secondary">
              Dailyn Boutique nació con una idea concreta: reunir en un solo
              lugar esas prendas que realmente favorecen al probárselas. En vez
              de catálogos interminables, elegimos lotes pequeños de tops,
              corsés y blusas en satén por su corte, caída y textura.
            </p>

            <p className="type-body mt-3 hidden max-w-[48ch] text-text-secondary sm:block">
              Cada pedido se acompaña de principio a fin por WhatsApp para
              validar medidas, resolver dudas de talla y despachar a cualquier
              ciudad de Colombia con atención directa.
            </p>

            <div className="mt-6 md:mt-8">
              <MagneticButton>
                <Link
                  href="/tienda"
                  className="btn-roll rounded-full border border-bg-dark/22 bg-bg-surface/90 text-text-primary hover:border-bg-dark/45 hover:bg-bg-primary"
                >
                  <span className="btn-roll__mask">
                    <span className="btn-roll__line">Conocer la tienda</span>
                    <span
                      aria-hidden="true"
                      className="btn-roll__line btn-roll__line--ghost"
                    >
                      Conocer la tienda
                    </span>
                  </span>
                  <span aria-hidden="true" className="btn-roll__arrow">
                    →
                  </span>
                </Link>
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CIERRE DE CONVERSIÓN POR WHATSAPP (TRAVERTINO TOSTADO ANTES DEL FOOTER ESPRESSO) */}
      <section
        id="asesoria"
        aria-label="Asesoría de talla por WhatsApp"
        className="border-t border-bg-dark/10 bg-bg-primary bg-stucco py-12 text-text-primary md:py-16"
      >
        <div className="container-editorial flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="eyebrow">Asesoría personalizada</p>
            <SplitReveal
              as="h2"
              className="serif-section mt-1.5 text-text-primary"
            >
              ¿Dudas con tu talla?
            </SplitReveal>
            <p className="type-body mt-2 hidden max-w-[44ch] text-text-secondary md:block">
              Validamos medidas, caída y disponibilidad contigo en minutos antes
              de despachar tu pedido.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <MagneticButton className="w-full sm:w-auto">
              <a
                href={conciergeWaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-roll w-full justify-center rounded-full border border-bg-dark/18 bg-bg-sage-soft text-text-primary hover:border-accent/45 hover:bg-bg-elevated sm:w-auto"
              >
                <span className="btn-roll__mask">
                  <span className="btn-roll__line">Consultar por WhatsApp</span>
                  <span
                    aria-hidden="true"
                    className="btn-roll__line btn-roll__line--ghost"
                  >
                    Consultar por WhatsApp
                  </span>
                </span>
                <span aria-hidden="true" className="btn-roll__arrow">
                  →
                </span>
              </a>
            </MagneticButton>

            <Link
              href="/preguntas#tallas"
              className="btn-secondary w-full rounded-full bg-bg-surface/85 sm:w-auto"
            >
              Guía de tallas
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
