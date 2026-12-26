<script setup>
import chevronIcon from '../assets/icons/chevron-down.svg'

defineProps({
  // huidige sortering, bv. "Featured"
  label: {
    type: String,
    default: 'Featured',
  },
})
</script>

<template>
  <!-- opent nog niets, het sorteermenu komt later -->
  <button type="button" class="c-sort-select">
    <span>Sort by: {{ label }}</span>
    <img :src="chevronIcon" alt="" class="c-sort-select__icon" width="16" height="16" />
  </button>
</template>
