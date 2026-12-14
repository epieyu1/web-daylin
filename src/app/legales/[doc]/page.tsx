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
      <main className="flex-1 pt-24 pb-20 sm:pt-28">
        <div className="container-editorial">
          <div className="border-b border-bg-dark/10 pb-6">
            <Link
              href="/"
              className="type-meta text-text-muted hover:text-text-primary"
            >
              ← Inicio
            </Link>
            <h1 className="display-l mt-4">{item.title}</h1>
          </div>
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12">
            <div className="type-body space-y-4 border border-bg-dark/10 bg-bg-surface p-6 text-text-secondary md:p-8 lg:col-span-8">
              {item.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
