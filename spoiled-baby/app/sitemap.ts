import type { MetadataRoute } from "next";
import { getAllProductHandles } from "@/lib/shopify/api";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.spoiledbaby.nl";

const STATIC_ROUTES = [
  "",
  "/kraamcadeau-met-naam",
  "/rompertje-met-naam",
  "/badjas-met-naam",
  "/rugtas-met-naam",
  "/knuffel-met-naam",
  "/geborduurde-babykleding",
  "/babycadeau-meisje",
  "/babycadeau-jongen",
  "/gepersonaliseerd-babycadeau",
  "/collecties/rompertjes",
  "/collecties/badjassen",
  "/collecties/knuffels",
  "/collecties/kraamcadeaus",
  "/collecties/bestsellers",
  "/collecties/nieuw",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((path) => ({
    url: `${siteUrl}${path}`,
    changeFrequency: path === "" ? "daily" : "weekly",
    priority: path === "" ? 1 : 0.8,
  }));

  const productEntries: MetadataRoute.Sitemap = await getAllProductHandles()
    .then((handles) =>
      handles.map((h) => ({
        url: `${siteUrl}/producten/${h.handle}`,
        lastModified: h.updatedAt,
        changeFrequency: "weekly" as const,
        priority: 0.9,
      }))
    )
    .catch(() => []);

  return [...staticEntries, ...productEntries];
}
