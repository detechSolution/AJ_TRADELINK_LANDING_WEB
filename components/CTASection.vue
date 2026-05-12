<script setup lang="ts">
withDefaults(
  defineProps<{
    title: string
    text?: string
    primaryLabel: string
    primaryTo?: string
    primaryHref?: string
    secondaryLabel?: string
    secondaryTo?: string
    secondaryHref?: string
  }>(),
  {
    text: '',
    primaryTo: '',
    primaryHref: '',
    secondaryLabel: '',
    secondaryTo: '',
    secondaryHref: ''
  }
)
</script>

<template>
  <section class="cta-section">
    <div class="container cta-box">
      <div>
        <h2>{{ title }}</h2>
        <p v-if="text">{{ text }}</p>
      </div>
      <div class="cta-actions">
        <NuxtLink v-if="primaryTo" :to="primaryTo" class="button">{{ primaryLabel }}</NuxtLink>
        <a v-else :href="primaryHref" target="_blank" rel="noopener" class="button">{{ primaryLabel }}</a>
        <NuxtLink v-if="secondaryLabel && secondaryTo" :to="secondaryTo" class="button button-secondary">
          {{ secondaryLabel }}
        </NuxtLink>
        <a v-if="secondaryLabel && secondaryHref" :href="secondaryHref" target="_blank" rel="noopener" class="button button-secondary">
          {{ secondaryLabel }}
        </a>
      </div>
    </div>
  </section>
</template>
