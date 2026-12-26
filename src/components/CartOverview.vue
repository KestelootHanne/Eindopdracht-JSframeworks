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

// geeft de id van het item door aan de pagina, die haalt het uit het winkelmandje
defineEmits(['remove'])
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

    <ul v-if="items.length > 0" class="c-cart-overview__items">
      <CartItem
        v-for="item in items"
        :key="item.id"
        :name="item.name"
        :details="item.details"
        :price="item.price"
        :photo="item.photo"
        :quantity="item.quantity"
        @remove="$emit('remove', item.id)"
      />
    </ul>

    <!-- alles verwijderd: melding in plaats van een lege lijst -->
    <p v-else class="c-cart-overview__empty">Your cart is empty.</p>
  </section>
</template>
