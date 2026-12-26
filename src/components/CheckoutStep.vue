<script setup>
import StepTitle from './StepTitle.vue'

const props = defineProps({
  // nummer van de stap (2 = contact, 3 = adres, 4 = betaling)
  step: {
    type: Number,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
})

// unieke id zodat de sectie haar titel als naam krijgt voor schermlezers
const titleId = `step-${props.step}-title`
</script>

<template>
  <!-- witte kaart met een genummerde titel, de inhoud komt via de slot -->
  <section class="c-checkout-card" :aria-labelledby="titleId">
    <StepTitle :id="titleId" :step="step" :title="title" />
    <slot />
  </section>
</template>
