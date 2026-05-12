import { categories } from '~/data/categories'
import { products } from '~/data/products'

export default defineEventHandler((event) => {
  const config = useRuntimeConfig()
  const siteUrl = String(config.public.siteUrl).replace(/\/$/, '')
  const lastmod = new Date().toISOString()

  const routes = [
    '/',
    '/about',
    '/portfolio',
    '/products',
    '/contact',
    '/privacy-policy',
    '/disclaimer',
    ...categories.map((category) => `/portfolio/${category.slug}`),
    ...products.map((product) => `/products/${product.slug}`)
  ]

  setHeader(event, 'Content-Type', 'application/xml; charset=utf-8')

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (route) => `  <url>
    <loc>${siteUrl}${route}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${route === '/' ? 'weekly' : 'monthly'}</changefreq>
    <priority>${route === '/' ? '1.0' : '0.7'}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`
})
