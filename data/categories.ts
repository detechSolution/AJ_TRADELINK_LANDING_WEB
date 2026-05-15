export interface Category {
  id: string
  name: string
  slug: string
  description: string
  image: string
  seoTitle: string
  seoDescription: string
}

export const categories: Category[] = [
  {
    id: 'general-range',
    name: 'General Range',
    slug: 'general-range',
    description: 'Nutraceutical, Cosmeceutical, and Wellness products presented for professional and business enquiries.',
    image: '/images/placeholders/category-prescription.svg',
    seoTitle: 'General Range Products | AJ Trade Link',
    seoDescription: 'Explore AJ Trade Link general range healthcare and wellness products for professional enquiries in Nepal.'
  },
  {
    id: 'gynae-range',
    name: 'Gynae Range',
    slug: 'gynae-range',
    description: 'Gynae range products represented for healthcare professionals and business communication.',
    image: '/images/placeholders/category-wellness.svg',
    seoTitle: 'Gynae Range Products | AJ Trade Link',
    seoDescription: 'Browse AJ Trade Link gynae range product information for professional enquiries.'
  }
]

export const getCategoryBySlug = (slug: string) => categories.find((category) => category.slug === slug)
