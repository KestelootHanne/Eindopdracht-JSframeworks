<script setup>
import ringsPattern from '../assets/patterns/cart-rings.svg'
import archesPattern from '../assets/patterns/cart-arches.svg'
import flowerPattern from '../assets/patterns/cart-flower.svg'

defineProps({
  // grote titel in Fraunces
  title: {
    type: String,
    required: true,
  },
  // korte tekst onder de titel
  subtitle: {
    type: String,
    default: '',
  },
})
</script>

<template>
  <section class="c-page-banner">
    <!-- 70's patronen uit Figma: ringen, bogen en bloem rechts in de banner -->
    <div class="c-page-banner__art" aria-hidden="true">
      <img :src="ringsPattern" alt="" class="c-page-banner__rings" width="400" height="400" />
      <img :src="archesPattern" alt="" class="c-page-banner__arches" width="180" height="180" />
      <img :src="flowerPattern" alt="" class="c-page-banner__flower" width="130" height="140" />
    </div>

    <div class="c-page-banner__content">
      <h1 class="c-page-banner__title">{{ title }}</h1>
      <p v-if="subtitle" class="c-page-banner__subtitle">{{ subtitle }}</p>
    </div>
  </section>
</template>
