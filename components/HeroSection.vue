<script setup lang="ts">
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

const heroImages = [
  { src: '/banner-img/banner-1.jpeg', alt: 'AJ Trade Link healthcare banner 1' },
  { src: '/banner-img/banner-4.jpg', alt: 'AJ Trade Link healthcare banner 3' },
  { src: '/banner-img/banner-3.jpg', alt: 'AJ Trade Link healthcare banner 3' },
  { src: '/banner-img/banner-2.jpeg', alt: 'AJ Trade Link healthcare banner 2' },
]
const swiperModules = [Autoplay, Navigation, Pagination]

useHead(() => ({
  link: props.carousel ? [{ rel: 'preload', as: 'image', href: heroImages[0]?.src }] : []
}))
</script>

<template>
  <section v-if="carousel" class="hero hero-full-carousel" aria-label="Featured product carousel">
    <Swiper
      class="hero-swiper"
      :modules="swiperModules"
      :slides-per-view="1"
      :loop="heroImages.length > 1"
      :speed="1200"
      :grab-cursor="true"
      :pagination="{ clickable: true }"
      :navigation="true"
      :autoplay="{ delay: 12000, disableOnInteraction: false, pauseOnMouseEnter: true }"
    >
      <SwiperSlide v-for="(imageItem, index) in heroImages" :key="imageItem.src" class="hero-full-slide">
        <img
          class="hero-full-placeholder"
          :class="`hero-full-placeholder-${index + 1}`"
          :src="imageItem.src"
          :alt="imageItem.alt"
          width="1600"
          height="620"
          :loading="index === 0 ? 'eager' : 'lazy'"
          :fetchpriority="index === 0 ? 'high' : 'auto'"
          decoding="async"
          draggable="false"
        />
      </SwiperSlide>
    </Swiper>
  </section>

  <section v-else class="page-pattern-banner" :class="{ 'hero-centered': centered }">
    <div class="container hero-grid">
      <div class="hero-copy">
        <p v-if="eyebrow" class="eyebrow">{{ eyebrow }}</p>
        <h1 >{{ title }}</h1>
        <!-- <p>{{ subtitle }}</p> -->
        <div v-if="primaryLabel || secondaryLabel" class="hero-actions">
          <NuxtLink v-if="primaryLabel && primaryTo" :to="primaryTo" class="button">{{ primaryLabel }}</NuxtLink>
          <NuxtLink v-if="secondaryLabel && secondaryTo" :to="secondaryTo" class="button button-secondary">
            {{ secondaryLabel }}
          </NuxtLink>
        </div>
      </div>

      <div v-if="!centered" class="hero-visual" aria-label="Visual placeholder">
        <NuxtImg
          :src="image"
          :alt="imageAlt"
          loading="eager"
          width="560"
          height="420"
          sizes="sm:100vw md:50vw lg:560px"
          densities="x1"
          format="webp"
        />
      </div>
    </div>
  </section>
</template>
