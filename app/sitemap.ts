import type { MetadataRoute } from "next";
import { connection } from "next/server";
import { BLOG_PATH, getCmsSitemap, urlOf } from "@/lib/cms";
import NewsData from "@/data/newsData";

const ORIGIN = "https://thecrcperidona.com";

const STATIC_PATHS = [
  "/about-crc-group",
  "/about-the-peridona",
  "/amenities",
  "/contact-us",
  "/floor-plans",
  "/location-connectivity",
  "/news",
  "/price",
  "/privacy-policy",
  "/residences",
  "/super-built-up-area-vs-carpet-area",
  "/villa-vs-flat-jaypee-greens",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection();
  // A CMS outage must not take down the whole sitemap; static pages still get listed.
  const r = await getCmsSitemap().catch(() => ({ ok: false }) as const);

  const posts = r.ok
    ? r.data.blog.map((e) => ({
        url: `${ORIGIN}${BLOG_PATH}/${e.slug}`,
        lastModified: e.lastmod ?? undefined,
      }))
    : [];

  const pages = r.ok
    ? r.data.paths
        .filter((e) => !e.inFolder && !e.noindex)
        .map((e) => ({
          url: `${ORIGIN}${urlOf(e)}`,
          lastModified: e.lastmod ?? undefined,
        }))
    : [];

  const news = NewsData.map((n) => ({
    url: `${ORIGIN}/news/${n.slug}`,
    lastModified: n.updatedAt || n.date,
  }));

  const entries = [
    { url: ORIGIN },
    { url: `${ORIGIN}${BLOG_PATH}` },
    ...STATIC_PATHS.map((p) => ({ url: `${ORIGIN}${p}` })),
    ...news,
    ...posts,
    ...pages,
  ];

  const seen = new Set<string>();
  return entries.filter((e) => !seen.has(e.url) && seen.add(e.url));
}
