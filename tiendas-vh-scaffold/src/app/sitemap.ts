import type { MetadataRoute } from "next";
import { blogPosts } from "@/lib/blog-data";
import { products } from "@/lib/store-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

  if (!siteUrl) {
    return [];
  }

  const routes = [
    "/",
    "/productos",
    "/politicas-y-terminos",
    ...blogPosts.map((post) => `/blog/${post.slug}`),
    ...products.map((product) => `/productos/${product.id}`),
  ];

  return routes.map((path) => ({
    url: new URL(path, siteUrl).toString(),
  }));
}
