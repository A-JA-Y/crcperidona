import type { MetadataRoute } from "next";
import { connection } from "next/server";
import { BLOG_PATH, getCmsSitemap, urlOf } from "@/lib/cms";
import { linkableBlogs } from "@/data/blogData";
import NewsData from "@/data/newsData";
import staticRoutes from "@/data/staticRoutes.generated.json";

const ORIGIN = "https://thecrcperidona.com";

// Hand-built pages are discovered from app/(site) by scripts/generate-static-routes.mjs, which
// runs before every build (and dev), so a new page.tsx is listed without editing anything here.
// Pages that set `index: false` (e.g. /thank-you) are left out automatically.
// Use this set only for a page that is indexable in code but must stay out of the sitemap.
const EXCLUDED_PATHS = new Set<string>([]);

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

  // News posts come from data/newsData.ts, so adding one there lists it here.
  const news = NewsData.map((n) => ({
    url: `${ORIGIN}/news/${n.slug}`,
    lastModified: n.updatedAt,
  }));

  const staticPages = staticRoutes
    .filter((p) => !EXCLUDED_PATHS.has(p))
    .map((p) => ({ url: `${ORIGIN}${p}` }));

  const entries = [{ url: ORIGIN }, ...staticPages, ...posts, ...localPosts, ...news, ...pages];

  // Guard against the same URL arriving from two sources.
  const seen = new Set<string>();
  return entries.filter((e) => !seen.has(e.url) && !!seen.add(e.url));
}