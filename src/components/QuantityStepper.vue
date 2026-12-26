<script setup>
defineProps({
  // minder dan dit kan je niet kiezen
  min: {
    type: Number,
    default: 1,
  },
  // meer dan dit kan je niet kiezen (bv. de voorraad)
  max: {
    type: Number,
    default: 99,
  },
  // naam van het product, voor de knoppen van schermlezers
  label: {
    type: String,
    default: 'item',
  },
})

// v-model: het gekozen aantal
const model = defineModel({ type: Number, required: true })
</script>

<template>
  <div class="c-quantity-stepper">
    <button
      type="button"
      class="c-quantity-stepper__button"
      :aria-label="`Decrease quantity of ${label}`"
      :disabled="model <= min"
      @click="model--"
    >
      −
    </button>
    <!-- aria-live: schermlezers horen het nieuwe aantal -->
    <output class="c-quantity-stepper__amount" aria-live="polite">{{ model }}</output>
    <button
      type="button"
      class="c-quantity-stepper__button"
      :aria-label="`Increase quantity of ${label}`"
      :disabled="model >= max"
      @click="model++"
    >
      +
    </button>
  </div>
</template>
