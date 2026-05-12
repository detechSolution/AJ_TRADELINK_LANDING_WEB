interface SeoInput {
  title: string
  description: string
  path?: string
  image?: string
  schema?: Record<string, unknown> | Record<string, unknown>[]
}

export const useAjSeo = ({ title, description, path = '/', image = '/images/placeholders/og-placeholder.svg', schema }: SeoInput) => {
  const config = useRuntimeConfig()
  const siteUrl = String(config.public.siteUrl).replace(/\/$/, '')
  const url = `${siteUrl}${path.startsWith('/') ? path : `/${path}`}`
  const imageUrl = `${siteUrl}${image.startsWith('/') ? image : `/${image}`}`

  useHead({
    title,
    meta: [
      { name: 'description', content: description },
      { property: 'og:type', content: 'website' },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:url', content: url },
      { property: 'og:image', content: imageUrl },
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
