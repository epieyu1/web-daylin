import Link from "next/link";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-bg-primary text-text-primary">
      <SiteHeader />
      <main className="flex flex-1 flex-col items-center justify-center px-5 py-28 text-center">
        <p className="eyebrow">404</p>
        <h1 className="display-l mt-2 uppercase">Prenda no encontrada</h1>
        <p className="mt-3 max-w-[40ch] text-[14px] text-text-secondary">
          La página o prenda que buscas no está disponible en este momento.
        </p>
        <Link href="/coleccion" className="btn-primary mt-6">
          Ver colección
        </Link>
      </main>
      <SiteFooter />
    </div>
  );
}
