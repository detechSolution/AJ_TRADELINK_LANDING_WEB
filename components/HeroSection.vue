<script setup lang="ts">
import { products } from '~/data/products'
import { Autoplay, Navigation, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/vue'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

const props = withDefaults(
  defineProps<{
    eyebrow?: string
    title: string
    subtitle: string
    primaryLabel?: string
    primaryTo?: string
    secondaryLabel?: string
    secondaryTo?: string
    image?: string
    imageAlt?: string
    centered?: boolean
    carousel?: boolean
  }>(),
  {
    eyebrow: '',
    primaryLabel: '',
    primaryTo: '',
    secondaryLabel: '',
    secondaryTo: '',
    image: '/images/placeholders/hero-healthcare.svg',
    imageAlt: 'Clean healthcare themed placeholder illustration',
    centered: false,
    carousel: false
  }
)

const heroProducts = products.slice(0, 5)
const swiperModules = [Autoplay, Navigation, Pagination]
</script>

<template>
  <section v-if="carousel" class="hero hero-full-carousel" aria-label="Featured product carousel">
    <Swiper
      class="hero-swiper"
      :modules="swiperModules"
      :slides-per-view="1"
      :loop="heroProducts.length > 1"
      :speed="1200"
      :grab-cursor="true"
      :pagination="{ clickable: true }"
      :navigation="true"
      :autoplay="{ delay: 12000, disableOnInteraction: false, pauseOnMouseEnter: true }"
    >
      <SwiperSlide v-for="product in heroProducts" :key="product.id" class="hero-full-slide">
        <img
          class="hero-full-placeholder"
          src="https://placehold.co/1600x620"
          :alt="product.name"
          width="1600"
          height="620"
          draggable="false"
        >
      </SwiperSlide>
    </Swiper>
  </section>

  <section v-else class="hero" :class="{ 'hero-centered': centered }">
    <div class="container hero-grid">
      <div class="hero-copy">
        <p v-if="eyebrow" class="eyebrow">{{ eyebrow }}</p>
        <h1>{{ title }}</h1>
        <p>{{ subtitle }}</p>
        <div v-if="primaryLabel || secondaryLabel" class="hero-actions">
          <NuxtLink v-if="primaryLabel && primaryTo" :to="primaryTo" class="button">{{ primaryLabel }}</NuxtLink>
          <NuxtLink v-if="secondaryLabel && secondaryTo" :to="secondaryTo" class="button button-secondary">
            {{ secondaryLabel }}
          </NuxtLink>
        </div>
      </div>

      <div v-if="!centered" class="hero-visual" aria-label="Visual placeholder">
        <NuxtImg :src="image" :alt="imageAlt" loading="eager" width="560" height="420" densities="x1" />
      </div>
    </div>
  </section>
</template>
