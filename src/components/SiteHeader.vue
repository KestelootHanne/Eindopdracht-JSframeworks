<script setup>
import { computed, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import SiteLogo from './SiteLogo.vue'
import heartIcon from '../assets/icons/heart.svg'
import heartActiveIcon from '../assets/icons/heart-active.svg'
import cartIcon from '../assets/icons/cart.svg'
import cartActiveIcon from '../assets/icons/cart-active.svg'

const props = defineProps({
  // aantal producten in het winkelmandje (voor het bolletje op het icoon)
  cartCount: {
    type: Number,
    default: 0,
  },
})

const route = useRoute()

const links = [
  { label: 'Home', to: { name: 'home' } },
  { label: 'Shop', to: { name: 'home', hash: '#shop' } },
  { label: 'About', to: { name: 'home', hash: '#about' } },
  { label: 'Contact', to: { name: 'home', hash: '#contact' } },
]

// welke link als "actief" getoond wordt, afhankelijk van de huidige route
const activeLink = computed(() => {
  if (route.name === 'detail' || route.hash === '#shop') return 'Shop'
  if (route.name === 'home' && !route.hash) return 'Home'
  return null
})

const isCartPage = computed(() => route.name === 'cart')

const cartLabel = computed(() => `Cart, ${props.cartCount} items`)

// hartje wordt gevuld bij een klik, zoals in het Figma-prototype
const isFavorite = ref(false)

// mobiel menu open of dicht
const isMenuOpen = ref(false)

// menu sluiten zodra je naar een andere pagina gaat
watch(
  () => route.fullPath,
  () => {
    isMenuOpen.value = false
  },
)
</script>

<template>
  <header class="c-site-header">
    <div class="o-container c-site-header__inner">
      <SiteLogo />

      <nav
        id="main-nav"
        class="c-site-header__nav"
        :class="{ 'c-site-header__nav--open': isMenuOpen }"
        aria-label="Main"
      >
        <ul class="c-site-header__links">
          <li v-for="link in links" :key="link.label">
            <RouterLink
              :to="link.to"
              class="c-site-header__link"
              :class="{ 'c-site-header__link--active': activeLink === link.label }"
              :aria-current="activeLink === link.label ? 'page' : undefined"
            >
              {{ link.label }}
            </RouterLink>
          </li>
        </ul>
      </nav>

      <div class="c-site-header__actions">
        <button
          type="button"
          class="c-site-header__icon-button"
          aria-label="Favorites"
          :aria-pressed="isFavorite"
          @click="isFavorite = !isFavorite"
        >
          <img
            :src="isFavorite ? heartActiveIcon : heartIcon"
            alt=""
            class="c-site-header__icon"
            width="28"
            height="28"
          />
        </button>

        <RouterLink :to="{ name: 'cart' }" class="c-site-header__cart" :aria-label="cartLabel">
          <img
            :src="isCartPage ? cartActiveIcon : cartIcon"
            alt=""
            class="c-site-header__icon"
            width="28"
            height="28"
          />
          <span v-if="cartCount > 0" class="c-site-header__badge" aria-hidden="true">
            {{ cartCount }}
          </span>
        </RouterLink>

        <!-- hamburgerknop, enkel zichtbaar op kleine schermen -->
        <button
          type="button"
          class="c-site-header__toggle"
          aria-controls="main-nav"
          :aria-expanded="isMenuOpen"
          :aria-label="isMenuOpen ? 'Close menu' : 'Open menu'"
          @click="isMenuOpen = !isMenuOpen"
        >
          <span class="c-site-header__toggle-bar"></span>
          <span class="c-site-header__toggle-bar"></span>
          <span class="c-site-header__toggle-bar"></span>
        </button>
      </div>
    </div>
  </header>
</template>
