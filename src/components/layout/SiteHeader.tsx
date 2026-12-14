"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { ScrollProgressRail } from "@/components/motion/ScrollProgressRail";
import { useBag } from "@/components/store/BagContext";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { dailyBoutique, MAIN_NAV } from "@/content/site";

function DesktopNavLinks() {
  const pathname = usePathname();
  return (
    <>
      {MAIN_NAV.map((item) => {
        const isHome = item.href === "/" && pathname === "/";
        const isRouteMatch =
          item.href !== "/" &&
          !item.href.startsWith("/#") &&
          (pathname === item.href ||
            pathname?.startsWith(`${item.href}/`) ||
            (item.href === "/tienda" && pathname?.startsWith("/coleccion/")));
        const active = isHome || isRouteMatch;
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`type-ui relative py-1 tracking-[0.01em] transition-colors ${
              active
                ? "font-semibold text-text-on-dark after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[1.5px] after:bg-accent-light"
                : "text-text-on-dark/78 hover:text-text-on-dark"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </>
  );
}

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { totalCount, openBag } = useBag();

  const phone = dailyBoutique.whatsappNumber.replace(/\D/g, "");
  const waHref = `https://wa.me/${phone}?text=${encodeURIComponent(
    "Hola Dailyn Boutique, quiero información sobre sus prendas disponibles."
  )}`;

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 border-b border-text-on-dark/10 bg-bg-dark/95 backdrop-blur-md">
        <div className="container-editorial flex h-[64px] items-center justify-between">
          <Link
            href="/"
            aria-label="Dailyn Boutique — Inicio"
            className="shrink-0"
          >
            <BrandLogo variant="dark-bg" size="md" trigger="mount" replayOnHover />
          </Link>

          <nav
            aria-label="Principal"
            className="hidden items-center gap-7 md:flex lg:gap-9"
          >
            <Suspense fallback={null}>
              <DesktopNavLinks />
            </Suspense>
          </nav>

          <div className="flex items-center gap-1 sm:gap-1.5">
            {dailyBoutique.instagramUrl && (
              <a
                href={dailyBoutique.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Instagram oficial de Dailyn Boutique (${dailyBoutique.handle})`}
                title={`Instagram ${dailyBoutique.handle}`}
                className="flex size-11 items-center justify-center rounded-full text-text-on-dark/85 transition-colors hover:bg-text-on-dark/10 hover:text-text-on-dark"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" />
                </svg>
              </a>
            )}

            <button
              type="button"
              data-bag-trigger
              onClick={openBag}
              aria-label={`Abrir bolsa de compras (${totalCount} prendas)`}
              className="relative flex size-11 items-center justify-center rounded-full text-text-on-dark transition-colors hover:bg-text-on-dark/10 cursor-pointer"
            >
              <svg
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M6 8h12l1 12H5L6 8Z" />
                <path d="M9 8V6a3 3 0 0 1 6 0v2" />
              </svg>
              <span className="type-meta absolute right-1 top-1 flex min-w-[17px] items-center justify-center rounded-full bg-accent-warm px-1 py-0.5 leading-none tracking-normal text-text-on-dark tabular-nums">
                {totalCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Abrir menú móvil"
              aria-expanded={mobileOpen}
              className="flex size-11 items-center justify-center rounded-full text-text-on-dark transition-colors hover:bg-text-on-dark/10 md:hidden cursor-pointer"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M4 9h16" />
                <path d="M4 15h16" />
              </svg>
            </button>
          </div>
        </div>
        <ScrollProgressRail />
      </header>

      <div
        className={`fixed inset-0 z-50 overflow-hidden transition-opacity duration-300 md:hidden ${
          mobileOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!mobileOpen}
      >
        <div
          className="absolute inset-0 bg-bg-dark/45 backdrop-blur-[3px]"
          onClick={() => setMobileOpen(false)}
        />

        <aside
          role="dialog"
          aria-modal="true"
          aria-label="Menú principal"
          data-lenis-prevent
          className={`absolute right-0 top-0 flex h-full w-[85%] max-w-[340px] flex-col justify-between bg-bg-surface px-6 py-7 text-text-primary transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div>
            <div className="flex items-center justify-between pb-6">
              <div>
                <BrandLogo variant="light-bg" size="sm" animated={false} />
                <p className="type-meta mt-1.5 text-text-muted">
                  {dailyBoutique.city}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Cerrar menú"
                className="type-ui flex size-10 items-center justify-center rounded-full border border-bg-dark/12 bg-bg-primary text-text-primary transition-colors hover:bg-bg-dark hover:text-text-on-dark cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="h-px w-full bg-bg-dark/10" aria-hidden="true" />

            <nav
              aria-label="Navegación móvil"
              className="mt-6 flex flex-col gap-1.5"
            >
              {MAIN_NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="group flex min-h-[44px] items-baseline justify-between py-2.5 text-text-primary transition-colors hover:text-accent"
                >
                  <span className="display-m leading-none">
                    {item.label}
                  </span>
                  <span className="type-meta text-text-muted tabular-nums group-hover:text-accent">
                    {item.index}
                  </span>
                </Link>
              ))}
              <Link
                href="/bolsa"
                onClick={() => setMobileOpen(false)}
                className="group flex min-h-[44px] items-baseline justify-between py-2.5 text-text-primary transition-colors hover:text-accent"
              >
                <span className="display-m leading-none">
                  Mi bolsa ({totalCount})
                </span>
                <span className="type-meta text-text-muted tabular-nums group-hover:text-accent">
                  05
                </span>
              </Link>
            </nav>
          </div>

          <div className="border-t border-bg-dark/10 pt-5">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="btn-primary w-full"
            >
              Asesoría por WhatsApp →
            </a>

            <div className="mt-4 flex items-center justify-between">
              <span className="type-meta text-text-muted">
                {dailyBoutique.handle || "Atención directa · Colombia"}
              </span>
              <div className="flex items-center gap-2.5">
                {dailyBoutique.instagramUrl && (
                  <a
                    href={dailyBoutique.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram de Dailyn Boutique"
                    className="flex size-9 items-center justify-center rounded-full text-white"
                    style={{
                      background:
                        "radial-gradient(circle at 30% 107%, #FDF497 0%, #FDF497 5%, #FD5949 45%, #D6249F 60%, #285AEB 90%)",
                    }}
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      <rect x="3" y="3" width="18" height="18" rx="5" />
                      <circle cx="12" cy="12" r="4" />
                      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
                    </svg>
                  </a>
                )}
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp de Dailyn Boutique"
                  className="flex size-9 items-center justify-center rounded-full bg-[#25D366] text-white"
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M12.04 2a9.9 9.9 0 0 0-8.57 14.87L2 22l5.28-1.38A9.93 9.93 0 1 0 12.04 2Zm5.8 14.08c-.24.68-1.42 1.3-1.97 1.38-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5-4.37-5.15-4.57-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.6-.38.8-.38h.58c.19 0 .44-.07.69.52.25.6.86 2.09.94 2.24.08.15.13.33.02.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.3.32-.13.62.18.3.78 1.29 1.68 2.09 1.15 1.03 2.13 1.35 2.43 1.5.3.15.48.13.66-.08.18-.2.76-.88.96-1.18.2-.3.4-.25.68-.15.28.1 1.76.83 2.06.98.3.15.5.22.58.35.08.13.08.73-.17 1.42Z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
