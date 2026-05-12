<script setup lang="ts">
withDefaults(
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
  }>(),
  {
    eyebrow: '',
    primaryLabel: '',
    primaryTo: '',
    secondaryLabel: '',
    secondaryTo: '',
    image: '/images/placeholders/hero-healthcare.svg',
    imageAlt: 'Clean healthcare themed placeholder illustration',
    centered: false
  }
)
</script>

<template>
  <section class="hero" :class="{ 'hero-centered': centered }">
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
