import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { VisitTracker } from "@/components/analytics/visit-tracker";
import { DEFAULT_KEYWORDS, SITE_NAME, SITE_URL } from "@/lib/seo";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-inter-sans",
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-playfair-display",
});

const googleVerificationToken = process.env.GOOGLE_SITE_VERIFICATION?.trim();

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE_URL}/`),
  title: {
    default: "Vuqentra — Custom Software, SaaS, Websites & E-commerce Studio",
    template: "%s | Vuqentra",
  },
  description:
    "Vuqentra is an independent digital product and software studio building custom software, SaaS applications, WordPress & WooCommerce websites, e-commerce platforms, and workflow integrations.",
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "technology",
  keywords: DEFAULT_KEYWORDS,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: googleVerificationToken ? { google: googleVerificationToken } : undefined,
  openGraph: {
    title: "Vuqentra — Custom Software, SaaS, Websites & E-commerce Studio",
    description:
      "Custom software, SaaS applications, WordPress and WooCommerce websites, e-commerce, and integrations for growing businesses.",
    siteName: SITE_NAME,
    url: SITE_URL,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Vuqentra — Digital Product & Software Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vuqentra — Custom Software, SaaS, Websites & E-commerce Studio",
    description:
      "Custom software, SaaS applications, WordPress and WooCommerce websites, and e-commerce for growing businesses.",
    images: ["/opengraph-image"],
  },
};

export const viewport: Viewport = {
  themeColor: "#FBF8F3",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "ProfessionalService"],
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: SITE_URL,
        logo: `${SITE_URL}/icon.svg`,
        image: `${SITE_URL}/opengraph-image`,
        description:
          "Independent digital product and software studio building custom software, SaaS applications, WordPress and WooCommerce websites, e-commerce experiences, and business integrations.",
        areaServed: "Worldwide",
        knowsAbout: [
          "Custom Software Development",
          "SaaS Application Development",
          "WordPress & WooCommerce",
          "E-commerce Websites",
          "API Integration & Automation",
        ],
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "project inquiries",
          telephone: "+919179176239",
          url: `${SITE_URL}/contact`,
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: SITE_NAME,
        url: SITE_URL,
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`h-full scroll-smooth antialiased ${inter.variable} ${playfairDisplay.variable}`}
    >
      <body className="min-h-full flex flex-col bg-warm-sand text-espresso font-sans selection:bg-terracotta selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
        <VisitTracker />
        {children}
      </body>
    </html>
  );
}
