import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tienda — Catálogo completo",
  description:
    "Explora las 14 prendas de Dailyn Boutique: tops, corsés estructurados, blusas en satén, conjuntos y vestidos en tallas XS a L con envío nacional en Colombia.",
  alternates: { canonical: "/tienda" },
  openGraph: {
    title: "Tienda | Dailyn Boutique",
    description:
      "Catálogo femenino de tops, corsés, blusas en satén y conjuntos por tallas XS a L.",
    url: "/tienda",
  },
};

export default function TiendaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
