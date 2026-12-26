<script setup>
import radioChecked from '../assets/icons/radio-checked.svg'
import { formatPrice } from '../utils/product.js'

defineProps({
  // titel van de groep (bv. "Delivery method")
  legend: {
    type: String,
    required: true,
  },
  // titel enkel voor schermlezers, als de kaart er al een zichtbare titel boven heeft
  hideLegend: {
    type: Boolean,
    default: false,
  },
  // name van de radioknoppen, uniek per groep
  name: {
    type: String,
    required: true,
  },
  // [{ id, title, description, price? }]: zonder price wordt er geen prijs getoond
  options: {
    type: Array,
    required: true,
  },
})

// v-model: id van de gekozen optie
const model = defineModel({ type: String, required: true })
</script>

<template>
  <fieldset class="c-choice-cards">
    <legend class="c-choice-cards__legend" :class="{ 'u-visually-hidden': hideLegend }">
      {{ legend }}
    </legend>

    <div class="c-choice-cards__options">
      <!-- echte radioknoppen (verborgen), het label is de klikbare kaart -->
      <label
        v-for="option in options"
        :key="option.id"
        class="c-choice-cards__option"
        :class="{ 'c-choice-cards__option--selected': option.id === model }"
      >
        <input
          v-model="model"
          type="radio"
          :name="name"
          :value="option.id"
          class="u-visually-hidden"
        />

        <img
          v-if="option.id === model"
          :src="radioChecked"
          alt=""
          class="c-choice-cards__radio"
          width="20"
          height="20"
        />
        <span v-else class="c-choice-cards__radio c-choice-cards__radio--empty"></span>

        <span class="c-choice-cards__text">
          <span class="c-choice-cards__title">{{ option.title }}</span>
          <span class="c-choice-cards__description">{{ option.description }}</span>
        </span>

        <span v-if="option.price !== undefined" class="c-choice-cards__price">
          {{ formatPrice(option.price, true) }}
        </span>
      </label>
    </div>
  </fieldset>
</template>
