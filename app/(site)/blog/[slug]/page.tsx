import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BLOG_PATH, demoteH1, getCmsSitemap, getPost } from "@/lib/cms";
import JsonLd from "@/components/JsonLd";
import { PUBLISHER_ORG, breadcrumbs } from "@/lib/seo";
import  CmsUnavailable  from "@/components/CmsUnavailable";
import { StudioBody } from "@/components/StudioBody";
import Image from "next/image";
import type { ComponentType } from "react";
import BlogContactForm from "@/components/BlogContactForm";
import { type BlogMeta, linkableBlogs } from "@/data/blogData";

const ORIGIN = "https://thecrcperidona.com";

/*
 * Posts come from Growth Studio first. The older posts written as MDX in content/blogs
 * (rent vs buy, Jewar Airport) are not in Studio yet, so they render from the repo
 * instead of returning "page not found"; the old /blogs/* addresses redirect here.
 */
export async function generateStaticParams() {
  const r = await getCmsSitemap();
  const slugs = new Set<string>(r.ok ? r.data.blog.map((entry) => entry.slug) : []);
  for (const b of linkableBlogs) slugs.add(b.slug);
  if (slugs.size === 0) return [{ slug: "placeholder" }];
  return [...slugs].map((slug) => ({ slug }));
}

const localPost = (slug: string) => linkableBlogs.find((b) => b.slug === slug);

async function getLocalContent(slug: string): Promise<ComponentType<{ components?: object }> | null> {
  try {
    const mod = await import(`@/content/blogs/${slug}.mdx`);
    return mod.default;
  } catch {
    return null;
  }
}

function localMetadata(blog: BlogMeta): Metadata {
  const title = blog.metaTitle || blog.title;
  const description = blog.metaDescription || blog.excerpt;
  const url = `${ORIGIN}${BLOG_PATH}/${blog.slug}`;
  const images = [`${ORIGIN}${blog.image}`];
  return {
    title,
    description,
    keywords: blog.keywords,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title,
      description,
      siteName: "CRC The Peridona",
      locale: "en_IN",
      images,
      publishedTime: blog.date,
      modifiedTime: blog.updatedAt,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

function LocalPostView({ blog, Content }: { blog: BlogMeta; Content: ComponentType }) {
  const url = `${ORIGIN}${BLOG_PATH}/${blog.slug}`;
  const article = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: blog.title,
    description: blog.metaDescription || blog.excerpt,
    image: `${ORIGIN}${blog.image}`,
    datePublished: blog.date,
    dateModified: blog.updatedAt || blog.date,
    mainEntityOfPage: url,
    url,
    author: PUBLISHER_ORG,
    publisher: PUBLISHER_ORG,
    keywords: blog.keywords.join(", "),
  };
  const ld: object[] = [
    article,
    breadcrumbs([
      { name: "Blog", path: BLOG_PATH },
      { name: blog.title, path: `${BLOG_PATH}/${blog.slug}` },
    ]),
  ];
  if (blog.faqSchema) ld.push(blog.faqSchema);

  return (
    <article className="w-full bg-white">
      <JsonLd data={ld} />
      <div className="relative w-full h-[400px] md:h-[500px]">
        <Image
          src={blog.image}
          alt={blog.altText || blog.title}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />
        <div className="absolute bottom-0 px-6 md:px-16 py-10 max-w-5xl">
          <span className="text-xs text-white bg-amber-800/90 px-3 py-1 rounded-full uppercase tracking-wider font-semibold">
            {blog.category}
          </span>
          {/* The MDX body opens with the post's one <h1>, so the hero title is not a heading. */}
          <p className="text-2xl md:text-4xl text-white font-bold mt-4 leading-tight">
            {blog.title}
          </p>
          <p className="text-xs text-white/90 mt-3">
            <time dateTime={blog.date}>
              {new Date(blog.date).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
            </time>{" "}
            &middot; {blog.readTime}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-14 grid lg:grid-cols-[2.2fr_1fr] gap-12">
        <div className="prose prose-lg max-w-none">
          <Content />
        </div>
        <aside className="lg:sticky lg:top-8 space-y-8">
          <BlogContactForm />
        </aside>
      </div>
    </article>
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const r = await getPost(slug);
  if (!r.ok || !r.data) {
    const local = localPost(slug);
    return local ? localMetadata(local) : {};
  }

  const post = r.data;
  const ogImage = post.ogImageUrl ?? post.imageUrl;
  const canonical = `${ORIGIN}${BLOG_PATH}/${post.slug}`;

  const images = ogImage ? [ogImage] : ["https://thecrcperidona.com/homeHero.webp"];
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical },
    openGraph: {
      title: post.title,
      description: post.description,
      url: canonical,
      siteName: "CRC The Peridona",
      locale: "en_IN",
      type: "article",
      publishedTime: post.publishedAt ?? undefined,
      modifiedTime: post.updatedAt ?? undefined,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images,
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const r = await getPost(slug);

  if (!r.ok || r.data === null) {
    const local = localPost(slug);
    const Content = local ? await getLocalContent(slug) : null;
    if (local && Content) return <LocalPostView blog={local} Content={Content} />;
    if (!r.ok) return <CmsUnavailable />;
    notFound();
  }

  const post = r.data;
  const postUrl = `${ORIGIN}${BLOG_PATH}/${post.slug}`;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.headline ?? post.title,
    description: post.description,
    image: post.imageUrl ?? post.ogImageUrl ?? undefined,
    datePublished: post.publishedAt ?? undefined,
    dateModified: post.updatedAt ?? post.publishedAt ?? undefined,
    mainEntityOfPage: postUrl,
    url: postUrl,
    author: PUBLISHER_ORG,
    publisher: PUBLISHER_ORG,
    keywords: post.tags?.length ? post.tags.join(", ") : undefined,
  };

  const breadcrumbJsonLd = breadcrumbs([
    { name: "Blog", path: BLOG_PATH },
    { name: post.breadcrumbLabel ?? post.heading ?? post.title, path: `${BLOG_PATH}/${post.slug}` },
  ]);

  const faqJsonLd =
    post.faq && post.faq.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: post.faq.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: item.a },
          })),
        }
      : null;

  return (
    <article className="mx-auto max-w-3xl px-4 py-12">
      <JsonLd data={faqJsonLd ? [articleJsonLd, breadcrumbJsonLd, faqJsonLd] : [articleJsonLd, breadcrumbJsonLd]} />

      <header className="mb-8">
        {post.eyebrow && (
          <p className="text-sm font-medium uppercase tracking-wide opacity-70">
            {post.eyebrow}
          </p>
        )}
        <h1 className="mt-2 text-3xl font-bold">{post.heading ?? post.title}</h1>
        {post.standfirst && (
          <p className="mt-3 text-lg opacity-80">{post.standfirst}</p>
        )}
      </header>

      {post.toc && post.toc.length >= 2 && (
        <nav className="studio-toc mb-8" aria-label="In this article">
          <details open>
            <summary>In this article</summary>
            <ol>
              {post.toc.map((entry) => (
                <li key={`${entry.id}-${entry.level}`} data-level={entry.level}>
                  <a href={`#${entry.id}`}>{entry.text}</a>
                </li>
              ))}
            </ol>
          </details>
        </nav>
      )}

      <StudioBody html={demoteH1(post.contentHtml)} />

      {post.faqPlacement === "field" && post.faq && post.faq.length > 0 && (
        <section className="mt-12 border-t pt-8">
          <h2 className="text-2xl font-bold">
            {post.faqHeading ?? "Frequently asked questions"}
          </h2>
          <dl className="mt-6 space-y-6">
            {post.faq.map((item, idx) => (
              <div key={idx}>
                <dt className="font-semibold">{item.q}</dt>
                <dd className="mt-1 opacity-85">{item.a}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}
    </article>
  );
}