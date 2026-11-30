# AJ Trade Link Website

Corporate Nuxt 3 website for AJ Trade Link, focused on credibility, portfolio presentation, inquiry generation, and WhatsApp communication.

## Run Locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run lint
npm run generate
```

`npm run generate` writes the static site to `.output/public`. Cloudflare Pages deploys that folder.

## Update Company Details

Company name, contact email, phone, WhatsApp number, address, and site URL live in `runtimeConfig.public` in `nuxt.config.ts`. The contact form opens a prefilled email to `contactEmail`.

## Update Portfolio Data

Categories are managed in `data/categories.ts`.

Products are managed in `data/products.ts`.

Use client-approved product images only. Until approved images are available, keep the local placeholder SVG paths.

## SEO

Each page uses `components/SEOHead.vue` and `composables/useAjSeo.ts`.

The sitemap is generated at `/sitemap.xml`.

Robots rules are available at `/robots.txt`.
