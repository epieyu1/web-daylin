import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";

export const metadata: Metadata = {
  title: "Preguntas frecuentes",
  description: "Dudas sobre tallas, pagos y envíos en Dailyn Boutique.",
  alternates: { canonical: "/preguntas" },
};

const FAQS = [
  {
    q: "¿Cómo realizo un pedido en la tienda?",
    a: "Selecciona tus prendas y tallas en el escaparate o en el catálogo, agrégalas a tu bolsa y envía el resumen directo por WhatsApp para confirmar disponibilidad y pago.",
  },
  {
    q: "¿Qué tallas manejan?",
    a: "Trabajamos tallas XS, S, M y L según la disponibilidad de cada referencia.",
  },
  {
    q: "¿Hacen envíos a todo el país?",
    a: "Sí, despachamos a toda Colombia. Los pedidos iguales o superiores a $300.000 COP tienen envío nacional gratis.",
  },
];

export default function PreguntasPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#E9DFD6] text-[#0F0F0F]">
      <SiteHeader />
      <main className="flex-1 px-5 pt-28 pb-24 sm:px-10">
        <div className="mx-auto max-w-[820px]">
          <p className="eyebrow">Ayuda</p>
          <h1 className="display-l mt-2">Preguntas frecuentes</h1>
          <div className="mt-10 space-y-4">
            {FAQS.map((item) => (
              <div key={item.q} className="rounded-3xl bg-[#F4ECE4] p-7">
                <h2 className="font-display text-[22px]">{item.q}</h2>
                <p className="mt-2 text-[14px] leading-relaxed text-[#4A4545]">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
