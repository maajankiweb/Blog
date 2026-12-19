# MJ Digital Blog — Headless Next.js Blog, Deals & Digital Store

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38BDF8?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![WordPress](https://img.shields.io/badge/Headless-WordPress_REST_API-21759B?logo=wordpress&logoColor=white)](https://developer.wordpress.org/rest-api/)
[![License: GPL v3](https://img.shields.io/badge/License-GPLv3-blue.svg)](./LICENSE)

**Live site:** [blog.maajankiwebtech.com](https://blog.maajankiwebtech.com)

A headless publishing and commerce frontend for MaaJanki Web Tech / MJ Digital. Articles, categories, tags and authors are served from a WordPress REST API backend, with a bundled local JSON dataset as fallback content. Around the blog sit affiliate-deal listings, a digital-products store with cart and checkout, newsletter and contact flows, and SEO/AEO plumbing (sitemaps, RSS, structured data) aimed at both search engines and AI answer engines.

## Highlights

- **Headless WordPress blog** — posts, pages, categories, tags and author archives fetched from the WordPress REST API (`src/lib/wordpress.ts`), with `src/data/blog_all_content.json` as a local fallback when the API is unavailable.
- **Affiliate deals hub** — `/affiliate-products` listing and per-product review pages with filtering, search, coupon codes and sponsored-link handling, backed by WordPress content and local data.
- **Digital store** — `/products`, `/store`, `/cart`, `/checkout` and `/order-confirmation` routes with a React cart context and Razorpay order/payment API routes (create, verify and webhook handlers under `src/app/api/`).
- **Reader features** — site search with autocomplete, saved/bookmarked articles (`/saved`), comments, article audio player, table of contents, reading-progress bar and breaking-news ticker components.
- **Audience capture** — newsletter signup and archive pages, Brevo campaign/list API routes, Resend-backed email routes, contact forms and a WhatsApp floating button.
- **SEO / AEO built in** — dynamic `sitemap.ts`, `robots.txt` route, RSS `feed.xml`, canonical/Open Graph/Twitter metadata, JSON-LD structured data, `llms.txt` files and an IndexNow API route.
- **Security headers** — CSP, HSTS, `X-Frame-Options`, `Permissions-Policy` and related headers configured in `next.config.ts`, plus WordPress revalidation/webhook routes for cache refresh.

## Tech stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS 4, PostCSS |
| Animation | Framer Motion, GSAP |
| Icons | Lucide, React Icons |
| CMS / content | Headless WordPress REST API (+ local JSON fallback) |
| Commerce | WooCommerce env integration, Razorpay checkout/webhooks |
| Email / marketing | Brevo, Resend |
| Tooling | ESLint 9 (`eslint-config-next`) |

## Project structure

```text
Blog/
├── public/                 # Static assets, llms.txt, WordPress plugin file
├── scripts/                # Content/SEO audit and migration utilities
├── server.js               # Custom Node server entry (Hostinger-style hosting)
├── src/
│   ├── app/                # App Router routes
│   │   ├── [slug]/         # Article / page resolver
│   │   ├── blog/           # Blog listing and article routes
│   │   ├── category/ tag/ author/   # Taxonomy and author archives
│   │   ├── affiliate-products/      # Deals hub and product reviews
│   │   ├── products/ store/ cart/ checkout/  # Digital store flow
│   │   ├── search/ saved/ newsletter/ contact/  # Reader features
│   │   ├── api/            # Newsletter, comments, payments, webhooks,
│   │   │                   # revalidation, IndexNow, Instagram, MCP routes
│   │   ├── sitemap.ts      # Dynamic sitemap
│   │   └── feed.xml/       # RSS feed route
│   ├── components/         # Navbar, BlogCard, TOC, ad/CTA cards, forms…
│   ├── context/            # Cart context
│   ├── data/               # Local fallback content and affiliate data
│   └── lib/                # WordPress client and integrations
├── .env.example            # Environment variable template
├── next.config.ts          # Headers, image hosts, redirects
└── package.json
```

## Getting started

Prerequisites: Node.js 18+ and npm. A WordPress site exposing the REST API is needed for live content; without one, the bundled fallback data is used where implemented.

```bash
git clone https://github.com/maajankiweb/Blog.git
cd Blog
npm install
cp .env.example .env.local   # then fill in your own values
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Other scripts:

```bash
npm run build   # production build (next build --webpack)
npm run start   # serve the production build
npm run lint    # ESLint
```

## Environment variables

Copy `.env.example` to `.env.local` and supply your own values. The template covers:

```env
# Site and headless WordPress
NEXT_PUBLIC_SITE_URL=
NEXT_PUBLIC_WORDPRESS_API_URL=
WORDPRESS_API_URL=
NEXT_PUBLIC_WORDPRESS_SITE_URL=
WORDPRESS_SITE_URL=
WORDPRESS_INTEGRATION_SECRET=
WORDPRESS_WEBHOOK_SECRET=

# WooCommerce (store data)
WC_CONSUMER_KEY=
WC_CONSUMER_SECRET=

# Razorpay (checkout)
NEXT_PUBLIC_RAZORPAY_KEY_ID=
RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=
RAZORPAY_WEBHOOK_SECRET=

# Email / newsletter
BREVO_API_KEY=
BREVO_LIST_ID=
RESEND_API_KEY=
RESEND_FROM_EMAIL=

# SEO / indexing
NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=
INDEXNOW_KEY=
```

Never commit a filled-in `.env.local`. Replace every example value with your own credentials before deploying, and rotate any credential that has ever been shared in a template or commit.

## Deployment

The repository ships a custom Node entry point (`server.js`, labelled for Hostinger Node.js hosting) that serves the Next.js app on `PORT` (default `3000`), which suits a Node-capable shared/VPS host:

```bash
npm install
npm run build
NODE_ENV=production node server.js
```

Set the environment variables above on the host, point the WordPress API URLs at your CMS, and configure WordPress/WooCommerce and Razorpay webhooks to the deployed `/api/webhooks/*` routes. The production site is served at [blog.maajankiwebtech.com](https://blog.maajankiwebtech.com).

## Notes and disclaimer

- Some content is bundled demo/fallback data (local article JSON, affiliate product data). Replace it with your own WordPress content before reusing this codebase for another publication.
- Affiliate links may earn a commission. Prices, discounts and coupon codes shown on deal pages come from the CMS/data source and can change; always confirm the final price on the merchant's site before buying.
- Payment, email and webhook features only work with valid third-party accounts and keys (Razorpay, Brevo, Resend, WooCommerce). Test checkout in the provider's test mode first.

## Contributing

Issues and pull requests are welcome. Please keep changes focused, run `npm run lint` and `npm run build` before opening a PR, and never include real credentials, customer data or WordPress exports in a commit.

## License

Licensed under the [GNU General Public License v3.0](./LICENSE).

## Author

Built and maintained by **MaaJanki Web Tech** — [maajankiwebtech.com](https://maajankiwebtech.com)
