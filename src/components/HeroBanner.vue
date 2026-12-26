<script setup>
import wavesPattern from '../assets/patterns/hero-waves.svg'
import recordPattern from '../assets/patterns/hero-record.svg'

defineProps({
  // grote titel in Pacifico
  title: {
    type: String,
    required: true,
  },
  // korte tekst onder de titel
  subtitle: {
    type: String,
    default: '',
  },
})
</script>

<template>
  <section class="c-hero">
    <!-- 70's patronen uit Figma: golven links, platenspeler rechts -->
    <div class="c-hero__art" aria-hidden="true">
      <img :src="wavesPattern" alt="" class="c-hero__waves" width="979" height="413" />
      <img :src="recordPattern" alt="" class="c-hero__record" width="801" height="801" />
    </div>

    <div class="o-container">
      <div class="c-hero__content">
        <h1 class="c-hero__title">{{ title }}</h1>
        <p v-if="subtitle" class="c-hero__subtitle">{{ subtitle }}</p>
      </div>
    </div>
  </section>
</template>
