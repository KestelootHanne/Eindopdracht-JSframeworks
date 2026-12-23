<script setup>
import { RouterView } from 'vue-router'
import SiteHeader from './components/SiteHeader.vue'
</script>

<template>
  <!-- cartCount komt later uit de useCart-composable -->
  <SiteHeader :cart-count="0" />

  <!-- hier wordt de pagina van de huidige route getoond -->
  <RouterView />
</template>
