import type { MetadataRoute } from "next";
import { RAIL_GARMENTS } from "@/content/rail-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const base =
    process.env.NEXT_PUBLIC_SITE_URL || "https://dailyn-boutique.local";

  const staticRoutes = [
    "",
    "/tienda",
    "/coleccion",
    "/bolsa",
    "/envios",
    "/preguntas",
    "/legales/privacidad",
    "/legales/cambios",
  ].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const productRoutes = RAIL_GARMENTS.map((g) => ({
    url: `${base}/coleccion/${g.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...productRoutes];
}
