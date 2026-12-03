import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { VisitTracker } from "@/components/analytics/visit-tracker";
import { SITE_NAME, SITE_URL } from "@/lib/seo";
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

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE_URL}/`),
  title: {
    default: "Vuqentra | Custom Software, Websites & E-commerce Studio",
    template: "%s | Vuqentra",
  },
  description:
    "Vuqentra builds custom software, SaaS applications, WordPress and WooCommerce websites, e-commerce experiences, and business integrations.",
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME }],
  openGraph: {
    title: "Vuqentra | Custom Software, Websites & E-commerce Studio",
    description:
      "Custom software, SaaS applications, WordPress and WooCommerce websites, e-commerce, and integrations for growing businesses.",
    siteName: SITE_NAME,
    url: SITE_URL,
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Vuqentra | Custom Software, Websites & E-commerce Studio",
    description:
      "Custom software, SaaS applications, WordPress and WooCommerce websites, and e-commerce for growing businesses.",
  },
};

export const viewport: Viewport = {
  themeColor: "#F5F0E8",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`h-full scroll-smooth antialiased ${inter.variable} ${playfairDisplay.variable}`}
    >
      <body className="min-h-full flex flex-col bg-warm-sand text-espresso font-sans selection:bg-terracotta selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "@id": `${SITE_URL}/#organization`,
              name: SITE_NAME,
              url: SITE_URL,
              description:
                "An independent digital product and software studio building custom software, SaaS applications, WordPress and WooCommerce websites, e-commerce experiences, and business integrations.",
              email: "hello@vuqentra.com",
              contactPoint: {
                "@type": "ContactPoint",
                contactType: "project inquiries",
                telephone: "+919179176239",
                email: "hello@vuqentra.com",
              },
            }).replace(/</g, "\\u003c"),
          }}
        />
        <VisitTracker />
        {children}
      </body>
    </html>
  );
}
