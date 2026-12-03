import type { MetadataRoute } from "next";
import { PREVIEWABLE_PRODUCT_SLUGS } from "@/data/work-data";
import { SITE_URL } from "@/lib/seo";

const STATIC_ROUTES: {
  path: string;
  changeFrequency: NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>;
  priority: number;
}[] = [
  { path: "/", changeFrequency: "weekly", priority: 1.0 },
  { path: "/services", changeFrequency: "monthly", priority: 0.9 },
  { path: "/work", changeFrequency: "weekly", priority: 0.9 },
  { path: "/solutions", changeFrequency: "monthly", priority: 0.85 },
  { path: "/about", changeFrequency: "monthly", priority: 0.8 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.8 },
  { path: "/privacy", changeFrequency: "yearly", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const publicUrls: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: new URL(route.path, `${SITE_URL}/`).toString(),
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const productUrls: MetadataRoute.Sitemap = PREVIEWABLE_PRODUCT_SLUGS.map((slug) => ({
    url: new URL(`/work/${slug}`, `${SITE_URL}/`).toString(),
    lastModified,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  return [...publicUrls, ...productUrls];
}
