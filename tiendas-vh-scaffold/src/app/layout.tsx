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
    `Catálogo informativo de ${store.name}. Consulta productos, precios y detalles.`,
    "/",
  ),
  title: {
    default: store.name,
    template: `%s | ${store.name}`,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es-MX">
      <body>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
