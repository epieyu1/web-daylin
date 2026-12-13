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
    a: "Selecciona tus prendas y tallas en el inicio o en el catálogo, agrégalas a tu bolsa y envía el resumen directo por WhatsApp para confirmar disponibilidad y pago.",
  },
  {
    q: "¿Qué tallas manejan?",
    a: "Trabajamos tallas XS, S, M y L según la disponibilidad de cada referencia. Consulta nuestra tabla guía más abajo.",
  },
  {
    q: "¿Hacen envíos a todo el país?",
    a: "Sí, despachamos a toda Colombia. Los pedidos iguales o superiores a $300.000 COP tienen envío nacional gratis.",
  },
];

const SIZE_TABLE = [
  { size: "XS", bust: "80–84 cm", waist: "60–64 cm", hip: "86–90 cm" },
  { size: "S", bust: "85–89 cm", waist: "65–69 cm", hip: "91–95 cm" },
  { size: "M", bust: "90–95 cm", waist: "70–75 cm", hip: "96–101 cm" },
  { size: "L", bust: "96–102 cm", waist: "76–82 cm", hip: "102–108 cm" },
];

export default function PreguntasPage() {
  return (
    <div className="flex min-h-screen flex-col bg-bg-primary text-text-primary">
      <SiteHeader />
      <main className="flex-1 pt-24 pb-20 sm:pt-28">
        <div className="container-editorial max-w-[860px]">
          <p className="eyebrow">Ayuda · Dailyn Boutique</p>
          <h1 className="display-l mt-2">Preguntas frecuentes</h1>

          <div className="mt-8 space-y-3 md:mt-10">
            {FAQS.map((item, idx) => (
              <details
                key={item.q}
                open={idx === 0}
                className="group border border-bg-dark/10 bg-bg-surface p-5 md:p-6"
              >
                <summary className="display-m flex cursor-pointer list-none items-center justify-between gap-4 text-text-primary">
                  <span>{item.q}</span>
                  <span
                    aria-hidden="true"
                    className="text-[18px] font-semibold text-accent transition-transform duration-200 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="type-body mt-3 text-text-secondary">{item.a}</p>
              </details>
            ))}
          </div>

          <section
            id="tallas"
            aria-label="Guía de tallas"
            className="mt-12 scroll-mt-24 border border-bg-dark/10 bg-bg-surface p-6 sm:p-8 md:mt-14"
          >
            <p className="eyebrow">Referencia de medidas</p>
            <h2 className="display-m mt-1.5">Guía de tallas</h2>
            <div className="mt-5 overflow-x-auto">
              <table className="w-full min-w-[420px] border-collapse text-left text-[13px] md:text-[14px]">
                <thead>
                  <tr className="border-b border-bg-dark/12 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-text-muted">
                    <th className="py-3 pr-4">Talla</th>
                    <th className="py-3 px-4">Busto</th>
                    <th className="py-3 px-4">Cintura</th>
                    <th className="py-3 pl-4">Cadera</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-bg-dark/8 tabular-nums">
                  {SIZE_TABLE.map((row) => (
                    <tr key={row.size}>
                      <td className="py-3 pr-4 font-semibold text-text-primary">
                        {row.size}
                      </td>
                      <td className="py-3 px-4 text-text-secondary">
                        {row.bust}
                      </td>
                      <td className="py-3 px-4 text-text-secondary">
                        {row.waist}
                      </td>
                      <td className="py-3 pl-4 text-text-secondary">
                        {row.hip}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
