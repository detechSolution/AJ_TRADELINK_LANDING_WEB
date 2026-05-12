<script setup lang="ts">
import { categories } from '~/data/categories'
import { products } from '~/data/products'

const config = useRuntimeConfig()
const featuredProducts = products.slice(0, 6)

const whatsappHref = computed(() => {
  const text = encodeURIComponent('Hello AJ Trade Link, I would like to enquire about your products.')
  return `https://wa.me/${config.public.whatsappNumber}?text=${text}`
})

const categoryName = (slug: string) => categories.find((category) => category.slug === slug)?.name || 'Product Portfolio'

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'AJ Trade Link',
  url: config.public.siteUrl,
  email: config.public.contactEmail,
  telephone: config.public.contactPhone,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Kathmandu',
    addressCountry: 'NP'
  },
  sameAs: [whatsappHref.value]
}
</script>

<template>
  <SEOHead
    title="AJ Trade Link | Pharmaceutical Import and Distribution in Nepal"
    description="AJ Trade Link connects trusted healthcare manufacturers with the Nepalese pharmaceutical market through import, distribution, and product representation services."
    path="/"
    :schema="organizationSchema"
  />

  <HeroSection
    title="Pharmaceutical Import and Distribution for Healthcare Partners"
    subtitle="AJ Trade Link works with trusted healthcare manufacturers and business partners to support product representation, import coordination, and distribution in Nepal."
    primary-label="Explore Portfolio"
    primary-to="/portfolio"
    secondary-label="Contact Us"
    secondary-to="/contact"
  />

  <section class="section section-soft">
    <div class="container highlight-grid">
      <article class="highlight-card">
        <span class="icon-pill" aria-hidden="true">Rx</span>
        <h2>Pharmaceutical Import</h2>
        <p>Support for bringing approved healthcare products into the market through reliable sourcing.</p>
      </article>
      <article class="highlight-card">
        <span class="icon-pill" aria-hidden="true">DC</span>
        <h2>Healthcare Distribution</h2>
        <p>Professional distribution coordination for healthcare and pharmaceutical products.</p>
      </article>
      <article class="highlight-card">
        <span class="icon-pill" aria-hidden="true">PF</span>
        <h2>Product Portfolio</h2>
        <p>Clear product presentation for business, professional, and partner enquiries.</p>
      </article>
      <article class="highlight-card">
        <span class="icon-pill" aria-hidden="true">PS</span>
        <h2>Reliable Partner Support</h2>
        <p>Responsive communication for manufacturers, suppliers, and distribution partners.</p>
      </article>
    </div>
  </section>

  <section class="section section-soft">
    <div class="container">
      <SectionTitle
        title="Our Portfolio"
        description="Explore our product categories and healthcare solutions."
        align="center"
      />
      <div class="card-grid category-feature-grid">
        <CategoryCard v-for="category in categories" :key="category.id" :category="category" />
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <SectionTitle
        title="Selected Product Information"
        description="Final product details and images will be updated after receiving client-approved assets."
        align="center"
      />
      <div class="card-grid products-grid">
        <ProductCard
          v-for="product in featuredProducts"
          :key="product.id"
          :product="product"
          :category-name="categoryName(product.categorySlug)"
        />
      </div>
    </div>
  </section>

  <section class="section section-soft">
    <div class="container split-section">
      <SectionTitle
        title="Why Choose AJ Trade Link"
        description="Our work is guided by responsible communication, dependable product handling, and practical healthcare market understanding."
      />
      <div class="point-list">
        <article>
          <h3>Reliable sourcing</h3>
          <p>We focus on responsible supplier communication and product availability.</p>
        </article>
        <article>
          <h3>Professional product handling</h3>
          <p>Products are represented with careful attention to documentation and clarity.</p>
        </article>
        <article>
          <h3>Healthcare market understanding</h3>
          <p>Our portfolio approach is built for healthcare business requirements.</p>
        </article>
        <article>
          <h3>Responsive communication</h3>
          <p>Partners and customers can reach us through direct enquiry and WhatsApp channels.</p>
        </article>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <SectionTitle
        title="Our Partners"
        description="We work with trusted healthcare brands and manufacturers to support product availability and market growth."
        align="center"
      />
      <PartnerLogoGrid />
    </div>
  </section>

  <CTASection
    title="Looking for pharmaceutical distribution or product information?"
    text="Contact AJ Trade Link for product enquiries, partnership opportunities, and business communication."
    primary-label="Contact Us"
    primary-to="/contact"
    secondary-label="WhatsApp Us"
    :secondary-href="whatsappHref"
  />
</template>
