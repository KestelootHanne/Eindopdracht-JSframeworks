<script setup>
import HeroBanner from '../components/HeroBanner.vue'
</script>

<template>
  <main>
    <HeroBanner
      title="Drop the needle"
      subtitle="Turntables, vinyl and everything 70s, picked for a warm sound."
    />

    <h2>Overzicht</h2>
    <p>Hier komen alle producten met de filters.</p>

    <!-- tijdelijke testlink naar een detailpagina -->
    <RouterLink :to="{ name: 'detail', params: { sku: 'TT-VX30' } }">
      Bekijk de Groove VX-30
    </RouterLink>
  </main>
</template>
