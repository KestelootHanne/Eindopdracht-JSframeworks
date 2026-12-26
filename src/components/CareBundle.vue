<script setup>
import { computed } from 'vue'
import { formatPrice } from '../utils/product.js'

const props = defineProps({
  // careBundle uit de data: { title, discountPercent, contents: [{ item, retail }] }
  bundle: {
    type: Object,
    required: true,
  },
  // bundelprijs na korting, wordt in DetailView berekend (ook nodig voor het totaal)
  price: {
    type: Number,
    required: true,
  },
})

// v-model: true als de bundel aangevinkt is
const model = defineModel({ type: Boolean, default: false })

// som van de losse prijzen, zonder korting
const retailTotal = computed(() =>
  props.bundle.contents.reduce((total, content) => total + content.retail, 0),
)
</script>

<template>
  <div class="c-care-bundle">
    <label class="c-care-bundle__header">
      <input v-model="model" type="checkbox" class="c-care-bundle__checkbox" />
      <span>Add the {{ bundle.title }}</span>
      <span class="c-care-bundle__badge">Save {{ bundle.discountPercent }}%</span>
    </label>

    <ul class="c-care-bundle__items">
      <li v-for="content in bundle.contents" :key="content.item" class="c-care-bundle__item">
        <span>{{ content.item }}</span>
        <span>{{ formatPrice(content.retail, true) }}</span>
      </li>
    </ul>

    <p class="c-care-bundle__total">
      <s class="c-care-bundle__was">
        <span class="u-visually-hidden">Was </span>{{ formatPrice(retailTotal, true) }}
      </s>
      <span>{{ formatPrice(price, true) }} with bundle</span>
    </p>
  </div>
</template>
