import type { Metadata } from "next";

export function createPageMetadata(
  title: string,
  description: string,
  path: string,
): Metadata {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

  return {
    title,
    description,
    ...(siteUrl
      ? { alternates: { canonical: new URL(path, siteUrl).toString() } }
      : {}),
  };
}
