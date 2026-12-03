import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { VisitTracker } from "@/components/analytics/visit-tracker";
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
    <html
      lang="en"
      className={`h-full scroll-smooth antialiased ${inter.variable} ${playfairDisplay.variable}`}
    >
      <body className="min-h-full flex flex-col bg-warm-sand text-espresso font-sans selection:bg-terracotta selection:text-white">
        <VisitTracker />
        {children}
      </body>
    </html>
  );
}
