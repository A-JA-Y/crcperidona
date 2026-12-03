import type { Metadata } from "next";

export const ORIGIN = "https://thecrcperidona.com";
export const SITE_NAME = "CRC The Peridona";
export const DEFAULT_OG_IMAGE = `${ORIGIN}/homeHero.webp`;

type PageMetaInput = {
  title: string;
  description: string;
  /** Path starting with "/", e.g. "/price". */
  path: string;
  image?: string;
  type?: "website" | "article";
  keywords?: string;
};

/**
 * Builds a page's metadata with its own canonical, Open Graph and Twitter preview.
 * Next.js replaces (not merges) a parent's `openGraph` and `twitter` objects, so every
 * page sets all of them here instead of falling back to the home page's preview.
 */
export function pageMetadata({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  type = "website",
  keywords,
}: PageMetaInput): Metadata {
  const url = path === "/" ? `${ORIGIN}/` : `${ORIGIN}${path}`;
  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      images: [{ url: image, width: 1200, height: 630 }],
      locale: "en_IN",
      type,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

/** Schema.org entities reused across pages. */
export const PROJECT_ADDRESS = {
  "@type": "PostalAddress",
  streetAddress: "C1, Jaypee Greens",
  addressLocality: "Greater Noida",
  addressRegion: "Uttar Pradesh",
  postalCode: "201310",
  addressCountry: "IN",
} as const;

export const DEVELOPER_ORG = {
  "@type": "Organization",
  name: "CRC Group",
  foundingDate: "2006",
  address: { "@type": "PostalAddress", addressLocality: "Noida", addressRegion: "Uttar Pradesh", addressCountry: "IN" },
} as const;

export const PUBLISHER_ORG = {
  "@type": "Organization",
  name: SITE_NAME,
  url: `${ORIGIN}/`,
  logo: { "@type": "ImageObject", url: `${ORIGIN}/icon.png` },
} as const;

/**
 * The residential project's shared schema.org properties. Pages add their own "@type"
 * (ApartmentComplex) so this object never overrides it.
 */
export const PROJECT_RESIDENCE = {
  "@id": `${ORIGIN}/#residence`,
  name: SITE_NAME,
  url: `${ORIGIN}/`,
  image: DEFAULT_OG_IMAGE,
  description:
    "341 golf-side residences inside the Jaypee Greens golf township, Greater Noida: one home per floor, 4, 4.5 and 5.5 BHK from 4,950 sq ft, plus penthouses. UP RERA UPRERAPRJ298067/05/2025.",
  address: PROJECT_ADDRESS,
} as const;

export function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.path === "/" ? `${ORIGIN}/` : `${ORIGIN}${item.path}`,
    })),
  };
}
