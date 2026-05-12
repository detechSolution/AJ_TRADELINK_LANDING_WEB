<script setup lang="ts">
import { categories } from '~/data/categories'
import { getProductsByCategory } from '~/data/products'
</script>

<template>
  <SEOHead
    title="Product Portfolio | AJ Trade Link"
    description="Browse AJ Trade Link product categories and explore detailed product information for professional enquiries."
    path="/portfolio"
  />

  <HeroSection
    title="Product Portfolio"
    subtitle="Browse AJ Trade Link product categories and explore detailed product information."
    centered
  />

  <section class="section">
    <div class="container">
      <SectionTitle
        title="Product Categories"
        description="Explore our growing portfolio of pharmaceutical, nutraceutical, personal healthcare, and wellness products."
        align="center"
      />
      <div class="card-grid category-feature-grid">
        <CategoryCard
          v-for="category in categories"
          :key="category.id"
          :category="category"
          :product-count="getProductsByCategory(category.slug).length"
        />
      </div>
    </div>
  </section>

  <CTASection title="Need product information?" primary-label="Send Enquiry" primary-to="/contact" />
</template>
