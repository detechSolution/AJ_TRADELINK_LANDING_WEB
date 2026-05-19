<script setup lang="ts">
import type { Category } from '~/data/categories'

defineProps<{
  category: Category
  productCount?: number
}>()
</script>

<template>
  <article class="card category-card">
    <div class="card-body">
      <div v-if="typeof productCount === 'number'" class="category-card-top">
        <p class="meta-text">{{ productCount }} products</p>
      </div>
      <h3>{{ category.name }}</h3>
      <p>{{ category.description }}</p>
      <NuxtLink :to="`/portfolio/${category.slug}`" class="text-link">View Products</NuxtLink>
    </div>
  </article>
</template>
