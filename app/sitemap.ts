import type { MetadataRoute } from "next";
import { ALL_MENU_ITEMS } from "@/features/public/data/menu-data";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.URL ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : null) ||
  "https://los7machos.netlify.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const dishRoutes: MetadataRoute.Sitemap = ALL_MENU_ITEMS.map((item) => ({
    url: `${SITE_URL}/plato/${item.slug}`,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [
    {
      url: SITE_URL,
      changeFrequency: "daily",
      priority: 1,
    },
    ...dishRoutes,
  ];
}
