import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mi bolsa",
  description: "Resumen de prendas seleccionadas en Dailyn Boutique.",
  alternates: { canonical: "/bolsa" },
  robots: { index: false, follow: true },
};

export default function BolsaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
