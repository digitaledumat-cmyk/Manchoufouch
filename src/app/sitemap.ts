import type { MetadataRoute } from "next";

import { ANNONCES, CATEGORIES } from "@/data/annonces";
import { getAnnoncesByCategory } from "@/data/annonces";
import { latestUpdatedAt } from "@/lib/annonces";
import { SITE_CONFIG } from "@/lib/seo/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = SITE_CONFIG.url.replace(/\/$/, "");
  const latest = new Date(latestUpdatedAt(ANNONCES));

  const staticRoutes: MetadataRoute.Sitemap = (
    [
      { path: "/", priority: 1, changeFrequency: "daily", lastModified: latest },
      {
        path: "/soumettre",
        priority: 0.6,
        changeFrequency: "monthly",
        lastModified: new Date("2026-12-16T08:00:00+01:00"),
      },
      {
        path: "/a-propos",
        priority: 0.5,
        changeFrequency: "monthly",
        lastModified: new Date("2026-12-16T08:00:00+01:00"),
      },
      {
        path: "/mentions-legales",
        priority: 0.3,
        changeFrequency: "yearly",
        lastModified: new Date("2026-12-16T08:00:00+01:00"),
      },
      {
        path: "/politique-confidentialite",
        priority: 0.3,
        changeFrequency: "yearly",
        lastModified: new Date("2026-12-16T08:00:00+01:00"),
      },
    ] as const
  ).map((route) => ({
    url: `${origin}${route.path === "/" ? "" : route.path}`,
    lastModified: route.lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const categories: MetadataRoute.Sitemap = CATEGORIES.map((category) => ({
    url: `${origin}/categorie/${category.slug}`,
    lastModified: new Date(latestUpdatedAt(getAnnoncesByCategory(category.slug))),
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const annonces: MetadataRoute.Sitemap = ANNONCES.map((annonce) => ({
    url: `${origin}/annonce/${annonce.slug}`,
    lastModified: new Date(annonce.updatedAt),
    changeFrequency: "weekly",
    priority: annonce.featured ? 0.7 : 0.6,
  }));

  const tools: MetadataRoute.Sitemap = (
    [
      {
        path: "/pharmacie-de-garde-maroc",
        changeFrequency: "daily",
        priority: 0.7,
      },
      {
        path: "/les-matchs-d-aujourdhui",
        changeFrequency: "hourly",
        priority: 0.7,
      },
      {
        path: "/programme-tv-maroc",
        changeFrequency: "hourly",
        priority: 0.7,
      },
    ] as const
  ).map((route) => ({
    url: `${origin}${route.path}`,
    lastModified: new Date(),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  return [...staticRoutes, ...tools, ...categories, ...annonces];
}
