import createMDX from "@next/mdx";
import bundleAnalyzer from "@next/bundle-analyzer";
import type { NextConfig } from "next";

const withMDX = createMDX({
  options: {
    remarkPlugins: ["remark-gfm"],
    rehypePlugins: ["rehype-slug"],
  },
});

const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === "true",
});

const nextConfig: NextConfig = {
  trailingSlash: false,
  images: {
    unoptimized: true,
  },
  pageExtensions: ["ts", "tsx", "js", "jsx", "md", "mdx"],

  allowedDevOrigins: ["192.168.29.216"],

  experimental: {
    // Inline the site's one small stylesheet (~17 KB) into the HTML so it no longer
    // blocks the first paint on phones (website audit, section 08).
    inlineCss: true,
  },

  // Permanent (301) redirects from the website audit, Dec 2026 (section 06).
  // The old /blogs/* addresses return "page not found" but are still linked from other
  // sites; the buyer's guide post competes with /price for "peridona price 2026".
  async redirects() {
    return [
      { source: "/blogs", destination: "/blog", statusCode: 301 },
      {
        source: "/blogs/crc-the-peridona-greater-noida-buyers-guide-2026",
        destination: "/price",
        statusCode: 301,
      },
      {
        source: "/blog/crc-the-peridona-greater-noida-buyers-guide-2026",
        destination: "/price",
        statusCode: 301,
      },
      { source: "/blogs/:slug", destination: "/blog/:slug", statusCode: 301 },

      // Search Console "Not found (404)" report, Dec 2026.
      // /the-peridona is an old address of the project page.
      { source: "/the-peridona", destination: "/about-the-peridona", statusCode: 301 },
      // Google read the RERA number "UPRERAPRJ298067/05/2025" as a relative URL and
      // crawled /05 and /2025. There is nothing at those paths, so send them home.
      { source: "/05", destination: "/", statusCode: 301 },
      { source: "/2025", destination: "/", statusCode: 301 },
    ];
  },
};

export default withBundleAnalyzer(withMDX(nextConfig));
