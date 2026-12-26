<script setup>
import FilterChip from './FilterChip.vue'
import PriceRange from './PriceRange.vue'
import SortSelect from './SortSelect.vue'

defineProps({
  // namen van de filterknoppen
  filters: {
    type: Array,
    required: true,
  },
  // welke filter nu actief is
  activeFilter: {
    type: String,
    default: 'All',
  },
})
</script>

<template>
  <div class="c-shop-toolbar">
    <div class="c-shop-toolbar__filters">
      <FilterChip
        v-for="filter in filters"
        :key="filter"
        :label="filter"
        :active="filter === activeFilter"
      />
    </div>

    <div class="c-shop-toolbar__options">
      <PriceRange :min="0" :max="400" />
      <SortSelect label="Featured" />
    </div>
  </div>
</template>
