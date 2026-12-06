import type { MetadataRoute } from "next";

import { getBlogPosts } from "@/services/blog.service";
import { getDownloadContent } from "@/services/download.service";

const siteUrl = "https://thenexbit.com";

const publishedRoutes = [
  "/",
  "/about",
  "/products",
  "/features",
  "/pricing",
  "/how-it-works",
  "/blog",
  "/faq",
  "/support",
  "/contact",
  "/privacy-policy",
  "/terms",
  "/eula",
  "/cookie-policy",
  "/download-disclaimer",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, downloadContent] = await Promise.all([
    getBlogPosts(),
    getDownloadContent(),
  ]);

  return [
    ...publishedRoutes.map((path) => ({
      url: new URL(path, siteUrl).toString(),
    })),
    ...(downloadContent.release
      ? [{ url: new URL("/download-installer", siteUrl).toString() }]
      : []),
    ...posts.map((post) => ({
      url: new URL(`/blog/${post.slug}`, siteUrl).toString(),
    })),
  ];
}
