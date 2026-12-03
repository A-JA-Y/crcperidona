import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Investment Guides & Insights | CRC The Peridona",
  description:
    "Investment and buyer's guides plus real estate insights on CRC The Peridona, Jaypee Greens and Greater Noida's luxury market, clearly explained.",
  path: "/blog",
});

export default function BlogsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
