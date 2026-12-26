<script setup>
defineProps({
  // tekst in het bolletje, bv. "In stock" of "Only 6 left"
  label: {
    type: String,
    required: true,
  },
  // warning = oranje (bijna of helemaal uitverkocht), anders beige
  warning: {
    type: Boolean,
    default: false,
  },
})
</script>

<template>
  <span class="c-stock-badge" :class="{ 'c-stock-badge--warning': warning }">
    {{ label }}
  </span>
</template>
