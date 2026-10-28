import type { Metadata } from "next";
import { store } from "@/lib/store-data";

export function createPageMetadata(
  title: string,
  description: string,
  path: string,
): Metadata {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
  const localizedDescription = description
    .toLocaleLowerCase("es-MX")
    .includes("hidalgo")
    ? description
    : `${description} Tiendas VH en Hidalgo, México.`;

  return {
    title,
    description: localizedDescription,
    other: {
      "geo.region": "MX-HID",
      "geo.placename": "Hidalgo, México",
    },
    openGraph: {
      type: "website",
      locale: "es_MX",
      siteName: store.name,
      title,
      description: localizedDescription,
      ...(siteUrl
        ? {
            images: [
              {
                url: store.logo.src,
                width: store.logo.width,
                height: store.logo.height,
                alt: `Logotipo de ${store.name}`,
              },
            ],
          }
        : {}),
    },
    ...(siteUrl
      ? {
          metadataBase: new URL(siteUrl),
          alternates: { canonical: new URL(path, siteUrl).toString() },
        }
      : {}),
  };
}
