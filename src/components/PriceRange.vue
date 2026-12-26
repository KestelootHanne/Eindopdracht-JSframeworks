<script setup>
import handleIcon from '../assets/icons/range-handle.svg'

defineProps({
  // laagste en hoogste prijs die getoond wordt boven de slider
  min: {
    type: Number,
    default: 0,
  },
  max: {
    type: Number,
    default: 400,
  },
})
</script>

<template>
  <!-- voorlopig enkel het uitzicht uit Figma, de echte slider komt later -->
  <div class="c-price-range">
    <div class="c-price-range__labels">
      <span>Price</span>
      <span>€{{ min }} – €{{ max }}</span>
    </div>

    <div class="c-price-range__track" aria-hidden="true">
      <span class="c-price-range__selected"></span>
      <img
        :src="handleIcon"
        alt=""
        class="c-price-range__handle c-price-range__handle--min"
        width="20"
        height="20"
      />
      <img
        :src="handleIcon"
        alt=""
        class="c-price-range__handle c-price-range__handle--max"
        width="20"
        height="20"
      />
    </div>
  </div>
</template>
