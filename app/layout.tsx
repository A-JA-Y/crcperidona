import type { Metadata } from "next";
import { Suspense } from "react";
import { Inter, Work_Sans } from "next/font/google";
import "./globals.css";
import Script from "next/script";
import "lite-youtube-embed/src/lite-yt-embed.css";
import { Analytics } from '@vercel/analytics/next';



const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  adjustFontFallback: true,
  weight: ["400"]
});

const workSans = Work_Sans({
  subsets: ["latin"],
  variable: "--font-work-sans",
  display: "swap",
  adjustFontFallback: true,
  weight: ["600"],
  preload: false,
});




const HOME_TITLE = "CRC The Peridona: 4–5.5 BHK Golf Homes, Jaypee Greens";
const HOME_DESCRIPTION =
  "CRC The Peridona offers 341 golf-side homes in Jaypee Greens, Greater Noida: one per floor, 4 to 5.5 BHK from 4,950 sq ft, ₹12.5 Cr* onwards.";

// Site-wide defaults. Every inner page sets its own title, description, canonical and
// share preview through lib/seo.ts, so these only apply to the home page.
export const metadata: Metadata = {
  metadataBase: new URL("https://thecrcperidona.com"),
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,

  alternates: {
    canonical: "https://thecrcperidona.com/",
  },

  openGraph: {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    url: "https://thecrcperidona.com/",
    siteName: "CRC The Peridona",
    images: [
      {
        url: "https://thecrcperidona.com/homeHero.webp",
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: ["https://thecrcperidona.com/homeHero.webp"],
  },
};

import { ModalProvider } from "@/components/ModalContext";
import ScrollReveal from "@/components/ScrollReveal";
import FloatingContactButtons from "@/components/FloatingContactButtons";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable}  h-full antialiased light `}
    >
      <body className="min-h-full flex flex-col overflow-x-hidden">
        {/* Vercel Analytics only exists on Vercel. The site is served from Cloudflare, where
            /_vercel/insights/script.js returns 404 and logs an error on every page. */}
        {process.env.VERCEL ? (
          <Suspense fallback={null}>
            <Analytics />
          </Suspense>
        ) : null}
        <Script id="google-tag-manager" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-PGFWQ73S');`}
        </Script>
        <Script id="clarity-script" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){
        c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
        t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
        y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
    })(window, document, "clarity", "script", "wj5sfhnj3d");`}
        </Script>
        <Script src="/studio-blocks.js" strategy="afterInteractive" />
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-PGFWQ73S"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>
        <ScrollReveal />
        <ModalProvider>
          {children}
        </ModalProvider>
        <FloatingContactButtons />
      </body>
    </html>
  );
}
