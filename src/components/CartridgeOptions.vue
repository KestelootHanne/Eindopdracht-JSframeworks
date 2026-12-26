<script setup>
import StockBadge from './StockBadge.vue'
import radioChecked from '../assets/icons/radio-checked.svg'
import { formatPrice } from '../utils/product.js'

defineProps({
  // cartridgeUpgrades uit de data: [{ id, name, price, stylus, stock }]
  options: {
    type: Array,
    required: true,
  },
})

// v-model: id van de gekozen cartridge
const model = defineModel({ type: String, required: true })

// vanaf hoeveel stuks we "Only x left" in het oranje tonen
const LOW_STOCK = 10
</script>

<template>
  <fieldset class="c-cartridge-options">
    <legend class="c-cartridge-options__label">Cartridge</legend>

    <!-- echte radioknoppen (verborgen), het label is de klikbare kaart -->
    <label
      v-for="option in options"
      :key="option.id"
      class="c-cartridge-options__option"
      :class="{
        'c-cartridge-options__option--selected': option.id === model,
        'c-cartridge-options__option--disabled': option.stock === 0,
      }"
    >
      <input
        v-model="model"
        type="radio"
        name="cartridge"
        :value="option.id"
        :disabled="option.stock === 0"
        class="c-cartridge-options__input u-visually-hidden"
      />

      <img
        v-if="option.id === model"
        :src="radioChecked"
        alt=""
        class="c-cartridge-options__radio"
        width="20"
        height="20"
      />
      <span v-else class="c-cartridge-options__radio c-cartridge-options__radio--empty"></span>

      <span class="c-cartridge-options__text">
        <span class="c-cartridge-options__name">{{ option.name }}</span>
        <span class="c-cartridge-options__small">{{ option.stylus }} stylus</span>
      </span>

      <span class="c-cartridge-options__meta">
        <template v-if="option.price === 0">
          <span>Included</span>
        </template>
        <template v-else>
          <span>+{{ formatPrice(option.price) }}</span>
          <StockBadge v-if="option.stock === 0" label="Sold out" warning />
          <StockBadge v-else-if="option.stock <= LOW_STOCK" :label="`Only ${option.stock} left`" warning />
          <span v-else class="c-cartridge-options__small">{{ option.stock }} in stock</span>
        </template>
      </span>
    </label>
  </fieldset>
</template>
