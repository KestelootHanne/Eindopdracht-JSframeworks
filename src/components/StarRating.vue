<script setup>
import starIcon from '../assets/icons/star.svg'

defineProps({
  // gemiddelde score, bv. 4.6
  stars: {
    type: Number,
    required: true,
  },
  // aantal reviews, bv. 318
  reviews: {
    type: Number,
    required: true,
  },
})
</script>

<template>
  <p class="c-star-rating">
    <img :src="starIcon" alt="" class="c-star-rating__icon" width="16" height="16" />
    <!-- schermlezers krijgen een volledige zin, de korte notatie is enkel visueel -->
    <span class="u-visually-hidden">Rated {{ stars }} out of 5 from {{ reviews }} reviews</span>
    <span aria-hidden="true">{{ stars }}</span>
    <span aria-hidden="true">({{ reviews }})</span>
  </p>
</template>
