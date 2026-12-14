import type { MetadataRoute } from "next";
import { RAIL_GARMENTS } from "@/content/rail-data";
import { SITE_URL } from "@/lib/site-url";

const LAST_MODIFIED = new Date("2026-12-14T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: SITE_URL, lastModified: LAST_MODIFIED, changeFrequency: "weekly", priority: 1.0 },
    { url: `${SITE_URL}/tienda`, lastModified: LAST_MODIFIED, changeFrequency: "weekly", priority: 0.95 },
    { url: `${SITE_URL}/envios`, lastModified: LAST_MODIFIED, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/preguntas`, lastModified: LAST_MODIFIED, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/legales/datos`, lastModified: LAST_MODIFIED, changeFrequency: "yearly", priority: 0.4 },
    { url: `${SITE_URL}/legales/privacidad`, lastModified: LAST_MODIFIED, changeFrequency: "yearly", priority: 0.4 },
    { url: `${SITE_URL}/legales/cambios`, lastModified: LAST_MODIFIED, changeFrequency: "yearly", priority: 0.4 },
    { url: `${SITE_URL}/legales/terminos`, lastModified: LAST_MODIFIED, changeFrequency: "yearly", priority: 0.4 },
  ];

  const productRoutes: MetadataRoute.Sitemap = RAIL_GARMENTS.map((g) => ({
    url: `${SITE_URL}/coleccion/${g.slug}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  return [...staticRoutes, ...productRoutes];
}
