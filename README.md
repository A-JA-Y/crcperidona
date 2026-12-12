# CRC The Peridona — Marketing Microsite

A [Next.js](https://nextjs.org) (App Router, Tailwind CSS v4) lead-generation microsite for **CRC The Peridona**, an ultra-luxury residential project by **CRC Group** at Jaypee Greens, Greater Noida. Published by an authorised channel partner at [https://thecrcperidona.com](https://thecrcperidona.com).

## About the Project

CRC The Peridona offers 4, 4.5 & 5.5 BHK golf course residences (starting 4,950 sq ft) across 7 towers of 43 floors on 6.80 acres inside the 452-acre Jaypee Greens golf township, Greater Noida.

## Getting Started

Install dependencies and run the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Scripts

- `npm run dev` — start the dev server
- `npm run build` — OpenNext Cloudflare build: runs `next build`, then bundles the Worker into `.open-next/`
- `npm run build:next` — plain `next build` only (no Worker bundle)
- `npm run preview` — build, then run the Worker locally
- `npm run deploy` — build, then deploy the Worker
- `npm run lint` — run ESLint

## Structure

- `app/` — App Router pages (home, about, residences, price, floor plans, location, amenities, contact, buyer guides, blogs, news)
- `components/` — shared UI components (header, footer, hero, forms, modals)
- `assets-crc/` — project imagery; `assets/` — brand logos
- `data/` — navigation and content data
- `public/` — static files (brochure, robots.txt, llms.txt, images). Do not put a `sitemap.xml` here: a static file shadows the dynamic `app/sitemap.ts` and freezes the sitemap at its last build.

## Deploying to Cloudflare

The site runs as a Cloudflare Worker through [OpenNext](https://opennext.js.org/cloudflare). `npm run build` writes the Worker to `.open-next/`, and `wrangler.jsonc` deploys it.

In the Cloudflare dashboard (Workers Builds), use:

- **Build command:** `npm run build`
- **Deploy command:** `npx wrangler deploy` (Wrangler detects OpenNext and runs `opennextjs-cloudflare deploy`)

`open-next.config.ts` sets OpenNext's own build step to `npx next build`, so `npm run build` does not call itself.

To deploy from your own machine:

```bash
npm run deploy
```

## Sitemap

`/sitemap.xml` is served dynamically by `app/sitemap.ts`. Nothing needs to be edited when content is added:

| What you add | How it reaches the sitemap |
| --- | --- |
| Blog post in Growth Studio | Picked up from the CMS sitemap feed (refreshed by `/api/revalidate`, otherwise within 5 minutes) |
| Blog post in `content/blogs` + `data/blogData.ts` | Read from `linkableBlogs` |
| News post in `data/newsData.ts` | Read from `NewsData` |
| CMS page in Growth Studio | Picked up from the CMS feed (noindex pages are skipped) |
| New hand-built page (`app/(site)/<name>/page.tsx`) | `scripts/generate-static-routes.mjs` scans `app/(site)` before every `npm run dev` / `npm run build` and writes `data/staticRoutes.generated.json`. Commit that file with the page. |

Pages that set `index: false` are skipped automatically. To keep an otherwise indexable page out, add its path to `EXCLUDED_PATHS` in `app/sitemap.ts`. Dynamic routes (`[slug]`) are never scanned; give them a data source like the news and blog ones.
