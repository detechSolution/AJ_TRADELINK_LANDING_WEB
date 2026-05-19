<script setup lang="ts">
import { getCategoryBySlug } from "~/data/categories";
import { getProductsByCategory } from "~/data/products";

const route = useRoute();
const config = useRuntimeConfig();
const categorySlug = String(route.params.category || "");
const category = getCategoryBySlug(categorySlug);

if (!category) {
  throw createError({ statusCode: 404, statusMessage: "Category not found" });
}

const categoryProducts = getProductsByCategory(category.slug);
const categorySchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: category.name,
  description: category.description,
  url: `${String(config.public.siteUrl).replace(/\/$/, "")}/portfolio/${
    category.slug
  }`,
  mainEntity: {
    "@type": "ItemList",
    itemListElement: categoryProducts.map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `${String(config.public.siteUrl).replace(/\/$/, "")}/products/${
        product.slug
      }`,
      name: product.name,
    })),
  },
};

const whatsappHref = computed(() => {
  const text = encodeURIComponent(
    `Hello AJ Trade Link, I would like to enquire about ${category.name}.`
  );
  return `https://wa.me/${config.public.whatsappNumber}?text=${text}`;
});

const breadcrumbItems = [
  { label: "Home", to: "/" },
  { label: "Portfolio", to: "/portfolio" },
  { label: category.name },
];
</script>

<template>
  <SEOHead
    :title="category.seoTitle"
    :description="category.seoDescription"
    :path="`/portfolio/${category.slug}`"
    :image="categoryProducts[0]?.image || category.image"
    :schema="categorySchema"
  />

  <HeroSection
    :title="category.name"
    :subtitle="category.description"
    centered
  />

  <section class="section section-tight">
    <div class="container">
      <Breadcrumb :items="breadcrumbItems" />
    </div>
  </section>

  <section class="section">
    <div class="container">
      <SectionTitle
        title="Products"
        description="Browse products in this category for professional information and enquiries."
        align="center"
      />
      <div class="card-grid products-grid">
        <ProductCard
          v-for="product in categoryProducts"
          :key="product.id"
          :product="product"
          :category-name="category.name"
        />
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container content-narrow">
      <SectionTitle :title="`${category.name} Information`" />
      <p>
        This category includes healthcare products presented for professional
        business communication, product enquiries, and distribution discussions.
      </p>
    </div>
  </section>

  <CTASection
    title="Interested in products from this category?"
    primary-label="Contact Us"
    primary-to="/contact"
    secondary-label="WhatsApp Enquiry"
    :secondary-href="whatsappHref"
  />
</template>
