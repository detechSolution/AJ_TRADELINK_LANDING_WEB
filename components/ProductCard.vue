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
        <NuxtImg
          class="product-card-image product-card-image-primary"
          :src="product.image"
          :alt="`${product.name} product image`"
          loading="lazy"
          width="420"
          height="300"
          sizes="sm:100vw md:50vw lg:33vw"
          format="webp"
        />
        <NuxtImg
          v-if="product.images[1]"
          class="product-card-image product-card-image-hover"
          :src="product.images[1]"
          :alt="`${product.name} alternate product image`"
          loading="lazy"
          width="420"
          height="300"
          sizes="sm:100vw md:50vw lg:33vw"
          format="webp"
        />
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
