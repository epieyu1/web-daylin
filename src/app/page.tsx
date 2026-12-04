import { StorefrontClientShell } from "@/components/store/StorefrontClientShell";
import { dailyBoutique } from "@/content/site";
import { RAIL_GARMENTS } from "@/content/rail-data";

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ClothingStore",
        name: dailyBoutique.name,
        address: { "@type": "PostalAddress", addressCountry: "CO" },
        sameAs: [dailyBoutique.instagramUrl],
        description:
          "Boutique femenina de tops, corsés estructurados, blusas en satén, conjuntos y vestidos con envíos nacionales en Colombia.",
      },
      {
        "@type": "ItemList",
        itemListElement: RAIL_GARMENTS.map((g, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          item: {
            "@type": "Product",
            name: g.title,
            description: g.blurb,
            offers: {
              "@type": "Offer",
              price: g.priceAmount,
              priceCurrency: "COP",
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
