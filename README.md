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
npm run build
```

## Update Company Details

Copy `.env.example` to `.env` and update:

```bash
NUXT_PUBLIC_SITE_URL=https://www.ajtradelink.com
NUXT_PUBLIC_WHATSAPP_NUMBER=9779800000000
NUXT_PUBLIC_CONTACT_EMAIL=info@ajtradelink.com
NUXT_PUBLIC_CONTACT_PHONE=+977 9800000000
NUXT_PUBLIC_COMPANY_ADDRESS=Kathmandu, Nepal
```

## Update Portfolio Data

Categories are managed in `data/categories.ts`.

Products are managed in `data/products.ts`.

Use client-approved product images only. Until approved images are available, keep the local placeholder SVG paths.

## SEO

Each page uses `components/SEOHead.vue` and `composables/useAjSeo.ts`.

The sitemap is generated at `/sitemap.xml`.

Robots rules are available at `/robots.txt`.
