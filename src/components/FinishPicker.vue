<script setup>
import { computed } from 'vue'
import ColorSwatch from './ColorSwatch.vue'
import { formatPrice } from '../utils/product.js'

const props = defineProps({
  // plinthFinishes uit de data: [{ name, hex, priceDelta, stock }]
  finishes: {
    type: Array,
    required: true,
  },
})

// v-model: naam van de gekozen afwerking
const model = defineModel({ type: String, required: true })

const selected = computed(() => props.finishes.find((finish) => finish.name === model.value))

// "Walnut Veneer (+€30) · 14 left"
const summary = computed(() => {
  const finish = selected.value
  const extra = finish.priceDelta > 0 ? ` (+${formatPrice(finish.priceDelta)})` : ''
  const stock = finish.stock > 0 ? `${finish.stock} left` : 'sold out'
  return `${finish.name}${extra} · ${stock}`
})
</script>

<template>
  <fieldset class="c-finish-picker">
    <legend class="c-finish-picker__label">
      <span>Plinth finish:</span>
      <span>{{ summary }}</span>
    </legend>

    <div class="c-finish-picker__swatches">
      <ColorSwatch
        v-for="finish in finishes"
        :key="finish.name"
        :hex="finish.hex"
        :name="finish.name"
        :selected="finish.name === model"
        large
        @select="model = finish.name"
      />
    </div>
  </fieldset>
</template>
