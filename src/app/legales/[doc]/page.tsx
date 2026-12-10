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
  privacidad: {
    title: "Política de privacidad",
    body: [
      `${dailyBoutique.name} protege la confidencialidad de los datos de contacto y despacho suministrados al realizar un pedido.`,
      `No compartimos tu información personal con terceros ajenos a la operación logística de entrega. Para consultas escribe a ${dailyBoutique.email}.`,
    ],
  },
  cambios: {
    title: "Cambios y garantías",
    body: [
      "Si necesitas cambio de talla, contáctanos por WhatsApp conservando la prenda sin uso y con sus etiquetas originales.",
      "Nuestro equipo valida disponibilidad de talla en inventario y coordina contigo el proceso de cambio.",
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

export async function generateMetadata({
  params,
}: {
  params: Promise<{ doc: string }>;
}): Promise<Metadata> {
  const { doc } = await params;
  const item = DOCS[doc];
  return {
    title: item?.title ?? "Políticas",
    alternates: { canonical: `/legales/${doc}` },
  };
}

export default async function LegalDocPage({
  params,
}: {
  params: Promise<{ doc: string }>;
}) {
  const { doc } = await params;
  const item = DOCS[doc];
  if (!item) notFound();

  return (
    <div className="flex min-h-screen flex-col bg-bg-primary text-text-primary">
      <SiteHeader />
      <main className="flex-1 pt-28 pb-24">
        <div className="container-editorial max-w-[820px]">
          <Link
            href="/"
            className="font-mono text-[11px] uppercase tracking-[0.14em] text-text-muted hover:text-text-primary"
          >
            ← Inicio
          </Link>
          <h1 className="display-m mt-4 uppercase">{item.title}</h1>
          <div className="mt-6 space-y-4 border border-bg-dark/10 bg-bg-surface p-7 text-[14.5px] leading-relaxed text-text-secondary">
            {item.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
