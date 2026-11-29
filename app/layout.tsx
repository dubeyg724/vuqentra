import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VUQENTRA — Software Development & Digital Product Engineering",
  description:
    "Engineering Ideas Into Reality. Vuqentra is a premium boutique software development and digital engineering firm designing, building, and scaling robust digital solutions.",
  keywords: [
    "VUQENTRA",
    "Software Development",
    "Digital Product Engineering",
    "SaaS Architecture",
    "Cloud Native Engineering",
    "Enterprise Software Solutions",
  ],
  authors: [{ name: "VUQENTRA" }],
  openGraph: {
    title: "VUQENTRA — Software Development & Digital Product Engineering",
    description: "Engineering Ideas Into Reality.",
    siteName: "VUQENTRA",
    type: "website",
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
    <html lang="en" className="h-full scroll-smooth antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col bg-warm-sand text-espresso font-sans selection:bg-terracotta selection:text-white">
        {children}
      </body>
    </html>
  );
}
