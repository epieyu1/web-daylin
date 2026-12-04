"use client";

import Image from "next/image";
import Link from "next/link";
import type { RailGarment } from "@/content/rail-data";

type Props = {
  garment: RailGarment;
  onOrder: (garment: RailGarment) => void;
  onAddToBag: (garment: RailGarment) => void;
};

export function CatalogProductCard({ garment, onOrder, onAddToBag }: Props) {
  return (
    <article className="group flex flex-col">
      <Link
        href={`/coleccion/${garment.slug}`}
        className="relative aspect-[4/5] w-full overflow-hidden rounded-lg bg-[#DECCBF]/45"
      >
        <Image
          src={garment.images.front}
          alt={`${garment.title} — ${garment.colorLabel}`}
          fill
          sizes="(min-width: 1024px) 18vw, (min-width: 640px) 30vw, 46vw"
          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
      </Link>

      <div className="mt-3 flex flex-col gap-2">
        <Link
          href={`/coleccion/${garment.slug}`}
          className="block truncate text-[13px] font-medium tracking-[-0.005em] text-[#0F0F0F] transition-colors hover:text-[#6E6765]"
        >
          {garment.title}
        </Link>

        <div className="flex items-center justify-between gap-1.5">
          <span className="font-mono text-[12.5px] font-normal text-[#4A4545] tabular-nums sm:text-[13px]">
            {garment.priceFormatted}
          </span>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onAddToBag(garment)}
              aria-label={`Añadir ${garment.title} a la bolsa`}
              title="Añadir a la bolsa"
              className="flex size-[30px] shrink-0 items-center justify-center rounded-full border border-[#0F0F0F]/16 bg-transparent text-[#0F0F0F] transition-colors hover:border-[#0F0F0F] hover:bg-[#DECCBF]/50 cursor-pointer"
            >
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M6 8h12l1 12H5L6 8Z" />
                <path d="M9 8V6a3 3 0 0 1 6 0v2" />
              </svg>
            </button>

            <button
              type="button"
              onClick={() => onOrder(garment)}
              className="inline-flex min-h-[30px] shrink-0 items-center justify-center rounded-full bg-[#0F0F0F] px-3 text-[11px] font-medium tracking-[0.03em] text-[#F4ECE4] transition-colors hover:bg-[#B01E1A] cursor-pointer"
            >
              Pedir
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
