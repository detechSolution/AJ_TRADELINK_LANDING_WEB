<script setup lang="ts">
import type { Product } from '~/data/products'

defineProps<{
  product: Product
  categoryName: string
}>()
</script>

<template>
  <article class="card product-card">
    <NuxtLink :to="`/products/${product.slug}`" class="product-card-link" :aria-label="`View details for ${product.name}`">
      <div class="card-media product-media">
        <NuxtImg :src="product.image" :alt="`${product.name} product image placeholder`" loading="lazy" width="420" height="300" />
      </div>
      <div class="card-body">
        <p class="meta-text">{{ categoryName }}</p>
        <h3>{{ product.name }}</h3>
        <p>{{ product.shortDescription }}</p>
        <span class="text-link">View Details</span>
      </div>
    </NuxtLink>
  </article>
</template>
