import { getCategoryBySlug } from './categories'

export interface Product {
  id: string
  name: string
  slug: string
  categorySlug: string
  shortDescription: string
  overview: string
  image: string
  images: string[]
  form: string
  packSize: string
  composition: string
  manufacturer: string
  availability: string
  registrationStatus: string
  seoTitle: string
  seoDescription: string
}

const approvedImagePlaceholder = '/images/placeholders/product-placeholder.svg'
const approvedDetailsNote = 'Final product details and photography will be updated after receiving approved content from the client.'
const manufacturerNote = 'To be confirmed from approved product documents'

const medicineImages = {
  'rejuliv-140': ['/medicine/rejuliv-140.jpg', '/medicine/rejuliv-140-2.jpg', '/medicine/rejuliv-140-3.jpg'],
  'hisberry-d': ['/medicine/hisberry-d.jpg', '/medicine/hisberry-d-2.jpg', '/medicine/hisberry-d-3.jpg'],
  veratrol: ['/medicine/veratrol.jpg', '/medicine/veratrol-2.jpg', '/medicine/veratrol-3.jpg'],
  'super-mv': ['/medicine/super-mv.jpg', '/medicine/super-mv-2.jpg'],
  'boostup-c': ['/medicine/boostup-c.jpg', '/medicine/boostup-c-2.jpg', '/medicine/boostup-c-3.jpg'],
  'max-plate': ['/medicine/mixplate.jpg', '/medicine/mixplate-2.jpg'],
  digiflora: ['/medicine/digiflora.jpg', '/medicine/digiflora-2.jpg'],
  'rg-grow': ['/medicine/rg-glow.jpg', '/medicine/rg-glow-2.jpg'],
  pregnafert: ['/medicine/pregnafert.jpg', '/medicine/pregnafert-2.jpg'],
  spermogain: ['/medicine/spermogain.jpg', '/medicine/spermogain-2.jpg', '/medicine/spermogain-3.jpg'],
  'emfoli-dha': [approvedImagePlaceholder]
} as const

export const products: Product[] = [
  {
    id: 'rejuliv-140',
    name: 'REJULIV-140',
    slug: 'rejuliv-140',
    categorySlug: 'medicine',
    shortDescription: 'Tablet product from AJ Trade Link portfolio.',
    overview: approvedDetailsNote,
    image: medicineImages['rejuliv-140'][0],
    images: [...medicineImages['rejuliv-140']],
    form: 'Tablet',
    packSize: 'To be updated',
    composition: 'Silymarin 140 mg + L-Ornithine 250 mg. Additional composition details to be confirmed from approved artwork.',
    manufacturer: manufacturerNote,
    availability: 'Subject to confirmation',
    registrationStatus: 'To be updated if applicable',
    seoTitle: 'REJULIV-140 Tablet | AJ Trade Link',
    seoDescription: 'REJULIV-140 tablet product information from AJ Trade Link for professional enquiries.'
  },
  {
    id: 'hisberry-d',
    name: 'HISBERRY-D',
    slug: 'hisberry-d',
    categorySlug: 'gynaecology',
    shortDescription: 'Cranberry extract, D-Mannose, and Hibiscus tablet for professional product enquiries.',
    overview: approvedDetailsNote,
    image: medicineImages['hisberry-d'][0],
    images: [...medicineImages['hisberry-d']],
    form: 'Tablet',
    packSize: 'To be updated',
    composition: 'Cranberry extract 425 mg, D-Mannose 600 mg, and Hibiscus 100 mg.',
    manufacturer: manufacturerNote,
    availability: 'Subject to confirmation',
    registrationStatus: 'To be updated if applicable',
    seoTitle: 'HISBERRY-D Tablet | AJ Trade Link',
    seoDescription: 'HISBERRY-D tablet product information from AJ Trade Link for professional enquiries.'
  },
  {
    id: 'veratrol',
    name: 'VERATROL',
    slug: 'veratrol',
    categorySlug: 'cardiology',
    shortDescription: 'Softgel capsule product from AJ Trade Link portfolio.',
    overview: approvedDetailsNote,
    image: medicineImages.veratrol[0],
    images: [...medicineImages.veratrol],
    form: 'Softgel Capsule',
    packSize: 'To be updated',
    composition:
      'Alpha Lipoic Acid 50 mg, Resveratrol 30% 5 mg, Grape Seed Extract 50 mg, Omega 3 Fatty Acids 300 mg, equivalent DHA 60 mg and EPA 90 mg, Zinc Sulphate Mono 12 mg, Chromium Picolinate 200 mcg, Sodium Selenate 70 mcg.',
    manufacturer: manufacturerNote,
    availability: 'Subject to confirmation',
    registrationStatus: 'To be updated if applicable',
    seoTitle: 'VERATROL Softgel Capsule | AJ Trade Link',
    seoDescription: 'VERATROL softgel capsule product information from AJ Trade Link for professional enquiries.'
  },
  {
    id: 'super-mv',
    name: 'SUPER MV',
    slug: 'super-mv',
    categorySlug: 'medicine',
    shortDescription: 'Multivitamin and multimineral tablet product from AJ Trade Link portfolio.',
    overview: approvedDetailsNote,
    image: medicineImages['super-mv'][0],
    images: [...medicineImages['super-mv']],
    form: 'Tablet',
    packSize: 'To be updated',
    composition:
      'Lycopene 5000 mcg, Vitamin A 5000 I.U., Vitamin D3 400 I.U., Vitamin B1 6 mg, Vitamin B2 5 mg, Vitamin B6 2 mg, Vitamin C 75 mg, Vitamin E 20 I.U., Calcium Carbonate 187.3 mg, Methylcobalamin 15 mcg, Folic Acid 1 mg, Carbonyl Iron 10 mg, and multimineral tablets.',
    manufacturer: manufacturerNote,
    availability: 'Subject to confirmation',
    registrationStatus: 'To be updated if applicable',
    seoTitle: 'SUPER MV Tablet | AJ Trade Link',
    seoDescription: 'SUPER MV tablet product information from AJ Trade Link for professional enquiries.'
  },
  {
    id: 'boostup-c',
    name: 'BOOSTUP-C',
    slug: 'boostup-c',
    categorySlug: 'medicine',
    shortDescription: 'Vitamin C, Vitamin D3, and Zinc tablet for professional product enquiries.',
    overview: approvedDetailsNote,
    image: medicineImages['boostup-c'][0],
    images: [...medicineImages['boostup-c']],
    form: 'Tablet',
    packSize: 'To be updated',
    composition: 'Vitamin C as Ascorbic Acid 500 mg, Vitamin D3 1000 I.U., and Zinc Sulphate 27.5 mg.',
    manufacturer: manufacturerNote,
    availability: 'Subject to confirmation',
    registrationStatus: 'To be updated if applicable',
    seoTitle: 'BOOSTUP-C Tablet | AJ Trade Link',
    seoDescription: 'BOOSTUP-C tablet product information from AJ Trade Link for professional enquiries.'
  },
  {
    id: 'max-plate',
    name: 'MAX PLATE',
    slug: 'max-plate',
    categorySlug: 'oncology',
    shortDescription: 'Carica Papaya Leaf Extract tablet from AJ Trade Link portfolio.',
    overview: approvedDetailsNote,
    image: medicineImages['max-plate'][0],
    images: [...medicineImages['max-plate']],
    form: 'Tablet',
    packSize: 'To be updated',
    composition: 'Carica Papaya Leaf Extract 1100 mg.',
    manufacturer: manufacturerNote,
    availability: 'Subject to confirmation',
    registrationStatus: 'To be updated if applicable',
    seoTitle: 'MAX PLATE Tablet | AJ Trade Link',
    seoDescription: 'MAX PLATE tablet product information from AJ Trade Link for professional enquiries.'
  },
  {
    id: 'digiflora',
    name: 'Digiflora',
    slug: 'digiflora',
    categorySlug: 'gynaecology',
    shortDescription: 'Pre and probiotic capsule product from AJ Trade Link portfolio.',
    overview: approvedDetailsNote,
    image: medicineImages.digiflora[0],
    images: [...medicineImages.digiflora],
    form: 'Pre and Probiotic Capsule',
    packSize: 'To be updated',
    composition:
      'Bifidobacterium Bifidum 0.5 billion CFU, Bifidobacterium Longum 0.5 billion CFU, Lactobacillus Acidophilus 0.5 billion CFU, Lactobacillus Rhamnosus 0.5 billion CFU, Lactobacillus Reuteri 0.5 billion CFU, Lactobacillus Casei 0.5 billion CFU, Lactobacillus Plantarum 0.5 billion CFU, Lactobacillus Fermentum 0.5 billion CFU, Streptococcus Thermophilus 0.25 billion CFU, Saccharomyces Boulardii 0.25 billion CFU, and FOS 100 mg.',
    manufacturer: manufacturerNote,
    availability: 'Subject to confirmation',
    registrationStatus: 'To be updated if applicable',
    seoTitle: 'Digiflora Pre and Probiotic Capsule | AJ Trade Link',
    seoDescription: 'Digiflora pre and probiotic capsule product information from AJ Trade Link for professional enquiries.'
  },
  {
    id: 'rg-grow',
    name: 'RG-GROW',
    slug: 'rg-grow',
    categorySlug: 'gynaecology',
    shortDescription: 'Sachet product from AJ Trade Link portfolio for professional enquiries.',
    overview: approvedDetailsNote,
    image: medicineImages['rg-grow'][0],
    images: [...medicineImages['rg-grow']],
    form: 'Sachet',
    packSize: 'To be updated',
    composition: 'L-Arginine 3 gm, DHA 20% 200 mg, Proanthocyanidin 75 mg, Vitamin B6 2 mg, and Folic Acid 200 mcg.',
    manufacturer: manufacturerNote,
    availability: 'Subject to confirmation',
    registrationStatus: 'To be updated if applicable',
    seoTitle: 'RG-GROW Sachet | AJ Trade Link',
    seoDescription: 'RG-GROW sachet product information from AJ Trade Link for professional enquiries.'
  },
  {
    id: 'pregnafert',
    name: 'Pregnafert',
    slug: 'pregnafert',
    categorySlug: 'gynaecology',
    shortDescription: 'Tablet product from AJ Trade Link portfolio for professional enquiries.',
    overview: approvedDetailsNote,
    image: medicineImages.pregnafert[0],
    images: [...medicineImages.pregnafert],
    form: 'Tablet',
    packSize: 'To be updated',
    composition:
      'N-Acetylcysteine 250 mg, Myo-Inositol 500 mg, L-Arginine 100 mg, Vitamin E 4 mg, L-Methylfolate 400 mcg, Biotin 150 mcg, Vitamin D3 400 I.U. 10 mcg, Vitamin B12 0.9 mcg, Vitamin B6 2 mg, Vitamin B1 1.1 mg, Vitamin B2 1.4 mg, Calcium Citrate 500 mg, Zinc Sulphate 7.5 mg, Magnesium Oxide 150 mg, Niacinamide 15 mg, Cupric Sulphate 1000 mcg, Manganese Sulphate 2 mg, Sodium Selenate 55 mcg, Sodium Iodide 150 mcg, and Ferrous Fumarate 17 mg.',
    manufacturer: manufacturerNote,
    availability: 'Subject to confirmation',
    registrationStatus: 'To be updated if applicable',
    seoTitle: 'Pregnafert Tablet | AJ Trade Link',
    seoDescription: 'Pregnafert tablet product information from AJ Trade Link for professional enquiries.'
  },
  {
    id: 'spermogain',
    name: 'Spermogain',
    slug: 'spermogain',
    categorySlug: 'urology',
    shortDescription: 'Capsule product from AJ Trade Link portfolio for professional enquiries.',
    overview: approvedDetailsNote,
    image: medicineImages.spermogain[0],
    images: [...medicineImages.spermogain],
    form: 'Capsule',
    packSize: 'To be updated',
    composition:
      'Co-Enzyme Q10 100 mg, L-Carnitine 500 mg, Lycopene 2.5 mg, Vitamin E 10 mg, Natural Wheat Germ Oil, Vitamin D3 400 I.U. 10 mcg, Zinc Sulphate 7 mg, Folic Acid 267 mcg, L-Arginine 10 mg, Astaxanthin 8 mg, Sodium Selenate 60 mcg, Vitamin B12 1 mcg, and Vitamin B6 2 mg.',
    manufacturer: manufacturerNote,
    availability: 'Subject to confirmation',
    registrationStatus: 'To be updated if applicable',
    seoTitle: 'Spermogain Capsule | AJ Trade Link',
    seoDescription: 'Spermogain capsule product information from AJ Trade Link for professional enquiries.'
  },
  // {
  //   id: 'emfoli-dha',
  //   name: 'Emfoli-DHA',
  //   slug: 'emfoli-dha',
  //   categorySlug: 'gynaecology',
  //   shortDescription: 'Softgel capsule product from AJ Trade Link portfolio for professional enquiries.',
  //   overview: approvedDetailsNote,
  //   image: medicineImages['emfoli-dha'][0],
  //   images: [...medicineImages['emfoli-dha']],
  //   form: 'Softgel Capsule',
  //   packSize: '',
  //   composition:
  //     'L-Methylfolate 800 mcg, Cyanocobalamin 15 mcg, Pyridoxal-5 Phosphate 0.5 mg, and Docosahexaenoic Acid 200 mg.',
  //   manufacturer: '',
  //   availability: '',
  //   registrationStatus: '',
  //   seoTitle: 'Emfoli-DHA Softgel Capsule | AJ Trade Link',
  //   seoDescription: 'Emfoli-DHA softgel capsule product information from AJ Trade Link for professional enquiries.'
  // }
]

export const getProductBySlug = (slug: string) => products.find((product) => product.slug === slug)

export const getProductsByCategory = (categorySlug: string) =>
  getCategoryBySlug(categorySlug)?.productSlugs
    .map((productSlug) => getProductBySlug(productSlug))
    .filter((product): product is Product => Boolean(product)) || products.filter((product) => product.categorySlug === categorySlug)
