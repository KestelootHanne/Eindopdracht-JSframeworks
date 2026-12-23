<script setup>
import { useRoute } from 'vue-router'

// useRoute geeft toegang tot de parameters uit de URL
const route = useRoute()
</script>

<template>
  <main>
    <h1>Detail</h1>
    <p>Product met sku: {{ route.params.sku }}</p>
  </main>
</template>
