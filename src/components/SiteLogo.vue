<script setup>
import { RouterLink } from 'vue-router'
import logoMark from '../assets/icons/logo-mark.svg'
</script>

<template>
  <!-- logo uit Figma: bloem-vinyl + woordmerk, linkt altijd naar de homepagina -->
  <RouterLink :to="{ name: 'home' }" class="c-logo">
    <img :src="logoMark" alt="" class="c-logo__mark" width="48" height="48" />
    <span class="c-logo__text">Sunny Groove</span>
  </RouterLink>
</template>
