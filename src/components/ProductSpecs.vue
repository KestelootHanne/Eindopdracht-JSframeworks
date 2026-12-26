<script setup>
import bulletIcon from '../assets/icons/bullet.svg'
import checkIcon from '../assets/icons/check.svg'
import { getSpecLabel } from '../utils/product.js'

defineProps({
  // technicalData uit de data: { speeds: '33 1/3 and 45 RPM', ... }
  specs: {
    type: Object,
    required: true,
  },
  // keyFeatures: lijst van teksten
  features: {
    type: Array,
    required: true,
  },
  // compatibleFormats: bv. ['7" singles', '12" LPs']
  formats: {
    type: Array,
    required: true,
  },
  // inTheBox: wat er in de doos zit
  contents: {
    type: Array,
    required: true,
  },
})
</script>

<template>
  <section class="c-product-specs" aria-label="Specifications">
    <div class="c-product-specs__column">
      <h2 class="c-product-specs__title">Technical data</h2>
      <!-- v-for over een object: (waarde, sleutel) -->
      <dl class="c-product-specs__table">
        <div v-for="(value, key) in specs" :key="key" class="c-product-specs__row">
          <dt>{{ getSpecLabel(key) }}</dt>
          <dd>{{ value }}</dd>
        </div>
      </dl>
    </div>

    <div class="c-product-specs__column">
      <h2 class="c-product-specs__title">Key features</h2>
      <ul class="c-product-specs__list">
        <li v-for="feature in features" :key="feature" class="c-product-specs__item">
          <img :src="bulletIcon" alt="" class="c-product-specs__bullet" width="8" height="8" />
          {{ feature }}
        </li>
      </ul>

      <h2 class="c-product-specs__title">Compatible formats</h2>
      <ul class="c-product-specs__formats">
        <li v-for="format in formats" :key="format" class="c-product-specs__format">
          {{ format }}
        </li>
      </ul>
    </div>

    <div class="c-product-specs__column">
      <h2 class="c-product-specs__title">In the box</h2>
      <ul class="c-product-specs__list">
        <li v-for="content in contents" :key="content" class="c-product-specs__item">
          <img :src="checkIcon" alt="" class="c-product-specs__check" width="16" height="16" />
          {{ content }}
        </li>
      </ul>
    </div>
  </section>
</template>
