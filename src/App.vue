<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <!-- tijdelijke navigatie: wordt later een SiteHeader-component volgens je Figma -->
  <header>
    <nav>
      <RouterLink :to="{ name: 'home' }">Overzicht</RouterLink>
      <RouterLink :to="{ name: 'cart' }">Winkelmandje</RouterLink>
    </nav>
  </header>

  <!-- hier wordt de pagina van de huidige route getoond -->
  <RouterView />
</template>
