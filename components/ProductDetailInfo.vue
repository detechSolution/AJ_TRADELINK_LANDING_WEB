<script setup lang="ts">
import type { Product } from '~/data/products'

defineProps<{
  product: Product
  categoryName: string
}>()
</script>

<template>
  <div class="info-table" role="table" aria-label="Product key information">
    <div role="row">
      <span role="cell">Product Name</span>
      <strong role="cell">{{ product.name }}</strong>
    </div>
    <div role="row">
      <span role="cell">Category</span>
      <strong role="cell">{{ categoryName }}</strong>
    </div>
    <div role="row">
      <span role="cell">Form</span>
      <strong role="cell">{{ product.form }}</strong>
    </div>
    <div role="row">
      <span role="cell">Pack Size</span>
      <strong role="cell">{{ product.packSize }}</strong>
    </div>
    <div role="row">
      <span role="cell">Composition</span>
      <strong role="cell">{{ product.composition }}</strong>
    </div>
    <div role="row">
      <span role="cell">Manufacturer</span>
      <strong role="cell">{{ product.manufacturer }}</strong>
    </div>
    <div role="row">
      <span role="cell">Availability</span>
      <strong role="cell">{{ product.availability }}</strong>
    </div>
    <div role="row">
      <span role="cell">Registration Status</span>
      <strong role="cell">{{ product.registrationStatus }}</strong>
    </div>
  </div>
</template>
