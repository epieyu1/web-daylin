import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";

export const metadata: Metadata = {
  title: "Envíos y entregas",
  description:
    "Condiciones de envío nacional en Colombia para pedidos de Daily Boutique.",
  alternates: { canonical: "/envios" },
};

export default function EnviosPage() {
  return (
    <div className="flex min-h-screen flex-col bg-bg-primary text-text-primary">
      <SiteHeader />
      <main className="flex-1 pt-28 pb-24">
        <div className="container-editorial max-w-[960px]">
          <p className="eyebrow">Despachos · Colombia</p>
          <h1 className="display-l mt-2 uppercase">Envíos y entregas</h1>
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="border border-bg-dark/10 bg-bg-surface p-7">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-accent">
                Cobertura nacional
              </p>
              <h2 className="mt-2 font-serif text-[26px] uppercase">
                Todo Colombia
              </h2>
              <p className="mt-2 text-[14px] leading-relaxed text-text-secondary">
                Despacho certificado con seguimiento en línea. Envío gratis en
                pedidos desde $300.000 COP.
              </p>
            </div>
            <div className="border border-bg-dark/10 bg-bg-surface p-7">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-accent">
                Confirmación directa
              </p>
              <h2 className="mt-2 font-serif text-[26px] uppercase">
                Vía WhatsApp
              </h2>
              <p className="mt-2 text-[14px] leading-relaxed text-text-secondary">
                Validamos disponibilidad de talla y coordinamos el método de
                pago y envío antes de despachar.
              </p>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
