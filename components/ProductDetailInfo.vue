<script setup lang="ts">
import type { Product } from '~/data/products'

const props = defineProps<{
  product: Product
  categoryName: string
}>()

const placeholderPatterns = ['subject to confirmation', 'to be updated', 'to be confirmed']

const hasUsableValue = (value: string) => {
  const normalizedValue = value.trim().toLowerCase()
  return Boolean(normalizedValue) && !placeholderPatterns.some((pattern) => normalizedValue.includes(pattern))
}

const productInfoRows = computed(() =>
  [
    { label: 'Product Name', value: props.product.name },
    { label: 'Category', value: props.categoryName },
    { label: 'Form', value: props.product.form },
    { label: 'Pack Size', value: props.product.packSize },
    { label: 'MRP', value: props.product.price },
    { label: 'Manufacturer', value: props.product.manufacturer },
    { label: 'Availability', value: props.product.availability },
    { label: 'Registration Status', value: props.product.registrationStatus }
  ].filter((row) => hasUsableValue(row.value))
)
</script>

<template>
  <div class="info-table" role="table" aria-label="Product key information">
    <div v-for="row in productInfoRows" :key="row.label" role="row">
      <span role="cell">{{ row.label }}</span>
      <strong role="cell">{{ row.value }}</strong>
    </div>
  </div>
</template>
