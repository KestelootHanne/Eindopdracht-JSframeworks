<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import ColorSwatch from './ColorSwatch.vue'
import cardShape from '../assets/patterns/card-shape.svg'
import placeholderPhoto from '../assets/images/turntable-placeholder.png'
import heartIcon from '../assets/icons/heart-orange.svg'
import cartIcon from '../assets/icons/cart-orange.svg'

const props = defineProps({
  // één platenspeler uit turntables.json
  product: {
    type: Object,
    required: true,
  },
})

// korte naam zoals in Figma: alles tot en met de modelcode
// bv. "Groove VX-30 Belt Drive Turntable" wordt "Groove VX-30"
const shortName = computed(() => {
  const words = props.product.name.split(' ')
  const modelIndex = words.findIndex((word) => /\d/.test(word))
  if (modelIndex === -1) return props.product.name
  return words.slice(0, modelIndex + 1).join(' ')
})
</script>

<template>
  <article class="c-product-card">
    <!-- tijdelijke foto, wordt later per product vervangen -->
    <img
      :src="placeholderPhoto"
      alt=""
      class="c-product-card__photo"
      width="223"
      height="224"
    />

    <!-- olijfgroene 70's vorm uit Figma -->
    <img :src="cardShape" alt="" class="c-product-card__shape" width="223" height="297" />

    <div class="c-product-card__content">
      <div class="c-product-card__info">
        <h3 class="c-product-card__name">
          <RouterLink
            :to="{ name: 'detail', params: { sku: product.sku } }"
            class="c-product-card__link"
          >
            {{ shortName }}
          </RouterLink>
        </h3>
        <p class="c-product-card__slogan">{{ product.slogan }}</p>

        <div class="c-product-card__row">
          <p class="c-product-card__price">€{{ product.price.list }}</p>

          <div class="c-product-card__swatches">
            <ColorSwatch
              v-for="finish in product.plinthFinishes"
              :key="finish.name"
              :hex="finish.hex"
              :name="finish.name"
            />
          </div>
        </div>
      </div>

      <!-- knoppen doen nog niets, useCart komt later -->
      <div class="c-product-card__actions">
        <button type="button" class="c-product-card__action" aria-label="Add to favorites">
          <img :src="heartIcon" alt="" width="24" height="24" />
        </button>
        <button type="button" class="c-product-card__action" aria-label="Add to cart">
          <img :src="cartIcon" alt="" width="24" height="24" />
        </button>
      </div>
    </div>
  </article>
</template>
