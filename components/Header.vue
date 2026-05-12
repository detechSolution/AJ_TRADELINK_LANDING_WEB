<script setup lang="ts">
const isOpen = ref(false)
const route = useRoute()

const navigation = [
  { label: 'Home', to: '/' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Our Products', to: '/products' },
  { label: 'About Us', to: '/about' }
]

const closeMenu = () => {
  isOpen.value = false
}

const isActive = (to: string) => {
  if (to === '/') {
    return route.path === '/'
  }

  return route.path.startsWith(to)
}
</script>

<template>
  <header class="site-header">
    <div class="container header-inner">
      <NuxtLink to="/" class="brand" aria-label="AJ Trade Link home" @click="closeMenu">
        <img class="brand-logo" src="/images/brand/aj-trade-link-logo.svg" alt="" width="755" height="355">
      </NuxtLink>

      <button
        class="menu-toggle"
        type="button"
        :aria-expanded="isOpen"
        aria-controls="primary-navigation"
        aria-label="Toggle navigation"
        @click="isOpen = !isOpen"
      >
        <span />
        <span />
        <span />
      </button>

      <nav id="primary-navigation" class="primary-nav" :class="{ 'is-open': isOpen }" aria-label="Primary navigation">
        <NuxtLink
          v-for="item in navigation"
          :key="item.to"
          :to="item.to"
          class="nav-link"
          :class="{ 'is-active': isActive(item.to) }"
          @click="closeMenu"
        >
          {{ item.label }}
        </NuxtLink>
        <NuxtLink to="/contact" class="button button-small" @click="closeMenu">Enquire Now</NuxtLink>
      </nav>
    </div>
  </header>
</template>
