import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { createPageMetadata } from "@/lib/metadata";
import { store } from "@/lib/store-data";
import "./globals.css";

export const metadata: Metadata = {
  ...createPageMetadata(
    store.name,
    `Consulta el catálogo, precios y ubicación de ${store.name}. Visita nuestra sucursal en Hidalgo.`,
    "/",
  ),
  title: {
    default: store.name,
    template: `%s | ${store.name}`,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const localBusinessData = {
    "@context": "https://schema.org",
    "@type": "GroceryStore",
    name: store.name,
    description: `Catálogo informativo y ubicación de ${store.name} en Hidalgo, México.`,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Paseos de las Minas 1001",
      addressLocality: "Fraccionamiento Paseos de Chávarria",
      postalCode: "42186",
      addressRegion: "Hidalgo",
      addressCountry: "MX",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: store.mapCoordinates.latitude,
      longitude: store.mapCoordinates.longitude,
    },
    hasMap: store.mapsUrl,
  };

  return (
    <html lang="es-MX">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessData).replace(/</g, "\\u003c"),
          }}
        />
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
