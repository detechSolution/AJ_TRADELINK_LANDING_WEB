<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    title: string
    description: string
    path?: string
    image?: string
    type?: 'website' | 'article' | 'product'
    schema?: Record<string, unknown> | Record<string, unknown>[]
  }>(),
  {
    path: '/',
    image: '/images/placeholders/og-placeholder.svg',
    type: 'website',
    schema: undefined
  }
)

useAjSeo(props)
</script>

<template>
  <span class="sr-only" aria-hidden="true" />
</template>
