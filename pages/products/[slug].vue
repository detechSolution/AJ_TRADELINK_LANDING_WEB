<script setup lang="ts">
import { getCategoryBySlug } from '~/data/categories'
import { getProductBySlug, getProductsByCategory } from '~/data/products'

const route = useRoute()
const config = useRuntimeConfig()
const slug = String(route.params.slug || '')
const product = getProductBySlug(slug)

if (!product) {
  throw createError({ statusCode: 404, statusMessage: 'Product not found' })
}

const category = getCategoryBySlug(product.categorySlug)

if (!category) {
  throw createError({ statusCode: 404, statusMessage: 'Product category not found' })
}

const relatedProducts = getProductsByCategory(category.slug).filter((item) => item.id !== product.id).slice(0, 3)

const whatsappHref = computed(() => {
  const text = encodeURIComponent(`Hello AJ Trade Link, I would like to enquire about ${product.name}.`)
  return `https://wa.me/${config.public.whatsappNumber}?text=${text}`
})

const breadcrumbItems = [
  { label: 'Home', to: '/' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: category.name, to: `/portfolio/${category.slug}` },
  { label: product.name }
]

const productSchema = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: product.name,
  description: product.shortDescription,
  category: category.name,
  image: `${String(config.public.siteUrl).replace(/\/$/, '')}${product.image}`,
  brand: {
    '@type': 'Brand',
    name: product.manufacturer.startsWith('To be') ? 'AJ Trade Link Portfolio' : product.manufacturer
  }
}
</script>

<template>
  <SEOHead
    :title="product.seoTitle"
    :description="product.seoDescription"
    :path="`/products/${product.slug}`"
    :image="product.image"
    :schema="productSchema"
  />

  <section class="section product-detail-hero">
    <div class="container">
      <Breadcrumb :items="breadcrumbItems" />
      <div class="product-detail-grid">
        <div class="product-detail-image">
          <NuxtImg
            :src="product.image"
            :alt="`${product.name} approved image placeholder`"
            loading="lazy"
            width="680"
            height="520"
          />
        </div>
        <div class="product-detail-copy">
          <p class="eyebrow">{{ category.name }}</p>
          <h1>{{ product.name }}</h1>
          <p>{{ product.shortDescription }}</p>
          <div class="hero-actions">
            <NuxtLink to="/contact" class="button">Send Enquiry</NuxtLink>
            <a :href="whatsappHref" target="_blank" rel="noopener" class="button button-secondary">Chat on WhatsApp</a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="section section-soft">
    <div class="container product-info-layout">
      <article class="content-card">
        <h2>Overview</h2>
        <p>{{ product.overview }}</p>
      </article>
      <article class="content-card">
        <h2>Key Information</h2>
        <ProductDetailInfo :product="product" :category-name="category.name" />
      </article>
      <article class="content-card">
        <h2>Usage or Indication</h2>
        <p>Information will be updated after receiving approved product details.</p>
      </article>
      <article class="content-card">
        <h2>Storage Information</h2>
        <p>Store as directed on the product label or according to manufacturer guidance.</p>
      </article>
      <article class="content-card">
        <h2>Disclaimer</h2>
        <p>
          Product information is provided for business and professional enquiry purposes only. Please refer to approved
          product documents, labels, and professional guidance before use.
        </p>
      </article>
    </div>
  </section>

  <section v-if="relatedProducts.length" class="section">
    <div class="container">
      <SectionTitle title="Related Products" description="Explore other products from the same category." align="center" />
      <div class="card-grid products-grid">
        <ProductCard
          v-for="relatedProduct in relatedProducts"
          :key="relatedProduct.id"
          :product="relatedProduct"
          :category-name="category.name"
        />
      </div>
    </div>
  </section>

  <CTASection
    title="Interested in this product?"
    primary-label="Send Product Enquiry"
    primary-to="/contact"
    secondary-label="Chat on WhatsApp"
    :secondary-href="whatsappHref"
  />
</template>
