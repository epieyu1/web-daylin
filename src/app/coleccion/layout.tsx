import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Colección",
  description:
    "Catálogo completo de Daily Boutique: tops, corsés estructurados, blusas en satén, conjuntos y vestidos.",
  alternates: { canonical: "/coleccion" },
};

export default function ColeccionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
