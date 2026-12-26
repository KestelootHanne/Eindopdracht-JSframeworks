<script setup>
import { ref, computed } from 'vue'
import haloRings from '../assets/patterns/detail-halo.svg'
import thumbnailRing from '../assets/icons/thumbnail-ring.svg'

const props = defineProps({
  // [{ src, alt }]: grote foto + kleine fotootjes eronder
  photos: {
    type: Array,
    required: true,
  },
})

// welke foto groot getoond wordt
const activeIndex = ref(0)
const activePhoto = computed(() => props.photos[activeIndex.value])
</script>

<template>
  <div class="c-product-gallery">
    <div class="c-product-gallery__stage">
      <!-- 70's ringen achter de foto (Figma "Halo rings") -->
      <img
        :src="haloRings"
        alt=""
        aria-hidden="true"
        class="c-product-gallery__halo"
        width="580"
        height="580"
      />
      <img
        :src="activePhoto.src"
        :alt="activePhoto.alt"
        class="c-product-gallery__photo"
        width="520"
        height="522"
      />
    </div>

    <ul v-if="photos.length > 1" class="c-product-gallery__thumbnails">
      <li v-for="(photo, index) in photos" :key="photo.alt">
        <button
          type="button"
          class="c-product-gallery__thumbnail"
          :aria-label="`Show photo ${index + 1}: ${photo.alt}`"
          :aria-pressed="index === activeIndex"
          @click="activeIndex = index"
        >
          <img
            :src="photo.src"
            alt=""
            class="c-product-gallery__thumbnail-photo"
            width="96"
            height="96"
          />
          <img
            v-if="index === activeIndex"
            :src="thumbnailRing"
            alt=""
            class="c-product-gallery__ring"
            width="104"
            height="104"
          />
        </button>
      </li>
    </ul>
  </div>
</template>
