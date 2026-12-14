"use client";

import Link from "next/link";
import { dailyBoutique } from "@/content/site";
import { BrandLogo } from "@/components/ui/BrandLogo";

function PaymentLogos() {
  return (
    <div
      className="flex flex-wrap items-center gap-2"
      aria-label="Medios de pago aceptados"
    >
      <span
        title="Nequi"
        className="inline-flex h-7 items-center gap-1.5 rounded-md bg-bg-surface px-2.5"
      >
        <svg width="13" height="13" viewBox="0 0 24 24" aria-hidden="true">
          <rect x="2" y="2" width="9" height="9" rx="1.5" fill="#DA0081" />
          <path d="M13 4h4.5L13 13v7H8.5V13L13 4Z" fill="#200020" />
          <rect x="14" y="13" width="8" height="8" rx="1.5" fill="#200020" />
        </svg>
        <span className="text-[10.5px] font-bold tracking-[-0.02em] text-[#200020]">
          Nequi
        </span>
      </span>

      <span
        title="DaviPlata"
        className="inline-flex h-7 items-center gap-1.5 rounded-md bg-bg-surface px-2.5"
      >
        <svg width="13" height="13" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#ED1C24" />
          <path
            d="M8.5 7.5h4.2c2.5 0 4.3 1.7 4.3 4.5s-1.8 4.5-4.3 4.5H8.5v-9Zm2.3 2v5h1.7c1.3 0 2.1-.9 2.1-2.5s-.8-2.5-2.1-2.5h-1.7Z"
            fill="#FFFFFF"
          />
        </svg>
        <span className="text-[10.5px] font-bold tracking-[-0.02em] text-[#ED1C24]">
          DaviPlata
        </span>
      </span>

      <span
        title="Bancolombia"
        className="inline-flex h-7 items-center gap-1.5 rounded-md bg-bg-surface px-2.5"
      >
        <svg width="16" height="13" viewBox="0 0 28 22" aria-hidden="true">
          <path
            d="M2 7c5-3.2 12-3.2 19-0.8 2.2.8 4.2.5 5-.2v3.6c-2.5 1.2-5.4 1.1-8.5.1C11.5 7.6 6.2 8 2 10.6V7Z"
            fill="#FDDA24"
          />
          <path
            d="M2 11.4c5-3 11.5-2.6 17.8-.6 2.8.9 5 .8 6.2-.1v3.5c-2.2 1-5 1-8.2 0-5.8-1.8-11-1.6-15.8 1v-3.8Z"
            fill="#0033A0"
          />
          <path
            d="M2 15.8c4.8-2.5 10.6-2.2 16.5-.4 3 .9 5.5.8 7.5-.2v3.4c-2.4 1-5.5 1-9 0-5.2-1.5-10.2-1.4-15 .9v-3.7Z"
            fill="#EF3340"
          />
        </svg>
        <span className="text-[10.5px] font-bold tracking-[-0.02em] text-bg-dark">
          Bancolombia
        </span>
      </span>

      <span
        title="Visa"
        className="inline-flex h-7 items-center justify-center rounded-md bg-bg-surface px-2.5"
      >
        <svg width="34" height="12" viewBox="0 0 56 18" aria-hidden="true">
          <path
            d="M22.2 1.8 17 16.2h-4.1L9.5 4.4c-.2-.8-.4-1.1-1-1.4C7.4 2.4 5.7 1.9 4.2 1.6l.1-.6h6.6c.9 0 1.6.6 1.8 1.6l1.6 8.5 4-10.1h3.9Zm15.9 9.7c0-3.8-5.2-4-5.2-5.7 0-.5.5-1.1 1.6-1.2.5-.1 2-.1 3.7.7l.7-3.1c-.9-.3-2.1-.7-3.6-.7-3.8 0-6.5 2-6.5 4.9 0 2.1 1.9 3.3 3.4 4 1.5.7 2 1.2 2 1.9 0 1-1.2 1.5-2.3 1.5-1.9 0-3-.5-3.9-.9l-.7 3.2c.9.4 2.5.8 4.2.8 4 0 6.6-2 6.6-5.4Zm9.9 4.7H51.5L48.4 1.8h-3.2c-.7 0-1.4.4-1.6 1.1l-5.7 13.3h4l.8-2.2h4.9l.4 2.2Zm-4.2-5.2 2-5.5 1.1 5.5h-3.1ZM27.9 1.8l-3.1 14.4h-3.8L24.1 1.8h3.8Z"
            fill="#1A1F71"
          />
          <path
            d="M10.9 1.6 4.2 1.6l-.1.6c2.7.7 4.9 2.3 5.7 4.2l1.1-4.8Z"
            fill="#F7B600"
          />
        </svg>
      </span>

      <span
        title="Mastercard"
        className="inline-flex h-7 items-center justify-center rounded-md bg-bg-surface px-2.5"
      >
        <svg width="26" height="16" viewBox="0 0 36 22" aria-hidden="true">
          <circle cx="13" cy="11" r="8.5" fill="#EB001B" />
          <circle cx="23" cy="11" r="8.5" fill="#F79E1B" />
          <path
            d="M18 4.3a8.47 8.47 0 0 1 0 13.4 8.47 8.47 0 0 1 0-13.4Z"
            fill="#FF5F00"
          />
        </svg>
      </span>
    </div>
  );
}

export function SiteFooter() {
  const phone = dailyBoutique.whatsappNumber.replace(/\D/g, "");
  const waHref = `https://wa.me/${phone}?text=${encodeURIComponent(
    "Hola Dailyn Boutique, quiero información sobre sus prendas y pedidos."
  )}`;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="pie-de-pagina" className="bg-bg-dark text-text-on-dark">
      <div className="container-editorial pt-12 pb-8 md:pt-16">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-12 md:gap-8">
          <div className="col-span-2 md:col-span-4">
            <div className="flex flex-wrap items-center justify-between gap-4 md:block">
              <div>
                <Link href="/" aria-label="Dailyn Boutique — Inicio">
                  <BrandLogo
                    variant="dark-bg"
                    size="md"
                    trigger="scroll"
                    replayOnHover
                  />
                </Link>
                <p className="type-ui mt-2.5 max-w-[32ch] leading-relaxed text-text-on-dark/75">
                  Boutique femenina de tops, corsés estructurados, blusas en
                  satén y vestidos con envíos nacionales.
                </p>
              </div>

              <div className="flex items-center gap-3 md:mt-5">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp oficial de Dailyn Boutique"
                  className="flex size-10 items-center justify-center rounded-full bg-[#25D366] text-white transition-transform hover:scale-105"
                >
                  <svg
                    width="19"
                    height="19"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M12.04 2a9.9 9.9 0 0 0-8.57 14.87L2 22l5.28-1.38A9.93 9.93 0 1 0 12.04 2Zm5.8 14.08c-.24.68-1.42 1.3-1.97 1.38-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5-4.37-5.15-4.57-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.6-.38.8-.38h.58c.19 0 .44-.07.69.52.25.6.86 2.09.94 2.24.08.15.13.33.02.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.3.32-.13.62.18.3.78 1.29 1.68 2.09 1.15 1.03 2.13 1.35 2.43 1.5.3.15.48.13.66-.08.18-.2.76-.88.96-1.18.2-.3.4-.25.68-.15.28.1 1.76.83 2.06.98.3.15.5.22.58.35.08.13.08.73-.17 1.42Z" />
                  </svg>
                </a>

                {dailyBoutique.instagramUrl && (
                  <a
                    href={dailyBoutique.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram oficial de Dailyn Boutique"
                    className="flex size-10 items-center justify-center rounded-full text-white transition-transform hover:scale-105"
                    style={{
                      background:
                        "radial-gradient(circle at 30% 107%, #FDF497 0%, #FDF497 5%, #FD5949 45%, #D6249F 60%, #285AEB 90%)",
                    }}
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      <rect x="3" y="3" width="18" height="18" rx="5" />
                      <circle cx="12" cy="12" r="4" />
                      <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" />
                    </svg>
                  </a>
                )}

                {dailyBoutique.email && (
                  <a
                    href={`mailto:${dailyBoutique.email}`}
                    aria-label="Correo de Dailyn Boutique"
                    className="flex size-10 items-center justify-center rounded-full bg-text-on-dark/12 text-text-on-dark transition-colors hover:bg-text-on-dark hover:text-bg-dark"
                  >
                    <svg
                      width="17"
                      height="17"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      aria-hidden="true"
                    >
                      <rect x="3" y="5" width="18" height="14" rx="2" />
                      <path d="m4 7 8 6 8-6" />
                    </svg>
                  </a>
                )}
              </div>
            </div>
          </div>

          <div className="col-span-1 md:col-span-2">
            <h3 className="type-meta text-accent-light">
              Enlaces rápidos
            </h3>
            <ul className="type-ui mt-3.5 space-y-2.5 text-text-on-dark/75">
              <li>
                <Link
                  href="/"
                  className="transition-colors hover:text-text-on-dark"
                >
                  Inicio
                </Link>
              </li>
              <li>
                <Link
                  href="/tienda"
                  className="transition-colors hover:text-text-on-dark"
                >
                  Tienda
                </Link>
              </li>
              <li>
                <Link
                  href="/bolsa"
                  className="transition-colors hover:text-text-on-dark"
                >
                  Mi bolsa
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-span-1 md:col-span-3">
            <h3 className="type-meta text-accent-light">
              Atención al cliente
            </h3>
            <ul className="type-ui mt-3.5 space-y-2.5 text-text-on-dark/75">
              <li>
                <Link
                  href="/envios"
                  className="transition-colors hover:text-text-on-dark"
                >
                  Envíos nacionales
                </Link>
              </li>
              <li>
                <Link
                  href="/preguntas#tallas"
                  className="transition-colors hover:text-text-on-dark"
                >
                  Guía de tallas
                </Link>
              </li>
              <li>
                <Link
                  href="/preguntas"
                  className="transition-colors hover:text-text-on-dark"
                >
                  Preguntas frecuentes
                </Link>
              </li>
              <li>
                <Link
                  href="/legales/cambios"
                  className="transition-colors hover:text-text-on-dark"
                >
                  Cambios y garantías
                </Link>
              </li>
              <li>
                <Link
                  href="/legales/privacidad"
                  className="transition-colors hover:text-text-on-dark"
                >
                  Privacidad
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-span-2 border-t border-text-on-dark/12 pt-6 md:col-span-3 md:border-t-0 md:pt-0">
            <h3 className="type-meta text-accent-light">
              Contacto
            </h3>
            <ul className="type-ui mt-3.5 space-y-2.5 text-text-on-dark/75">
              {dailyBoutique.instagramUrl && (
                <li className="flex items-center gap-2.5">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    className="shrink-0 text-text-on-dark/55"
                    aria-hidden="true"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" />
                  </svg>
                  <a
                    href={dailyBoutique.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-text-on-dark"
                  >
                    Instagram · {dailyBoutique.handle}
                  </a>
                </li>
              )}
              {dailyBoutique.email && (
                <li className="flex items-center gap-2.5">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    className="shrink-0 text-text-on-dark/55"
                    aria-hidden="true"
                  >
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="m4 7 8 6 8-6" />
                  </svg>
                  <a
                    href={`mailto:${dailyBoutique.email}`}
                    className="transition-colors hover:text-text-on-dark"
                  >
                    {dailyBoutique.email}
                  </a>
                </li>
              )}
              <li className="flex items-center gap-2.5">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  className="shrink-0 text-text-on-dark/55"
                  aria-hidden="true"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92Z" />
                </svg>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-text-on-dark"
                >
                  {dailyBoutique.handle
                    ? `WhatsApp · ${dailyBoutique.handle}`
                    : "WhatsApp · Atención directa"}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  className="mt-0.5 shrink-0 text-text-on-dark/55"
                  aria-hidden="true"
                >
                  <path d="M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10Z" />
                  <circle cx="12" cy="11" r="2" />
                </svg>
                <span>{dailyBoutique.city}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-text-on-dark/12 pt-6 md:flex-row md:items-center">
          <p className="type-ui text-text-on-dark/60">
            © {new Date().getFullYear()} {dailyBoutique.name}. Todos los
            derechos reservados.
          </p>

          <div className="flex w-full flex-wrap items-center justify-between gap-3 md:w-auto">
            <PaymentLogos />

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Volver arriba"
              className="type-ui flex size-8 shrink-0 items-center justify-center rounded-full border border-text-on-dark/20 text-text-on-dark/80 transition-colors hover:bg-text-on-dark hover:text-bg-dark cursor-pointer"
            >
              ↑
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
