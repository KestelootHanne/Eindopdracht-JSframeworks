<script setup>
import flowerOuter from '../assets/patterns/button-flower.svg'
import flowerCenter from '../assets/patterns/button-flower-center.svg'

// geen props nodig: tekst komt via de slot,
// type, disabled en @click gaan vanzelf naar de <button> (fallthrough attributes)
</script>

<template>
  <!-- bij hover komt er een 70's bloem van achter de knop piepen (Figma "Add to cart") -->
  <button type="button" class="c-flower-button">
    <span class="c-flower-button__flower" aria-hidden="true">
      <img :src="flowerOuter" alt="" class="c-flower-button__petals" width="50" height="57" />
      <img :src="flowerCenter" alt="" class="c-flower-button__center" width="38" height="41" />
    </span>
    <span class="c-flower-button__label">
      <slot />
    </span>
  </button>
</template>
