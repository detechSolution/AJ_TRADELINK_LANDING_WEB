const securityHeaders = {
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
  'Cross-Origin-Opener-Policy': 'same-origin',
  'X-Frame-Options': 'SAMEORIGIN',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'Content-Security-Policy': [
    "base-uri 'self'",
    "object-src 'none'",
    "frame-ancestors 'self'",
    "require-trusted-types-for 'script'",
    'trusted-types vue'
  ].join('; ')
}

export default defineNuxtConfig({
  compatibilityDate: '2026-05-08',
  devtools: { enabled: false },
  modules: ['@nuxt/image'],
  css: ['~/assets/css/main.css'],
  routeRules: {
    '/**': {
      headers: securityHeaders
    }
  },
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap'
        }
      ]
    }
  },
  runtimeConfig: {
    public: {
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || 'https://www.ajtradelink.com',
      companyName: 'AJ Trade Link',
      whatsappNumber: process.env.NUXT_PUBLIC_WHATSAPP_NUMBER || '9779800000000',
      contactEmail: process.env.NUXT_PUBLIC_CONTACT_EMAIL || 'info@ajtradelink.com',
      contactPhone: process.env.NUXT_PUBLIC_CONTACT_PHONE || '+977 9800000000',
      companyAddress: process.env.NUXT_PUBLIC_COMPANY_ADDRESS || 'Kathmandu, Nepal'
    }
  },
  vite: {
    server: {
      allowedHosts: ['c102-2404-7c00-41-29c7-85d2-b4f4-a20c-396a.ngrok-free.app']
    }
  },
  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ['/sitemap.xml', '/robots.txt']
    }
  },
  image: {
    quality: 82
  }
})
