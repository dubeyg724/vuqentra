import type { Metadata } from "next";

function normalizeOrigin(raw: string | undefined): string | null {
  if (!raw) return null;
  const trimmed = raw.trim().replace(/\/+$/, "");
  if (!trimmed) return null;
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

export const SITE_URL =
  normalizeOrigin(process.env.SITE_URL) ||
  normalizeOrigin(process.env.NEXT_PUBLIC_SITE_URL) ||
  normalizeOrigin(process.env.VERCEL_PROJECT_PRODUCTION_URL) ||
  normalizeOrigin(process.env.VERCEL_URL) ||
  "https://vuqentra.vercel.app";

export const SITE_NAME = "Vuqentra";

export const DEFAULT_KEYWORDS = [
  "Vuqentra",
  "Vuqentra studio",
  "custom software development",
  "SaaS application development",
  "WordPress and WooCommerce development",
  "e-commerce website development",
  "business automation and API integrations",
  "BookItStays",
  "MyPOS",
  "CrewTaskFlow",
  "Squadora",
];

type PageMetadataOptions = {
  title: string | { absolute: string };
  description: string;
  path: string;
  openGraphType?: "website" | "article";
  keywords?: string[];
};

export function createPageMetadata({
  title,
  description,
  path,
  openGraphType = "website",
  keywords,
}: PageMetadataOptions): Metadata {
  const canonicalUrl = new URL(path, `${SITE_URL}/`).toString();
  const socialTitle =
    typeof title === "string" ? `${title} | ${SITE_NAME}` : title.absolute;

  return {
    title,
    description,
    keywords: keywords ? [...DEFAULT_KEYWORDS, ...keywords] : DEFAULT_KEYWORDS,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title: socialTitle,
      description,
      url: canonicalUrl,
      siteName: SITE_NAME,
      locale: "en_US",
      type: openGraphType,
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: `${SITE_NAME} — Digital Product & Software Studio`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: ["/opengraph-image"],
    },
  };
}
