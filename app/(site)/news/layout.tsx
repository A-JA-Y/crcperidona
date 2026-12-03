import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Jewar Airport News & Circle Rate Updates | CRC The Peridona",
  description:
    "Jewar Airport news, circle rate revisions, construction milestones and launch updates for CRC The Peridona at Jaypee Greens, reported as they happen.",
  path: "/news",
});

export default function NewsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
