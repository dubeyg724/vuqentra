import type { Metadata } from "next";

export const SITE_URL = (
  process.env.SITE_URL?.trim() || "https://vuqenta.vercel.app"
).replace(/\/+$/, "");

export const SITE_NAME = "Vuqentra";

type PageMetadataOptions = {
  title: string;
  description: string;
  path: string;
  openGraphType?: "website" | "article";
};

export function createPageMetadata({
  title,
  description,
  path,
  openGraphType = "website",
}: PageMetadataOptions): Metadata {
  const canonicalUrl = new URL(path, `${SITE_URL}/`).toString();
  const socialTitle = `${title} | ${SITE_NAME}`;

  return {
    title,
    description,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title: socialTitle,
      description,
      url: canonicalUrl,
      siteName: SITE_NAME,
      type: openGraphType,
    },
    twitter: {
      card: "summary",
      title: socialTitle,
      description,
    },
  };
}
