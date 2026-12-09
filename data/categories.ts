export interface Category {
  id: string
  name: string
  slug: string
  description: string
  image: string
  productSlugs: string[]
  seoTitle: string
  seoDescription: string
}

export const categories: Category[] = [
  {
    id: 'gynaecology',
    name: 'Gynaecology',
    slug: 'gynaecology',
    description: 'Products presented for the gynae segment and professional healthcare inquiries.',
    image: '/images/placeholders/category-prescription.svg',
    productSlugs: ['spermogain', 'pregnafert', 'rg-grow', 'emfoli-dha', 'digiflora', 'boostup-c', 'hisberry-d'],
    seoTitle: 'Gynaecology Products | AJ Trade Link',
    seoDescription: 'Explore AJ Trade Link gynaecology product portfolio for professional healthcare inquiries in Nepal.'
  },
  {
    id: 'medicine',
    name: 'Medicine',
    slug: 'medicine',
    description: 'Healthcare and wellness products for medicine segment inquiries.',
    image: '/images/placeholders/category-wellness.svg',
    productSlugs: ['super-mv', 'rejuliv-140', 'digiflora', 'boostup-c', 'veratrol', 'hisberry-d', 'max-plate', 'mq10-plus', 'd-surge-2k'],
    seoTitle: 'Medicine Products | AJ Trade Link',
    seoDescription: 'Browse AJ Trade Link medicine segment product information for professional inquiries.'
  },
  {
    id: 'gastroenterology',
    name: 'Gastroenterology',
    slug: 'gastroenterology',
    description: 'Product portfolio for gastroenterology segment inquiries.',
    image: '/images/placeholders/category-prescription.svg',
    productSlugs: ['rejuliv-140', 'digiflora', 'super-mv'],
    seoTitle: 'Gastroenterology Products | AJ Trade Link',
    seoDescription: 'Explore AJ Trade Link gastroenterology product portfolio.'
  },
  {
    id: 'endocrinologist-diabetologist',
    name: 'Endocrinologist / Diabetologist',
    slug: 'endocrinologist-diabetologist',
    description: 'Products presented for endocrinology and diabetology segment inquiries.',
    image: '/images/placeholders/category-wellness.svg',
    productSlugs: ['veratrol', 'pregnafert', 'hisberry-d', 'digiflora'],
    seoTitle: 'Endocrinology and Diabetology Products | AJ Trade Link',
    seoDescription: 'Browse AJ Trade Link endocrinology and diabetology product portfolio.'
  },
  {
    id: 'urology',
    name: 'Urology',
    slug: 'urology',
    description: 'Products presented for urology segment inquiries.',
    image: '/images/placeholders/category-prescription.svg',
    productSlugs: ['spermogain', 'boostup-c', 'hisberry-d'],
    seoTitle: 'Urology Products | AJ Trade Link',
    seoDescription: 'Explore AJ Trade Link urology product portfolio.'
  },
  {
    id: 'nephrology',
    name: 'Nephrology',
    slug: 'nephrology',
    description: 'Products presented for nephrology segment inquiries.',
    image: '/images/placeholders/category-wellness.svg',
    productSlugs: ['hisberry-d', 'digiflora'],
    seoTitle: 'Nephrology Products | AJ Trade Link',
    seoDescription: 'Browse AJ Trade Link nephrology product portfolio.'
  },
  {
    id: 'oncology',
    name: 'Oncology',
    slug: 'oncology',
    description: 'Products presented for oncology segment inquiries.',
    image: '/images/placeholders/category-prescription.svg',
    productSlugs: ['max-plate', 'super-mv', 'boostup-c', 'hisberry-d', 'digiflora'],
    seoTitle: 'Oncology Products | AJ Trade Link',
    seoDescription: 'Explore AJ Trade Link oncology product portfolio.'
  },
  {
    id: 'cardiology',
    name: 'Cardiology',
    slug: 'cardiology',
    description: 'Products presented for cardiology segment inquiries.',
    image: '/images/placeholders/category-wellness.svg',
    productSlugs: ['veratrol', 'super-mv', 'rejuliv-140', 'digiflora', 'mq10-plus'],
    seoTitle: 'Cardiology Products | AJ Trade Link',
    seoDescription: 'Browse AJ Trade Link cardiology product portfolio.'
  },
  {
    id: 'orthopedic',
    name: 'Orthopedic',
    slug: 'orthopedic',
    description: 'Products presented for orthopedic segment inquiries.',
    image: '/images/placeholders/category-prescription.svg',
    productSlugs: ['boostup-c', 'd-surge-2k', 'mq10-plus'],
    seoTitle: 'Orthopedic Products | AJ Trade Link',
    seoDescription: 'Explore AJ Trade Link orthopedic product portfolio.'
  }
]

export const getCategoryBySlug = (slug: string) => categories.find((category) => category.slug === slug)
