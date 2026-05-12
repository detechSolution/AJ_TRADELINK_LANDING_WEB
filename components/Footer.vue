<script setup lang="ts">
import { categories } from '~/data/categories'

const config = useRuntimeConfig()

const whatsappHref = computed(() => {
  const text = encodeURIComponent('Hello AJ Trade Link, I would like to enquire about your products.')
  return `https://wa.me/${config.public.whatsappNumber}?text=${text}`
})
</script>

<template>
  <footer class="site-footer">
    <div class="container footer-grid">
      <section class="footer-about" aria-labelledby="footer-company">
        <h2 id="footer-company">AJ Trade Link</h2>
        <p>
          Pharmaceutical import, distribution, and product representation support for healthcare businesses and partners
          in Nepal.
        </p>
      </section>

      <section aria-labelledby="footer-links">
        <h2 id="footer-links">Quick Links</h2>
        <ul>
          <li><NuxtLink to="/">Home</NuxtLink></li>
          <li><NuxtLink to="/about">About Us</NuxtLink></li>
          <li><NuxtLink to="/portfolio">Portfolio</NuxtLink></li>
          <li><NuxtLink to="/products">Our Products</NuxtLink></li>
          <li><NuxtLink to="/contact">Contact Us</NuxtLink></li>
          <li><NuxtLink to="/privacy-policy">Privacy Policy</NuxtLink></li>
          <li><NuxtLink to="/disclaimer">Product Disclaimer</NuxtLink></li>
        </ul>
      </section>

      <section aria-labelledby="footer-categories">
        <h2 id="footer-categories">Product Categories</h2>
        <ul>
          <li v-for="category in categories" :key="category.id">
            <NuxtLink :to="`/portfolio/${category.slug}`">{{ category.name }}</NuxtLink>
          </li>
        </ul>
      </section>

      <section aria-labelledby="footer-contact">
        <h2 id="footer-contact">Contact</h2>
        <ul>
          <li>{{ config.public.companyAddress }}</li>
          <li><a :href="`tel:${config.public.contactPhone}`">{{ config.public.contactPhone }}</a></li>
          <li><a :href="`mailto:${config.public.contactEmail}`">{{ config.public.contactEmail }}</a></li>
          <li><a :href="whatsappHref" target="_blank" rel="noopener">WhatsApp AJ Trade Link</a></li>
        </ul>
      </section>
    </div>

    <div class="footer-bottom">
      <p>
        Copyright &copy; 2026 AJ Trade Link. All rights reserved. developed by
        <a href="https://detech.com.np/" target="_blank" rel="noopener">Detech Solutions</a>
      </p>
    </div>
  </footer>
</template>
