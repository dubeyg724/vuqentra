import type { MetadataRoute } from "next";
import { PREVIEWABLE_PRODUCT_SLUGS } from "@/data/work-data";
import { SITE_URL } from "@/lib/seo";

const PUBLIC_PATHS = [
  "/",
  "/work",
  "/services",
  "/solutions",
  "/about",
  "/contact",
  "/privacy",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const publicUrls = PUBLIC_PATHS.map((path) => ({
    url: new URL(path, `${SITE_URL}/`).toString(),
  }));
  const productUrls = PREVIEWABLE_PRODUCT_SLUGS.map((slug) => ({
    url: new URL(`/work/${slug}`, `${SITE_URL}/`).toString(),
  }));

  return [...publicUrls, ...productUrls];
}
