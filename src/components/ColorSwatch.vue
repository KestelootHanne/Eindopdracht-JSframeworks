<script setup>
defineProps({
  // kleur uit de data (plinthFinishes[].hex)
  hex: {
    type: String,
    required: true,
  },
  // naam van de afwerking, voor schermlezers (bv. "Walnut Veneer")
  name: {
    type: String,
    required: true,
  },
  // gekozen kleur krijgt een ring errond (detailpagina)
  selected: {
    type: Boolean,
    default: false,
  },
  // grote versie (48px) voor de detailpagina, klein (36px) op de kaart
  large: {
    type: Boolean,
    default: false,
  },
})

// de ouder beslist wat er gebeurt als je op een kleur klikt
defineEmits(['select'])
</script>

<template>
  <button
    type="button"
    class="c-color-swatch"
    :class="{
      'c-color-swatch--large': large,
      'c-color-swatch--selected': selected,
    }"
    :aria-label="name"
    :aria-pressed="selected"
    :title="name"
    @click="$emit('select')"
  >
    <span class="c-color-swatch__dot" :style="{ backgroundColor: hex }"></span>
  </button>
</template>
