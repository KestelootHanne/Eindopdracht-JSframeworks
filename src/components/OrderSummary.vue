<script setup>
import { computed } from 'vue'
import FlowerButton from './FlowerButton.vue'
import emptyThumbnail from '../assets/images/thumbnail-empty-small.svg'
import { formatPrice } from '../utils/product.js'

const props = defineProps({
  // [{ id, shortName, shortDetails, price, photo, quantity }]
  items: {
    type: Array,
    required: true,
  },
  // verzendkosten van de gekozen levering
  delivery: {
    type: Number,
    default: 0,
  },
  // btw-percentage, zit al in de prijzen
  vat: {
    type: Number,
    default: 21,
  },
})

// --- bedragen ---
const subtotal = computed(() =>
  props.items.reduce((total, item) => total + item.price * item.quantity, 0),
)
const total = computed(() => subtotal.value + props.delivery)
// prijzen zijn incl. btw: btw = totaal x 21 / 121, afgerond op centen
const vatAmount = computed(() => Math.round((total.value * props.vat) / (100 + props.vat) * 100) / 100)
</script>

<template>
  <!-- Figma "Order summary": overzicht met totaal en de knop om te bestellen -->
  <section class="c-checkout-card c-order-summary" aria-labelledby="summary-title">
    <h2 id="summary-title" class="c-order-summary__title">Order summary</h2>

    <ul class="c-order-summary__items">
      <li v-for="item in items" :key="item.id" class="c-order-summary__item">
        <img
          v-if="item.photo"
          :src="item.photo"
          alt=""
          class="c-order-summary__thumbnail c-order-summary__thumbnail--photo"
          width="48"
          height="48"
        />
        <img
          v-else
          :src="emptyThumbnail"
          alt=""
          class="c-order-summary__thumbnail"
          width="48"
          height="48"
        />
        <div class="c-order-summary__item-text">
          <p>{{ item.shortName }}</p>
          <p>{{ item.shortDetails }} · Qty {{ item.quantity }}</p>
        </div>
        <p>{{ formatPrice(item.price * item.quantity, true) }}</p>
      </li>
    </ul>

    <!-- kortingscode: werkt nog niet; geen eigen <form>, want het overzicht zit al in het bestelformulier -->
    <div class="c-order-summary__promo">
      <label for="promo-code" class="u-visually-hidden">Promo code</label>
      <input
        id="promo-code"
        type="text"
        class="c-order-summary__promo-input"
        placeholder="Promo code"
        autocomplete="off"
      />
      <button type="button" class="c-order-summary__promo-button">Apply</button>
    </div>

    <dl class="c-order-summary__lines">
      <div class="c-order-summary__line">
        <dt>Subtotal</dt>
        <dd>{{ formatPrice(subtotal, true) }}</dd>
      </div>
      <div class="c-order-summary__line">
        <dt>Delivery</dt>
        <dd>{{ delivery === 0 ? 'Free' : formatPrice(delivery, true) }}</dd>
      </div>
    </dl>

    <div class="c-order-summary__total">
      <p class="c-order-summary__total-label">Total</p>
      <p class="c-order-summary__total-price">{{ formatPrice(total, true) }}</p>
    </div>

    <p class="c-order-summary__small">
      Includes {{ formatPrice(vatAmount, true) }} VAT ({{ vat }}%)
    </p>

    <label class="c-order-summary__terms">
      <input type="checkbox" class="c-checkbox" />
      <span>I agree to the terms and conditions and the return policy.</span>
    </label>

    <!-- type submit: verstuurt het bestelformulier rond de hele pagina -->
    <FlowerButton type="submit" class="c-order-summary__order">
      Place order · {{ formatPrice(total, true) }}
    </FlowerButton>

    <p class="c-order-summary__small c-order-summary__reassurance">
      30 days free returns · 2 years warranty
    </p>
  </section>
</template>
