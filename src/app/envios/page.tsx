import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";

export const metadata: Metadata = {
  title: "Envíos y entregas",
  description:
    "Condiciones de envío nacional en Colombia para pedidos de Dailyn Boutique.",
  alternates: { canonical: "/envios" },
};

export default function EnviosPage() {
  return (
    <div className="flex min-h-screen flex-col bg-bg-primary text-text-primary">
      <SiteHeader />
      <main className="flex-1 pt-24 pb-20 sm:pt-28">
        <div className="container-editorial">
          <div className="border-b border-bg-dark/10 pb-6">
            <p className="eyebrow">Despachos · Colombia</p>
            <h1 className="display-l mt-2">Envíos y entregas</h1>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-5 md:mt-10 md:grid-cols-12 md:gap-6">
            <div className="border border-bg-dark/10 bg-bg-surface p-6 md:col-span-6 md:p-8">
              <p className="eyebrow">Cobertura nacional</p>
              <h2 className="display-m mt-2">Todo Colombia</h2>
              <p className="type-body mt-2 max-w-[48ch] text-text-secondary">
                Despacho certificado con seguimiento en línea. Envío gratis en
                pedidos desde $300.000 COP.
              </p>
            </div>
            <div className="border border-bg-dark/10 bg-bg-surface p-6 md:col-span-6 md:p-8">
              <p className="eyebrow">Confirmación directa</p>
              <h2 className="display-m mt-2">Vía WhatsApp</h2>
              <p className="type-body mt-2 max-w-[48ch] text-text-secondary">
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
