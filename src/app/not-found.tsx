import Link from "next/link";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-[#E9DFD6] text-[#0F0F0F]">
      <SiteHeader />
      <main className="flex flex-1 flex-col items-center justify-center px-5 py-28 text-center">
        <p className="eyebrow">404</p>
        <h1 className="display-l mt-2">Prenda no encontrada</h1>
        <p className="mt-3 max-w-[40ch] text-[14px] text-[#4A4545]">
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
