<script setup>
import QuantityStepper from './QuantityStepper.vue'
import emptyThumbnail from '../assets/images/thumbnail-empty.svg'
import { formatPrice } from '../utils/product.js'

defineProps({
  // productnaam bovenaan
  name: {
    type: String,
    required: true,
  },
  // gekozen opties, één regel per optie (bv. "Plinth: Walnut Veneer")
  details: {
    type: Array,
    default: () => [],
  },
  // prijs van deze regel
  price: {
    type: Number,
    required: true,
  },
  // foto van het product, zonder foto een leeg beige bolletje
  photo: {
    type: String,
    default: '',
  },
  quantity: {
    type: Number,
    required: true,
  },
})

// de ouder beslist wat er gebeurt als je op "Remove" klikt
defineEmits(['remove'])
</script>

<template>
  <!-- Figma "Cart item": foto, info, aantal en prijs -->
  <li class="c-cart-item">
    <img
      v-if="photo"
      :src="photo"
      alt=""
      class="c-cart-item__thumbnail c-cart-item__thumbnail--photo"
      width="96"
      height="96"
    />
    <img
      v-else
      :src="emptyThumbnail"
      alt=""
      class="c-cart-item__thumbnail"
      width="96"
      height="96"
    />

    <div class="c-cart-item__info">
      <h3 class="c-cart-item__name">{{ name }}</h3>
      <p v-for="detail in details" :key="detail" class="c-cart-item__detail">{{ detail }}</p>
      <!-- aantal aanpassen werkt pas met de useCart composable -->
      <button type="button" class="c-cart-item__remove" @click="$emit('remove')">
        Remove<span class="u-visually-hidden"> {{ name }}</span>
      </button>
    </div>

    <QuantityStepper class="c-cart-item__quantity" :model-value="quantity" :label="name" compact />

    <p class="c-cart-item__price">{{ formatPrice(price, true) }}</p>
  </li>
</template>
