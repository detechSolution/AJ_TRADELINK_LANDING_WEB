<script setup lang="ts">
import { categories } from "~/data/categories";
import { getProductsByCategory } from "~/data/products";

const config = useRuntimeConfig();
const portfolioSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Product Portfolio",
  url: `${String(config.public.siteUrl).replace(/\/$/, "")}/portfolio`,
  hasPart: categories.map((category) => ({
    "@type": "CollectionPage",
    name: category.name,
    url: `${String(config.public.siteUrl).replace(/\/$/, "")}/portfolio/${
      category.slug
    }`,
  })),
};
</script>

<template>
  <SEOHead
    title="Product Portfolio | AJ Trade Link"
    description="Browse AJ Trade Link Nutraceutical, Cosmeceutical, and Wellness product categories for professional enquiries."
    path="/portfolio"
    image="/medicine/rejuliv-140.jpg"
    :schema="portfolioSchema"
  />

  <section class="page-pattern-banner">
    <div class="container">
      <h1>PRODUCT PORTFOLIO</h1>
    </div>
  </section>

  <section style="padding-bottom: 40px">
    <section class="section">
      <div class="portfolio-description-panel container">
        <div class="portfolio-description-copy">
          <h2 class="">Healthcare solutions represented with clarity and care.</h2>
          <p>
            <b>AJ Trade Link</b> is a dynamic domestic marketing company
            committed to delivering quality, affordable, and evidence-based
            healthcare solutions across Nepal.
          </p>
          <p>
            The company specializes in marketing a diverse portfolio of
            nutraceuticals, wellness, and healthcare products sourced through
            reputed Indian collaborations as well as selected domestic
            manufacturing partners. Our products are supported by clinical
            research, scientific data, and modern healthcare approaches to
            ensure quality, safety, and customer confidence.
          </p>
          <p>
            Our expanding portfolio covers key therapeutic segments including
            gynecology, medicine, gastroenterology, urology, cardiology,
            orthopedics, oncology, and wellness care. <b>AJ Trade Link</b> is also
            planning to expand into cosmeceutical and surgical product divisions
            in the near future.
          </p>
        </div>
      </div>
    </section>
    <div class="container">
      <div class="portfolio-segment-grid">
        <NuxtLink
          v-for="category in categories"
          :key="category.id"
          :to="`/portfolio/${category.slug}`"
          class="portfolio-segment-card"
        >
          <div class="portfolio-segment-head">
            <span
              >{{ getProductsByCategory(category.slug).length }} products</span
            >
            <h3>{{ category.name }}</h3>
          </div>
          <p>{{ category.description }}</p>
          <span class="text-link">View Products</span>
        </NuxtLink>
      </div>
    </div>
  </section>

  <!-- <CTASection
    title="Need product information?"
    primary-label="Send Enquiry"
    primary-to="/contact"
  /> -->
</template>
