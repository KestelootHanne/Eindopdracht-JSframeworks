<script setup>
import { computed } from 'vue'
import PageBanner from '../components/PageBanner.vue'

// tijdelijk vast aantal: komt later uit de useCart composable
const itemCount = 2

const bannerSubtitle = computed(() => {
  const items = itemCount === 1 ? '1 item' : `${itemCount} items`
  return `${items} · review your order, then fill in your details.`
})
</script>

<template>
  <main class="c-cart-page">
    <div class="o-container">
      <PageBanner title="Cart & checkout" :subtitle="bannerSubtitle" />
    </div>
  </main>
</template>
