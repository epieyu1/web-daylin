import { StorefrontClientShell } from "@/components/store/StorefrontClientShell";
import { dailyBoutique } from "@/content/site";
import { RAIL_GARMENTS } from "@/content/rail-data";
import { SITE_URL } from "@/lib/site-url";

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ClothingStore",
        "@id": `${SITE_URL}/#store`,
        name: dailyBoutique.name,
        url: SITE_URL,
        image: `${SITE_URL}/images/catalog/d08.avif`,
        email: dailyBoutique.email,
        telephone: `+${dailyBoutique.whatsappNumber}`,
        priceRange: "$125.000 - $245.000 COP",
        currenciesAccepted: "COP",
        paymentAccepted: "Nequi, DaviPlata, Bancolombia, Visa, Mastercard",
        address: { "@type": "PostalAddress", addressCountry: "CO" },
        areaServed: { "@type": "Country", name: "Colombia" },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
            ],
            opens: "09:00",
            closes: "19:00",
          },
        ],
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: `+${dailyBoutique.whatsappNumber}`,
            contactType: "customer service",
            areaServed: "CO",
            availableLanguage: ["es"],
          },
        ],
        ...(dailyBoutique.instagramUrl
          ? { sameAs: [dailyBoutique.instagramUrl] }
          : {}),
        description:
          "Boutique femenina en Colombia especializada en tops, corsés estructurados, blusas en satén, conjuntos y vestidos en tallas XS a L con envíos nacionales.",
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: dailyBoutique.name,
        inLanguage: "es-CO",
        publisher: { "@id": `${SITE_URL}/#store` },
      },
      {
        "@type": "ItemList",
        name: "Colección Dailyn Boutique",
        numberOfItems: RAIL_GARMENTS.length,
        itemListElement: RAIL_GARMENTS.map((g, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          item: {
            "@type": "Product",
            sku: g.id,
            name: g.title,
            category: g.category,
            description: g.blurb,
            image: `${SITE_URL}${g.images.front}`,
            url: `${SITE_URL}/coleccion/${g.slug}`,
            brand: { "@type": "Brand", name: dailyBoutique.name },
            offers: {
              "@type": "Offer",
              url: `${SITE_URL}/coleccion/${g.slug}`,
              price: g.priceAmount,
              priceCurrency: "COP",
              itemCondition: "https://schema.org/NewCondition",
              availability: "https://schema.org/InStock",
            },
          },
        })),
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
      <StorefrontClientShell />
    </>
  );
}
