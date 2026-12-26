<script setup>
defineProps({
  // kleur uit de data (plinthFinishes[].hex)
  hex: {
    type: String,
    required: true,
  },
  // naam van de afwerking, voor schermlezers (bv. "Walnut Veneer")
  name: {
    type: String,
    required: true,
  },
})
</script>

<template>
  <!-- kiezen doet nog niets, dat komt later -->
  <button type="button" class="c-color-swatch" :aria-label="name" :title="name">
    <span class="c-color-swatch__dot" :style="{ backgroundColor: hex }"></span>
  </button>
</template>
