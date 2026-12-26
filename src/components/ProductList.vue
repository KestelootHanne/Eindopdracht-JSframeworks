<script setup>
import ProductCard from './ProductCard.vue'

defineProps({
  // de producten die getoond worden (later: de gefilterde lijst)
  products: {
    type: Array,
    required: true,
  },
})
</script>

<template>
  <ul class="c-product-list">
    <li v-for="product in products" :key="product.sku" class="c-product-list__item">
      <ProductCard :product="product" />
    </li>
  </ul>
</template>
