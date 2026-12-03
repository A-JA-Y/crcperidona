import { Suspense } from "react";
import Link from "next/link";
import { BLOG_PATH, getPosts } from "@/lib/cms";
import CmsUnavailable from "@/components/CmsUnavailable";
import JsonLd from "@/components/JsonLd";
import { ORIGIN, PUBLISHER_ORG, breadcrumbs } from "@/lib/seo";
import { linkableBlogs } from "@/data/blogData";

// Posts whose address 301-redirects elsewhere (next.config.ts); never link to them.
const REDIRECTED_POSTS = new Set(["crc-the-peridona-greater-noida-buyers-guide-2026"]);

async function PostGrid({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const resolved = await searchParams;
  const page = Math.max(1, Number(resolved.page) || 1);
  const res = await getPosts(page);

  if (!res.ok) return <CmsUnavailable />;

  const { pages } = res.data;
  const cmsItems = res.data.items.filter((post) => !REDIRECTED_POSTS.has(post.slug));
  // Older posts that live as MDX in the repo (see blog/[slug]) are listed on page 1.
  const cmsSlugs = new Set(cmsItems.map((post) => post.slug));
  const localItems =
    page === 1
      ? linkableBlogs
          .filter((b) => !cmsSlugs.has(b.slug))
          .map((b) => ({
            slug: b.slug,
            title: b.title,
            heading: null as string | null,
            description: b.excerpt,
            imageUrl: b.image as string | null,
            imageAlt: (b.altText ?? b.title) as string | null,
            publishedAt: b.date as string | null,
            updatedAt: b.updatedAt as string | null,
          }))
      : [];
  const items = [...cmsItems, ...localItems].sort(
    (a, b) => new Date(b.publishedAt ?? 0).getTime() - new Date(a.publishedAt ?? 0).getTime()
  );
  if (items.length === 0) {
    return <p className="py-12 text-center opacity-75">No posts yet.</p>;
  }

  const blogJsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${ORIGIN}${BLOG_PATH}#blog`,
    url: `${ORIGIN}${BLOG_PATH}`,
    name: "Investment Guides & Insights | CRC The Peridona",
    publisher: PUBLISHER_ORG,
    blogPost: items.map((post) => ({
      "@type": "BlogPosting",
      headline: post.heading ?? post.title,
      description: post.description,
      url: `${ORIGIN}${BLOG_PATH}/${post.slug}`,
      image: post.imageUrl ?? undefined,
      datePublished: post.publishedAt ?? undefined,
      dateModified: post.updatedAt ?? post.publishedAt ?? undefined,
    })),
  };

  return (
    <>
      <JsonLd data={blogJsonLd} />
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {items.map((post) => (
          <article key={post.slug} className="flex flex-col rounded-lg border p-4">
            {post.imageUrl && (
              <img
                src={post.imageUrl}
                alt={post.imageAlt ?? post.title}
                loading="lazy"
                decoding="async"
                className="mb-4 aspect-video w-full rounded object-cover"
              />
            )}
            <h3 className="text-lg font-semibold">
              <Link href={`${BLOG_PATH}/${post.slug}`}>
                {post.heading ?? post.title}
              </Link>
            </h3>
            <p className="mt-2 text-sm text-gray-700">{post.description}</p>
            {post.publishedAt && (
              <time dateTime={post.publishedAt} className="mt-auto pt-4 text-xs text-gray-600">
                {new Date(post.publishedAt).toLocaleDateString("en-IN", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
              </time>
            )}
          </article>
        ))}
      </div>

      {pages > 1 && (
        <nav className="mt-10 flex justify-center gap-4">
          {page > 1 && (
            <Link href={`${BLOG_PATH}?page=${page - 1}`} className="underline">
              Previous
            </Link>
          )}
          <span>
            Page {page} of {pages}
          </span>
          {page < pages && (
            <Link href={`${BLOG_PATH}?page=${page + 1}`} className="underline">
              Next
            </Link>
          )}
        </nav>
      )}
    </>
  );
}

export default function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <JsonLd data={breadcrumbs([{ name: "Blog", path: BLOG_PATH }])} />
      <p className="mb-3 text-xs uppercase tracking-widest text-[#8a6416]">Blog</p>
      <h1 className="mb-6 text-3xl font-bold">
        Investment Guides &amp; Insights on CRC The Peridona and Greater Noida
      </h1>

      <div className="mb-10 max-w-3xl space-y-4 text-sm leading-relaxed text-gray-700 md:text-base">
        <p>
          Buying a ₹12.5 crore* home is a long decision, and most of the questions buyers ask us
          are not about the brochure. Is Greater Noida good for investment? What does the Jewar
          Airport actually change for Jaypee Greens? Does renting make more sense than buying until
          possession in February 2030? What should an NRI check before investing in property in
          India? These guides answer those questions with the numbers laid out, so you can check
          the working rather than take our word for it.
        </p>
        <p>
          Every post is written around <Link href="/" className="font-semibold text-[#8a6416] underline">CRC The Peridona</Link>,
          the 341-residence, one-home-per-floor project inside the 452-acre Jaypee Greens golf
          township, and around the wider Greater Noida luxury market it sits in. Where a figure is
          indicative, such as the tentative price or a RERA-filed area, we say so and point you to
          the source, including the project&apos;s UP RERA registration (UPRERAPRJ298067/05/2025).
        </p>
        <p>
          For the market news behind these guides, read our report on the{" "}
          <Link
            href="/news/greater-noida-circle-rate-hike-crc-the-peridona-2026"
            className="font-semibold text-[#8a6416] underline"
          >
            Greater Noida circle rate 2026
          </Link>{" "}
          revision and what it means for stamp duty and valuations. For the project itself, start
          with the <Link href="/price" className="font-semibold text-[#8a6416] underline">price list</Link>,
          the <Link href="/floor-plans" className="font-semibold text-[#8a6416] underline">floor plans</Link>{" "}
          and the <Link href="/location-connectivity" className="font-semibold text-[#8a6416] underline">location and connectivity guide</Link>.
          Our standalone buyer guides compare a{" "}
          <Link href="/villa-vs-flat-jaypee-greens" className="font-semibold text-[#8a6416] underline">villa vs flat in Jaypee Greens</Link>{" "}
          and explain{" "}
          <Link href="/super-built-up-area-vs-carpet-area" className="font-semibold text-[#8a6416] underline">super built-up area vs carpet area</Link>{" "}
          on the UP RERA record.
        </p>
      </div>

      <h2 className="mb-6 text-2xl font-semibold">Latest articles</h2>
      <Suspense fallback={<p>Loading posts...</p>}>
        <PostGrid searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
