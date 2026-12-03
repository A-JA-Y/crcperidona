import type { MetadataRoute } from "next";
import { connection } from "next/server";
import { BLOG_PATH, getCmsSitemap, urlOf } from "@/lib/cms";
import { linkableBlogs } from "@/data/blogData";

const ORIGIN = "https://thecrcperidona.com";

// Hand-built pages. /thank-you is noindexed and deliberately left out.
const STATIC_PATHS = [
  "/about-the-peridona",
  "/residences",
  "/price",
  "/floor-plans",
  "/location-connectivity",
  "/amenities",
  "/about-crc-group",
  "/contact-us",
  "/news",
  "/news/greater-noida-circle-rate-hike-crc-the-peridona-2026",
  "/villa-vs-flat-jaypee-greens",
  "/super-built-up-area-vs-carpet-area",
  "/terms-of-use",
  "/privacy-policy",
];

// Posts that now 301-redirect elsewhere (next.config.ts) must not be listed.
const REDIRECTED_POSTS = new Set(["crc-the-peridona-greater-noida-buyers-guide-2026"]);

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection();
  const r = await getCmsSitemap();

  const posts = r.ok
    ? r.data.blog
        .filter((e) => !REDIRECTED_POSTS.has(e.slug))
        .map((e) => ({
          url: `${ORIGIN}${BLOG_PATH}/${e.slug}`,
          lastModified: e.lastmod ?? undefined,
        }))
    : [];

  // Posts that still render from content/blogs MDX (see app/(site)/blog/[slug]).
  const cmsSlugs = new Set(r.ok ? r.data.blog.map((e) => e.slug) : []);
  const localPosts = linkableBlogs
    .filter((b) => !cmsSlugs.has(b.slug))
    .map((b) => ({ url: `${ORIGIN}${BLOG_PATH}/${b.slug}`, lastModified: b.updatedAt }));

  const pages = r.ok
    ? r.data.paths
        .filter((e) => !e.inFolder && !e.noindex)
        .map((e) => ({
          url: `${ORIGIN}${urlOf(e)}`,
          lastModified: e.lastmod ?? undefined,
        }))
    : [];

  return [
    { url: ORIGIN },
    ...STATIC_PATHS.map((p) => ({ url: `${ORIGIN}${p}` })),
    { url: `${ORIGIN}${BLOG_PATH}` },
    ...posts,
    ...localPosts,
    ...pages,
  ];
}