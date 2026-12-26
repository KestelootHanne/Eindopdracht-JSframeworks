<script setup>
import { RouterLink } from 'vue-router'

defineProps({
  // lijst van stappen: { label: 'Shop', to: { name: 'home' } }
  // de laatste stap is de huidige pagina en krijgt geen link
  items: {
    type: Array,
    required: true,
  },
})
</script>

<template>
  <nav class="c-breadcrumb" aria-label="Breadcrumb">
    <ol class="c-breadcrumb__list">
      <li v-for="(item, index) in items" :key="item.label" class="c-breadcrumb__item">
        <!-- schuine streep tussen de stappen, schermlezers lezen die niet voor -->
        <span v-if="index > 0" class="c-breadcrumb__separator" aria-hidden="true">/</span>

        <span v-if="index === items.length - 1" aria-current="page">{{ item.label }}</span>
        <RouterLink v-else :to="item.to" class="c-breadcrumb__link">{{ item.label }}</RouterLink>
      </li>
    </ol>
  </nav>
</template>
