<script setup lang="ts">
import { categories } from '~/data/categories'
import { products } from '~/data/products'

const isOpen = ref(false)
const isProductMenuOpen = ref(false)
const route = useRoute()
let productMenuCloseTimer: ReturnType<typeof setTimeout> | undefined

const productGroups = computed(() =>
  categories.map((category) => ({
    ...category,
    products: products.filter((product) => product.categorySlug === category.slug)
  }))
)

const closeMenu = () => {
  isOpen.value = false
  isProductMenuOpen.value = false
  if (productMenuCloseTimer) {
    clearTimeout(productMenuCloseTimer)
  }
}

const toggleMobileMenu = () => {
  isOpen.value = !isOpen.value

  if (!isOpen.value) {
    isProductMenuOpen.value = false
  }
}

const isDesktopNavigation = () => import.meta.client && window.matchMedia('(min-width: 861px)').matches

const openProductMenu = () => {
  if (!isDesktopNavigation()) {
    return
  }

  if (productMenuCloseTimer) {
    clearTimeout(productMenuCloseTimer)
  }

  isProductMenuOpen.value = true
}

const scheduleProductMenuClose = () => {
  if (!isDesktopNavigation()) {
    return
  }

  if (productMenuCloseTimer) {
    clearTimeout(productMenuCloseTimer)
  }

  productMenuCloseTimer = setTimeout(() => {
    isProductMenuOpen.value = false
  }, 180)
}

const toggleProductMenu = () => {
  if (isDesktopNavigation()) {
    openProductMenu()
    return
  }

  isProductMenuOpen.value = !isProductMenuOpen.value
}

const isActive = (to: string) => {
  if (to === '/') {
    return route.path === '/'
  }

  return route.path.startsWith(to)
}

const isProductsActive = computed(() => route.path.startsWith('/products'))

watch(
  () => route.path,
  () => {
    isProductMenuOpen.value = false
    isOpen.value = false
  }
)
</script>

<template>
  <header class="site-header">
    <div class="container header-inner">
      <NuxtLink to="/" class="brand" aria-label="AJ Trade Link home" @click="closeMenu">
        <img class="brand-logo" src="/images/brand/aj-trade-link-logo.svg" alt="" width="755" height="355">
        <span class="brand-tagline">Where Wellness Meets Excellence</span>
      </NuxtLink>

      <button
        class="menu-toggle"
        type="button"
        :aria-expanded="isOpen"
        aria-controls="primary-navigation"
        aria-label="Toggle navigation"
        @click="toggleMobileMenu"
      >
        <span />
        <span />
        <span />
      </button>

      <nav id="primary-navigation" class="primary-nav" :class="{ 'is-open': isOpen }" aria-label="Primary navigation">
        <div class="mobile-menu-bar">
          <button type="button" class="mobile-icon-button" aria-label="Close navigation" @click="closeMenu">
            <span aria-hidden="true">x</span>
          </button>
          <NuxtLink to="/contact" class="mobile-pill" @click="closeMenu">Enquire</NuxtLink>
        </div>

        <div class="mobile-menu-scroll">
          <div class="mobile-nav-list">
            <NuxtLink to="/" class="mobile-nav-row" :class="{ 'is-active': isActive('/') }" @click="closeMenu">
              <span>Home</span>
            </NuxtLink>
            <NuxtLink to="/portfolio" class="mobile-nav-row" :class="{ 'is-active': isActive('/portfolio') }" @click="closeMenu">
              <span>Portfolio</span>
            </NuxtLink>
            <button
              type="button"
              class="mobile-nav-row mobile-nav-button"
              :class="{ 'is-active': isProductsActive }"
              @click="isProductMenuOpen = true"
            >
              <span>Our Products</span>
              <span aria-hidden="true">&gt;</span>
            </button>
            <NuxtLink to="/about" class="mobile-nav-row" :class="{ 'is-active': isActive('/about') }" @click="closeMenu">
              <span>About Us</span>
            </NuxtLink>
            <NuxtLink to="/contact" class="mobile-nav-row" :class="{ 'is-active': isActive('/contact') }" @click="closeMenu">
              <span>Contact</span>
            </NuxtLink>
          </div>

          <div class="mobile-menu-section">
            <h2>Product Ranges</h2>
            <div class="mobile-range-list">
              <button
                v-for="group in productGroups"
                :key="`range-${group.id}`"
                type="button"
                @click="isProductMenuOpen = true"
              >
                <span class="mobile-range-thumb">{{ group.name.slice(0, 2).toUpperCase() }}</span>
                <span>{{ group.name }}</span>
              </button>
            </div>
          </div>
        </div>

        <div class="desktop-link-row">
          <NuxtLink to="/" class="nav-link desktop-nav-link" :class="{ 'is-active': isActive('/') }" @click="closeMenu">
            Home
          </NuxtLink>
          <NuxtLink to="/portfolio" class="nav-link desktop-nav-link" :class="{ 'is-active': isActive('/portfolio') }" @click="closeMenu">
            Portfolio
          </NuxtLink>

          <div
            class="nav-mega"
            :class="{ 'is-open': isProductMenuOpen }"
            @mouseenter="openProductMenu"
            @mouseleave="scheduleProductMenuClose"
          >
            <button
              class="nav-link nav-link-button desktop-nav-link"
              :class="{ 'is-active': isProductsActive }"
              type="button"
              :aria-expanded="isProductMenuOpen"
              aria-controls="products-mega-menu"
              @click="toggleProductMenu"
            >
              Our Products
            </button>

            <div
              id="products-mega-menu"
              class="mega-menu"
              role="region"
              aria-label="Our products menu"
              @mouseenter="openProductMenu"
              @mouseleave="scheduleProductMenuClose"
            >
              <div class="mobile-product-head">
                <button type="button" class="mobile-back-button" @click="isProductMenuOpen = false">
                  <span aria-hidden="true">&lt;</span>
                  <span>Our Products</span>
                </button>
                <NuxtLink to="/products" class="mobile-show-all" @click="closeMenu">Show all</NuxtLink>
              </div>

              <div class="container mega-menu-inner">
                <section v-for="group in productGroups" :key="group.id" class="mega-column">
                  <div class="mega-heading-row">
                    <span class="mega-icon">{{ group.name.slice(0, 2).toUpperCase() }}</span>
                    <div class="pt-2">
                      <h2>{{ group.name }}</h2>
                    </div>
                  </div>
                  <ul class="mega-link-list">
                    <li v-for="product in group.products" :key="product.id">
                      <NuxtLink :to="`/products/${product.slug}`" @click="closeMenu">
                        <img class="mobile-product-image" :src="product.image" :alt="product.name">
                        <span>{{ product.name }}</span>
                        <small>{{ product.form }}</small>
                      </NuxtLink>
                    </li>
                  </ul>
                </section>

                <section class="mega-column mega-feature">
                  <p class="eyebrow">Professional Enquiries</p>
                  <h2>Need product details?</h2>
                  <p>Send us your requirement and our team will help with availability, product information, and business communication.</p>
                  <NuxtLink to="/contact" class="button button-small" @click="closeMenu">Enquire Now</NuxtLink>
                </section>
              </div>
            </div>
          </div>

          <NuxtLink to="/about" class="nav-link desktop-nav-link" :class="{ 'is-active': isActive('/about') }" @click="closeMenu">
            About Us
          </NuxtLink>
        </div>
        <NuxtLink to="/contact" class="button button-small desktop-nav-link" @click="closeMenu">Enquire Now</NuxtLink>
      </nav>
    </div>
  </header>
</template>
