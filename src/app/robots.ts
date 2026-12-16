import type { MetadataRoute } from "next";

import { SITE_CONFIG } from "@/lib/seo/site";

const PRIVATE_PATHS = [
  "/api/",
  "/admin",
  "/admin/",
  "/dashboard",
  "/dashboard/",
  "/auth",
  "/auth/",
];

export default function robots(): MetadataRoute.Robots {
  const origin = SITE_CONFIG.url.replace(/\/$/, "");

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: PRIVATE_PATHS,
      },
    ],
    sitemap: `${origin}/sitemap.xml`,
    host: new URL(origin).host,
  };
}
