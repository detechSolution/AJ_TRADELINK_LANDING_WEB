<script setup lang="ts">
import { categories } from "~/data/categories";
import { products } from "~/data/products";

const route = useRoute();
const categoryName = (slug: string) =>
  categories.find((category) => category.slug === slug)?.name ||
  "Product Portfolio";

const normalizedForm = (form: string) => {
  const value = form.toLowerCase();

  if (value.includes("softgel")) {
    return "softgel";
  }

  if (value.includes("capsule")) {
    return "capsule";
  }

  if (value.includes("sachet")) {
    return "sachet";
  }

  return "tablet";
};

const formLabels: Record<string, string> = {
  tablet: "Tablet Products",
  capsule: "Capsule Products",
  softgel: "Softgel Capsule Products",
  sachet: "Sachet Products",
};

const selectedForm = computed(() => String(route.query.form || ""));
const visibleProducts = computed(() =>
  selectedForm.value
    ? products.filter(
        (product) => normalizedForm(product.form) === selectedForm.value
      )
    : products
);
const productsTitle = computed(
  () => formLabels[selectedForm.value] || "Product Portfolio"
);
const config = useRuntimeConfig();

const productListSchema = computed(() => ({
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: productsTitle.value,
  itemListElement: visibleProducts.value.map((product, index) => ({
    "@type": "ListItem",
    position: index + 1,
    url: `${String(config.public.siteUrl).replace(/\/$/, "")}/products/${
      product.slug
    }`,
    name: product.name,
  })),
}));
</script>

<template>
  <SEOHead
    title="Our Products | AJ Trade Link"
    description="Browse AJ Trade Link product portfolio for professional healthcare and wellness product inquiries."
    path="/products"
    image="/medicine/rejuliv-140.jpg"
    :schema="productListSchema"
  />

  <HeroSection
    title="Our Products"
    subtitle="Browse AJ Trade Link products for professional information, product inquiries, and business communication."
    centered
  />

  <section class="section">
    <div class="container">
      <SectionTitle
        :title="productsTitle"
        description="Browse products from the AJ Trade Link portfolio."
        align="center"
      />
      <div class="card-grid products-grid">
        <ProductCard
          v-for="product in visibleProducts"
          :key="product.id"
          :product="product"
          :category-name="categoryName(product.categorySlug)"
        />
      </div>
    </div>
  </section>

  <CTASection
    title="Need product information?"
    primary-label="Send inquiry"
    primary-to="/contact"
  />
</template>
