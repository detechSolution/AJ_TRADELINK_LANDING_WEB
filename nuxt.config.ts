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
    "frame-ancestors 'self'"
  ].join('; ')
}

export default defineNuxtConfig({
  compatibilityDate: '2026-05-08',
  devtools: { enabled: false },
  modules: ['@nuxt/image'],
  css: ['~/assets/css/main.css'],
  // Dev and preview still apply these. Production is static Cloudflare Pages,
  // which reads public/_headers. Keep that file in sync with this list.
  routeRules: {
    '/_ipx/**': {
      headers: {
        ...securityHeaders,
        'Cache-Control': 'public, max-age=31536000, immutable'
      }
    },
    '/banner-img/**': {
      headers: {
        ...securityHeaders,
        'Cache-Control': 'public, max-age=31536000, immutable'
      }
    },
    '/medicine/**': {
      headers: {
        ...securityHeaders,
        'Cache-Control': 'public, max-age=31536000, immutable'
      }
    },
    '/founder/**': {
      headers: {
        ...securityHeaders,
        'Cache-Control': 'public, max-age=31536000, immutable'
      }
    },
    '/images/**': {
      headers: {
        ...securityHeaders,
        'Cache-Control': 'public, max-age=31536000, immutable'
      }
    },
    '/2082-08-25/**': {
      headers: {
        ...securityHeaders,
        'Cache-Control': 'public, max-age=31536000, immutable'
      }
    },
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
      siteUrl: 'https://www.ajtradelink.com',
      companyName: 'AJ Trade Link',
      whatsappNumber: '9779818126628',
      contactEmail:  'ajtradelink2019@gmail.com',
      contactPhone:  '01-5927198, +977-9818126628',
      contactPhoneHref:  '++977 9818126628',
      companyAddress:  'Budhanilkantha-10, Kathmandu, Nepal'
    }
  },
  vite: {
    server: {
      allowedHosts: ['cdd4-2404-7c00-41-5e0d-785b-10a7-6c8e-e723.ngrok-free.app']
    }
  },
  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ['/', '/sitemap.xml', '/robots.txt']
    }
  },
  image: {
    quality: 82,
    format: ['webp', 'jpg'],
    screens: {
      xs: 320,
      sm: 640,
      md: 768,
      lg: 1024,
      xl: 1280,
      xxl: 1536
    }
  }
})
