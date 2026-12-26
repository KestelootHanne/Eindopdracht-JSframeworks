<script setup>
defineProps({
  // nummer van de stap in het bolletje (1 = winkelmandje, 2 = contact, ...)
  step: {
    type: Number,
    required: true,
  },
  // titel naast het bolletje
  title: {
    type: String,
    required: true,
  },
})
</script>

<template>
  <!-- Figma "Section title": bruin bolletje met het stapnummer + titel -->
  <h2 class="c-step-title">
    <span class="c-step-title__number">{{ step }}</span>
    {{ title }}
  </h2>
</template>
