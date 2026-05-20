<script setup lang="ts">
const partners = [
  {
    name: "Next Life",
    logo: "/partners/next-life-trimmed.png",
  },
  {
    name: "United Laboratories",
    logo: "/partners/united-laboratories-trimmed.png",
  },
  {
    name: "United Nepal",
    logo: "/partners/united-nepal-trimmed.png",
  },
];
</script>

<template>
  <div class="partner-grid" aria-label="Partner logos">
    <div v-for="partner in partners" :key="partner.name" class="partner-logo">
      <img :src="partner.logo" :alt="partner.name" loading="lazy" />
    </div>
  </div>
</template>
