<script setup>
import { RouterLink } from 'vue-router'
import StepTitle from './StepTitle.vue'
import CartItem from './CartItem.vue'

defineProps({
  // [{ id, name, details, price, photo, quantity }]
  items: {
    type: Array,
    required: true,
  },
})
</script>

<template>
  <!-- Figma "Cart": stap 1 van de checkout, witte kaart met de items -->
  <section class="c-checkout-card c-cart-overview" aria-labelledby="cart-title">
    <div class="c-cart-overview__header">
      <StepTitle id="cart-title" :step="1" title="Your cart" />
      <RouterLink :to="{ name: 'home', hash: '#shop' }" class="c-cart-overview__continue">
        Continue shopping
      </RouterLink>
    </div>

    <ul class="c-cart-overview__items">
      <CartItem
        v-for="item in items"
        :key="item.id"
        :name="item.name"
        :details="item.details"
        :price="item.price"
        :photo="item.photo"
        :quantity="item.quantity"
      />
    </ul>
  </section>
</template>
