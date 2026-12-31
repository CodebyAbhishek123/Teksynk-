import type { Metadata, Viewport } from "next";
import { Manrope, Inter } from "next/font/google";
import { MotionConfig } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SITE_CONFIG } from "@/data/site";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: "TEKSYNK — Technology that moves your business forward",
    template: "%s | TEKSYNK",
  },
  description: SITE_CONFIG.description,
  keywords: [
    "Teksynk",
    "custom software development",
    "website development India",
    "CRM solutions",
    "Teksynk CRM",
    "business automation",
    "e-commerce development",
    "AI solutions",
    "API integrations",
    "Silvassa technology company",
  ],
  authors: [{ name: "TEKSYNK", url: SITE_CONFIG.url }],
  creator: "TEKSYNK",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_CONFIG.url,
    siteName: "TEKSYNK",
    title: "TEKSYNK — Technology that moves your business forward",
    description: SITE_CONFIG.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "TEKSYNK — Technology that moves your business forward",
    description: SITE_CONFIG.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${manrope.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-white font-sans text-body antialiased flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-navy focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-white focus:shadow-lg"
        >
          Skip to main content
        </a>
        <MotionConfig reducedMotion="user">
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </MotionConfig>
      </body>
    </html>
  );
}
