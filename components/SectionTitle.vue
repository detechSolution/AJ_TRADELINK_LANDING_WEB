<script setup lang="ts">
withDefaults(
  defineProps<{
    title: string
    description?: string
    align?: 'left' | 'center'
  }>(),
  {
    description: '',
    align: 'left'
  }
)
</script>

<template>
  <div class="section-title " :class="`section-title-${align}`">
    <h2>{{ title }}</h2>
    <p v-if="description">{{ description }}</p>
  </div>
</template>
