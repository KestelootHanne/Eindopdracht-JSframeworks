<script setup>
defineProps({
  // tekst op de knop, bv. "All" of "Vinyl"
  label: {
    type: String,
    required: true,
  },
  // actieve filter krijgt een bruine achtergrond
  active: {
    type: Boolean,
    default: false,
  },
})
</script>

<template>
  <!-- klikken doet nog niets, de filterlogica komt later -->
  <button
    type="button"
    class="c-filter-chip"
    :class="{ 'c-filter-chip--active': active }"
    :aria-pressed="active"
  >
    {{ label }}
  </button>
</template>
