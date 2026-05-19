interface SeoInput {
  title: string
  description: string
  path?: string
  image?: string
  type?: 'website' | 'article' | 'product'
  schema?: Record<string, unknown> | Record<string, unknown>[]
}

export const useAjSeo = ({
  title,
  description,
  path = '/',
  image = '/images/placeholders/og-placeholder.svg',
  type = 'website',
  schema
}: SeoInput) => {
  const config = useRuntimeConfig()
  const siteUrl = String(config.public.siteUrl).replace(/\/$/, '')
  const url = `${siteUrl}${path.startsWith('/') ? path : `/${path}`}`
  const imageUrl = `${siteUrl}${image.startsWith('/') ? image : `/${image}`}`
  const companyName = String(config.public.companyName)

  useHead({
    title: title.includes(companyName) ? title : `${title} | ${companyName}`,
    meta: [
      { name: 'description', content: description },
      { name: 'robots', content: 'index, follow, max-image-preview:large' },
      { property: 'og:type', content: type },
      { property: 'og:site_name', content: companyName },
      { property: 'og:locale', content: 'en_US' },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:url', content: url },
      { property: 'og:image', content: imageUrl },
      { property: 'og:image:alt', content: title },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
      { name: 'twitter:image', content: imageUrl }
    ],
    link: [{ rel: 'canonical', href: url }],
    script: import.meta.server && schema
      ? [
          {
            type: 'application/ld+json',
            textContent: JSON.stringify(schema)
          }
        ]
      : []
  })
}
