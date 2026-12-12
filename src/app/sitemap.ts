import type { MetadataRoute } from "next";
import { RAIL_GARMENTS } from "@/content/rail-data";

const LAST_MODIFIED = new Date("2026-12-11T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const base =
    process.env.NEXT_PUBLIC_SITE_URL || "https://dailyn-boutique.local";

  const staticRoutes = [
    "",
    "/tienda",
    "/bolsa",
    "/envios",
    "/preguntas",
    "/legales/privacidad",
    "/legales/cambios",
  ].map((path) => ({
    url: `${base}${path}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const productRoutes = RAIL_GARMENTS.map((g) => ({
    url: `${base}/coleccion/${g.slug}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...productRoutes];
}
