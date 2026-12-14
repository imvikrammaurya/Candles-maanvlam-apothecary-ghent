import type { Metadata, Viewport } from "next";
import { Bona_Nova, Atkinson_Hyperlegible_Mono } from "next/font/google";
import { site } from "@/lib/site";
import { CartProvider } from "@/components/CartContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import RevealObserver from "@/components/RevealObserver";
import Lamp from "@/components/Lamp";
import JsonLd from "@/components/JsonLd";
import "./globals.css";

const serif = Bona_Nova({ subsets: ["latin"], variable: "--font-serif-var", display: "swap", weight: "400", style: ["normal", "italic"] });
const mono = Atkinson_Hyperlegible_Mono({ subsets: ["latin"], variable: "--font-mono-var", display: "optional", weight: "400", adjustFontFallback: false });

export const viewport: Viewport = { themeColor: "#0d0a0c", width: "device-width", initialScale: 1, colorScheme: "dark" };

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Maanvlam | Hand-Poured Apothecary Candles from Ghent", template: "%s | Maanvlam" },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    title: "Maanvlam | Midnight apothecary candles from Ghent",
    description: site.description,
    url: site.url,
    siteName: "Maanvlam",
    type: "website",
    locale: "en_GB",
    images: [{ url: "/images/hero-jar-1200.webp", width: 1200, height: 800, alt: "A Maanvlam candle glowing amber in a dark room" }],
  },
  twitter: { card: "summary_large_image", title: "Maanvlam", description: site.description, images: ["/images/hero-jar-1200.webp"] },
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.svg" },
};

const ld = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": `${site.url}/#org`, name: site.legalName, alternateName: site.name, url: site.url, logo: `${site.url}/favicon.svg`, email: site.email, foundingDate: String(site.founded), sameAs: [site.instagram] },
    {
      "@type": ["Store", "OnlineStore"],
      "@id": `${site.url}/#store`,
      name: site.name,
      description: site.description,
      url: site.url,
      image: `${site.url}/images/hero-jar-1200.webp`,
      telephone: site.phone,
      email: site.email,
      priceRange: "€24–€90",
      currenciesAccepted: "EUR",
      parentOrganization: { "@id": `${site.url}/#org` },
      address: { "@type": "PostalAddress", streetAddress: site.street, addressLocality: site.cityLocal, addressRegion: site.region, postalCode: site.postalCode, addressCountry: site.country },
      geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
      areaServed: ["BE", "NL", "LU", "EU", "GB", "CH", "NO"],
      openingHoursSpecification: site.hours.filter((h) => h.schema.length).map((h) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: h.schema, opens: h.opens, closes: h.closes })),
    },
    { "@type": "WebSite", "@id": `${site.url}/#website`, url: site.url, name: site.name, inLanguage: "en", publisher: { "@id": `${site.url}/#org` } },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${mono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="min-h-screen">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:bg-amber focus:px-4 focus:py-2 focus:text-night">
          Skip to content
        </a>
        <JsonLd data={ld} />
        <CartProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <CartDrawer />
        </CartProvider>
        <div className="grain" aria-hidden="true" />
        <Lamp />
        <RevealObserver />
      </body>
    </html>
  );
}
