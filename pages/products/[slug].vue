<script setup lang="ts">
import { getCategoryBySlug } from "~/data/categories";
import { getProductBySlug, getProductsByCategory } from "~/data/products";
import { Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/vue";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const route = useRoute();
const config = useRuntimeConfig();
const slug = String(route.params.slug || "");
const product = getProductBySlug(slug);

if (!product) {
  throw createError({ statusCode: 404, statusMessage: "Product not found" });
}

const category = getCategoryBySlug(product.categorySlug);

if (!category) {
  throw createError({
    statusCode: 404,
    statusMessage: "Product category not found",
  });
}

const productSwiperModules = [Navigation, Pagination];
const isZooming = ref(false);
const zoomPosition = reactive({ x: 50, y: 50 });
const placeholderPatterns = [
  "subject to confirmation",
  "to be updated",
  "to be confirmed",
  "will be updated",
  "approved content from the client",
];

const hasUsableValue = (value: string) => {
  const normalizedValue = value.trim().toLowerCase();
  return (
    Boolean(normalizedValue) &&
    !placeholderPatterns.some((pattern) => normalizedValue.includes(pattern))
  );
};

const cleanDisplayValue = (value: string) =>
  value
    .split(/(?<=\.)\s+/)
    .filter((sentence) => hasUsableValue(sentence))
    .join(" ")
    .trim();

const hasAvailability = computed(() => hasUsableValue(product.availability));
const overviewText = computed(() => cleanDisplayValue(product.overview));
const hasOverview = computed(() => hasUsableValue(overviewText.value));
const compositionText = computed(() => cleanDisplayValue(product.composition));
const hasComposition = computed(() => hasUsableValue(compositionText.value));
const productDetailSections = computed(() =>
  [
    { title: "Composition", text: compositionText.value, items: undefined },
    { title: "Indications", items: product.indications },
    { title: "Common Side Effects", items: product.sideEffects },
    { title: "Precautions", items: product.precautions },
    { title: "How It Works", text: product.howItWorks, items: undefined },
    { title: "Dosage & Administration", text: product.dosage, items: undefined },
    {
      title: "Disclaimer",
      text:
        "Product information is provided for business and professional inquiry purposes only. Please refer to approved product labels and professional guidance before use.",
      items: undefined,
    },
  ].filter((section) => section.text || section.items?.length)
);
const hasExtendedProductDetails = computed(
  () =>
    hasOverview.value ||
    Boolean(product.benefits?.length) ||
    productDetailSections.value.length > 0 ||
    Boolean(product.howItWorks) ||
    Boolean(product.dosage)
);

const zoomStyle = computed(() => ({
  "--zoom-x": `${zoomPosition.x}%`,
  "--zoom-y": `${zoomPosition.y}%`,
}));

const updateZoomPosition = (event: MouseEvent) => {
  const bounds = (event.currentTarget as HTMLElement).getBoundingClientRect();
  zoomPosition.x = ((event.clientX - bounds.left) / bounds.width) * 100;
  zoomPosition.y = ((event.clientY - bounds.top) / bounds.height) * 100;
  isZooming.value = true;
};

const stopZooming = () => {
  isZooming.value = false;
};

const whatsappHref = computed(() => {
  const text = encodeURIComponent(
    `Hello AJ Trade Link, I would like to inquire about ${product.name}.`
  );
  return `https://wa.me/${config.public.whatsappNumber}?text=${text}`;
});

const breadcrumbItems = [
  { label: "Home", to: "/" },
  { label: "Portfolio", to: "/portfolio" },
  { label: category.name, to: `/portfolio/${category.slug}` },
  { label: product.name },
];

const productSchema = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: product.name,
  description: product.shortDescription,
  category: category.name,
  image: product.images.map(
    (imageItem) =>
      `${String(config.public.siteUrl).replace(/\/$/, "")}${imageItem}`
  ),
  brand: {
    "@type": "Brand",
    name: product.manufacturer.startsWith("To be")
      ? "AJ Trade Link Portfolio"
      : product.manufacturer,
  },
};
</script>

<template>
  <SEOHead
    :title="product.seoTitle"
    :description="product.seoDescription"
    :path="`/products/${product.slug}`"
    :image="product.image"
    type="product"
    :schema="productSchema"
  />

  <section class="section product-detail-hero">
    <div class="container">
      <Breadcrumb :items="breadcrumbItems" />
      <div class="product-detail-grid">
        <div class="product-detail-gallery">
          <Swiper
            v-if="product.images.length > 1"
            class="product-detail-swiper"
            :modules="productSwiperModules"
            :slides-per-view="1"
            :loop="product.images.length > 1"
            :navigation="true"
            :pagination="{ clickable: true }"
          >
            <SwiperSlide
              v-for="(imageItem, index) in product.images"
              :key="imageItem"
              class="product-detail-slide"
            >
              <div
                class="product-zoom-frame"
                :class="{ 'is-zooming': isZooming }"
                :style="zoomStyle"
                @mousemove="updateZoomPosition"
                @mouseleave="stopZooming"
              >
                <NuxtImg
                  :src="imageItem"
                  :alt="`${product.name} product image`"
                  :loading="index === 0 ? 'eager' : 'lazy'"
                  width="680"
                  height="520"
                  sizes="sm:100vw md:50vw lg:520px"
                  format="webp"
                  :preload="index === 0"
                  :fetchpriority="index === 0 ? 'high' : 'auto'"
                />
              </div>
            </SwiperSlide>
          </Swiper>
          <div
            v-else
            class="product-zoom-frame"
            :class="{ 'is-zooming': isZooming }"
            :style="zoomStyle"
            @mousemove="updateZoomPosition"
            @mouseleave="stopZooming"
          >
            <NuxtImg
              :src="product.image"
              :alt="`${product.name} product image`"
              loading="eager"
              width="680"
              height="520"
              sizes="sm:100vw md:50vw lg:520px"
              format="webp"
              preload
              fetchpriority="high"
            />
          </div>
        </div>
        <div class="product-detail-copy">
          <h1>{{ product.name }}</h1>
          <div
            v-if="hasAvailability"
            class="product-availability"
            aria-label="Product availability"
          >
            <span>Availability</span>
            <strong>{{ product.availability }}</strong>
          </div>

          <div class="product-detail-sections">
            <section class="product-detail-row">
              <h2>Product Information</h2>
              <ProductDetailInfo
                :product="product"
                :category-name="category.name"
              />
            </section>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section v-if="hasExtendedProductDetails" class="section product-education-section">
    <div class="container">
      <div class="product-education-header">
        <span>Product Details</span>
        <h2>{{ product.name }} professional information</h2>
      </div>

      <div v-if="hasOverview || product.benefits?.length" class="product-intro-panel">
        <article v-if="hasOverview" class="product-intro-copy">
          <h3>Overview</h3>
          <p>{{ overviewText }}</p>
        </article>

        <article v-if="product.benefits?.length" class="product-intro-copy">
          <h3>Key Benefits</h3>
          <ul class="product-detail-list">
            <li v-for="benefit in product.benefits" :key="benefit">
              {{ benefit }}
            </li>
          </ul>
        </article>
      </div>

      <div v-if="productDetailSections.length" class="product-faq-list">
        <details
          v-for="section in productDetailSections"
          :key="section.title"
          class="product-faq-item"
        >
          <summary>{{ section.title }}</summary>
          <div class="product-faq-content">
            <p v-if="section.text">{{ section.text }}</p>
            <ul v-if="section.items?.length" class="product-detail-list">
              <li v-for="item in section.items" :key="item">{{ item }}</li>
            </ul>
          </div>
        </details>
      </div>
    </div>
  </section>
</template>
