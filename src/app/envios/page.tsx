import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";

export const metadata: Metadata = {
  title: "Envíos y entregas",
  description: "Condiciones de envío nacional en Colombia para pedidos de Dailyn Boutique.",
  alternates: { canonical: "/envios" },
};

export default function EnviosPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#E9DFD6] text-[#0F0F0F]">
      <SiteHeader />
      <main className="flex-1 px-5 pt-28 pb-24 sm:px-10">
        <div className="mx-auto max-w-[920px]">
          <p className="eyebrow">Despachos · Colombia</p>
          <h1 className="display-l mt-2">Envíos y entregas</h1>
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="rounded-3xl bg-[#F4ECE4] p-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6E6765]">Cobertura nacional</p>
              <h2 className="mt-2 font-display text-[24px]">Todo Colombia</h2>
              <p className="mt-2 text-[14px] leading-relaxed text-[#4A4545]">
                Despacho certificado con seguimiento en línea. Envío gratis en pedidos desde $300.000 COP.
              </p>
            </div>
            <div className="rounded-3xl bg-[#F4ECE4] p-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6E6765]">Confirmación directa</p>
              <h2 className="mt-2 font-display text-[24px]">Vía WhatsApp</h2>
              <p className="mt-2 text-[14px] leading-relaxed text-[#4A4545]">
                Validamos disponibilidad de talla y coordinamos el método de pago y envío antes de despachar.
              </p>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
