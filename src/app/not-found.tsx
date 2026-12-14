import Link from "next/link";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-bg-primary text-text-primary">
      <SiteHeader />
      <main className="flex flex-1 items-center py-28">
        <div className="container-editorial flex flex-col items-center text-center">
          <p className="eyebrow">404</p>
          <h1 className="display-l mt-2 uppercase">Prenda no encontrada</h1>
          <p className="type-body mt-3 max-w-[40ch] text-text-secondary">
            La página o prenda que buscas no está disponible en este momento.
          </p>
          <Link href="/tienda" className="btn-primary mt-6">
            Ver tienda
          </Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
