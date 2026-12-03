import type { Metadata } from "next";

// The page itself is a client component, so its metadata lives here. It must not copy
// the home page's title/description or canonical, and it stays out of Google.
export const metadata: Metadata = {
  title: "Thank You | CRC The Peridona",
  description:
    "Thank you for your enquiry about CRC The Peridona, Jaypee Greens. Our team will call you back shortly.",
  alternates: { canonical: "https://thecrcperidona.com/thank-you" },
  robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
  openGraph: null,
  twitter: null,
};

export default function ThankYouLayout({ children }: { children: React.ReactNode }) {
  return children;
}
