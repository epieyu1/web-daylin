import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { dailyBoutique } from "@/content/site";

const DOCS: Record<string, { title: string; body: string[] }> = {
  datos: {
    title: "Tratamiento de datos (Ley 1581 de 2012)",
    body: [
      `${dailyBoutique.name} utiliza tus datos únicamente para gestionar pedidos y envíos.`,
      `Puedes solicitar corrección o eliminación escribiendo a ${dailyBoutique.email}.`,
    ],
  },
  terminos: {
    title: "Términos de compra",
    body: [
      "Las prendas disponibles se confirman directamente por WhatsApp antes del despacho.",
      "Los precios publicados se expresan en pesos colombianos (COP).",
    ],
  },
};

export async function generateMetadata({ params }: { params: Promise<{ doc: string }> }): Promise<Metadata> {
  const { doc } = await params;
  const item = DOCS[doc];
  return { title: item?.title ?? "Políticas", alternates: { canonical: `/legales/${doc}` } };
}

export default async function LegalDocPage({ params }: { params: Promise<{ doc: string }> }) {
  const { doc } = await params;
  const item = DOCS[doc];
  if (!item) notFound();

  return (
    <div className="min-h-screen flex flex-col bg-[#E9DFD6] text-[#0F0F0F]">
      <SiteHeader />
      <main className="flex-1 px-5 pt-28 pb-24 sm:px-10">
        <div className="mx-auto max-w-[780px]">
          <Link href="/" className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6E6765] hover:text-[#0F0F0F]">← Inicio</Link>
          <h1 className="display-m mt-4">{item.title}</h1>
          <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-[#4A4545]">
            {item.body.map((p) => <p key={p}>{p}</p>)}
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
