<script setup lang="ts">
const config = useRuntimeConfig()

const whatsappHref = computed(() => {
  const text = encodeURIComponent('Hello AJ Trade Link, I would like to enquire about your products.')
  return `https://wa.me/${config.public.whatsappNumber}?text=${text}`
})
</script>

<template>
  <a class="whatsapp-button" :href="whatsappHref" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
    <svg class="whatsapp-icon" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <path
        d="M16.04 4.5c-6.17 0-11.18 4.94-11.18 11.03 0 2.08.6 4.03 1.63 5.68L5.4 27.5l6.47-1.65a11.34 11.34 0 0 0 4.17.79c6.17 0 11.18-4.94 11.18-11.03S22.21 4.5 16.04 4.5Zm0 20.25c-1.35 0-2.64-.28-3.82-.84l-.27-.13-3.83.98.65-3.78-.18-.29a9.07 9.07 0 0 1-1.83-5.16c0-5.04 4.16-9.14 9.28-9.14s9.28 4.1 9.28 9.14-4.16 9.22-9.28 9.22Zm5.1-6.85c-.28-.14-1.65-.8-1.9-.89-.26-.1-.45-.14-.64.14-.19.27-.73.88-.9 1.06-.17.19-.33.21-.61.07-.28-.14-1.18-.43-2.25-1.37-.83-.73-1.39-1.63-1.56-1.9-.16-.28-.02-.43.13-.57.13-.13.28-.33.42-.49.14-.16.19-.28.28-.46.1-.19.05-.35-.02-.49-.07-.14-.64-1.52-.88-2.08-.23-.55-.47-.47-.64-.48h-.55c-.19 0-.49.07-.75.35-.26.27-.98.94-.98 2.3 0 1.35 1 2.66 1.14 2.84.14.19 1.97 2.96 4.77 4.15.67.28 1.19.45 1.59.58.67.21 1.28.18 1.76.11.54-.08 1.65-.66 1.88-1.3.23-.64.23-1.19.16-1.3-.07-.12-.25-.19-.53-.33Z"
        fill="currentColor"
      />
    </svg>
  </a>
</template>
