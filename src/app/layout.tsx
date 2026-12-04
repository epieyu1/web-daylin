import type { Metadata } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import { Suspense } from "react";
import "./globals.css";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { BagProvider } from "@/components/store/BagContext";
import { BagDrawer } from "@/components/store/BagDrawer";

const instrumentSerif = localFont({
  src: [
    { path: "../fonts/instrument-serif-400.woff2", style: "normal", weight: "400" },
    { path: "../fonts/instrument-serif-400-italic.woff2", style: "italic", weight: "400" },
  ],
  variable: "--font-instrument",
  display: "swap",
});

const jakarta = localFont({
  src: [
    { path: "../fonts/plus-jakarta-sans.woff2", style: "normal", weight: "200 800" },
    { path: "../fonts/plus-jakarta-sans-italic.woff2", style: "italic", weight: "200 800" },
  ],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrains = localFont({
  src: [{ path: "../fonts/jetbrains-mono.woff2", style: "normal", weight: "100 800" }],
  variable: "--font-jetbrains",
  display: "swap",
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://dailyn-boutique.local";
const RAW_GA_ID = process.env.NEXT_PUBLIC_GA_ID?.trim();
const GA_ID =
  RAW_GA_ID && /^(G|GT|AW)-[A-Z0-9]+$/i.test(RAW_GA_ID) ? RAW_GA_ID : null;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Dailyn Boutique — Moda Femenina Contemporánea · Colombia",
    template: "%s | Dailyn Boutique",
  },
  description:
    "Boutique femenina especializada en tops, corsés estructurados, blusas en satén, conjuntos y vestidos. Recorre el escaparate interactivo y arma tu pedido por WhatsApp.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Dailyn Boutique — Moda Femenina Contemporánea",
    description:
      "Tops, corsés estructurados, blusas en satén y conjuntos por tallas XS a L. Compra directa por WhatsApp con envío nacional.",
    type: "website",
    locale: "es_CO",
    images: [
      {
        url: "/images/catalog/d06.avif",
        width: 780,
        height: 1172,
        alt: "Dailyn Boutique — Colección femenina",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dailyn Boutique — Moda Femenina Contemporánea",
    description:
      "Tops, corsés, blusas en satén y conjuntos con envíos a todo el país.",
    images: ["/images/catalog/d06.avif"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="es-CO"
      className={`${instrumentSerif.variable} ${jakarta.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[#E9DFD6] font-sans text-[#0F0F0F] antialiased">
        {GA_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', ${JSON.stringify(GA_ID)});`}
            </Script>
          </>
        )}
        <BagProvider>
          <Suspense fallback={null}>
            <SmoothScroll />
          </Suspense>
          {children}
          <BagDrawer />
        </BagProvider>
      </body>
    </html>
  );
}
