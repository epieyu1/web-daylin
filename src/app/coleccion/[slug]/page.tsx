import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RAIL_GARMENTS } from "@/content/rail-data";
import { ProductDetailClient } from "@/components/store/ProductDetailClient";
import { SITE_URL } from "@/lib/site-url";

export function generateStaticParams() {
  return RAIL_GARMENTS.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const garment = RAIL_GARMENTS.find((g) => g.slug === slug);
  if (!garment) return { title: "Prenda no encontrada" };
  return {
    title: `${garment.title} — ${garment.category}`,
    description: `${garment.blurb} Disponible en tallas XS a L (${garment.priceFormatted} COP) con envío nacional en Colombia.`,
    alternates: { canonical: `/coleccion/${garment.slug}` },
    openGraph: {
      title: `${garment.title} | Dailyn Boutique`,
      description: garment.blurb,
      url: `/coleccion/${garment.slug}`,
      type: "website",
      locale: "es_CO",
      images: [garment.images.front],
    },
    twitter: {
      card: "summary_large_image",
      title: `${garment.title} | Dailyn Boutique`,
      description: `${garment.blurb} (${garment.priceFormatted} COP)`,
      images: [garment.images.front],
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const garment = RAIL_GARMENTS.find((g) => g.slug === slug);
  if (!garment) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        sku: garment.id,
        mpn: garment.id,
        name: garment.title,
        description: garment.blurb,
        category: garment.category,
        color: garment.colorLabel,
        material: garment.composition,
        image: [`${SITE_URL}${garment.images.front}`],
        brand: { "@type": "Brand", name: "Dailyn Boutique" },
        offers: {
          "@type": "Offer",
          url: `${SITE_URL}/coleccion/${garment.slug}`,
          price: garment.priceAmount,
          priceCurrency: "COP",
          itemCondition: "https://schema.org/NewCondition",
          availability: "https://schema.org/InStock",
          seller: {
            "@type": "Organization",
            name: "Dailyn Boutique",
          },
          shippingDetails: {
            "@type": "OfferShippingDetails",
            shippingDestination: {
              "@type": "DefinedRegion",
              addressCountry: "CO",
            },
          },
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "Tienda",
            item: `${SITE_URL}/tienda`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: garment.title,
            item: `${SITE_URL}/coleccion/${garment.slug}`,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <ProductDetailClient garment={garment} />
    </>
  );
}
