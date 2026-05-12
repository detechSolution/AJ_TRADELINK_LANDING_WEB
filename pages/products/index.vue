<script setup lang="ts">
import { categories } from '~/data/categories'
import { products } from '~/data/products'

const categoryName = (slug: string) => categories.find((category) => category.slug === slug)?.name || 'Product Portfolio'
</script>

<template>
  <SEOHead
    title="Our Products | AJ Trade Link"
    description="Browse AJ Trade Link product portfolio for professional pharmaceutical and healthcare product enquiries."
    path="/products"
  />

  <HeroSection
    title="Our Products"
    subtitle="Browse AJ Trade Link products for professional information, product enquiries, and business communication."
    centered
  />

  <section class="section">
    <div class="container">
      <SectionTitle
        title="Product Portfolio"
        description="Product images are placeholders until client-approved photography and final product artwork are provided."
        align="center"
      />
      <div class="card-grid products-grid">
        <ProductCard
          v-for="product in products"
          :key="product.id"
          :product="product"
          :category-name="categoryName(product.categorySlug)"
        />
      </div>
    </div>
  </section>


  <CTASection title="Need product information?" primary-label="Send Enquiry" primary-to="/contact" />
</template>
